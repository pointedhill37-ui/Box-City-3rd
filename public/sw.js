// Box City PWA Service Worker — fast Cache-First media caching + offline shell support
const SHELL_CACHE = 'box-city-shell-v6';
const ASSET_CACHE = 'box-city-assets-v6';
const ACTIVE_CACHES = new Set([SHELL_CACHE, ASSET_CACHE]);

const SHELL_ASSETS = [
  '/',
  '/assets/aistudio/KIP_logo_locked_joystick_buttons_loop_21d7041f.gif',
];

const MEDIA_ASSET_EXT_RE =
  /\.(?:png|jpe?g|webp|gif|svg|ico|woff2?|ttf|otf|mp3|ogg|wav)$/i;
const HASHED_BUILD_BUNDLE_RE = /^\/assets\/[^/]+-[A-Za-z0-9_-]{6,}\.(?:js|css)$/;

function shouldBypassServiceWorker(url) {
  const p = url.pathname;
  return (
    p === '/manifest.webmanifest' ||
    p.startsWith('/pwa-') ||
    p.startsWith('/favicon') ||
    p === '/apple-touch-icon.png' ||
    p.startsWith('/api/') ||
    p.startsWith('/downloads/') ||
    p.startsWith('/itch-downloads/') ||
    p.startsWith('/src/assets/gamejolt/') ||
    p.startsWith('/__/') ||
    p.startsWith('/@') ||
    p.startsWith('/node_modules/') ||
    (p.startsWith('/src/') && !p.startsWith('/src/assets/'))
  );
}

function isCacheableStaticAsset(url) {
  if (MEDIA_ASSET_EXT_RE.test(url.pathname)) {
    return true;
  }
  // Only cache immutable Vite production hashed bundles, never dev server modules
  if (HASHED_BUILD_BUNDLE_RE.test(url.pathname)) {
    return true;
  }
  return false;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL_ASSETS))
      .catch(() => undefined)
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !ACTIVE_CACHES.has(key))
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Never intercept Vite dev modules, HMR/source files, or API/auth endpoints
  if (shouldBypassServiceWorker(url)) return;

  // Network-first for HTML navigations so new builds always activate immediately
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const contentType = res.headers.get('content-type') || '';
          if (
            res &&
            res.status === 200 &&
            res.type === 'basic' &&
            contentType.includes('text/html')
          ) {
            const copy = res.clone();
            caches
              .open(SHELL_CACHE)
              .then((cache) => cache.put('/', copy))
              .catch(() => undefined);
          }
          return res;
        })
        .catch(() =>
          caches.match('/').then((cached) => cached || Response.error())
        )
    );
    return;
  }

  // Cache-first for static artwork, sprites, audio, fonts, and hashed production bundles
  if (isCacheableStaticAsset(url)) {
    event.respondWith(
      caches.open(ASSET_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && res.status === 200 && res.type === 'basic') {
              cache.put(req, res.clone()).catch(() => undefined);
            }
            return res;
          });
        })
      )
    );
  }
});
