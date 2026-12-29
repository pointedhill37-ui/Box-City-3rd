import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { KipLoadingScreen } from './LoadingScreen';
import { getDecodedImage, preloadSingleImageUrl } from '../game/preload';

interface StoryIntroSlide {
  src: string;
  alt: string;
  cropX: number;
  cropY: number;
  cropW: number;
  cropH: number;
}

const STORY_INTRO_SLIDES: StoryIntroSlide[] = [
  {
    src: '/assets/aistudio/Screenshot_20261211_012141_Gallery_62aa07c3.jpg',
    alt: 'Under Dog reflects on discipline, respect, and honor overlooking Box City',
    cropX: 79,
    cropY: 437,
    cropW: 909,
    cropH: 1605,
  },
  {
    src: '/assets/aistudio/Screenshot_20261211_012219_Gallery_f3fabf4a.jpg',
    alt: 'Box City in its prime and Under Dog vowing to knock out The Champ for honor',
    cropX: 24,
    cropY: 157,
    cropW: 1054,
    cropH: 1818,
  },
];

interface StoryIntroCutsceneProps {
  onComplete: () => void;
  targetChampionName?: string;
}

export const StoryIntroCutscene: React.FC<StoryIntroCutsceneProps> = ({
  onComplete,
  targetChampionName,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [slidesReady, setSlidesReady] = useState(false);
  const [loadPct, setLoadPct] = useState(14);
  const [panelVisible, setPanelVisible] = useState(false);
  const [fadingOutToGame, setFadingOutToGame] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<Array<HTMLImageElement | null>>([null, null]);
  const timersRef = useRef<number[]>([]);
  const transitioningRef = useRef(false);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  // Download & decode BOTH comic panels completely before dismissing the loading screen
  useEffect(() => {
    let cancelled = false;
    let settledCount = 0;

    const loadSlide = (slide: StoryIntroSlide, idx: number): Promise<void> =>
      preloadSingleImageUrl(slide.src, 'high').then(() => {
        const cached = getDecodedImage(slide.src);
        if (cached && cached.naturalWidth > 0) {
          if (!cancelled) {
            imagesRef.current[idx] = cached;
          }
          settledCount += 1;
          if (!cancelled) {
            setLoadPct(
              Math.min(
                99,
                Math.round((settledCount / STORY_INTRO_SLIDES.length) * 100)
              )
            );
          }
          return;
        }
        return new Promise<void>((resolve) => {
          const img = new Image();
          img.decoding = 'async';
          const done = () => {
            if (!cancelled && img.naturalWidth > 0) {
              imagesRef.current[idx] = img;
            }
            settledCount += 1;
            if (!cancelled) {
              setLoadPct(
                Math.min(
                  99,
                  Math.round((settledCount / STORY_INTRO_SLIDES.length) * 100)
                )
              );
            }
            resolve();
          };
          img.onload = () => {
            if (typeof img.decode === 'function') {
              img.decode().then(done).catch(done);
            } else {
              done();
            }
          };
          img.onerror = done;
          img.src = slide.src;
          if (img.complete && img.naturalWidth > 0) {
            if (typeof img.decode === 'function') {
              img.decode().then(done).catch(done);
            } else {
              done();
            }
          }
        });
      });

    void Promise.all(
      STORY_INTRO_SLIDES.map((slide, idx) => loadSlide(slide, idx))
    ).then(() => {
      if (cancelled) return;
      setLoadPct(100);
      setSlidesReady(true);
      window.requestAnimationFrame(() => {
        schedule(() => {
          if (!cancelled) setPanelVisible(true);
        }, 40);
      });
    });

    return () => {
      cancelled = true;
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, [schedule]);

  // Draw the active cropped comic artwork cleanly without gallery bars or nav buttons
  useEffect(() => {
    if (!slidesReady) return;
    const canvas = canvasRef.current;
    const slide = STORY_INTRO_SLIDES[slideIndex];
    const img = imagesRef.current[slideIndex];
    if (!canvas || !slide || !img || img.naturalWidth <= 0 || img.naturalHeight <= 0) {
      return;
    }

    const sx = Math.max(0, Math.min(img.naturalWidth - 1, slide.cropX));
    const sy = Math.max(0, Math.min(img.naturalHeight - 1, slide.cropY));
    const sw = Math.max(1, Math.min(img.naturalWidth - sx, slide.cropW));
    const sh = Math.max(1, Math.min(img.naturalHeight - sy, slide.cropH));

    canvas.width = sw;
    canvas.height = sh;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    try {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.clearRect(0, 0, sw, sh);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
    } catch {
      // Ignore transient image decode errors
    }
  }, [slideIndex, slidesReady]);

  const finishToRound1 = useCallback(() => {
    if (transitioningRef.current) return;
    transitioningRef.current = true;
    setPanelVisible(false);
    setFadingOutToGame(true);
    schedule(() => {
      onComplete();
    }, 720);
  }, [onComplete, schedule]);

  const handleNext = useCallback(() => {
    if (transitioningRef.current) return;
    if (slideIndex < STORY_INTRO_SLIDES.length - 1) {
      transitioningRef.current = true;
      setPanelVisible(false);
      schedule(() => {
        setSlideIndex((prev) => prev + 1);
        schedule(() => {
          setPanelVisible(true);
          transitioningRef.current = false;
        }, 50);
      }, 460);
    } else {
      finishToRound1();
    }
  }, [finishToRound1, schedule, slideIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        finishToRound1();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finishToRound1, handleNext]);

  const isLastSlide = slideIndex === STORY_INTRO_SLIDES.length - 1;
  const activeSlide = STORY_INTRO_SLIDES[slideIndex];

  if (!slidesReady) {
    return <KipLoadingScreen progress={loadPct} />;
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#05070c] text-slate-100 select-none overflow-hidden px-3 py-3 sm:py-5">
      {/* Top minimal story bar */}
      <div
        className={`w-full max-w-2xl flex items-center justify-between shrink-0 px-1 transition-opacity duration-700 ${
          fadingOutToGame ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <span className="font-pixel text-[10px] sm:text-xs text-amber-400 tracking-wider">
          STORY INTRO · {slideIndex + 1}/{STORY_INTRO_SLIDES.length}
        </span>
        <button
          type="button"
          onClick={finishToRound1}
          disabled={fadingOutToGame}
          className="min-h-[36px] px-3 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white font-arcade text-xs font-bold tracking-wide transition-colors cursor-pointer"
        >
          SKIP
        </button>
      </div>

      {/* Center comic panel with smooth fade-in / fade-out */}
      <div className="flex-1 min-h-0 w-full flex items-center justify-center py-2 sm:py-3">
        <div
          className={`relative flex items-center justify-center rounded-xl overflow-hidden border-2 border-amber-500/85 bg-[#090d18] shadow-2xl shadow-black/80 transition-opacity duration-700 ease-in-out ${
            panelVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <canvas
            ref={canvasRef}
            aria-label={activeSlide.alt}
            role="img"
            className="block w-auto h-auto max-h-[75dvh] max-w-[92vw] sm:max-w-[82vw] object-contain"
          />
        </div>
      </div>

      {/* Bottom NEXT button */}
      <div
        className={`w-full max-w-md flex flex-col items-center gap-1.5 shrink-0 pb-1 transition-opacity duration-500 ${
          panelVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <button
          type="button"
          onClick={handleNext}
          disabled={fadingOutToGame}
          className="w-full min-h-[48px] px-6 rounded-lg bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-slate-950 font-pixel text-xs sm:text-sm tracking-wide shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 transition-transform cursor-pointer"
        >
          <span>
            {isLastSlide
              ? targetChampionName
                ? `FIGHT ${targetChampionName}`
                : 'ENTER THE RING'
              : 'NEXT'}
          </span>
          <ChevronRight className="w-5 h-5 shrink-0" />
        </button>
      </div>
    </div>
  );
};
