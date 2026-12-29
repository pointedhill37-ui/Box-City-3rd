import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Crown,
  Lock,
  Maximize2,
  Swords,
  X,
} from 'lucide-react';
import {
  CHAMPION_ROSTER,
  getDefeatedOpenChampionCount,
  getDefeatedPreChampCount,
  isFinalBossFighterLocked,
  isStoryRoundLocked,
  isSubBossPaletteId,
  LOCK_ENDGAME_CHAMPIONS,
  SUB_BOSS_ROSTER,
  type VsFighterSpec,
} from '../game/champions';
import type { ChampionPaletteId, FighterPaletteId } from '../game/types';
import {
  VsBoxCityWordmark,
  VsFighterInfoFloat,
  VsFighterNameLogo,
} from './VsBoxCityWordmark';

export type VsWheelFilter = 'all' | 'champions' | 'sub_bosses';

export interface VsOpponentEntry {
  spec: VsFighterSpec;
  isSubBoss: boolean;
  tier: 'champion' | 'sub_boss' | 'apex';
  homeLabel: string;
  imageUrl: string;
  accentColor: string;
}

const HOME_LABELS: Record<FighterPaletteId, string> = {
  hero: 'Box City Streets',
  champ_joe: "Smoke's Boxing Gym",
  champ_stone: 'La Forja · Dockside',
  champ_hitman: 'Hitman Gym · Midtown',
  champ_pacman: 'Pop-Man Gym · Market',
  champ_sugar: 'Club Sweet Science',
  champ_gypsy: 'Midway Carnival Big-Top',
  street_red: "Big G's Backyard",
  champ_greatest: 'Louisville Coliseum',
  champ_champ: 'Champ Rooftop Ring',
  mask_up: 'Southside Alley',
  ghost: 'Midtown Corridor',
  dragon: 'Asian Market Street',
  clown_boxer: 'Midway Carnival Street',
  coach: 'Louisville Square',
  white_tiger: 'Champ Penthouse Ring',
  twin_guard: 'Club Sweet Science',
  street_black: 'Box City Streets',
  street_purple: 'Box City Streets',
  street_yellow: 'Box City Streets',
  monkey_red: 'Box City Streets',
  monkey_blue: 'Box City Streets',
  monkey_gold: 'Box City Streets',
  brawler_alley: 'Southside Alley',
  brawler_dock: 'Dockside Block',
  brawler_carnie: 'Midway Carnival',
  clown_trike: 'Midway Carnival',
  alley_dog: 'Southside Alley',
  rottweiler: 'Champ Penthouse Ring',
  brawler_club: 'Velvet Avenue',
  suburban_polo: 'Suburban Block',
  suburban_plaid: 'Suburban Block',
  suburban_grill: 'Suburban Block',
};

const FIGHTER_ACCENTS: Record<string, string> = {
  champ_joe: '#22c55e',
  champ_stone: '#ef4444',
  champ_hitman: '#facc15',
  champ_pacman: '#3b82f6',
  champ_sugar: '#a855f7',
  champ_gypsy: '#dc2626',
  street_red: '#f97316',
  champ_greatest: '#fde047',
  champ_champ: '#f59e0b',
  mask_up: '#4ade80',
  ghost: '#d97706',
  dragon: '#38bdf8',
  clown_boxer: '#f43f5e',
  coach: '#facc15',
  white_tiger: '#e2e8f0',
  twin_guard: '#fb7185',
};

/**
 * Per-fighter visual normalization so all 15 realistic dark-comic cutouts share
 * matching heroic scale & clean alignment along the curved globe rim.
 */
const FIGHTER_SCALE_TUNING: Record<string, { scale: number; sinkPx: number }> = {
  champ_joe: { scale: 1.0, sinkPx: 20 },
  champ_stone: { scale: 0.98, sinkPx: 20 },
  champ_hitman: { scale: 1.08, sinkPx: 18 },
  champ_pacman: { scale: 1.0, sinkPx: 22 },
  champ_sugar: { scale: 1.0, sinkPx: 22 },
  champ_gypsy: { scale: 1.02, sinkPx: 22 },
  street_red: { scale: 1.02, sinkPx: 18 },
  champ_greatest: { scale: 1.02, sinkPx: 20 },
  champ_champ: { scale: 1.04, sinkPx: 20 },
  mask_up: { scale: 0.98, sinkPx: 20 },
  ghost: { scale: 0.98, sinkPx: 22 },
  dragon: { scale: 0.98, sinkPx: 20 },
  clown_boxer: { scale: 0.96, sinkPx: 18 },
  coach: { scale: 0.95, sinkPx: 18 },
  white_tiger: { scale: 1.0, sinkPx: 18 },
  twin_guard: { scale: 1.02, sinkPx: 14 },
};

export const VS_OPPONENT_ROSTER: VsOpponentEntry[] = [
  ...CHAMPION_ROSTER.map((spec): VsOpponentEntry => ({
    spec,
    isSubBoss: false,
    tier:
      spec.palette === 'champ_greatest' || spec.palette === 'champ_champ'
        ? 'apex'
        : 'champion',
    homeLabel: HOME_LABELS[spec.palette] ?? 'Box City Arena',
    imageUrl:
      spec.palette === 'champ_gypsy'
        ? `/assets/versus/${spec.palette}.png?v=3`
        : `/assets/versus/${spec.palette}.png`,
    accentColor: FIGHTER_ACCENTS[spec.palette] ?? '#f59e0b',
  })),
  ...SUB_BOSS_ROSTER.map((spec): VsOpponentEntry => ({
    spec,
    isSubBoss: true,
    tier: spec.palette === 'white_tiger' ? 'apex' : 'sub_boss',
    homeLabel: HOME_LABELS[spec.palette] ?? 'Box City Street',
    imageUrl:
      spec.palette === 'coach' || spec.palette === 'twin_guard'
        ? `/assets/versus/${spec.palette}.png?v=2`
        : `/assets/versus/${spec.palette}.png`,
    accentColor: FIGHTER_ACCENTS[spec.palette] ?? '#a855f7',
  })),
];

export const UNDERDOG_COMIC_URL = '/assets/versus/hero.png';

function normalizeAngle(deg: number): number {
  let a = deg % 360;
  if (a > 180) a -= 360;
  if (a < -180) a += 360;
  return a;
}

function shortestDelta(fromDeg: number, toDeg: number): number {
  return normalizeAngle(toDeg - fromDeg);
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export interface VsFighterGlobeWheelProps {
  selectedPalette: FighterPaletteId;
  unlockedChampions: ChampionPaletteId[];
  unlockedSubBosses?: FighterPaletteId[];
  filter?: VsWheelFilter;
  onSelectOpponent: (fighter: VsFighterSpec) => void;
  onFightOpponent?: (fighter: VsFighterSpec) => void;
  onRequestExpand?: () => void;
  compact?: boolean;
  fullScreen?: boolean;
}

export const VsFighterGlobeWheel: React.FC<VsFighterGlobeWheelProps> = ({
  selectedPalette,
  unlockedChampions,
  unlockedSubBosses = [],
  filter = 'all',
  onSelectOpponent,
  onFightOpponent,
  onRequestExpand,
  compact = false,
  fullScreen = false,
}) => {
  const items = useMemo(() => {
    if (filter === 'champions') {
      return VS_OPPONENT_ROSTER.filter((e) => !e.isSubBoss);
    }
    if (filter === 'sub_bosses') {
      return VS_OPPONENT_ROSTER.filter((e) => e.isSubBoss);
    }
    return VS_OPPONENT_ROSTER;
  }, [filter]);

  const count = items.length;
  const stepDeg = 360 / Math.max(1, count);

  const initialIdx = useMemo(() => {
    const idx = items.findIndex((e) => e.spec.palette === selectedPalette);
    return idx >= 0 ? idx : 0;
  }, [items, selectedPalette]);

  const [rotationDeg, setRotationDeg] = useState<number>(
    () => -initialIdx * stepDeg
  );
  const [isDragging, setIsDragging] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [stageSize, setStageSize] = useState<{ w: number; h: number }>({
    w: compact ? 360 : fullScreen ? 960 : 680,
    h: compact ? 300 : fullScreen ? 520 : 455,
  });
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const stageRef = useRef<HTMLDivElement | null>(null);
  const rotRef = useRef<number>(-initialIdx * stepDeg);
  const targetRotRef = useRef<number>(-initialIdx * stepDeg);
  const velRef = useRef<number>(0); // degrees per second
  const draggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const pointerCapturedIdRef = useRef<number | null>(null);
  const pointerStartXRef = useRef(0);
  const lastXRef = useRef(0);
  const samplesRef = useRef<Array<{ angle: number; t: number }>>([]);
  const rafRef = useRef<number | null>(null);
  const dragFlushRafRef = useRef<number | null>(null);
  const lastAnimTsRef = useRef<number>(0);
  const lastWheelSnapRef = useRef<number>(0);
  const wheelAccumRef = useRef<number>(0);
  const itemsRef = useRef(items);
  const stepDegRef = useRef(stepDeg);
  const selectedPaletteRef = useRef(selectedPalette);
  const lastCommittedPaletteRef = useRef<FighterPaletteId>(selectedPalette);
  const prevItemsRef = useRef(items);
  const unlockedRef = useRef(unlockedChampions);
  const unlockedSubBossesRef = useRef(unlockedSubBosses);
  const onSelectRef = useRef(onSelectOpponent);
  const stageWidthRef = useRef(stageSize.w);
  const visualSpreadGainRef = useRef(count >= 12 ? 1.42 : count >= 8 ? 1.05 : 0.92);

  useEffect(() => {
    itemsRef.current = items;
    stepDegRef.current = stepDeg;
    visualSpreadGainRef.current =
      items.length >= 12 ? 1.42 : items.length >= 8 ? 1.05 : 0.92;
  }, [items, stepDeg]);

  useEffect(() => {
    selectedPaletteRef.current = selectedPalette;
    unlockedRef.current = unlockedChampions;
    unlockedSubBossesRef.current = unlockedSubBosses;
    onSelectRef.current = onSelectOpponent;
  }, [selectedPalette, unlockedChampions, unlockedSubBosses, onSelectOpponent]);

  useEffect(() => {
    stageWidthRef.current = stageSize.w;
  }, [stageSize.w]);

  const defeatedSet = useMemo(
    () => new Set<string>([...unlockedChampions, ...unlockedSubBosses]),
    [unlockedChampions, unlockedSubBosses]
  );
  const defeatedOpenCount = getDefeatedOpenChampionCount(unlockedChampions);
  const defeatedPreChampCount = getDefeatedPreChampCount(unlockedChampions);

  // Responsive ResizeObserver for smooth curved wheel scaling
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ w: rect.width, h: rect.height });
      }
    };
    update();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const getIndexForRotation = useCallback((rot: number): number => {
    const curItems = itemsRef.current;
    const step = stepDegRef.current;
    if (curItems.length === 0) return 0;
    const raw = Math.round(-rot / step);
    return ((raw % curItems.length) + curItems.length) % curItems.length;
  }, []);

  const commitCenteredFighter = useCallback((idx: number) => {
    const entry = itemsRef.current[idx];
    if (!entry) return;
    const locked = isFinalBossFighterLocked(
      entry.spec.palette,
      unlockedRef.current,
      unlockedSubBossesRef.current
    );
    if (!locked) {
      lastCommittedPaletteRef.current = entry.spec.palette;
      if (entry.spec.palette !== selectedPaletteRef.current) {
        onSelectRef.current(entry.spec);
      }
    }
  }, []);

  const stopAnim = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (dragFlushRafRef.current !== null) {
      cancelAnimationFrame(dragFlushRafRef.current);
      dragFlushRafRef.current = null;
    }
  }, []);

  // Story-Mode-matched dt-based momentum & spring settle loop (0% CPU when idle)
  const startAnimLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    lastAnimTsRef.current = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(
        0.05,
        Math.max(0.001, (now - lastAnimTsRef.current) / 1000)
      );
      lastAnimTsRef.current = now;

      if (draggingRef.current) {
        rafRef.current = null;
        return;
      }

      if (Math.abs(velRef.current) > 0.8) {
        rotRef.current += velRef.current * dt;
        // Silky low-friction glide across fighters before snapping cleanly to center
        velRef.current *= Math.pow(0.085, dt);
        if (Math.abs(velRef.current) <= 20) {
          velRef.current = 0;
          const step = stepDegRef.current;
          const snappedRot = Math.round(rotRef.current / step) * step;
          targetRotRef.current = snappedRot;
          commitCenteredFighter(getIndexForRotation(snappedRot));
          setIsSpinning(false);
        }
        setRotationDeg(rotRef.current);
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      const diff = targetRotRef.current - rotRef.current;
      if (Math.abs(diff) > 0.05) {
        if (prefersReducedMotion()) {
          rotRef.current = targetRotRef.current;
          setRotationDeg(rotRef.current);
          setIsSpinning(false);
          rafRef.current = null;
          return;
        }
        const lerp = 1 - Math.exp(-13 * dt);
        rotRef.current += diff * lerp;
        setRotationDeg(rotRef.current);
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      if (rotRef.current !== targetRotRef.current) {
        rotRef.current = targetRotRef.current;
        setRotationDeg(rotRef.current);
      }
      setIsSpinning(false);
      rafRef.current = null;
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [commitCenteredFighter, getIndexForRotation]);

  const animateToIndex = useCallback(
    (idx: number) => {
      const step = stepDegRef.current;
      const desired = -idx * step;
      const delta = shortestDelta(rotRef.current, desired);
      velRef.current = 0;
      const nextTarget = rotRef.current + delta;
      targetRotRef.current = nextTarget;
      commitCenteredFighter(idx);
      if (prefersReducedMotion()) {
        rotRef.current = nextTarget;
        setRotationDeg(nextTarget);
        setIsSpinning(false);
        return;
      }
      if (Math.abs(delta) > 0.05) {
        startAnimLoop();
      }
    },
    [commitCenteredFighter, startAnimLoop]
  );

  // Re-sync wheel rotation ONLY when filter changes or parent selects an opponent externally
  useEffect(() => {
    const itemsChanged = prevItemsRef.current !== items;
    prevItemsRef.current = items;

    if (
      !itemsChanged &&
      selectedPalette === lastCommittedPaletteRef.current
    ) {
      return;
    }

    lastCommittedPaletteRef.current = selectedPalette;
    const idx = items.findIndex((e) => e.spec.palette === selectedPalette);
    const targetIdx = idx >= 0 ? idx : 0;
    const expectedRot = -targetIdx * stepDeg;
    const delta = shortestDelta(rotRef.current, expectedRot);
    if (!draggingRef.current && Math.abs(delta) > 0.5) {
      velRef.current = 0;
      targetRotRef.current = rotRef.current + delta;
      if (prefersReducedMotion()) {
        rotRef.current = targetRotRef.current;
        setRotationDeg(rotRef.current);
      } else {
        startAnimLoop();
      }
    }
  }, [selectedPalette, items, stepDeg, startAnimLoop]);

  useEffect(() => {
    return () => {
      stopAnim();
    };
  }, [stopAnim]);

  const stepWheel = useCallback(
    (dir: 1 | -1) => {
      const curItems = itemsRef.current;
      const step = stepDegRef.current;
      const baseRot =
        Math.abs(velRef.current) > 0.8 ? rotRef.current : targetRotRef.current;
      const nextTarget = Math.round(baseRot / step) * step - dir * step;
      const nextIdx =
        (((Math.round(-nextTarget / step) % curItems.length) +
          curItems.length) %
          curItems.length);
      velRef.current = 0;
      targetRotRef.current = nextTarget;
      commitCenteredFighter(nextIdx);
      if (prefersReducedMotion()) {
        rotRef.current = nextTarget;
        setRotationDeg(nextTarget);
        return;
      }
      startAnimLoop();
    },
    [commitCenteredFighter, startAnimLoop]
  );

  // Pointer drag / touch swipe handlers — matched to Story Mode's effortless finger spin
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button[data-wheel-control="true"]')) {
      return;
    }
    stopAnim();
    velRef.current = 0;
    draggingRef.current = true;
    dragMovedRef.current = false;
    pointerCapturedIdRef.current = null;
    pointerStartXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    const now = performance.now();
    samplesRef.current = [{ angle: rotRef.current, t: now }];
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const totalDx = e.clientX - pointerStartXRef.current;
    if (!dragMovedRef.current) {
      if (Math.abs(totalDx) <= 5) return;
      dragMovedRef.current = true;
      setIsDragging(true);
      setIsSpinning(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
        pointerCapturedIdRef.current = e.pointerId;
      } catch {
        // Ignore synthetic pointer capture issues
      }
    }

    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    if (dx === 0) return;

    const now = performance.now();
    // Scale sensitivity to viewport width & visualSpreadGain so swiping across the road feels 1:1 like Story Mode
    const visualDegPerPx =
      132 / Math.max(260, Math.min(680, stageWidthRef.current));
    const degPerPx = visualDegPerPx / visualSpreadGainRef.current;
    const dDeg = dx * degPerPx;

    rotRef.current += dDeg;
    targetRotRef.current = rotRef.current;

    const samples = samplesRef.current;
    samples.push({ angle: rotRef.current, t: now });
    const cutoff = now - 110;
    while (samples.length > 2 && samples[0].t < cutoff) {
      samples.shift();
    }

    // Batch visual commits to at most once per animation frame (prevents 120Hz/240Hz touch event flooding)
    if (dragFlushRafRef.current === null) {
      dragFlushRafRef.current = requestAnimationFrame(() => {
        dragFlushRafRef.current = null;
        setRotationDeg(rotRef.current);
      });
    }
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);

    if (dragFlushRafRef.current !== null) {
      cancelAnimationFrame(dragFlushRafRef.current);
      dragFlushRafRef.current = null;
      setRotationDeg(rotRef.current);
    }

    if (pointerCapturedIdRef.current !== null) {
      try {
        e.currentTarget.releasePointerCapture(pointerCapturedIdRef.current);
      } catch {
        // Ignore release errors
      }
      pointerCapturedIdRef.current = null;
    }

    if (!dragMovedRef.current) {
      setIsSpinning(false);
      return;
    }

    // Compute true flick velocity from rolling 110ms window so a tiny pause/jitter on finger lift never kills momentum
    const now = performance.now();
    const samples = samplesRef.current;
    let flickVel = 0;
    if (samples.length >= 2) {
      const newest = samples[samples.length - 1];
      if (now - newest.t < 90) {
        const cutoff = now - 110;
        let oldest = samples[0];
        for (let i = 0; i < samples.length - 1; i++) {
          if (samples[i].t >= cutoff) {
            oldest = samples[i];
            break;
          }
        }
        const spanSec = (newest.t - oldest.t) / 1000;
        if (spanSec >= 0.008) {
          flickVel = Math.max(
            -460,
            Math.min(460, (newest.angle - oldest.angle) / spanSec)
          );
        }
      }
    }
    samplesRef.current = [];

    if (Math.abs(flickVel) >= 28) {
      velRef.current = flickVel;
      setIsSpinning(true);
    } else {
      velRef.current = 0;
      const step = stepDegRef.current;
      const snappedRot = Math.round(rotRef.current / step) * step;
      targetRotRef.current = snappedRot;
      commitCenteredFighter(getIndexForRotation(snappedRot));
      setIsSpinning(false);
    }
    startAnimLoop();
  };

  // Mouse wheel / trackpad scroll spins smoothly step-by-step just like Story Mode
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const primary =
      Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(primary) < 2) return;
    e.preventDefault();
    wheelAccumRef.current += primary;
    const now = performance.now();
    if (
      Math.abs(wheelAccumRef.current) >= 32 &&
      now - lastWheelSnapRef.current > 80
    ) {
      const dir = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      lastWheelSnapRef.current = now;
      stepWheel(dir);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepWheel(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepWheel(-1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      const entry = items[centeredIdx];
      if (
        entry &&
        !isFinalBossFighterLocked(
          entry.spec.palette,
          unlockedChampions,
          unlockedSubBosses
        )
      ) {
        e.preventDefault();
        onSelectOpponent(entry.spec);
        onFightOpponent?.(entry.spec);
      }
    }
  };

  const centeredIdx = getIndexForRotation(rotationDeg);
  const focusedEntry = items[centeredIdx] ?? items[0];
  const focusedLocked = focusedEntry
    ? isFinalBossFighterLocked(
        focusedEntry.spec.palette,
        unlockedChampions,
        unlockedSubBosses
      )
    : false;

  // Curved Boxing-Ring Globe geometry
  const W = stageSize.w;
  const H = stageSize.h;
  const globeRadius = fullScreen
    ? Math.max(430, Math.min(820, W * 0.68))
    : Math.max(
        compact ? 240 : 350,
        Math.min(compact ? 340 : 560, W * (compact ? 0.74 : 0.6))
      );
  const rimTopY = H * (compact ? 0.68 : fullScreen ? 0.72 : 0.68);
  const globeCenterX = W / 2;
  const globeCenterY = rimTopY + globeRadius;

  // In fullScreen Versus Mode, scale the fighter big with clean sky headroom so the floating 3D BOX CITY logo shines right behind their head
  const maxFullScreenH = Math.max(220, rimTopY - 64);
  const maxFullScreenW = W * (W < 540 ? 0.9 : 0.56);
  const baseFighterH = fullScreen
    ? Math.max(
        185,
        Math.min(maxFullScreenH / 1.22, maxFullScreenW / 0.94, 510)
      )
    : Math.max(
        compact ? 122 : 176,
        Math.min(compact ? 158 : 220, H * (compact ? 0.52 : 0.49))
      );

  // Spread visual angular placement slightly wider when there are 15 fighters so neighbors never crowd the hero
  const visualSpreadGain = count >= 12 ? 1.42 : count >= 8 ? 1.05 : 0.92;
  // Lockstep rotation angle for both the street ring and city skyline ring so they spin 1:1 with the fighters
  const wheelVisualAngle = rotationDeg * visualSpreadGain;
  // globe_road_ring.png has its concrete curb at r = 540/600 (0.90) & inner road edge at 473.5/600 (0.7892)
  const roadRingDiameter = (globeRadius / 0.9) * 2;
  const roadInnerTopY = globeCenterY - globeRadius * (473.5 / 540);
  // vs_city_skyline_ring.png has its sidewalk curb base at r = 574/700 (0.82) — seated 2px into the street curb for zero seam
  const skylineRingDiameter = ((globeRadius - 2) / 0.82) * 2;

  const focusedAccent = focusedEntry?.accentColor ?? '#f59e0b';

  return (
    <div
      className={
        fullScreen
          ? 'w-full h-full flex flex-col select-none'
          : 'w-full flex flex-col gap-2 select-none'
      }
    >
      {/* Main Interactive Dark-Comic Rotating Fighter Wheel Stage */}
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="rotating fighter wheel"
        aria-label="Box City Versus Fighter Wheel — drag, scroll, or use left and right arrows to choose your opponent"
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onWheel={handleWheel}
        onKeyDown={handleKeyDown}
        style={{ contain: 'layout style paint' }}
        className={`relative w-full overflow-hidden bg-[#060914] touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        } ${
          fullScreen
            ? 'h-full min-h-[280px] rounded-none border-0'
            : compact
            ? 'h-[310px] sm:h-[345px] rounded-lg border-2 border-[#05070c] shadow-[0_18px_46px_rgba(0,0,0,0.88)]'
            : 'h-[430px] xl:h-[465px] rounded-lg border-2 border-[#05070c] shadow-[0_18px_46px_rgba(0,0,0,0.88)]'
        }`}
      >
        {/* Dramatic Dark-Comic Arena Spotlight Backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 68% 58% at 50% 44%, ${
              focusedLocked ? 'rgba(100,116,139,0.22)' : `${focusedAccent}2b`
            } 0%, rgba(16,24,44,0.68) 46%, rgba(5,8,18,0.98) 100%)`,
          }}
        />

        {/* Twin overhead boxing-arena spotlight beams focused onto 12 o'clock */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-55"
          style={{
            background:
              'conic-gradient(from 156deg at 18% -8%, rgba(251,191,36,0.14) 0deg, transparent 26deg), conic-gradient(from 178deg at 82% -8%, rgba(59,130,246,0.15) 0deg, transparent 26deg)',
          }}
        />

        {/* Subtle graphic-novel halftone dot atmosphere */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-[0.09]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(248,250,252,0.85) 1px, transparent 1px)',
            backgroundSize: '12px 12px',
          }}
        />

        {/* Top-left subtle wheel cue */}
        <div className="absolute top-2.5 left-3 z-30 pointer-events-none flex items-center gap-2 font-arcade text-[11px] sm:text-xs text-slate-300/90 [text-shadow:0_2px_4px_#000]">
          <span className="font-pixel text-[9px] sm:text-[10px] text-amber-400">
            {centeredIdx + 1}/{count}
          </span>
          <span aria-hidden="true" className="text-slate-500">
            ·
          </span>
          <span className="hidden sm:inline">Drag or Scroll to Spin Fighters</span>
          <span className="sm:hidden">Swipe to Spin</span>
        </div>

        {/* Full-screen expand button */}
        {onRequestExpand ? (
          <button
            type="button"
            data-wheel-control="true"
            onClick={onRequestExpand}
            title="Open Full-Screen Dark Comic Fighter Wheel"
            className="absolute top-2.5 right-2.5 z-30 min-h-[36px] px-2.5 py-1.5 rounded-md bg-[#070a12]/85 hover:bg-amber-400 text-slate-100 hover:text-slate-950 border border-slate-600/80 hover:border-amber-200 font-arcade text-xs font-bold flex items-center gap-1.5 backdrop-blur-[2px] shadow-[0_4px_12px_rgba(0,0,0,0.65)] transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Full Wheel</span>
          </button>
        ) : null}

        {/* Left / Right Tactile Spin Buttons (>=44px touch targets) */}
        <button
          type="button"
          data-wheel-control="true"
          aria-label="Spin wheel to previous fighter"
          onClick={() => stepWheel(-1)}
          className="absolute left-2 sm:left-3 top-[46%] -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#080c17]/85 hover:bg-amber-400 text-slate-100 hover:text-slate-950 border border-slate-600/80 hover:border-amber-200 flex items-center justify-center shadow-[0_6px_16px_rgba(0,0,0,0.75)] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          data-wheel-control="true"
          aria-label="Spin wheel to next fighter"
          onClick={() => stepWheel(1)}
          className="absolute right-2 sm:right-3 top-[46%] -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#080c17]/85 hover:bg-amber-400 text-slate-100 hover:text-slate-950 border border-slate-600/80 hover:border-amber-200 flex items-center justify-center shadow-[0_6px_16px_rgba(0,0,0,0.75)] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Floating 3D Styled "BOX CITY" Graphic-Art Wordmarks Orbiting & Rotating Behind Each Fighter */}
        <div className="absolute inset-0 pointer-events-none z-[8]">
          {items.map((entry, idx) => {
            const rawAngle = normalizeAngle(idx * stepDeg + rotationDeg);
            const visualAngle = rawAngle * visualSpreadGain;
            const isVisible = Math.abs(visualAngle) <= 82;

            const wmWidth = Math.round(
              Math.max(
                185,
                Math.min(520, W * 0.88, baseFighterH * (fullScreen ? 1.54 : 1.42))
              )
            );
            const isCentered = idx === centeredIdx;
            const isLocked = isFinalBossFighterLocked(
              entry.spec.palette,
              unlockedChampions,
              unlockedSubBosses
            );

            let style: React.CSSProperties;
            if (!isVisible) {
              style = {
                position: 'absolute',
                left: 0,
                top: 0,
                transform: 'translate3d(-9999px, -9999px, 0)',
                visibility: 'hidden',
                opacity: 0,
              };
            } else {
              const rad = (visualAngle * Math.PI) / 180;
              const norm = Math.min(1, Math.abs(visualAngle) / 72);
              const focus = Math.pow(Math.max(0, Math.cos(rad * 1.15)), 2.0);
              const fighterFisheye = fullScreen
                ? 0.54 + 0.66 * focus
                : 0.56 + 0.78 * focus;

              const rWordmark =
                globeRadius +
                baseFighterH * fighterFisheye * (fullScreen ? 0.93 : 0.96);
              const wx = globeCenterX + Math.sin(rad) * rWordmark;
              const rawWy = globeCenterY - Math.cos(rad) * rWordmark;
              const wmScale = 0.54 + 0.48 * focus;
              const minSafeCenterY = Math.max(
                58,
                wmWidth * 0.56 * wmScale * 0.46 + 18
              );
              const wy = Math.max(minSafeCenterY, rawWy);

              const wmOpacity = Math.max(
                0.2,
                (1 - norm * 0.68) * (0.68 + 0.32 * focus)
              );
              const wmTiltZ = visualAngle * 0.76;
              const wmTurnY = -visualAngle * 0.5;
              const wmPitchX = 5 * focus;

              style = {
                position: 'absolute',
                left: 0,
                top: 0,
                transform: `translate3d(${wx.toFixed(1)}px, ${wy.toFixed(
                  1
                )}px, 0) translate3d(-50%, -50%, 0) perspective(950px) rotate(${wmTiltZ.toFixed(
                  2
                )}deg) rotateY(${wmTurnY.toFixed(2)}deg) rotateX(${wmPitchX.toFixed(
                  2
                )}deg) scale(${wmScale.toFixed(3)})`,
                zIndex: Math.round(4 + focus * 10),
                opacity: Number(wmOpacity.toFixed(3)),
                visibility: 'visible',
                willChange: 'transform, opacity',
              };
            }

            return (
              <div
                key={`bc-bg-${entry.spec.palette}`}
                style={style}
                className="pointer-events-none"
              >
                <VsBoxCityWordmark
                  palette={entry.spec.palette}
                  focused={isCentered && !isSpinning}
                  locked={isLocked}
                  widthPx={wmWidth}
                  floatDelaySec={-(idx * 0.75)}
                  paused={isSpinning || !isVisible}
                />
              </div>
            );
          })}
        </div>

        {/* Curved Rotating Dark-Comic Fighter Cutouts Standing Tall Behind the Solid City Skyline */}
        <div className="absolute inset-0 pointer-events-none z-[15]">
          {items.map((entry, idx) => {
            const rawAngle = normalizeAngle(idx * stepDeg + rotationDeg);
            const visualAngle = rawAngle * visualSpreadGain;
            const isVisible = Math.abs(visualAngle) <= 84;

            const isCentered = idx === centeredIdx;
            const isLocked = isFinalBossFighterLocked(
              entry.spec.palette,
              unlockedChampions,
              unlockedSubBosses
            );
            const isDefeated = defeatedSet.has(entry.spec.palette);
            const imgFailed = Boolean(failedImages[entry.spec.palette]);

            let style: React.CSSProperties;
            if (!isVisible) {
              style = {
                position: 'absolute',
                left: 0,
                top: 0,
                transform: 'translate3d(-9999px, -9999px, 0)',
                visibility: 'hidden',
                opacity: 0,
                pointerEvents: 'none',
              };
            } else {
              const rad = (visualAngle * Math.PI) / 180;
              const norm = Math.min(1, Math.abs(visualAngle) / 70);
              const focus = Math.pow(Math.max(0, Math.cos(rad * 1.15)), 2.2);

              const fisheyeScale = fullScreen
                ? 0.54 + 0.66 * focus
                : 0.56 + 0.78 * focus;
              const tuning = FIGHTER_SCALE_TUNING[entry.spec.palette] ?? {
                scale: 1,
                sinkPx: 20,
              };
              const totalScale = fisheyeScale * tuning.scale;

              const sink = fullScreen
                ? Math.min(8, tuning.sinkPx * 0.34) * (0.75 + 0.25 * focus)
                : tuning.sinkPx * (0.72 + 0.28 * focus);
              const rAnchor = globeRadius - sink;
              const x = globeCenterX + Math.sin(rad) * rAnchor;
              const y = globeCenterY - Math.cos(rad) * rAnchor;

              const zIndex = Math.round(10 + focus * 18);
              const opacity = Math.max(0.28, 1 - norm * 0.62);
              const tiltDeg = visualAngle * 0.52;

              style = {
                position: 'absolute',
                left: 0,
                top: 0,
                transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(
                  1
                )}px, 0) translate3d(-50%, -100%, 0) rotate(${tiltDeg.toFixed(
                  2
                )}deg) scale(${totalScale.toFixed(3)})`,
                transformOrigin: '50% 100%',
                zIndex,
                opacity: Number(opacity.toFixed(3)),
                visibility: 'visible',
                willChange: 'transform, opacity',
              };
            }

            return (
              <div
                key={entry.spec.palette}
                style={style}
                className={isVisible ? 'pointer-events-auto' : 'pointer-events-none'}
              >
                <button
                  type="button"
                  aria-label={`${entry.spec.name} — ${
                    isLocked
                      ? 'Locked'
                      : entry.isSubBoss
                      ? 'Sub-Boss'
                      : 'Champion'
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (dragMovedRef.current) return;
                    if (isCentered) {
                      if (!isLocked) {
                        onSelectOpponent(entry.spec);
                        onFightOpponent?.(entry.spec);
                      }
                    } else {
                      animateToIndex(idx);
                    }
                  }}
                  className={`relative group flex flex-col items-center focus:outline-none ${
                    isLocked && isCentered
                      ? 'cursor-not-allowed'
                      : 'cursor-pointer'
                  }`}
                >
                  {/* Dramatic comic aura glow behind centered fighter (shown when settled for zero spin lag) */}
                  {isCentered && !isSpinning ? (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-2 bottom-3 top-4 rounded-full blur-2xl pointer-events-none"
                      style={{
                        background: isLocked
                          ? 'rgba(148,163,184,0.22)'
                          : `${entry.accentColor}48`,
                      }}
                    />
                  ) : null}

                  {!imgFailed ? (
                    <img
                      src={entry.imageUrl}
                      alt={`${entry.spec.name} dark comic portrait`}
                      decoding="async"
                      draggable={false}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [entry.spec.palette]: true,
                        }))
                      }
                      style={{
                        height: `${baseFighterH}px`,
                        width: 'auto',
                        maxWidth: `${
                          baseFighterH *
                          (entry.spec.palette === 'twin_guard' ? 1.28 : 1.12)
                        }px`,
                        filter: isLocked
                          ? 'brightness(0.28) grayscale(0.95)'
                          : !isSpinning && isCentered
                          ? `drop-shadow(0 0 12px ${entry.accentColor}66)`
                          : 'none',
                      }}
                      className="block object-contain object-bottom select-none pointer-events-none"
                    />
                  ) : (
                    <div
                      style={{
                        height: `${baseFighterH * 0.8}px`,
                        width: `${baseFighterH * 0.58}px`,
                      }}
                      className="rounded-lg border border-slate-700 bg-slate-900/90 flex flex-col items-center justify-center p-2 text-center"
                    >
                      <span className="font-pixel text-[10px] text-amber-400">
                        {entry.spec.name}
                      </span>
                    </div>
                  )}

                  {/* Defeated / Apex micro-marker above centered fighter */}
                  {isCentered && !isLocked && (isDefeated || entry.tier === 'apex') ? (
                    <span
                      aria-hidden="true"
                      className={`absolute -top-3 flex items-center gap-1 font-arcade text-[10px] font-bold uppercase tracking-wider [text-shadow:0_2px_4px_#000] ${
                        isDefeated ? 'text-emerald-400' : 'text-amber-300'
                      }`}
                    >
                      {entry.tier === 'apex' ? (
                        <Crown className="w-3.5 h-3.5" />
                      ) : (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      )}
                    </span>
                  ) : null}
                </button>
              </div>
            );
          })}
        </div>

        {/* Rotating Dark-Comic City Skyline Overlapping Solidly Along the Spinning Street */}
        <div
          aria-hidden="true"
          style={{
            left: 0,
            top: 0,
            width: `${skylineRingDiameter.toFixed(1)}px`,
            height: `${skylineRingDiameter.toFixed(1)}px`,
            transform: `translate3d(${globeCenterX.toFixed(
              1
            )}px, ${globeCenterY.toFixed(
              1
            )}px, 0) translate3d(-50%, -50%, 0) rotate(${wheelVisualAngle.toFixed(
              2
            )}deg)`,
          }}
          className="absolute pointer-events-none z-[24] will-change-transform"
        >
          <img
            src="/assets/versus/vs_city_skyline_ring.png?v=1"
            alt=""
            draggable={false}
            referrerPolicy="no-referrer"
            className="w-full h-full block select-none pointer-events-none"
          />
        </div>

        {/* Floating 3D Fighter Name Logos Hovering Over Each Fighter's Stomach in Their Matching Font & Style */}
        <div className="absolute inset-0 pointer-events-none z-[25]">
          {items.map((entry, idx) => {
            const rawAngle = normalizeAngle(idx * stepDeg + rotationDeg);
            const visualAngle = rawAngle * visualSpreadGain;
            const isVisible = Math.abs(visualAngle) <= 78;

            const nameWidth = Math.round(
              Math.max(
                150,
                Math.min(410, W * 0.76, baseFighterH * (fullScreen ? 1.16 : 1.06))
              )
            );
            const isCentered = idx === centeredIdx;
            const isLocked = isFinalBossFighterLocked(
              entry.spec.palette,
              unlockedChampions,
              unlockedSubBosses
            );

            let style: React.CSSProperties;
            if (!isVisible) {
              style = {
                position: 'absolute',
                left: 0,
                top: 0,
                transform: 'translate3d(-9999px, -9999px, 0)',
                visibility: 'hidden',
                opacity: 0,
              };
            } else {
              const rad = (visualAngle * Math.PI) / 180;
              const norm = Math.min(1, Math.abs(visualAngle) / 70);
              const focus = Math.pow(Math.max(0, Math.cos(rad * 1.15)), 2.2);
              const fighterFisheye = fullScreen
                ? 0.54 + 0.66 * focus
                : 0.56 + 0.78 * focus;
              const tuning = FIGHTER_SCALE_TUNING[entry.spec.palette] ?? {
                scale: 1,
                sinkPx: 20,
              };
              const sink = fullScreen
                ? Math.min(8, tuning.sinkPx * 0.34) * (0.75 + 0.25 * focus)
                : tuning.sinkPx * (0.72 + 0.28 * focus);

              const rStomach =
                globeRadius -
                sink +
                baseFighterH * fighterFisheye * tuning.scale * 0.5;
              const nx = globeCenterX + Math.sin(rad) * rStomach;
              const ny = globeCenterY - Math.cos(rad) * rStomach;

              const nameScale = 0.46 + 0.56 * focus;
              const nameOpacity = Math.max(0.22, 1 - norm * 0.72);
              const nameTiltZ = visualAngle * 0.52;
              const nameTurnY = -visualAngle * 0.42;

              style = {
                position: 'absolute',
                left: 0,
                top: 0,
                transform: `translate3d(${nx.toFixed(1)}px, ${ny.toFixed(
                  1
                )}px, 0) translate3d(-50%, -50%, 0) perspective(900px) rotate(${nameTiltZ.toFixed(
                  2
                )}deg) rotateY(${nameTurnY.toFixed(2)}deg) scale(${nameScale.toFixed(
                  3
                )})`,
                zIndex: Math.round(10 + focus * 18),
                opacity: Number(nameOpacity.toFixed(3)),
                visibility: 'visible',
                willChange: 'transform, opacity',
              };
            }

            return (
              <div
                key={`vs-name3d-${entry.spec.palette}`}
                style={style}
                className="pointer-events-none"
              >
                <VsFighterNameLogo
                  palette={entry.spec.palette}
                  name={entry.spec.name}
                  focused={isCentered && !isSpinning}
                  locked={isLocked}
                  widthPx={nameWidth}
                  floatDelaySec={-(idx * 0.75 + 1.4)}
                  paused={isSpinning || !isVisible}
                />
              </div>
            );
          })}
        </div>

        {/* Rotating Dark-Comic Cracked Asphalt Street & Curb Sweeping Beneath the City Skyline */}
        <div
          aria-hidden="true"
          style={{
            left: 0,
            top: 0,
            width: `${roadRingDiameter.toFixed(1)}px`,
            height: `${roadRingDiameter.toFixed(1)}px`,
            transform: `translate3d(${globeCenterX.toFixed(
              1
            )}px, ${globeCenterY.toFixed(
              1
            )}px, 0) translate3d(-50%, -50%, 0) rotate(${wheelVisualAngle.toFixed(
              2
            )}deg)`,
          }}
          className="absolute pointer-events-none z-[26] will-change-transform"
        >
          <img
            src="/assets/city/globe_road_ring.png?v=1"
            alt=""
            draggable={false}
            referrerPolicy="no-referrer"
            className="w-full h-full block select-none pointer-events-none drop-shadow-[0_-4px_14px_rgba(0,0,0,0.75)]"
          />
        </div>

        {/* Bold 12 o'clock Golden Pointer Tick tucked cleanly along the inner street curb */}
        <div
          aria-hidden="true"
          style={{ top: `${Math.round(roadInnerTopY) + 2}px` }}
          className="absolute left-1/2 -translate-x-1/2 z-[28] w-0 h-0 border-l-[7px] border-r-[7px] border-b-[9px] border-l-transparent border-r-transparent border-b-amber-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)] pointer-events-none"
        />

        {/* Floating Small 3D Fighter Info (Home Arena, Lock/Unlock & Tagline) Orbiting Underneath the Spinning Road at the Bottom */}
        <div className="absolute inset-0 pointer-events-none z-[29]">
          {items.map((entry, idx) => {
            const rawAngle = normalizeAngle(idx * stepDeg + rotationDeg);
            const visualAngle = rawAngle * visualSpreadGain;
            const inArc = Math.abs(visualAngle) <= 58;

            const isCentered = idx === centeredIdx;
            const isLocked = isFinalBossFighterLocked(
              entry.spec.palette,
              unlockedChampions,
              unlockedSubBosses
            );
            const isDefeated = defeatedSet.has(entry.spec.palette);

            const primaryLine = isLocked
              ? `LOCKED · ${entry.homeLabel}`
              : `${entry.homeLabel}${isDefeated ? ' · DEFEATED' : ''}`;
            const secondaryLine =
              isLocked && LOCK_ENDGAME_CHAMPIONS
                ? isSubBossPaletteId(entry.spec.palette)
                  ? `BEAT ${entry.spec.name} IN STORY MODE (ROUND ${entry.spec.round})`
                  : entry.spec.palette === 'champ_greatest'
                  ? `BEAT ALL 7 CHAMPIONS (${defeatedOpenCount}/7) IN VS OR STORY`
                  : `BEAT ALL 7 CHAMPS + GREATEST (${defeatedPreChampCount}/8) IN VS OR STORY`
                : !compact
                ? entry.spec.tagline
                : undefined;

            const underRoadTopY = roadInnerTopY + 11;
            const underRoadSpace = Math.max(44, H - underRoadTopY - 4);
            const underRoadCenterY = underRoadTopY + underRoadSpace * 0.5;
            const rUnderRoad = Math.max(80, globeCenterY - underRoadCenterY);

            const aspectRatio = secondaryLine ? 116 / 560 : 64 / 560;
            const maxWidthForSpace = (underRoadSpace * 0.96) / aspectRatio;
            const infoWidth = Math.round(
              Math.max(240, Math.min(600, W * 0.96, maxWidthForSpace))
            );

            let isVisible = false;
            let style: React.CSSProperties;

            if (inArc) {
              const rad = (visualAngle * Math.PI) / 180;
              const focus = Math.pow(Math.max(0, Math.cos(rad * 1.2)), 2.2);
              const infoOpacity = Math.max(0, Math.pow(focus, 1.45));
              if (infoOpacity >= 0.06) {
                isVisible = true;
                const infoScale = 0.64 + 0.36 * focus;
                const ix = globeCenterX + Math.sin(rad) * rUnderRoad;
                const iy = globeCenterY - Math.cos(rad) * rUnderRoad;
                const infoTiltZ = visualAngle * 0.36;
                const infoTurnY = -visualAngle * 0.32;
                style = {
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  transform: `translate3d(${ix.toFixed(1)}px, ${iy.toFixed(
                    1
                  )}px, 0) translate3d(-50%, -50%, 0) perspective(900px) rotate(${infoTiltZ.toFixed(
                    2
                  )}deg) rotateY(${infoTurnY.toFixed(2)}deg) scale(${infoScale.toFixed(
                    3
                  )})`,
                  zIndex: Math.round(10 + focus * 18),
                  opacity: Number(infoOpacity.toFixed(3)),
                  visibility: 'visible',
                  willChange: 'transform, opacity',
                };
              } else {
                style = {
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  transform: 'translate3d(-9999px, -9999px, 0)',
                  visibility: 'hidden',
                  opacity: 0,
                };
              }
            } else {
              style = {
                position: 'absolute',
                left: 0,
                top: 0,
                transform: 'translate3d(-9999px, -9999px, 0)',
                visibility: 'hidden',
                opacity: 0,
              };
            }

            return (
              <div
                key={`vs-info3d-${entry.spec.palette}`}
                style={style}
                className="pointer-events-none"
              >
                <VsFighterInfoFloat
                  palette={entry.spec.palette}
                  primaryLine={primaryLine}
                  secondaryLine={secondaryLine}
                  focused={isCentered && !isSpinning}
                  locked={isLocked}
                  defeated={isDefeated}
                  widthPx={infoWidth}
                  floatDelaySec={-(idx * 0.75 + 2.1)}
                  paused={isSpinning || !isVisible}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface VsFighterWheelShowcaseProps {
  selectedPalette: FighterPaletteId;
  unlockedChampions: ChampionPaletteId[];
  unlockedSubBosses?: FighterPaletteId[];
  filter: VsWheelFilter;
  onChangeFilter: (f: VsWheelFilter) => void;
  onSelectOpponent: (fighter: VsFighterSpec) => void;
  onFightOpponent: (fighter: VsFighterSpec) => void;
  onOpenFullWheel: () => void;
}

/**
 * Desktop left-column showcase matching BoxCityFactionMap in Story Mode.
 */
export const VsFighterWheelShowcase: React.FC<VsFighterWheelShowcaseProps> = ({
  selectedPalette,
  unlockedChampions,
  unlockedSubBosses = [],
  filter,
  onChangeFilter,
  onSelectOpponent,
  onFightOpponent,
  onOpenFullWheel,
}) => {
  const unlockedOpponents = VS_OPPONENT_ROSTER.filter(
    (e) =>
      !isFinalBossFighterLocked(
        e.spec.palette,
        unlockedChampions,
        unlockedSubBosses
      )
  ).length;

  return (
    <div className="w-full flex flex-col gap-2">
      <div className="flex items-end justify-between gap-3 px-0.5">
        <div className="min-w-0">
          <h2 className="font-pixel text-[11px] sm:text-xs text-blue-400 tracking-wide">
            VERSUS OPPONENT WHEEL
          </h2>
          <p className="font-arcade text-xs text-slate-300 mt-0.5 leading-snug">
            Spin the dark comic fighter wheel to pick who Under Dog fights next.
          </p>
        </div>

        <div className="shrink-0 flex items-center gap-2">
          <div className="flex items-center gap-0.5 p-0.5 rounded-md bg-[#0b0e18] border border-slate-800">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'champions', label: 'Champs' },
                { id: 'sub_bosses', label: 'Sub-Boss' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeFilter(tab.id)}
                className={`px-2 py-1 rounded font-arcade text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  filter === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <span className="font-arcade text-xs text-emerald-400 font-bold tabular-nums whitespace-nowrap">
            {unlockedOpponents}/{VS_OPPONENT_ROSTER.length} Open
          </span>
        </div>
      </div>

      <VsFighterGlobeWheel
        selectedPalette={selectedPalette}
        unlockedChampions={unlockedChampions}
        unlockedSubBosses={unlockedSubBosses}
        filter={filter}
        onSelectOpponent={onSelectOpponent}
        onFightOpponent={onFightOpponent}
        onRequestExpand={onOpenFullWheel}
      />
    </div>
  );
};

interface VsFighterFullWheelModalProps {
  open: boolean;
  selectedPalette: FighterPaletteId;
  arenaRound: number;
  unlockedChampions: ChampionPaletteId[];
  unlockedSubBosses?: FighterPaletteId[];
  filter: VsWheelFilter;
  onChangeFilter: (f: VsWheelFilter) => void;
  onSelectOpponent: (fighter: VsFighterSpec) => void;
  onChangeArenaRound: (round: number) => void;
  onFightOpponent: (fighter: VsFighterSpec) => void;
  onClose: () => void;
}

const ARENA_SHORT_NAMES = [
  'Southside Alley',
  'Dockside Block',
  'Hitman Gym',
  'Pop-Man Gym',
  'Velvet Avenue',
  'Carnival Tent',
  'Backyard Ring',
  'Coliseum Ring',
  'Champ Rooftop',
];

/**
 * Full-screen dark comic Versus Fighter Wheel modal matching BoxCityFullMapModal.
 */
export const VsFighterFullWheelModal: React.FC<VsFighterFullWheelModalProps> = ({
  open,
  selectedPalette,
  arenaRound,
  unlockedChampions,
  unlockedSubBosses = [],
  filter,
  onChangeFilter,
  onSelectOpponent,
  onChangeArenaRound,
  onFightOpponent,
  onClose,
}) => {
  const [heroImgError, setHeroImgError] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const filteredList =
    filter === 'champions'
      ? VS_OPPONENT_ROSTER.filter((e) => !e.isSubBoss)
      : filter === 'sub_bosses'
      ? VS_OPPONENT_ROSTER.filter((e) => e.isSubBoss)
      : VS_OPPONENT_ROSTER;

  const selectedEntry =
    VS_OPPONENT_ROSTER.find((e) => e.spec.palette === selectedPalette) ??
    VS_OPPONENT_ROSTER[0];
  const selectedLocked = isFinalBossFighterLocked(
    selectedEntry.spec.palette,
    unlockedChampions,
    unlockedSubBosses
  );
  const unlockedOpponents = VS_OPPONENT_ROSTER.filter(
    (e) =>
      !isFinalBossFighterLocked(
        e.spec.palette,
        unlockedChampions,
        unlockedSubBosses
      )
  ).length;
  const defeatedSet = new Set<string>([
    ...unlockedChampions,
    ...unlockedSubBosses,
  ]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Box City Versus Fighter Wheel"
      className="fixed inset-0 z-50 flex flex-col bg-[#05070e] text-slate-100 overflow-hidden"
    >
      {/* Top navigation strip */}
      <header className="shrink-0 flex items-center justify-between gap-2 sm:gap-3 px-3 sm:px-5 py-2.5 border-b border-slate-800/80 bg-[#0b0e18]">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-2.5 sm:px-3 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-100 font-arcade text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Back</span>
          </button>
          <div className="min-w-0">
            <h2 className="font-pixel text-[10px] sm:text-xs text-blue-400 tracking-wide truncate">
              VERSUS MODE · UNDER DOG VS ALL
            </h2>
            <div className="flex items-center gap-2 font-arcade text-[11px] sm:text-xs text-slate-400 leading-none mt-0.5 truncate">
              <span>{VS_OPPONENT_ROSTER.length} Opponents</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400 font-bold tabular-nums">
                {unlockedOpponents}/{VS_OPPONENT_ROSTER.length} Unlocked
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#05070e] border border-slate-800">
            {(
              [
                { id: 'all', label: `All (${VS_OPPONENT_ROSTER.length})` },
                { id: 'champions', label: 'Champs' },
                { id: 'sub_bosses', label: 'Sub-Boss' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeFilter(tab.id)}
                className={`min-h-[34px] px-2.5 rounded-md font-arcade text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  filter === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Versus Fighter Wheel"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-200 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Center hero full-screen rotating fighter wheel */}
      <div className="flex-1 min-h-0 flex items-center justify-center p-2 sm:p-4 lg:p-5 overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#11192e_0%,#05070e_78%)]">
        <div className="w-full h-full max-w-[1260px]">
          <VsFighterGlobeWheel
            selectedPalette={selectedPalette}
            unlockedChampions={unlockedChampions}
            unlockedSubBosses={unlockedSubBosses}
            filter={filter}
            onSelectOpponent={onSelectOpponent}
            onFightOpponent={onFightOpponent}
            fullScreen
          />
        </div>
      </div>

      {/* Bottom quick-tap opponent rail + arena selector + Fight CTA */}
      <footer className="shrink-0 border-t border-slate-800/90 bg-[#0b0e18] px-3 sm:px-5 py-2.5 space-y-2">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
          {filteredList.map((entry) => {
            const isLocked = isFinalBossFighterLocked(
              entry.spec.palette,
              unlockedChampions,
              unlockedSubBosses
            );
            const isDefeated = defeatedSet.has(entry.spec.palette);
            const isSelected = selectedEntry.spec.palette === entry.spec.palette;
            return (
              <button
                key={`vs-rail-${entry.spec.palette}`}
                type="button"
                disabled={isLocked}
                onClick={() => {
                  if (!isLocked) onSelectOpponent(entry.spec);
                }}
                className={`min-h-[36px] px-2.5 py-1 rounded-md border font-arcade text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors ${
                  isLocked
                    ? 'border-slate-800 bg-slate-950/80 text-slate-500 cursor-not-allowed'
                    : isSelected
                    ? 'border-blue-400 bg-blue-600 text-white cursor-pointer'
                    : isDefeated
                    ? 'border-emerald-500/50 bg-emerald-950/40 text-emerald-200 hover:border-emerald-400 cursor-pointer'
                    : entry.isSubBoss
                    ? 'border-purple-700/60 bg-[#150f24] text-purple-200 hover:border-purple-400 cursor-pointer'
                    : 'border-slate-700/80 bg-[#121728] text-slate-200 hover:border-amber-400/70 cursor-pointer'
                }`}
              >
                {isLocked ? (
                  <Lock className="w-3 h-3 shrink-0 text-amber-400/80" />
                ) : isDefeated ? (
                  <Check className="w-3 h-3 shrink-0" />
                ) : entry.tier === 'apex' ? (
                  <Crown className="w-3 h-3 shrink-0" />
                ) : null}
                <span>{entry.spec.name}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          {/* Locked Under Dog + Arena quick switcher */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-2 shrink-0">
              {!heroImgError ? (
                <img
                  src={UNDERDOG_COMIC_URL}
                  alt="Under Dog"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="w-10 h-10 rounded-md object-cover object-top border border-blue-500/60 bg-[#0d1424]"
                />
              ) : (
                <div className="w-10 h-10 rounded-md border border-blue-500/60 bg-[#0d1424] flex items-center justify-center font-pixel text-[8px] text-blue-300">
                  UD
                </div>
              )}
              <div className="leading-tight">
                <div className="font-pixel text-[10px] text-white">
                  UNDER DOG <span className="text-amber-400">VS</span>{' '}
                  <span className="text-red-400">{selectedEntry.spec.name}</span>
                </div>
                <div className="font-arcade text-xs text-slate-400 mt-0.5">
                  Arena {arenaRound} · {ARENA_SHORT_NAMES[arenaRound - 1]}
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-1 bg-[#05070e] p-1 rounded-md border border-slate-800">
              {ARENA_SHORT_NAMES.map((label, i) => {
                const rd = i + 1;
                const locked = isStoryRoundLocked(rd, unlockedChampions);
                const active = !locked && arenaRound === rd;
                return (
                  <button
                    key={`modal-arena-${rd}`}
                    type="button"
                    disabled={locked}
                    title={locked ? `Arena ${rd} Locked` : label}
                    onClick={() => {
                      if (!locked) onChangeArenaRound(rd);
                    }}
                    className={`w-7 h-7 rounded font-arcade text-xs font-bold flex items-center justify-center transition-colors ${
                      locked
                        ? 'text-slate-600 cursor-not-allowed'
                        : active
                        ? 'bg-blue-600 text-white cursor-pointer'
                        : 'text-slate-300 hover:bg-slate-800 cursor-pointer'
                    }`}
                  >
                    {locked ? <Lock className="w-3 h-3" /> : rd}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            disabled={selectedLocked}
            onClick={() => {
              if (!selectedLocked) onFightOpponent(selectedEntry.spec);
            }}
            className={`shrink-0 min-h-[46px] px-5 rounded-lg font-pixel text-[10px] sm:text-xs tracking-wide whitespace-nowrap transition-all flex items-center justify-center gap-2 ${
              !selectedLocked
                ? 'bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white shadow-lg shadow-blue-600/25 cursor-pointer'
                : 'bg-slate-800 border border-slate-700 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Swords className="w-4 h-4 shrink-0" />
            <span>
              {selectedLocked
                ? 'OPPONENT LOCKED'
                : `FIGHT ${selectedEntry.spec.name}`}
            </span>
          </button>
        </div>
      </footer>
    </div>
  );
};
