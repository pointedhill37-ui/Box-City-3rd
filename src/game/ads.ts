import { arcadeAudio } from './audio';

export const ADSENSE_CLIENT_ID = 'ca-pub-1679965407226139';

interface AdConfigOptions {
  preloadAdBreaks?: 'on' | 'auto';
  sound?: 'on' | 'off';
  onReady?: () => void;
}

interface AdBreakOptions {
  type: 'start' | 'pause' | 'next' | 'browse';
  name: string;
  beforeAd?: () => void;
  afterAd?: () => void;
  adBreakDone?: (placementInfo: { breakStatus?: string }) => void;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
    adConfig?: (opts: AdConfigOptions) => void;
    adBreak?: (opts: AdBreakOptions) => void;
  }
}

let initialized = false;
let lastBreakTs = 0;
const MIN_BREAK_COOLDOWN_MS = 120_000;

/**
 * Safely configures Google H5 Games Ad Placement API when AdSense is loaded.
 * Never throws or blocks gameplay if AdSense is pending approval or blocked.
 */
export function initH5GameAds(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  try {
    window.adsbygoogle = window.adsbygoogle || [];
    if (typeof window.adConfig !== 'function') {
      window.adConfig = (o: AdConfigOptions) => {
        window.adsbygoogle?.push(o);
      };
    }
    if (typeof window.adBreak !== 'function') {
      window.adBreak = (o: AdBreakOptions) => {
        window.adsbygoogle?.push(o);
      };
    }
    window.adConfig({
      preloadAdBreaks: 'on',
      sound: 'on',
    });
  } catch {
    // Ignore ad blocker or restricted iframe environments
  }
}

/**
 * Requests a non-intrusive H5 Games interstitial at a natural between-match pause.
 * Mutes game audio during the ad and immediately resumes afterward.
 */
export function triggerPostMatchAdBreak(
  name: 'post_match_menu' | 'post_match_rematch' = 'post_match_menu'
): void {
  if (typeof window === 'undefined' || typeof window.adBreak !== 'function') {
    return;
  }
  const now = Date.now();
  if (now - lastBreakTs < MIN_BREAK_COOLDOWN_MS) return;
  lastBreakTs = now;

  try {
    let wasMuted = false;
    window.adBreak({
      type: 'next',
      name,
      beforeAd: () => {
        wasMuted = arcadeAudio.isMuted();
        arcadeAudio.setMuted(true);
      },
      afterAd: () => {
        if (!wasMuted) {
          arcadeAudio.setMuted(false);
        }
      },
    });
  } catch {
    // Never interrupt gameplay navigation if ads fail
  }
}
