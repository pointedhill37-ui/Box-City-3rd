import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Lock, Pause, Play } from 'lucide-react';
import { arcadeAudio } from '../game/audio';
import { getSuperPunchSpec, SuperPunchSpec } from '../game/superPunches';
import { SuperPunchId } from '../game/types';

export interface TouchControlCallbacks {
  onMoveChange: (dir: {
    left: boolean;
    right: boolean;
    up: boolean;
    down: boolean;
  }) => void;
  onLight: () => void;
  onHook: () => void;
  onStraight: () => void;
  onBodyBlast: () => void;
  onDodge: () => void;
  onBlockChange: (held: boolean) => void;
  onCycleSuper?: () => void;
  onQuickPausePunches?: () => void;
}

interface TouchControlsProps extends TouchControlCallbacks {
  superStraightReady: boolean;
  bodyBlastUnlocked: boolean;
  isUnderDog?: boolean;
  activeSuperPunch?: SuperPunchSpec;
  unlockedSuperCount?: number;
  activeSuperIndex?: number;
  superUsesLeft?: number;
  superUsesMax?: number;
  quickPunchPaused?: boolean;
  variant?: 'deck' | 'overlay';
  rotated90?: boolean;
}

interface SuperDomePalette {
  topHex: string;
  midHex: string;
  bottomHex: string;
  ringHex: string;
  glowRgba: string;
  darkText?: boolean;
}

const SUPER_DOME_PALETTES: Record<SuperPunchId, SuperDomePalette> = {
  underdog_cross: {
    topHex: '#fef08a',
    midHex: '#eab308',
    bottomHex: '#854d0e',
    ringHex: '#fde047',
    glowRgba: 'rgba(250, 204, 21, 0.72)',
    darkText: true,
  },
  smoke_hook: {
    topHex: '#34d399',
    midHex: '#15803d',
    bottomHex: '#052e16',
    ringHex: '#4ade80',
    glowRgba: 'rgba(52, 211, 153, 0.72)',
  },
  stone_breaker: {
    topHex: '#fb923c',
    midHex: '#be123c',
    bottomHex: '#4c0519',
    ringHex: '#fdba74',
    glowRgba: 'rgba(251, 146, 60, 0.75)',
  },
  hitman_body: {
    topHex: '#fdba74',
    midHex: '#ea580c',
    bottomHex: '#7c2d12',
    ringHex: '#fb923c',
    glowRgba: 'rgba(249, 115, 22, 0.76)',
  },
  popman_pop: {
    topHex: '#7dd3fc',
    midHex: '#0284c7',
    bottomHex: '#082f49',
    ringHex: '#38bdf8',
    glowRgba: 'rgba(56, 189, 248, 0.78)',
  },
  sweet_flurry: {
    topHex: '#d8b4fe',
    midHex: '#7e22ce',
    bottomHex: '#3b0764',
    ringHex: '#c084fc',
    glowRgba: 'rgba(192, 132, 252, 0.78)',
  },
  gypsy_boom: {
    topHex: '#fca5a5',
    midHex: '#dc2626',
    bottomHex: '#7f1d1d',
    ringHex: '#f87171',
    glowRgba: 'rgba(248, 113, 113, 0.78)',
  },
  bigg_club: {
    topHex: '#ef4444',
    midHex: '#991b1b',
    bottomHex: '#450a0a',
    ringHex: '#f87171',
    glowRgba: 'rgba(239, 68, 68, 0.75)',
  },
  greatest_sting: {
    topHex: '#fef08a',
    midHex: '#ca8a04',
    bottomHex: '#713f12',
    ringHex: '#fde047',
    glowRgba: 'rgba(253, 224, 71, 0.82)',
    darkText: true,
  },
  champ_gold: {
    topHex: '#fef9c3',
    midHex: '#f59e0b',
    bottomHex: '#78350f',
    ringHex: '#fef08a',
    glowRgba: 'rgba(253, 224, 71, 0.9)',
    darkText: true,
  },
};

const DECK_SKIN_URL = '/assets/controller/boxcity_deck_skin.jpg?v=1';

export const TouchControls: React.FC<TouchControlsProps> = ({
  onMoveChange,
  onLight,
  onHook,
  onStraight,
  onBodyBlast,
  onDodge,
  onBlockChange,
  onCycleSuper,
  onQuickPausePunches,
  superStraightReady,
  bodyBlastUnlocked,
  isUnderDog = true,
  activeSuperPunch = getSuperPunchSpec('underdog_cross'),
  unlockedSuperCount = 1,
  activeSuperIndex = 0,
  superUsesLeft,
  superUsesMax,
  quickPunchPaused = false,
  variant = 'deck',
  rotated90 = false,
}) => {
  const padRef = useRef<HTMLDivElement | null>(null);
  const activePointerId = useRef<number | null>(null);
  const blockPointerId = useRef<number | null>(null);
  const lastPointerFireRef = useRef<Record<string, number>>({});
  const onMoveChangeRef = useRef(onMoveChange);
  onMoveChangeRef.current = onMoveChange;
  const onBlockChangeRef = useRef(onBlockChange);
  onBlockChangeRef.current = onBlockChange;

  const [knobOffset, setKnobOffset] = useState({ x: 0, y: 0 });
  const [blockActive, setBlockActive] = useState(false);
  const [pressedBtn, setPressedBtn] = useState<string | null>(null);
  const pressFlashTimerRef = useRef<number | null>(null);

  const flashPress = useCallback((id: string) => {
    setPressedBtn(id);
    if (pressFlashTimerRef.current !== null) {
      window.clearTimeout(pressFlashTimerRef.current);
    }
    pressFlashTimerRef.current = window.setTimeout(() => {
      pressFlashTimerRef.current = null;
      setPressedBtn((cur) => (cur === id ? null : cur));
    }, 115);
  }, []);

  // Ensure rotating between portrait deck and landscape overlay never leaves stick/block stuck or timers dangling
  useEffect(() => {
    return () => {
      if (pressFlashTimerRef.current !== null) {
        window.clearTimeout(pressFlashTimerRef.current);
        pressFlashTimerRef.current = null;
      }
      activePointerId.current = null;
      blockPointerId.current = null;
      onMoveChangeRef.current({
        left: false,
        right: false,
        up: false,
        down: false,
      });
      onBlockChangeRef.current(false);
    };
  }, []);

  const triggerButtonAction = useCallback(
    (id: string, cb: () => void, fromClickFallback = false) => {
      const now = performance.now();
      const lastPointerAt = lastPointerFireRef.current[id] ?? 0;
      if (fromClickFallback) {
        if (now - lastPointerAt < 320) return;
      } else {
        lastPointerFireRef.current[id] = now;
      }
      arcadeAudio.unlock();
      flashPress(id);
      cb();
    },
    [flashPress]
  );

  const rotated90Ref = useRef(rotated90);
  rotated90Ref.current = rotated90;

  const updateStickFromPoint = useCallback((clientX: number, clientY: number) => {
    const el = padRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const padSize = Math.min(rect.width, rect.height);
    const maxR = padSize * 0.36;

    const rawDx = clientX - cx;
    const rawDy = clientY - cy;
    // When parent gameplay container is CSS-rotated 90deg clockwise (Side View on a portrait phone):
    // local +X (right) = +clientY, local +Y (down) = -clientX
    let dx = rotated90Ref.current ? rawDy : rawDx;
    let dy = rotated90Ref.current ? -rawDx : rawDy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR && dist > 0) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    setKnobOffset({ x: dx, y: dy });

    const threshold = maxR * 0.24;
    onMoveChangeRef.current({
      left: dx < -threshold,
      right: dx > threshold,
      up: dy < -threshold,
      down: dy > threshold,
    });
  }, []);

  const resetStick = useCallback(() => {
    activePointerId.current = null;
    setKnobOffset({ x: 0, y: 0 });
    onMoveChangeRef.current({ left: false, right: false, up: false, down: false });
  }, []);

  const releaseBlock = useCallback(() => {
    if (blockPointerId.current === null && !blockActive) return;
    blockPointerId.current = null;
    setBlockActive(false);
    onBlockChangeRef.current(false);
  }, [blockActive]);

  // Global window pointer listeners guarantee multi-touch stick + block NEVER get stuck
  // even if a finger drags off the controller deck or off the iframe edge.
  useEffect(() => {
    const onWindowPointerMove = (e: PointerEvent) => {
      if (activePointerId.current === e.pointerId) {
        updateStickFromPoint(e.clientX, e.clientY);
      }
    };
    const onWindowPointerUp = (e: PointerEvent) => {
      if (activePointerId.current === e.pointerId) {
        resetStick();
      }
      if (blockPointerId.current === e.pointerId) {
        blockPointerId.current = null;
        setBlockActive(false);
        onBlockChangeRef.current(false);
      }
    };
    const onWindowResetAll = () => {
      if (activePointerId.current !== null) {
        resetStick();
      }
      if (blockPointerId.current !== null) {
        blockPointerId.current = null;
        setBlockActive(false);
        onBlockChangeRef.current(false);
      }
    };
    const onVisibility = () => {
      if (document.hidden) onWindowResetAll();
    };

    window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
    window.addEventListener('pointerup', onWindowPointerUp);
    window.addEventListener('pointercancel', onWindowPointerUp);
    window.addEventListener('blur', onWindowResetAll);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('pointermove', onWindowPointerMove);
      window.removeEventListener('pointerup', onWindowPointerUp);
      window.removeEventListener('pointercancel', onWindowPointerUp);
      window.removeEventListener('blur', onWindowResetAll);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [resetStick, updateStickFromPoint]);

  // Always allow a fresh pointerdown on the stick to claim control (prevents permanent stick lockouts)
  const handlePadDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    arcadeAudio.unlock();
    activePointerId.current = e.pointerId;
    updateStickFromPoint(e.clientX, e.clientY);
  };

  const handlePadMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerId.current !== e.pointerId) return;
    e.preventDefault();
    updateStickFromPoint(e.clientX, e.clientY);
  };

  const handlePadUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerId.current !== e.pointerId) return;
    e.preventDefault();
    resetStick();
  };

  const isUnlimited = Boolean(activeSuperPunch.unlimitedUses);
  const maxUses = superUsesMax ?? activeSuperPunch.maxUsesPerRound;
  const usesLeft = superUsesLeft ?? maxUses;
  const isSuperEmpty = isUnderDog && !isUnlimited && usesLeft <= 0;

  const superPalette: SuperDomePalette = isUnderDog
    ? SUPER_DOME_PALETTES[activeSuperPunch.id] ?? SUPER_DOME_PALETTES.underdog_cross
    : SUPER_DOME_PALETTES.underdog_cross;

  // Compute realistic 3D steel joystick shaft angle & length from center socket to moving ball-top
  const stickDist = Math.hypot(knobOffset.x, knobOffset.y);
  const stickAngleDeg =
    stickDist > 0.5 ? (Math.atan2(knobOffset.y, knobOffset.x) * 180) / Math.PI : -135;

  const superDomeBg = isSuperEmpty
    ? 'radial-gradient(circle at 35% 28%, #475569 0%, #1e293b 55%, #090d16 100%)'
    : `radial-gradient(circle at 35% 26%, ${superPalette.topHex} 0%, ${superPalette.midHex} 56%, ${superPalette.bottomHex} 100%)`;

  const superTextColor = isSuperEmpty
    ? 'text-slate-400'
    : superPalette.darkText
    ? 'text-slate-950'
    : 'text-white';

  const superTextShadow = isSuperEmpty
    ? 'none'
    : superPalette.darkText
    ? '0 1px 0 rgba(255,255,255,0.45)'
    : '0 1.5px 2px rgba(0,0,0,0.92)';

  if (variant === 'overlay') {
    const stickActive = activePointerId.current !== null || stickDist > 1;
    return (
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between select-none touch-none px-2.5 sm:px-4 pb-2 sm:pb-3"
        style={{
          paddingLeft: rotated90
            ? '14px'
            : 'max(12px, env(safe-area-inset-left))',
          paddingRight: rotated90
            ? '14px'
            : 'max(12px, env(safe-area-inset-right))',
          paddingBottom: rotated90
            ? '10px'
            : 'max(8px, env(safe-area-inset-bottom))',
        }}
      >
        {/* LEFT SIDE: Compact Transparent 8-Way Joystick + Side-Tucked Punches Toggle */}
        <div className="pointer-events-auto flex items-end gap-2">
          <div
            ref={padRef}
            onPointerDown={handlePadDown}
            onPointerMove={handlePadMove}
            onPointerUp={handlePadUp}
            onPointerCancel={handlePadUp}
            onLostPointerCapture={handlePadUp}
            aria-label="Movement Stick"
            style={{
              width: rotated90 ? 'clamp(82px, 24vw, 114px)' : 'clamp(82px, 27dvh, 116px)',
              height: rotated90 ? 'clamp(82px, 24vw, 114px)' : 'clamp(82px, 27dvh, 116px)',
            }}
            className={`relative rounded-full border-2 flex items-center justify-center touch-none cursor-pointer transition-opacity ${
              stickActive
                ? 'bg-slate-950/32 border-white/60 opacity-100 shadow-[0_0_16px_rgba(255,255,255,0.16)]'
                : 'bg-slate-950/15 border-white/28 opacity-75'
            }`}
          >
            {/* Subtle directional guides */}
            <span
              aria-hidden="true"
              className="absolute top-1 left-1/2 -translate-x-1/2 text-[8px] leading-none text-white/35 pointer-events-none"
            >
              ▲
            </span>
            <span
              aria-hidden="true"
              className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[8px] leading-none text-white/35 pointer-events-none"
            >
              ▼
            </span>
            <span
              aria-hidden="true"
              className="absolute left-1 top-1/2 -translate-y-1/2 text-[8px] leading-none text-white/35 pointer-events-none"
            >
              ◀
            </span>
            <span
              aria-hidden="true"
              className="absolute right-1 top-1/2 -translate-y-1/2 text-[8px] leading-none text-white/35 pointer-events-none"
            >
              ▶
            </span>

            {/* Steel shaft when deflected */}
            {stickDist > 1 ? (
              <div
                aria-hidden="true"
                style={{
                  left: '50%',
                  top: '50%',
                  width: `${Math.max(8, stickDist)}px`,
                  height: '7px',
                  transformOrigin: '0% 50%',
                  transform: `translateY(-50%) rotate(${stickAngleDeg.toFixed(1)}deg)`,
                  background:
                    'linear-gradient(180deg, rgba(226,232,240,0.75) 0%, rgba(100,116,139,0.6) 55%, rgba(15,23,42,0.6) 100%)',
                }}
                className="absolute rounded-full pointer-events-none"
              />
            ) : null}

            {/* Center pivot ring */}
            <div
              aria-hidden="true"
              className="absolute w-[18%] h-[18%] rounded-full bg-black/25 border border-white/20 pointer-events-none"
            />

            {/* Translucent glossy arcade ball-top */}
            <div
              aria-hidden="true"
              style={{
                transform: `translate3d(${knobOffset.x.toFixed(1)}px, ${knobOffset.y.toFixed(1)}px, 0)`,
                background:
                  'radial-gradient(circle at 34% 28%, rgba(226,232,240,0.78) 0%, rgba(100,116,139,0.58) 48%, rgba(30,41,59,0.65) 100%)',
                boxShadow:
                  '0 3px 10px rgba(0,0,0,0.4), inset 0 1.5px 3px rgba(255,255,255,0.4)',
              }}
              className="relative z-10 w-[42%] h-[42%] rounded-full border-2 border-white/60 pointer-events-none"
            />
          </div>

          {onQuickPausePunches ? (
            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                triggerButtonAction('pause', onQuickPausePunches);
              }}
              onClick={(e) => {
                e.stopPropagation();
                triggerButtonAction('pause', onQuickPausePunches, true);
              }}
              aria-label={
                quickPunchPaused
                  ? 'Resume fight'
                  : 'Pause to toggle super punches'
              }
              className={`mb-1 inline-flex items-center gap-1 px-2 py-1 rounded-full border font-arcade text-[9px] font-bold tracking-wide uppercase touch-none transition-all cursor-pointer ${
                pressedBtn === 'pause' ? 'scale-92' : ''
              } ${
                quickPunchPaused
                  ? 'bg-amber-400/90 border-white text-slate-950 shadow-[0_0_12px_rgba(251,191,36,0.85)]'
                  : 'bg-slate-950/25 border-white/25 text-white/80 hover:bg-slate-900/45'
              }`}
            >
              {quickPunchPaused ? (
                <Play className="w-2.5 h-2.5 fill-current" />
              ) : (
                <Pause className="w-2.5 h-2.5" />
              )}
              <span>{quickPunchPaused ? 'GO' : 'MOVES'}</span>
            </button>
          ) : null}
        </div>

        {/* RIGHT SIDE: Sleek Height-Scaled Transparent 2-Row Arcade Buttons */}
        <div className="pointer-events-auto flex items-end gap-2">
          {/* Compact Swap Super Pill tucked cleanly on the inner-bottom left of the button cluster */}
          {isUnderDog && onCycleSuper ? (
            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                triggerButtonAction('swap', onCycleSuper);
              }}
              onClick={() => triggerButtonAction('swap', onCycleSuper, true)}
              aria-label={`Swap Super Punch (${activeSuperIndex + 1} of ${unlockedSuperCount})`}
              className={`mb-1 inline-flex items-center gap-1 px-2 py-1 rounded-full border font-arcade text-[9px] font-extrabold tracking-wide uppercase touch-none transition-all cursor-pointer ${
                pressedBtn === 'swap'
                  ? 'scale-92 bg-amber-400/75 border-white text-slate-950'
                  : 'bg-amber-500/18 border-amber-300/55 text-amber-200 hover:bg-amber-500/32'
              }`}
            >
              <span>SWAP</span>
              <span className="px-1 rounded bg-black/40 text-amber-300 tabular-nums">
                {activeSuperIndex + 1}/{unlockedSuperCount}
              </span>
            </button>
          ) : null}

          <div className="flex flex-col items-end gap-1.5">
            {/* Top Row: BLOCK · SLIP · SUPER */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                aria-label="Block"
                onPointerDown={(e) => {
                  e.preventDefault();
                  arcadeAudio.unlock();
                  blockPointerId.current = e.pointerId;
                  setBlockActive(true);
                  onBlockChange(true);
                }}
                onPointerUp={(e) => {
                  e.preventDefault();
                  if (blockPointerId.current === e.pointerId || blockActive) {
                    releaseBlock();
                  }
                }}
                onPointerCancel={() => {
                  releaseBlock();
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === 'mouse' && blockActive) {
                    releaseBlock();
                  }
                }}
                style={{
                  width: rotated90 ? 'clamp(40px, 12vw, 54px)' : 'clamp(40px, 13.5dvh, 54px)',
                  height: rotated90 ? 'clamp(40px, 12vw, 54px)' : 'clamp(40px, 13.5dvh, 54px)',
                }}
                className={`rounded-full border-2 flex items-center justify-center font-arcade text-[9px] sm:text-[10px] font-extrabold tracking-tight uppercase touch-none transition-all cursor-pointer [text-shadow:0_1px_3px_rgba(0,0,0,0.95)] ${
                  blockActive
                    ? 'scale-92 bg-sky-400/75 border-white text-white shadow-[0_0_14px_rgba(56,189,248,0.9)]'
                    : 'bg-sky-500/18 border-sky-300/65 text-white/90'
                }`}
              >
                BLOCK
              </button>

              <button
                type="button"
                aria-label="Dodge"
                onPointerDown={(e) => {
                  e.preventDefault();
                  triggerButtonAction('dodge', onDodge);
                }}
                onClick={() => triggerButtonAction('dodge', onDodge, true)}
                style={{
                  width: rotated90 ? 'clamp(40px, 12vw, 54px)' : 'clamp(40px, 13.5dvh, 54px)',
                  height: rotated90 ? 'clamp(40px, 12vw, 54px)' : 'clamp(40px, 13.5dvh, 54px)',
                }}
                className={`rounded-full border-2 flex items-center justify-center font-arcade text-[9px] sm:text-[10px] font-extrabold tracking-tight uppercase touch-none transition-all cursor-pointer [text-shadow:0_1px_3px_rgba(0,0,0,0.95)] ${
                  pressedBtn === 'dodge'
                    ? 'scale-92 bg-teal-400/75 border-white text-white shadow-[0_0_14px_rgba(45,212,191,0.9)]'
                    : 'bg-teal-500/18 border-teal-300/65 text-white/90'
                }`}
              >
                SLIP
              </button>

              <button
                type="button"
                aria-label={
                  isUnderDog
                    ? `${activeSuperPunch.name} (${
                        isUnlimited ? 'unlimited' : `${usesLeft} of ${maxUses} left`
                      })`
                    : 'Right Cross'
                }
                onPointerDown={(e) => {
                  e.preventDefault();
                  triggerButtonAction('super', onStraight);
                }}
                onClick={() => triggerButtonAction('super', onStraight, true)}
                style={{
                  width: rotated90 ? 'clamp(44px, 13vw, 58px)' : 'clamp(44px, 14.5dvh, 58px)',
                  height: rotated90 ? 'clamp(44px, 13vw, 58px)' : 'clamp(44px, 14.5dvh, 58px)',
                  borderColor: isSuperEmpty
                    ? 'rgba(148,163,184,0.45)'
                    : superStraightReady
                    ? '#ffffff'
                    : superPalette.ringHex,
                  backgroundColor: isSuperEmpty
                    ? 'rgba(30,41,59,0.32)'
                    : pressedBtn === 'super'
                    ? superPalette.midHex
                    : `${superPalette.midHex}48`,
                  boxShadow:
                    !isSuperEmpty && superStraightReady
                      ? `0 0 14px ${superPalette.glowRgba}`
                      : undefined,
                }}
                className={`rounded-full border-2 flex flex-col items-center justify-center overflow-hidden touch-none transition-all cursor-pointer text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.95)] ${
                  pressedBtn === 'super' ? 'scale-92' : ''
                }`}
              >
                <span className="font-arcade text-[8px] sm:text-[9px] font-extrabold leading-none uppercase">
                  {isUnderDog ? activeSuperPunch.btnTop : 'RIGHT'}
                </span>
                <span className="font-arcade text-[7px] sm:text-[8px] font-bold leading-none uppercase mt-[1px] opacity-95">
                  {isUnderDog ? activeSuperPunch.btnBottom : 'CROSS'}
                </span>
                {isUnderDog ? (
                  <span
                    className={`mt-[1px] px-1 rounded font-arcade text-[7px] leading-none font-extrabold tabular-nums ${
                      isSuperEmpty
                        ? 'bg-red-950/90 text-red-300'
                        : 'bg-black/45 text-amber-200'
                    }`}
                  >
                    {isUnlimited ? '∞' : `${usesLeft}/${maxUses}`}
                  </span>
                ) : null}
              </button>
            </div>

            {/* Bottom Row: HOOK COMBO · UPPERCUT/HOOK · JAB */}
            <div className="flex items-center gap-1.5 sm:gap-2 pr-2">
              {bodyBlastUnlocked ? (
                <button
                  type="button"
                  aria-label="Hook Combo"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    triggerButtonAction('hook_combo', onBodyBlast);
                  }}
                  onClick={() => triggerButtonAction('hook_combo', onBodyBlast, true)}
                  style={{
                    width: rotated90 ? 'clamp(40px, 12vw, 54px)' : 'clamp(40px, 13.5dvh, 54px)',
                    height: rotated90 ? 'clamp(40px, 12vw, 54px)' : 'clamp(40px, 13.5dvh, 54px)',
                  }}
                  className={`rounded-full border-2 flex flex-col items-center justify-center font-arcade text-[8px] sm:text-[9px] font-extrabold leading-tight uppercase touch-none transition-all cursor-pointer [text-shadow:0_1px_3px_rgba(0,0,0,0.95)] ${
                    pressedBtn === 'hook_combo'
                      ? 'scale-92 bg-amber-400/75 border-white text-slate-950 shadow-[0_0_14px_rgba(251,191,36,0.9)]'
                      : 'bg-amber-500/18 border-amber-300/65 text-white/90'
                  }`}
                >
                  <span>HOOK</span>
                  <span className="text-[6.5px] opacity-90">COMBO</span>
                </button>
              ) : (
                <div
                  aria-hidden="true"
                  style={{
                    width: rotated90 ? 'clamp(40px, 12vw, 54px)' : 'clamp(40px, 13.5dvh, 54px)',
                    height: rotated90 ? 'clamp(40px, 12vw, 54px)' : 'clamp(40px, 13.5dvh, 54px)',
                  }}
                  className="rounded-full border-2 border-slate-500/40 bg-slate-900/25 flex flex-col items-center justify-center text-slate-400/70 pointer-events-none"
                >
                  <Lock className="w-3 h-3" />
                </div>
              )}

              <button
                type="button"
                aria-label={isUnderDog ? 'Uppercut' : 'Hook'}
                onPointerDown={(e) => {
                  e.preventDefault();
                  triggerButtonAction('uppercut', onHook);
                }}
                onClick={() => triggerButtonAction('uppercut', onHook, true)}
                style={{
                  width: rotated90 ? 'clamp(42px, 12.5vw, 56px)' : 'clamp(42px, 14dvh, 56px)',
                  height: rotated90 ? 'clamp(42px, 12.5vw, 56px)' : 'clamp(42px, 14dvh, 56px)',
                }}
                className={`rounded-full border-2 flex items-center justify-center font-arcade text-[8.5px] sm:text-[10px] font-extrabold tracking-tight uppercase touch-none transition-all cursor-pointer [text-shadow:0_1px_3px_rgba(0,0,0,0.95)] ${
                  pressedBtn === 'uppercut'
                    ? 'scale-92 bg-orange-400/80 border-white text-white shadow-[0_0_14px_rgba(249,115,22,0.9)]'
                    : 'bg-orange-500/20 border-orange-300/70 text-white/95'
                }`}
              >
                {isUnderDog ? 'UPPER' : 'HOOK'}
              </button>

              <button
                type="button"
                aria-label="Jab Light"
                onPointerDown={(e) => {
                  e.preventDefault();
                  triggerButtonAction('jab', onLight);
                }}
                onClick={() => triggerButtonAction('jab', onLight, true)}
                style={{
                  width: rotated90 ? 'clamp(48px, 14vw, 62px)' : 'clamp(48px, 15.5dvh, 62px)',
                  height: rotated90 ? 'clamp(48px, 14vw, 62px)' : 'clamp(48px, 15.5dvh, 62px)',
                }}
                className={`rounded-full border-2 flex items-center justify-center font-arcade text-[11px] sm:text-[12px] font-extrabold tracking-wide uppercase touch-none transition-all cursor-pointer [text-shadow:0_1px_3px_rgba(0,0,0,0.95)] ${
                  pressedBtn === 'jab'
                    ? 'scale-92 bg-red-500/85 border-white text-white shadow-[0_0_16px_rgba(239,68,68,0.95)]'
                    : 'bg-red-500/24 border-red-300/75 text-white'
                }`}
              >
                JAB
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex justify-center bg-[#07090f] select-none touch-none">
      {/* Aspect-locked riveted Box City arcade controller deck (1080x616) so every hitbox & overlay aligns 1:1 */}
      <div
        className="relative w-full max-w-[540px] sm:max-w-[600px] overflow-hidden shadow-[0_-4px_20px_rgba(0,0,0,0.85)]"
        style={{ aspectRatio: '1080 / 616' }}
      >
        {/* Custom Dark-Comic Box City Arcade Deck Artwork */}
        <img
          src={DECK_SKIN_URL}
          alt="Box City Arcade Fightstick Controller Deck"
          draggable={false}
          className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
        />

        {/* 1. LEFT THUMB: 8-Way Live Moving Ball-Top Arcade Joystick seated inside the exact black well */}
        <div
          ref={padRef}
          onPointerDown={handlePadDown}
          onPointerMove={handlePadMove}
          onPointerUp={handlePadUp}
          onPointerCancel={handlePadUp}
          onLostPointerCapture={handlePadUp}
          aria-label="Movement Stick"
          style={{
            left: '17.59%',
            top: '68.67%',
            width: '29.2%',
            height: '51.2%',
            transform: 'translate(-50%, -50%)',
          }}
          className="absolute rounded-full flex items-center justify-center touch-none cursor-pointer z-20"
        >
          {/* Steel joystick shaft pivoting from the center socket to the moving ball-top */}
          {stickDist > 1 ? (
            <div
              aria-hidden="true"
              style={{
                left: '50%',
                top: '50%',
                width: `${Math.max(10, stickDist)}px`,
                height: '11%',
                transformOrigin: '0% 50%',
                transform: `translateY(-50%) rotate(${stickAngleDeg.toFixed(1)}deg)`,
                background:
                  'linear-gradient(180deg, #cbd5e1 0%, #64748b 45%, #1e293b 100%)',
              }}
              className="absolute rounded-full shadow-[0_3px_6px_rgba(0,0,0,0.85)] pointer-events-none"
            />
          ) : null}

          {/* Recessed steel pivot socket collar */}
          <div
            aria-hidden="true"
            className="absolute w-[22%] h-[22%] rounded-full bg-gradient-to-b from-slate-800 to-black border border-slate-600/60 shadow-inner pointer-events-none"
          />

          {/* Tactile 3D Glossy Charcoal-Gray Arcade Ball-Top */}
          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(${knobOffset.x.toFixed(1)}px, ${knobOffset.y.toFixed(1)}px, 0)`,
              background:
                'radial-gradient(circle at 34% 28%, #94a3b8 0%, #525d6d 36%, #2b323d 74%, #11161f 100%)',
              boxShadow:
                '0 8px 16px rgba(0,0,0,0.88), inset 0 2px 4px rgba(255,255,255,0.4), inset 0 -4px 8px rgba(0,0,0,0.75)',
            }}
            className="relative z-10 w-[44%] h-[44%] rounded-full border border-slate-400/50 pointer-events-none"
          >
            {/* Crisp glossy ball-top specular highlight */}
            <div
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0) 72%)',
              }}
              className="absolute top-[12%] left-[18%] w-[44%] h-[28%] rounded-full -rotate-12"
            />
          </div>
        </div>

        {/* 2. TOP-CENTER PAUSE / QUICK-PUNCH PAUSE BUTTON */}
        {onQuickPausePunches ? (
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
              triggerButtonAction('pause', onQuickPausePunches);
            }}
            onClick={(e) => {
              e.stopPropagation();
              triggerButtonAction('pause', onQuickPausePunches, true);
            }}
            aria-label={
              quickPunchPaused
                ? 'Resume fight'
                : 'Pause to toggle super punches'
            }
            title="Pause & Toggle Punches"
            style={{
              left: '37.5%',
              top: '14.6%',
              width: '10.7%',
              height: '13.4%',
            }}
            className={`absolute rounded-full touch-none flex items-center justify-center transition-transform cursor-pointer z-20 ${
              pressedBtn === 'pause' ? 'scale-92' : ''
            } ${
              quickPunchPaused
                ? 'bg-amber-400/95 border-2 border-white text-slate-950 shadow-[0_0_14px_rgba(251,191,36,0.85)]'
                : 'bg-transparent active:bg-white/15'
            }`}
          >
            {quickPunchPaused ? (
              <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current ml-0.5" />
            ) : (
              <Pause className="w-3.5 h-3.5 opacity-0" aria-hidden="true" />
            )}
          </button>
        ) : null}

        {/* 3. TOP-RIGHT SWAP SUPER BUTTON (aligned 1:1 over golden SWAP SUPER frame with live counter readout!) */}
        {isUnderDog && onCycleSuper ? (
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              triggerButtonAction('swap', onCycleSuper);
            }}
            onClick={() => triggerButtonAction('swap', onCycleSuper, true)}
            aria-label={`Swap Super Punch (${activeSuperIndex + 1} of ${unlockedSuperCount})`}
            style={{
              left: '61.5%',
              top: '14.4%',
              width: '35.2%',
              height: '12.9%',
            }}
            className={`absolute rounded-lg touch-none transition-transform cursor-pointer z-20 ${
              pressedBtn === 'swap'
                ? 'scale-95 brightness-125'
                : unlockedSuperCount > 1
                ? 'hover:brightness-110'
                : 'opacity-80'
            }`}
          >
            {/* Live Super Counter inside the cleaned recessed counter box on the right side of SWAP SUPER */}
            <span
              style={{
                left: '74.5%',
                top: '21%',
                width: '19.8%',
                height: '58%',
              }}
              className="absolute flex items-center justify-center font-arcade text-[clamp(9px,2.8vw,14px)] font-extrabold tabular-nums tracking-tight text-amber-300 [text-shadow:0_1px_2px_rgba(0,0,0,0.95)] leading-none pointer-events-none"
            >
              {activeSuperIndex + 1}/{unlockedSuperCount}
            </span>
          </button>
        ) : null}

        {/* 4. BLOCK BUTTON (Blue Glossy Arcade Dome) */}
        <button
          type="button"
          aria-label="Block"
          onPointerDown={(e) => {
            e.preventDefault();
            arcadeAudio.unlock();
            blockPointerId.current = e.pointerId;
            setBlockActive(true);
            onBlockChange(true);
          }}
          onPointerUp={(e) => {
            e.preventDefault();
            if (blockPointerId.current === e.pointerId || blockActive) {
              releaseBlock();
            }
          }}
          onPointerCancel={() => {
            releaseBlock();
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse' && blockActive) {
              releaseBlock();
            }
          }}
          style={{
            left: '54.1%',
            top: '45.1%',
            width: '14.1%',
            height: '24.7%',
            transform: `translate(-50%, -50%) ${blockActive ? 'scale(0.93)' : 'scale(1)'}`,
          }}
          className={`absolute rounded-full touch-none transition-all cursor-pointer z-20 ${
            blockActive
              ? 'ring-2 ring-white/95 bg-sky-300/30 shadow-[0_0_18px_rgba(56,189,248,0.9)]'
              : 'bg-transparent'
          }`}
        />

        {/* 5. DODGE BUTTON (Teal/Emerald Glossy Arcade Dome) */}
        <button
          type="button"
          aria-label="Dodge"
          onPointerDown={(e) => {
            e.preventDefault();
            triggerButtonAction('dodge', onDodge);
          }}
          onClick={() => triggerButtonAction('dodge', onDodge, true)}
          style={{
            left: '70.9%',
            top: '45.1%',
            width: '14.1%',
            height: '24.7%',
            transform: `translate(-50%, -50%) ${
              pressedBtn === 'dodge' ? 'scale(0.92)' : 'scale(1)'
            }`,
          }}
          className={`absolute rounded-full touch-none transition-all cursor-pointer z-20 ${
            pressedBtn === 'dodge'
              ? 'ring-2 ring-white/90 bg-teal-300/30 shadow-[0_0_16px_rgba(45,212,191,0.85)]'
              : 'bg-transparent'
          }`}
        />

        {/* 6. DYNAMIC SUPER PUNCH BUTTON (Top-Right — fully opaque glossy arcade dome that changes color, name, & charges live!) */}
        <button
          type="button"
          aria-label={
            isUnderDog
              ? `${activeSuperPunch.name} (${
                  isUnlimited ? 'unlimited' : `${usesLeft} of ${maxUses} left`
                })`
              : 'Right Cross'
          }
          onPointerDown={(e) => {
            e.preventDefault();
            triggerButtonAction('super', onStraight);
          }}
          onClick={() => triggerButtonAction('super', onStraight, true)}
          style={{
            left: '88.9%',
            top: '44.5%',
            width: '14.6%',
            height: '25.6%',
            transform: `translate(-50%, -50%) ${
              pressedBtn === 'super' ? 'scale(0.92)' : 'scale(1)'
            }`,
            background: superDomeBg,
            borderColor: isSuperEmpty
              ? '#475569'
              : superStraightReady
              ? '#ffffff'
              : superPalette.ringHex,
            boxShadow: isSuperEmpty
              ? 'inset 0 2px 5px rgba(255,255,255,0.12), inset 0 -4px 8px rgba(0,0,0,0.75)'
              : superStraightReady
              ? `0 0 18px ${superPalette.glowRgba}, 0 0 8px rgba(255,255,255,0.65), inset 0 2px 6px rgba(255,255,255,0.55), inset 0 -5px 10px rgba(0,0,0,0.55)`
              : `0 0 8px ${superPalette.glowRgba}, inset 0 2px 5px rgba(255,255,255,0.42), inset 0 -5px 9px rgba(0,0,0,0.6)`,
          }}
          className={`absolute rounded-full border-2 touch-none flex flex-col items-center justify-center overflow-hidden transition-all cursor-pointer z-20 ${superTextColor}`}
        >
          {/* Glossy curved arcade dome top-reflection matching BLOCK / DODGE / JAB */}
          <span
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.12) 55%, rgba(255,255,255,0) 100%)',
            }}
            className="absolute top-[5%] left-[14%] right-[14%] h-[34%] rounded-full pointer-events-none"
          />

          {/* Super Punch Top & Bottom Label */}
          <span
            style={{ textShadow: superTextShadow }}
            className="relative z-10 font-arcade text-[clamp(8px,2.45vw,12.5px)] font-extrabold leading-none tracking-tight uppercase"
          >
            {isUnderDog ? activeSuperPunch.btnTop : 'RIGHT'}
          </span>
          <span
            style={{ textShadow: superTextShadow }}
            className="relative z-10 font-arcade text-[clamp(7px,2.05vw,10.5px)] font-bold leading-none tracking-tight uppercase mt-[2px] opacity-95"
          >
            {isUnderDog ? activeSuperPunch.btnBottom : 'CROSS'}
          </span>

          {/* Live Charges Divider & Pill */}
          {isUnderDog ? (
            <>
              <span
                aria-hidden="true"
                className={`relative z-10 w-[56%] h-[1px] my-[2px] ${
                  superPalette.darkText && !isSuperEmpty
                    ? 'bg-slate-950/35'
                    : 'bg-white/40'
                }`}
              />
              <span
                className={`relative z-10 px-1.5 py-[1px] rounded font-arcade text-[clamp(7.5px,2.15vw,10.5px)] leading-none font-extrabold tabular-nums ${
                  isSuperEmpty
                    ? 'bg-red-950/95 text-red-300'
                    : superPalette.darkText
                    ? 'bg-slate-950/80 text-amber-200'
                    : 'bg-black/45 text-white'
                }`}
              >
                {isUnlimited ? '∞' : `${usesLeft}/${maxUses}`}
              </span>
            </>
          ) : null}
        </button>

        {/* 7. HOOK COMBO BUTTON (Gold/Amber Glossy Dome — clearly masked when locked until unlocked!) */}
        {bodyBlastUnlocked ? (
          <button
            type="button"
            aria-label="Hook Combo"
            onPointerDown={(e) => {
              e.preventDefault();
              triggerButtonAction('hook_combo', onBodyBlast);
            }}
            onClick={() => triggerButtonAction('hook_combo', onBodyBlast, true)}
            style={{
              left: '50.5%',
              top: '78.9%',
              width: '13.8%',
              height: '24.2%',
              transform: `translate(-50%, -50%) ${
                pressedBtn === 'hook_combo' ? 'scale(0.92)' : 'scale(1)'
              }`,
            }}
            className={`absolute rounded-full touch-none transition-all cursor-pointer z-20 ${
              pressedBtn === 'hook_combo'
                ? 'ring-2 ring-white/90 bg-amber-300/30 shadow-[0_0_16px_rgba(251,191,36,0.9)]'
                : 'bg-transparent'
            }`}
          />
        ) : (
          <div
            aria-hidden="true"
            title="Hook Combo locked — unlock by progressing in Story Mode"
            style={{
              left: '50.5%',
              top: '78.9%',
              width: '13.8%',
              height: '24.2%',
              transform: 'translate(-50%, -50%)',
              background:
                'radial-gradient(circle at 35% 28%, #334155 0%, #1e293b 60%, #090d16 100%)',
            }}
            className="absolute rounded-full border-2 border-slate-600/80 flex flex-col items-center justify-center text-slate-400 shadow-inner pointer-events-none z-20 opacity-95"
          >
            <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" />
            <span className="font-arcade text-[clamp(6.5px,1.7vw,8.5px)] font-bold tracking-tight mt-0.5 uppercase">
              LOCKED
            </span>
          </div>
        )}

        {/* 8. UPPERCUT / HOOK BUTTON (Orange Glossy Dome) */}
        <button
          type="button"
          aria-label={isUnderDog ? 'Uppercut' : 'Hook'}
          onPointerDown={(e) => {
            e.preventDefault();
            triggerButtonAction('uppercut', onHook);
          }}
          onClick={() => triggerButtonAction('uppercut', onHook, true)}
          style={{
            left: '68.2%',
            top: '78.9%',
            width: '13.8%',
            height: '24.2%',
            transform: `translate(-50%, -50%) ${
              pressedBtn === 'uppercut' ? 'scale(0.92)' : 'scale(1)'
            }`,
            ...(isUnderDog
              ? {}
              : {
                  background:
                    'radial-gradient(circle at 35% 26%, #fb923c 0%, #ea580c 58%, #7c2d12 100%)',
                }),
          }}
          className={`absolute rounded-full touch-none flex items-center justify-center transition-all cursor-pointer z-20 ${
            pressedBtn === 'uppercut'
              ? 'ring-2 ring-white/90 bg-orange-300/30 shadow-[0_0_16px_rgba(249,115,22,0.9)]'
              : isUnderDog
              ? 'bg-transparent'
              : 'border-2 border-orange-300/80 text-white'
          }`}
        >
          {!isUnderDog ? (
            <span className="font-arcade text-[clamp(8.5px,2.5vw,13px)] font-extrabold tracking-tight [text-shadow:0_1.5px_2px_rgba(0,0,0,0.9)]">
              HOOK
            </span>
          ) : null}
        </button>

        {/* 9. JAB LIGHT BUTTON (Red Glossy Dome) */}
        <button
          type="button"
          aria-label="Jab Light"
          onPointerDown={(e) => {
            e.preventDefault();
            triggerButtonAction('jab', onLight);
          }}
          onClick={() => triggerButtonAction('jab', onLight, true)}
          style={{
            left: '86.7%',
            top: '78.1%',
            width: '15.2%',
            height: '26.6%',
            transform: `translate(-50%, -50%) ${
              pressedBtn === 'jab' ? 'scale(0.92)' : 'scale(1)'
            }`,
          }}
          className={`absolute rounded-full touch-none transition-all cursor-pointer z-20 ${
            pressedBtn === 'jab'
              ? 'ring-2 ring-white/95 bg-red-400/30 shadow-[0_0_18px_rgba(239,68,68,0.95)]'
              : 'bg-transparent'
          }`}
        />
      </div>
    </div>
  );
};
