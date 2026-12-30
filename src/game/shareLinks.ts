const FALLBACK_PUBLIC_GAME_URL = 'https://kipdigitalarcade.com/';

function resolvePublicGameUrl(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    const host = window.location.hostname.toLowerCase();
    const isCustomDomain =
      host !== 'localhost' &&
      host !== '127.0.0.1' &&
      !host.endsWith('.run.app') &&
      !host.endsWith('.googleusercontent.com');
    if (isCustomDomain) {
      return `${window.location.origin}/`;
    }
  }
  return FALLBACK_PUBLIC_GAME_URL;
}

export const PUBLIC_GAME_URL = resolvePublicGameUrl();

export const FACEBOOK_SHARE_URL = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
  PUBLIC_GAME_URL
)}`;

export const TIKTOK_SHARE_CAPTION = `Play BOX CITY free in your browser — 16-bit street boxing across 9 Championship Levels! ${PUBLIC_GAME_URL} #BoxCity #BoxingGame #RetroGaming #MobileGaming #ArcadeGame`;

export const TIKTOK_UPLOAD_URL = 'https://www.tiktok.com/upload';

