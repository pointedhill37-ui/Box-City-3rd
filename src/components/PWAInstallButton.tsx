import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Share,
  Smartphone,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { PUBLIC_GAME_URL } from '../game/shareLinks';

interface PWAInstallButtonProps {
  variant?: 'header' | 'menu';
  onAfterAction?: () => void;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'header',
  onAfterAction,
}) => {
  const {
    isInstallable,
    isInstalled,
    isIOS,
    isAndroid,
    isInIframe,
    isInAppBrowser,
    isInsecureHttp,
    install,
  } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [copied, setCopied] = useState(false);
  const [installing, setInstalling] = useState(false);

  // Hide completely when already running as an installed app
  if (isInstalled) {
    return null;
  }

  const secureGameUrl = PUBLIC_GAME_URL.replace(/^http:\/\//i, 'https://');
  const androidChromeIntentUrl = `intent://${secureGameUrl.replace(
    /^https?:\/\//i,
    ''
  )}#Intent;scheme=https;package=com.android.chrome;end`;

  const handleClick = async () => {
    if (isInstallable) {
      setInstalling(true);
      const accepted = await install();
      setInstalling(false);
      if (accepted) {
        onAfterAction?.();
        return;
      }
      // If dismissed, do not force the modal open
      return;
    }
    setShowGuide(true);
  };

  const handleCopyLink = async () => {
    try {
      const urlToCopy =
        typeof window !== 'undefined' && !isInIframe && !isInsecureHttp
          ? window.location.href
          : secureGameUrl;
      await navigator.clipboard.writeText(urlToCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted frames
    }
  };

  const guideModal =
    showGuide && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Download Box City App"
            onClick={() => setShowGuide(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 backdrop-blur-xs p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-2xl border border-emerald-500/40 bg-[#0d1220] p-5 shadow-2xl text-slate-100"
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <h3 className="font-pixel text-[11px] text-emerald-300 tracking-wide">
                    DOWNLOAD BOX CITY
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  aria-label="Close download instructions"
                  className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-3.5 space-y-3 font-arcade text-sm text-slate-200 leading-relaxed">
                {isInsecureHttp ? (
                  <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 space-y-2 text-xs text-amber-200">
                    <p>
                      App installation requires the secure{' '}
                      <strong className="text-white">HTTPS</strong> version of
                      the site.
                    </p>
                    <a
                      href={secureGameUrl}
                      className="w-full min-h-[38px] px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      <span>Open Secure HTTPS Site</span>
                    </a>
                  </div>
                ) : null}

                {isInAppBrowser ? (
                  <div className="rounded-lg border border-sky-500/40 bg-sky-500/10 p-3 space-y-2 text-xs text-sky-100">
                    <p>
                      In-app browsers (like Facebook, Instagram, or TikTok)
                      block app downloads. Open Box City in{' '}
                      <strong className="text-white">
                        {isIOS ? 'Safari' : 'Chrome'}
                      </strong>{' '}
                      first to install it to your home screen:
                    </p>
                    {isAndroid ? (
                      <a
                        href={androidChromeIntentUrl}
                        className="w-full min-h-[38px] px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        <span>Open in Chrome to Install</span>
                      </a>
                    ) : null}
                  </div>
                ) : isInIframe ? (
                  <p className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
                    Open Box City directly in your phone or desktop browser
                    first, then install it to your home screen for fullscreen
                    play.
                  </p>
                ) : null}

                {isIOS ? (
                  <ol className="space-y-2 text-xs sm:text-sm list-decimal list-inside">
                    {isInAppBrowser ? (
                      <li>
                        Tap <strong className="text-white">•••</strong> or the{' '}
                        <strong className="text-sky-300">Safari</strong> icon to
                        open in Safari.
                      </li>
                    ) : null}
                    <li>
                      Tap the{' '}
                      <span className="inline-flex items-center gap-1 font-bold text-sky-300">
                        <Share className="w-3.5 h-3.5 inline" /> Share
                      </span>{' '}
                      button in Safari.
                    </li>
                    <li>
                      Scroll down and tap{' '}
                      <strong className="text-white">Add to Home Screen</strong>
                      , then tap{' '}
                      <strong className="text-emerald-300">Add</strong>.
                    </li>
                  </ol>
                ) : isAndroid ? (
                  <ol className="space-y-2 text-xs sm:text-sm list-decimal list-inside">
                    {isInAppBrowser ? (
                      <li>
                        Tap <strong className="text-emerald-300">Open in Chrome</strong>{' '}
                        above (or tap <strong className="text-white">⋮ → Open in external browser</strong>).
                      </li>
                    ) : null}
                    <li>
                      Tap the <strong className="text-white">⋮ menu</strong> in
                      Chrome or Samsung Internet.
                    </li>
                    <li>
                      Tap{' '}
                      <strong className="text-emerald-300">Install app</strong>{' '}
                      or{' '}
                      <strong className="text-white">Add to Home screen</strong>
                      .
                    </li>
                  </ol>
                ) : (
                  <ol className="space-y-2 text-xs sm:text-sm list-decimal list-inside">
                    <li>
                      Click the{' '}
                      <strong className="text-emerald-300">Install</strong> icon
                      in your browser&apos;s address bar (or open the browser
                      menu).
                    </li>
                    <li>
                      Select{' '}
                      <strong className="text-white">Install Box City</strong>{' '}
                      to add it to your desktop or home screen.
                    </li>
                  </ol>
                )}
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="flex-1 min-h-[40px] px-3 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-100 font-arcade text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Link Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-300" />
                      <span>Copy App Link</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className="min-h-[40px] px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-arcade text-xs font-bold transition-colors cursor-pointer"
                >
                  Got It
                </button>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      {variant === 'menu' ? (
        <button
          type="button"
          onClick={handleClick}
          disabled={installing}
          className="w-full min-h-[42px] px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white font-arcade text-sm font-bold flex items-center gap-2.5 transition-colors cursor-pointer disabled:opacity-60"
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>{installing ? 'Installing...' : 'Download App'}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          disabled={installing}
          aria-label="Download Box City App"
          title="Download Box City to your home screen"
          className="min-h-[36px] px-2 sm:px-3 flex items-center gap-1.5 rounded-lg border border-emerald-400/60 bg-emerald-500/20 hover:bg-emerald-500/30 active:scale-[0.97] text-emerald-200 hover:text-white font-arcade text-xs font-bold whitespace-nowrap transition-all cursor-pointer disabled:opacity-60"
        >
          <Download className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
          <span className="sm:hidden">
            {installing ? 'Installing...' : 'Download'}
          </span>
          <span className="hidden sm:inline">
            {installing ? 'Installing...' : 'Download App'}
          </span>
        </button>
      )}
      {guideModal}
    </>
  );
};
