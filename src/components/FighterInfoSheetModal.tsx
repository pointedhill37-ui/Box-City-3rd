import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Crown,
  Download,
  FileText,
  Image as ImageIcon,
  Pause,
  Play,
  Shield,
  Swords,
  X,
  Zap,
} from 'lucide-react';
import {
  CHAMPION_INFO_SHEETS,
  FIGHTER_INFO_SHEETS,
  FighterInfoSheetSpec,
  FighterMoveFrameEntry,
  SUB_BOSS_INFO_SHEETS,
} from '../game/fighterSheets';
import { drawFighterToCanvas, ensureFighterSpritesLoaded } from '../game/sprites';
import { FighterPaletteId } from '../game/types';

function drawFighterFramePreview(
  ctx: CanvasRenderingContext2D,
  palette: FighterPaletteId,
  pose: FighterMoveFrameEntry['pose'],
  anchorX: number,
  scaleFactor: number,
  isSpecial: boolean,
  w: number,
  h: number,
  poseTime: number
): void {
  ctx.clearRect(0, 0, w, h);

  // Dark arcade studio card background
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, '#10172a');
  bgGrad.addColorStop(0.75, '#0b1020');
  bgGrad.addColorStop(1, '#161e34');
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
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.30)';
  ctx.beginPath();
  ctx.moveTo(8, groundY + 0.5);
  ctx.lineTo(w - 8, groundY + 0.5);
  ctx.stroke();

  const originX = Math.round((anchorX / 180) * w);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
  ctx.beginPath();
  ctx.ellipse(originX + 12, groundY, 36, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Warm energy aura for signature specials
  if (isSpecial) {
    const aura = ctx.createRadialGradient(
      originX + 36,
      groundY - 46,
      6,
      originX + 36,
      groundY - 46,
      66
    );
    aura.addColorStop(0, 'rgba(251, 191, 36, 0.24)');
    aura.addColorStop(0.55, 'rgba(56, 189, 248, 0.14)');
    aura.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, w, h);
  }

  const scale = (h * scaleFactor) / 74;

  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(originX, groundY);
  ctx.scale(scale, scale);
  drawFighterToCanvas(ctx, palette, pose, poseTime, false);
  ctx.restore();
}

const MoveSpriteCanvas: React.FC<{
  palette: FighterPaletteId;
  entry: FighterMoveFrameEntry;
  tick: number;
  width?: number;
  height?: number;
}> = ({ palette, entry, tick, width = 200, height = 136 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const poseTime = entry.animated ? tick : (entry.previewTime ?? 0.06);
    drawFighterFramePreview(
      ctx,
      palette,
      entry.pose,
      entry.anchorX,
      entry.scaleFactor ?? 0.75,
      entry.category === 'SIGNATURE SPECIAL',
      canvas.width,
      canvas.height,
      poseTime
    );
  }, [palette, entry, tick]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className="w-full aspect-[200/136] rounded-md border border-slate-700/80 block [image-rendering:pixelated]"
    />
  );
};

const SpotlightSpriteCanvas: React.FC<{
  fighter: FighterInfoSheetSpec;
  tick: number;
  playing: boolean;
}> = ({ fighter, tick, playing }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const loopDur = Math.max(0.25, fighter.spotlightMove.loopDuration);
    const poseTime = playing ? tick % loopDur : loopDur * 0.72;
    drawFighterFramePreview(
      ctx,
      fighter.palette,
      fighter.spotlightMove.pose,
      fighter.spotlightMove.anchorX,
      fighter.spotlightMove.scaleFactor ?? 0.72,
      true,
      canvas.width,
      canvas.height,
      poseTime
    );
  }, [fighter, tick, playing]);

  return (
    <canvas
      ref={canvasRef}
      width={260}
      height={176}
      className="w-full aspect-[260/176] rounded-md border border-amber-400/40 block [image-rendering:pixelated]"
    />
  );
};

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export interface FighterInfoSheetModalProps {
  open: boolean;
  onClose: () => void;
  initialPalette?: FighterPaletteId;
}

export const FighterInfoSheetModal: React.FC<FighterInfoSheetModalProps> = ({
  open,
  onClose,
  initialPalette,
}) => {
  const [roleTab, setRoleTab] = useState<'CHAMPION' | 'SUB_BOSS'>('CHAMPION');
  const [selectedPalette, setSelectedPalette] = useState<FighterPaletteId>(
    initialPalette && FIGHTER_INFO_SHEETS.some((f) => f.palette === initialPalette)
      ? initialPalette
      : 'champ_joe'
  );
  const [tick, setTick] = useState(0);
  const [playingPreview, setPlayingPreview] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [downloadingAsset, setDownloadingAsset] = useState<'png' | 'pdf' | null>(null);

  const handleDownloadStaticAsset = async (
    url: string,
    filename: string,
    kind: 'png' | 'pdf'
  ) => {
    setDownloadingAsset(kind);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch asset');
      const blob = await res.blob();
      const objUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = objUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(objUrl), 4000);
    } catch {
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } finally {
      window.setTimeout(() => setDownloadingAsset(null), 350);
    }
  };

  const selectedFighter =
    FIGHTER_INFO_SHEETS.find((f) => f.palette === selectedPalette) ??
    CHAMPION_INFO_SHEETS[0];

  useEffect(() => {
    if (!open) return;
    ensureFighterSpritesLoaded(selectedPalette);

    let rafId = 0;
    const start = performance.now();
    const loop = (now: number) => {
      const elapsed = (now - start) / 1000;
      if (playingPreview || elapsed < 2.2) {
        setTick(elapsed);
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [open, playingPreview, selectedPalette]);

  if (!open) return null;

  const activeRoster =
    roleTab === 'CHAMPION' ? CHAMPION_INFO_SHEETS : SUB_BOSS_INFO_SHEETS;

  const handleSwitchRoleTab = (nextRole: 'CHAMPION' | 'SUB_BOSS') => {
    setRoleTab(nextRole);
    const list =
      nextRole === 'CHAMPION' ? CHAMPION_INFO_SHEETS : SUB_BOSS_INFO_SHEETS;
    if (!list.some((f) => f.palette === selectedPalette)) {
      setSelectedPalette(list[0].palette);
    }
  };

  const handleDownloadSheetPng = () => {
    setDownloading(true);
    try {
      const fighter = selectedFighter;
      const moves = fighter.moves;
      const cols = moves.length <= 4 ? 2 : 3;
      const rows = Math.ceil(moves.length / cols);
      const pad = 28;
      const headerH = 104;
      const cardW = 360;
      const cardH = 312;
      const gap = 20;

      const sheetW = pad * 2 + cols * cardW + (cols - 1) * gap;
      const sheetH = pad * 2 + headerH + rows * cardH + (rows - 1) * gap;

      const canvas = document.createElement('canvas');
      canvas.width = sheetW;
      canvas.height = sheetH;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Sheet background
      ctx.fillStyle = '#070b14';
      ctx.fillRect(0, 0, sheetW, sheetH);

      // Header bar
      ctx.fillStyle = '#111827';
      drawRoundedRect(ctx, pad, pad, sheetW - pad * 2, headerH - 12, 12);
      ctx.fill();
      ctx.strokeStyle =
        fighter.role === 'CHAMPION'
          ? 'rgba(245, 158, 11, 0.6)'
          : 'rgba(56, 189, 248, 0.6)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = fighter.role === 'CHAMPION' ? '#f59e0b' : '#38bdf8';
      ctx.font = 'bold 25px "Courier New", monospace';
      ctx.fillText(
        `BOX CITY — ${fighter.name} PUNCH SPRITE FRAME SHEET`,
        pad + 22,
        pad + 38
      );
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '14px system-ui, -apple-system, sans-serif';
      const roleLabel =
        fighter.role === 'CHAMPION'
          ? `Level ${fighter.round} Champion`
          : `Level ${fighter.round} Sub-Boss`;
      ctx.fillText(
        `${roleLabel} · ${fighter.arenaTitle} · ${fighter.styleHeadline} · ${moves.length} Sprite Frames`,
        pad + 22,
        pad + 66
      );

      // Preview scratch canvas
      const previewW = cardW - 24;
      const previewH = 168;
      const previewCanvas = document.createElement('canvas');
      previewCanvas.width = previewW;
      previewCanvas.height = previewH;
      const previewCtx = previewCanvas.getContext('2d');

      moves.forEach((entry, index) => {
        const col = index % cols;
        const row = Math.floor(index / cols);
        const x = pad + col * (cardW + gap);
        const y = pad + headerH + row * (cardH + gap);

        // Card container
        ctx.fillStyle = '#0f172a';
        drawRoundedRect(ctx, x, y, cardW, cardH, 10);
        ctx.fill();
        ctx.strokeStyle =
          entry.category === 'SIGNATURE SPECIAL'
            ? 'rgba(245, 158, 11, 0.55)'
            : entry.category === 'OUTSIDE JAB'
            ? 'rgba(56, 189, 248, 0.5)'
            : entry.category === 'DEFENSE / SLIP'
            ? 'rgba(16, 185, 129, 0.5)'
            : 'rgba(239, 68, 68, 0.5)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Sprite preview
        if (previewCtx) {
          drawFighterFramePreview(
            previewCtx,
            fighter.palette,
            entry.pose,
            entry.anchorX,
            entry.scaleFactor ?? 0.75,
            entry.category === 'SIGNATURE SPECIAL',
            previewW,
            previewH,
            entry.previewTime ?? 0.06
          );
          ctx.drawImage(previewCanvas, x + 12, y + 12);
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
          ctx.lineWidth = 1;
          ctx.strokeRect(x + 12.5, y + 12.5, previewW - 1, previewH - 1);
        }

        // Number badge top-left
        ctx.fillStyle = 'rgba(2, 6, 23, 0.88)';
        drawRoundedRect(ctx, x + 18, y + 18, 48, 22, 5);
        ctx.fill();
        ctx.fillStyle = '#fbbf24';
        ctx.font = 'bold 12px "Courier New", monospace';
        ctx.fillText(entry.number, x + 28, y + 33);

        // Category pill top-right
        ctx.font = 'bold 10px system-ui, sans-serif';
        const catW = ctx.measureText(entry.category).width + 14;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        drawRoundedRect(ctx, x + cardW - 18 - catW, y + 18, catW, 20, 5);
        ctx.fill();
        ctx.fillStyle = '#e2e8f0';
        ctx.fillText(entry.category, x + cardW - 11 - catW, y + 32);

        // Punch name
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 14px system-ui, -apple-system, sans-serif';
        ctx.fillText(entry.name, x + 14, y + 202);

        // Range badge + damage
        ctx.font = 'bold 11px system-ui, -apple-system, sans-serif';
        const rangeW = ctx.measureText(entry.rangeTag).width + 14;
        ctx.fillStyle = entry.badgeHex;
        drawRoundedRect(ctx, x + 14, y + 212, rangeW, 22, 5);
        ctx.fill();
        ctx.fillStyle = entry.badgeTextHex;
        ctx.fillText(entry.rangeTag, x + 21, y + 227);

        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 11px system-ui, -apple-system, sans-serif';
        ctx.fillText(entry.damage, x + 22 + rangeW, y + 227);

        // Speed / frame role line
        ctx.fillStyle = '#fbbf24';
        ctx.font = '12px system-ui, -apple-system, sans-serif';
        ctx.fillText(entry.speed, x + 14, y + 252);

        // Description
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '12px system-ui, -apple-system, sans-serif';
        const descLines = wrapCanvasText(ctx, entry.note, cardW - 28).slice(0, 2);
        descLines.forEach((line, li) => {
          ctx.fillText(line, x + 14, y + 272 + li * 16);
        });
      });

      const safeName = fighter.name.replace(/[^a-zA-Z0-9]+/g, '-');
      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `${safeName}-Punch-Sprite-Sheet.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } finally {
      window.setTimeout(() => setDownloading(false), 300);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Fighter Info & Punch Sprite Frame Sheets"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl max-h-[94dvh] bg-[#0b1020] border-2 border-amber-500/70 rounded-xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#11182c] border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-400/50 flex items-center justify-center overflow-hidden shrink-0">
              <img
                src={`/assets/sprites/heads/${selectedFighter.palette}.png?v=2`}
                alt={selectedFighter.name}
                className="w-8 h-8 object-contain [image-rendering:pixelated]"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-amber-400 shrink-0" />
                <h2 className="font-pixel text-xs sm:text-sm text-amber-400 truncate">
                  FIGHTER INFO · {selectedFighter.name}
                </h2>
              </div>
              <p className="font-arcade text-xs text-slate-300 truncate">
                {selectedFighter.role === 'CHAMPION'
                  ? `Level ${selectedFighter.round} Champion`
                  : `Level ${selectedFighter.round} Sub-Boss`}{' '}
                · {selectedFighter.arenaTitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadSheetPng}
              disabled={downloading}
              className="min-h-[38px] px-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-arcade text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>
                {downloading
                  ? 'Exporting...'
                  : `Download ${selectedFighter.name} PNG`}
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Fighter Info"
              className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category Tabs + Fighter Roster Selector */}
        <div className="px-3 sm:px-4 py-2.5 bg-[#0e1526] border-b border-slate-800 space-y-2.5 shrink-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-lg bg-slate-950/90 border border-slate-800 p-1 gap-1">
              <button
                type="button"
                onClick={() => handleSwitchRoleTab('CHAMPION')}
                className={`px-3 py-1.5 rounded-md font-arcade text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                  roleTab === 'CHAMPION'
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Crown className="w-3.5 h-3.5 shrink-0" />
                <span>CHAMPIONS ({CHAMPION_INFO_SHEETS.length})</span>
              </button>
              <button
                type="button"
                onClick={() => handleSwitchRoleTab('SUB_BOSS')}
                className={`px-3 py-1.5 rounded-md font-arcade text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                  roleTab === 'SUB_BOSS'
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Swords className="w-3.5 h-3.5 shrink-0" />
                <span>SUB-BOSSES ({SUB_BOSS_INFO_SHEETS.length})</span>
              </button>
            </div>
            <span className="font-arcade text-xs text-slate-400">
              Select any fighter to inspect their punch sprite frame sheet
            </span>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {activeRoster.map((fighter) => {
              const isSelected = fighter.palette === selectedFighter.palette;
              return (
                <button
                  key={fighter.palette}
                  type="button"
                  onClick={() => setSelectedPalette(fighter.palette)}
                  className={`shrink-0 flex items-center gap-2 px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                    isSelected
                      ? roleTab === 'CHAMPION'
                        ? 'bg-amber-500/20 border-amber-400 text-white'
                        : 'bg-sky-500/20 border-sky-400 text-white'
                      : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-600 hover:bg-slate-800/80'
                  }`}
                >
                  <img
                    src={`/assets/sprites/heads/${fighter.palette}.png?v=2`}
                    alt={fighter.name}
                    className="w-8 h-8 object-contain shrink-0 [image-rendering:pixelated]"
                  />
                  <div className="text-left">
                    <div
                      className={`font-arcade text-[10px] font-bold leading-none ${
                        roleTab === 'CHAMPION'
                          ? 'text-amber-400'
                          : 'text-sky-400'
                      }`}
                    >
                      LVL {fighter.round}
                    </div>
                    <div className="font-pixel text-[9px] leading-tight mt-0.5 whitespace-nowrap">
                      {fighter.name}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Fighter Breakdown Content */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-4">
          {/* Fighter Spotlight + Live Signature Move Preview */}
          <div className="rounded-xl bg-[#10182b] border border-amber-500/45 p-3 sm:p-4 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-4 items-center">
            <div className="relative">
              <SpotlightSpriteCanvas
                fighter={selectedFighter}
                tick={tick}
                playing={playingPreview}
              />
              <button
                type="button"
                onClick={() => setPlayingPreview((p) => !p)}
                className="absolute bottom-2 right-2 px-2.5 py-1 rounded bg-slate-950/90 hover:bg-slate-900 border border-amber-400/50 text-amber-300 font-arcade text-[11px] font-bold flex items-center gap-1 cursor-pointer"
              >
                {playingPreview ? (
                  <>
                    <Pause className="w-3 h-3" /> Pause
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3" /> Play
                  </>
                )}
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded font-arcade text-[11px] font-bold ${
                    selectedFighter.role === 'CHAMPION'
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-sky-500 text-slate-950'
                  }`}
                >
                  {selectedFighter.role === 'CHAMPION'
                    ? `LEVEL ${selectedFighter.round} CHAMPION`
                    : `LEVEL ${selectedFighter.round} SUB-BOSS`}
                </span>
                <span className="font-arcade text-xs text-amber-300 font-bold">
                  SIGNATURE: {selectedFighter.spotlightMove.title}
                </span>
              </div>

              <h3 className="font-pixel text-xs sm:text-sm text-white">
                {selectedFighter.name} — {selectedFighter.styleHeadline}
              </h3>

              <p className="font-arcade text-xs sm:text-sm text-slate-300 leading-relaxed">
                {selectedFighter.styleSummary}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                <div className="px-2.5 py-1 rounded-md bg-slate-950/80 border border-slate-800 font-arcade text-xs flex items-center gap-1.5">
                  <Swords className="w-3.5 h-3.5 text-red-400" />
                  <span className="text-slate-400">POWER:</span>
                  <span className="text-white font-bold">
                    {selectedFighter.powerLabel}
                  </span>
                </div>
                <div className="px-2.5 py-1 rounded-md bg-slate-950/80 border border-slate-800 font-arcade text-xs flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-sky-400" />
                  <span className="text-slate-400">SPEED:</span>
                  <span className="text-white font-bold">
                    {selectedFighter.speedLabel}
                  </span>
                </div>
                <div className="px-2.5 py-1 rounded-md bg-slate-950/80 border border-slate-800 font-arcade text-xs flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-slate-400">CHIN:</span>
                  <span className="text-white font-bold">
                    {selectedFighter.toughnessLabel}
                  </span>
                </div>
              </div>

              {selectedFighter.palette === 'champ_gypsy' && (
                <div className="pt-2 space-y-2.5">
                  <div className="rounded-lg overflow-hidden border border-amber-500/40 bg-[#0a2e5e]">
                    <img
                      src="/gypsy-king-ko-combo-4frame-sheet.png?v=2"
                      alt="Gypsy King 4-Frame Blast Punch Sprite Sheet"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto block"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={downloadingAsset !== null}
                      onClick={() =>
                        handleDownloadStaticAsset(
                          '/gypsy-king-ko-combo-4frame-sheet.png?v=2',
                          'Gypsy-King-Blast-Punch-4-Frames.png',
                          'png'
                        )
                      }
                      className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-arcade text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors disabled:opacity-60"
                    >
                      <ImageIcon className="w-4 h-4 shrink-0" />
                      <span>
                        {downloadingAsset === 'png'
                          ? 'Saving PNG...'
                          : 'Download 4-Frame Sprite PNG'}
                      </span>
                    </button>
                    <button
                      type="button"
                      disabled={downloadingAsset !== null}
                      onClick={() =>
                        handleDownloadStaticAsset(
                          '/gypsy-king-ko-combo-4frame-sheet.pdf?v=2',
                          'Gypsy-King-Blast-Punch-4-Frames.pdf',
                          'pdf'
                        )
                      }
                      className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-arcade text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors disabled:opacity-60"
                    >
                      <FileText className="w-4 h-4 shrink-0" />
                      <span>
                        {downloadingAsset === 'pdf'
                          ? 'Saving PDF...'
                          : 'Download 4-Frame Sprite PDF'}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 3-Column Sprite Frame Breakdown Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {selectedFighter.moves.map((entry) => (
              <div
                key={entry.id}
                className={`rounded-xl bg-[#10182b] border p-3 flex flex-col gap-2 ${
                  entry.category === 'SIGNATURE SPECIAL'
                    ? 'border-amber-500/45'
                    : entry.category === 'OUTSIDE JAB'
                    ? 'border-sky-500/45'
                    : entry.category === 'DEFENSE / SLIP'
                    ? 'border-emerald-500/45'
                    : 'border-red-500/45'
                }`}
              >
                <div className="relative">
                  <MoveSpriteCanvas
                    palette={selectedFighter.palette}
                    entry={entry}
                    tick={tick}
                  />
                  <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-slate-950/90 border border-slate-700 font-pixel text-[9px] text-amber-400">
                    {entry.number}
                  </span>
                  <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-slate-950/90 border border-slate-700 font-arcade text-[10px] font-bold text-slate-200">
                    {entry.category}
                  </span>
                </div>

                <div>
                  <h4 className="font-pixel text-[10px] sm:text-[11px] text-white leading-snug">
                    {entry.name}
                  </h4>
                  <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                    <span
                      className={`px-2 py-0.5 rounded border font-arcade text-[10px] font-bold ${entry.badgeClass}`}
                    >
                      {entry.rangeTag}
                    </span>
                    <span className="font-arcade text-[11px] text-amber-300 font-bold">
                      {entry.damage}
                    </span>
                  </div>
                </div>

                <div className="text-[11px] font-arcade text-sky-300 font-semibold">
                  {entry.speed}
                </div>
                <p className="font-arcade text-xs text-slate-300 leading-snug">
                  {entry.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
