import { ImpactSpray, ImpactSprayKind } from './types';

const SWEAT_BLOOD_SPRAY_SHEET_URL =
  '/assets/aistudio/Screenshot_20261213_131910_Google_ee0d98c5.jpg';
const GOLD_SPRAY_SHEET_URL =
  '/assets/aistudio/Screenshot_20261213_132219_Google_dbdccb3d.jpg';

// Exact 4-column frame grid inside the 1080x2340 screenshots (inset cleanly inside all crop brackets)
const FRAME_COL_X0 = [53, 308, 563, 818] as const;
const FRAME_COL_W = 208;
const FRAME_ROW_H = 192;

const SWEAT_ROW_Y0 = 744;
const BLOOD_ROW_Y0 = 1030;
const GOLD_ROW_Y0 = 888;

const OUT_W = 128;
const OUT_H = 118;
const PAD = 2;

let spraysLoaded = false;
let sweatFrames: Array<HTMLCanvasElement | null> = [null, null, null, null];
let bloodFrames: Array<HTMLCanvasElement | null> = [null, null, null, null];
let goldFrames: Array<HTMLCanvasElement | null> = [null, null, null, null];

/**
 * Flood-fills pure/near-white exterior background from all 4 borders (preserving
 * bright enclosed starburst cores in Frame 1) and de-mattes anti-aliased white
 * edges so sweat, blood, and gold droplets render cleanly with zero white halo.
 */
function keyOutWhiteSprayBackdrop(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  let imgData: ImageData;
  try {
    imgData = ctx.getImageData(0, 0, w, h);
  } catch {
    return;
  }
  const d = imgData.data;
  const total = w * h;
  const visited = new Uint8Array(total);
  const removed = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isWhiteBg = (idx: number): boolean => {
    const p = idx * 4;
    const r = d[p];
    const g = d[p + 1];
    const b = d[p + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    return minC >= 224 && maxC - minC <= 22;
  };

  const enqueue = (x: number, y: number): void => {
    const idx = y * w + x;
    if (visited[idx]) return;
    if (isWhiteBg(idx)) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    enqueue(x, 0);
    enqueue(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    enqueue(0, y);
    enqueue(w - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    removed[idx] = 1;
    d[idx * 4 + 3] = 0;
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) enqueue(x - 1, y);
    if (x < w - 1) enqueue(x + 1, y);
    if (y > 0) enqueue(x, y - 1);
    if (y < h - 1) enqueue(x, y + 1);
  }

  // Two passes of white-fringe unpremultiply along droplet edges touching removed backdrop
  for (let pass = 0; pass < 2; pass++) {
    const newlyCleared: number[] = [];
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        if (removed[idx]) continue;
        const touchesTransparent =
          removed[idx - 1] ||
          removed[idx + 1] ||
          removed[idx - w] ||
          removed[idx + w];
        if (!touchesTransparent) continue;

        const p = idx * 4;
        const r = d[p];
        const g = d[p + 1];
        const b = d[p + 2];
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        const distFromWhite = 255 - minC;

        // Drop stray very faint neutral white/gray JPEG fringe
        if (distFromWhite <= 18 && maxC - minC <= 18) {
          d[p + 3] = 0;
          newlyCleared.push(idx);
          continue;
        }

        // Smoothly unpremultiply soft anti-aliased edge pixels against #ffffff
        if (minC >= 155) {
          const alphaFrac = Math.max(0.12, Math.min(1, distFromWhite / 105));
          const invA = 1 / alphaFrac;
          d[p] = Math.max(0, Math.min(255, Math.round((r - 255 * (1 - alphaFrac)) * invA)));
          d[p + 1] = Math.max(
            0,
            Math.min(255, Math.round((g - 255 * (1 - alphaFrac)) * invA))
          );
          d[p + 2] = Math.max(
            0,
            Math.min(255, Math.round((b - 255 * (1 - alphaFrac)) * invA))
          );
          d[p + 3] = Math.round(d[p + 3] * alphaFrac);
        }
      }
    }
    for (const idx of newlyCleared) {
      removed[idx] = 1;
    }
  }

  ctx.putImageData(imgData, 0, 0);
}

function extractSprayRow(
  img: HTMLImageElement,
  rowY0: number
): Array<HTMLCanvasElement | null> {
  if (typeof document === 'undefined' || !img.complete || img.naturalWidth <= 0) {
    return [null, null, null, null];
  }
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  const sy = Math.round((rowY0 / 2340) * nh);
  const sh = Math.round((FRAME_ROW_H / 2340) * nh);
  const sw = Math.round((FRAME_COL_W / 1080) * nw);

  return FRAME_COL_X0.map((colX0) => {
    const sx = Math.round((colX0 / 1080) * nw);
    const canvas = document.createElement('canvas');
    canvas.width = OUT_W + PAD * 2;
    canvas.height = OUT_H + PAD * 2;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    try {
      ctx.drawImage(img, sx, sy, sw, sh, PAD, PAD, OUT_W, OUT_H);
    } catch {
      return null;
    }
    keyOutWhiteSprayBackdrop(canvas);
    return canvas;
  });
}

export function ensureImpactSpraySpritesLoaded(): void {
  if (spraysLoaded || typeof Image === 'undefined') return;
  spraysLoaded = true;

  const sbImg = new Image();
  sbImg.onload = () => {
    sweatFrames = extractSprayRow(sbImg, SWEAT_ROW_Y0);
    bloodFrames = extractSprayRow(sbImg, BLOOD_ROW_Y0);
  };
  sbImg.src = SWEAT_BLOOD_SPRAY_SHEET_URL;

  const goldImg = new Image();
  goldImg.onload = () => {
    goldFrames = extractSprayRow(goldImg, GOLD_ROW_Y0);
  };
  goldImg.src = GOLD_SPRAY_SHEET_URL;
}

function getSprayFrames(kind: ImpactSprayKind): Array<HTMLCanvasElement | null> {
  if (kind === 'blood') return bloodFrames;
  if (kind === 'gold') return goldFrames;
  return sweatFrames;
}

export function drawImpactSpray(
  ctx: CanvasRenderingContext2D,
  spray: ImpactSpray,
  screenX: number,
  screenY: number
): void {
  ensureImpactSpraySpritesLoaded();
  const frames = getSprayFrames(spray.kind);
  const progress = Math.max(0, Math.min(0.999, spray.age / Math.max(0.01, spray.duration)));
  const idx = Math.min(3, Math.floor(progress * 4));
  const frame = frames[idx];
  if (!frame) return;

  const drawW = Math.round(52 * spray.scale);
  const drawH = Math.round(48 * spray.scale);
  const fadeAlpha =
    progress > 0.82 ? Math.max(0, 1 - (progress - 0.82) / 0.18) : 1;

  ctx.save();
  ctx.globalAlpha = fadeAlpha;
  ctx.translate(Math.round(screenX), Math.round(screenY + spray.offsetY));
  if (spray.dir < 0) {
    ctx.scale(-1, 1);
  }
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  // Frame 1's center sits slightly left of the outward burst (relX ~0.43), so anchoring there
  // bursts sweat, blood, and gold outward cleanly away from the punch impact point!
  ctx.drawImage(
    frame,
    PAD,
    PAD,
    frame.width - PAD * 2,
    frame.height - PAD * 2,
    Math.round(-drawW * 0.42),
    Math.round(-drawH * 0.5),
    drawW,
    drawH
  );
  ctx.restore();
  ctx.imageSmoothingEnabled = false;
}
