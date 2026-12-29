import React from 'react';
import { KIP_LOADING_GIF_URL } from '../game/preload';

interface KipLoadingScreenProps {
  /** Progress percentage 0-100; omit for smooth indeterminate pulse */
  progress?: number | null;
  /** Optional z-index override (defaults to z-50 full-screen overlay) */
  zIndexClass?: string;
}

export const KipLoadingScreen: React.FC<KipLoadingScreenProps> = ({
  progress = null,
  zIndexClass = 'z-[90]',
}) => {
  const clampedPct =
    typeof progress === 'number'
      ? Math.max(8, Math.min(100, Math.round(progress)))
      : null;

  return (
    <div
      className={`fixed inset-0 ${zIndexClass} bg-black flex flex-col items-center justify-center p-4 text-center select-none pointer-events-auto`}
      role="status"
      aria-live="polite"
      aria-label="Loading Box City"
    >
      <img
        src={KIP_LOADING_GIF_URL}
        alt="KIP Digital Arcade"
        decoding="async"
        className="w-60 sm:w-76 md:w-84 max-w-[82vw] max-h-[46vh] object-contain pointer-events-none select-none"
      />
      <div className="mt-3 font-pixel text-xs sm:text-sm text-white tracking-widest">
        LOADING...
      </div>
      <div className="mt-2.5 w-48 sm:w-60 max-w-[70vw] h-2 rounded-full bg-white/20 border border-white/80 overflow-hidden">
        {clampedPct !== null ? (
          <div
            className="h-full w-full origin-left bg-white transition-transform duration-150 ease-out will-change-transform"
            style={{ transform: `scaleX(${clampedPct / 100})` }}
          />
        ) : (
          <div className="h-full w-2/3 bg-white animate-pulse" />
        )}
      </div>
    </div>
  );
};
