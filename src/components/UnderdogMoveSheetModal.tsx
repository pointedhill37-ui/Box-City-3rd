import React, { useEffect, useRef, useState } from 'react';
import { Download, Layers, X } from 'lucide-react';
import { drawFighterToCanvas, ensureFighterSpritesLoaded } from '../game/sprites';
import { FighterPose } from '../game/types';

interface UnderdogMoveEntry {
  id: string;
  number: string;
  name: string;
  category: 'PUNCH' | 'SPECIAL' | 'DEFENSE';
  pose: FighterPose;
  buttonName: string;
  buttonBg: string;
  buttonHex: string;
  buttonTextHex: string;
  keys: string;
  cost: string;
  damage: string;
  unlock: string;
  note: string;
  isSuper?: boolean;
  anchorX?: number;
  previewTime?: number;
}

const UNDERDOG_MOVES: UnderdogMoveEntry[] = [
  {
    id: 'jab',
    number: '01',
    name: 'JAB (1-2 STARTER)',
    category: 'PUNCH',
    pose: 'jab',
    buttonName: 'JAB / LIGHT',
    buttonBg: 'bg-red-600 text-white border-red-400/60',
    buttonHex: '#dc2626',
    buttonTextHex: '#ffffff',
    keys: 'J / Z',
    cost: '6 Stamina',
    damage: '0.72x DMG · Fast',
    unlock: 'Starter',
    note: 'Quick lead jab with crisp white impact burst. 1st hit of 2-hit light combo.',
    anchorX: 62,
  },
  {
    id: 'cross',
    number: '02',
    name: 'CROSS (1-2 FOLLOW-UP)',
    category: 'PUNCH',
    pose: 'cross',
    buttonName: 'JAB / LIGHT (2nd Tap)',
    buttonBg: 'bg-red-600 text-white border-red-400/60',
    buttonHex: '#dc2626',
    buttonTextHex: '#ffffff',
    keys: 'J / Z',
    cost: '6 Stamina',
    damage: '0.92x DMG · Fast',
    unlock: 'Starter',
    note: '2nd hit of quick combo. Currently shares the Straight Right sprite frame.',
    anchorX: 58,
  },
  {
    id: 'hook',
    number: '03A',
    name: 'UPPERCUT — HIT 1: LEAD JAB',
    category: 'PUNCH',
    pose: 'hook',
    buttonName: 'UPPERCUT',
    buttonBg: 'bg-orange-600 text-white border-orange-400/60',
    buttonHex: '#ea580c',
    buttonTextHex: '#ffffff',
    keys: 'K / X',
    cost: '14 Stamina (Full 2-Hit)',
    damage: '0.92x DMG · Hit 1',
    unlock: 'Starter',
    note: 'Lead Jab Impact with cyan energy burst; auto-chains into Body Uppercut.',
    anchorX: 64,
  },
  {
    id: 'hook_windup',
    number: '03B',
    name: 'UPPERCUT — WIND-UP',
    category: 'PUNCH',
    pose: 'uppercut_left',
    buttonName: 'UPPERCUT (Transition)',
    buttonBg: 'bg-orange-600 text-white border-orange-400/60',
    buttonHex: '#ea580c',
    buttonTextHex: '#ffffff',
    keys: 'K / X',
    cost: 'Auto-transition',
    damage: 'Coils Low',
    unlock: 'Starter',
    note: 'Brief crouched wind-up frame before exploding upward into Body Uppercut.',
    anchorX: 84,
  },
  {
    id: 'hook_uppercut',
    number: '03C',
    name: 'UPPERCUT — HIT 2: BODY UPPERCUT',
    category: 'PUNCH',
    pose: 'uppercut_right',
    buttonName: 'UPPERCUT (Auto-Chain Hit 2)',
    buttonBg: 'bg-orange-600 text-white border-orange-400/60',
    buttonHex: '#ea580c',
    buttonTextHex: '#ffffff',
    keys: 'K / X',
    cost: 'Auto-chains from Hit 1',
    damage: '1.48x DMG · Heavy (2.40x Total)',
    unlock: 'Starter',
    note: 'Explosive rising cyan starburst Body Uppercut with boot shockwave splash.',
    anchorX: 78,
  },
  {
    id: 'straight',
    number: '04',
    name: 'POWER STRAIGHT RIGHT',
    category: 'PUNCH',
    pose: 'straight',
    buttonName: 'RIGHT CROSS',
    buttonBg: 'bg-amber-500 text-slate-950 border-amber-300/70',
    buttonHex: '#f59e0b',
    buttonTextHex: '#090d18',
    keys: 'U / E',
    cost: '24 Stamina',
    damage: '2.25x DMG · Heavy',
    unlock: 'Starter (Power < 100%)',
    note: 'Lunging straight right with cyan-white starburst + brief 0.10s invulnerability.',
    anchorX: 58,
  },
  {
    id: 'super_straight',
    number: '05',
    name: 'SUPER RIGHT CROSS',
    category: 'SPECIAL',
    pose: 'straight',
    buttonName: 'RIGHT CROSS (FULL POWER)',
    buttonBg: 'bg-yellow-300 text-slate-950 border-yellow-100',
    buttonHex: '#fde047',
    buttonTextHex: '#090d18',
    keys: 'U / E',
    cost: '100% Power (0 Stamina)',
    damage: '3.15x DMG · Finisher',
    unlock: 'Starter (at 100% Power)',
    note: 'Full invulnerability + wide KO burst. Currently reuses Straight Right sprite with super glow.',
    isSuper: true,
    anchorX: 58,
  },
  {
    id: 'body_blast_launch',
    number: '06A',
    name: 'HOOK COMBO — SLIDING LAUNCH',
    category: 'SPECIAL',
    pose: 'body_blast_jab',
    buttonName: 'HOOK COMBO (Start)',
    buttonBg: 'bg-gradient-to-r from-orange-500 to-red-600 text-white border-amber-300/70',
    buttonHex: '#f97316',
    buttonTextHex: '#ffffff',
    keys: 'B / I',
    cost: '26 Stamina (Full 2-Hit)',
    damage: 'Gap Closer · 0.18s Invuln',
    unlock: 'Starter',
    note: 'Frame 1: Explosive sliding gazelle launch closing distance into the opponent.',
    anchorX: 84,
    previewTime: 0.04,
  },
  {
    id: 'body_blast_jab',
    number: '06B',
    name: 'HOOK COMBO — HIT 1: FRONT-ARM HOOK',
    category: 'SPECIAL',
    pose: 'body_blast_jab',
    buttonName: 'HOOK COMBO (Hit 1)',
    buttonBg: 'bg-gradient-to-r from-orange-500 to-red-600 text-white border-amber-300/70',
    buttonHex: '#f97316',
    buttonTextHex: '#ffffff',
    keys: 'B / I',
    cost: 'Part of 2-Hit Special',
    damage: '1.76x DMG · Hit 1',
    unlock: 'Starter',
    note: 'Frame 2: Sweeping cyan Front-Arm Hook that auto-chains into Hit 2.',
    anchorX: 72,
    previewTime: 0.2,
  },
  {
    id: 'body_blast_load',
    number: '07A',
    name: 'HOOK COMBO — TORSO TWIST & LOAD',
    category: 'SPECIAL',
    pose: 'body_blast_cross',
    buttonName: 'HOOK COMBO (Transition)',
    buttonBg: 'bg-gradient-to-r from-orange-500 to-red-600 text-white border-amber-300/70',
    buttonHex: '#ef4444',
    buttonTextHex: '#ffffff',
    keys: 'B / I',
    cost: 'Auto-transition',
    damage: 'Coils Back Arm',
    unlock: 'Starter',
    note: 'Frame 3: Deep torso pivot coiling the back arm for the finishing blow.',
    anchorX: 84,
    previewTime: 0.04,
  },
  {
    id: 'body_blast_cross',
    number: '07B',
    name: 'HOOK COMBO — HIT 2: BACK-ARM HOOK',
    category: 'SPECIAL',
    pose: 'body_blast_cross',
    buttonName: 'HOOK COMBO (Auto-Chain Hit 2)',
    buttonBg: 'bg-gradient-to-r from-orange-500 to-red-600 text-white border-amber-300/70',
    buttonHex: '#ef4444',
    buttonTextHex: '#ffffff',
    keys: 'B / I',
    cost: 'Auto-chains from Hit 1',
    damage: '2.71x DMG · Finisher (4.47x Total)',
    unlock: 'Starter',
    note: 'Frame 4: Massive cyan shockwave Back-Arm Hook finisher. Landing Hook Combo twice knocks the fighter down.',
    anchorX: 68,
    previewTime: 0.26,
  },
  {
    id: 'guard',
    number: '08',
    name: 'HIGH GUARD / PARRY',
    category: 'DEFENSE',
    pose: 'guard',
    buttonName: 'BLOCK (Hold)',
    buttonBg: 'bg-sky-600 text-white border-sky-400/60',
    buttonHex: '#0284c7',
    buttonTextHex: '#ffffff',
    keys: 'L / Shift',
    cost: 'Free',
    damage: 'Blocks / Counter Parry',
    unlock: 'Starter',
    note: 'Tight guard walk. Tapping right before impact triggers a counter parry window.',
    anchorX: 84,
  },
  {
    id: 'dodge',
    number: '09',
    name: 'SLIP / QUICK DODGE',
    category: 'DEFENSE',
    pose: 'dodge',
    buttonName: 'DODGE',
    buttonBg: 'bg-emerald-600 text-white border-emerald-400/60',
    buttonHex: '#059669',
    buttonTextHex: '#ffffff',
    keys: 'Space / C',
    cost: '13 Stamina',
    damage: '0.28s Invulnerability',
    unlock: 'Starter',
    note: 'Crouched directional slip-dash ("SLIP!") to evade punches and counter.',
    anchorX: 82,
  },
];

function drawMovePreview(
  ctx: CanvasRenderingContext2D,
  move: UnderdogMoveEntry,
  w: number,
  h: number,
  animTime: number
): void {
  ctx.clearRect(0, 0, w, h);

  // Dark arcade studio card background
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, '#10172a');
  bgGrad.addColorStop(0.75, '#0b1020');
  bgGrad.addColorStop(1, '#151c30');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle pixel grid
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.07)';
  ctx.lineWidth = 1;
  for (let gx = 16; gx < w; gx += 16) {
    ctx.beginPath();
    ctx.moveTo(gx + 0.5, 0);
    ctx.lineTo(gx + 0.5, h);
    ctx.stroke();
  }
  for (let gy = 16; gy < h; gy += 16) {
    ctx.beginPath();
    ctx.moveTo(0, gy + 0.5);
    ctx.lineTo(w, gy + 0.5);
    ctx.stroke();
  }

  // Ground line + fighter shadow
  const groundY = Math.round(h * 0.89);
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.28)';
  ctx.beginPath();
  ctx.moveTo(8, groundY + 0.5);
  ctx.lineTo(w - 8, groundY + 0.5);
  ctx.stroke();

  const originX = Math.round(((move.anchorX ?? 72) / 180) * w);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(originX + 6, groundY, 34, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Golden super aura for Super Right Cross
  if (move.isSuper) {
    const pulse = 0.72 + Math.sin(animTime * 7) * 0.16;
    const aura = ctx.createRadialGradient(
      originX + 18,
      groundY - 46,
      6,
      originX + 18,
      groundY - 46,
      58
    );
    aura.addColorStop(0, `rgba(254, 240, 138, ${0.52 * pulse})`);
    aura.addColorStop(0.55, `rgba(245, 158, 11, ${0.26 * pulse})`);
    aura.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, w, h);
  }

  // Draw actual live Under Dog sprite frame (use slightly smaller scale for tall soaring bursts)
  const scale =
    move.pose === 'uppercut_right'
      ? (h * 0.68) / 74
      : move.id === 'body_blast_cross'
      ? (h * 0.72) / 74
      : (h * 0.78) / 74;
  const poseTime =
    move.previewTime !== undefined
      ? move.previewTime
      : move.pose === 'uppercut_right'
      ? Math.max(0.4, animTime)
      : animTime;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(originX, groundY);
  ctx.scale(scale, scale);
  drawFighterToCanvas(ctx, 'hero', move.pose, poseTime, false);
  ctx.restore();
}

const MoveSpriteCanvas: React.FC<{ move: UnderdogMoveEntry; animTick: number }> = ({
  move,
  animTick,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawMovePreview(ctx, move, canvas.width, canvas.height, animTick * 0.18);
  }, [move, animTick]);

  return (
    <canvas
      ref={canvasRef}
      width={180}
      height={116}
      className="w-[144px] h-[93px] sm:w-[172px] sm:h-[110px] rounded-lg border border-slate-700/90 bg-[#0b1020] shrink-0 [image-rendering:pixelated]"
    />
  );
};

interface UnderdogMoveSheetModalProps {
  open: boolean;
  onClose: () => void;
}

export const UnderdogMoveSheetModal: React.FC<UnderdogMoveSheetModalProps> = ({
  open,
  onClose,
}) => {
  const [animTick, setAnimTick] = useState(0);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!open) return;
    ensureFighterSpritesLoaded('hero');
    setAnimTick((t) => t + 1);
    const interval = window.setInterval(() => {
      setAnimTick((t) => t + 1);
    }, 180);
    return () => window.clearInterval(interval);
  }, [open]);

  if (!open) return null;

  const handleDownloadSheetPng = () => {
    setDownloading(true);
    try {
      ensureFighterSpritesLoaded('hero');
      const pad = 28;
      const headerH = 108;
      const rowH = 132;
      const rowGap = 12;
      const sheetW = 1080;
      const sheetH =
        headerH + pad + UNDERDOG_MOVES.length * (rowH + rowGap) + pad;

      const out = document.createElement('canvas');
      out.width = sheetW;
      out.height = sheetH;
      const ctx = out.getContext('2d');
      if (!ctx) return;

      // Full sheet backdrop
      ctx.fillStyle = '#090d18';
      ctx.fillRect(0, 0, sheetW, sheetH);

      // Header band
      ctx.fillStyle = '#11182c';
      ctx.fillRect(0, 0, sheetW, headerH);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(0, headerH - 3, sheetW, 3);

      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 28px monospace';
      ctx.fillText('BOX CITY — UNDER DOG PUNCH & SPECIAL SPRITE SHEET', pad, 40);
      ctx.fillStyle = '#fde68a';
      ctx.font = 'bold 14px monospace';
      ctx.fillText(
        'PASSIVE TRAIT · IRON CHIN: -15% clean punch dmg · eats heavy bombs upright (4.5s CD) · faster Dizzy recovery · builds Power Meter on hit',
        pad,
        66
      );
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '14px sans-serif';
      ctx.fillText(
        'Every Under Dog punch, special move, and defense sprite frame with button name, keys, cost, and damage.',
        pad,
        88
      );

      // Offscreen preview box canvas
      const boxW = 200;
      const boxH = 116;
      const previewCanvas = document.createElement('canvas');
      previewCanvas.width = boxW;
      previewCanvas.height = boxH;
      const pctx = previewCanvas.getContext('2d');

      UNDERDOG_MOVES.forEach((move, idx) => {
        const y = headerH + pad + idx * (rowH + rowGap);

        // Card container
        ctx.fillStyle = '#111626';
        ctx.strokeStyle =
          move.category === 'SPECIAL'
            ? 'rgba(250, 204, 21, 0.55)'
            : move.category === 'DEFENSE'
            ? 'rgba(56, 189, 248, 0.38)'
            : 'rgba(148, 163, 184, 0.28)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(pad, y, sheetW - pad * 2, rowH, 10);
        ctx.fill();
        ctx.stroke();

        // Render live pixel-art sprite preview on the left
        if (pctx) {
          drawMovePreview(pctx, move, boxW, boxH, 0.6);
          ctx.drawImage(previewCanvas, pad + 10, y + 8);
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(pad + 10, y + 8, boxW, boxH);
        }

        const textX = pad + boxW + 28;

        // Number + Move Name
        ctx.fillStyle = '#f59e0b';
        ctx.font = 'bold 18px monospace';
        ctx.fillText(`#${move.number}`, textX, y + 32);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 21px sans-serif';
        ctx.fillText(move.name, textX + 42, y + 32);

        // Category pill on far right
        const catColor =
          move.category === 'SPECIAL'
            ? '#facc15'
            : move.category === 'DEFENSE'
            ? '#38bdf8'
            : '#f87171';
        ctx.fillStyle = catColor;
        ctx.font = 'bold 13px monospace';
        const catW = ctx.measureText(move.category).width;
        ctx.fillText(move.category, sheetW - pad - 18 - catW, y + 30);

        // Button badge + Keys
        ctx.font = 'bold 14px monospace';
        const btnLabel = `BUTTON: ${move.buttonName}`;
        const btnW = ctx.measureText(btnLabel).width + 20;
        ctx.fillStyle = move.buttonHex;
        ctx.beginPath();
        ctx.roundRect(textX, y + 46, btnW, 26, 6);
        ctx.fill();
        ctx.fillStyle = move.buttonTextHex;
        ctx.fillText(btnLabel, textX + 10, y + 64);

        ctx.fillStyle = '#e2e8f0';
        ctx.font = 'bold 14px monospace';
        ctx.fillText(
          `KEYS: ${move.keys}   ·   ${move.cost}   ·   ${move.damage}`,
          textX + btnW + 14,
          y + 64
        );

        // Unlock & Note
        ctx.fillStyle = '#fbbf24';
        ctx.font = 'bold 13px sans-serif';
        ctx.fillText(`UNLOCK: ${move.unlock}`, textX, y + 92);

        ctx.fillStyle = '#94a3b8';
        ctx.font = '14px sans-serif';
        ctx.fillText(move.note, textX, y + 114);
      });

      const url = out.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Underdog-Punch-Sprite-Sheet.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Under Dog Punch and Special Sprite Sheet"
    >
      <div className="relative flex flex-col w-full max-w-4xl max-h-[92dvh] rounded-xl border-2 border-amber-500/60 bg-[#0d111d] text-slate-100 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 px-3 sm:px-5 py-3 border-b border-slate-800 bg-[#12182b] shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-400 shrink-0" />
              <h2 className="font-pixel text-xs sm:text-sm text-amber-400 truncate">
                UNDER DOG · MOVE &amp; SPRITE SHEET
              </h2>
            </div>
            <p className="font-arcade text-xs text-slate-300 mt-0.5 truncate">
              Every punch, special move &amp; defense sprite frame with button names
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownloadSheetPng}
              disabled={downloading}
              className="min-h-[38px] px-3 flex items-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-arcade text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-60"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Download PNG</span>
              <span className="sm:hidden">PNG</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Under Dog Move Sheet"
              className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Sheet Rows */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-2.5">
          {/* Signature Trait Banner: Very Strong Chin */}
          <div className="rounded-xl border border-amber-400/50 bg-gradient-to-r from-amber-500/15 via-[#181523] to-[#121726] px-3.5 py-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-pixel text-[10px] sm:text-[11px] text-amber-300 tracking-wide">
                SIGNATURE TRAIT · IRON CHIN
              </span>
              <span className="font-arcade text-[11px] font-extrabold text-slate-950 bg-amber-400 px-2 py-0.5 rounded">
                GRANITE JAW
              </span>
            </div>
            <p className="font-arcade text-xs text-slate-200 mt-1 leading-snug">
              Under Dog has a very strong chin: he soaks 15% of clean punch damage, takes shorter hitstun &amp; less knockback, eats heavy bombs on his feet while healthy without folding (4.5s cooldown), shakes off Dizzy faster with a bigger second wind, and builds bonus Power Meter when trading leather.
            </p>
          </div>
          {UNDERDOG_MOVES.map((move) => (
            <div
              key={move.id}
              className={`flex flex-col sm:flex-row items-start sm:items-center gap-3 p-2.5 sm:p-3 rounded-xl border ${
                move.category === 'SPECIAL'
                  ? 'bg-[#171627] border-yellow-400/45'
                  : move.category === 'DEFENSE'
                  ? 'bg-[#101828] border-sky-500/30'
                  : 'bg-[#121726] border-slate-700/70'
              }`}
            >
              {/* Left: Live Extracted Pixel-Art Sprite Frame */}
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <MoveSpriteCanvas move={move} animTick={animTick} />
                <div className="sm:hidden flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-pixel text-[10px] text-amber-400">
                      #{move.number}
                    </span>
                    <span
                      className={`font-arcade text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        move.category === 'SPECIAL'
                          ? 'bg-yellow-400/20 text-yellow-300'
                          : move.category === 'DEFENSE'
                          ? 'bg-sky-500/20 text-sky-300'
                          : 'bg-red-500/20 text-red-300'
                      }`}
                    >
                      {move.category}
                    </span>
                  </div>
                  <h3 className="font-arcade text-sm font-extrabold text-white mt-1 leading-tight">
                    {move.name}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded border font-arcade text-[11px] font-extrabold ${move.buttonBg}`}
                    >
                      {move.buttonName}
                    </span>
                    <span className="font-arcade text-[11px] text-slate-300 bg-slate-800/90 px-1.5 py-0.5 rounded">
                      {move.keys}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Move Name, Button Name, Cost, Damage & Sprite Note */}
              <div className="flex-1 min-w-0 w-full">
                <div className="hidden sm:flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-pixel text-xs text-amber-400 shrink-0">
                      #{move.number}
                    </span>
                    <h3 className="font-arcade text-base font-extrabold text-white truncate">
                      {move.name}
                    </h3>
                  </div>
                  <span
                    className={`font-arcade text-[11px] font-extrabold px-2 py-0.5 rounded shrink-0 ${
                      move.category === 'SPECIAL'
                        ? 'bg-yellow-400/20 text-yellow-300 border border-yellow-400/40'
                        : move.category === 'DEFENSE'
                        ? 'bg-sky-500/20 text-sky-300 border border-sky-400/30'
                        : 'bg-red-500/20 text-red-300 border border-red-400/30'
                    }`}
                  >
                    {move.category}
                  </span>
                </div>

                <div className="hidden sm:flex flex-wrap items-center gap-2 mt-1.5">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded border font-arcade text-xs font-extrabold ${move.buttonBg}`}
                  >
                    BTN: {move.buttonName}
                  </span>
                  <span className="font-arcade text-xs font-bold text-slate-200 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                    KEYS: {move.keys}
                  </span>
                  <span className="font-arcade text-xs text-amber-300 font-bold">
                    {move.cost}
                  </span>
                  <span className="font-arcade text-xs text-emerald-300 font-bold">
                    · {move.damage}
                  </span>
                </div>

                <div className="sm:hidden flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs font-arcade">
                  <span className="text-amber-300 font-bold">{move.cost}</span>
                  <span className="text-emerald-300 font-bold">{move.damage}</span>
                  <span className="text-slate-400">{move.unlock}</span>
                </div>

                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-arcade text-slate-300">
                  <span className="hidden sm:inline text-amber-400/90 font-bold">
                    [{move.unlock}]
                  </span>
                  <span>{move.note}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
