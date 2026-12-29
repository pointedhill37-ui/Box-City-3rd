import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  DollarSign,
  ExternalLink,
  Heart,
  X,
} from 'lucide-react';

export const CASH_APP_TAG = '$KipDigital';
export const CASH_APP_URL = 'https://cash.app/$KipDigital';

interface TipJarButtonProps {
  variant?: 'header' | 'menu';
  onOpenModal?: () => void;
}

export const TipJarButton: React.FC<TipJarButtonProps> = ({
  variant = 'header',
  onOpenModal,
}) => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleOpen = () => {
    onOpenModal?.();
    setOpen(true);
  };

  const handleCopyTag = async () => {
    try {
      await navigator.clipboard.writeText(CASH_APP_TAG);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard restrictions in embedded frames
    }
  };

  return (
    <>
      {variant === 'menu' ? (
        <button
          type="button"
          onClick={handleOpen}
          className="w-full min-h-[42px] px-3 rounded-lg bg-[#00D632] hover:bg-[#00e836] active:scale-[0.98] text-slate-950 font-arcade text-sm font-extrabold flex items-center justify-between gap-2 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <DollarSign className="w-4 h-4 shrink-0 stroke-[2.75]" />
            <span className="truncate">Tip Jar · Cash App</span>
          </span>
          <span className="font-pixel text-[9px] bg-slate-950/15 px-1.5 py-0.5 rounded shrink-0">
            {CASH_APP_TAG}
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleOpen}
          aria-label={`Support Box City via Cash App ${CASH_APP_TAG}`}
          title={`Tip Jar · Cash App ${CASH_APP_TAG}`}
          className="min-h-[36px] px-2 sm:px-3 flex items-center gap-1 rounded-lg border border-[#00D632]/70 bg-[#00D632]/20 hover:bg-[#00D632]/30 active:scale-[0.97] text-[#7dff9b] hover:text-white font-arcade text-xs font-bold whitespace-nowrap transition-all cursor-pointer"
        >
          <DollarSign className="w-3.5 h-3.5 text-[#00D632] shrink-0 stroke-[2.75]" />
          <span>Tip Jar</span>
        </button>
      )}

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Tip Jar — Cash App $KipDigital"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-xs p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border-2 border-[#00D632]/65 bg-[#0d1220] p-5 shadow-[0_24px_64px_rgba(0,0,0,0.92)] text-slate-100"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-[#00D632] text-slate-950 flex items-center justify-center shrink-0">
                  <DollarSign className="w-4 h-4 stroke-[2.75]" />
                </span>
                <h3 className="font-pixel text-[11px] text-[#4dff76] tracking-wide">
                  TIP JAR
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Tip Jar"
                className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-3.5 font-arcade text-sm text-slate-200 leading-relaxed">
              Enjoying <strong className="text-amber-300">Box City</strong>? Drop
              a tip to support KIP Digital Arcade and future updates!
            </p>

            {/* Cash App Cashtag Box */}
            <div className="mt-4 rounded-xl border border-[#00D632]/45 bg-[#07150d] px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-arcade text-[11px] font-bold uppercase tracking-wider text-[#4dff76]">
                  Cash App
                </div>
                <div className="font-pixel text-sm sm:text-base text-white tracking-wide mt-1 select-all truncate">
                  {CASH_APP_TAG}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyTag}
                className="min-h-[38px] px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-[#00D632]/50 text-slate-100 font-arcade text-xs font-bold flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#00D632]" />
                    <span className="text-[#4dff76]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-300" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 space-y-2">
              <a
                href={CASH_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] px-4 rounded-xl bg-[#00D632] hover:bg-[#00e836] active:scale-[0.98] text-slate-950 font-pixel text-[10px] sm:text-[11px] tracking-wide flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#00D632]/20"
              >
                <DollarSign className="w-4 h-4 shrink-0 stroke-[2.75]" />
                <span>OPEN CASH APP</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>

              <div className="flex items-center justify-center gap-1.5 pt-1 font-arcade text-xs text-slate-400">
                <Heart className="w-3.5 h-3.5 text-red-400 shrink-0" />
                <span>Thank you for supporting indie boxing games!</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
};
