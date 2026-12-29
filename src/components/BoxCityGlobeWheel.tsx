import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Crown,
  Lock,
  Maximize2,
} from 'lucide-react';
import boxCitySkyBackdropUrl from '../assets/images/box_city_sky_backdrop_1797789652530.jpg';
import {
  getChampionByRound,
  getDefeatedOpenChampionCount,
  getDefeatedPreChampCount,
  isRound8Unlocked,
  isStoryRoundLocked,
  LOCK_ENDGAME_CHAMPIONS,
} from '../game/champions';
import type { ChampionPaletteId } from '../game/types';
import { BOX_CITY_FACTIONS, type BoxCityFaction } from '../game/factions';

const FACTION_COUNT = BOX_CITY_FACTIONS.length;
const STEP_DEG = 360 / FACTION_COUNT; // 40 deg per gym around the globe

/** Architectural scale & curb seating for each gym on the fisheye globe */
const BUILDING_SCALE_TUNING: Record<
  number,
  {
    widthMult: number;
    heightMult: number;
    seatOffsetPx: number;
  }
> = {
  1: {
    widthMult: 1.14,
    heightMult: 1.02,
    seatOffsetPx: 3,
  }, // Smoke's Gym (Fisheye green brick + curved sidewalk)
  2: {
    widthMult: 1.12,
    heightMult: 1.06,
    seatOffsetPx: 3,
  }, // Stone Hands Gym (La Forja Boxing Club + Mexican flag)
  3: {
    widthMult: 1.14,
    heightMult: 1.04,
    seatOffsetPx: 3,
  }, // Hitman's Gym (Hitman Boxing red-brick facade + fist banners)
  4: {
    widthMult: 1.14,
    heightMult: 1.02,
    seatOffsetPx: 3,
  }, // Pop-Man Gym (fisheye-warped storefront)
  5: {
    widthMult: 1.1,
    heightMult: 1.08,
    seatOffsetPx: 3,
  }, // Sweet Science Gym (Club Sweet Science neon facade + velvet ropes)
  6: {
    widthMult: 1.24,
    heightMult: 1.02,
    seatOffsetPx: 6,
  }, // Midway Carnival (fisheye-warped MIDWAY CARNIVAL Big-Top Tent)
  7: {
    widthMult: 1.18,
    heightMult: 1.06,
    seatOffsetPx: 14,
  }, // Big G's Backyard (User's custom curved backyard icon seated flush on the globe sidewalk)
  8: {
    widthMult: 1.16,
    heightMult: 1.08,
    seatOffsetPx: 2,
  }, // Louisville Coliseum (The Greatest travertine arena)
  9: {
    widthMult: 1.12,
    heightMult: 1.28,
    seatOffsetPx: 2,
  }, // Champ Penthouse (The Champ Luxury Club & Pavilion + twin helicopters)
};

function normalizeDeltaDeg(deg: number): number {
  let d = ((deg + 180) % 360 + 360) % 360 - 180;
  if (d === -180) d = 180;
  return d;
}

function shortestAngleToTarget(currentDeg: number, targetIndex: number): number {
  const desiredMod = -targetIndex * STEP_DEG;
  const delta = normalizeDeltaDeg(desiredMod - currentDeg);
  return currentDeg + delta;
}

function indexFromAngle(angleDeg: number): number {
  const raw = Math.round(-angleDeg / STEP_DEG);
  return ((raw % FACTION_COUNT) + FACTION_COUNT) % FACTION_COUNT;
}

export interface BoxCityGlobeWheelProps {
  selectedRound: number | null;
  unlockedChampions: ChampionPaletteId[];
  passedBoards?: number[];
  onSelectRound: (round: number) => void;
  onEnterGym?: (round: number) => void;
  onRequestExpand?: () => void;
  fullScreen?: boolean;
  compact?: boolean;
}

export const BoxCityGlobeWheel: React.FC<BoxCityGlobeWheelProps> = ({
  selectedRound,
  unlockedChampions,
  passedBoards = [],
  onSelectRound,
  onEnterGym,
  onRequestExpand,
  fullScreen = false,
  compact = false,
}) => {
  const initialIndex = Math.max(
    0,
    BOX_CITY_FACTIONS.findIndex((f) => f.round === (selectedRound ?? 1))
  );

  // Continuous wheel angle (in degrees). Building i sits at (i * STEP_DEG + wheelAngle).
  const [visualAngle, setVisualAngle] = useState<number>(-initialIndex * STEP_DEG);
  const [activeIndex, setActiveIndex] = useState<number>(initialIndex);
  const [isDragging, setIsDragging] = useState(false);
  const [skyError, setSkyError] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [stageSize, setStageSize] = useState<{ w: number; h: number }>({
    w: fullScreen ? 960 : 680,
    h: fullScreen ? 520 : 400,
  });

  const stageRef = useRef<HTMLDivElement | null>(null);
  const visualAngleRef = useRef<number>(-initialIndex * STEP_DEG);
  const targetAngleRef = useRef<number>(-initialIndex * STEP_DEG);
  const velocityRef = useRef<number>(0);
  const draggingRef = useRef<boolean>(false);
  const dragMovedRef = useRef<boolean>(false);
  const pointerStartXRef = useRef<number>(0);
  const pointerLastXRef = useRef<number>(0);
  const pointerLastTimeRef = useRef<number>(0);
  const lastWheelSnapRef = useRef<number>(0);
  const wheelAccumRef = useRef<number>(0);
  const reducedMotionRef = useRef<boolean>(false);

  useEffect(() => {
    try {
      reducedMotionRef.current = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
    } catch {
      reducedMotionRef.current = false;
    }
  }, []);

  // Measure container so the globe radius & building sizes scale fluidly from mobile to 1440p
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 40 && rect.height > 40) {
        setStageSize({ w: rect.width, h: rect.height });
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const commitIndex = useCallback(
    (idx: number) => {
      const safeIdx = ((idx % FACTION_COUNT) + FACTION_COUNT) % FACTION_COUNT;
      setActiveIndex(safeIdx);
      const faction = BOX_CITY_FACTIONS[safeIdx];
      if (faction && !isStoryRoundLocked(faction.round, unlockedChampions)) {
        onSelectRound(faction.round);
      }
    },
    [onSelectRound, unlockedChampions]
  );

  const rafIdRef = useRef<number | null>(null);
  const lastAnimTsRef = useRef<number>(0);

  const stopAnimLoop = useCallback(() => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  }, []);

  // On-demand 60fps animation loop for spring settling & drag momentum (0% CPU when idle!)
  const startAnimLoop = useCallback(() => {
    if (rafIdRef.current !== null) return;
    lastAnimTsRef.current = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastAnimTsRef.current) / 1000));
      lastAnimTsRef.current = now;

      if (draggingRef.current) {
        rafIdRef.current = null;
        return;
      }

      if (Math.abs(velocityRef.current) > 0.8) {
        // Coast with momentum, then snap smoothly to nearest gym
        visualAngleRef.current += velocityRef.current * dt;
        velocityRef.current *= Math.pow(0.06, dt);
        if (Math.abs(velocityRef.current) <= 18) {
          velocityRef.current = 0;
          const snappedIdx = indexFromAngle(visualAngleRef.current);
          targetAngleRef.current = shortestAngleToTarget(
            visualAngleRef.current,
            snappedIdx
          );
          commitIndex(snappedIdx);
        }
        setVisualAngle(visualAngleRef.current);
        rafIdRef.current = window.requestAnimationFrame(tick);
        return;
      }

      const diff = targetAngleRef.current - visualAngleRef.current;
      if (Math.abs(diff) > 0.05) {
        if (reducedMotionRef.current) {
          visualAngleRef.current = targetAngleRef.current;
          setVisualAngle(visualAngleRef.current);
          rafIdRef.current = null;
          return;
        }
        const lerp = 1 - Math.exp(-13 * dt);
        visualAngleRef.current += diff * lerp;
        setVisualAngle(visualAngleRef.current);
        rafIdRef.current = window.requestAnimationFrame(tick);
        return;
      }

      if (visualAngleRef.current !== targetAngleRef.current) {
        visualAngleRef.current = targetAngleRef.current;
        setVisualAngle(visualAngleRef.current);
      }
      rafIdRef.current = null;
    };

    rafIdRef.current = window.requestAnimationFrame(tick);
  }, [commitIndex]);

  useEffect(() => {
    return () => stopAnimLoop();
  }, [stopAnimLoop]);

  // Sync external selectedRound changes (e.g. clicking a gym in the bottom bar or side ledger)
  useEffect(() => {
    if (selectedRound === null) return;
    const idx = BOX_CITY_FACTIONS.findIndex((f) => f.round === selectedRound);
    if (idx === -1) return;
    setActiveIndex(idx);
    const nextTarget = shortestAngleToTarget(visualAngleRef.current, idx);
    targetAngleRef.current = nextTarget;
    velocityRef.current = 0;
    if (reducedMotionRef.current) {
      visualAngleRef.current = nextTarget;
      setVisualAngle(nextTarget);
    } else if (Math.abs(nextTarget - visualAngleRef.current) > 0.05) {
      startAnimLoop();
    }
  }, [selectedRound, startAnimLoop]);

  const spinBySteps = useCallback(
    (stepDelta: number) => {
      velocityRef.current = 0;
      const nextTarget =
        Math.round(targetAngleRef.current / STEP_DEG) * STEP_DEG -
        stepDelta * STEP_DEG;
      targetAngleRef.current = nextTarget;
      const idx = indexFromAngle(nextTarget);
      commitIndex(idx);
      startAnimLoop();
    },
    [commitIndex, startAnimLoop]
  );

  const spinToIndex = useCallback(
    (idx: number) => {
      velocityRef.current = 0;
      const nextTarget = shortestAngleToTarget(visualAngleRef.current, idx);
      targetAngleRef.current = nextTarget;
      commitIndex(idx);
      startAnimLoop();
    },
    [commitIndex, startAnimLoop]
  );

  // Keyboard Left/Right navigation when wheel is focused (or in fullScreen)
  useEffect(() => {
    if (!fullScreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        spinBySteps(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        spinBySteps(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullScreen, spinBySteps]);

  const pointerCapturedIdRef = useRef<number | null>(null);

  // Pointer drag / touch swipe handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow interactive buttons inside the overlay to work cleanly without swallowing clicks
    const target = e.target as HTMLElement;
    if (target.closest('button[data-wheel-control="true"]')) return;
    draggingRef.current = true;
    dragMovedRef.current = false;
    pointerCapturedIdRef.current = null;
    velocityRef.current = 0;
    pointerStartXRef.current = e.clientX;
    pointerLastXRef.current = e.clientX;
    pointerLastTimeRef.current = performance.now();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - pointerLastXRef.current;
    const totalDx = e.clientX - pointerStartXRef.current;
    if (!dragMovedRef.current && Math.abs(totalDx) > 7) {
      dragMovedRef.current = true;
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
        pointerCapturedIdRef.current = e.pointerId;
      } catch {
        // Ignore synthetic pointer capture errors
      }
    }
    if (!dragMovedRef.current) return;
    const now = performance.now();
    const dt = Math.max(0.004, (now - pointerLastTimeRef.current) / 1000);
    // Sensitivity scaled to stage width so one comfortable swipe covers ~2-3 gyms
    const degPerPx = 115 / Math.max(260, stageSize.w);
    const dAngle = dx * degPerPx;
    visualAngleRef.current += dAngle;
    targetAngleRef.current = visualAngleRef.current;
    velocityRef.current = Math.max(-360, Math.min(360, dAngle / dt));
    pointerLastXRef.current = e.clientX;
    pointerLastTimeRef.current = now;
    setVisualAngle(visualAngleRef.current);

    const nearestIdx = indexFromAngle(visualAngleRef.current);
    if (nearestIdx !== activeIndex) {
      setActiveIndex(nearestIdx);
    }
  };

  const finishDrag = (e?: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);

    if (e && pointerCapturedIdRef.current !== null) {
      try {
        e.currentTarget.releasePointerCapture(pointerCapturedIdRef.current);
      } catch {
        // Ignore release errors
      }
      pointerCapturedIdRef.current = null;
    }

    if (!dragMovedRef.current) return;

    if (Math.abs(velocityRef.current) < 42) {
      velocityRef.current = 0;
      const snappedIdx = indexFromAngle(visualAngleRef.current);
      targetAngleRef.current = shortestAngleToTarget(
        visualAngleRef.current,
        snappedIdx
      );
      commitIndex(snappedIdx);
    }
    startAnimLoop();
  };

  // Mouse wheel / trackpad horizontal or vertical scroll spins the city globe smoothly
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const dominant =
      Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(dominant) < 2) return;
    e.preventDefault();
    wheelAccumRef.current += dominant;
    const now = performance.now();
    if (Math.abs(wheelAccumRef.current) >= 34 && now - lastWheelSnapRef.current > 85) {
      const dir = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      lastWheelSnapRef.current = now;
      spinBySteps(dir);
    }
  };

  // Compute responsive globe geometry so all buildings rest flush on the curved sidewalk & look monumental in full-screen Story Mode
  const w = stageSize.w;
  const h = stageSize.h;
  const isPortrait = h > w * 1.06;
  const globeRadius = fullScreen
    ? isPortrait
      ? Math.max(320, Math.min(w * 1.04, h * 0.80))
      : Math.max(400, Math.min(w * 0.72, h * 1.15))
    : Math.max(240, Math.min(w * 0.78, h * 1.18));

  // Globe center sits below the bottom of the stage so the upper curved skyline sweeps across the frame and leaves maximum sky for huge buildings
  const crownY = fullScreen
    ? isPortrait
      ? h * 0.70
      : h * 0.69
    : compact
    ? h * 0.65
    : h * 0.63;
  const centerX = w * 0.5;
  const centerY = crownY + globeRadius;

  // Radial band layout (fractions of globeRadius) — guarantees zero gap between buildings, sidewalk, and road
  const sidewalkOuterRadius = globeRadius * 1.022; // Extends behind every building footprint so no sky ever peeks under corners
  const buildingSeatBaseRadius = globeRadius * 0.964; // Every building stands solidly ON the concrete sidewalk terrace
  const roadInnerRadius = globeRadius * 0.812; // Inner road curb above the dark globe title readout

  // Base building size before fisheye magnification — fills the full-screen Story Mode sky as big as possible without clipping even the tallest tower
  const availableSkyH = Math.max(200, crownY + globeRadius * 0.036 - 24);
  const baseBuildingSize = fullScreen
    ? isPortrait
      ? Math.max(168, Math.min(290, w * 0.58, availableSkyH / 1.68))
      : Math.max(195, Math.min(355, w * 0.40, availableSkyH / 1.72))
    : Math.max(
        96,
        Math.min(compact ? 132 : 168, h * 0.42, w * 0.34)
      );

  const defeatedSet = new Set<string>(unlockedChampions);
  const defeatedOpenCount = getDefeatedOpenChampionCount(unlockedChampions);
  const defeatedPreChampCount = getDefeatedPreChampCount(unlockedChampions);
  const round8Unlocked = isRound8Unlocked(unlockedChampions);

  const focusedIdx = indexFromAngle(visualAngle);
  const focusedFaction: BoxCityFaction =
    BOX_CITY_FACTIONS[focusedIdx] ?? BOX_CITY_FACTIONS[0];
  const focusedChamp = getChampionByRound(focusedFaction.round) ?? null;
  const focusedLocked = isStoryRoundLocked(
    focusedFaction.round,
    unlockedChampions
  );
  const focusedDefeated = defeatedSet.has(focusedFaction.champPalette);

  // Subtle moonlit sky drift based on continuous globe rotation (kept gentle so the close-up moon stays framed on the left)
  const skyShiftPx = Math.sin((visualAngle * Math.PI) / 180) * 5;

  // Static reversed knockout artwork sizing (1024x991) — pins Under Dog's head squarely in the far top-right corner (cropping past his shoulder) so his face is clearly seen while the punch & opponent blast across the upper-left sky
  const knockoutWidth = isPortrait
    ? Math.round(w * 1.28)
    : Math.round(Math.min(w * 0.94, h * 1.44));
  const knockoutHeight = Math.round(knockoutWidth * (991 / 1024));
  const knockoutLeftPx = Math.round(w * 0.99 - knockoutWidth * 0.865);
  const knockoutTopY = isPortrait
    ? Math.round(-knockoutHeight * 0.115)
    : Math.round(-knockoutHeight * 0.125);

  return (
    <div
      ref={stageRef}
      tabIndex={0}
      role="region"
      aria-label="Box City rotating curved skyline globe selector"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          spinBySteps(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          spinBySteps(-1);
        } else if (
          (e.key === 'Enter' || e.key === ' ') &&
          !focusedLocked &&
          onEnterGym
        ) {
          e.preventDefault();
          onSelectRound(focusedFaction.round);
          onEnterGym(focusedFaction.round);
        }
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onWheel={handleWheel}
      style={{ contain: 'layout style paint' }}
      className={`relative w-full overflow-hidden bg-[#060912] select-none touch-pan-y focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      } ${
        fullScreen
          ? 'h-full min-h-[300px] rounded-none border-0'
          : compact
          ? 'h-[268px] sm:h-[300px] rounded-xl border-2 border-[#05070c] shadow-[0_18px_48px_rgba(0,0,0,0.85)]'
          : 'h-[310px] sm:h-[360px] lg:h-[430px] rounded-xl border-2 border-[#05070c] shadow-[0_18px_48px_rgba(0,0,0,0.85)]'
      }`}
    >
      {/* 1. Dark Comic Moonlit Storm Sky Backdrop — zoomed closer with the full moon favoring the upper-left side */}
      {!skyError ? (
        <img
          src={boxCitySkyBackdropUrl}
          alt="Dark comic moonlit storm night sky over Box City"
          referrerPolicy="no-referrer"
          onError={() => setSkyError(true)}
          draggable={false}
          style={{
            objectPosition: isPortrait ? '23% 10%' : '20% 10%',
            transformOrigin: isPortrait ? '24% 34%' : '34% 32%',
            transform: isPortrait
              ? `translate3d(${(skyShiftPx * 0.5).toFixed(1)}px, -5%, 0) scale(1.30)`
              : `translate3d(${skyShiftPx.toFixed(1)}px, -3%, 0) scale(1.36)`,
          }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-95 will-change-transform z-0"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_16%,#334a78_0%,#0b1121_48%,#05070e_100%)] pointer-events-none z-0"
        />
      )}

      {/* Atmospheric skyline glow behind the centered 12 o'clock building */}
      <div
        aria-hidden="true"
        style={{
          left: `${centerX}px`,
          top: `${crownY - baseBuildingSize * 0.45}px`,
          width: `${baseBuildingSize * 2.25}px`,
          height: `${baseBuildingSize * 1.9}px`,
          background: focusedLocked
            ? 'radial-gradient(ellipse at center, rgba(148,163,184,0.22) 0%, rgba(15,23,42,0) 68%)'
            : `radial-gradient(ellipse at center, ${focusedFaction.accentHex}38 0%, rgba(245,158,11,0.12) 38%, rgba(5,7,14,0) 70%)`,
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none transition-colors duration-200 z-[2]"
      />

      {/* 1b. Static Reversed Knockout Backdrop — oversized, raised so the blue-trunks boxer's head sits in the top-right corner while the punch impact overlaps the left moon */}
      <div
        aria-hidden="true"
        style={{
          left: `${knockoutLeftPx}px`,
          top: `${knockoutTopY}px`,
          width: `${knockoutWidth}px`,
          height: `${knockoutHeight}px`,
          WebkitMaskImage:
            'linear-gradient(to bottom, black 72%, rgba(0,0,0,0.52) 88%, transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, black 72%, rgba(0,0,0,0.52) 88%, transparent 100%)',
        }}
        className="absolute pointer-events-none z-[4] select-none"
      >
        <img
          src="/assets/city/story_sky_knockout.png?v=1"
          alt=""
          draggable={false}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain object-top block select-none pointer-events-none opacity-95 drop-shadow-[0_12px_30px_rgba(3,7,18,0.88)]"
        />
      </div>

      {/* 2. Continuous Spinning Dark-Comic City Skyline Rising Solidly Behind Every Gym Thumbnail */}
      <div
        aria-hidden="true"
        style={{
          left: `${centerX}px`,
          top: `${centerY}px`,
          width: `${(((globeRadius * 1.01) / 0.82) * 2).toFixed(1)}px`,
          height: `${(((globeRadius * 1.01) / 0.82) * 2).toFixed(1)}px`,
          transform: `translate3d(-50%, -50%, 0) rotate(${visualAngle.toFixed(2)}deg)`,
        }}
        className="absolute pointer-events-none z-[10] will-change-transform"
      >
        <img
          src="/assets/versus/vs_city_skyline_ring.png?v=1"
          alt=""
          draggable={false}
          referrerPolicy="no-referrer"
          className="w-full h-full block select-none pointer-events-none"
        />
      </div>

      {/* 2a. Continuous Curved Dark-Comic Concrete Sidewalk Sprite BEHIND & UNDER All 9 Buildings */}
      <div
        aria-hidden="true"
        style={{
          left: `${centerX}px`,
          top: `${centerY}px`,
          width: `${(sidewalkOuterRadius * 2.0134).toFixed(1)}px`,
          height: `${(sidewalkOuterRadius * 2.0134).toFixed(1)}px`,
          transform: `translate3d(-50%, -50%, 0) rotate(${visualAngle.toFixed(2)}deg)`,
        }}
        className="absolute pointer-events-none z-[12] will-change-transform"
      >
        <img
          src="/assets/city/globe_sidewalk_ring.png?v=1"
          alt=""
          draggable={false}
          referrerPolicy="no-referrer"
          className="w-full h-full block select-none pointer-events-none drop-shadow-[0_-8px_24px_rgba(0,0,0,0.85)]"
        />
      </div>

      {/* 2b. All 9 Dark Comic Gym Buildings Seated Firmly ON the Curved Sidewalk */}
      <div className="absolute inset-0 pointer-events-none z-[20]">
        {BOX_CITY_FACTIONS.map((faction, idx) => {
          const rawDelta = normalizeDeltaDeg(idx * STEP_DEG + visualAngle);
          const absDelta = Math.abs(rawDelta);

          // Buildings rotating around the bottom back of the planet smoothly hide
          if (absDelta > 108) return null;

          // Fisheye lens magnification: centered gym swells up boldly, side gyms curve & recede
          const norm = absDelta / 44;
          const fisheyeBoost = Math.exp(-norm * norm * 0.72);
          const scale = 0.56 + 0.76 * fisheyeBoost;
          const opacity =
            absDelta > 82 ? Math.max(0, 1 - (absDelta - 82) / 26) : 1;

          // Slightly exaggerate angular spread near center for true fisheye lens feel
          const lensAngleDeg = rawDelta * (1 + 0.14 * fisheyeBoost);
          const rad = (lensAngleDeg * Math.PI) / 180;

          const tuning = BUILDING_SCALE_TUNING[faction.round] ?? {
            widthMult: 1,
            heightMult: 1,
            seatOffsetPx: 1,
          };

          // Seat EVERY building directly on top of the continuous concrete sidewalk terrace (zero floating gap, zero doorway clipping!)
          const rimRadius = buildingSeatBaseRadius - tuning.seatOffsetPx;
          const px = centerX + Math.sin(rad) * rimRadius;
          const py = centerY - Math.cos(rad) * rimRadius;

          // Subtle wide-angle fisheye 3D spherical wrap as each building rolls across the lens
          const fisheyeTiltY = -lensAngleDeg * 0.22;
          const fisheyeTiltX = fisheyeBoost * 4.2;

          const bWidth = Math.round(baseBuildingSize * tuning.widthMult);
          const bHeight = Math.round(baseBuildingSize * tuning.heightMult);

          const isFocused = idx === focusedIdx;
          const isLocked = isStoryRoundLocked(faction.round, unlockedChampions);
          const isDefeated = defeatedSet.has(faction.champPalette);
          const isBoardPassed =
            !isDefeated && !isLocked && passedBoards.includes(faction.round);
          const imgFailed = !!failedImages[faction.round];

          // Z-index strictly prioritizes centered building on top of flanking buildings
          const zIdx = 10 + Math.round(fisheyeBoost * 24);

          return (
            <button
              key={faction.champPalette}
              type="button"
              aria-label={
                isLocked
                  ? `${faction.gymName} — Locked`
                  : `${faction.gymName} · ${faction.district} · Champion ${faction.champName}`
              }
              aria-pressed={isFocused}
              onClick={(e) => {
                e.stopPropagation();
                if (dragMovedRef.current) return;
                if (isFocused) {
                  if (!isLocked) {
                    onSelectRound(faction.round);
                    if (onEnterGym) onEnterGym(faction.round);
                  }
                } else {
                  spinToIndex(idx);
                }
              }}
              style={{
                left: `${px.toFixed(1)}px`,
                top: `${py.toFixed(1)}px`,
                width: `${bWidth}px`,
                height: `${bHeight}px`,
                zIndex: zIdx,
                opacity: Number(opacity.toFixed(3)),
                transform: `translate3d(-50%, -100%, 0) rotate(${lensAngleDeg.toFixed(
                  2
                )}deg) perspective(680px) rotateY(${fisheyeTiltY.toFixed(
                  2
                )}deg) rotateX(${fisheyeTiltX.toFixed(2)}deg) scale(${scale.toFixed(
                  3
                )})`,
                transformOrigin: '50% 100%',
              }}
              className="group pointer-events-auto absolute flex flex-col items-center justify-end focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-lg cursor-pointer"
            >
              {/* Clean floating label stack above building icon: flanking name + small COMPLETED / BOARD PASSED text */}
              {(isDefeated && !isLocked) ||
              isBoardPassed ||
              (!isFocused && absDelta <= 68) ? (
                <div className="mb-1 flex flex-col items-center gap-0.5 pointer-events-none">
                  {!isFocused && absDelta <= 68 ? (
                    <span className="px-1 font-arcade text-[10px] sm:text-[11px] font-bold text-slate-200 whitespace-nowrap leading-none [text-shadow:0_2px_0_#000,0_0_8px_rgba(0,0,0,0.95)]">
                      {faction.shortName}
                    </span>
                  ) : null}
                  {isDefeated && !isLocked ? (
                    <span className="font-pixel text-[7px] sm:text-[8px] tracking-wider text-emerald-300 uppercase whitespace-nowrap leading-none [text-shadow:0_1.5px_0_#000,1px_1px_0_#000,-1px_-1px_0_#000,0_0_8px_rgba(0,0,0,0.95)]">
                      COMPLETED
                    </span>
                  ) : isBoardPassed ? (
                    <span className="font-pixel text-[7px] sm:text-[8px] tracking-wider text-amber-300 uppercase whitespace-nowrap leading-none [text-shadow:0_1.5px_0_#000,1px_1px_0_#000,-1px_-1px_0_#000,0_0_8px_rgba(0,0,0,0.95)]">
                      BOARD PASSED
                    </span>
                  ) : null}
                </div>
              ) : null}

              {/* Building Cutout Artwork seated firmly on the curved concrete sidewalk */}
              <div className="relative w-full h-full flex items-end justify-center">
                {/* Grounding contact shadow welding building foundation onto sidewalk (omitted for open-lawn Round 7 so it blends seamlessly with zero shadow) */}
                {faction.round !== 7 ? (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-[-3px] left-[8%] right-[8%] h-[10px] rounded-full bg-black/75 blur-[3px] pointer-events-none"
                  />
                ) : null}

                {!imgFailed ? (
                  <img
                    src={`/assets/city/gym_${faction.round}.png?v=15`}
                    alt={`${faction.gymName} dark comic building`}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [faction.round]: true,
                      }))
                    }
                    style={{
                      filter:
                        faction.round === 7
                          ? isLocked
                            ? 'grayscale(0.8) brightness(0.55)'
                            : isFocused
                            ? 'brightness(1.06)'
                            : 'brightness(0.8)'
                          : isFocused
                          ? isLocked
                            ? 'grayscale(0.75) brightness(0.6) drop-shadow(0 6px 12px rgba(0,0,0,0.9))'
                            : `brightness(1.06) drop-shadow(0 0 14px ${faction.accentHex}77)`
                          : isLocked
                          ? 'grayscale(0.85) brightness(0.5)'
                          : 'brightness(0.76)',
                    }}
                    className="relative z-10 max-w-full max-h-full w-auto h-auto object-contain object-bottom pointer-events-none"
                  />
                ) : (
                  <div className="relative z-10 w-[82%] h-[78%] rounded-t-lg border-2 border-[#05070c] bg-[#151c30] flex flex-col items-center justify-center p-2 text-center shadow-lg">
                    <span className="font-arcade text-xs font-bold text-amber-300">
                      {faction.shortName}
                    </span>
                  </div>
                )}

                {/* Lock marker only for locked endgame locations; uncompleted unlocked locations stay unmarked */}
                {isLocked ? (
                  <span
                    aria-hidden="true"
                    className="absolute z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#070a12]/90 border-2 border-amber-400/80 text-amber-300 flex items-center justify-center shadow-[0_4px_14px_rgba(0,0,0,0.9)]"
                  >
                    <Lock className="w-4 h-4" />
                  </span>
                ) : null}
              </div>
            </button>
          );
        })}
      </div>

      {/* 3. Front Curb & Curved Dark-Comic Cracked Asphalt Street Sprite Sweeping Right in Front of the Sidewalk */}
      <div
        aria-hidden="true"
        style={{
          left: `${centerX}px`,
          top: `${centerY}px`,
          width: `${(sidewalkOuterRadius * 2.0134).toFixed(1)}px`,
          height: `${(sidewalkOuterRadius * 2.0134).toFixed(1)}px`,
          transform: `translate3d(-50%, -50%, 0) rotate(${visualAngle.toFixed(2)}deg)`,
        }}
        className="absolute pointer-events-none z-[38] will-change-transform"
      >
        <img
          src="/assets/city/globe_road_ring.png?v=1"
          alt=""
          draggable={false}
          referrerPolicy="no-referrer"
          className="w-full h-full block select-none pointer-events-none drop-shadow-[0_-4px_12px_rgba(0,0,0,0.65)]"
        />
      </div>

      {/* 4. Crisp 12 O'Clock Horizon Pointer Tick cleanly tucked along the inner road curb */}
      <div
        aria-hidden="true"
        style={{ top: `${Math.round(centerY - roadInnerRadius) + 3}px` }}
        className="absolute left-1/2 -translate-x-1/2 z-50 w-0 h-0 border-l-[7px] border-r-[7px] border-b-[9px] border-l-transparent border-r-transparent border-b-amber-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)] pointer-events-none"
      />

      {/* 5. Top Controls: Cleared Counter (quiet text) & Expand Button */}
      <div className="absolute top-2.5 left-3 right-3 z-50 flex items-center justify-between gap-2 pointer-events-none">
        <div className="font-arcade text-[11px] sm:text-xs font-bold text-slate-200 [text-shadow:0_2px_4px_rgba(0,0,0,0.95)] flex items-center gap-1.5">
          <span className="text-amber-300">Swipe or Scroll Globe</span>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span className="tabular-nums text-slate-300">
            {focusedIdx + 1}/{FACTION_COUNT}
          </span>
        </div>
        {onRequestExpand ? (
          <button
            type="button"
            data-wheel-control="true"
            onClick={onRequestExpand}
            title="Open Full-Screen Box City Globe"
            className="pointer-events-auto min-h-[36px] px-2.5 py-1.5 rounded-md bg-[#070a12]/85 hover:bg-amber-400 text-slate-100 hover:text-slate-950 border border-slate-600/80 hover:border-amber-200 font-arcade text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shadow-[0_4px_12px_rgba(0,0,0,0.7)] transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5 shrink-0" />
            <span>Full Screen</span>
          </button>
        ) : null}
      </div>

      {/* 6. Lower-Center Globe Face Readout + Left/Right Spin Controls */}
      <div className="absolute inset-x-0 bottom-0 z-50 px-3 sm:px-5 pb-3 pt-4 bg-gradient-to-t from-[#05070e] via-[#05070e]/90 to-transparent flex items-end justify-between gap-2 pointer-events-none">
        <button
          type="button"
          data-wheel-control="true"
          onClick={() => spinBySteps(-1)}
          aria-label="Spin city globe left to previous gym"
          className="pointer-events-auto min-h-[44px] min-w-[44px] rounded-full bg-[#111728]/95 hover:bg-amber-400 text-slate-100 hover:text-slate-950 border border-slate-600/80 hover:border-amber-200 flex items-center justify-center shadow-[0_4px_14px_rgba(0,0,0,0.75)] transition-colors cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="min-w-0 flex-1 text-center px-1 pointer-events-auto">
          <div className="flex items-center justify-center gap-2 font-pixel text-xs sm:text-sm md:text-base text-white tracking-wide leading-tight truncate [text-shadow:0_2px_0_#000]">
            {focusedLocked ? (
              <Lock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            ) : focusedFaction.tier !== 'street' && !focusedDefeated ? (
              <Crown className="w-4 h-4 text-yellow-300 shrink-0" />
            ) : null}
            <span className="truncate">{focusedFaction.gymName}</span>
          </div>

          <div className="mt-1 flex items-center justify-center gap-1.5 font-arcade text-xs sm:text-[13px] font-bold leading-tight truncate">
            <span className="text-amber-300 truncate">
              {focusedFaction.champName}
            </span>
            <span className="text-slate-500 font-normal" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-300 truncate">
              {focusedFaction.district}
            </span>
            <span
              className="text-slate-500 font-normal hidden sm:inline"
              aria-hidden="true"
            >
              ·
            </span>
            <span
              className={`hidden sm:inline whitespace-nowrap ${
                focusedLocked
                  ? 'text-amber-400'
                  : focusedDefeated
                  ? 'text-emerald-400'
                  : focusedFaction.tier !== 'street'
                  ? 'text-yellow-300'
                  : 'text-slate-300'
              }`}
            >
              {focusedLocked
                ? 'Locked'
                : focusedDefeated
                ? 'Completed'
                : focusedFaction.tier === 'champ'
                ? 'Final Faction'
                : focusedFaction.tier === 'greatest'
                ? 'Apex Faction'
                : 'Open'}
            </span>
          </div>

          {!compact && focusedChamp ? (
            <p className="mt-0.5 font-arcade text-[11px] text-slate-400 truncate">
              {LOCK_ENDGAME_CHAMPIONS && focusedLocked
                ? focusedFaction.tier === 'greatest'
                  ? `Clear all 7 open gyms (${defeatedOpenCount}/7) to unlock`
                  : round8Unlocked
                  ? 'Beat The Greatest at Louisville Coliseum to unlock'
                  : `Clear all 7 gyms & The Greatest (${defeatedPreChampCount}/8) to unlock`
                : focusedChamp.tagline}
            </p>
          ) : null}
        </div>

        <button
          type="button"
          data-wheel-control="true"
          onClick={() => spinBySteps(1)}
          aria-label="Spin city globe right to next gym"
          className="pointer-events-auto min-h-[44px] min-w-[44px] rounded-full bg-[#111728]/95 hover:bg-amber-400 text-slate-100 hover:text-slate-950 border border-slate-600/80 hover:border-amber-200 flex items-center justify-center shadow-[0_4px_14px_rgba(0,0,0,0.75)] transition-colors cursor-pointer shrink-0"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
