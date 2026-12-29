const FALLBACK_PUBLIC_GAME_URL =
  'https://ais-pre-xbxltnmv6fwhf56wr57s3o-279648558494.us-east1.run.app/';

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
