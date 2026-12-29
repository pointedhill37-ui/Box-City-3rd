/**
 * Centralized priority-aware image preloader with bitmap decode caching and
 * bounded concurrency so low-priority background pre-warms never starve active
 * menu screens, scroll globes, cutscenes, or fight transitions.
 */

export const KIP_LOADING_GIF_URL =
  '/assets/aistudio/KIP_logo_locked_joystick_buttons_loop_21d7041f.gif';

const decodedImageCache = new Map<string, HTMLImageElement>();
const inFlightImageLoads = new Map<string, Promise<void>>();

interface QueuedPreloadTask {
  url: string;
  priority: 'high' | 'low';
  started: boolean;
  start: () => void;
}

const MAX_CONCURRENT_HIGH = 10;
const MAX_CONCURRENT_LOW = 3;
const SINGLE_IMAGE_STALL_MS = 7000;

let activeHighCount = 0;
let activeLowCount = 0;
const highQueue: QueuedPreloadTask[] = [];
const lowQueue: QueuedPreloadTask[] = [];
const pendingTaskByUrl = new Map<string, QueuedPreloadTask>();

let fontsSettled = false;
let fontsWaitPromise: Promise<void> | null = null;

export function areFontsReady(): boolean {
  if (fontsSettled) return true;
  if (typeof document === 'undefined' || !('fonts' in document)) {
    fontsSettled = true;
    return true;
  }
  if (document.fonts.status === 'loaded') {
    fontsSettled = true;
    return true;
  }
  return false;
}

export function waitForFontsReady(timeoutMs = 1500): Promise<void> {
  if (areFontsReady()) return Promise.resolve();
  if (fontsWaitPromise) return fontsWaitPromise;

  fontsWaitPromise = new Promise<void>((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      fontsSettled = true;
      resolve();
    };
    const timer =
      typeof window !== 'undefined'
        ? window.setTimeout(finish, timeoutMs)
        : null;
    document.fonts.ready
      .then(() => {
        if (timer !== null && typeof window !== 'undefined') {
          window.clearTimeout(timer);
        }
        finish();
      })
      .catch(() => {
        if (timer !== null && typeof window !== 'undefined') {
          window.clearTimeout(timer);
        }
        finish();
      });
  });

  return fontsWaitPromise;
}

function pumpPreloadQueues(): void {
  while (activeHighCount < MAX_CONCURRENT_HIGH && highQueue.length > 0) {
    const task = highQueue.shift()!;
    if (task.started) continue;
    task.started = true;
    pendingTaskByUrl.delete(task.url);
    activeHighCount += 1;
    task.start();
  }

  // Never let low-priority background preloads compete with active high-priority loads
  if (activeHighCount > 0 || highQueue.length > 0) return;

  while (activeLowCount < MAX_CONCURRENT_LOW && lowQueue.length > 0) {
    const task = lowQueue.shift()!;
    if (task.started) continue;
    task.started = true;
    pendingTaskByUrl.delete(task.url);
    activeLowCount += 1;
    task.start();
  }
}

export function getDecodedImage(url: string): HTMLImageElement | null {
  return decodedImageCache.get(url) ?? null;
}

export function isImageUrlReady(url: string): boolean {
  return decodedImageCache.has(url);
}

export function areImageUrlsReady(urls: readonly string[]): boolean {
  for (const url of urls) {
    if (!decodedImageCache.has(url)) return false;
  }
  return true;
}

export function preloadSingleImageUrl(
  url: string,
  priority: 'high' | 'low' | 'auto' = 'high'
): Promise<void> {
  if (typeof Image === 'undefined') return Promise.resolve();
  if (decodedImageCache.has(url)) return Promise.resolve();

  const effectivePriority: 'high' | 'low' = priority === 'low' ? 'low' : 'high';

  const existing = inFlightImageLoads.get(url);
  if (existing) {
    // Promote queued low-priority task immediately if now needed at high priority
    if (effectivePriority === 'high') {
      const queued = pendingTaskByUrl.get(url);
      if (queued && !queued.started && queued.priority === 'low') {
        queued.priority = 'high';
        const idx = lowQueue.indexOf(queued);
        if (idx >= 0) lowQueue.splice(idx, 1);
        highQueue.unshift(queued);
        pumpPreloadQueues();
      }
    }
    return existing;
  }

  const promise = new Promise<void>((resolve) => {
    let settled = false;
    let attempts = 0;
    let slotReleased = false;
    let stallTimer: number | null = null;
    let startedAsPriority: 'high' | 'low' = effectivePriority;

    const clearStall = () => {
      if (stallTimer !== null && typeof window !== 'undefined') {
        window.clearTimeout(stallTimer);
        stallTimer = null;
      }
    };

    const releaseSlot = () => {
      if (slotReleased) return;
      slotReleased = true;
      if (startedAsPriority === 'high') {
        activeHighCount = Math.max(0, activeHighCount - 1);
      } else {
        activeLowCount = Math.max(0, activeLowCount - 1);
      }
      pumpPreloadQueues();
    };

    const finish = (img?: HTMLImageElement) => {
      if (settled) return;
      settled = true;
      clearStall();
      if (img && img.complete && img.naturalWidth > 0) {
        decodedImageCache.set(url, img);
      }
      inFlightImageLoads.delete(url);
      pendingTaskByUrl.delete(url);
      releaseSlot();
      resolve();
    };

    const loadAttempt = () => {
      if (settled) return;
      const img = new Image();
      img.decoding = 'async';
      (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority =
        startedAsPriority;

      clearStall();
      if (typeof window !== 'undefined') {
        stallTimer = window.setTimeout(() => {
          img.onload = null;
          img.onerror = null;
          onFailure();
        }, SINGLE_IMAGE_STALL_MS);
      }

      const onSuccess = () => {
        clearStall();
        if (img.naturalWidth <= 0) {
          onFailure();
          return;
        }
        if (typeof img.decode === 'function') {
          img
            .decode()
            .then(() => finish(img))
            .catch(() => finish(img));
        } else {
          finish(img);
        }
      };

      const onFailure = () => {
        clearStall();
        attempts += 1;
        if (attempts <= 1 && typeof window !== 'undefined') {
          window.setTimeout(loadAttempt, 240);
          return;
        }
        finish();
      };

      img.onload = onSuccess;
      img.onerror = onFailure;

      const src =
        attempts === 0
          ? url
          : url.includes('?')
          ? `${url}&pr=${attempts}`
          : `${url}?pr=${attempts}`;
      img.src = src;

      if (img.complete && img.naturalWidth > 0) {
        onSuccess();
      }
    };

    const task: QueuedPreloadTask = {
      url,
      priority: effectivePriority,
      started: false,
      start: () => {
        startedAsPriority = task.priority;
        loadAttempt();
      },
    };

    pendingTaskByUrl.set(url, task);
    if (effectivePriority === 'high') {
      highQueue.push(task);
    } else {
      lowQueue.push(task);
    }
    pumpPreloadQueues();
  });

  inFlightImageLoads.set(url, promise);
  return promise;
}

export function preloadImageUrls(
  urls: readonly string[],
  onProgress?: (loaded: number, total: number) => void,
  timeoutMs = 8000,
  priority: 'high' | 'low' | 'auto' = 'high'
): Promise<void> {
  const unique = Array.from(new Set(urls.filter(Boolean)));
  const total = unique.length;
  if (total === 0 || typeof Image === 'undefined') {
    onProgress?.(1, 1);
    return Promise.resolve();
  }

  let loaded = unique.filter((u) => decodedImageCache.has(u)).length;
  onProgress?.(loaded, total);
  if (loaded >= total) {
    return Promise.resolve();
  }

  return new Promise<void>((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      if (timeoutId !== null && typeof window !== 'undefined') {
        window.clearTimeout(timeoutId);
      }
      resolve();
    };

    const timeoutId =
      typeof window !== 'undefined'
        ? window.setTimeout(finish, timeoutMs)
        : null;

    for (const url of unique) {
      if (decodedImageCache.has(url)) continue;
      void preloadSingleImageUrl(url, priority).then(() => {
        if (done) return;
        loaded += 1;
        onProgress?.(Math.min(loaded, total), total);
        if (loaded >= total) {
          finish();
        }
      });
    }
  });
}
