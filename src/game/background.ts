import stage1SkyUrl from '../assets/images/stage1_comic_sky_1796355341900.jpg';
import stage1BuildingsUrl from '../assets/images/stage1_comic_buildings_1796355342678.jpg';
import stage1BuildingsQuadUrl from '../assets/images/stage1_buildings_quad_1798387976357.jpg';
import stage2DocksideUrl from '../assets/images/stage2_comic_dockside_1796355483023.jpg';
import stage2DocksideQuadUrl from '../assets/images/stage2_dockside_quad_1798387977498.jpg';
import stage3MidtownUrl from '../assets/images/stage3_comic_midtown_1796355484174.jpg';
import stage3MidtownQuadUrl from '../assets/images/stage3_midtown_quad_1798387979396.jpg';
import stage4MarketUrl from '../assets/images/stage4_comic_market_1796355484746.jpg';
import stage4MarketQuadUrl from '../assets/images/stage4_market_quad_1798387983203.jpg';
import stage5VelvetUrl from '../assets/images/stage5_velvet_buildings_1797967651472.jpg';
import stage5NeonVelvetUrl from '../assets/images/stage5_comic_velvet_1796355485621.jpg';
import stage5And8QuadUrl from '../assets/images/stage5_and_8_quad_1798387983257.jpg';
import stage6CarnivalUrl from '../assets/images/stage6_carnival_landscape_1796443649628.jpg';
import stage6CarnivalTentUrl from '../assets/images/stage6_tent_landscape_1796443648939.jpg';
import stage7SuburbanUrl from '../assets/images/stage7_suburban_neighborhood_1796503744732.jpg';
import stage7SuburbanQuadUrl from '../assets/images/stage7_suburban_quad_1798387983936.jpg';
import stage7BackyardUrl from '../assets/images/stage7_backyard_cookout_1796502328620.jpg';
import stage7LouisvilleUrl from '../assets/images/stage7_comic_louisville_1796355505782.jpg';
import stage8PlazaUrl from '../assets/images/stage8_comic_plaza_1796355486529.jpg';
import stage8SubwayCarUrl from '../assets/images/stage8_subway_car_cutaway_1796449395591.jpg';
import stage8SubwayStairsUrl from '../assets/images/stage8_subway_stairs_up_1796449765375.jpg';
import stage8SkyscraperHallUrl from '../assets/images/stage8_skyscraper_top_floor_1796449995841.jpg';
import stage8NycRooftopUrl from '../assets/images/stage8_nyc_rooftop_1796447997825.jpg';
import stage8ColiseumRingUrl from '../assets/images/greatest_blue_ring_1797188970603.jpg';

export interface ViewportMetrics {
  viewW: number;
  viewH: number;
  laneTop: number;
  laneHeight: number;
}

interface LoadedImageAsset {
  img: HTMLImageElement | null;
  loaded: boolean;
  retryAt: number;
}

interface StageBuildingPanel {
  url: string;
  cropX: number;
  cropY: number;
  cropW: number;
  cropH: number;
}

interface StageComicConfig {
  url: string;
  cropX: number;
  cropY: number;
  cropW: number;
  cropH: number;
  panels?: StageBuildingPanel[];
  roadBase: string;
  roadAlt: string;
  roadStripe: string;
  roadTint: string;
  alleyGlow: string;
}

const makeQuadPanels = (
  url: string,
  cropH = 0.464
): StageBuildingPanel[] => [
  { url, cropX: 0.006, cropY: 0.008, cropW: 0.486, cropH },
  { url, cropX: 0.508, cropY: 0.008, cropW: 0.486, cropH },
  { url, cropX: 0.006, cropY: 0.508, cropW: 0.486, cropH },
  { url, cropX: 0.508, cropY: 0.508, cropW: 0.486, cropH },
];

const STAGE_COMIC_CONFIGS: Record<number, StageComicConfig> = {
  1: {
    url: stage1BuildingsUrl,
    cropX: 0,
    cropY: 0,
    cropW: 1,
    cropH: 0.865,
    panels: makeQuadPanels(stage1BuildingsQuadUrl, 0.454),
    roadBase: '#1d2028',
    roadAlt: '#171920',
    roadStripe: '#947c32',
    roadTint: 'rgba(9, 9, 11, 0.08)',
    alleyGlow: 'rgba(251, 191, 36, 0.16)',
  },
  2: {
    url: stage2DocksideUrl,
    cropX: 0,
    cropY: 0,
    cropW: 1,
    cropH: 0.8,
    panels: makeQuadPanels(stage2DocksideQuadUrl, 0.464),
    roadBase: '#1a1e26',
    roadAlt: '#141820',
    roadStripe: '#8f7d3a',
    roadTint: 'rgba(15, 23, 42, 0.14)',
    alleyGlow: 'rgba(251, 146, 60, 0.18)',
  },
  3: {
    url: stage3MidtownUrl,
    cropX: 0,
    cropY: 0,
    cropW: 1,
    cropH: 0.82,
    panels: makeQuadPanels(stage3MidtownQuadUrl, 0.462),
    roadBase: '#1c1d27',
    roadAlt: '#151620',
    roadStripe: '#a18634',
    roadTint: 'rgba(15, 23, 42, 0.12)',
    alleyGlow: 'rgba(250, 204, 21, 0.18)',
  },
  4: {
    url: stage4MarketUrl,
    cropX: 0.028,
    cropY: 0.03,
    cropW: 0.944,
    cropH: 0.79,
    panels: makeQuadPanels(stage4MarketQuadUrl, 0.464),
    roadBase: '#181b26',
    roadAlt: '#12151f',
    roadStripe: '#8c6e2f',
    roadTint: 'rgba(15, 23, 42, 0.16)',
    alleyGlow: 'rgba(248, 113, 113, 0.2)',
  },
  5: {
    url: stage5VelvetUrl,
    cropX: 0,
    cropY: 0,
    cropW: 1,
    cropH: 0.875,
    panels: [
      { url: stage5VelvetUrl, cropX: 0, cropY: 0, cropW: 1, cropH: 0.875 },
      { url: stage5And8QuadUrl, cropX: 0.006, cropY: 0.008, cropW: 0.486, cropH: 0.464 },
      { url: stage5And8QuadUrl, cropX: 0.508, cropY: 0.008, cropW: 0.486, cropH: 0.464 },
      { url: stage5NeonVelvetUrl, cropX: 0, cropY: 0, cropW: 1, cropH: 0.84 },
    ],
    roadBase: '#1c1a26',
    roadAlt: '#15131f',
    roadStripe: '#a18644',
    roadTint: 'rgba(30, 10, 50, 0.14)',
    alleyGlow: 'rgba(232, 121, 249, 0.18)',
  },
  6: {
    url: stage6CarnivalUrl,
    cropX: 0,
    cropY: 0,
    cropW: 1,
    cropH: 0.82,
    roadBase: '#12111a',
    roadAlt: '#0c0b12',
    roadStripe: '#991b1b',
    roadTint: 'rgba(9, 7, 18, 0.28)',
    alleyGlow: 'rgba(220, 38, 38, 0.24)',
  },
  7: {
    url: stage7SuburbanUrl,
    cropX: 0,
    cropY: 0.04,
    cropW: 1,
    cropH: 0.64,
    panels: makeQuadPanels(stage7SuburbanQuadUrl, 0.474),
    roadBase: '#2a2630',
    roadAlt: '#221f28',
    roadStripe: '#b08944',
    roadTint: 'rgba(251, 146, 60, 0.08)',
    alleyGlow: 'rgba(251, 191, 36, 0.16)',
  },
  8: {
    url: stage7LouisvilleUrl,
    cropX: 0,
    cropY: 0,
    cropW: 1,
    cropH: 0.84,
    panels: [
      { url: stage7LouisvilleUrl, cropX: 0, cropY: 0, cropW: 1, cropH: 0.84 },
      { url: stage5And8QuadUrl, cropX: 0.006, cropY: 0.508, cropW: 0.486, cropH: 0.464 },
      { url: stage5And8QuadUrl, cropX: 0.508, cropY: 0.508, cropW: 0.486, cropH: 0.464 },
      { url: stage8PlazaUrl, cropX: 0, cropY: 0, cropW: 1, cropH: 0.84 },
    ],
    roadBase: '#201e23',
    roadAlt: '#19171c',
    roadStripe: '#a18639',
    roadTint: 'rgba(40, 18, 4, 0.1)',
    alleyGlow: 'rgba(251, 191, 36, 0.2)',
  },
  9: {
    url: stage8SubwayCarUrl,
    cropX: 0.04,
    cropY: 0.02,
    cropW: 0.92,
    cropH: 0.75,
    roadBase: '#1a1d26',
    roadAlt: '#13161e',
    roadStripe: '#eab308',
    roadTint: 'rgba(15, 23, 42, 0.12)',
    alleyGlow: 'rgba(245, 158, 11, 0.22)',
  },
};

const sharedSkyAsset: LoadedImageAsset = { img: null, loaded: false, retryAt: 0 };
const stageBuildingAssets: Record<number, LoadedImageAsset> = {};
const stageBuildingUrlAssets: Record<string, LoadedImageAsset> = {};
const stage6TentAsset: LoadedImageAsset = { img: null, loaded: false, retryAt: 0 };
const stage7BackyardAsset: LoadedImageAsset = { img: null, loaded: false, retryAt: 0 };
const stage8StationAsset: LoadedImageAsset = { img: null, loaded: false, retryAt: 0 };
const stage8StairsAsset: LoadedImageAsset = { img: null, loaded: false, retryAt: 0 };
const stage8SkyscraperAsset: LoadedImageAsset = { img: null, loaded: false, retryAt: 0 };
const stage8RooftopAsset: LoadedImageAsset = { img: null, loaded: false, retryAt: 0 };

function getOrCreateBuildingUrlAsset(url: string): LoadedImageAsset {
  let asset = stageBuildingUrlAssets[url];
  if (!asset) {
    asset = { img: null, loaded: false, retryAt: 0 };
    stageBuildingUrlAssets[url] = asset;
  }
  return asset;
}

// Illustrated seamless scrolling street surfaces (rough neighborhood asphalt vs warm suburban/avenue street)
const STREET_ROUGH_URL =
  '/assets/aistudio/Screenshot_20261215_174957_Google_9d395d8a.jpg';
const STREET_SUBURBAN_URL =
  '/assets/aistudio/Screenshot_20261215_175829_Google_42af4be0.jpg';

type StreetSurfaceKind = 'rough' | 'suburban';

const streetSurfaceSprites: Record<StreetSurfaceKind, HTMLCanvasElement | null> = {
  rough: null,
  suburban: null,
};
const streetSurfaceLoading: Record<StreetSurfaceKind, boolean> = {
  rough: false,
  suburban: false,
};

function getStreetKindForStage(stageNum: number): StreetSurfaceKind | null {
  if (stageNum === 9) return null;
  if (stageNum === 7 || stageNum === 5 || stageNum === 8) {
    return 'suburban';
  }
  return 'rough';
}

function extractStreetSurfaceStrip(
  img: HTMLImageElement
): HTMLCanvasElement | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  // Exact pixel-verified street strip crop (rows 730..1206 on 1080x2340 screenshots — zero border/checkerboard bleed)
  const sy = Math.round(0.312 * nh);
  const sh = Math.max(16, Math.round((0.5154 - 0.312) * nh));
  const dstW = 640;
  const dstH = Math.max(64, Math.round(dstW * (sh / Math.max(1, nw))));
  const canvas = document.createElement('canvas');
  canvas.width = dstW;
  canvas.height = dstH;
  const cctx = canvas.getContext('2d');
  if (!cctx) return null;
  cctx.imageSmoothingEnabled = true;
  cctx.imageSmoothingQuality = 'high';
  cctx.drawImage(img, 0, sy, nw, sh, 0, 0, dstW, dstH);
  return canvas;
}

function ensureStreetSurfaceLoaded(kind: StreetSurfaceKind): void {
  if (
    streetSurfaceSprites[kind] ||
    streetSurfaceLoading[kind] ||
    typeof Image === 'undefined'
  ) {
    return;
  }
  streetSurfaceLoading[kind] = true;
  const img = new Image();
  img.onload = () => {
    try {
      const strip = extractStreetSurfaceStrip(img);
      if (strip) {
        streetSurfaceSprites[kind] = strip;
      } else {
        streetSurfaceLoading[kind] = false;
      }
    } catch {
      streetSurfaceLoading[kind] = false;
    }
  };
  img.onerror = () => {
    streetSurfaceLoading[kind] = false;
  };
  img.src = kind === 'suburban' ? STREET_SUBURBAN_URL : STREET_ROUGH_URL;
}

// Illustrated mowed-stripe grass lawn surface for Stage 7 (Big G's Backyard)
const STAGE7_BACKYARD_GRASS_URL =
  '/assets/aistudio/Screenshot_20261215_184656_Google_08ae09e2.jpg';
let stage7BackyardGrassSprite: HTMLCanvasElement | null = null;
let stage7BackyardGrassLoading = false;

function extractStage7BackyardGrassSprite(
  img: HTMLImageElement
): HTMLCanvasElement | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;

  // Perspective-unwarp the mowed grass trapezoid cleanly into a full-width tileable lawn strip
  // Verified pixel bounds on 1080x2340 screenshot, inset slightly to avoid any white edge bleed
  const y0 = 0.296;
  const y1 = 0.558;
  const topLeft = 0.272;
  const topRight = 0.728;
  const botLeft = 0.064;
  const botRight = 0.936;

  const dstW = 640;
  const dstH = 200;
  const canvas = document.createElement('canvas');
  canvas.width = dstW;
  canvas.height = dstH;
  const cctx = canvas.getContext('2d');
  if (!cctx) return null;

  cctx.imageSmoothingEnabled = true;
  cctx.imageSmoothingQuality = 'high';

  const sliceSrcH = Math.max(1.5, ((y1 - y0) * nh) / dstH * 1.35);
  for (let dy = 0; dy < dstH; dy++) {
    const t = dy / Math.max(1, dstH - 1);
    const sy = (y0 + t * (y1 - y0)) * nh;
    const rx0 = topLeft + t * (botLeft - topLeft);
    const rx1 = topRight + t * (botRight - topRight);
    const sx = rx0 * nw;
    const sw = Math.max(8, (rx1 - rx0) * nw);
    cctx.drawImage(img, sx, sy, sw, sliceSrcH, 0, dy, dstW, 1.5);
  }

  return canvas;
}

function ensureStage7BackyardGrassLoaded(): void {
  if (
    stage7BackyardGrassSprite ||
    stage7BackyardGrassLoading ||
    typeof Image === 'undefined'
  ) {
    return;
  }
  stage7BackyardGrassLoading = true;
  const img = new Image();
  img.onload = () => {
    try {
      const sprite = extractStage7BackyardGrassSprite(img);
      if (sprite) {
        stage7BackyardGrassSprite = sprite;
      } else {
        stage7BackyardGrassLoading = false;
      }
    } catch {
      stage7BackyardGrassLoading = false;
    }
  };
  img.onerror = () => {
    stage7BackyardGrassLoading = false;
  };
  img.src = STAGE7_BACKYARD_GRASS_URL;
}

// 8-frame flickering vintage rusty iron street lamp sprite sheet (4 cols x 2 rows on pure black)
const STREET_LAMP_8F_URL =
  '/assets/aistudio/Screenshot_20261215_201913_Google_1da93316.jpg';
const streetLampFrames: Array<HTMLCanvasElement | null> = [
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
];
let streetLampLoading = false;

// Pole base horizontal anchor within each extracted lamp cell (96 / 270 = 0.3556)
const STREET_LAMP_POLE_ANCHOR_X = 0.356;

// Organic flickering street-lamp cadence across the 8 frames (steady warm -> golden flare -> dim buzz -> brief flicker-out)
const STREET_LAMP_FLICKER_SEQ = [0, 0, 4, 6, 3, 6, 4, 1, 2, 1, 0, 5, 7, 4, 3, 6];

function extractStreetLamp8F(
  src: HTMLImageElement
): Array<HTMLCanvasElement | null> {
  const empty = [null, null, null, null, null, null, null, null];
  if (typeof document === 'undefined' || !isDrawableImage(src)) return empty;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // Pixel-verified 4 cols x 2 rows on 1080x2340 screenshot (exact 270x622 cells, 720px row stride)
  const cols: Array<[number, number]> = [
    [0.0, 0.25],
    [0.25, 0.5],
    [0.5, 0.75],
    [0.75, 1.0],
  ];
  const rows: Array<[number, number]> = [
    [0.109, 0.3748],
    [0.4167, 0.6825],
  ];

  const outW = 72;
  const outH = 166;
  const total = outW * outH;
  const bgMask = new Uint8Array(total);
  const queue = new Int32Array(total);
  const frames: Array<HTMLCanvasElement | null> = [];

  const poleLeftPx = Math.round(outW * 0.23);
  const poleRightPx = Math.round(outW * 0.47);
  const headBottomPx = Math.round(outH * 0.34);

  for (let rIdx = 0; rIdx < rows.length; rIdx++) {
    const [ry0, ry1] = rows[rIdx];
    const sy = Math.round(ry0 * nh);
    const sh = Math.max(16, Math.round((ry1 - ry0) * nh));
    for (let cIdx = 0; cIdx < cols.length; cIdx++) {
      const [rx0, rx1] = cols[cIdx];
      const sx = Math.round(rx0 * nw);
      const sw = Math.max(16, Math.round((rx1 - rx0) * nw));

      const canvas = document.createElement('canvas');
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        frames.push(null);
        continue;
      }
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(src, sx, sy, sw, sh, 0, 0, outW, outH);

      let imgData: ImageData;
      try {
        imgData = ctx.getImageData(0, 0, outW, outH);
      } catch {
        return empty;
      }
      const d = imgData.data;

      // Border flood-fill on pure black so the dark iron pole outlines & unlit bulb stay 100% solid
      bgMask.fill(0);
      let head = 0;
      let tail = 0;
      const trySeed = (idx: number) => {
        if (bgMask[idx]) return;
        const p = idx * 4;
        const maxC = d[p] > d[p + 1] ? (d[p] > d[p + 2] ? d[p] : d[p + 2]) : (d[p + 1] > d[p + 2] ? d[p + 1] : d[p + 2]);
        if (maxC <= 12) {
          bgMask[idx] = 1;
          queue[tail++] = idx;
        }
      };

      for (let x = 0; x < outW; x++) {
        trySeed(x);
        trySeed((outH - 1) * outW + x);
      }
      for (let y = 1; y < outH - 1; y++) {
        trySeed(y * outW);
        trySeed(y * outW + (outW - 1));
      }

      while (head < tail) {
        const idx = queue[head++];
        const x = idx % outW;
        const y = (idx - x) / outW;
        if (x > 0) trySeed(idx - 1);
        if (x + 1 < outW) trySeed(idx + 1);
        if (y > 0) trySeed(idx - outW);
        if (y + 1 < outH) trySeed(idx + outW);
      }

      for (let y = 0; y < outH; y++) {
        for (let x = 0; x < outW; x++) {
          const idx = y * outW + x;
          const p = idx * 4;
          if (bgMask[idx]) {
            d[p + 3] = 0;
            continue;
          }
          const r = d[p];
          const g = d[p + 1];
          const b = d[p + 2];
          const maxC = r > g ? (r > b ? r : b) : (g > b ? g : b);
          const inPoleShaft = y >= headBottomPx && x >= poleLeftPx && x <= poleRightPx;
          if (!inPoleShaft && maxC < 52) {
            // Smoothly un-premultiply the warm golden glow halo around the bulb & hood
            const t = Math.max(0, (maxC - 11) / 41);
            const boost = 1 / Math.max(0.36, t);
            d[p] = Math.min(255, Math.round(r * boost));
            d[p + 1] = Math.min(255, Math.round(g * boost));
            d[p + 2] = Math.min(255, Math.round(b * boost));
            d[p + 3] = Math.round(t * 255);
          } else if (inPoleShaft) {
            // Soft 1px edge feather on the pole outline touching transparent background
            const nearBg =
              (x > 0 && bgMask[idx - 1]) ||
              (x + 1 < outW && bgMask[idx + 1]);
            if (nearBg && maxC < 26) {
              d[p + 3] = Math.round(((maxC - 10) / 16) * 235);
            }
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);
      frames.push(canvas);
    }
  }

  return frames;
}

function ensureStreetLampSpritesLoaded(): void {
  if (
    streetLampFrames[0] ||
    streetLampLoading ||
    typeof Image === 'undefined'
  ) {
    return;
  }
  streetLampLoading = true;
  const img = new Image();
  img.onload = () => {
    try {
      const frames = extractStreetLamp8F(img);
      for (let i = 0; i < frames.length; i++) {
        streetLampFrames[i] = frames[i];
      }
      if (!frames[0]) {
        streetLampLoading = false;
      }
    } catch {
      streetLampLoading = false;
    }
  };
  img.onerror = () => {
    streetLampLoading = false;
  };
  img.src = STREET_LAMP_8F_URL;
}

function drawAnimatedStreetLamp(
  ctx: CanvasRenderingContext2D,
  poleBaseX: number,
  groundY: number,
  targetH: number,
  time: number,
  seed: number,
  flip = false,
  alpha = 1
): boolean {
  ensureStreetLampSpritesLoaded();
  const valid = streetLampFrames.filter(
    (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
  );
  if (valid.length === 0) return false;

  const seqIdx =
    Math.floor(time * 5.2 + Math.abs(seed) * 3.7) %
    STREET_LAMP_FLICKER_SEQ.length;
  const rawFrameIdx = STREET_LAMP_FLICKER_SEQ[seqIdx];
  const img =
    streetLampFrames[rawFrameIdx] ?? valid[rawFrameIdx % valid.length];

  const drawW = Math.max(
    18,
    Math.round(targetH * (img.width / Math.max(1, img.height)))
  );
  const anchorOffsetX = Math.round(drawW * STREET_LAMP_POLE_ANCHOR_X);
  const drawY = Math.round(groundY - targetH);

  // Ground light pool intensity tracks the current bulb state (bright flare vs warm vs dim vs out)
  const poolAlpha =
    rawFrameIdx === 2
      ? 0
      : rawFrameIdx === 3 || rawFrameIdx === 6
      ? 0.22
      : rawFrameIdx === 0 || rawFrameIdx === 4
      ? 0.14
      : 0.08;

  ctx.save();
  ctx.globalAlpha = alpha;

  // Grounded shadow beneath the cast-iron pedestal
  ctx.fillStyle = 'rgba(4, 6, 12, 0.45)';
  ctx.beginPath();
  ctx.ellipse(Math.round(poleBaseX), Math.round(groundY), 8, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Warm amber light spill onto the sidewalk below the overhanging bulb
  if (poolAlpha > 0) {
    const bulbWorldX = poleBaseX + (flip ? -1 : 1) * Math.round(drawW * 0.28);
    const poolGrad = ctx.createRadialGradient(
      bulbWorldX,
      groundY + 2,
      2,
      bulbWorldX,
      groundY + 2,
      Math.round(drawW * 0.72)
    );
    poolGrad.addColorStop(0, `rgba(253, 211, 102, ${(poolAlpha * alpha).toFixed(2)})`);
    poolGrad.addColorStop(1, 'rgba(253, 211, 102, 0)');
    ctx.fillStyle = poolGrad;
    ctx.beginPath();
    ctx.ellipse(
      bulbWorldX,
      groundY + 2,
      Math.round(drawW * 0.72),
      Math.max(5, Math.round(targetH * 0.09)),
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  ctx.imageSmoothingEnabled = true;
  if (flip) {
    ctx.translate(Math.round(poleBaseX + anchorOffsetX), drawY);
    ctx.scale(-1, 1);
    ctx.drawImage(img, 0, 0, drawW, targetH);
  } else {
    ctx.drawImage(
      img,
      Math.round(poleBaseX - anchorOffsetX),
      drawY,
      drawW,
      targetH
    );
  }
  ctx.restore();
  return true;
}

const STAGE6_BIG_TOP_ENTRANCE_URL = '/assets/city/gym_6.png?v=4';
const STAGE6_MIDWAY_SHEET_A_URL =
  '/assets/aistudio/Screenshot_20261209_092556_7d3c3d3a.jpg';
const STAGE6_CARD_THROWER_URL =
  '/assets/aistudio/Screenshot_20261208_224937_ccc97464.jpg';
const STAGE6_MIDWAY_SHEET_B_URL =
  '/assets/aistudio/Screenshot_20261209_092535_31e6b39e.jpg';
const STAGE6_MIDWAY_SHEET_C_URL =
  '/assets/aistudio/Screenshot_20261209_092604_ad3aae09.jpg';
const STAGE6_FERRIS_WHEEL_URL =
  '/assets/aistudio/Screenshot_20261215_190708_Google_b98bf987.jpg';
const STAGE6_CAROUSEL_8F_URL =
  '/assets/aistudio/Screenshot_20261215_190824_Google_a379dead.jpg';
const STAGE6_STRING_LIGHTS_8F_URL =
  '/assets/aistudio/Screenshot_20261215_191507_Google_81fc2159.jpg';

interface Stage6MidwaySprites {
  bigTopEntrance: HTMLCanvasElement | null;
  cardThrower: Array<HTMLCanvasElement | null>;
  ferrisWheel: Array<HTMLCanvasElement | null>;
  carouselFrames: Array<HTMLCanvasElement | null>;
  stringLights: Array<HTMLCanvasElement | null>;
  // Back-row tents
  blueGoldTent: HTMLCanvasElement | null;
  redCreamTent: HTMLCanvasElement | null;
  purpleTent: HTMLCanvasElement | null;
  curtainTent: HTMLCanvasElement | null;
  // Front-row booths, carts & rides
  woodTicketBooth: HTMLCanvasElement | null;
  popcornPavilion: HTMLCanvasElement | null;
  shootingGallery: HTMLCanvasElement | null;
  snowConeCart: HTMLCanvasElement | null;
  carousel: HTMLCanvasElement | null;
  purpleBalloonBooth: HTMLCanvasElement | null;
  tealPlushBooth: HTMLCanvasElement | null;
  orangeTeddyBooth: HTMLCanvasElement | null;
  blueSnackStand: HTMLCanvasElement | null;
  bellTicketBooth: HTMLCanvasElement | null;
  balloonPopBooth: HTMLCanvasElement | null;
  popcornHotdogBooth: HTMLCanvasElement | null;
  plushBearBooth: HTMLCanvasElement | null;
  starTicketBooth: HTMLCanvasElement | null;
  cottonCandyStand: HTMLCanvasElement | null;
  bottleTossBooth: HTMLCanvasElement | null;
  foodWagonCart: HTMLCanvasElement | null;
  dartTeddyBooth: HTMLCanvasElement | null;
  prizeDartTower: HTMLCanvasElement | null;
}

const stage6MidwaySprites: Stage6MidwaySprites = {
  bigTopEntrance: null,
  cardThrower: [null, null, null, null],
  ferrisWheel: [null, null, null, null, null, null, null, null],
  carouselFrames: [null, null, null, null, null, null, null, null],
  stringLights: [null, null, null, null, null, null, null, null],
  blueGoldTent: null,
  redCreamTent: null,
  purpleTent: null,
  curtainTent: null,
  woodTicketBooth: null,
  popcornPavilion: null,
  shootingGallery: null,
  snowConeCart: null,
  carousel: null,
  purpleBalloonBooth: null,
  tealPlushBooth: null,
  orangeTeddyBooth: null,
  blueSnackStand: null,
  bellTicketBooth: null,
  balloonPopBooth: null,
  popcornHotdogBooth: null,
  plushBearBooth: null,
  starTicketBooth: null,
  cottonCandyStand: null,
  bottleTossBooth: null,
  foodWagonCart: null,
  dartTeddyBooth: null,
  prizeDartTower: null,
};

const stage6MidwaySheetFlags = {
  ferris: false,
  carousel: false,
  stringLights: false,
  bigTop: false,
  secondaryScheduled: false,
  sheetC: false,
  sheetB: false,
  sheetA: false,
  cardThrower: false,
};

function extractCarnivalPropCell(
  src: HTMLImageElement,
  rx0: number,
  ry0: number,
  rx1: number,
  ry1: number,
  workW = 180,
  outerTol = 36,
  interiorTol = 18,
  maskRect?: { rx0: number; ry0: number; rx1: number; ry1: number }
): HTMLCanvasElement | null {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return null;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;
  const sx = Math.round(rx0 * nw);
  const sy = Math.round(ry0 * nh);
  const sw = Math.max(8, Math.round((rx1 - rx0) * nw));
  const sh = Math.max(8, Math.round((ry1 - ry0) * nh));

  const pad = 2;
  const innerW = Math.max(40, Math.min(workW, sw));
  const innerH = Math.max(40, Math.round((sh / sw) * innerW));
  const w = innerW + pad * 2;
  const h = innerH + pad * 2;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(src, sx, sy, sw, sh, pad, pad, innerW, innerH);

  let imgData: ImageData;
  try {
    imgData = ctx.getImageData(0, 0, w, h);
  } catch {
    return null;
  }

  const data = imgData.data;
  const sp0 = (pad * w + pad) * 4;
  const bgR = data[sp0];
  const bgG = data[sp0 + 1];
  const bgB = data[sp0 + 2];

  if (maskRect) {
    const mx0 = pad + Math.round(maskRect.rx0 * innerW);
    const my0 = pad + Math.round(maskRect.ry0 * innerH);
    const mx1 = pad + Math.round(maskRect.rx1 * innerW);
    const my1 = pad + Math.round(maskRect.ry1 * innerH);
    for (let y = Math.max(pad, my0); y < Math.min(h - pad, my1); y++) {
      for (let x = Math.max(pad, mx0); x < Math.min(w - pad, mx1); x++) {
        const p = (y * w + x) * 4;
        data[p] = bgR;
        data[p + 1] = bgG;
        data[p + 2] = bgB;
        data[p + 3] = 255;
      }
    }
  }

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (x < pad || x >= w - pad || y < pad || y >= h - pad) {
        const p = (y * w + x) * 4;
        data[p] = bgR;
        data[p + 1] = bgG;
        data[p + 2] = bgB;
        data[p + 3] = 255;
      }
    }
  }

  const total = w * h;
  const visited = new Uint8Array(total);
  const removed = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;
  const outerTolSq = outerTol * outerTol;
  const interiorTolSq = interiorTol * interiorTol;

  const isOuterBg = (idx: number) => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    // Protect solid black pixel ink outlines & warm glowing lantern pixels
    if (r <= 14 && g <= 14 && b <= 18) return false;
    if (r > b + 10) return false;
    const dr = r - bgR;
    const dg = g - bgG;
    const db = b - bgB;
    return dr * dr + dg * dg + db * db <= outerTolSq;
  };

  const enqueue = (x: number, y: number) => {
    const idx = y * w + x;
    if (visited[idx]) return;
    if (isOuterBg(idx)) {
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
    data[idx * 4 + 3] = 0;
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) enqueue(x - 1, y);
    if (x < w - 1) enqueue(x + 1, y);
    if (y > 0) enqueue(x, y - 1);
    if (y < h - 1) enqueue(x, y + 1);
  }

  // Clear tightly matched enclosed navy pockets (between guy ropes, wheel legs, arms)
  for (let i = 0; i < total; i++) {
    if (removed[i]) continue;
    const p = i * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    if (r <= 14 && g <= 14 && b <= 18) continue;
    const dr = r - bgR;
    const dg = g - bgG;
    const db = b - bgB;
    if (b >= r + 16 && dr * dr + dg * dg + db * db <= interiorTolSq) {
      removed[i] = 1;
      data[p + 3] = 0;
    }
  }

  // Clean 1px navy JPEG anti-alias fringe bordering removed pixels
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const idx = y * w + x;
      if (removed[idx]) continue;
      if (
        removed[idx - 1] ||
        removed[idx + 1] ||
        removed[idx - w] ||
        removed[idx + w]
      ) {
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        if (b > r + 16 && r < 42 && g < 72 && b < 126) {
          data[p + 3] = 0;
        }
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);

  let minX = w;
  let minY = h;
  let maxX = 0;
  let maxY = 0;
  for (let y = pad; y < h - pad; y++) {
    for (let x = pad; x < w - pad; x++) {
      if (data[(y * w + x) * 4 + 3] > 24) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX <= minX || maxY <= minY) return null;

  const tw = maxX - minX + 1;
  const th = maxY - minY + 1;
  const out = document.createElement('canvas');
  out.width = tw;
  out.height = th;
  const octx = out.getContext('2d');
  if (!octx) return null;
  octx.imageSmoothingEnabled = false;
  octx.drawImage(canvas, minX, minY, tw, th, 0, 0, tw, th);
  return out;
}

function extractStage6Ferris8F(
  src: HTMLImageElement
): Array<HTMLCanvasElement | null> {
  const empty = [null, null, null, null, null, null, null, null];
  if (typeof document === 'undefined' || !isDrawableImage(src)) return empty;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // 4 columns x 2 rows on pure black (#000000)
  const cols: Array<[number, number]> = [
    [0.012, 0.236],
    [0.262, 0.486],
    [0.512, 0.736],
    [0.762, 0.986],
  ];
  const rows: Array<[number, number]> = [
    [0.226, 0.394],
    [0.440, 0.608],
  ];

  const outW = 148;
  const sampleSw = Math.max(8, Math.round((cols[0][1] - cols[0][0]) * nw));
  const sampleSh = Math.max(8, Math.round((rows[0][1] - rows[0][0]) * nh));
  const outH = Math.max(48, Math.round((sampleSh / sampleSw) * outW));

  const rawCanvases: HTMLCanvasElement[] = [];
  let gMinX = outW;
  let gMinY = outH;
  let gMaxX = 0;
  let gMaxY = 0;

  for (let rIdx = 0; rIdx < rows.length; rIdx++) {
    const [ry0, ry1] = rows[rIdx];
    const sy = Math.round(ry0 * nh);
    const sh = Math.max(8, Math.round((ry1 - ry0) * nh));
    for (let cIdx = 0; cIdx < cols.length; cIdx++) {
      const [rx0, rx1] = cols[cIdx];
      const sx = Math.round(rx0 * nw);
      const sw = Math.max(8, Math.round((rx1 - rx0) * nw));

      const canvas = document.createElement('canvas');
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext('2d');
      if (!ctx) continue;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(src, sx, sy, sw, sh, 0, 0, outW, outH);

      let imgData: ImageData;
      try {
        imgData = ctx.getImageData(0, 0, outW, outH);
      } catch {
        return empty;
      }
      const d = imgData.data;
      for (let y = 0; y < outH; y++) {
        for (let x = 0; x < outW; x++) {
          const p = (y * outW + x) * 4;
          const r = d[p];
          const g = d[p + 1];
          const b = d[p + 2];
          const maxC = r > g ? (r > b ? r : b) : (g > b ? g : b);
          if (maxC <= 14) {
            d[p + 3] = 0;
          } else if (maxC < 46) {
            const t = (maxC - 14) / 32;
            const boost = 1 / Math.max(0.38, t);
            d[p] = Math.min(255, Math.round(r * boost));
            d[p + 1] = Math.min(255, Math.round(g * boost));
            d[p + 2] = Math.min(255, Math.round(b * boost));
            d[p + 3] = Math.round(t * 255);
          } else {
            d[p + 3] = 255;
            if (x < gMinX) gMinX = x;
            if (x > gMaxX) gMaxX = x;
            if (y < gMinY) gMinY = y;
            if (y > gMaxY) gMaxY = y;
          }
        }
      }
      ctx.putImageData(imgData, 0, 0);
      rawCanvases.push(canvas);
    }
  }

  if (rawCanvases.length === 0 || gMaxX <= gMinX || gMaxY <= gMinY) return empty;
  const pad = 2;
  const cx0 = Math.max(0, gMinX - pad);
  const cy0 = Math.max(0, gMinY - pad);
  const tw = Math.min(outW - cx0, gMaxX - gMinX + 1 + pad * 2);
  const th = Math.min(outH - cy0, gMaxY - gMinY + 1 + pad * 2);

  return rawCanvases.map((c) => {
    const out = document.createElement('canvas');
    out.width = tw;
    out.height = th;
    const octx = out.getContext('2d');
    if (!octx) return null;
    octx.drawImage(c, cx0, cy0, tw, th, 0, 0, tw, th);
    return out;
  });
}

function extractStage6Carousel8F(
  src: HTMLImageElement
): Array<HTMLCanvasElement | null> {
  const empty = [null, null, null, null, null, null, null, null];
  if (typeof document === 'undefined' || !isDrawableImage(src)) return empty;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // 2 columns x 4 rows on pure black (#000000)
  const cols: Array<[number, number]> = [
    [0.044, 0.456],
    [0.544, 0.956],
  ];
  const rows: Array<[number, number]> = [
    [0.118, 0.254],
    [0.271, 0.408],
    [0.425, 0.562],
    [0.579, 0.716],
  ];

  const outW = 176;
  const sampleSw = Math.max(8, Math.round((cols[0][1] - cols[0][0]) * nw));
  const sampleSh = Math.max(8, Math.round((rows[0][1] - rows[0][0]) * nh));
  const outH = Math.max(48, Math.round((sampleSh / sampleSw) * outW));
  const total = outW * outH;
  const bgMask = new Uint8Array(total);
  const queue = new Int32Array(total);

  const rawCanvases: HTMLCanvasElement[] = [];
  let gMinX = outW;
  let gMinY = outH;
  let gMaxX = 0;
  let gMaxY = 0;

  for (let rIdx = 0; rIdx < rows.length; rIdx++) {
    const [ry0, ry1] = rows[rIdx];
    const sy = Math.round(ry0 * nh);
    const sh = Math.max(8, Math.round((ry1 - ry0) * nh));
    for (let cIdx = 0; cIdx < cols.length; cIdx++) {
      const [rx0, rx1] = cols[cIdx];
      const sx = Math.round(rx0 * nw);
      const sw = Math.max(8, Math.round((rx1 - rx0) * nw));

      const canvas = document.createElement('canvas');
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext('2d');
      if (!ctx) continue;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(src, sx, sy, sw, sh, 0, 0, outW, outH);

      let imgData: ImageData;
      try {
        imgData = ctx.getImageData(0, 0, outW, outH);
      } catch {
        return empty;
      }
      const d = imgData.data;

      // Border flood-fill on pure black so dark horses & interior wood shadows remain 100% solid
      bgMask.fill(0);
      let head = 0;
      let tail = 0;
      const trySeed = (idx: number) => {
        if (bgMask[idx]) return;
        const p = idx * 4;
        const maxC = Math.max(d[p], d[p + 1], d[p + 2]);
        if (maxC <= 22) {
          bgMask[idx] = 1;
          queue[tail++] = idx;
        }
      };

      for (let x = 0; x < outW; x++) {
        trySeed(x);
        trySeed((outH - 1) * outW + x);
      }
      for (let y = 1; y < outH - 1; y++) {
        trySeed(y * outW);
        trySeed(y * outW + (outW - 1));
      }

      while (head < tail) {
        const idx = queue[head++];
        const x = idx % outW;
        const y = (idx - x) / outW;
        if (x > 0) trySeed(idx - 1);
        if (x + 1 < outW) trySeed(idx + 1);
        if (y > 0) trySeed(idx - outW);
        if (y + 1 < outH) trySeed(idx + outW);
      }

      for (let y = 0; y < outH; y++) {
        for (let x = 0; x < outW; x++) {
          const idx = y * outW + x;
          const p = idx * 4;
          if (bgMask[idx]) {
            d[p + 3] = 0;
            continue;
          }
          const nearBg =
            (x > 0 && bgMask[idx - 1]) ||
            (x + 1 < outW && bgMask[idx + 1]) ||
            (y > 0 && bgMask[idx - outW]) ||
            (y + 1 < outH && bgMask[idx + outW]);
          if (nearBg) {
            const maxC = Math.max(d[p], d[p + 1], d[p + 2]);
            if (maxC < 44) {
              const t = Math.max(0, (maxC - 14) / 30);
              d[p + 3] = Math.round(t * 245);
            }
          }
          if (d[p + 3] > 60) {
            if (x < gMinX) gMinX = x;
            if (x > gMaxX) gMaxX = x;
            if (y < gMinY) gMinY = y;
            if (y > gMaxY) gMaxY = y;
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);
      rawCanvases.push(canvas);
    }
  }

  if (rawCanvases.length === 0 || gMaxX <= gMinX || gMaxY <= gMinY) return empty;
  const pad = 2;
  const cx0 = Math.max(0, gMinX - pad);
  const cy0 = Math.max(0, gMinY - pad);
  const tw = Math.min(outW - cx0, gMaxX - gMinX + 1 + pad * 2);
  const th = Math.min(outH - cy0, gMaxY - gMinY + 1 + pad * 2);

  return rawCanvases.map((c) => {
    const out = document.createElement('canvas');
    out.width = tw;
    out.height = th;
    const octx = out.getContext('2d');
    if (!octx) return null;
    octx.drawImage(c, cx0, cy0, tw, th, 0, 0, tw, th);
    return out;
  });
}

function extractStage6StringLights8F(
  src: HTMLImageElement
): Array<HTMLCanvasElement | null> {
  const empty = [null, null, null, null, null, null, null, null];
  if (typeof document === 'undefined' || !isDrawableImage(src)) return empty;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // 8 horizontal garland rows on uniform midnight-navy rgb(13, 16, 31)
  const bands: Array<[number, number]> = [
    [0.123, 0.176],
    [0.200, 0.255],
    [0.277, 0.330],
    [0.354, 0.411],
    [0.431, 0.488],
    [0.508, 0.562],
    [0.585, 0.639],
    [0.662, 0.715],
  ];

  const outW = 280;
  const outH = 38;
  const frames: Array<HTMLCanvasElement | null> = [];

  for (let i = 0; i < bands.length; i++) {
    const [ry0, ry1] = bands[i];
    const sy = Math.round(ry0 * nh);
    const sh = Math.max(8, Math.round((ry1 - ry0) * nh));

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      frames.push(null);
      continue;
    }
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(src, 0, sy, nw, sh, 0, 0, outW, outH);

    let imgData: ImageData;
    try {
      imgData = ctx.getImageData(0, 0, outW, outH);
    } catch {
      return empty;
    }
    const d = imgData.data;
    const cordZoneY = Math.round(outH * 0.52);

    for (let y = 0; y < outH; y++) {
      for (let x = 0; x < outW; x++) {
        const p = (y * outW + x) * 4;
        const r = d[p];
        const g = d[p + 1];
        const b = d[p + 2];

        // Midnight navy floor is rgb(13, 16, 31)
        const dr = Math.max(0, r - 15);
        const dg = Math.max(0, g - 18);
        const db = Math.max(0, b - 32);
        const glow = dr > dg ? (dr > db ? dr : db) : (dg > db ? dg : db);
        const bgDiff =
          Math.abs(r - 13) + Math.abs(g - 16) + Math.abs(b - 31);

        if (glow >= 46) {
          d[p + 3] = 255;
        } else if (glow > 6) {
          const a = Math.min(1, (glow - 6) / 40);
          const inv = 1 / Math.max(0.32, a);
          d[p] = Math.min(255, Math.round(dr * inv));
          d[p + 1] = Math.min(255, Math.round(dg * inv));
          d[p + 2] = Math.min(255, Math.round(db * inv));
          d[p + 3] = Math.round(a * 255);
        } else if (y < cordZoneY && bgDiff > 14) {
          // Keep the scalloped dark wire cord & bulb sockets visible along the top
          d[p + 3] = Math.min(235, Math.round((bgDiff - 10) * 8));
        } else {
          d[p + 3] = 0;
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);
    frames.push(canvas);
  }

  return frames;
}

function ensureStage6MidwaySpritesLoaded(): void {
  if (typeof Image === 'undefined') return;

  // Priority 1 (Immediate): 8-Frame Neon Ferris Wheel, 8-Frame Fast Carousel,
  // 8-Frame Overhead Carnival String Lights, and Grand Big-Top Entrance.
  if (!stage6MidwaySheetFlags.ferris) {
    stage6MidwaySheetFlags.ferris = true;
    const ferrisImg = new Image();
    ferrisImg.onload = () => {
      try {
        const frames = extractStage6Ferris8F(ferrisImg);
        for (let i = 0; i < frames.length; i++) {
          stage6MidwaySprites.ferrisWheel[i] = frames[i];
        }
      } catch {
        // Ignore extraction errors
      }
    };
    ferrisImg.onerror = () => {
      stage6MidwaySheetFlags.ferris = false;
    };
    ferrisImg.src = STAGE6_FERRIS_WHEEL_URL;
  }

  if (!stage6MidwaySheetFlags.carousel) {
    stage6MidwaySheetFlags.carousel = true;
    const carouselImg = new Image();
    carouselImg.onload = () => {
      try {
        const frames = extractStage6Carousel8F(carouselImg);
        for (let i = 0; i < frames.length; i++) {
          stage6MidwaySprites.carouselFrames[i] = frames[i];
        }
        if (frames[0]) {
          stage6MidwaySprites.carousel = frames[0];
        }
      } catch {
        // Ignore extraction errors
      }
    };
    carouselImg.onerror = () => {
      stage6MidwaySheetFlags.carousel = false;
    };
    carouselImg.src = STAGE6_CAROUSEL_8F_URL;
  }

  if (!stage6MidwaySheetFlags.stringLights) {
    stage6MidwaySheetFlags.stringLights = true;
    const lightsImg = new Image();
    lightsImg.onload = () => {
      try {
        const frames = extractStage6StringLights8F(lightsImg);
        for (let i = 0; i < frames.length; i++) {
          stage6MidwaySprites.stringLights[i] = frames[i];
        }
      } catch {
        // Ignore extraction errors
      }
    };
    lightsImg.onerror = () => {
      stage6MidwaySheetFlags.stringLights = false;
    };
    lightsImg.src = STAGE6_STRING_LIGHTS_8F_URL;
  }

  if (!stage6MidwaySheetFlags.bigTop) {
    stage6MidwaySheetFlags.bigTop = true;
    const bigTopImg = new Image();
    bigTopImg.onload = () => {
      try {
        const natW = bigTopImg.naturalWidth || bigTopImg.width;
        const natH = bigTopImg.naturalHeight || bigTopImg.height;
        if (natW > 0 && natH > 0) {
          const maxW = 360;
          const scale = Math.min(1, maxW / natW);
          const cw = Math.max(1, Math.round(natW * scale));
          const ch = Math.max(1, Math.round(natH * scale));
          const canvas = document.createElement('canvas');
          canvas.width = cw;
          canvas.height = ch;
          const cctx = canvas.getContext('2d');
          if (cctx) {
            cctx.imageSmoothingEnabled = true;
            cctx.drawImage(bigTopImg, 0, 0, cw, ch);
            stage6MidwaySprites.bigTopEntrance = canvas;
          }
        }
      } catch {
        // Ignore extraction errors
      }
    };
    bigTopImg.onerror = () => {
      stage6MidwaySheetFlags.bigTop = false;
    };
    bigTopImg.src = STAGE6_BIG_TOP_ENTRANCE_URL;
  }

  // Priority 2 (Staggered): Load supporting midway tents, game booths & Card Thrower
  // in calm batches with lean canvas dimensions so mobile RAM/CPU never spikes on stage load.
  const loadSheetC = () => {
    if (stage6MidwaySheetFlags.sheetC) return;
    stage6MidwaySheetFlags.sheetC = true;
    const sheetC = new Image();
    sheetC.onload = () => {
      try {
        stage6MidwaySprites.blueGoldTent = extractCarnivalPropCell(
          sheetC, 0.008, 0.278, 0.402, 0.466, 164, 36, 18
        );
        stage6MidwaySprites.redCreamTent = extractCarnivalPropCell(
          sheetC, 0.408, 0.286, 0.722, 0.466, 156, 36, 18
        );
        stage6MidwaySprites.purpleTent = extractCarnivalPropCell(
          sheetC, 0.730, 0.325, 0.985, 0.466, 144, 36, 18
        );
        stage6MidwaySprites.shootingGallery = extractCarnivalPropCell(
          sheetC, 0.422, 0.472, 0.625, 0.598, 134, 36, 18
        );
        stage6MidwaySprites.cottonCandyStand = extractCarnivalPropCell(
          sheetC, 0.010, 0.602, 0.254, 0.718, 134, 36, 18
        );
        stage6MidwaySprites.bottleTossBooth = extractCarnivalPropCell(
          sheetC, 0.262, 0.624, 0.486, 0.718, 130, 36, 18
        );
        stage6MidwaySprites.foodWagonCart = extractCarnivalPropCell(
          sheetC, 0.498, 0.604, 0.712, 0.718, 130, 36, 18
        );
        stage6MidwaySprites.dartTeddyBooth = extractCarnivalPropCell(
          sheetC, 0.720, 0.602, 0.985, 0.718, 140, 36, 18
        );
      } catch {
        // Ignore extraction errors
      }
    };
    sheetC.onerror = () => {
      stage6MidwaySheetFlags.sheetC = false;
    };
    sheetC.src = STAGE6_MIDWAY_SHEET_C_URL;
  };

  const loadSheetB = () => {
    if (stage6MidwaySheetFlags.sheetB) return;
    stage6MidwaySheetFlags.sheetB = true;
    const sheetB = new Image();
    sheetB.onload = () => {
      try {
        stage6MidwaySprites.curtainTent = extractCarnivalPropCell(
          sheetB, 0.518, 0.330, 0.808, 0.448, 152, 36, 18
        );
        stage6MidwaySprites.popcornPavilion = extractCarnivalPropCell(
          sheetB, 0.165, 0.380, 0.642, 0.586, 178, 36, 18,
          { rx0: 0, ry0: 0, rx1: 0.16, ry1: 0.28 }
        );
        stage6MidwaySprites.woodTicketBooth = extractCarnivalPropCell(
          sheetB, 0.004, 0.552, 0.218, 0.662, 124, 36, 18
        );
        stage6MidwaySprites.snowConeCart = extractCarnivalPropCell(
          sheetB, 0.542, 0.565, 0.742, 0.666, 124, 36, 18
        );
      } catch {
        // Ignore extraction errors
      }
    };
    sheetB.onerror = () => {
      stage6MidwaySheetFlags.sheetB = false;
    };
    sheetB.src = STAGE6_MIDWAY_SHEET_B_URL;
  };

  const loadSheetA = () => {
    if (stage6MidwaySheetFlags.sheetA) return;
    stage6MidwaySheetFlags.sheetA = true;
    const sheetA = new Image();
    sheetA.onload = () => {
      try {
        stage6MidwaySprites.purpleBalloonBooth = extractCarnivalPropCell(
          sheetA, 0.118, 0.490, 0.332, 0.598, 134, 36, 16
        );
        stage6MidwaySprites.bellTicketBooth = extractCarnivalPropCell(
          sheetA, 0.742, 0.414, 0.880, 0.512, 118, 36, 16
        );
      } catch {
        // Ignore extraction errors
      }
    };
    sheetA.onerror = () => {
      stage6MidwaySheetFlags.sheetA = false;
    };
    sheetA.src = STAGE6_MIDWAY_SHEET_A_URL;
  };

  const loadCardThrower = () => {
    if (stage6MidwaySheetFlags.cardThrower) return;
    stage6MidwaySheetFlags.cardThrower = true;
    const cardThrowImg = new Image();
    cardThrowImg.onload = () => {
      try {
        const bands: Array<[number, number]> = [
          [0.098, 0.292],
          [0.304, 0.496],
          [0.508, 0.700],
          [0.712, 0.905],
        ];
        for (let i = 0; i < bands.length; i++) {
          const [ry0, ry1] = bands[i];
          stage6MidwaySprites.cardThrower[i] = extractCarnivalPropCell(
            cardThrowImg, 0.18, ry0, 0.82, ry1, 160, 36, 16
          );
        }
      } catch {
        // Ignore extraction errors
      }
    };
    cardThrowImg.onerror = () => {
      stage6MidwaySheetFlags.cardThrower = false;
    };
    cardThrowImg.src = STAGE6_CARD_THROWER_URL;
  };

  if (!stage6MidwaySheetFlags.secondaryScheduled) {
    stage6MidwaySheetFlags.secondaryScheduled = true;
    if (typeof window !== 'undefined') {
      window.setTimeout(loadSheetC, 360);
      window.setTimeout(loadSheetB, 740);
      window.setTimeout(loadSheetA, 1120);
      window.setTimeout(loadCardThrower, 1500);
    } else {
      loadSheetC();
      loadSheetB();
      loadSheetA();
      loadCardThrower();
    }
  }
}

export const STAGE1_GYM_CAMERA_THRESHOLD = 1190;
export const STAGE1_RING_LEFT = 1287;
export const STAGE1_RING_RIGHT = 1493;
export const STAGE1_RING_CENTER = 1390;

export const STAGE2_GYM_CAMERA_THRESHOLD = 1160;
export const STAGE2_RING_LEFT = 1272;
export const STAGE2_RING_RIGHT = 1508;
export const STAGE2_RING_CENTER = 1390;

export const STAGE3_GYM_CAMERA_THRESHOLD = 1160;
export const STAGE3_RING_LEFT = 1262;
export const STAGE3_RING_RIGHT = 1498;
export const STAGE3_RING_CENTER = 1380;

export const STAGE4_GYM_CAMERA_THRESHOLD = 1080;
export const STAGE4_RING_LEFT = 1236;
export const STAGE4_RING_RIGHT = 1504;
export const STAGE4_RING_CENTER = 1370;

export const STAGE5_GYM_CAMERA_THRESHOLD = 1120;
export const STAGE5_RING_LEFT = 1252;
export const STAGE5_RING_RIGHT = 1488;
export const STAGE5_RING_CENTER = 1370;

export const STAGE6_TENT_CAMERA_THRESHOLD = 940;
export const STAGE6_RING_LEFT = 1090;
export const STAGE6_RING_RIGHT = 1360;
export const STAGE6_RING_CENTER = 1225;
export const STAGE7_BACKYARD_CAMERA_THRESHOLD = 940;
export const STAGE7_BACKYARD_RING_LEFT = 1090;
export const STAGE7_BACKYARD_RING_RIGHT = 1306;
export const STAGE7_BACKYARD_RING_CENTER = 1198;
// Expansive championship Coliseum ring for The Greatest (336px wide — room to float, dance, and circle the ring!)
export const STAGE8_COLISEUM_CAMERA_THRESHOLD = 1140;
export const STAGE7_RING_LEFT = 1222;
export const STAGE7_RING_RIGHT = 1558;
export const STAGE7_RING_CENTER = 1390;

export const STAGE8_STATION_CAMERA_THRESHOLD = 460;
export const STAGE8_STAIRS_CAMERA_THRESHOLD = 800;
export const STAGE8_SKYSCRAPER_CAMERA_THRESHOLD = 1220;
export const STAGE8_ROOFTOP_CAMERA_THRESHOLD = 1640;
// Smaller puncher's ring for The Champ (224px tight phone-booth width — limited room to dance around!)
export const STAGE8_PENTHOUSE_RING_LEFT = 1808;
export const STAGE8_PENTHOUSE_RING_RIGHT = 2032;
export const STAGE8_PENTHOUSE_RING_CENTER = 1920;

export type PenthouseCheerMood =
  | 'cheering'
  | 'hype'
  | 'shocked'
  | 'crying'
  | 'celebrating';

// =========================================================================
// Stage 9 The Champ's Penthouse Arena custom sprite assets (5 sprite sheets)
// =========================================================================
const STAGE9_CHAMP_GF_CHEER_URL =
  '/assets/aistudio/Screenshot_20261214_200232_Google_c037bd61.jpg';
const STAGE9_CHAMP_GF_CRY_URL =
  '/assets/aistudio/Screenshot_20261214_200422_Google_f094ab4c.jpg';
const STAGE9_CHAMP_BG_4F_URL =
  '/assets/aistudio/Screenshot_20261214_195400_Google_f69a41bb.jpg';
const STAGE9_CHAMP_BAG_4F_URL =
  '/assets/aistudio/Screenshot_20261214_195946_Google_99d42271.jpg';
const STAGE9_CHAMP_RING_URL =
  '/assets/aistudio/Screenshot_20261214_194852_Google_c9a4b8b8.jpg';

interface ChampGirlfriendFrames {
  cry: Array<HTMLCanvasElement | null>;
  celebrate: Array<HTMLCanvasElement | null>;
}

const champGirlfriendFrames: ChampGirlfriendFrames = {
  cry: [null, null, null, null, null, null, null, null],
  celebrate: [null, null, null, null, null, null, null, null],
};
let stage9ChampWallSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let stage9ChampFloorSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let stage9ChampBagSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let stage9ChampRingBackSprite: HTMLCanvasElement | null = null;
let stage9ChampRingFrontSprite: HTMLCanvasElement | null = null;
let stage9ChampPenthouseLoaded = false;

// Tracks when The Champ loses so his girlfriend stops celebrating, cries, and walks off-screen crying
let champGfCryingStartTime: number | null = null;

// Flickering luxury chandelier lighting cycle: shifts smoothly from bright golden glow to dark moody skyline
// with realistic chandelier electrical flicker pulses during transitions.
function getChampPenthouseLightState(time: number): {
  frameIdx: number;
  brightness: number; // 0 = dark moody, 1 = full bright chandelier
  flickerDip: number; // 0..1 brief electrical dip intensity
} {
  // Smooth 11-second bright-to-dark-to-bright luxury chandelier cycle
  const slowWave = 0.5 + 0.5 * Math.cos(time * 0.57);
  // Crisp electrical flicker bursts near mid-transitions & occasional subtle sparkle dip
  const transZone = Math.max(0, 1 - Math.abs(slowWave - 0.5) * 3.4);
  const fastBuzz = Math.sin(time * 34) * Math.sin(time * 19.3 + 0.7);
  const microSpark = Math.sin(time * 27.5 + 1.4) > 0.91 ? 0.35 : 0;
  const flickerDip = Math.min(
    0.82,
    Math.max(0, transZone * Math.max(0, fastBuzz) * 0.72 + microSpark * 0.45)
  );
  const brightness = Math.max(0.14, Math.min(1, slowWave - flickerDip * 0.55));
  // Always lock to frame 0 so the Manhattan skyline, columns, and floor stay 100% rock-solid;
  // lighting changes and flickers are driven purely by smooth brightness/glow overlays.
  return { frameIdx: 0, brightness, flickerDip };
}

function extractStage9ChampBlackFrames(
  src: HTMLImageElement,
  cells: Array<{
    sx: number;
    sy: number;
    sw: number;
    sh: number;
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  }>,
  outW: number,
  outH: number,
  edgeTol = 12,
  interiorHoleMinArea = 0
): Array<HTMLCanvasElement | null> {
  if (typeof document === 'undefined' || !isDrawableImage(src)) {
    return cells.map(() => null);
  }
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;
  return cells.map(({ sx, sy, sw, sh, minX, maxX, minY, maxY }) => {
    const c = document.createElement('canvas');
    c.width = outW;
    c.height = outH;
    const ctx = c.getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, outW, outH);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const clampedX0 = Math.max(minX, sx);
    const clampedY0 = Math.max(minY, sy);
    const clampedX1 = Math.min(maxX, sx + sw);
    const clampedY1 = Math.min(maxY, sy + sh);
    const availW = clampedX1 - clampedX0;
    const availH = clampedY1 - clampedY0;
    if (availW <= 0 || availH <= 0) return null;

    const dstX = Math.round(((clampedX0 - sx) / sw) * outW);
    const dstY = Math.round(((clampedY0 - sy) / sh) * outH);
    const dstW = Math.round((availW / sw) * outW);
    const dstH = Math.round((availH / sh) * outH);

    try {
      ctx.drawImage(
        src,
        Math.round((clampedX0 / 1080) * nw),
        Math.round((clampedY0 / 2340) * nh),
        Math.round((availW / 1080) * nw),
        Math.round((availH / 2340) * nh),
        dstX,
        dstY,
        dstW,
        dstH
      );
    } catch {
      return null;
    }
    clearBlackSpriteBackdrop(c, edgeTol, interiorHoleMinArea);
    return c;
  });
}

function extractStage9ChampPenthouseBackdrop(src: HTMLImageElement): void {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // Lock exclusively to Panel 0 (top-left, cleanest symmetrical columns & skyline, inset away from center dividers)
  // so the Manhattan skyline, window mullions, chandelier, and stone floor stay 100% rock-solid with zero frame jitter.
  // Inside this 535x715 panel, the dark window-sill seam sits cleanly at relY = 476..478.
  const q = { x: 0, y: 248, w: 535, h: 715 };

  let wallCanvas: HTMLCanvasElement | null = null;
  const wc = document.createElement('canvas');
  wc.width = 480;
  wc.height = 216;
  const wctx = wc.getContext('2d');
  if (wctx) {
    wctx.imageSmoothingEnabled = true;
    wctx.imageSmoothingQuality = 'high';
    try {
      wctx.drawImage(
        src,
        Math.round((q.x / 1080) * nw),
        Math.round((q.y / 2340) * nh),
        Math.round((q.w / 1080) * nw),
        Math.round((478 / 2340) * nh),
        0,
        0,
        wc.width,
        wc.height
      );
      wallCanvas = wc;
    } catch {
      wallCanvas = null;
    }
  }

  let floorCanvas: HTMLCanvasElement | null = null;
  const fc = document.createElement('canvas');
  fc.width = 480;
  fc.height = 120;
  const fctx = fc.getContext('2d');
  if (fctx) {
    fctx.imageSmoothingEnabled = true;
    fctx.imageSmoothingQuality = 'high';
    try {
      fctx.drawImage(
        src,
        Math.round((q.x / 1080) * nw),
        Math.round(((q.y + 476) / 2340) * nh),
        Math.round((q.w / 1080) * nw),
        Math.round(((q.h - 476) / 2340) * nh),
        0,
        0,
        fc.width,
        fc.height
      );
      floorCanvas = fc;
    } catch {
      floorCanvas = null;
    }
  }

  stage9ChampWallSprites = [wallCanvas, wallCanvas, wallCanvas, wallCanvas];
  stage9ChampFloorSprites = [floorCanvas, floorCanvas, floorCanvas, floorCanvas];
}

function extractStage9ChampRing(src: HTMLImageElement): void {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // Measured THE CHAMP ring bounds on pure black: x=33..1044 (w=1012), y=589..1391 (h=803)
  const ox = 33;
  const oy = 589;
  const ow = 1012;
  const oh = 803;
  const outW = 360;
  const outH = 286;
  const pad = 2;

  const raw = document.createElement('canvas');
  raw.width = outW + pad * 2;
  raw.height = outH + pad * 2;
  const rctx = raw.getContext('2d');
  if (!rctx) return;
  rctx.fillStyle = '#000000';
  rctx.fillRect(0, 0, raw.width, raw.height);
  rctx.imageSmoothingEnabled = true;
  rctx.imageSmoothingQuality = 'high';
  try {
    rctx.drawImage(
      src,
      Math.round((ox / 1080) * nw),
      Math.round((oy / 2340) * nh),
      Math.round((ow / 1080) * nw),
      Math.round((oh / 2340) * nh),
      pad,
      pad,
      outW,
      outH
    );
  } catch {
    return;
  }

  // Seed back-rope & side-rope pure-black gaps so the penthouse skyline shows cleanly through the ropes
  const extraSeeds: Array<[number, number]> = [];
  for (const ry of [54, 78, 108, 130]) {
    for (const rx of [180, 506, 830]) {
      extraSeeds.push([
        pad + Math.round((rx / ow) * outW),
        pad + Math.round((ry / oh) * outH),
      ]);
    }
  }
  for (const ry of [175, 240, 310]) {
    extraSeeds.push([
      pad + Math.round((65 / ow) * outW),
      pad + Math.round((ry / oh) * outH),
    ]);
    extraSeeds.push([
      pad + Math.round((945 / ow) * outW),
      pad + Math.round((ry / oh) * outH),
    ]);
  }
  clearBlackSpriteBackdrop(raw, 14, 18, extraSeeds);

  const rw = raw.width;
  const rh = raw.height;
  const backCanvas = document.createElement('canvas');
  backCanvas.width = rw;
  backCanvas.height = rh;
  const bctx = backCanvas.getContext('2d');
  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = rw;
  frontCanvas.height = rh;
  const frctx = frontCanvas.getContext('2d');
  if (!bctx || !frctx) {
    stage9ChampRingBackSprite = raw;
    stage9ChampRingFrontSprite = null;
    return;
  }

  bctx.drawImage(raw, 0, 0);
  frctx.drawImage(raw, 0, 0);

  // Exact pixel-measured front 4 gold ropes, 2 vertical spacers, front gold posts, and crown-tasseled apron + stairs
  const ropeBands: Array<[number, number]> = [
    [pad + Math.round((502 / oh) * outH), pad + Math.round((519 / oh) * outH)],
    [pad + Math.round((530 / oh) * outH), pad + Math.round((547 / oh) * outH)],
    [pad + Math.round((556 / oh) * outH), pad + Math.round((573 / oh) * outH)],
    [pad + Math.round((584 / oh) * outH), pad + Math.round((602 / oh) * outH)],
  ];
  const ropeLeftX = pad + Math.round((74 / ow) * outW);
  const ropeRightX = pad + Math.round((938 / ow) * outW);
  const spacerBands: Array<[number, number]> = [
    [pad + Math.round((344 / ow) * outW), pad + Math.round((372 / ow) * outW)],
    [pad + Math.round((642 / ow) * outW), pad + Math.round((670 / ow) * outW)],
  ];
  const spacerTopY = ropeBands[0][0];
  const spacerBotY = ropeBands[3][1];
  const skirtTopY = pad + Math.round((612 / oh) * outH);
  const cornerPostTopY = pad + Math.round((450 / oh) * outH);
  const leftPostInnerX = pad + Math.round((108 / ow) * outW);
  const rightPostInnerX = pad + Math.round((904 / ow) * outW);

  try {
    const bImg = bctx.getImageData(0, 0, rw, rh);
    const frImg = frctx.getImageData(0, 0, rw, rh);
    const bd = bImg.data;
    const fd = frImg.data;

    // Heal front 4 gold ropes & 2 vertical spacers on back sprite so fighters stand on clean charcoal canvas
    for (const [ryTop, ryBot] of ropeBands) {
      const sampleTop = Math.max(pad, ryTop - 2);
      const sampleBot = Math.min(rh - pad - 1, ryBot + 2);
      const span = Math.max(1, ryBot - ryTop);
      for (let x = ropeLeftX; x <= ropeRightX; x++) {
        const pTop = (sampleTop * rw + x) * 4;
        const pBot = (sampleBot * rw + x) * 4;
        for (let y = ryTop; y <= ryBot; y++) {
          const t = (y - ryTop) / span;
          const dst = (y * rw + x) * 4;
          bd[dst] = Math.round(bd[pTop] * (1 - t) + bd[pBot] * t);
          bd[dst + 1] = Math.round(bd[pTop + 1] * (1 - t) + bd[pBot + 1] * t);
          bd[dst + 2] = Math.round(bd[pTop + 2] * (1 - t) + bd[pBot + 2] * t);
          bd[dst + 3] = 255;
        }
      }
    }
    for (const [sxLeft, sxRight] of spacerBands) {
      const sampleLeft = Math.max(pad, sxLeft - 2);
      const sampleRight = Math.min(rw - pad - 1, sxRight + 2);
      const span = Math.max(1, sxRight - sxLeft);
      for (let y = spacerTopY; y <= spacerBotY; y++) {
        const pLeft = (y * rw + sampleLeft) * 4;
        const pRight = (y * rw + sampleRight) * 4;
        for (let x = sxLeft; x <= sxRight; x++) {
          const t = (x - sxLeft) / span;
          const dst = (y * rw + x) * 4;
          bd[dst] = Math.round(bd[pLeft] * (1 - t) + bd[pRight] * t);
          bd[dst + 1] = Math.round(bd[pLeft + 1] * (1 - t) + bd[pRight + 1] * t);
          bd[dst + 2] = Math.round(bd[pLeft + 2] * (1 - t) + bd[pRight + 2] * t);
          bd[dst + 3] = 255;
        }
      }
    }
    bctx.putImageData(bImg, 0, 0);

    // Front sprite keeps ONLY front 4 gold ropes, 2 vertical spacers, front corner posts, and crown apron + stairs
    for (let y = 0; y < rh; y++) {
      const inSkirt = y >= skirtTopY;
      const inRopeBand = ropeBands.some(([ryTop, ryBot]) => y >= ryTop && y <= ryBot);
      const inSpacerY = y >= spacerTopY && y <= spacerBotY;
      const inCornerY = y >= cornerPostTopY;
      for (let x = 0; x < rw; x++) {
        const inFrontRope = inRopeBand && x >= ropeLeftX - 4 && x <= ropeRightX + 4;
        const inFrontSpacer =
          inSpacerY && spacerBands.some(([sxL, sxR]) => x >= sxL && x <= sxR);
        const inFrontCorner =
          inCornerY && (x <= leftPostInnerX || x >= rightPostInnerX);
        if (!(inSkirt || inFrontRope || inFrontSpacer || inFrontCorner)) {
          fd[(y * rw + x) * 4 + 3] = 0;
        }
      }
    }
    frctx.putImageData(frImg, 0, 0);

    stage9ChampRingBackSprite = backCanvas;
    stage9ChampRingFrontSprite = frontCanvas;
  } catch {
    stage9ChampRingBackSprite = raw;
    stage9ChampRingFrontSprite = null;
  }
}

function ensureStage9ChampPenthouseSpritesLoaded(): void {
  if (typeof Image === 'undefined') return;
  stage9ChampPenthouseLoaded = true;

  // Priority 0: Penthouse backdrop + Champ Boxing Ring (must arrive first!)
  loadRetriableSheet('s9_bg', STAGE9_CHAMP_BG_4F_URL, (bgImg) => {
    extractStage9ChampPenthouseBackdrop(bgImg);
  });

  loadRetriableSheet('s9_ring', STAGE9_CHAMP_RING_URL, (ringImg) => {
    extractStage9ChampRing(ringImg);
  });

  // Priority 1 (staggered): Gold heavy bag + animated girlfriend cheer/cry
  loadRetriableSheet(
    's9_bag',
    STAGE9_CHAMP_BAG_4F_URL,
    (bagImg) => {
      const cells = [
        { sx: 270 - 128, sy: 264, sw: 256, sh: 640, minX: 4, maxX: 535, minY: 252, maxY: 962 },
        { sx: 810 - 128, sy: 264, sw: 256, sh: 640, minX: 544, maxX: 1076, minY: 252, maxY: 962 },
        { sx: 268 - 128, sy: 986, sw: 256, sh: 640, minX: 4, maxX: 535, minY: 972, maxY: 1684 },
        { sx: 811 - 128, sy: 986, sw: 256, sh: 640, minX: 544, maxX: 1076, minY: 972, maxY: 1684 },
      ];
      stage9ChampBagSprites = extractStage9ChampBlackFrames(
        bagImg,
        cells,
        104,
        260,
        14,
        6
      );
    },
    120
  );

  loadRetriableSheet(
    's9_gf_cheer',
    STAGE9_CHAMP_GF_CHEER_URL,
    (celImg) => {
      const cells = [
        { sx: 242 - 128, sy: 252, sw: 256, sh: 348, minX: 4, maxX: 536, minY: 252, maxY: 604 },
        { sx: 811 - 128, sy: 256, sw: 256, sh: 348, minX: 544, maxX: 1076, minY: 252, maxY: 604 },
        { sx: 265 - 128, sy: 614, sw: 256, sh: 348, minX: 4, maxX: 536, minY: 612, maxY: 964 },
        { sx: 808 - 128, sy: 614, sw: 256, sh: 348, minX: 544, maxX: 1076, minY: 612, maxY: 964 },
        { sx: 267 - 128, sy: 974, sw: 256, sh: 348, minX: 4, maxX: 536, minY: 972, maxY: 1324 },
        { sx: 812 - 128, sy: 975, sw: 256, sh: 348, minX: 544, maxX: 1076, minY: 972, maxY: 1324 },
        { sx: 272 - 128, sy: 1336, sw: 256, sh: 348, minX: 4, maxX: 536, minY: 1332, maxY: 1684 },
        { sx: 817 - 128, sy: 1336, sw: 256, sh: 348, minX: 544, maxX: 1076, minY: 1332, maxY: 1684 },
      ];
      champGirlfriendFrames.celebrate = extractStage9ChampBlackFrames(
        celImg,
        cells,
        104,
        142,
        12,
        0
      );
    },
    180
  );

  loadRetriableSheet(
    's9_gf_cry',
    STAGE9_CHAMP_GF_CRY_URL,
    (cryImg) => {
      const cells = [
        { sx: 271 - 128, sy: 255, sw: 256, sh: 348, minX: 4, maxX: 536, minY: 252, maxY: 604 },
        { sx: 807 - 128, sy: 252, sw: 256, sh: 348, minX: 544, maxX: 1076, minY: 252, maxY: 604 },
        { sx: 271 - 128, sy: 612, sw: 256, sh: 348, minX: 4, maxX: 536, minY: 612, maxY: 964 },
        { sx: 806 - 128, sy: 614, sw: 256, sh: 348, minX: 544, maxX: 1076, minY: 612, maxY: 964 },
        { sx: 266 - 128, sy: 975, sw: 256, sh: 348, minX: 4, maxX: 536, minY: 972, maxY: 1324 },
        { sx: 807 - 128, sy: 975, sw: 256, sh: 348, minX: 544, maxX: 1076, minY: 972, maxY: 1324 },
        { sx: 264 - 128, sy: 1335, sw: 256, sh: 348, minX: 4, maxX: 536, minY: 1332, maxY: 1684 },
        { sx: 808 - 128, sy: 1336, sw: 256, sh: 348, minX: 544, maxX: 1076, minY: 1332, maxY: 1684 },
      ];
      champGirlfriendFrames.cry = extractStage9ChampBlackFrames(
        cryImg,
        cells,
        104,
        142,
        12,
        0
      );
    },
    240
  );
}

function ensureChampGirlfriendSpritesLoaded(): void {
  ensureStage9ChampPenthouseSpritesLoaded();
}

// =========================================================================
// Stage 9 Final Boss: THE CHAMP Penthouse Rooftop Arena (Multi-Layer Animated)
// =========================================================================
const STAGE9_ROOFTOP_SKY_URL = '/assets/rooftop/sky_8f.jpg';
const STAGE9_ROOFTOP_CITY_URL = '/assets/rooftop/city_8f.png';
const STAGE9_ROOFTOP_HELI_URL = '/assets/rooftop/heli_8f.png';
const STAGE9_ROOFTOP_TOWER_URL = '/assets/rooftop/tower_left.png?v=2';
const STAGE9_ROOFTOP_CROWD_URL = '/assets/rooftop/crowd_4f.png?v=2';
const STAGE9_ROOFTOP_RING_BACK_URL = '/assets/rooftop/ring_back.png?v=3';
const STAGE9_ROOFTOP_RING_FRONT_URL = '/assets/rooftop/ring_front.png?v=3';
const STAGE9_ROOFTOP_CAMERAMEN_URL = '/assets/rooftop/cameramen_8f.png';
const STAGE9_ROOFTOP_WOMAN_CELEBRATE_URL =
  '/assets/rooftop/woman_celebrate_4f.png?v=1';
const STAGE9_ROOFTOP_WOMAN_CRY_URL =
  '/assets/rooftop/woman_cry_4f.png?v=1';

interface Stage9RooftopAssets {
  sky: HTMLImageElement | null;
  city: HTMLImageElement | null;
  heli: HTMLImageElement | null;
  tower: HTMLImageElement | null;
  crowd: HTMLImageElement | null;
  ringBack: HTMLCanvasElement | HTMLImageElement | null;
  ringFront: HTMLCanvasElement | HTMLImageElement | null;
  cameramen: HTMLImageElement | null;
  womanCelebrate: HTMLCanvasElement | HTMLImageElement | null;
  womanCry: HTMLCanvasElement | HTMLImageElement | null;
}

const stage9RooftopAssets: Stage9RooftopAssets = {
  sky: null,
  city: null,
  heli: null,
  tower: null,
  crowd: null,
  ringBack: null,
  ringFront: null,
  cameramen: null,
  womanCelebrate: null,
  womanCry: null,
};

function bakeRooftopImageToCanvas(
  img: HTMLImageElement
): HTMLCanvasElement | HTMLImageElement {
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  if (nw <= 0 || nh <= 0) {
    throw new Error('Rooftop sprite decoded with zero dimensions');
  }
  if (typeof document === 'undefined') return img;
  const c = document.createElement('canvas');
  c.width = nw;
  c.height = nh;
  const ctx = c.getContext('2d');
  if (!ctx) return img;
  ctx.drawImage(img, 0, 0, nw, nh);
  return c;
}

function getRooftopSpriteSize(
  sprite: HTMLCanvasElement | HTMLImageElement | null
): { w: number; h: number } {
  if (!sprite) return { w: 0, h: 0 };
  if (typeof HTMLCanvasElement !== 'undefined' && sprite instanceof HTMLCanvasElement) {
    return { w: sprite.width, h: sprite.height };
  }
  const img = sprite as HTMLImageElement;
  if (!img.complete) return { w: 0, h: 0 };
  return { w: img.naturalWidth, h: img.naturalHeight };
}

const STAGE9_SUBWAY_TRACKS_URL = '/assets/subway/subway_tracks.png?v=1';
const STAGE9_SUBWAY_WHEELS_URL = '/assets/subway/subway_car_wheels.png?v=1';
const STAGE9_SUBWAY_PASSENGERS_A_URL = '/assets/subway/subway_passengers_a_8f.png?v=1';
const STAGE9_SUBWAY_PASSENGERS_B_URL = '/assets/subway/subway_passengers_b_8f.png?v=1';
const STAGE9_SUBWAY_POLE_URL = '/assets/subway/subway_pole.png?v=1';
const STAGE9_SUBWAY_FLOOR_URL = '/assets/subway/subway_floor.png?v=1';
const STAGE9_SUBWAY_GROUND_URL = '/assets/subway/subway_ground_8f.png?v=1';
const STAGE9_SUBWAY_STATION_HALLWAY_URL = '/assets/subway/subway_station_hallway.png?v=1';
const STAGE9_SUBWAY_STATION_FLOOR_URL = '/assets/subway/subway_station_floor.png?v=1';
const STAGE9_SUBWAY_STAIRS_UNDER_WALL_URL = '/assets/subway/subway_stairs_under_wall.png?v=1';
const STAGE9_SUBWAY_STAIRS_STEPS_URL = '/assets/subway/subway_stairs_steps_4f.png?v=1';
const STAGE9_SUBWAY_STAIRS_WALL_URL = '/assets/subway/subway_stairs_wall_4f.png?v=1';
const STAGE9_TOWER_LOBBY_FLOOR_URL = '/assets/subway/tower_lobby_floor.png?v=1';
const STAGE9_SUBWAY_GROUND_FRAMES = 8;
const STAGE9_SUBWAY_STAIRS_FRAMES = 4;

interface Stage9SubwayAssets {
  tracks: HTMLCanvasElement | HTMLImageElement | null;
  wheels: HTMLCanvasElement | HTMLImageElement | null;
  passengersA: HTMLCanvasElement | HTMLImageElement | null;
  passengersB: HTMLCanvasElement | HTMLImageElement | null;
  pole: HTMLCanvasElement | HTMLImageElement | null;
  floor: HTMLCanvasElement | HTMLImageElement | null;
  ground: HTMLCanvasElement | HTMLImageElement | null;
  stationFloor: HTMLCanvasElement | HTMLImageElement | null;
  stairsUnderWall: HTMLCanvasElement | HTMLImageElement | null;
  stairsSteps: HTMLCanvasElement | HTMLImageElement | null;
  stairsWall: HTMLCanvasElement | HTMLImageElement | null;
  towerLobbyFloor: HTMLCanvasElement | HTMLImageElement | null;
}

const stage9SubwayAssets: Stage9SubwayAssets = {
  tracks: null,
  wheels: null,
  passengersA: null,
  passengersB: null,
  pole: null,
  floor: null,
  ground: null,
  stationFloor: null,
  stairsUnderWall: null,
  stairsSteps: null,
  stairsWall: null,
  towerLobbyFloor: null,
};

function ensureStage9SubwaySpritesLoaded(): void {
  if (typeof Image === 'undefined') return;
  if (!stage9SubwayAssets.tracks) {
    loadRetriableSheet(
      's9_subway_tracks',
      STAGE9_SUBWAY_TRACKS_URL,
      (img) => {
        stage9SubwayAssets.tracks = bakeRooftopImageToCanvas(img);
      },
      0
    );
  }
  if (!stage9SubwayAssets.wheels) {
    loadRetriableSheet(
      's9_subway_wheels',
      STAGE9_SUBWAY_WHEELS_URL,
      (img) => {
        stage9SubwayAssets.wheels = bakeRooftopImageToCanvas(img);
      },
      0
    );
  }
  if (!stage9SubwayAssets.passengersA) {
    loadRetriableSheet(
      's9_subway_passengers_a',
      STAGE9_SUBWAY_PASSENGERS_A_URL,
      (img) => {
        stage9SubwayAssets.passengersA = bakeRooftopImageToCanvas(img);
      },
      0
    );
  }
  if (!stage9SubwayAssets.passengersB) {
    loadRetriableSheet(
      's9_subway_passengers_b',
      STAGE9_SUBWAY_PASSENGERS_B_URL,
      (img) => {
        stage9SubwayAssets.passengersB = bakeRooftopImageToCanvas(img);
      },
      0
    );
  }
  if (!stage9SubwayAssets.pole) {
    loadRetriableSheet(
      's9_subway_pole',
      STAGE9_SUBWAY_POLE_URL,
      (img) => {
        stage9SubwayAssets.pole = bakeRooftopImageToCanvas(img);
      },
      0
    );
  }
  if (!stage9SubwayAssets.floor) {
    loadRetriableSheet(
      's9_subway_floor',
      STAGE9_SUBWAY_FLOOR_URL,
      (img) => {
        stage9SubwayAssets.floor = bakeRooftopImageToCanvas(img);
      },
      0
    );
  }
  if (!stage9SubwayAssets.ground) {
    loadRetriableSheet(
      's9_subway_ground',
      STAGE9_SUBWAY_GROUND_URL,
      (img) => {
        stage9SubwayAssets.ground = bakeRooftopImageToCanvas(img);
      },
      0
    );
  }
  if (!stage9SubwayAssets.stationFloor) {
    loadRetriableSheet(
      's9_subway_station_floor',
      STAGE9_SUBWAY_STATION_FLOOR_URL,
      (img) => {
        stage9SubwayAssets.stationFloor = bakeRooftopImageToCanvas(img);
      },
      0
    );
  }
  // Late-stage stairs & tower lobby PNGs (~3.7MB) aren't needed until Waves 4-5;
  // load them smoothly after the initial Subway Car & Hallway assets finish so Stage 9 enters fast!
  if (!stage9SubwayAssets.stairsUnderWall) {
    loadRetriableSheet(
      's9_subway_stairs_under_wall',
      STAGE9_SUBWAY_STAIRS_UNDER_WALL_URL,
      (img) => {
        stage9SubwayAssets.stairsUnderWall = bakeRooftopImageToCanvas(img);
      },
      750
    );
  }
  if (!stage9SubwayAssets.stairsSteps) {
    loadRetriableSheet(
      's9_subway_stairs_steps',
      STAGE9_SUBWAY_STAIRS_STEPS_URL,
      (img) => {
        stage9SubwayAssets.stairsSteps = bakeRooftopImageToCanvas(img);
      },
      900
    );
  }
  if (!stage9SubwayAssets.stairsWall) {
    loadRetriableSheet(
      's9_subway_stairs_wall',
      STAGE9_SUBWAY_STAIRS_WALL_URL,
      (img) => {
        stage9SubwayAssets.stairsWall = bakeRooftopImageToCanvas(img);
      },
      1050
    );
  }
  if (!stage9SubwayAssets.towerLobbyFloor) {
    loadRetriableSheet(
      's9_tower_lobby_floor',
      STAGE9_TOWER_LOBBY_FLOOR_URL,
      (img) => {
        stage9SubwayAssets.towerLobbyFloor = bakeRooftopImageToCanvas(img);
      },
      1200
    );
  }
}

const STAGE9_STAIR_FLICKER_SEQ: readonly (0 | 1 | 2 | 3)[] = [
  0, 0, 0, 0, 0, 0, 0,
  3, 1, 2, 1, 3,
  0, 0, 0, 0, 0,
  1, 2, 2, 3, 2, 1, 3,
  0, 0, 0, 0,
];

function getStage9StairFlickerFrame(time: number): 0 | 1 | 2 | 3 {
  const idx = Math.floor(Math.max(0, time) * 8.5) % STAGE9_STAIR_FLICKER_SEQ.length;
  return STAGE9_STAIR_FLICKER_SEQ[idx];
}

function drawStage9SubwayStairsScene(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): boolean {
  ensureStage9SubwaySpritesLoaded();
  const wallImg = stage9SubwayAssets.stairsWall;
  const stepsImg = stage9SubwayAssets.stairsSteps;
  const underImg = stage9SubwayAssets.stairsUnderWall;
  if (!wallImg || !stepsImg || !underImg) return false;

  const { viewW, viewH, laneTop, laneHeight } = metrics;
  const wallSize = getRooftopSpriteSize(wallImg);
  const stepsSize = getRooftopSpriteSize(stepsImg);
  const underSize = getRooftopSpriteSize(underImg);
  if (
    wallSize.w <= 0 ||
    wallSize.h <= 0 ||
    stepsSize.w <= 0 ||
    stepsSize.h <= 0 ||
    underSize.w <= 0 ||
    underSize.h <= 0
  ) {
    return false;
  }

  const wallFrameH = Math.floor(wallSize.h / STAGE9_SUBWAY_STAIRS_FRAMES);
  const stepsFrameH = Math.floor(stepsSize.h / STAGE9_SUBWAY_STAIRS_FRAMES);
  const flickerFrame = getStage9StairFlickerFrame(time);
  const wallSrcY = flickerFrame * wallFrameH;
  const stepsSrcY = flickerFrame * stepsFrameH;

  const groundScroll = Math.floor(cameraX);
  const stairsLaneMinY = Math.max(48, Math.round(laneHeight * 0.42));
  const bottomLandingTopY = laneTop + stairsLaneMinY - 6;

  // Steps sprite (1050x347 per frame): 0.605 * 160 = 96.8px rise (matches 8 * 12 = 96px climb)
  // Step 1 starts at x = 0.2048 of width; 8 steps span 0.2048..0.743 (260.5px = 8 * 32.5px)
  const stepsDrawH = 160;
  const stepsDrawW = Math.round(stepsDrawH * (stepsSize.w / stepsFrameH));
  const stepsWorldX = STAGE8_STAIR_START_X - Math.round(stepsDrawW * 0.2048);
  const stepsScreenX = stepsWorldX - groundScroll;
  const stepsTopY = bottomLandingTopY - 97;

  // Back stairwell wall (1050x347 per frame): stepped bottom rises 0.5648 * H across x = 0.3905..0.8238
  // Lock wallDrawH = 172 (0.5648 * 172 = 97.1px) and wallDrawW = 600 (0.4333 * 600 = 260px) to match 1:1
  const wallDrawH = 172;
  const wallDrawW = 600;
  const wallWorldX = STAGE8_STAIR_START_X - Math.round(wallDrawW * 0.3905);
  const wallScreenX = wallWorldX - groundScroll;
  const wallTopY = bottomLandingTopY + 12 - wallDrawH;

  // Under-stair triangular tiled wall (847x641): sloped green beam rises 0.786 * H
  // Lock 0.786 * 116 = 91.2px to match the Steps' diagonal green steel girder (91px rise over 265px)
  const underDrawW = 268;
  const underDrawH = 116;
  const underWorldX = stepsWorldX + Math.round(stepsDrawW * 0.273);
  const underScreenX = underWorldX - groundScroll;
  const underTopY = stepsTopY + 63;
  const underBotY = underTopY + underDrawH;

  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Deep subway slate base
  ctx.fillStyle = flickerFrame === 2 ? '#0a0f17' : '#12161e';
  ctx.fillRect(0, 0, viewW, viewH);

  // =========================================================================
  // LAYER A (Back): 4-Frame Flickering Stairwell Wall (fluorescent lamp + handrail)
  // =========================================================================
  if (wallTopY > 0) {
    // Tall portrait screens: extend gritty ceiling beams smoothly from top of viewport down to wallTopY
    const ceilStripH = Math.max(24, Math.round(wallFrameH * 0.14));
    ctx.drawImage(
      wallImg,
      0,
      wallSrcY,
      wallSize.w,
      ceilStripH,
      0,
      0,
      viewW,
      wallTopY + 4
    );
  }

  // Left flat wall extension (when camera is left of wallWorldX)
  if (wallScreenX > 0) {
    const leftSrcW = Math.round(wallSize.w * 0.18);
    const leftTileW = Math.max(64, Math.round(wallDrawW * 0.18));
    for (let tx = wallScreenX - leftTileW; tx > -leftTileW; tx -= leftTileW) {
      ctx.drawImage(
        wallImg,
        0,
        wallSrcY,
        leftSrcW,
        wallFrameH,
        tx,
        wallTopY,
        leftTileW + 1,
        wallDrawH
      );
    }
  }

  // Main 4-frame Stairwell Back Wall
  ctx.drawImage(
    wallImg,
    0,
    wallSrcY,
    wallSize.w,
    wallFrameH,
    wallScreenX,
    wallTopY,
    wallDrawW,
    wallDrawH
  );

  // Right flat upper wall extension (above top landing out to right edge)
  const wallRightX = wallScreenX + wallDrawW;
  if (wallRightX < viewW) {
    const rightSrcX = Math.round(wallSize.w * 0.84);
    const rightSrcW = wallSize.w - rightSrcX;
    const rightTileW = Math.max(64, Math.round(wallDrawW * 0.16));
    for (let tx = wallRightX - 1; tx < viewW + rightTileW; tx += rightTileW) {
      ctx.drawImage(
        wallImg,
        rightSrcX,
        wallSrcY,
        rightSrcW,
        wallFrameH,
        tx,
        wallTopY,
        rightTileW + 1,
        wallDrawH
      );
    }
  }

  // =========================================================================
  // LAYER B (Lower): Under-Stair Tiled Wall + Concrete Station Sub-Floor
  // =========================================================================
  // Lower subway concrete ground strip below baseboard down to bottom of viewport
  const floorBaseY = Math.min(viewH, Math.max(stepsTopY + stepsDrawH - 4, underBotY - 2));
  ctx.fillStyle = flickerFrame === 2 ? '#141923' : '#24272d';
  ctx.fillRect(0, Math.min(stepsTopY + stepsDrawH - 12, underBotY - 2), viewW, viewH);
  ctx.fillStyle = flickerFrame === 2 ? '#0b0e14' : '#181a1f';
  ctx.fillRect(0, floorBaseY, viewW, Math.max(0, viewH - floorBaseY));

  // Subtle floor tile seams along the bottom strip so under-stair wall rests solidly on concrete
  const subTileStep = 38;
  const subTileOff = -(((groundScroll % subTileStep) + subTileStep) % subTileStep);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  for (let tx = subTileOff; tx < viewW; tx += subTileStep) {
    ctx.fillRect(tx, floorBaseY, 1, Math.max(0, viewH - floorBaseY));
  }

  // Main triangular under-stair tiled wall tucked right beneath the diagonal green girder
  ctx.drawImage(
    underImg,
    0,
    0,
    underSize.w,
    underSize.h,
    underScreenX,
    underTopY,
    underDrawW,
    underDrawH
  );

  // Seamless flat tiled wall extension underneath the top concrete landing out to right edge
  const underRightX = underScreenX + underDrawW;
  if (underRightX < viewW) {
    const extSrcX = Math.round(underSize.w * 0.74);
    const extSrcY = Math.round(underSize.h * 0.14);
    const extSrcW = underSize.w - extSrcX;
    const extSrcH = underSize.h - extSrcY;
    const extTileW = Math.max(54, Math.round(underDrawW * 0.26));
    const extTopY = underTopY + Math.round(underDrawH * 0.06);
    const extH = underBotY - extTopY;
    for (let tx = underRightX - 2; tx < viewW + extTileW; tx += extTileW) {
      ctx.drawImage(
        underImg,
        extSrcX,
        extSrcY,
        extSrcW,
        extSrcH,
        tx,
        extTopY,
        extTileW + 2,
        extH
      );
    }
  }

  // Sync the under-stair wall brightness to the 4-frame flickering fluorescent light
  const underDimAlpha =
    flickerFrame === 2 ? 0.46 : flickerFrame === 1 ? 0.22 : flickerFrame === 3 ? 0.1 : 0;
  if (underDimAlpha > 0) {
    ctx.fillStyle = `rgba(4, 10, 22, ${underDimAlpha.toFixed(2)})`;
    ctx.fillRect(0, underTopY, viewW, Math.max(0, viewH - underTopY));
  }

  // =========================================================================
  // LAYER C (Top): 4-Frame Flickering Steps (seals both Back Wall & Under-Stair seams)
  // =========================================================================
  // Left flat bottom-landing extension (when camera is left of stepsWorldX)
  if (stepsScreenX > 0) {
    const botSrcW = Math.round(stepsSize.w * 0.16);
    const botTileW = Math.max(52, Math.round(stepsDrawW * 0.16));
    for (let tx = stepsScreenX - botTileW; tx > -botTileW; tx -= botTileW) {
      ctx.drawImage(
        stepsImg,
        0,
        stepsSrcY,
        botSrcW,
        stepsFrameH,
        tx,
        stepsTopY,
        botTileW + 1,
        stepsDrawH
      );
    }
  }

  // Main 4-frame 8-step Staircase
  ctx.drawImage(
    stepsImg,
    0,
    stepsSrcY,
    stepsSize.w,
    stepsFrameH,
    stepsScreenX,
    stepsTopY,
    stepsDrawW,
    stepsDrawH
  );

  // Right flat top-landing extension (walking off the top landing toward Skyscraper Hall)
  const stepsRightX = stepsScreenX + stepsDrawW;
  if (stepsRightX < viewW) {
    const topSrcX = Math.round(stepsSize.w * 0.85);
    const topSrcW = stepsSize.w - topSrcX;
    const topTileW = Math.max(54, Math.round(stepsDrawW * 0.15));
    for (let tx = stepsRightX - 1; tx < viewW + topTileW; tx += topTileW) {
      ctx.drawImage(
        stepsImg,
        topSrcX,
        stepsSrcY,
        topSrcW,
        stepsFrameH,
        tx,
        stepsTopY,
        topTileW + 1,
        stepsDrawH
      );
    }
  }

  ctx.restore();
  ctx.imageSmoothingEnabled = false;
  return true;
}

function ensureStage9ChampRooftopSpritesLoaded(): void {
  if (typeof Image === 'undefined') return;

  // Priority 0: Boxing ring (back + front), celebrating/crying woman sheets, & core rooftop layers.
  // Never gate behind a one-shot boolean — loadRetriableSheet tracks 'loading' | 'loaded' per key
  // and clears failed keys so transient mobile/preview errors always recover automatically!
  if (!stage9RooftopAssets.ringBack) {
    loadRetriableSheet(
      's9_roof_ring_back',
      STAGE9_ROOFTOP_RING_BACK_URL,
      (img) => {
        stage9RooftopAssets.ringBack = bakeRooftopImageToCanvas(img);
      },
      0
    );
  }
  if (!stage9RooftopAssets.ringFront) {
    loadRetriableSheet(
      's9_roof_ring_front',
      STAGE9_ROOFTOP_RING_FRONT_URL,
      (img) => {
        stage9RooftopAssets.ringFront = bakeRooftopImageToCanvas(img);
      },
      0
    );
  }
  if (!stage9RooftopAssets.womanCelebrate) {
    loadRetriableSheet(
      's9_roof_woman_cel',
      STAGE9_ROOFTOP_WOMAN_CELEBRATE_URL,
      (img) => {
        stage9RooftopAssets.womanCelebrate = bakeRooftopImageToCanvas(img);
      },
      0
    );
  }
  if (!stage9RooftopAssets.womanCry) {
    loadRetriableSheet(
      's9_roof_woman_cry',
      STAGE9_ROOFTOP_WOMAN_CRY_URL,
      (img) => {
        stage9RooftopAssets.womanCry = bakeRooftopImageToCanvas(img);
      },
      0
    );
  }
  if (!stage9RooftopAssets.sky) {
    loadRetriableSheet(
      's9_roof_sky',
      STAGE9_ROOFTOP_SKY_URL,
      (img) => {
        stage9RooftopAssets.sky = img;
      },
      0
    );
  }
  if (!stage9RooftopAssets.crowd) {
    loadRetriableSheet(
      's9_roof_crowd',
      STAGE9_ROOFTOP_CROWD_URL,
      (img) => {
        stage9RooftopAssets.crowd = img;
      },
      0
    );
  }
  if (!stage9RooftopAssets.city) {
    loadRetriableSheet(
      's9_roof_city',
      STAGE9_ROOFTOP_CITY_URL,
      (img) => {
        stage9RooftopAssets.city = img;
      },
      20
    );
  }
  if (!stage9RooftopAssets.tower) {
    loadRetriableSheet(
      's9_roof_tower',
      STAGE9_ROOFTOP_TOWER_URL,
      (img) => {
        stage9RooftopAssets.tower = img;
      },
      40
    );
  }
  if (!stage9RooftopAssets.heli) {
    loadRetriableSheet(
      's9_roof_heli',
      STAGE9_ROOFTOP_HELI_URL,
      (img) => {
        stage9RooftopAssets.heli = img;
      },
      80
    );
  }
  if (!stage9RooftopAssets.cameramen) {
    loadRetriableSheet(
      's9_roof_cam',
      STAGE9_ROOFTOP_CAMERAMEN_URL,
      (img) => {
        stage9RooftopAssets.cameramen = img;
      },
      100
    );
  }
}

// Compute compact rooftop ring screen rect planted firmly ON the marble patio inside the U-shaped VIP crowd & bar
function getStage9RooftopRingRect(
  ringLeftSX: number,
  ringRightSX: number,
  metrics: ViewportMetrics
): {
  x: number;
  y: number;
  w: number;
  h: number;
  matTop: number;
  matBottom: number;
} {
  const { viewW, viewH } = metrics;
  const aspect = viewW / Math.max(1, viewH);
  // Generous fighting room (~78% width on mobile, ~68% on desktop) with VIP crowd & golden bar still framing it
  const wFrac = aspect < 1.35 ? 0.78 : 0.68;
  let dstW = Math.round(viewW * wFrac);
  let dstH = Math.round(dstW * (396 / 640));
  // Cap height at 59% of viewH so the higher-leveled back VIP crowd & illuminated rooftop bar remain cleanly visible above the ropes
  const maxRingH = Math.round(viewH * 0.59);
  if (dstH > maxRingH) {
    dstH = maxRingH;
    dstW = Math.min(
      Math.round(viewW * 0.80),
      Math.round(dstH * (640 / 396) * (aspect >= 1.35 ? 1.08 : 1.0))
    );
  }
  const centerX = (ringLeftSX + ringRightSX) * 0.5;
  const x = Math.round(centerX - dstW * 0.5);
  // Flush the bottom of THE CHAMP apron right to the bottom edge of the screen while keeping THE CHAMP text 100% visible!
  const y = Math.round(viewH - dstH + Math.round(dstH * 0.045));
  const matTop = Math.round(y + dstH * 0.24);
  const matBottom = Math.round(y + dstH * 0.67);
  return { x, y, w: dstW, h: dstH, matTop, matBottom };
}

// Trapezoid-aware playable charcoal mat bounds matching the rooftop ring sprite on every viewport size
export function getStage9RooftopRingBounds(
  y: number,
  metrics: ViewportMetrics
): { minX: number; maxX: number; minY: number; maxY: number } {
  const ringHalf = (STAGE8_PENTHOUSE_RING_RIGHT - STAGE8_PENTHOUSE_RING_LEFT) * 0.5;
  const rect = getStage9RooftopRingRect(
    metrics.viewW * 0.5 - ringHalf,
    metrics.viewW * 0.5 + ringHalf,
    metrics
  );
  const minY = Math.max(8, rect.matTop - metrics.laneTop);
  const maxY = Math.min(
    metrics.laneHeight - 4,
    Math.max(minY + 34, rect.matBottom - metrics.laneTop)
  );
  const t = Math.max(0, Math.min(1, (y - minY) / Math.max(1, maxY - minY)));
  // Inner playable canvas widens gently from back ropes (0.34*w half-width) to front ropes (0.39*w half-width)
  const halfPlayW = rect.w * (0.335 + 0.055 * t);
  const minX = Math.round(STAGE8_PENTHOUSE_RING_CENTER - halfPlayW);
  const maxX = Math.round(STAGE8_PENTHOUSE_RING_CENTER + halfPlayW);
  return { minX, maxX, minY, maxY };
}

function drawChampRooftopWoman(
  ctx: CanvasRenderingContext2D,
  rect: { x: number; y: number; w: number; h: number },
  viewW: number,
  viewH: number,
  time: number,
  mood: PenthouseCheerMood
): void {
  const isChampLost = mood === 'crying';
  const isChampWon = mood === 'celebrating';
  const celSheet = stage9RooftopAssets.womanCelebrate;
  const crySheet = stage9RooftopAssets.womanCry;
  const celSize = getRooftopSpriteSize(celSheet);
  const crySize = getRooftopSpriteSize(crySheet);
  const activeSheet =
    isChampLost && crySheet && crySize.w > 0
      ? crySheet
      : celSheet && celSize.w > 0
      ? celSheet
      : crySheet && crySize.w > 0
      ? crySheet
      : null;
  const activeSize = getRooftopSpriteSize(activeSheet);

  if (!activeSheet || activeSize.w <= 0 || activeSize.h <= 0) return;

  const frameCount = 4;
  const cellW = Math.floor(activeSize.w / frameCount);
  const cellH = activeSize.h;
  const fps = isChampLost ? 3.5 : isChampWon ? 7.2 : 5.4;
  const frameIdx = Math.floor(time * fps) % frameCount;

  const aspect = viewW / Math.max(1, viewH);
  const isPortrait = aspect < 1.35;
  // Stand squarely on the concrete floor right in front of the boxing ring's front-right corner
  const womanH = Math.max(
    46,
    Math.min(68, Math.round(rect.h * (isPortrait ? 0.41 : 0.46)))
  );
  const womanW = Math.round(womanH * (cellW / Math.max(1, cellH)));
  const desiredCornerX = Math.round(rect.x + rect.w * (isPortrait ? 0.89 : 0.93));
  const maxSafeX = Math.min(
    viewW - Math.round(womanW * 0.52) - 4,
    Math.round(viewW * (isPortrait ? 0.78 : 0.755))
  );
  const womanX = Math.min(maxSafeX, desiredCornerX);
  const womanFootY = viewH - 1;

  const bounce = isChampLost
    ? Math.sin(time * 8.5) * 0.5
    : Math.abs(Math.sin(time * (isChampWon ? 8.6 : 6.2))) *
      (isChampWon ? 3.0 : 1.9);

  // Soft grounded contact shadow on the concrete patio tiles in front of the ring corner
  ctx.fillStyle = 'rgba(10, 8, 14, 0.48)';
  ctx.beginPath();
  ctx.ellipse(
    womanX,
    womanFootY + 1,
    Math.max(8, Math.round(womanW * 0.36)),
    3.0,
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();

  ctx.drawImage(
    activeSheet,
    frameIdx * cellW,
    0,
    cellW,
    cellH,
    Math.round(womanX - womanW * 0.5),
    Math.round(womanFootY - womanH - bounce),
    womanW,
    womanH
  );

  // Golden celebration sparkles when cheering / when The Champ wins
  if (!isChampLost && (isChampWon || Math.sin(time * 6.5) > 0.2)) {
    const spTop = Math.round(womanFootY - womanH - bounce);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(Math.round(womanX - womanW * 0.42), spTop + 3, 2, 2);
    ctx.fillRect(Math.round(womanX + womanW * 0.38), spTop + 5, 2, 2);
    if (isChampWon) {
      ctx.fillStyle = '#facc15';
      ctx.fillRect(Math.round(womanX - womanW * 0.22), spTop - 3, 2, 2);
      ctx.fillRect(Math.round(womanX + womanW * 0.20), spTop - 4, 2, 2);
    }
  }
}

function drawChampRooftopBackdrop(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics,
  mood: PenthouseCheerMood = 'cheering',
  showChampWoman = true
): void {
  ensureStage9ChampRooftopSpritesLoaded();
  const { viewW, viewH, laneTop } = metrics;
  const groundScroll = Math.floor(cameraX);
  const ringLeftSX = STAGE8_PENTHOUSE_RING_LEFT - groundScroll;
  const ringRightSX = STAGE8_PENTHOUSE_RING_RIGHT - groundScroll;
  const rect = getStage9RooftopRingRect(ringLeftSX, ringRightSX, metrics);
  const ringCenterX = rect.x + rect.w * 0.5;
  const ringCenterY = rect.y + rect.h * 0.46;

  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // -------------------------------------------------------------------------
  // 1) ANIMATED SUNSET SKY CLOUDS (8 frames: 2 cols x 4 rows, 480x300 each)
  //    Compact upper sky band extending cleanly behind skyline & rooftop bar
  // -------------------------------------------------------------------------
  const skyH = Math.round(viewH * 0.54);
  const skyImg = stage9RooftopAssets.sky;
  if (skyImg && skyImg.complete && skyImg.naturalWidth > 0) {
    const fw = Math.floor(skyImg.naturalWidth / 2);
    const fh = Math.floor(skyImg.naturalHeight / 4);
    const cyclePos = (time * 1.15) % 8;
    const f0 = Math.floor(cyclePos) % 8;
    const f1 = (f0 + 1) % 8;
    const blend = cyclePos - Math.floor(cyclePos);
    const drawSkyFrame = (idx: number, alpha: number) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.drawImage(
        skyImg,
        col * fw,
        row * fh,
        fw,
        fh,
        0,
        0,
        viewW,
        skyH
      );
      ctx.restore();
    };
    drawSkyFrame(f0, 1);
    if (blend > 0.02) {
      drawSkyFrame(f1, blend);
    }
  } else {
    const fallbackSky = ctx.createLinearGradient(0, 0, 0, skyH);
    fallbackSky.addColorStop(0, '#2c1e4a');
    fallbackSky.addColorStop(0.55, '#8c3b55');
    fallbackSky.addColorStop(1, '#f59e0b');
    ctx.fillStyle = fallbackSky;
    ctx.fillRect(0, 0, viewW, skyH);
  }

  // -------------------------------------------------------------------------
  // 2) ROCK-STEADY NYC MANHATTAN SKYLINE (locked to Frame 0 so buildings never
  //    jitter or wobble) + dimming/brightening/flickering window lights,
  //    spire beacons & moving avenue traffic!
  // -------------------------------------------------------------------------
  const cityImg = stage9RooftopAssets.city;
  const cityX = Math.round(viewW * 0.25);
  const cityW = Math.round(viewW * 0.77);
  const cityY = Math.round(viewH * 0.01);
  const cityH = Math.round(viewH * 0.52);
  if (cityImg && cityImg.complete && cityImg.naturalWidth > 0) {
    const cfw = Math.floor(cityImg.naturalWidth / 2);
    const cfh = Math.floor(cityImg.naturalHeight / 4);
    // Always draw Frame 0 pixel-locked so the skyscrapers remain 100% steady
    ctx.drawImage(
      cityImg,
      0,
      0,
      cfw,
      cfh,
      cityX,
      cityY,
      cityW,
      cityH
    );

    // 2a) Dimming, brightening & gently flickering skyscraper window lights
    const windowFacades: Array<{
      u0: number;
      u1: number;
      v0: number;
      v1: number;
      cols: number;
      rows: number;
      seed: number;
    }> = [
      // Far-left apartment/office towers
      { u0: 0.012, u1: 0.095, v0: 0.50, v1: 0.80, cols: 5, rows: 9, seed: 11 },
      { u0: 0.112, u1: 0.205, v0: 0.44, v1: 0.78, cols: 6, rows: 10, seed: 23 },
      // Tall angled golden-glass skyscraper (left-center)
      { u0: 0.292, u1: 0.378, v0: 0.27, v1: 0.74, cols: 5, rows: 14, seed: 37 },
      // Mid-foreground art-deco building
      { u0: 0.468, u1: 0.548, v0: 0.63, v1: 0.90, cols: 4, rows: 8, seed: 53 },
      // Prominent right-of-center dark-gold skyscraper
      { u0: 0.568, u1: 0.682, v0: 0.46, v1: 0.89, cols: 7, rows: 14, seed: 71 },
      // Right-side towers flanking the avenue
      { u0: 0.728, u1: 0.825, v0: 0.47, v1: 0.75, cols: 5, rows: 9, seed: 89 },
      { u0: 0.905, u1: 0.985, v0: 0.48, v1: 0.76, cols: 4, rows: 8, seed: 103 },
    ];

    const winW = Math.max(1.2, cityW * 0.0055);
    const winH = Math.max(1.0, cityH * 0.009);
    ctx.save();
    for (let fIdx = 0; fIdx < windowFacades.length; fIdx++) {
      const f = windowFacades[fIdx];
      for (let r = 0; r < f.rows; r++) {
        for (let c = 0; c < f.cols; c++) {
          const hash = ((r * 31 + c * 17 + f.seed * 13) * 2654435761) >>> 0;
          const bucket = hash % 10;
          // Only animate ~40% of windows so the skyline feels organic, not chaotic
          if (bucket > 3) continue;
          const u = f.u0 + ((c + 0.5) / f.cols) * (f.u1 - f.u0);
          const v = f.v0 + ((r + 0.5) / f.rows) * (f.v1 - f.v0);
          const wx = cityX + u * cityW;
          const wy = cityY + v * cityH;
          const phase = (hash % 628) * 0.01;
          const speed = 0.65 + ((hash >>> 8) % 14) * 0.14;

          if (bucket === 0) {
            // Subtle crisp flicker
            const flick =
              0.5 +
              0.32 * Math.sin(time * (speed * 2.8) + phase) +
              0.18 * Math.sin(time * (speed * 7.1) + phase * 1.9);
            const alpha = Math.max(0, (flick - 0.35) * 0.72);
            if (alpha > 0.04) {
              ctx.fillStyle = `rgba(255, 236, 168, ${alpha.toFixed(3)})`;
              ctx.fillRect(wx, wy, winW, winH);
            }
          } else if (bucket === 1 || bucket === 2) {
            // Smooth warm brightening glow
            const glow = 0.5 + 0.5 * Math.sin(time * speed + phase);
            const alpha = glow * glow * 0.52;
            if (alpha > 0.04) {
              ctx.fillStyle =
                bucket === 1
                  ? `rgba(255, 224, 132, ${alpha.toFixed(3)})`
                  : `rgba(255, 245, 210, ${(alpha * 0.85).toFixed(3)})`;
              ctx.fillRect(wx, wy, winW, winH);
            }
          } else {
            // Smooth darkening dim pulse (lights turning off & back on)
            const dim = 0.5 + 0.5 * Math.sin(time * (speed * 0.75) + phase);
            const alpha = dim * dim * 0.58;
            if (alpha > 0.05) {
              ctx.fillStyle = `rgba(18, 16, 28, ${alpha.toFixed(3)})`;
              ctx.fillRect(wx, wy, winW + 0.4, winH + 0.3);
            }
          }
        }
      }
    }

    // Empire State Building golden crown breathing glow
    const crownPulse = 0.5 + 0.5 * Math.sin(time * 1.45);
    const crownX = cityX + cityW * 0.635;
    const crownY = cityY + cityH * 0.255;
    const crownRad = Math.max(8, cityW * 0.045);
    const crownGrad = ctx.createRadialGradient(crownX, crownY, 1, crownX, crownY, crownRad);
    crownGrad.addColorStop(0, `rgba(255, 232, 150, ${(0.18 + crownPulse * 0.2).toFixed(3)})`);
    crownGrad.addColorStop(1, 'rgba(255, 200, 90, 0)');
    ctx.fillStyle = crownGrad;
    ctx.beginPath();
    ctx.arc(crownX, crownY, crownRad, 0, Math.PI * 2);
    ctx.fill();

    // Subtle cool-blue neon rooftop billboard hum/flicker
    const neonFlick = 0.65 + 0.25 * Math.sin(time * 5.2) + 0.1 * Math.sin(time * 19.3);
    ctx.fillStyle = `rgba(120, 215, 255, ${(0.12 + neonFlick * 0.18).toFixed(3)})`;
    ctx.fillRect(
      cityX + cityW * 0.433,
      cityY + cityH * 0.518,
      cityW * 0.056,
      cityH * 0.028
    );

    // Blinking red aviation beacons on the two tallest Manhattan spires
    const beacons = [
      { u: 0.335, v: 0.028, phase: 0 },
      { u: 0.635, v: 0.038, phase: 1.7 },
    ];
    for (const b of beacons) {
      const blink = Math.pow(0.5 + 0.5 * Math.sin(time * 2.4 + b.phase), 3);
      if (blink > 0.12) {
        const bx = cityX + cityW * b.u;
        const by = cityY + cityH * b.v;
        ctx.fillStyle = `rgba(255, 70, 60, ${(blink * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(bx, by, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(255, 110, 90, ${(blink * 0.28).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(bx, by, 4.0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 2b) Moving Manhattan avenue traffic along the glowing diagonal street (bottom-right)
    const aveTopX = cityX + cityW * 0.935;
    const aveTopY = cityY + cityH * 0.635;
    const aveBotX = cityX + cityW * 0.785;
    const aveBotY = cityY + cityH * 0.995;
    const aveDx = aveBotX - aveTopX;
    const aveDy = aveBotY - aveTopY;
    const aveLen = Math.hypot(aveDx, aveDy) || 1;
    // Perpendicular vector for separating inbound headlights vs outbound taillights
    const perpX = -aveDy / aveLen;
    const perpY = aveDx / aveLen;

    const carCount = 8;
    for (let i = 0; i < carCount; i++) {
      // Inbound lane: warm white-gold headlights gliding down-left toward the foreground
      const tIn = ((time * (0.19 + (i % 3) * 0.025) + i / carCount) % 1 + 1) % 1;
      const laneOffIn = (1.6 + tIn * 2.8);
      const hx = aveTopX + aveDx * tIn - perpX * laneOffIn;
      const hy = aveTopY + aveDy * tIn - perpY * laneOffIn;
      const hSize = 0.9 + tIn * 1.35;
      ctx.fillStyle = `rgba(255, 244, 196, ${(0.55 + tIn * 0.4).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(hx, hy, hSize, 0, Math.PI * 2);
      ctx.fill();
      // Subtle headlight streak
      ctx.strokeStyle = `rgba(255, 226, 145, ${(0.25 + tIn * 0.28).toFixed(3)})`;
      ctx.lineWidth = Math.max(0.8, hSize * 0.7);
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(hx - (aveDx / aveLen) * (3 + tIn * 5), hy - (aveDy / aveLen) * (3 + tIn * 5));
      ctx.stroke();

      // Outbound lane: bright crimson-red taillights gliding up-right into the city
      const tOut = 1 - (((time * (0.16 + ((i + 1) % 3) * 0.02) + (i + 0.45) / carCount) % 1 + 1) % 1);
      const laneOffOut = (1.6 + tOut * 2.8);
      const tx = aveTopX + aveDx * tOut + perpX * laneOffOut;
      const ty = aveTopY + aveDy * tOut + perpY * laneOffOut;
      const tSize = 0.85 + tOut * 1.25;
      ctx.fillStyle = `rgba(255, 68, 58, ${(0.52 + tOut * 0.42).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(tx, ty, tSize, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(255, 58, 48, ${(0.22 + tOut * 0.26).toFixed(3)})`;
      ctx.lineWidth = Math.max(0.75, tSize * 0.65);
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx + (aveDx / aveLen) * (2.5 + tOut * 4.5), ty + (aveDy / aveLen) * (2.5 + tOut * 4.5));
      ctx.stroke();
    }
    ctx.restore();

    // Subtle warm Manhattan nightlife shimmer across lower skyline
    const pulse = 0.5 + 0.5 * Math.sin(time * 2.1);
    const cityGlow = ctx.createLinearGradient(0, cityY + cityH * 0.45, 0, cityY + cityH);
    cityGlow.addColorStop(0, 'rgba(255, 195, 95, 0)');
    cityGlow.addColorStop(1, `rgba(255, 180, 75, ${(0.05 + pulse * 0.04).toFixed(3)})`);
    ctx.fillStyle = cityGlow;
    ctx.fillRect(cityX, cityY + Math.round(cityH * 0.45), cityW, Math.round(cityH * 0.55));
  }

  // -------------------------------------------------------------------------
  // 3) SMALLER PATROLLING NEWS HELICOPTERS (3 layered choppers cruising back &
  //    forth in the upper-right sky pocket between the left tower and skyline)
  // -------------------------------------------------------------------------
  const heliImg = stage9RooftopAssets.heli;
  if (heliImg && heliImg.complete && heliImg.naturalWidth > 0) {
    const hfw = Math.floor(heliImg.naturalWidth / 2);
    const hfh = Math.floor(heliImg.naturalHeight / 4);
    const minSkyX = viewW * 0.35;
    const maxSkyX = viewW * 0.93;
    const skySpan = Math.max(70, maxSkyX - minSkyX);

    const choppers = [
      // Far high chopper in upper-mid sky
      {
        scaleW: viewW * 0.082,
        baseY: viewH * 0.075,
        xMin: minSkyX,
        xMax: minSkyX + skySpan * 0.50,
        speed: 0.24,
        phase: 0.35,
        bobAmp: 1.5,
        rotorRate: 17.5,
        beamAlpha: 0.09,
      },
      // Mid-depth news chopper patrolling over skyline
      {
        scaleW: viewW * 0.112,
        baseY: viewH * 0.145,
        xMin: minSkyX + skySpan * 0.08,
        xMax: minSkyX + skySpan * 0.78,
        speed: 0.31,
        phase: 2.15,
        bobAmp: 2.0,
        rotorRate: 19.2,
        beamAlpha: 0.12,
      },
      // Closer news chopper in upper-right sky filming the rooftop fight
      {
        scaleW: viewW * 0.145,
        baseY: viewH * 0.095,
        xMin: minSkyX + skySpan * 0.32,
        xMax: maxSkyX,
        speed: 0.36,
        phase: 4.55,
        bobAmp: 2.4,
        rotorRate: 21.0,
        beamAlpha: 0.16,
      },
    ];

    for (let i = 0; i < choppers.length; i++) {
      const ch = choppers[i];
      const rawWave = Math.sin(time * ch.speed + ch.phase);
      const vel = Math.cos(time * ch.speed + ch.phase);
      const tPos = 0.5 + 0.5 * rawWave;
      const hx = ch.xMin + (ch.xMax - ch.xMin) * tPos;
      const hy = ch.baseY + Math.sin(time * (1.8 + i * 0.35) + ch.phase * 2) * ch.bobAmp;
      const hw = Math.max(18, Math.round(ch.scaleW));
      const hh = Math.max(12, Math.round(hw * (hfh / hfw)));
      const facingRight = vel >= 0;
      const tilt = Math.max(-0.07, Math.min(0.07, vel * 0.06));

      // Subtle volumetric golden searchlight beam sweeping down toward the ring
      const noseX = hx + (facingRight ? hw * 0.26 : -hw * 0.26);
      const noseY = hy + hh * 0.18;
      const sweepTargetX =
        ringCenterX + Math.sin(time * (0.9 + i * 0.4) + ch.phase) * (rect.w * 0.28);
      const sweepTargetY = ringCenterY;
      const beamSpread = Math.max(12, hw * 0.34);

      ctx.save();
      const beamGrad = ctx.createLinearGradient(noseX, noseY, sweepTargetX, sweepTargetY);
      beamGrad.addColorStop(0, `rgba(255, 244, 195, ${ch.beamAlpha.toFixed(3)})`);
      beamGrad.addColorStop(0.55, `rgba(255, 224, 130, ${(ch.beamAlpha * 0.4).toFixed(3)})`);
      beamGrad.addColorStop(1, 'rgba(255, 210, 100, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(noseX - 1.5, noseY);
      ctx.lineTo(noseX + 1.5, noseY);
      ctx.lineTo(sweepTargetX + beamSpread, sweepTargetY);
      ctx.lineTo(sweepTargetX - beamSpread, sweepTargetY);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      const hFrame = Math.floor(time * ch.rotorRate + i * 3) % 8;
      const hCol = hFrame % 2;
      const hRow = Math.floor(hFrame / 2);

      ctx.save();
      ctx.translate(Math.round(hx), Math.round(hy));
      ctx.rotate(tilt);
      if (!facingRight) {
        ctx.scale(-1, 1);
      }
      ctx.drawImage(
        heliImg,
        hCol * hfw,
        hRow * hfh,
        hfw,
        hfh,
        -Math.round(hw * 0.5),
        -Math.round(hh * 0.5),
        hw,
        hh
      );
      ctx.restore();
    }
  }

  // -------------------------------------------------------------------------
  // 4) LEFT ART-DECO BLACK-MARBLE & GOLD PENTHOUSE TOWER (lifted so the top
  //    clips cleanly off-screen while the glowing rooftop lobby doorway and
  //    brass lanterns sit level with the crowd's terrace walkway!)
  // -------------------------------------------------------------------------
  const towerImg = stage9RooftopAssets.tower;
  if (towerImg && towerImg.complete && towerImg.naturalWidth > 0) {
    const aspect = viewW / Math.max(1, viewH);
    const twW = Math.round(viewW * (aspect < 1.35 ? 0.37 : 0.315));
    const twH = Math.round(twW * (towerImg.naturalHeight / towerImg.naturalWidth));
    const twX = -Math.round(viewW * 0.012);
    const twY = Math.round(viewH * 0.475 - twH);
    ctx.drawImage(towerImg, twX, twY, twW, twH);
  }

  // -------------------------------------------------------------------------
  // 5) ANIMATED VIP ROOFTOP CROWD, ILLUMINATED GOLDEN BAR & MARBLE PATIO FLOOR
  //    4 pixel-locked frames (zero vertical jump), leveled steadily higher so
  //    the roomier boxing ring has plenty of space below the crowd & bar!
  // -------------------------------------------------------------------------
  const crowdImg = stage9RooftopAssets.crowd;
  const patioTopY = Math.round(viewH * 0.25);
  const patioH = viewH - patioTopY + 2;
  if (crowdImg && crowdImg.complete && crowdImg.naturalWidth > 0) {
    const krw = Math.floor(crowdImg.naturalWidth / 2);
    const krh = Math.floor(crowdImg.naturalHeight / 2);
    const cIdx = Math.floor(time * 3.8) % 4;
    const cCol = cIdx % 2;
    const cRow = Math.floor(cIdx / 2);
    ctx.drawImage(
      crowdImg,
      cCol * krw,
      cRow * krh,
      krw,
      krh,
      0,
      patioTopY,
      viewW,
      patioH
    );
  } else {
    ctx.fillStyle = '#8b8378';
    ctx.fillRect(0, laneTop, viewW, viewH - laneTop);
  }

  void mood;
  void showChampWoman;

  // -------------------------------------------------------------------------
  // 6) THE CHAMP ROOFTOP RING BACK LAYER (grounded firmly on the marble terrace)
  // -------------------------------------------------------------------------
  const ringBack = stage9RooftopAssets.ringBack;
  const ringBackSize = getRooftopSpriteSize(ringBack);
  if (ringBack && ringBackSize.w > 0 && ringBackSize.h > 0) {
    // Grounded contact shadow anchoring the ring apron & stairs onto the marble floor tiles
    ctx.fillStyle = 'rgba(10, 8, 12, 0.42)';
    ctx.beginPath();
    ctx.ellipse(
      Math.round(rect.x + rect.w * 0.5),
      Math.min(viewH - 1, rect.y + rect.h - 2),
      Math.round(rect.w * 0.49),
      6,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();

    ctx.drawImage(ringBack, rect.x, rect.y, rect.w, rect.h);

    // Subtle moving helicopter searchlight sheen across THE CHAMP's charcoal canvas
    const sheenX = ringCenterX + Math.sin(time * 0.85) * (rect.w * 0.22);
    const sheenGrad = ctx.createRadialGradient(
      sheenX,
      ringCenterY,
      Math.round(rect.w * 0.05),
      sheenX,
      ringCenterY,
      Math.round(rect.w * 0.34)
    );
    sheenGrad.addColorStop(0, 'rgba(255, 240, 185, 0.13)');
    sheenGrad.addColorStop(1, 'rgba(255, 240, 185, 0)');
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
  } else {
    ctx.fillStyle = '#292924';
    ctx.fillRect(rect.x + 12, rect.matTop, rect.w - 24, rect.matBottom - rect.matTop);
  }

  ctx.restore();
  ctx.imageSmoothingEnabled = false;
}

function drawChampRooftopForeground(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics,
  mood: PenthouseCheerMood = 'cheering',
  showChampWoman = true
): void {
  ensureStage9ChampRooftopSpritesLoaded();
  const { viewW, viewH } = metrics;
  const groundScroll = Math.floor(cameraX);
  const ringLeftSX = STAGE8_PENTHOUSE_RING_LEFT - groundScroll;
  const ringRightSX = STAGE8_PENTHOUSE_RING_RIGHT - groundScroll;
  const rect = getStage9RooftopRingRect(ringLeftSX, ringRightSX, metrics);

  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // 1) THE CHAMP Rooftop Ring Front Layer (4 gold ropes with transparent gaps,
  //    front gold corner posts, draped THE CHAMP skirt & twin wooden front steps)
  const ringFront = stage9RooftopAssets.ringFront;
  const ringFrontSize = getRooftopSpriteSize(ringFront);
  if (ringFront && ringFrontSize.w > 0 && ringFrontSize.h > 0) {
    ctx.drawImage(ringFront, rect.x, rect.y, rect.w, rect.h);
  } else {
    for (const off of [22, 16, 10, 4]) {
      ctx.fillStyle = '#eab308';
      ctx.fillRect(rect.x + 8, rect.matBottom - off, rect.w - 16, 1.6);
    }
  }

  // 2) TWIN ANIMATED CAMERAMEN POSTED AT OPPOSITE CORNERS OUTSIDE THE RING
  //    Drawn before Champ's girlfriend so she stands cleanly in the open marble space to the right!
  const camImg = stage9RooftopAssets.cameramen;
  if (camImg && camImg.complete && camImg.naturalWidth > 0) {
    const cfw = Math.floor(camImg.naturalWidth / 4);
    const cfh = Math.floor(camImg.naturalHeight / 2);
    const camH = Math.max(32, Math.min(52, Math.round(rect.h * 0.36)));
    const camW = Math.round(camH * (cfw / cfh));
    const footY = viewH - 1;
    const paceAmp = Math.max(3, Math.min(10, Math.round(viewW * 0.018)));

    const drawRooftopCameraman = (
      row: 0 | 1,
      baseCenterX: number,
      phase: number,
      speed: number
    ) => {
      const paceX = Math.sin(time * speed + phase) * paceAmp;
      const stepBob = Math.abs(Math.sin(time * speed * 2.2 + phase)) * 1.1;
      const cx = Math.max(
        Math.round(camW * 0.48),
        Math.min(viewW - Math.round(camW * 0.48), Math.round(baseCenterX + paceX))
      );
      const cy = Math.round(footY - stepBob);
      const frame = Math.floor(time * 4.4 + phase * 2) % 4;

      // Grounded shadow on the marble patio tiles
      ctx.fillStyle = 'rgba(12, 10, 14, 0.44)';
      ctx.beginPath();
      ctx.ellipse(cx, footY + 1, Math.round(camW * 0.34), 2.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.drawImage(
        camImg,
        frame * cfw,
        row * cfh,
        cfw,
        cfh,
        Math.round(cx - camW * 0.5),
        Math.round(cy - camH),
        camW,
        camH
      );

      // Subtle blinking red REC tally LED on the broadcast camera
      if (Math.floor(time * 2.6 + phase) % 2 === 0) {
        const ledX = cx + (row === 0 ? Math.round(camW * 0.20) : -Math.round(camW * 0.20));
        const ledY = Math.round(cy - camH * 0.80);
        ctx.fillStyle = 'rgba(239, 68, 68, 0.92)';
        ctx.fillRect(ledX, ledY, 2, 2);
      }
    };

    // Left corner cameraman (Row 0, facing right) on the marble patio outside bottom-left corner
    const leftBaseX = Math.max(
      Math.round(camW * 0.52),
      Math.round(rect.x - Math.max(10, camW * 0.44))
    );
    drawRooftopCameraman(0, leftBaseX, 0.2, 1.15);

    // Right corner cameraman (Row 1, facing left) stationed outside the right edge of the ring so
    // the front-right corner stays completely clear for The Champ's girlfriend
    const rightBaseX = Math.min(
      viewW - Math.round(camW * 0.52),
      Math.round(rect.x + rect.w + Math.max(10, camW * 0.44))
    );
    drawRooftopCameraman(1, rightBaseX, 2.35, 1.05);
  }

  // 3) THE CHAMP'S CELEBRATING / CRYING GIRLFRIEND IN FRONT OF THE BOXING RING ON THE RIGHT CORNER
  if (showChampWoman) {
    drawChampRooftopWoman(ctx, rect, viewW, viewH, time, mood);
  }

  ctx.restore();
  ctx.imageSmoothingEnabled = false;
}

// Compact puncher's ring rect for THE CHAMP (224px tight playable mat width -> compact visual footprint)
function getStage9ChampRingRect(
  ringLeftSX: number,
  ringRightSX: number,
  metrics: ViewportMetrics
): {
  x: number;
  y: number;
  w: number;
  h: number;
  matTop: number;
  matBottom: number;
} {
  const { laneTop, laneHeight, viewH } = metrics;
  const matTop = laneTop + 10;
  const matBottom = laneTop + laneHeight - 10;
  const matH = Math.max(46, matBottom - matTop);

  // Inside 1012x803 THE CHAMP ring crop:
  // Playable charcoal canvas spans relY = 154..616 (topRatio = 0.1918, spanRatio = 0.5753)
  // and inner canvas width spans ~81% of sprite width.
  const matTopRatio = 154 / 803;
  const matSpanRatio = 462 / 803;
  let dstH = Math.round(matH / matSpanRatio);
  const dstW = Math.round((ringRightSX - ringLeftSX) / 0.80);
  const centerX = (ringLeftSX + ringRightSX) * 0.5;
  const x = Math.round(centerX - dstW * 0.5);
  let y = Math.round(matTop - dstH * matTopRatio);

  // Keep royal gold-tasseled crown apron & twin wooden stairs cleanly visible above bottom edge
  const maxBottom = viewH + 2;
  if (y + dstH > maxBottom) {
    const excess = y + dstH - maxBottom;
    dstH = Math.max(Math.round(matH / 0.64), dstH - excess);
    y = Math.round(matTop - dstH * matTopRatio);
  }
  return { x, y, w: dstW, h: dstH, matTop, matBottom };
}

// Stage 7 Big G's Backyard Cookout celebrating spectator 4-frame sprite sheets
interface BackyardCrowdSheetDef {
  url: string;
  ry0: number;
  ry1: number;
  cols: Array<[number, number]>;
}

const BACKYARD_CROWD_SHEETS: BackyardCrowdSheetDef[] = [
  {
    // 0: Green-shirt bearded guy cheering with can + BBQ plate
    url: '/assets/aistudio/Screenshot_20261212_134435_Google_8289a4f5.jpg',
    ry0: 0.328,
    ry1: 0.507,
    cols: [
      [0.04, 0.258],
      [0.258, 0.494],
      [0.494, 0.74],
      [0.74, 0.99],
    ],
  },
  {
    // 1: Pink-shirt woman cheering with red cup + BBQ plate
    url: '/assets/aistudio/Screenshot_20261212_134337_Google_11697fb6.jpg',
    ry0: 0.326,
    ry1: 0.507,
    cols: [
      [0.02, 0.258],
      [0.258, 0.513],
      [0.513, 0.754],
      [0.754, 0.98],
    ],
  },
  {
    // 2: Red-shirt guy pumping both fists jumping & cheering
    url: '/assets/aistudio/Screenshot_20261212_134415_Google_fba2223f.jpg',
    ry0: 0.328,
    ry1: 0.507,
    cols: [
      [0.02, 0.262],
      [0.262, 0.498],
      [0.498, 0.742],
      [0.742, 0.98],
    ],
  },
  {
    // 3: Yellow-shirt woman pumping both fists jumping & cheering
    url: '/assets/aistudio/Screenshot_20261212_134426_Google_8cd6b033.jpg',
    ry0: 0.328,
    ry1: 0.507,
    cols: [
      [0.02, 0.262],
      [0.262, 0.496],
      [0.496, 0.742],
      [0.742, 0.98],
    ],
  },
  {
    // 4: Purple-shirt bearded guy cheering with red cup
    url: '/assets/aistudio/Screenshot_20261212_134349_Google_5d754d0d.jpg',
    ry0: 0.326,
    ry1: 0.507,
    cols: [
      [0.02, 0.262],
      [0.262, 0.498],
      [0.498, 0.741],
      [0.741, 0.98],
    ],
  },
  {
    // 5: Orange-shirt backwards-cap guy cheering with drink can
    url: '/assets/aistudio/Screenshot_20261212_134445_Google_576d18c6.jpg',
    ry0: 0.312,
    ry1: 0.515,
    cols: [
      [0.03, 0.26],
      [0.26, 0.488],
      [0.488, 0.73],
      [0.73, 0.99],
    ],
  },
  {
    // 6: White-tank guy cheering with red cup
    url: '/assets/aistudio/Screenshot_20261212_134403_Google_56f63700.jpg',
    ry0: 0.326,
    ry1: 0.507,
    cols: [
      [0.02, 0.262],
      [0.262, 0.498],
      [0.498, 0.741],
      [0.741, 0.98],
    ],
  },
];

const backyardCrowdSprites: Array<Array<HTMLCanvasElement | null>> =
  BACKYARD_CROWD_SHEETS.map(() => [null, null, null, null]);
let backyardCrowdSpritesLoaded = false;

function extractBackyardCrowdStrip(
  src: HTMLImageElement,
  def: BackyardCrowdSheetDef
): Array<HTMLCanvasElement | null> {
  if (typeof document === 'undefined' || !isDrawableImage(src)) {
    return [null, null, null, null];
  }
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;
  const sy = Math.max(0, Math.min(nh - 1, Math.round(def.ry0 * nh)));
  const sh = Math.max(16, Math.min(nh - sy, Math.round((def.ry1 - def.ry0) * nh)));

  interface RawFrame {
    canvas: HTMLCanvasElement;
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  }

  const rawFrames: Array<RawFrame | null> = [];
  const workH = 96;
  const pad = 2;

  for (let i = 0; i < def.cols.length; i++) {
    const [rx0, rx1] = def.cols[i];
    const sx = Math.max(0, Math.min(nw - 1, Math.round(rx0 * nw)));
    const sw = Math.max(16, Math.min(nw - sx, Math.round((rx1 - rx0) * nw)));
    const innerH = workH;
    const innerW = Math.max(32, Math.round((sw / sh) * innerH));
    const w = innerW + pad * 2;
    const h = innerH + pad * 2;

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      rawFrames.push(null);
      continue;
    }
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    let imgData: ImageData;
    try {
      ctx.drawImage(src, sx, sy, sw, sh, pad, pad, innerW, innerH);
      imgData = ctx.getImageData(0, 0, w, h);
    } catch {
      rawFrames.push(null);
      continue;
    }

    const data = imgData.data;
    const total = w * h;
    const visited = new Uint8Array(total);
    const removed = new Uint8Array(total);
    const queue = new Int32Array(total);
    let head = 0;
    let tail = 0;

    // Border flood-fill removes only connected outer white backdrop, preserving interior white tank tops, plates, teeth & eyes
    const isOuterWhite = (idx: number) => {
      const p = idx * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      return r >= 224 && g >= 224 && b >= 224 && maxC - minC <= 28;
    };

    const enqueue = (x: number, y: number) => {
      const idx = y * w + x;
      if (visited[idx]) return;
      if (isOuterWhite(idx)) {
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
      data[idx * 4 + 3] = 0;
      const x = idx % w;
      const y = (idx - x) / w;
      if (x > 0) enqueue(x - 1, y);
      if (x < w - 1) enqueue(x + 1, y);
      if (y > 0) enqueue(x, y - 1);
      if (y < h - 1) enqueue(x, y + 1);
    }

    // One-pass JPEG anti-halo cleanup along removed boundary
    const edgeToClear: number[] = [];
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        if (removed[idx]) continue;
        if (
          removed[idx - 1] ||
          removed[idx + 1] ||
          removed[idx - w] ||
          removed[idx + w]
        ) {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          if (r >= 200 && g >= 200 && b >= 200 && maxC - minC <= 30) {
            edgeToClear.push(idx);
          }
        }
      }
    }
    for (const idx of edgeToClear) {
      data[idx * 4 + 3] = 0;
    }

    ctx.putImageData(imgData, 0, 0);

    let minX = w;
    let maxX = -1;
    let minY = h;
    let maxY = -1;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (data[(y * w + x) * 4 + 3] > 20) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (maxX <= minX || maxY <= minY) {
      rawFrames.push(null);
    } else {
      rawFrames.push({ canvas, minX, maxX, minY, maxY });
    }
  }

  // Share a common vertical baseline across all 4 frames so jumping frames leap naturally without shrinking
  let sheetMinY = workH + pad * 2;
  let sheetMaxY = 0;
  for (const rf of rawFrames) {
    if (!rf) continue;
    if (rf.minY < sheetMinY) sheetMinY = rf.minY;
    if (rf.maxY > sheetMaxY) sheetMaxY = rf.maxY;
  }
  if (sheetMaxY <= sheetMinY) return [null, null, null, null];
  const commonH = sheetMaxY - sheetMinY + 1;

  return rawFrames.map((rf) => {
    if (!rf) return null;
    const tw = rf.maxX - rf.minX + 1;
    const out = document.createElement('canvas');
    out.width = tw;
    out.height = commonH;
    const octx = out.getContext('2d');
    if (!octx) return null;
    octx.imageSmoothingEnabled = false;
    octx.drawImage(rf.canvas, rf.minX, sheetMinY, tw, commonH, 0, 0, tw, commonH);
    return out;
  });
}

function ensureBackyardCrowdSpritesLoaded(): void {
  if (backyardCrowdSpritesLoaded || typeof Image === 'undefined') return;
  backyardCrowdSpritesLoaded = true;

  BACKYARD_CROWD_SHEETS.forEach((def, idx) => {
    const img = new Image();
    img.onload = () => {
      try {
        backyardCrowdSprites[idx] = extractBackyardCrowdStrip(img, def);
      } catch {
        // Ignore extraction errors
      }
    };
    img.onerror = () => {
      backyardCrowdSpritesLoaded = false;
    };
    img.src = def.url;
  });
}

// Stage 6 Gypsy King's Big-Top Carnival Tent cheering bleacher crowd (3 animated frames: FRAME 2, 3, 4)
const STAGE6_CARNIVAL_BLEACHER_URL =
  '/assets/aistudio/Screenshot_20261212_191158_Google_e879bff3.jpg';
let carnivalBleacherSprites: Array<HTMLCanvasElement | null> = [null, null, null];
let carnivalBleacherSpritesLoaded = false;

function extractCarnivalBleacherStrip(
  src: HTMLImageElement
): Array<HTMLCanvasElement | null> {
  if (typeof document === 'undefined' || !isDrawableImage(src)) {
    return [null, null, null];
  }
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;
  const ry0 = 0.215;
  const ry1 = 0.74;
  const cols: Array<[number, number]> = [
    [0.005, 0.325],
    [0.335, 0.655],
    [0.665, 0.985],
  ];
  const sy = Math.max(0, Math.min(nh - 1, Math.round(ry0 * nh)));
  const sh = Math.max(16, Math.min(nh - sy, Math.round((ry1 - ry0) * nh)));

  interface RawFrame {
    canvas: HTMLCanvasElement;
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  }

  const rawFrames: Array<RawFrame | null> = [];
  const workH = 160;
  const pad = 2;

  for (let i = 0; i < cols.length; i++) {
    const [rx0, rx1] = cols[i];
    const sx = Math.max(0, Math.min(nw - 1, Math.round(rx0 * nw)));
    const sw = Math.max(16, Math.min(nw - sx, Math.round((rx1 - rx0) * nw)));
    const innerH = workH;
    const innerW = Math.max(48, Math.round((sw / sh) * innerH));
    const w = innerW + pad * 2;
    const h = innerH + pad * 2;

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      rawFrames.push(null);
      continue;
    }
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    let imgData: ImageData;
    try {
      ctx.drawImage(src, sx, sy, sw, sh, pad, pad, innerW, innerH);
      imgData = ctx.getImageData(0, 0, w, h);
    } catch {
      rawFrames.push(null);
      continue;
    }

    const data = imgData.data;
    const total = w * h;
    const visited = new Uint8Array(total);
    const removed = new Uint8Array(total);
    const queue = new Int32Array(total);
    let head = 0;
    let tail = 0;

    const isOuterWhite = (idx: number) => {
      const p = idx * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      return r >= 224 && g >= 224 && b >= 224 && maxC - minC <= 28;
    };

    const enqueue = (x: number, y: number) => {
      const idx = y * w + x;
      if (visited[idx]) return;
      if (isOuterWhite(idx)) {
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

    // Also seed enclosed pure-white gaps inside the top metal handrail bars & under the front bench
    // without touching interior off-white shirts, caps, or teeth
    const topRailEnd = Math.round(h * 0.36);
    const underBenchStart = Math.round(h * 0.87);
    for (let y = 1; y < h - 1; y++) {
      if (y >= topRailEnd && y < underBenchStart) continue;
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        if (visited[idx]) continue;
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        if (r >= 249 && g >= 249 && b >= 249 && maxC - minC <= 8) {
          visited[idx] = 1;
          queue[tail++] = idx;
        }
      }
    }

    while (head < tail) {
      const idx = queue[head++];
      removed[idx] = 1;
      data[idx * 4 + 3] = 0;
      const x = idx % w;
      const y = (idx - x) / w;
      if (x > 0) enqueue(x - 1, y);
      if (x < w - 1) enqueue(x + 1, y);
      if (y > 0) enqueue(x, y - 1);
      if (y < h - 1) enqueue(x, y + 1);
    }

    // One-pass JPEG anti-halo cleanup along removed boundary
    const edgeToClear: number[] = [];
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        if (removed[idx]) continue;
        if (
          removed[idx - 1] ||
          removed[idx + 1] ||
          removed[idx - w] ||
          removed[idx + w]
        ) {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          if (r >= 200 && g >= 200 && b >= 200 && maxC - minC <= 30) {
            edgeToClear.push(idx);
          }
        }
      }
    }
    for (const idx of edgeToClear) {
      data[idx * 4 + 3] = 0;
    }

    ctx.putImageData(imgData, 0, 0);

    let minX = w;
    let maxX = -1;
    let minY = h;
    let maxY = -1;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (data[(y * w + x) * 4 + 3] > 20) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (maxX <= minX || maxY <= minY) {
      rawFrames.push(null);
    } else {
      rawFrames.push({ canvas, minX, maxX, minY, maxY });
    }
  }

  // Share a common vertical baseline across all 3 bleacher frames so the benches stay locked while spectators jump!
  let sheetMinY = workH + pad * 2;
  let sheetMaxY = 0;
  for (const rf of rawFrames) {
    if (!rf) continue;
    if (rf.minY < sheetMinY) sheetMinY = rf.minY;
    if (rf.maxY > sheetMaxY) sheetMaxY = rf.maxY;
  }
  if (sheetMaxY <= sheetMinY) return [null, null, null];
  const commonH = sheetMaxY - sheetMinY + 1;

  return rawFrames.map((rf) => {
    if (!rf) return null;
    const tw = rf.maxX - rf.minX + 1;
    const out = document.createElement('canvas');
    out.width = tw;
    out.height = commonH;
    const octx = out.getContext('2d');
    if (!octx) return null;
    octx.imageSmoothingEnabled = false;
    octx.drawImage(rf.canvas, rf.minX, sheetMinY, tw, commonH, 0, 0, tw, commonH);
    return out;
  });
}

function ensureCarnivalBleacherSpritesLoaded(): void {
  if (carnivalBleacherSpritesLoaded || typeof Image === 'undefined') return;
  carnivalBleacherSpritesLoaded = true;

  const img = new Image();
  img.onload = () => {
    try {
      carnivalBleacherSprites = extractCarnivalBleacherStrip(img);
    } catch {
      // Ignore extraction errors
    }
  };
  img.onerror = () => {
    carnivalBleacherSpritesLoaded = false;
  };
  img.src = STAGE6_CARNIVAL_BLEACHER_URL;
}

// Stage 6 Gypsy King's Big-Top Carnival Tent bottom foreground cheering ringside row (4 animated frames)
const STAGE6_CARNIVAL_FRONT_ROW_URL =
  '/assets/aistudio/Screenshot_20261212_201202_Google_0fb782f5.jpg';
let carnivalFrontRowSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let carnivalFrontRowSpritesLoaded = false;

function extractCarnivalFrontRowStrip(
  src: HTMLImageElement
): Array<HTMLCanvasElement | null> {
  if (typeof document === 'undefined' || !isDrawableImage(src)) {
    return [null, null, null, null];
  }
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;
  const rows: Array<[number, number]> = [
    [0.142, 0.231],
    [0.296, 0.385],
    [0.45, 0.539],
    [0.604, 0.693],
  ];

  interface RawFrame {
    canvas: HTMLCanvasElement;
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  }

  const rawFrames: Array<RawFrame | null> = [];
  const workW = 360;
  const pad = 2;

  for (let i = 0; i < rows.length; i++) {
    const [ry0, ry1] = rows[i];
    const sy = Math.max(0, Math.min(nh - 1, Math.round(ry0 * nh)));
    const sh = Math.max(16, Math.min(nh - sy, Math.round((ry1 - ry0) * nh)));
    const innerW = workW;
    const innerH = Math.max(24, Math.round((sh / nw) * innerW));
    const w = innerW + pad * 2;
    const h = innerH + pad * 2;

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      rawFrames.push(null);
      continue;
    }
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    let imgData: ImageData;
    try {
      ctx.drawImage(src, 0, sy, nw, sh, pad, pad, innerW, innerH);
      imgData = ctx.getImageData(0, 0, w, h);
    } catch {
      rawFrames.push(null);
      continue;
    }

    const data = imgData.data;
    const total = w * h;
    const visited = new Uint8Array(total);
    const removed = new Uint8Array(total);
    const queue = new Int32Array(total);
    let head = 0;
    let tail = 0;

    const isOuterWhite = (idx: number) => {
      const p = idx * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      return r >= 228 && g >= 228 && b >= 228 && maxC - minC <= 26;
    };

    const enqueue = (x: number, y: number) => {
      const idx = y * w + x;
      if (visited[idx]) return;
      if (isOuterWhite(idx)) {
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

    // Seed enclosed pure-white gaps (between raised arms, chairs, and table dividers)
    // while preserving shaded white shirts (~220) and judges' scorecards (~225)
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        if (visited[idx]) continue;
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        if (r >= 249 && g >= 249 && b >= 249 && maxC - minC <= 8) {
          visited[idx] = 1;
          queue[tail++] = idx;
        }
      }
    }

    while (head < tail) {
      const idx = queue[head++];
      removed[idx] = 1;
      data[idx * 4 + 3] = 0;
      const x = idx % w;
      const y = (idx - x) / w;
      if (x > 0) enqueue(x - 1, y);
      if (x < w - 1) enqueue(x + 1, y);
      if (y > 0) enqueue(x, y - 1);
      if (y < h - 1) enqueue(x, y + 1);
    }

    // One-pass JPEG anti-halo cleanup along removed boundary
    const edgeToClear: number[] = [];
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        if (removed[idx]) continue;
        if (
          removed[idx - 1] ||
          removed[idx + 1] ||
          removed[idx - w] ||
          removed[idx + w]
        ) {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          if (r >= 204 && g >= 204 && b >= 204 && maxC - minC <= 28) {
            edgeToClear.push(idx);
          }
        }
      }
    }
    for (const idx of edgeToClear) {
      data[idx * 4 + 3] = 0;
    }

    ctx.putImageData(imgData, 0, 0);

    let minX = w;
    let maxX = -1;
    let minY = h;
    let maxY = -1;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (data[(y * w + x) * 4 + 3] > 20) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (maxX <= minX || maxY <= minY) {
      rawFrames.push(null);
    } else {
      rawFrames.push({ canvas, minX, maxX, minY, maxY });
    }
  }

  // Bottom-align all 4 frames into a shared height so the ringside tables & chairs stay locked
  // at the bottom edge while the spectators' cheering arms shoot upward on Frames 3 & 4!
  let maxFrameH = 0;
  for (const rf of rawFrames) {
    if (!rf) continue;
    const fh = rf.maxY - rf.minY + 1;
    if (fh > maxFrameH) maxFrameH = fh;
  }
  if (maxFrameH <= 0) return [null, null, null, null];

  return rawFrames.map((rf) => {
    if (!rf) return null;
    const tw = rf.maxX - rf.minX + 1;
    const th = rf.maxY - rf.minY + 1;
    const out = document.createElement('canvas');
    out.width = tw;
    out.height = maxFrameH;
    const octx = out.getContext('2d');
    if (!octx) return null;
    octx.imageSmoothingEnabled = false;
    octx.drawImage(rf.canvas, rf.minX, rf.minY, tw, th, 0, maxFrameH - th, tw, th);
    return out;
  });
}

function ensureCarnivalFrontRowSpritesLoaded(): void {
  if (carnivalFrontRowSpritesLoaded || typeof Image === 'undefined') return;
  carnivalFrontRowSpritesLoaded = true;

  const img = new Image();
  img.onload = () => {
    try {
      carnivalFrontRowSprites = extractCarnivalFrontRowStrip(img);
    } catch {
      // Ignore extraction errors
    }
  };
  img.onerror = () => {
    carnivalFrontRowSpritesLoaded = false;
  };
  img.src = STAGE6_CARNIVAL_FRONT_ROW_URL;
}

// Stage 6 Gypsy King custom boxing ring sprite (burgundy "Gypsy King" canvas, red/white ropes, red/blue posts, black skirt)
const STAGE6_GYPSY_RING_URL =
  '/assets/aistudio/Screenshot_20261213_164936_Grok_Bot_87c73452.jpg';
let stage6GypsyRingSpritesLoaded = false;
let stage6GypsyRingBackSprite: HTMLCanvasElement | null = null;
let stage6GypsyRingFrontSprite: HTMLCanvasElement | null = null;

// Stage 6 Gypsy King ringside prowling big cats (Lion left, Tiger right) on pure magenta chroma-key sheets
const STAGE6_LION_URL =
  '/assets/aistudio/Screenshot_20261216_234248_Google_90aa746b.jpg';
const STAGE6_TIGER_URL =
  '/assets/aistudio/Screenshot_20261216_234416_Google_38dfe084.jpg';
let stage6LionSheetLoaded = false;
let stage6TigerSheetLoaded = false;
const stage6LionFrames: Array<HTMLCanvasElement | null> = new Array(8).fill(null);
const stage6TigerFrames: Array<HTMLCanvasElement | null> = new Array(8).fill(null);

function clearGypsyRingWhiteBackdrop(
  canvas: HTMLCanvasElement,
  extraSeeds: Array<[number, number]>
): void {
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

  const isWhiteBg = (idx: number, strict: boolean): boolean => {
    const p = idx * 4;
    const r = d[p];
    const g = d[p + 1];
    const b = d[p + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    if (strict) {
      return minC >= 240 && maxC - minC <= 12;
    }
    return minC >= 220 && maxC - minC <= 22;
  };

  const enqueue = (x: number, y: number, strict: boolean): void => {
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const idx = y * w + x;
    if (visited[idx]) return;
    if (isWhiteBg(idx, strict)) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    enqueue(x, 0, false);
    enqueue(x, h - 1, false);
  }
  for (let y = 0; y < h; y++) {
    enqueue(0, y, false);
    enqueue(w - 1, y, false);
  }
  for (const [sx, sy] of extraSeeds) {
    enqueue(sx, sy, true);
  }

  while (head < tail) {
    const idx = queue[head++];
    removed[idx] = 1;
    d[idx * 4 + 3] = 0;
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) enqueue(x - 1, y, false);
    if (x < w - 1) enqueue(x + 1, y, false);
    if (y > 0) enqueue(x, y - 1, false);
    if (y < h - 1) enqueue(x, y + 1, false);
  }

  // Two-pass anti-aliased white-fringe de-matting on pixels bordering removed white backdrop
  for (let pass = 0; pass < 2; pass++) {
    const newlyCleared: number[] = [];
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        if (removed[idx]) continue;
        const touchesRemoved =
          removed[idx - 1] ||
          removed[idx + 1] ||
          removed[idx - w] ||
          removed[idx + w];
        if (!touchesRemoved) continue;

        const p = idx * 4;
        const r = d[p];
        const g = d[p + 1];
        const b = d[p + 2];
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        const distFromWhite = 255 - minC;

        if (distFromWhite <= 24 && maxC - minC <= 18) {
          d[p + 3] = 0;
          newlyCleared.push(idx);
          continue;
        }
        if (minC >= 168 && maxC - minC <= 26) {
          const alphaFrac = Math.max(0.15, Math.min(1, distFromWhite / 92));
          const invA = 1 / alphaFrac;
          d[p] = Math.max(0, Math.min(255, Math.round((r - 255 * (1 - alphaFrac)) * invA)));
          d[p + 1] = Math.max(0, Math.min(255, Math.round((g - 255 * (1 - alphaFrac)) * invA)));
          d[p + 2] = Math.max(0, Math.min(255, Math.round((b - 255 * (1 - alphaFrac)) * invA)));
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

function extractStage6GypsyRingSprites(src: HTMLImageElement): void {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // Source bounding box in 1080x2340 screenshot: x=72..1016 (w=944), y=598..1282 (h=684)
  const srcX0 = 72;
  const srcY0 = 598;
  const srcW = 944;
  const srcH = 684;
  const outW = 414;
  const outH = 300;
  const pad = 2;

  const baseRing = document.createElement('canvas');
  baseRing.width = outW + pad * 2;
  baseRing.height = outH + pad * 2;
  const baseCtx = baseRing.getContext('2d');
  if (!baseCtx) return;
  baseCtx.imageSmoothingEnabled = true;
  baseCtx.imageSmoothingQuality = 'high';
  baseCtx.fillStyle = '#ffffff';
  baseCtx.fillRect(0, 0, baseRing.width, baseRing.height);

  try {
    baseCtx.drawImage(
      src,
      Math.round((srcX0 / 1080) * nw),
      Math.round((srcY0 / 2340) * nh),
      Math.round((srcW / 1080) * nw),
      Math.round((srcH / 2340) * nh),
      pad,
      pad,
      outW,
      outH
    );
  } catch {
    return;
  }

  const mapX = (sx: number) => Math.round(pad + ((sx - srcX0) / srcW) * outW);
  const mapY = (sy: number) => Math.round(pad + ((sy - srcY0) / srcH) * outH);

  // Seed flood-fill inside the 3 pure-white horizontal gaps between the back ropes & top canvas edge
  const backGapSeeds: Array<[number, number]> = [];
  const gapYs = [mapY(657), mapY(686), mapY(708)];
  for (const gy of gapYs) {
    for (let sx = 230; sx <= 855; sx += 25) {
      backGapSeeds.push([mapX(sx), gy]);
    }
  }
  clearGypsyRingWhiteBackdrop(baseRing, backGapSeeds);

  const rw = baseRing.width;
  const rh = baseRing.height;
  const backCanvas = document.createElement('canvas');
  backCanvas.width = rw;
  backCanvas.height = rh;
  const bctx = backCanvas.getContext('2d');
  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = rw;
  frontCanvas.height = rh;
  const frctx = frontCanvas.getContext('2d');
  if (!bctx || !frctx) return;

  bctx.drawImage(baseRing, 0, 0);
  frctx.drawImage(baseRing, 0, 0);

  try {
    const bImg = bctx.getImageData(0, 0, rw, rh);
    const frImg = frctx.getImageData(0, 0, rw, rh);
    const bd = bImg.data;
    const fd = frImg.data;

    // 3 front horizontal ropes (Red, White, Red) with natural slight perspective curve (~2px sag at center)
    const ropeBands: Array<[number, number]> = [
      [mapY(1089), mapY(1105)],
      [mapY(1119), mapY(1135)],
      [mapY(1149), mapY(1165)],
    ];
    const ropeLeftX = mapX(148);
    const ropeRightX = mapX(938);

    // On stage6GypsyRingBackSprite: smoothly heal the 3 front rope bands across the burgundy canvas
    // so fighters standing near the front of the ring have clean burgundy mat behind their legs!
    for (const [ryTop, ryBot] of ropeBands) {
      const sampleTop = Math.max(pad, ryTop - 2);
      const sampleBot = Math.min(rh - pad - 1, ryBot + 2);
      const span = Math.max(1, ryBot - ryTop);
      for (let x = ropeLeftX; x <= ropeRightX; x++) {
        const pTop = (sampleTop * rw + x) * 4;
        const pBot = (sampleBot * rw + x) * 4;
        for (let y = ryTop; y <= ryBot; y++) {
          const t = (y - ryTop) / span;
          const dst = (y * rw + x) * 4;
          bd[dst] = Math.round(bd[pTop] * (1 - t) + bd[pBot] * t);
          bd[dst + 1] = Math.round(bd[pTop + 1] * (1 - t) + bd[pBot + 1] * t);
          bd[dst + 2] = Math.round(bd[pTop + 2] * (1 - t) + bd[pBot + 2] * t);
          bd[dst + 3] = 255;
        }
      }
    }
    bctx.putImageData(bImg, 0, 0);

    // On stage6GypsyRingFrontSprite: keep ONLY the black front skirt, the 3 front horizontal ropes,
    // and the front-left red post/turnbuckle + front-right blue post/turnbuckle!
    const skirtTopY = mapY(1196);
    const outerPostTopY = mapY(1066);
    const cornerPadTopY = mapY(1050);
    const leftPadInnerX = mapX(156);
    const leftPadOuterX = mapX(114);
    const rightPadInnerX = mapX(928);
    const rightPadOuterX = mapX(972);

    for (let y = 0; y < rh; y++) {
      const inSkirt = y >= skirtTopY;
      const inRopeBand = ropeBands.some(([ryTop, ryBot]) => y >= ryTop && y <= ryBot);
      const inOuterPostY = y >= outerPostTopY;
      const inCornerPadY = y >= cornerPadTopY;
      for (let x = 0; x < rw; x++) {
        const inFrontRope = inRopeBand && x >= ropeLeftX - 4 && x <= ropeRightX + 4;
        const inFrontLeftCorner =
          (inOuterPostY && x <= leftPadInnerX) ||
          (inCornerPadY && x >= leftPadOuterX && x <= leftPadInnerX);
        const inFrontRightCorner =
          (inOuterPostY && x >= rightPadInnerX) ||
          (inCornerPadY && x >= rightPadInnerX && x <= rightPadOuterX);
        const keep =
          inSkirt || inFrontRope || inFrontLeftCorner || inFrontRightCorner;
        if (!keep) {
          fd[(y * rw + x) * 4 + 3] = 0;
        }
      }
    }
    frctx.putImageData(frImg, 0, 0);

    stage6GypsyRingBackSprite = backCanvas;
    stage6GypsyRingFrontSprite = frontCanvas;
  } catch {
    stage6GypsyRingBackSprite = baseRing;
    stage6GypsyRingFrontSprite = null;
  }
}

function extractStage6BigCatFrames(
  img: HTMLImageElement,
  target: Array<HTMLCanvasElement | null>
): void {
  if (typeof document === 'undefined' || !img.naturalWidth || !img.naturalHeight) {
    return;
  }
  const natW = img.naturalWidth;
  const natH = img.naturalHeight;
  const scaleX = natW / 1080;
  const scaleY = natH / 2340;

  // Measured 2x4 grid on the 1080x2340 magenta chroma-key sheets (identical layout for Lion & Tiger)
  const rows: Array<[number, number]> = [
    [490, 415],
    [1050, 415],
  ];
  const cols: Array<[number, number]> = [
    [0, 285],
    [285, 235],
    [520, 292],
    [812, 268],
  ];

  interface RawCell {
    canvas: HTMLCanvasElement;
    minX: number;
    minY: number;
    bw: number;
    bh: number;
  }

  const rawCells: Array<RawCell | null> = new Array(8).fill(null);
  let maxSpan = 1;

  for (let rIdx = 0; rIdx < rows.length; rIdx++) {
    const [ry, rh] = rows[rIdx];
    for (let cIdx = 0; cIdx < cols.length; cIdx++) {
      const [cx, cw] = cols[cIdx];
      const frameIndex = rIdx * 4 + cIdx;

      const sx = Math.max(0, Math.round(cx * scaleX));
      const sy = Math.max(0, Math.round(ry * scaleY));
      const sw = Math.max(8, Math.min(natW - sx, Math.round(cw * scaleX)));
      const sh = Math.max(8, Math.min(natH - sy, Math.round(rh * scaleY)));

      const cell = document.createElement('canvas');
      cell.width = sw;
      cell.height = sh;
      const cctx = cell.getContext('2d', { willReadFrequently: true });
      if (!cctx) continue;
      cctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);

      let imgData: ImageData;
      try {
        imgData = cctx.getImageData(0, 0, sw, sh);
      } catch {
        continue;
      }
      const d = imgData.data;

      // Pass 1: Key out pure #FF00FF magenta background & JPEG-compressed magenta pixels
      for (let p = 0; p < d.length; p += 4) {
        const r = d[p];
        const g = d[p + 1];
        const b = d[p + 2];
        const minRB = r < b ? r : b;
        const magDiff = minRB - g;
        const rbGap = Math.abs(r - b);
        if (r >= 135 && b >= 135 && magDiff >= 54 && rbGap <= 90) {
          d[p + 3] = 0;
        }
      }

      // Pass 2: Clean 1-2px magenta anti-alias halo touching transparent pixels
      const alphaSnapshot = new Uint8Array(sw * sh);
      for (let i = 0; i < sw * sh; i++) {
        alphaSnapshot[i] = d[i * 4 + 3];
      }
      for (let y = 0; y < sh; y++) {
        for (let x = 0; x < sw; x++) {
          const idx = y * sw + x;
          if (alphaSnapshot[idx] === 0) continue;
          const touchesEmpty =
            (x > 0 && alphaSnapshot[idx - 1] === 0) ||
            (x < sw - 1 && alphaSnapshot[idx + 1] === 0) ||
            (y > 0 && alphaSnapshot[idx - sw] === 0) ||
            (y < sh - 1 && alphaSnapshot[idx + sw] === 0);
          if (!touchesEmpty) continue;

          const p = idx * 4;
          const r = d[p];
          const g = d[p + 1];
          const b = d[p + 2];
          const minRB = r < b ? r : b;
          const magDiff = minRB - g;
          const rbGap = Math.abs(r - b);
          if (magDiff >= 30 && rbGap <= 95 && minRB >= 95) {
            d[p + 3] = 0;
          } else if (magDiff > 10 && rbGap <= 105) {
            const spill = Math.min(magDiff, 70);
            d[p] = Math.max(0, r - spill);
            d[p + 2] = Math.max(0, b - spill);
          }
        }
      }

      cctx.putImageData(imgData, 0, 0);

      let minX = sw;
      let minY = sh;
      let maxX = -1;
      let maxY = -1;
      for (let y = 0; y < sh; y++) {
        for (let x = 0; x < sw; x++) {
          if (d[(y * sw + x) * 4 + 3] > 24) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX <= minX || maxY <= minY) continue;
      const bw = maxX - minX + 1;
      const bh = maxY - minY + 1;
      if (bw > maxSpan) maxSpan = bw;
      if (bh > maxSpan) maxSpan = bh;
      rawCells[frameIndex] = { canvas: cell, minX, minY, bw, bh };
    }
  }

  // Normalize all 8 poses with a single unified scale into foot-anchored 128x128 sprites
  const outSize = 128;
  const usableSpan = 118;
  const uniformScale = usableSpan / Math.max(1, maxSpan);

  for (let i = 0; i < 8; i++) {
    const raw = rawCells[i];
    if (!raw) continue;
    const out = document.createElement('canvas');
    out.width = outSize;
    out.height = outSize;
    const octx = out.getContext('2d');
    if (!octx) continue;
    octx.imageSmoothingEnabled = true;
    octx.imageSmoothingQuality = 'high';
    const dw = Math.max(4, Math.round(raw.bw * uniformScale));
    const dh = Math.max(4, Math.round(raw.bh * uniformScale));
    const dx = Math.round((outSize - dw) * 0.5);
    const dy = outSize - 4 - dh;
    octx.drawImage(
      raw.canvas,
      raw.minX,
      raw.minY,
      raw.bw,
      raw.bh,
      dx,
      dy,
      dw,
      dh
    );
    target[i] = out;
  }
}

function drawStage6ProwlingBigCat(
  ctx: CanvasRenderingContext2D,
  frames: Array<HTMLCanvasElement | null>,
  side: 'left' | 'right',
  baseX: number,
  backFootY: number,
  frontFootY: number,
  baseSize: number,
  time: number,
  phaseOffset: number
): void {
  if (!frames[0]) return;
  const dirToRing = side === 'left' ? 1 : -1;
  const ySpan = Math.max(14, frontFootY - backFootY);
  const upperStopY = backFootY + ySpan * 0.24;

  // 8.4s continuous patrol cycle with two dramatic leap/lunge attempts at the boxing ring
  const cycle = 8.4;
  const t = (((time + phaseOffset) % cycle) + cycle) % cycle;

  let footY = backFootY;
  let dx = 0;
  let jumpZ = 0;
  let frameIdx = 0;
  let flipX = false;

  if (t < 2.1) {
    // 1) Pace downward along the outside of the boxing ring
    const u = t / 2.1;
    footY = backFootY + ySpan * u;
    dx = Math.sin(t * 7.5) * 1.4;
    frameIdx = Math.floor(t * 5.2) % 2; // frames 0 <-> 1
    flipX = false;
  } else if (t < 2.45) {
    // 2) Crouch & coil facing the boxing ring
    const u = (t - 2.1) / 0.35;
    footY = frontFootY;
    dx = -dirToRing * Math.sin(u * Math.PI) * 3.0;
    frameIdx = 2; // crouch/pounce faces right natively
    flipX = side === 'right';
  } else if (t < 3.25) {
    // 3) Big parabolic leap trying to jump at the boxing ring
    const u = (t - 2.45) / 0.8;
    const arc = Math.sin(u * Math.PI);
    footY = frontFootY - arc * 4;
    jumpZ = arc * 19;
    dx = dirToRing * arc * 22;
    frameIdx = u < 0.16 || u > 0.84 ? 2 : 3; // leap faces right natively
    flipX = side === 'right';
  } else if (t < 3.7) {
    // 4) Land & snarl right at the ring apron
    const u = (t - 3.25) / 0.45;
    footY = frontFootY;
    dx = dirToRing * (1 - u) * 3.0;
    frameIdx = 7; // stalking/snarling pose faces left natively
    flipX = side === 'left';
  } else if (t < 5.85) {
    // 5) Pace back up along the sawdust aisle
    const u = (t - 3.7) / 2.15;
    footY = frontFootY - ySpan * u;
    dx = Math.sin(t * 7.0) * 1.4;
    frameIdx = 4 + (Math.floor(t * 5.0) % 2); // rear walk frames 4 <-> 5
    flipX = side === 'right';
  } else if (t < 6.55) {
    // 6) Dramatic roar over shoulder toward the fighters in the ring
    footY = backFootY;
    dx = Math.sin(t * 28) * 0.7;
    frameIdx = 6; // roaring over left shoulder natively
    flipX = side === 'left';
  } else if (t < 7.05) {
    // 7) Stalk slightly down and coil for a second lunge
    const u = (t - 6.55) / 0.5;
    footY = backFootY + (upperStopY - backFootY) * u;
    frameIdx = u < 0.55 ? 7 : 2;
    flipX = frameIdx === 7 ? side === 'left' : side === 'right';
  } else if (t < 7.8) {
    // 8) Second snapping jump/lunge at the upper side of the boxing ring
    const u = (t - 7.05) / 0.75;
    const arc = Math.sin(u * Math.PI);
    footY = upperStopY;
    jumpZ = arc * 15;
    dx = dirToRing * arc * 18;
    frameIdx = u < 0.18 || u > 0.82 ? 2 : 3;
    flipX = side === 'right';
  } else {
    // 9) Land & loop smoothly back to backFootY
    const u = (t - 7.8) / 0.6;
    footY = upperStopY - (upperStopY - backFootY) * u;
    frameIdx = u < 0.48 ? 5 : 0;
    flipX = frameIdx === 5 ? side === 'right' : false;
  }

  const sprite = frames[frameIdx] ?? frames[0];
  if (!sprite) return;

  const depthT = Math.max(0, Math.min(1, (footY - backFootY) / ySpan));
  const size = Math.round(baseSize * (0.9 + depthT * 0.16));
  const drawX = Math.round(baseX + dx);
  const groundY = Math.round(footY);
  const liftScale = Math.max(0.58, 1 - jumpZ * 0.018);

  // Grounded arena shadow stays on the sawdust floor and shrinks slightly mid-leap
  ctx.save();
  ctx.fillStyle = `rgba(0, 0, 0, ${(0.44 * liftScale).toFixed(3)})`;
  ctx.beginPath();
  ctx.ellipse(
    drawX,
    groundY - 1,
    Math.round(size * 0.34 * liftScale),
    Math.max(3, Math.round(size * 0.1 * liftScale)),
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.translate(drawX, Math.round(groundY - jumpZ));
  if (flipX) {
    ctx.scale(-1, 1);
  }
  ctx.drawImage(sprite, -Math.round(size * 0.5), -size + 2, size, size);
  ctx.restore();
  ctx.imageSmoothingEnabled = false;
}

function ensureStage6GypsyRingSpritesLoaded(): void {
  if (typeof Image === 'undefined') return;

  if (!stage6GypsyRingSpritesLoaded) {
    stage6GypsyRingSpritesLoaded = true;
    const img = new Image();
    img.onload = () => extractStage6GypsyRingSprites(img);
    img.onerror = () => {
      stage6GypsyRingSpritesLoaded = false;
    };
    img.src = STAGE6_GYPSY_RING_URL;
  }

  if (!stage6LionSheetLoaded) {
    stage6LionSheetLoaded = true;
    const lionImg = new Image();
    lionImg.onload = () => extractStage6BigCatFrames(lionImg, stage6LionFrames);
    lionImg.onerror = () => {
      stage6LionSheetLoaded = false;
    };
    lionImg.src = STAGE6_LION_URL;
  }

  if (!stage6TigerSheetLoaded) {
    stage6TigerSheetLoaded = true;
    const tigerImg = new Image();
    tigerImg.onload = () => extractStage6BigCatFrames(tigerImg, stage6TigerFrames);
    tigerImg.onerror = () => {
      stage6TigerSheetLoaded = false;
    };
    tigerImg.src = STAGE6_TIGER_URL;
  }
}

function getStage6GypsyRingRect(
  ringLeftSX: number,
  ringRightSX: number,
  metrics: ViewportMetrics
): {
  x: number;
  y: number;
  w: number;
  h: number;
  frontLeft: number;
  frontRight: number;
  matTop: number;
  matBottom: number;
} {
  const { laneTop, laneHeight } = metrics;
  const frontLeft = ringLeftSX - 3;
  const frontRight = ringRightSX + 3;
  const matTop = laneTop + 5;
  const matBottom = laneTop + laneHeight - 10;
  const matH = Math.max(44, matBottom - matTop);

  // Inside cropped ring (x=72..1016 w=944, y=598..1282 h=684):
  // Playable burgundy canvas spans relY 0.1725..0.8743 (span 0.7018) and usable relX ~0.935
  const dstH = Math.round(matH / 0.7018);
  const dstY = Math.round(matTop - dstH * 0.1725);
  const dstW = Math.round(Math.max(48, frontRight - frontLeft) / 0.935);
  const dstX = Math.round((frontLeft + frontRight) * 0.5 - dstW * 0.5);
  return {
    x: dstX,
    y: dstY,
    w: dstW,
    h: dstH,
    frontLeft,
    frontRight,
    matTop,
    matBottom,
  };
}

/**
 * Exact trapezoidal playable mat bounds for Stage 6 Gypsy King's Carnival Tent Ring so
 * neither fighter's feet, shadow, nor stance can step onto or outside the angled side ropes.
 */
export function getStage6GypsyRingBounds(
  y: number,
  laneHeight: number
): { minX: number; maxX: number; minY: number; maxY: number } {
  // Matches getStage6GypsyRingRect's matTop (5) .. matBottom (laneHeight - 10)
  // so boots & shadows stay strictly inside the burgundy canvas mat on every screen size.
  const matH = Math.max(44, laneHeight - 15);
  const minY = Math.round(5 + matH * 0.15);
  const maxY = Math.max(minY + 18, Math.round(5 + matH * 0.84));
  const clampedY = Math.max(minY, Math.min(maxY, y));
  const t = maxY > minY ? (clampedY - minY) / (maxY - minY) : 0.5;

  // Measured inner angled side ropes span ~1127..1323 near the back ropes and ~1110..1340 near the front ropes.
  // Keeping a ~23-24px fighter stance/boot/shadow inset prevents either boxer from ever stepping onto the side ropes.
  const leftBack = STAGE6_RING_LEFT + 60; // 1150
  const leftFront = STAGE6_RING_LEFT + 44; // 1134
  const rightBack = STAGE6_RING_RIGHT - 60; // 1300
  const rightFront = STAGE6_RING_RIGHT - 44; // 1316

  const minX = Math.round(leftBack + (leftFront - leftBack) * t);
  const maxX = Math.round(rightBack + (rightFront - rightBack) * t);
  return { minX, maxX, minY, maxY };
}

// Stage 7 Big G custom backyard boxing ring sprite (royal blue "BIG G" canvas, red/white ropes, red/blue posts, black skirt)
const STAGE7_BIG_G_RING_URL =
  '/assets/aistudio/Screenshot_20261213_172753_Grok_Bot_9d2b6456.jpg';
let stage7BigGRingSpritesLoaded = false;
let stage7BigGRingBackSprite: HTMLCanvasElement | null = null;
let stage7BigGRingFrontSprite: HTMLCanvasElement | null = null;

function extractStage7BigGRingSprites(src: HTMLImageElement): void {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // Source bounding box in 1080x2340 screenshot: x=66..1020 (w=954), y=595..1287 (h=692)
  const srcX0 = 66;
  const srcY0 = 595;
  const srcW = 954;
  const srcH = 692;
  const outW = 414;
  const outH = 300;
  const pad = 2;

  const baseRing = document.createElement('canvas');
  baseRing.width = outW + pad * 2;
  baseRing.height = outH + pad * 2;
  const baseCtx = baseRing.getContext('2d');
  if (!baseCtx) return;
  baseCtx.imageSmoothingEnabled = true;
  baseCtx.imageSmoothingQuality = 'high';
  baseCtx.fillStyle = '#ffffff';
  baseCtx.fillRect(0, 0, baseRing.width, baseRing.height);

  try {
    baseCtx.drawImage(
      src,
      Math.round((srcX0 / 1080) * nw),
      Math.round((srcY0 / 2340) * nh),
      Math.round((srcW / 1080) * nw),
      Math.round((srcH / 2340) * nh),
      pad,
      pad,
      outW,
      outH
    );
  } catch {
    return;
  }

  const mapX = (sx: number) => Math.round(pad + ((sx - srcX0) / srcW) * outW);
  const mapY = (sy: number) => Math.round(pad + ((sy - srcY0) / srcH) * outH);

  // Seed flood-fill inside the 3 pure-white horizontal gaps between the back ropes & top canvas edge
  const backGapSeeds: Array<[number, number]> = [];
  const gapYs = [mapY(657), mapY(685), mapY(707)];
  for (const gy of gapYs) {
    for (let sx = 230; sx <= 855; sx += 25) {
      backGapSeeds.push([mapX(sx), gy]);
    }
  }
  clearGypsyRingWhiteBackdrop(baseRing, backGapSeeds);

  const rw = baseRing.width;
  const rh = baseRing.height;
  const backCanvas = document.createElement('canvas');
  backCanvas.width = rw;
  backCanvas.height = rh;
  const bctx = backCanvas.getContext('2d');
  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = rw;
  frontCanvas.height = rh;
  const frctx = frontCanvas.getContext('2d');
  if (!bctx || !frctx) return;

  bctx.drawImage(baseRing, 0, 0);
  frctx.drawImage(baseRing, 0, 0);

  try {
    const bImg = bctx.getImageData(0, 0, rw, rh);
    const frImg = frctx.getImageData(0, 0, rw, rh);
    const bd = bImg.data;
    const fd = frImg.data;

    // 3 front horizontal ropes (Red, White, Red)
    const ropeBands: Array<[number, number]> = [
      [mapY(1093), mapY(1109)],
      [mapY(1123), mapY(1139)],
      [mapY(1153), mapY(1169)],
    ];
    const ropeLeftX = mapX(148);
    const ropeRightX = mapX(940);

    // On stage7BigGRingBackSprite: smoothly heal the 3 front rope bands across the royal-blue canvas
    for (const [ryTop, ryBot] of ropeBands) {
      const sampleTop = Math.max(pad, ryTop - 2);
      const sampleBot = Math.min(rh - pad - 1, ryBot + 2);
      const span = Math.max(1, ryBot - ryTop);
      for (let x = ropeLeftX; x <= ropeRightX; x++) {
        const pTop = (sampleTop * rw + x) * 4;
        const pBot = (sampleBot * rw + x) * 4;
        for (let y = ryTop; y <= ryBot; y++) {
          const t = (y - ryTop) / span;
          const dst = (y * rw + x) * 4;
          bd[dst] = Math.round(bd[pTop] * (1 - t) + bd[pBot] * t);
          bd[dst + 1] = Math.round(bd[pTop + 1] * (1 - t) + bd[pBot + 1] * t);
          bd[dst + 2] = Math.round(bd[pTop + 2] * (1 - t) + bd[pBot + 2] * t);
          bd[dst + 3] = 255;
        }
      }
    }
    bctx.putImageData(bImg, 0, 0);

    // On stage7BigGRingFrontSprite: keep ONLY the black front skirt, the 3 front horizontal ropes,
    // and the front-left red post/turnbuckle + front-right blue post/turnbuckle!
    const skirtTopY = mapY(1198);
    const outerPostTopY = mapY(1066);
    const cornerPadTopY = mapY(1048);
    const leftPadInnerX = mapX(158);
    const leftPadOuterX = mapX(112);
    const rightPadInnerX = mapX(930);
    const rightPadOuterX = mapX(978);

    for (let y = 0; y < rh; y++) {
      const inSkirt = y >= skirtTopY;
      const inRopeBand = ropeBands.some(([ryTop, ryBot]) => y >= ryTop && y <= ryBot);
      const inOuterPostY = y >= outerPostTopY;
      const inCornerPadY = y >= cornerPadTopY;
      for (let x = 0; x < rw; x++) {
        const inFrontRope = inRopeBand && x >= ropeLeftX - 4 && x <= ropeRightX + 4;
        const inFrontLeftCorner =
          (inOuterPostY && x <= leftPadInnerX) ||
          (inCornerPadY && x >= leftPadOuterX && x <= leftPadInnerX);
        const inFrontRightCorner =
          (inOuterPostY && x >= rightPadInnerX) ||
          (inCornerPadY && x >= rightPadInnerX && x <= rightPadOuterX);
        const keep =
          inSkirt || inFrontRope || inFrontLeftCorner || inFrontRightCorner;
        if (!keep) {
          fd[(y * rw + x) * 4 + 3] = 0;
        }
      }
    }
    frctx.putImageData(frImg, 0, 0);

    stage7BigGRingBackSprite = backCanvas;
    stage7BigGRingFrontSprite = frontCanvas;
  } catch {
    stage7BigGRingBackSprite = baseRing;
    stage7BigGRingFrontSprite = null;
  }
}

function ensureStage7BigGRingSpritesLoaded(): void {
  if (stage7BigGRingSpritesLoaded || typeof Image === 'undefined') return;
  stage7BigGRingSpritesLoaded = true;

  const img = new Image();
  img.onload = () => extractStage7BigGRingSprites(img);
  img.onerror = () => {
    stage7BigGRingSpritesLoaded = false;
  };
  img.src = STAGE7_BIG_G_RING_URL;
}

function getStage7BigGRingRect(
  ringLeftSX: number,
  ringRightSX: number,
  metrics: ViewportMetrics
): {
  x: number;
  y: number;
  w: number;
  h: number;
  frontLeft: number;
  frontRight: number;
  matTop: number;
  matBottom: number;
} {
  const { laneTop, laneHeight } = metrics;
  const frontLeft = ringLeftSX - 2;
  const frontRight = ringRightSX + 2;
  const matTop = laneTop + 4;
  const matBottom = laneTop + laneHeight - 8;
  const matH = Math.max(44, matBottom - matTop);

  // Inside cropped ring (x=66..1020 w=954, y=595..1287 h=692):
  // Measured playable royal-blue canvas spans relY 0.195..0.855 (span 0.660)
  // and front inner width spans ~80% of the sprite width (narrowing in perspective toward the back ropes).
  const dstH = Math.round(matH / 0.66);
  const dstY = Math.round(matTop - dstH * 0.195);
  const dstW = Math.round(Math.max(48, frontRight - frontLeft) / 0.8);
  const dstX = Math.round((frontLeft + frontRight) * 0.5 - dstW * 0.5);
  return {
    x: dstX,
    y: dstY,
    w: dstW,
    h: dstH,
    frontLeft,
    frontRight,
    matTop,
    matBottom,
  };
}

// Stage 7 Big G's Backyard — New Animated Cheering Crowd (2 rows × 4 columns) & Red Drink Cooler Sprites
const STAGE7_BACKYARD_CROWD_URL =
  '/assets/aistudio/Screenshot_20261216_194300_Google_520985d3.jpg';
const STAGE7_BACKYARD_COOLER_URL =
  '/assets/aistudio/Screenshot_20261216_194400_Google_abea5f15.jpg';

let stage7BackyardCrowdLoaded = false;
let stage7BackyardCoolerLoaded = false;
const stage7BackyardCrowdLeftInner: Array<HTMLCanvasElement | null> = [null, null];
const stage7BackyardCrowdLeftOuter: Array<HTMLCanvasElement | null> = [null, null];
const stage7BackyardCrowdRightInner: Array<HTMLCanvasElement | null> = [null, null];
const stage7BackyardCrowdRightOuter: Array<HTMLCanvasElement | null> = [null, null];
let stage7BackyardCoolerSprite: HTMLCanvasElement | null = null;

function clearPureWhiteInteriorGaps(canvas: HTMLCanvasElement): void {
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
  const queue = new Int32Array(total);

  const isPureWhiteGap = (idx: number): boolean => {
    const p = idx * 4;
    if (d[p + 3] < 200) return false;
    const r = d[p];
    const g = d[p + 1];
    const b = d[p + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    return minC >= 244 && maxC - minC <= 9;
  };

  for (let start = 0; start < total; start++) {
    if (visited[start] || !isPureWhiteGap(start)) continue;
    let head = 0;
    let tail = 0;
    visited[start] = 1;
    queue[tail++] = start;
    while (head < tail) {
      const idx = queue[head++];
      const x = idx % w;
      const y = (idx - x) / w;
      if (x > 0) {
        const n = idx - 1;
        if (!visited[n] && isPureWhiteGap(n)) {
          visited[n] = 1;
          queue[tail++] = n;
        }
      }
      if (x < w - 1) {
        const n = idx + 1;
        if (!visited[n] && isPureWhiteGap(n)) {
          visited[n] = 1;
          queue[tail++] = n;
        }
      }
      if (y > 0) {
        const n = idx - w;
        if (!visited[n] && isPureWhiteGap(n)) {
          visited[n] = 1;
          queue[tail++] = n;
        }
      }
      if (y < h - 1) {
        const n = idx + w;
        if (!visited[n] && isPureWhiteGap(n)) {
          visited[n] = 1;
          queue[tail++] = n;
        }
      }
    }
    // Clear enclosed pure-white background gaps between raised arms/legs/heads while keeping tiny shoe highlights
    if (tail >= 6) {
      for (let i = 0; i < tail; i++) {
        d[queue[i] * 4 + 3] = 0;
      }
    }
  }
  ctx.putImageData(imgData, 0, 0);
}

function trimTransparentCanvas(canvas: HTMLCanvasElement, pad = 2): HTMLCanvasElement {
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  const w = canvas.width;
  const h = canvas.height;
  let imgData: ImageData;
  try {
    imgData = ctx.getImageData(0, 0, w, h);
  } catch {
    return canvas;
  }
  const d = imgData.data;
  let minX = w;
  let minY = h;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (d[(y * w + x) * 4 + 3] > 24) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < minX || maxY < minY) return canvas;
  const cw = maxX - minX + 1;
  const ch = maxY - minY + 1;
  const out = document.createElement('canvas');
  out.width = cw + pad * 2;
  out.height = ch + pad * 2;
  const octx = out.getContext('2d');
  if (!octx) return canvas;
  octx.drawImage(canvas, minX, minY, cw, ch, pad, pad, cw, ch);
  return out;
}

function extractStage7BackyardCrowdSprites(src: HTMLImageElement): void {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // Measured 2 rows × 4 columns in 1080×2340 crowd sheet:
  // Row 0: y=408..948 (h=540), Row 1: y=1122..1668 (h=546)
  // Col 0 (outer left, faces right): x=0..255
  // Col 1 (inner right, full unclipped, faces left): x=285..540
  // Col 2 (inner left, full unclipped, faces right): x=540..790
  // Col 3 (outer right, faces left): x=820..1080
  const rows: Array<[number, number]> = [
    [408, 540],
    [1122, 546],
  ];
  const cols: Array<{
    sx: number;
    sw: number;
    target: Array<HTMLCanvasElement | null>;
  }> = [
    { sx: 0, sw: 255, target: stage7BackyardCrowdLeftOuter },
    { sx: 285, sw: 255, target: stage7BackyardCrowdRightInner },
    { sx: 540, sw: 250, target: stage7BackyardCrowdLeftInner },
    { sx: 820, sw: 260, target: stage7BackyardCrowdRightOuter },
  ];

  const outW = 148;
  const outH = 320;
  const pad = 4;

  for (let r = 0; r < rows.length; r++) {
    const [sy, sh] = rows[r];
    for (const col of cols) {
      const c = document.createElement('canvas');
      c.width = outW + pad * 2;
      c.height = outH + pad * 2;
      const cctx = c.getContext('2d');
      if (!cctx) continue;
      cctx.imageSmoothingEnabled = true;
      cctx.imageSmoothingQuality = 'high';
      cctx.fillStyle = '#ffffff';
      cctx.fillRect(0, 0, c.width, c.height);
      try {
        cctx.drawImage(
          src,
          Math.round((col.sx / 1080) * nw),
          Math.round((sy / 2340) * nh),
          Math.round((col.sw / 1080) * nw),
          Math.round((sh / 2340) * nh),
          pad,
          pad,
          outW,
          outH
        );
      } catch {
        continue;
      }
      clearGypsyRingWhiteBackdrop(c, []);
      clearPureWhiteInteriorGaps(c);
      col.target[r] = trimTransparentCanvas(c, 2);
    }
  }
}

function extractStage7BackyardCoolerSprite(src: HTMLImageElement): void {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // Measured red-and-white cooler inside 1080×2340 screenshot: x=140..940 (w=800), y=602..1350 (h=748)
  const outW = 160;
  const outH = 150;
  const pad = 4;
  const c = document.createElement('canvas');
  c.width = outW + pad * 2;
  c.height = outH + pad * 2;
  const cctx = c.getContext('2d');
  if (!cctx) return;
  cctx.imageSmoothingEnabled = true;
  cctx.imageSmoothingQuality = 'high';
  cctx.fillStyle = '#ffffff';
  cctx.fillRect(0, 0, c.width, c.height);
  try {
    cctx.drawImage(
      src,
      Math.round((140 / 1080) * nw),
      Math.round((602 / 2340) * nh),
      Math.round((800 / 1080) * nw),
      Math.round((748 / 2340) * nh),
      pad,
      pad,
      outW,
      outH
    );
  } catch {
    return;
  }
  // Border-only white flood-fill preserves the cooler's off-white lid and handle 100% opaque
  clearGypsyRingWhiteBackdrop(c, []);
  stage7BackyardCoolerSprite = trimTransparentCanvas(c, 2);
}

function ensureStage7BackyardCrowdAndCoolerLoaded(): void {
  if (typeof Image === 'undefined') return;
  if (!stage7BackyardCrowdLoaded) {
    stage7BackyardCrowdLoaded = true;
    const img = new Image();
    img.onload = () => extractStage7BackyardCrowdSprites(img);
    img.onerror = () => {
      stage7BackyardCrowdLoaded = false;
    };
    img.src = STAGE7_BACKYARD_CROWD_URL;
  }
  if (!stage7BackyardCoolerLoaded) {
    stage7BackyardCoolerLoaded = true;
    const img = new Image();
    img.onload = () => extractStage7BackyardCoolerSprite(img);
    img.onerror = () => {
      stage7BackyardCoolerLoaded = false;
    };
    img.src = STAGE7_BACKYARD_COOLER_URL;
  }
}

/**
 * Exact trapezoidal playable mat bounds for Stage 7 Big G's Backyard Ring so
 * neither fighter can ever step outside the angled left/right ropes, back ropes, or front apron.
 */
export function getStage7BackyardRingBounds(
  y: number,
  laneHeight: number
): { minX: number; maxX: number; minY: number; maxY: number } {
  // Matches getStage7BigGRingRect's matTop (4) .. matBottom (laneHeight - 8)
  // so feet & shadows stay strictly on the royal-blue canvas mat on every screen size.
  const matH = Math.max(44, laneHeight - 12);
  const minY = Math.round(4 + matH * 0.16);
  const maxY = Math.max(minY + 18, Math.round(4 + matH * 0.84));
  const clampedY = Math.max(minY, Math.min(maxY, y));
  const t = maxY > minY ? (clampedY - minY) / (maxY - minY) : 0.5;

  // Inner royal-blue canvas edges with full body/stance inset on both left and right angled ropes:
  // Back ropes narrow inward (1144..1252), front ropes widen outward (1124..1272).
  const leftBack = STAGE7_BACKYARD_RING_LEFT + 54; // 1144
  const leftFront = STAGE7_BACKYARD_RING_LEFT + 34; // 1124
  const rightBack = STAGE7_BACKYARD_RING_RIGHT - 54; // 1252
  const rightFront = STAGE7_BACKYARD_RING_RIGHT - 34; // 1272

  const minX = Math.round(leftBack + (leftFront - leftBack) * t);
  const maxX = Math.round(rightBack + (rightFront - rightBack) * t);
  return { minX, maxX, minY, maxY };
}

// Stage 4 Pop-Man Gym — Complete Illustrated Sprite Suite (6 sheets, synchronized flickering lighting!)
const STAGE4_POPMAN_RING_4F_URL =
  '/assets/aistudio/Screenshot_20261213_210751_Google_3809cf92.jpg';
const STAGE4_POPMAN_WALLS_4F_URL =
  '/assets/aistudio/Screenshot_20261213_210513_Google_394aa4b6.jpg';
const STAGE4_POPMAN_BAGS_4F_URL =
  '/assets/aistudio/Screenshot_20261213_210208_Google_89d92bb2.jpg';
const STAGE4_POPMAN_GIRL_4F_URL =
  '/assets/aistudio/Screenshot_20261213_205438_Google_0a3c5e36.jpg';
const STAGE4_POPMAN_LIGHTS_4F_URL =
  '/assets/aistudio/Screenshot_20261213_210032_Google_7414f184.jpg';
const STAGE4_POPMAN_LANTERNS_4F_URL =
  '/assets/aistudio/Screenshot_20261213_210056_Google_bf23f137.jpg';

let stage4PopManGymSpritesLoaded = false;
let stage4PopManRingBackSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let stage4PopManRingFrontSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let stage4PopManWallSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let stage4PopManBagSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let stage4PopManGirlSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let stage4PopManLightSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let stage4PopManLanternSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];

// Deterministic atmospheric gym lighting flicker (0=Dim, 1=Low-Med, 2=Clear Spotlight, 3=Full Spotlight)
// Drives the walls, overhead industrial lights, red lanterns, wooden floor, and Pop-Man's ring in lockstep!
function getPopManGymLightLevel(time: number): 0 | 1 | 2 | 3 {
  const cyc = ((time % 7.2) + 7.2) % 7.2;
  if (cyc < 1.8) return 2;
  if (cyc < 2.05) return 3;
  if (cyc < 2.22) return 1;
  if (cyc < 2.36) return 0;
  if (cyc < 2.54) return 2;
  if (cyc < 2.68) return 1;
  if (cyc < 4.5) return 3;
  if (cyc < 5.3) return 2;
  if (cyc < 5.52) return 1;
  if (cyc < 6.3) return 2;
  if (cyc < 6.46) return 1;
  if (cyc < 6.58) return 0;
  if (cyc < 6.75) return 1;
  return 3;
}

// Clean flood-fill removal of solid dark-navy studio backdrop on comic sprites (bags, girl, ring mask)
function clearNavySpriteBackdrop(
  canvas: HTMLCanvasElement,
  tolR: number,
  tolG: number,
  tolB: number,
  extraSeeds: Array<[number, number]> = []
): Uint8Array | null {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const w = canvas.width;
  const h = canvas.height;
  let imgData: ImageData;
  try {
    imgData = ctx.getImageData(0, 0, w, h);
  } catch {
    return null;
  }
  const d = imgData.data;
  const bgR = d[0];
  const bgG = d[1];
  const bgB = d[2];
  const total = w * h;
  const visited = new Uint8Array(total);
  const removed = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isNavyBg = (idx: number): boolean => {
    const p = idx * 4;
    return (
      Math.abs(d[p] - bgR) <= tolR &&
      Math.abs(d[p + 1] - bgG) <= tolG &&
      Math.abs(d[p + 2] - bgB) <= tolB
    );
  };

  const enqueue = (x: number, y: number): void => {
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const idx = y * w + x;
    if (visited[idx]) return;
    if (isNavyBg(idx)) {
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
  for (const [sx, sy] of extraSeeds) {
    enqueue(sx, sy);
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

  // Single-pass anti-aliased navy-fringe cleanup on pixels directly bordering cleared backdrop
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const idx = y * w + x;
      if (removed[idx]) continue;
      if (
        !removed[idx - 1] &&
        !removed[idx + 1] &&
        !removed[idx - w] &&
        !removed[idx + w]
      ) {
        continue;
      }
      const p = idx * 4;
      const dist =
        Math.abs(d[p] - bgR) + Math.abs(d[p + 1] - bgG) + Math.abs(d[p + 2] - bgB);
      if (dist <= tolR + tolG + tolB + 14) {
        d[p + 3] = Math.round(d[p + 3] * Math.min(1, dist / (tolR + tolG + tolB + 26)));
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
  const alphaMask = new Uint8Array(total);
  for (let i = 0; i < total; i++) {
    alphaMask[i] = d[i * 4 + 3];
  }
  return alphaMask;
}

// Smooth navy-background + soft warm glow/light-cone un-blending for hanging industrial lights & red lanterns
function clearNavyGlowSpriteBackdrop(
  canvas: HTMLCanvasElement,
  fixtureBottomY: number,
  glowScale: number
): void {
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
  const bgR = d[0];
  const bgG = d[1];
  const bgB = d[2];
  const total = w * h;
  const visited = new Uint8Array(total);
  const removed = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isPureNavy = (idx: number): boolean => {
    const p = idx * 4;
    return (
      Math.abs(d[p] - bgR) <= 14 &&
      Math.abs(d[p + 1] - bgG) <= 14 &&
      Math.abs(d[p + 2] - bgB) <= 16
    );
  };

  const enqueue = (x: number, y: number): void => {
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const idx = y * w + x;
    if (visited[idx]) return;
    if (isPureNavy(idx)) {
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

  // Convert translucent warm glow / volumetric light beam over navy into true alpha-blended warm glow
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      if (removed[idx]) continue;
      const p = idx * 4;
      const r = d[p];
      const g = d[p + 1];
      const b = d[p + 2];
      if (y >= fixtureBottomY) {
        // Volumetric cone below the lamp shade: recover pure warm light alpha above navy backdrop
        const dr = Math.max(0, r - bgR);
        const dg = Math.max(0, g - bgG);
        const warmExcess = Math.max(dr * 1.15, dg * 1.05);
        if (warmExcess <= 5) {
          d[p + 3] = 0;
          continue;
        }
        const a = Math.max(0, Math.min(0.88, warmExcess / glowScale));
        const inv = 1 / Math.max(0.08, a);
        d[p] = Math.max(0, Math.min(255, Math.round((r - bgR * (1 - a)) * inv)));
        d[p + 1] = Math.max(0, Math.min(255, Math.round((g - bgG * (1 - a)) * inv)));
        d[p + 2] = Math.max(0, Math.min(255, Math.round((b - bgB * (1 - a)) * inv)));
        d[p + 3] = Math.round(a * 255);
      } else {
        // Soft warm outer halo around lantern / lamp rim touching navy
        const distBg = Math.abs(r - bgR) + Math.abs(g - bgG) + Math.abs(b - bgB);
        if (b >= bgB - 10 && distBg < 95 && r > bgR + 4) {
          const a = Math.max(0, Math.min(1, (distBg - 12) / 83));
          const inv = 1 / Math.max(0.12, a);
          d[p] = Math.max(0, Math.min(255, Math.round((r - bgR * (1 - a)) * inv)));
          d[p + 1] = Math.max(0, Math.min(255, Math.round((g - bgG * (1 - a)) * inv)));
          d[p + 2] = Math.max(0, Math.min(255, Math.round((b - bgB * (1 - a)) * inv)));
          d[p + 3] = Math.round(a * 255);
        }
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
}

function extractStage4PopManRing4FSprites(src: HTMLImageElement): void {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // Locked 2x2 quadrants in 1080x2340 sheet (0px frame-to-frame shift across Dim/Low-Med/Clear/Full!)
  const quads: Array<[number, number]> = [
    [14, 374],
    [554, 374],
    [14, 1095],
    [554, 1095],
  ];
  const qW = 510;
  const qH = 356;
  const outW = 480;
  const outH = 335;
  const pad = 2;
  const rw = outW + pad * 2;
  const rh = outH + pad * 2;

  const mapX = (rx: number) => Math.round(pad + (rx / qW) * outW);
  const mapY = (ry: number) => Math.round(pad + (ry / qH) * outH);

  // Draw all 4 raw frames first
  const rawFrames: HTMLCanvasElement[] = [];
  for (const [qx, qy] of quads) {
    const c = document.createElement('canvas');
    c.width = rw;
    c.height = rh;
    const cctx = c.getContext('2d');
    if (!cctx) return;
    cctx.imageSmoothingEnabled = true;
    cctx.imageSmoothingQuality = 'high';
    cctx.fillStyle = '#162346';
    cctx.fillRect(0, 0, rw, rh);
    try {
      cctx.drawImage(
        src,
        Math.round((qx / 1080) * nw),
        Math.round((qy / 2340) * nh),
        Math.round((qW / 1080) * nw),
        Math.round((qH / 2340) * nh),
        pad,
        pad,
        outW,
        outH
      );
    } catch {
      return;
    }
    rawFrames.push(c);
  }

  // Build ONE crisp shared alpha silhouette mask from Frame 2 (Clear Spotlight) using tight navy flood-fill
  // so blue corner posts, blue right-side ropes, and blue front skirt stay 100% intact across all 4 frames!
  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = rw;
  maskCanvas.height = rh;
  const mctx = maskCanvas.getContext('2d');
  if (!mctx) return;
  mctx.drawImage(rawFrames[2], 0, 0);

  const navyGapSeeds: Array<[number, number]> = [
    // Back-rope gaps across all 3 bays (left red, center white, right blue)
    [mapX(162), mapY(31)],
    [mapX(255), mapY(32)],
    [mapX(348), mapY(31)],
    [mapX(164), mapY(49)],
    [mapX(257), mapY(50)],
    [mapX(352), mapY(49)],
    [mapX(165), mapY(65)],
    [mapX(256), mapY(65)],
    [mapX(355), mapY(65)],
    // Side-rope gaps on left and right sides
    [mapX(94), mapY(99)],
    [mapX(74), mapY(118)],
    [mapX(81), mapY(138)],
    [mapX(58), mapY(203)],
    [mapX(416), mapY(58)],
    [mapX(410), mapY(65)],
    [mapX(438), mapY(128)],
    [mapX(438), mapY(152)],
    [mapX(452), mapY(203)],
  ];
  const sharedAlphaMask = clearNavySpriteBackdrop(
    maskCanvas,
    11,
    11,
    12,
    navyGapSeeds
  );
  if (!sharedAlphaMask) return;

  // Front horizontal rope bands, vertical spacers, corner posts & skirt bounds (in 510x356 quadrant coords)
  const ropeBands: Array<[number, number]> = [
    [mapY(227), mapY(237)],
    [mapY(248), mapY(258)],
    [mapY(267), mapY(277)],
  ];
  const ropeLeftX = mapX(58);
  const ropeRightX = mapX(452);
  const spacerTopY = mapY(227);
  const spacerBotY = mapY(277);
  const spacerBands: Array<[number, number]> = [
    [mapX(185), mapX(193)],
    [mapX(322), mapX(330)],
  ];
  const skirtTopY = mapY(299);
  const outerPostTopY = mapY(202);
  const cornerPadTopY = mapY(188);
  const leftPadInnerX = mapX(66);
  const leftPadOuterX = mapX(30);
  const rightPadInnerX = mapX(444);
  const rightPadOuterX = mapX(480);

  const nextBacks: Array<HTMLCanvasElement | null> = [null, null, null, null];
  const nextFronts: Array<HTMLCanvasElement | null> = [null, null, null, null];

  for (let fi = 0; fi < 4; fi++) {
    const backCanvas = document.createElement('canvas');
    backCanvas.width = rw;
    backCanvas.height = rh;
    const bctx = backCanvas.getContext('2d');
    const frontCanvas = document.createElement('canvas');
    frontCanvas.width = rw;
    frontCanvas.height = rh;
    const frctx = frontCanvas.getContext('2d');
    if (!bctx || !frctx) continue;

    bctx.drawImage(rawFrames[fi], 0, 0);
    frctx.drawImage(rawFrames[fi], 0, 0);

    try {
      const bImg = bctx.getImageData(0, 0, rw, rh);
      const frImg = frctx.getImageData(0, 0, rw, rh);
      const bd = bImg.data;
      const fd = frImg.data;

      // Apply the shared crisp alpha mask to both back & front canvases
      for (let i = 0; i < rw * rh; i++) {
        const a = sharedAlphaMask[i];
        bd[i * 4 + 3] = a;
        fd[i * 4 + 3] = a;
      }

      // Heal the 3 front horizontal ropes & 2 vertical spacers on the back sprite so fighters have clean canvas behind legs
      for (const [ryTop, ryBot] of ropeBands) {
        const sampleTop = Math.max(pad, ryTop - 2);
        const sampleBot = Math.min(rh - pad - 1, ryBot + 2);
        const span = Math.max(1, ryBot - ryTop);
        for (let x = ropeLeftX; x <= ropeRightX; x++) {
          const pTop = (sampleTop * rw + x) * 4;
          const pBot = (sampleBot * rw + x) * 4;
          for (let y = ryTop; y <= ryBot; y++) {
            const t = (y - ryTop) / span;
            const dst = (y * rw + x) * 4;
            bd[dst] = Math.round(bd[pTop] * (1 - t) + bd[pBot] * t);
            bd[dst + 1] = Math.round(bd[pTop + 1] * (1 - t) + bd[pBot + 1] * t);
            bd[dst + 2] = Math.round(bd[pTop + 2] * (1 - t) + bd[pBot + 2] * t);
            bd[dst + 3] = 255;
          }
        }
      }
      for (const [sxLeft, sxRight] of spacerBands) {
        const sampleLeft = Math.max(pad, sxLeft - 2);
        const sampleRight = Math.min(rw - pad - 1, sxRight + 2);
        const span = Math.max(1, sxRight - sxLeft);
        for (let y = spacerTopY; y <= spacerBotY; y++) {
          const pLeft = (y * rw + sampleLeft) * 4;
          const pRight = (y * rw + sampleRight) * 4;
          for (let x = sxLeft; x <= sxRight; x++) {
            const t = (x - sxLeft) / span;
            const dst = (y * rw + x) * 4;
            bd[dst] = Math.round(bd[pLeft] * (1 - t) + bd[pRight] * t);
            bd[dst + 1] = Math.round(bd[pLeft + 1] * (1 - t) + bd[pRight + 1] * t);
            bd[dst + 2] = Math.round(bd[pLeft + 2] * (1 - t) + bd[pRight + 2] * t);
            bd[dst + 3] = 255;
          }
        }
      }
      bctx.putImageData(bImg, 0, 0);

      // Keep ONLY the front skirt, 3 front ropes, 2 vertical spacers, and front-left / front-right corner posts on front sprite
      for (let y = 0; y < rh; y++) {
        const inSkirt = y >= skirtTopY;
        const inRopeBand = ropeBands.some(([ryTop, ryBot]) => y >= ryTop && y <= ryBot);
        const inSpacerY = y >= spacerTopY && y <= spacerBotY;
        const inOuterPostY = y >= outerPostTopY;
        const inCornerPadY = y >= cornerPadTopY;
        for (let x = 0; x < rw; x++) {
          const inFrontRope = inRopeBand && x >= ropeLeftX - 4 && x <= ropeRightX + 4;
          const inFrontSpacer =
            inSpacerY && spacerBands.some(([sxL, sxR]) => x >= sxL && x <= sxR);
          const inFrontLeftCorner =
            (inOuterPostY && x <= leftPadInnerX) ||
            (inCornerPadY && x >= leftPadOuterX && x <= leftPadInnerX);
          const inFrontRightCorner =
            (inOuterPostY && x >= rightPadInnerX) ||
            (inCornerPadY && x >= rightPadInnerX && x <= rightPadOuterX);
          if (
            !(
              inSkirt ||
              inFrontRope ||
              inFrontSpacer ||
              inFrontLeftCorner ||
              inFrontRightCorner
            )
          ) {
            fd[(y * rw + x) * 4 + 3] = 0;
          }
        }
      }
      frctx.putImageData(frImg, 0, 0);

      nextBacks[fi] = backCanvas;
      nextFronts[fi] = frontCanvas;
    } catch {
      nextBacks[fi] = rawFrames[fi];
      nextFronts[fi] = null;
    }
  }

  stage4PopManRingBackSprites = nextBacks;
  stage4PopManRingFrontSprites = nextFronts;
}

function extractStage4PopManWall4FSprites(src: HTMLImageElement): void {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // 2x2 locked timber-and-brick gym wall panels (cropped cleanly down to the wooden baseboard at relY=462)
  const panels: Array<[number, number]> = [
    [24, 408],
    [549, 408],
    [24, 978],
    [549, 978],
  ];
  const pW = 507;
  const pH = 462;
  const outW = 420;
  const outH = 382;

  stage4PopManWallSprites = panels.map(([px, py]) => {
    const c = document.createElement('canvas');
    c.width = outW;
    c.height = outH;
    const ctx = c.getContext('2d');
    if (!ctx) return null;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    try {
      ctx.drawImage(
        src,
        Math.round((px / 1080) * nw),
        Math.round((py / 2340) * nh),
        Math.round((pW / 1080) * nw),
        Math.round((pH / 2340) * nh),
        0,
        0,
        outW,
        outH
      );
      return c;
    } catch {
      return null;
    }
  });
}

function extractStage4PopManStripSprites(
  src: HTMLImageElement,
  centersX: number[],
  cropW: number,
  srcY: number,
  cropH: number,
  outW: number,
  outH: number,
  mode: 'solid' | 'light_cone' | 'lantern_glow'
): Array<HTMLCanvasElement | null> {
  if (typeof document === 'undefined' || !isDrawableImage(src)) {
    return [null, null, null, null];
  }
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  return centersX.map((cx) => {
    const c = document.createElement('canvas');
    c.width = outW;
    c.height = outH;
    const ctx = c.getContext('2d');
    if (!ctx) return null;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = '#152147';
    ctx.fillRect(0, 0, outW, outH);

    const sx = Math.max(0, Math.min(1080 - cropW, Math.round(cx - cropW * 0.5)));
    const dx = Math.round(((sx - (cx - cropW * 0.5)) / cropW) * outW);
    try {
      ctx.drawImage(
        src,
        Math.round((sx / 1080) * nw),
        Math.round((srcY / 2340) * nh),
        Math.round((cropW / 1080) * nw),
        Math.round((cropH / 2340) * nh),
        dx,
        0,
        outW,
        outH
      );
    } catch {
      return null;
    }

    if (mode === 'solid') {
      clearNavySpriteBackdrop(c, 16, 16, 20);
    } else if (mode === 'light_cone') {
      // Fixture metal shade occupies top ~35% of frame; volumetric light cone is below y = outH * 0.35
      clearNavyGlowSpriteBackdrop(c, Math.round(outH * 0.35), 145);
    } else {
      // Red lantern silk body stays opaque while outer warm orange glow un-blends cleanly
      clearNavyGlowSpriteBackdrop(c, outH + 10, 120);
    }
    return c;
  });
}

function ensureStage4PopManGymSpritesLoaded(): void {
  if (typeof Image === 'undefined') return;
  stage4PopManGymSpritesLoaded = true;

  // Priority 0: Core ring + gym walls
  loadRetriableSheet('s4_ring', STAGE4_POPMAN_RING_4F_URL, (ringImg) => {
    extractStage4PopManRing4FSprites(ringImg);
  });

  loadRetriableSheet('s4_walls', STAGE4_POPMAN_WALLS_4F_URL, (wallImg) => {
    extractStage4PopManWall4FSprites(wallImg);
  });

  // Priority 1 (staggered): Heavy bags, cheering girl, overhead lamps, hanging lanterns
  loadRetriableSheet(
    's4_bags',
    STAGE4_POPMAN_BAGS_4F_URL,
    (bagImg) => {
      stage4PopManBagSprites = extractStage4PopManStripSprites(
        bagImg,
        [183, 437, 661, 898],
        260,
        712,
        516,
        104,
        206,
        'solid'
      );
    },
    100
  );

  loadRetriableSheet(
    's4_girl',
    STAGE4_POPMAN_GIRL_4F_URL,
    (girlImg) => {
      stage4PopManGirlSprites = extractStage4PopManStripSprites(
        girlImg,
        [138, 408, 682, 946],
        224,
        760,
        416,
        88,
        164,
        'solid'
      );
    },
    140
  );

  loadRetriableSheet(
    's4_lights',
    STAGE4_POPMAN_LIGHTS_4F_URL,
    (lightImg) => {
      stage4PopManLightSprites = extractStage4PopManStripSprites(
        lightImg,
        [156, 405, 664, 925],
        256,
        706,
        556,
        112,
        244,
        'light_cone'
      );
    },
    180
  );

  loadRetriableSheet(
    's4_lanterns',
    STAGE4_POPMAN_LANTERNS_4F_URL,
    (lanternImg) => {
      stage4PopManLanternSprites = extractStage4PopManStripSprites(
        lanternImg,
        [144, 408, 672, 935],
        250,
        754,
        440,
        92,
        162,
        'lantern_glow'
      );
    },
    220
  );
}

// Stage 4 Outdoor Asian Market — 8-Step Illustrated Walking Food Vendor Sprite Sheet
const STAGE4_MARKET_STALL_8F_URL =
  '/assets/aistudio/Screenshot_20261215_183304_Google_bd42247b.jpg';

let stage4MarketStallLoading = false;
let stage4MarketStallFrames: Array<HTMLCanvasElement | null> = new Array(8).fill(null);

function extractStage4MarketStall8FSprites(
  img: HTMLImageElement
): Array<HTMLCanvasElement | null> {
  if (typeof document === 'undefined' || !isDrawableImage(img)) {
    return new Array(8).fill(null);
  }
  const nw = img.naturalWidth || 1080;
  const nh = img.naturalHeight || 2340;

  // Crop the full horizontal strip containing all 8 vendor poses on pure white (y=804..1136 on 1080x2340)
  const srcY = Math.round(0.3436 * nh);
  const srcH = Math.max(32, Math.round((0.4855 - 0.3436) * nh));
  const workW = 720;
  const workH = Math.max(64, Math.round(workW * (srcH / Math.max(1, nw))));

  const stripCanvas = document.createElement('canvas');
  stripCanvas.width = workW;
  stripCanvas.height = workH;
  const sctx = stripCanvas.getContext('2d');
  if (!sctx) return new Array(8).fill(null);
  sctx.imageSmoothingEnabled = true;
  sctx.imageSmoothingQuality = 'high';
  sctx.drawImage(img, 0, srcY, nw, srcH, 0, 0, workW, workH);

  try {
    const imgData = sctx.getImageData(0, 0, workW, workH);
    const d = imgData.data;
    const total = workW * workH;
    const compId = new Int32Array(total);
    const queue = new Int32Array(total);

    const isWhiteBg = (idx: number): boolean => {
      const p = idx * 4;
      const r = d[p];
      const g = d[p + 1];
      const b = d[p + 2];
      return r >= 230 && g >= 230 && b >= 230 && Math.max(r, g, b) - Math.min(r, g, b) <= 14;
    };

    interface VendorComp {
      id: number;
      minX: number;
      maxX: number;
      minY: number;
      maxY: number;
      count: number;
    }
    const comps: VendorComp[] = [];
    let nextComp = 1;

    for (let y = 0; y < workH; y++) {
      for (let x = 0; x < workW; x++) {
        const startIdx = y * workW + x;
        if (compId[startIdx] !== 0 || isWhiteBg(startIdx)) continue;
        const cid = nextComp++;
        let head = 0;
        let tail = 0;
        compId[startIdx] = cid;
        queue[tail++] = startIdx;
        let minX = x;
        let maxX = x;
        let minY = y;
        let maxY = y;
        let count = 0;

        while (head < tail) {
          const cur = queue[head++];
          count++;
          const cx = cur % workW;
          const cy = (cur - cx) / workW;
          if (cx < minX) minX = cx;
          if (cx > maxX) maxX = cx;
          if (cy < minY) minY = cy;
          if (cy > maxY) maxY = cy;

          if (cx > 0) {
            const ni = cur - 1;
            if (compId[ni] === 0 && !isWhiteBg(ni)) {
              compId[ni] = cid;
              queue[tail++] = ni;
            }
          }
          if (cx < workW - 1) {
            const ni = cur + 1;
            if (compId[ni] === 0 && !isWhiteBg(ni)) {
              compId[ni] = cid;
              queue[tail++] = ni;
            }
          }
          if (cy > 0) {
            const ni = cur - workW;
            if (compId[ni] === 0 && !isWhiteBg(ni)) {
              compId[ni] = cid;
              queue[tail++] = ni;
            }
          }
          if (cy < workH - 1) {
            const ni = cur + workW;
            if (compId[ni] === 0 && !isWhiteBg(ni)) {
              compId[ni] = cid;
              queue[tail++] = ni;
            }
          }
        }

        if (count >= 120) {
          comps.push({ id: cid, minX, maxX, minY, maxY, count });
        }
      }
    }

    // Take the 8 largest connected vendor figures and sort left-to-right (steps 1..8)
    const top8 = comps
      .sort((a, b) => b.count - a.count)
      .slice(0, 8)
      .sort((a, b) => (a.minX + a.maxX) - (b.minX + b.maxX));

    if (top8.length === 0) return new Array(8).fill(null);

    const outW = 108;
    const outH = 216;
    const frames: Array<HTMLCanvasElement | null> = [];

    for (let f = 0; f < top8.length; f++) {
      const c = top8[f];
      const cw = c.maxX - c.minX + 1;
      const ch = c.maxY - c.minY + 1;
      const offX = Math.round((outW - cw) * 0.5);
      // Anchor every pose's shoes to the exact same ground baseline (outH - 2)
      const offY = outH - 2 - ch;

      const canvas = document.createElement('canvas');
      canvas.width = outW;
      canvas.height = outH;
      const cctx = canvas.getContext('2d');
      if (!cctx) {
        frames.push(null);
        continue;
      }

      const outImg = cctx.createImageData(outW, outH);
      const od = outImg.data;
      const cid = c.id;

      // Copy ONLY pixels belonging to this figure's connected component (zero neighbor-arm overlap!)
      for (let sy = c.minY; sy <= c.maxY; sy++) {
        const dy = offY + (sy - c.minY);
        if (dy < 0 || dy >= outH) continue;
        for (let sx = c.minX; sx <= c.maxX; sx++) {
          const dx = offX + (sx - c.minX);
          if (dx < 0 || dx >= outW) continue;
          const sIdx = sy * workW + sx;
          if (compId[sIdx] !== cid) continue;

          const sp = sIdx * 4;
          const dp = (dy * outW + dx) * 4;
          const r = d[sp];
          const g = d[sp + 1];
          const b = d[sp + 2];

          // Soften light anti-aliased white fringe along the outer ink outline
          const touchesBg =
            (sx > 0 && compId[sIdx - 1] !== cid) ||
            (sx < workW - 1 && compId[sIdx + 1] !== cid) ||
            (sy > 0 && compId[sIdx - workW] !== cid) ||
            (sy < workH - 1 && compId[sIdx + workW] !== cid);

          od[dp] = r;
          od[dp + 1] = g;
          od[dp + 2] = b;
          if (touchesBg && r >= 185 && g >= 185 && b >= 185) {
            od[dp + 3] = Math.round(((235 - Math.min(235, (r + g + b) / 3)) / 50) * 180);
          } else {
            od[dp + 3] = 255;
          }
        }
      }

      // Restore opaque interior white pixels (shirt/towel/plate highlights enclosed inside the ink outline)
      const maskVis = new Uint8Array(outW * outH);
      const mQueue = new Int32Array(outW * outH);
      let mHead = 0;
      let mTail = 0;
      const enqEmpty = (ex: number, ey: number) => {
        if (ex < 0 || ex >= outW || ey < 0 || ey >= outH) return;
        const mi = ey * outW + ex;
        if (maskVis[mi] || od[mi * 4 + 3] > 0) return;
        maskVis[mi] = 1;
        mQueue[mTail++] = mi;
      };
      for (let x = 0; x < outW; x++) {
        enqEmpty(x, 0);
        enqEmpty(x, outH - 1);
      }
      for (let y = 0; y < outH; y++) {
        enqEmpty(0, y);
        enqEmpty(outW - 1, y);
      }
      while (mHead < mTail) {
        const cur = mQueue[mHead++];
        const ex = cur % outW;
        const ey = (cur - ex) / outW;
        enqEmpty(ex - 1, ey);
        enqEmpty(ex + 1, ey);
        enqEmpty(ex, ey - 1);
        enqEmpty(ex, ey + 1);
      }
      for (let dy = 0; dy < outH; dy++) {
        const sy = c.minY + (dy - offY);
        if (sy < 0 || sy >= workH) continue;
        for (let dx = 0; dx < outW; dx++) {
          const sx = c.minX + (dx - offX);
          if (sx < 0 || sx >= workW) continue;
          const mi = dy * outW + dx;
          if (!maskVis[mi] && od[mi * 4 + 3] === 0) {
            const sp = (sy * workW + sx) * 4;
            const dp = mi * 4;
            od[dp] = d[sp];
            od[dp + 1] = d[sp + 1];
            od[dp + 2] = d[sp + 2];
            od[dp + 3] = 255;
          }
        }
      }

      cctx.putImageData(outImg, 0, 0);
      frames.push(canvas);
    }

    return frames;
  } catch {
    return new Array(8).fill(null);
  }
}

function ensureStage4MarketStallSpritesLoaded(): void {
  if (stage4MarketStallLoading || typeof Image === 'undefined') return;
  stage4MarketStallLoading = true;

  const img = new Image();
  img.onload = () => {
    const extracted = extractStage4MarketStall8FSprites(img);
    if (extracted.some((f) => f !== null)) {
      stage4MarketStallFrames = extracted;
    } else {
      stage4MarketStallLoading = false;
    }
  };
  img.onerror = () => {
    stage4MarketStallLoading = false;
  };
  img.src = STAGE4_MARKET_STALL_8F_URL;
}

// Stage 4 Outdoor Asian Market — Illustrated "POP-MAN GYM" Storefront Backdrop (Dragon Fight)
const STAGE4_POPMAN_STOREFRONT_URL =
  '/assets/aistudio/Screenshot_20261215_173855_Google_af511779.jpg';

let stage4PopManStorefrontLoading = false;
let stage4PopManStorefrontSprite: HTMLCanvasElement | null = null;

function extractStage4PopManStorefrontSprite(
  img: HTMLImageElement
): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const nw = img.naturalWidth || 1080;
  const nh = img.naturalHeight || 2340;
  const sx = nw / 1080;
  const sy = nh / 2340;

  // Tight crop around the brick Pop-Man Gym storefront & cornice eaves (x=[40..1038], y=[530..1424])
  const srcX = 40 * sx;
  const srcY = 530 * sy;
  const srcW = 998 * sx;
  const srcH = 894 * sy;
  const outW = 360;
  const outH = Math.round(outW * (894 / 998));

  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const cctx = canvas.getContext('2d');
  if (!cctx) return null;

  cctx.imageSmoothingEnabled = true;
  cctx.drawImage(img, srcX, srcY, srcW, srcH, 0, 0, outW, outH);

  // Flood-fill remove the outer pure-black surround around the roof cornice and side edges
  // while preserving all dark brick mortar, window frames, and interior shadows intact.
  try {
    const imgData = cctx.getImageData(0, 0, outW, outH);
    const d = imgData.data;
    const total = outW * outH;
    const visited = new Uint8Array(total);
    const removed = new Uint8Array(total);
    const queue = new Int32Array(total);
    let head = 0;
    let tail = 0;

    const isOuterBlack = (idx: number): boolean => {
      const p = idx * 4;
      return d[p] <= 14 && d[p + 1] <= 14 && d[p + 2] <= 14;
    };

    const enqueue = (x: number, y: number): void => {
      if (x < 0 || x >= outW || y < 0 || y >= outH) return;
      const idx = y * outW + x;
      if (visited[idx]) return;
      if (isOuterBlack(idx)) {
        visited[idx] = 1;
        queue[tail++] = idx;
      }
    };

    for (let x = 0; x < outW; x++) {
      enqueue(x, 0);
      enqueue(x, outH - 1);
    }
    for (let y = 0; y < outH; y++) {
      enqueue(0, y);
      enqueue(outW - 1, y);
    }

    while (head < tail) {
      const idx = queue[head++];
      removed[idx] = 1;
      d[idx * 4 + 3] = 0;
      const x = idx % outW;
      const y = (idx - x) / outW;
      if (x > 0) enqueue(x - 1, y);
      if (x < outW - 1) enqueue(x + 1, y);
      if (y > 0) enqueue(x, y - 1);
      if (y < outH - 1) enqueue(x, y + 1);
    }

    // Soften 1px dark anti-aliased edge directly bordering removed black background
    for (let y = 1; y < outH - 1; y++) {
      for (let x = 1; x < outW - 1; x++) {
        const idx = y * outW + x;
        if (removed[idx]) continue;
        if (
          !removed[idx - 1] &&
          !removed[idx + 1] &&
          !removed[idx - outW] &&
          !removed[idx + outW]
        ) {
          continue;
        }
        const p = idx * 4;
        if (d[p] <= 24 && d[p + 1] <= 24 && d[p + 2] <= 24) {
          d[p + 3] = Math.round(d[p + 3] * 0.4);
        }
      }
    }

    cctx.putImageData(imgData, 0, 0);
  } catch {
    // Fallback to opaque cropped storefront if canvas readback fails
  }

  return canvas;
}

function ensureStage4PopManStorefrontLoaded(): void {
  if (stage4PopManStorefrontLoading || typeof Image === 'undefined') return;
  stage4PopManStorefrontLoading = true;

  const img = new Image();
  img.onload = () => {
    stage4PopManStorefrontSprite = extractStage4PopManStorefrontSprite(img);
  };
  img.onerror = () => {
    stage4PopManStorefrontLoading = false;
  };
  img.src = STAGE4_POPMAN_STOREFRONT_URL;
}

// Stage 4 Asian Market 8-frame animated hanging red & gold lantern garland (4 cols x 2 rows on black)
const STAGE4_LANTERN_GARLAND_8F_URL =
  '/assets/aistudio/Screenshot_20261215_182648_Google_d178c978.jpg';
let stage4LanternGarlandLoading = false;
let stage4LanternGarlandFrames: Array<HTMLCanvasElement | null> = new Array(8).fill(null);

function extractStage4LanternGarland8FSprites(
  img: HTMLImageElement
): Array<HTMLCanvasElement | null> {
  if (typeof document === 'undefined' || !isDrawableImage(img)) {
    return new Array(8).fill(null);
  }
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  // Pixel-verified 4x2 frame interior bounds on 1080x2340 sheet (excludes all grey frame borders)
  const colBounds: Array<[number, number]> = [
    [0.0213, 0.2426],
    [0.2657, 0.4880],
    [0.5111, 0.7333],
    [0.7556, 0.9778],
  ];
  const rowBounds: Array<[number, number]> = [
    [0.2624, 0.2846],
    [0.4312, 0.4534],
  ];

  const outW = 240;
  const outH = 52;
  const frames: Array<HTMLCanvasElement | null> = [];

  for (let r = 0; r < rowBounds.length; r++) {
    const [ry0, ry1] = rowBounds[r];
    const sy = Math.round(ry0 * nh);
    const sh = Math.max(12, Math.round((ry1 - ry0) * nh));

    for (let c = 0; c < colBounds.length; c++) {
      const [rx0, rx1] = colBounds[c];
      const sx = Math.round(rx0 * nw);
      const sw = Math.max(24, Math.round((rx1 - rx0) * nw));

      const canvas = document.createElement('canvas');
      canvas.width = outW;
      canvas.height = outH;
      const cctx = canvas.getContext('2d');
      if (!cctx) {
        frames.push(null);
        continue;
      }
      cctx.imageSmoothingEnabled = true;
      cctx.imageSmoothingQuality = 'high';
      cctx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH);

      try {
        const imgData = cctx.getImageData(0, 0, outW, outH);
        const d = imgData.data;
        const cordZoneY = Math.round(outH * 0.36);

        for (let y = 0; y < outH; y++) {
          for (let x = 0; x < outW; x++) {
            const p = (y * outW + x) * 4;
            const red = d[p];
            const grn = d[p + 1];
            const blu = d[p + 2];
            const maxC = Math.max(red, grn, blu);

            if (maxC <= 11) {
              d[p + 3] = 0;
              continue;
            }

            const warmth = red - blu;
            if (warmth >= 12) {
              // Glowing crimson / gold lantern body & soft warm halo (un-premultiply black cleanly)
              if (maxC >= 64) {
                d[p + 3] = 255;
              } else {
                const t = (maxC - 11) / 53;
                const alpha = Math.min(255, Math.round(t * 245));
                const boost = Math.min(2.1, 1 / Math.max(0.45, t));
                d[p] = Math.min(255, Math.round(red * boost));
                d[p + 1] = Math.min(255, Math.round(grn * boost));
                d[p + 2] = Math.min(255, Math.round(blu * boost * 0.85));
                d[p + 3] = alpha;
              }
            } else if (y <= cordZoneY && maxC >= 16) {
              // Crisp dark hanging wire cord along top of the garland
              const t = Math.min(1, (maxC - 14) / 34);
              d[p] = 28;
              d[p + 1] = 22;
              d[p + 2] = 20;
              d[p + 3] = Math.round(t * 215);
            } else {
              // Dark neutral backdrop noise -> transparent
              d[p + 3] = 0;
            }
          }
        }
        cctx.putImageData(imgData, 0, 0);
      } catch {
        // Ignore readback error
      }

      frames.push(canvas);
    }
  }

  return frames;
}

function ensureStage4LanternGarlandSpritesLoaded(): void {
  if (stage4LanternGarlandLoading || typeof Image === 'undefined') return;
  stage4LanternGarlandLoading = true;

  const img = new Image();
  img.onload = () => {
    const extracted = extractStage4LanternGarland8FSprites(img);
    if (extracted.some((f) => f !== null)) {
      stage4LanternGarlandFrames = extracted;
    } else {
      stage4LanternGarlandLoading = false;
    }
  };
  img.onerror = () => {
    stage4LanternGarlandLoading = false;
  };
  img.src = STAGE4_LANTERN_GARLAND_8F_URL;
}



function getStage4PopManRingRect(
  ringLeftSX: number,
  ringRightSX: number,
  metrics: ViewportMetrics
): {
  x: number;
  y: number;
  w: number;
  h: number;
  frontLeft: number;
  frontRight: number;
  matTop: number;
  matBottom: number;
} {
  const { laneTop, laneHeight } = metrics;
  const frontLeft = ringLeftSX - 2;
  const frontRight = ringRightSX + 2;
  const matTop = laneTop + 2;
  const matBottom = laneTop + laneHeight - 11;
  const matH = Math.max(48, matBottom - matTop);

  // Inside locked 510x356 ring quadrant:
  // Playable crimson sun canvas spans relY 71/356 (0.1994) .. 300/356 (0.8427) (span 0.6433).
  // Because of 3D trapezoid perspective, the narrowest back inner mat spans relX 0.173..0.827 (~0.654 of width),
  // so stretching dstW by / 0.64 ensures fighters stay cleanly inside the ropes from back to front!
  const dstH = Math.round(matH / 0.6433);
  const dstY = Math.round(matTop - dstH * 0.1994);
  const dstW = Math.round(Math.max(48, frontRight - frontLeft) / 0.64);
  const dstX = Math.round((frontLeft + frontRight) * 0.5 - dstW * 0.5);
  return {
    x: dstX,
    y: dstY,
    w: dstW,
    h: dstH,
    frontLeft,
    frontRight,
    matTop,
    matBottom,
  };
}

// =========================================================================
// Stage 3 Hitman's Boxing Gym — Complete Illustrated Sprite Suite (7 sheets!)
// =========================================================================
const STAGE3_HITMAN_WALLS_4F_URL =
  '/assets/aistudio/Screenshot_20261214_180719_Google_0341c43d.jpg';
const STAGE3_HITMAN_RING_4F_URL =
  '/assets/aistudio/Screenshot_20261214_175807_Google_af2f6f3a.jpg';
const STAGE3_HITMAN_BAG_BOXER_8F_URL =
  '/assets/aistudio/Screenshot_20261214_180506_Google_694408f3.jpg';
const STAGE3_HITMAN_RED_BAG_4F_URL =
  '/assets/aistudio/Screenshot_20261214_180326_Google_e7dcafb6.jpg';
const STAGE3_HITMAN_BLACK_BAG_4F_URL =
  '/assets/aistudio/Screenshot_20261214_180335_Google_76a1922e.jpg';
const STAGE3_HITMAN_JUMP_ROPE_4F_URL =
  '/assets/aistudio/Screenshot_20261214_180605_Google_c319467a.jpg';
const STAGE3_HITMAN_SHADOWBOX_6F_URL =
  '/assets/aistudio/Screenshot_20261214_180647_Google_81fb2f8b.jpg';

let stage3HitmanGymSpritesLoaded = false;
let stage3HitmanWallTopSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let stage3HitmanFloorSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let stage3HitmanRingBackSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let stage3HitmanRingFrontSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let stage3HitmanRedBagSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let stage3HitmanBlackBagSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let stage3HitmanBagBoxerSprites: Array<HTMLCanvasElement | null> = Array(8).fill(null);
let stage3HitmanJumpRopeSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let stage3HitmanShadowboxSprites: Array<HTMLCanvasElement | null> = Array(6).fill(null);

// Synchronized dramatic Hitman Gym lighting cadence:
// 0 = Dim industrial steel & brick, 1 = Warm amber overhead glow,
// 2 = Bright gym floodlights, 3 = Intense crimson-red spotlight surge!
function getHitmanGymLightLevel(time: number): 0 | 1 | 2 | 3 {
  const cyc = ((time % 8.4) + 8.4) % 8.4;
  if (cyc < 1.55) return 1;
  if (cyc < 1.72) return 2;
  if (cyc < 1.88) return 1;
  if (cyc < 3.4) return 2;
  if (cyc < 3.58) return 3;
  if (cyc < 3.74) return 2;
  if (cyc < 5.25) return 3;
  if (cyc < 5.45) return 2;
  if (cyc < 5.62) return 1;
  if (cyc < 6.35) return 0;
  if (cyc < 6.52) return 1;
  if (cyc < 6.66) return 0;
  if (cyc < 7.55) return 2;
  return 3;
}

// Clean flood-fill removal of pure-black studio backdrop plus enclosed pure-black interior gaps
// (rope gaps, jump-rope arc interior, gaps between legs/arms/chains) while keeping dark outlines & bags intact.
function clearBlackSpriteBackdrop(
  canvas: HTMLCanvasElement,
  edgeTol: number,
  interiorHoleMinArea: number,
  extraSeeds: Array<[number, number]> = []
): Uint8Array | null {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const w = canvas.width;
  const h = canvas.height;
  let imgData: ImageData;
  try {
    imgData = ctx.getImageData(0, 0, w, h);
  } catch {
    return null;
  }
  const d = imgData.data;
  const total = w * h;
  const visited = new Uint8Array(total);
  const removed = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isEdgeBlack = (idx: number): boolean => {
    const p = idx * 4;
    return d[p] <= edgeTol && d[p + 1] <= edgeTol && d[p + 2] <= edgeTol;
  };

  const enqueue = (x: number, y: number): void => {
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const idx = y * w + x;
    if (visited[idx]) return;
    if (isEdgeBlack(idx)) {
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
  for (const [sx, sy] of extraSeeds) {
    enqueue(sx, sy);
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

  // Remove enclosed pure-black pockets (e.g., inside jump rope, between legs/arms, between ring ropes)
  if (interiorHoleMinArea > 0) {
    const holeVisited = new Uint8Array(total);
    const compBuf = new Int32Array(total);
    const isPureBlack = (idx: number): boolean => {
      const p = idx * 4;
      return d[p] <= 6 && d[p + 1] <= 6 && d[p + 2] <= 6;
    };
    for (let start = 0; start < total; start++) {
      if (removed[start] || holeVisited[start] || !isPureBlack(start)) continue;
      let cHead = 0;
      let cTail = 0;
      holeVisited[start] = 1;
      compBuf[cTail++] = start;
      while (cHead < cTail) {
        const cur = compBuf[cHead++];
        const cx = cur % w;
        const cy = (cur - cx) / w;
        if (cx > 0) {
          const n = cur - 1;
          if (!removed[n] && !holeVisited[n] && isPureBlack(n)) {
            holeVisited[n] = 1;
            compBuf[cTail++] = n;
          }
        }
        if (cx < w - 1) {
          const n = cur + 1;
          if (!removed[n] && !holeVisited[n] && isPureBlack(n)) {
            holeVisited[n] = 1;
            compBuf[cTail++] = n;
          }
        }
        if (cy > 0) {
          const n = cur - w;
          if (!removed[n] && !holeVisited[n] && isPureBlack(n)) {
            holeVisited[n] = 1;
            compBuf[cTail++] = n;
          }
        }
        if (cy < h - 1) {
          const n = cur + w;
          if (!removed[n] && !holeVisited[n] && isPureBlack(n)) {
            holeVisited[n] = 1;
            compBuf[cTail++] = n;
          }
        }
      }
      if (cTail >= interiorHoleMinArea) {
        for (let k = 0; k < cTail; k++) {
          const idx = compBuf[k];
          removed[idx] = 1;
          d[idx * 4 + 3] = 0;
        }
      }
    }
  }

  // Single-pass dark fringe cleanup on pixels bordering cleared backdrop
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const idx = y * w + x;
      if (removed[idx]) continue;
      if (
        !removed[idx - 1] &&
        !removed[idx + 1] &&
        !removed[idx - w] &&
        !removed[idx + w]
      ) {
        continue;
      }
      const p = idx * 4;
      const lum = Math.max(d[p], d[p + 1], d[p + 2]);
      if (lum <= edgeTol + 10) {
        d[p + 3] = Math.round(d[p + 3] * Math.min(1, lum / (edgeTol + 18)));
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
  const alphaMask = new Uint8Array(total);
  for (let i = 0; i < total; i++) {
    alphaMask[i] = d[i * 4 + 3];
  }
  return alphaMask;
}

function extractStage3HitmanWall4FSprites(src: HTMLImageElement): void {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // 2x2 locked brick-and-steel Hitman Boxing Gym panels in 1080x2340 sheet
  // Upper wall spans relY 0..412; concrete floor with synced light pools spans relY 410..552.
  const panels: Array<[number, number]> = [
    [22, 408],
    [548, 408],
    [22, 976],
    [548, 976],
  ];
  const pW = 510;
  const wallH = 414;
  const floorYOff = 410;
  const floorH = 142;

  const outWallW = 460;
  const outWallH = 372;
  const outFloorW = 460;
  const outFloorH = 132;

  const nextWalls: Array<HTMLCanvasElement | null> = [];
  const nextFloors: Array<HTMLCanvasElement | null> = [];

  for (const [px, py] of panels) {
    const wc = document.createElement('canvas');
    wc.width = outWallW;
    wc.height = outWallH;
    const wctx = wc.getContext('2d');
    if (wctx) {
      wctx.imageSmoothingEnabled = true;
      wctx.imageSmoothingQuality = 'high';
      try {
        wctx.drawImage(
          src,
          Math.round((px / 1080) * nw),
          Math.round((py / 2340) * nh),
          Math.round((pW / 1080) * nw),
          Math.round((wallH / 2340) * nh),
          0,
          0,
          outWallW,
          outWallH
        );
        nextWalls.push(wc);
      } catch {
        nextWalls.push(null);
      }
    } else {
      nextWalls.push(null);
    }

    const fc = document.createElement('canvas');
    fc.width = outFloorW;
    fc.height = outFloorH;
    const fctx = fc.getContext('2d');
    if (fctx) {
      fctx.imageSmoothingEnabled = true;
      fctx.imageSmoothingQuality = 'high';
      try {
        fctx.drawImage(
          src,
          Math.round((px / 1080) * nw),
          Math.round(((py + floorYOff) / 2340) * nh),
          Math.round((pW / 1080) * nw),
          Math.round((floorH / 2340) * nh),
          0,
          0,
          outFloorW,
          outFloorH
        );
        nextFloors.push(fc);
      } catch {
        nextFloors.push(null);
      }
    } else {
      nextFloors.push(null);
    }
  }

  stage3HitmanWallTopSprites = nextWalls;
  stage3HitmanFloorSprites = nextFloors;
}

function extractStage3HitmanRing4FSprites(src: HTMLImageElement): void {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // 2x2 locked Hitman Boxing ring quadrants in 1080x2340 sheet (0px frame-to-frame shift!)
  const quads: Array<[number, number]> = [
    [17, 563],
    [557, 563],
    [17, 1034],
    [557, 1034],
  ];
  const qW = 505;
  const qH = 367;
  const outW = 480;
  const outH = 349;
  const pad = 2;
  const rw = outW + pad * 2;
  const rh = outH + pad * 2;

  const mapX = (rx: number) => Math.round(pad + (rx / qW) * outW);
  const mapY = (ry: number) => Math.round(pad + (ry / qH) * outH);

  const rawFrames: HTMLCanvasElement[] = [];
  for (const [qx, qy] of quads) {
    const c = document.createElement('canvas');
    c.width = rw;
    c.height = rh;
    const cctx = c.getContext('2d');
    if (!cctx) return;
    cctx.imageSmoothingEnabled = true;
    cctx.imageSmoothingQuality = 'high';
    cctx.fillStyle = '#000000';
    cctx.fillRect(0, 0, rw, rh);
    try {
      cctx.drawImage(
        src,
        Math.round((qx / 1080) * nw),
        Math.round((qy / 2340) * nh),
        Math.round((qW / 1080) * nw),
        Math.round((qH / 2340) * nh),
        pad,
        pad,
        outW,
        outH
      );
    } catch {
      return;
    }
    rawFrames.push(c);
  }

  // Build ONE crisp shared alpha silhouette mask from Frame 2 (Bright Warm Canvas)
  // so dark pleated skirt and posts remain solid across all 4 frames while back/side rope gaps clear cleanly!
  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = rw;
  maskCanvas.height = rh;
  const mctx = maskCanvas.getContext('2d');
  if (!mctx) return;
  mctx.drawImage(rawFrames[2], 0, 0);

  const ropeGapSeeds: Array<[number, number]> = [
    // Back horizontal rope gaps across left, center, and right bays
    [mapX(140), mapY(26)],
    [mapX(252), mapY(26)],
    [mapX(364), mapY(26)],
    [mapX(140), mapY(39)],
    [mapX(252), mapY(39)],
    [mapX(364), mapY(39)],
    [mapX(140), mapY(53)],
    [mapX(252), mapY(53)],
    [mapX(364), mapY(53)],
    [mapX(140), mapY(64)],
    [mapX(252), mapY(64)],
    [mapX(364), mapY(64)],
  ];
  const sharedAlphaMask = clearBlackSpriteBackdrop(
    maskCanvas,
    13,
    40,
    ropeGapSeeds
  );
  if (!sharedAlphaMask) return;

  // Front 4 horizontal ropes, 2 vertical spacers, corner pads & pleated black skirt bounds (in 505x367 coords)
  const ropeBands: Array<[number, number]> = [
    [mapY(242), mapY(250)],
    [mapY(256), mapY(263)],
    [mapY(269), mapY(276)],
    [mapY(282), mapY(290)],
  ];
  const ropeLeftX = mapX(46);
  const ropeRightX = mapX(458);
  const spacerTopY = mapY(242);
  const spacerBotY = mapY(290);
  const spacerBands: Array<[number, number]> = [
    [mapX(174), mapX(183)],
    [mapX(321), mapX(331)],
  ];
  const skirtTopY = mapY(306);
  const cornerPostTopY = mapY(205);
  const leftPostInnerX = mapX(54);
  const rightPostInnerX = mapX(450);

  const nextBacks: Array<HTMLCanvasElement | null> = [null, null, null, null];
  const nextFronts: Array<HTMLCanvasElement | null> = [null, null, null, null];

  for (let fi = 0; fi < 4; fi++) {
    const backCanvas = document.createElement('canvas');
    backCanvas.width = rw;
    backCanvas.height = rh;
    const bctx = backCanvas.getContext('2d');
    const frontCanvas = document.createElement('canvas');
    frontCanvas.width = rw;
    frontCanvas.height = rh;
    const frctx = frontCanvas.getContext('2d');
    if (!bctx || !frctx) continue;

    bctx.drawImage(rawFrames[fi], 0, 0);
    frctx.drawImage(rawFrames[fi], 0, 0);

    try {
      const bImg = bctx.getImageData(0, 0, rw, rh);
      const frImg = frctx.getImageData(0, 0, rw, rh);
      const bd = bImg.data;
      const fd = frImg.data;

      for (let i = 0; i < rw * rh; i++) {
        const a = sharedAlphaMask[i];
        bd[i * 4 + 3] = a;
        fd[i * 4 + 3] = a;
      }

      // Heal the 4 front horizontal ropes & 2 vertical spacers on the back sprite so fighters stand on clean canvas
      for (const [ryTop, ryBot] of ropeBands) {
        const sampleTop = Math.max(pad, ryTop - 2);
        const sampleBot = Math.min(rh - pad - 1, ryBot + 2);
        const span = Math.max(1, ryBot - ryTop);
        for (let x = ropeLeftX; x <= ropeRightX; x++) {
          const pTop = (sampleTop * rw + x) * 4;
          const pBot = (sampleBot * rw + x) * 4;
          for (let y = ryTop; y <= ryBot; y++) {
            const t = (y - ryTop) / span;
            const dst = (y * rw + x) * 4;
            bd[dst] = Math.round(bd[pTop] * (1 - t) + bd[pBot] * t);
            bd[dst + 1] = Math.round(bd[pTop + 1] * (1 - t) + bd[pBot + 1] * t);
            bd[dst + 2] = Math.round(bd[pTop + 2] * (1 - t) + bd[pBot + 2] * t);
            bd[dst + 3] = 255;
          }
        }
      }
      for (const [sxLeft, sxRight] of spacerBands) {
        const sampleLeft = Math.max(pad, sxLeft - 2);
        const sampleRight = Math.min(rw - pad - 1, sxRight + 2);
        const span = Math.max(1, sxRight - sxLeft);
        for (let y = spacerTopY; y <= spacerBotY; y++) {
          const pLeft = (y * rw + sampleLeft) * 4;
          const pRight = (y * rw + sampleRight) * 4;
          for (let x = sxLeft; x <= sxRight; x++) {
            const t = (x - sxLeft) / span;
            const dst = (y * rw + x) * 4;
            bd[dst] = Math.round(bd[pLeft] * (1 - t) + bd[pRight] * t);
            bd[dst + 1] = Math.round(bd[pLeft + 1] * (1 - t) + bd[pRight + 1] * t);
            bd[dst + 2] = Math.round(bd[pLeft + 2] * (1 - t) + bd[pRight + 2] * t);
            bd[dst + 3] = 255;
          }
        }
      }
      bctx.putImageData(bImg, 0, 0);

      // Front sprite keeps ONLY front skirt, 4 front ropes, 2 vertical spacers, and front-left / front-right corner posts
      for (let y = 0; y < rh; y++) {
        const inSkirt = y >= skirtTopY;
        const inRopeBand = ropeBands.some(([ryTop, ryBot]) => y >= ryTop && y <= ryBot);
        const inSpacerY = y >= spacerTopY && y <= spacerBotY;
        const inCornerY = y >= cornerPostTopY;
        for (let x = 0; x < rw; x++) {
          const inFrontRope = inRopeBand && x >= ropeLeftX - 4 && x <= ropeRightX + 4;
          const inFrontSpacer =
            inSpacerY && spacerBands.some(([sxL, sxR]) => x >= sxL && x <= sxR);
          const inFrontCorner =
            inCornerY && (x <= leftPostInnerX || x >= rightPostInnerX);
          if (!(inSkirt || inFrontRope || inFrontSpacer || inFrontCorner)) {
            fd[(y * rw + x) * 4 + 3] = 0;
          }
        }
      }
      frctx.putImageData(frImg, 0, 0);

      nextBacks[fi] = backCanvas;
      nextFronts[fi] = frontCanvas;
    } catch {
      nextBacks[fi] = rawFrames[fi];
      nextFronts[fi] = null;
    }
  }

  stage3HitmanRingBackSprites = nextBacks;
  stage3HitmanRingFrontSprites = nextFronts;
}

function extractStage3HitmanBlackFrames(
  src: HTMLImageElement,
  frames: Array<{ sx: number; sy: number; sw: number; sh: number }>,
  outW: number,
  outH: number,
  edgeTol = 14,
  interiorHoleMinArea = 28
): Array<HTMLCanvasElement | null> {
  if (typeof document === 'undefined' || !isDrawableImage(src)) {
    return frames.map(() => null);
  }
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;
  return frames.map(({ sx, sy, sw, sh }) => {
    const c = document.createElement('canvas');
    c.width = outW;
    c.height = outH;
    const ctx = c.getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, outW, outH);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    const clampedX = Math.max(0, sx);
    const clampedY = Math.max(0, sy);
    const clippedLeft = clampedX - sx;
    const clippedTop = clampedY - sy;
    const availW = Math.min(sw - clippedLeft, 1080 - clampedX);
    const availH = Math.min(sh - clippedTop, 2340 - clampedY);
    if (availW <= 0 || availH <= 0) return null;
    try {
      ctx.drawImage(
        src,
        Math.round((clampedX / 1080) * nw),
        Math.round((clampedY / 2340) * nh),
        Math.round((availW / 1080) * nw),
        Math.round((availH / 2340) * nh),
        Math.round((clippedLeft / sw) * outW),
        Math.round((clippedTop / sh) * outH),
        Math.round((availW / sw) * outW),
        Math.round((availH / sh) * outH)
      );
    } catch {
      return null;
    }
    clearBlackSpriteBackdrop(c, edgeTol, interiorHoleMinArea);
    return c;
  });
}

function ensureStage3HitmanGymSpritesLoaded(): void {
  if (typeof Image === 'undefined') return;
  stage3HitmanGymSpritesLoaded = true;

  // Priority 0: Core gym walls + boxing ring
  loadRetriableSheet('s3_walls', STAGE3_HITMAN_WALLS_4F_URL, (wallImg) => {
    extractStage3HitmanWall4FSprites(wallImg);
  });

  loadRetriableSheet('s3_ring', STAGE3_HITMAN_RING_4F_URL, (ringImg) => {
    extractStage3HitmanRing4FSprites(ringImg);
  });

  // Priority 1 (staggered): Heavy bags + training boxers
  const bagBracketCenters = [162, 405, 656, 945];
  const longBagFrames = bagBracketCenters.map((cx) => ({
    sx: cx - 134,
    sy: 696,
    sw: 268,
    sh: 540,
  }));

  loadRetriableSheet(
    's3_redbag',
    STAGE3_HITMAN_RED_BAG_4F_URL,
    (redBagImg) => {
      stage3HitmanRedBagSprites = extractStage3HitmanBlackFrames(
        redBagImg,
        longBagFrames,
        96,
        194,
        14,
        8
      );
    },
    100
  );

  loadRetriableSheet(
    's3_blackbag',
    STAGE3_HITMAN_BLACK_BAG_4F_URL,
    (blackBagImg) => {
      stage3HitmanBlackBagSprites = extractStage3HitmanBlackFrames(
        blackBagImg,
        longBagFrames,
        96,
        194,
        12,
        14
      );
    },
    140
  );

  loadRetriableSheet(
    's3_bagboxer',
    STAGE3_HITMAN_BAG_BOXER_8F_URL,
    (bagBoxerImg) => {
      const colBracketCenters = [154, 424, 694, 964];
      const rowTops = [676, 980];
      const frames: Array<{ sx: number; sy: number; sw: number; sh: number }> = [];
      for (const ry of rowTops) {
        for (const cx of colBracketCenters) {
          frames.push({
            sx: cx - 122,
            sy: ry,
            sw: 204,
            sh: 280,
          });
        }
      }
      stage3HitmanBagBoxerSprites = extractStage3HitmanBlackFrames(
        bagBoxerImg,
        frames,
        118,
        162,
        14,
        20
      );
    },
    180
  );

  loadRetriableSheet(
    's3_jumprope',
    STAGE3_HITMAN_JUMP_ROPE_4F_URL,
    (jumpRopeImg) => {
      const waistCenters = [135, 405, 675, 945];
      const frames = waistCenters.map((cx) => ({
        sx: cx - 128,
        sy: 724,
        sw: 256,
        sh: 492,
      }));
      stage3HitmanJumpRopeSprites = extractStage3HitmanBlackFrames(
        jumpRopeImg,
        frames,
        104,
        200,
        14,
        24
      );
    },
    220
  );

  loadRetriableSheet(
    's3_shadowbox',
    STAGE3_HITMAN_SHADOWBOX_6F_URL,
    (shadowImg) => {
      const frames = [
        { sx: 175 - 102, sy: 688, sw: 252, sh: 268 },
        { sx: 522 - 102, sy: 688, sw: 252, sh: 268 },
        { sx: 884 - 102, sy: 688, sw: 252, sh: 268 },
        { sx: 171 - 102, sy: 988, sw: 252, sh: 270 },
        { sx: 537 - 102, sy: 988, sw: 252, sh: 270 },
        { sx: 895 - 102, sy: 988, sw: 252, sh: 270 },
      ];
      stage3HitmanShadowboxSprites = extractStage3HitmanBlackFrames(
        shadowImg,
        frames,
        128,
        138,
        14,
        24
      );
    },
    260
  );
}

function getStage3HitmanRingRect(
  ringLeftSX: number,
  ringRightSX: number,
  metrics: ViewportMetrics
): {
  x: number;
  y: number;
  w: number;
  h: number;
  frontLeft: number;
  frontRight: number;
  matTop: number;
  matBottom: number;
} {
  const { laneTop, laneHeight } = metrics;
  const frontLeft = ringLeftSX - 2;
  const frontRight = ringRightSX + 2;
  const matTop = laneTop + 2;
  const matBottom = laneTop + laneHeight - 10;
  const matH = Math.max(48, matBottom - matTop);

  // Inside locked 505x367 Hitman ring quadrant:
  // Playable "HITMAN BOXING" canvas spans relY 72/367 (0.1962) .. 308/367 (0.8392) (span 0.6430).
  // Back inner canvas spans relX 56..432 (0.7445 of width), so dividing by 0.70 ensures fighters stay
  // cleanly inside the ropes from back to front while keeping the entire ring richly proportioned!
  const dstH = Math.round(matH / 0.643);
  const dstY = Math.round(matTop - dstH * 0.1962);
  const dstW = Math.round(Math.max(48, frontRight - frontLeft) / 0.70);
  const dstX = Math.round((frontLeft + frontRight) * 0.5 - dstW * 0.5);
  return {
    x: dstX,
    y: dstY,
    w: dstW,
    h: dstH,
    frontLeft,
    frontRight,
    matTop,
    matBottom,
  };
}

// =========================================================================
// Stage 2 Stone Hands' LA FORJA Boxing Gym custom sprite assets (5 sprite sheets)
// =========================================================================
const STAGE2_LA_FORJA_GYM_URL =
  '/assets/aistudio/Screenshot_20261214_190614_Google_b07f0fd8.jpg';
const STAGE2_LA_FORJA_RING_URL =
  '/assets/aistudio/Screenshot_20261214_190256_Google_57d0d1e9.jpg';
const STAGE2_LA_FORJA_BAGS_URL =
  '/assets/aistudio/Screenshot_20261214_190241_Google_b4531600.jpg';
const STAGE2_LA_FORJA_SHADOWBOX_URL =
  '/assets/aistudio/Screenshot_20261214_190040_Google_35ee0acb.jpg';
const STAGE2_LA_FORJA_PADS_URL =
  '/assets/aistudio/Screenshot_20261214_185913_Google_38bed0da.jpg';

let stage2LaForjaWallSprite: HTMLCanvasElement | null = null;
let stage2LaForjaFloorSprite: HTMLCanvasElement | null = null;
let stage2LaForjaRingBackSprite: HTMLCanvasElement | null = null;
let stage2LaForjaRingFrontSprite: HTMLCanvasElement | null = null;
// 3 styles (0 = Mexican flag, 1 = Aztec brown leather, 2 = Red & Black LA FORJA) x 4 swing frames
let stage2LaForjaBagSprites: Array<Array<HTMLCanvasElement | null>> = [
  [null, null, null, null],
  [null, null, null, null],
  [null, null, null, null],
];
let stage2LaForjaShadowboxSprites: Array<HTMLCanvasElement | null> = [
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
];
let stage2LaForjaPadsSprites: Array<HTMLCanvasElement | null> = [
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
];
type Stage2LaForjaSheetKey = 'gym' | 'ring' | 'bags' | 'shadow' | 'pads';
interface Stage2LaForjaSheetState {
  status: 'idle' | 'loading' | 'loaded';
  retries: number;
  nextRetryAt: number;
}
const stage2LaForjaSheetStates: Record<
  Stage2LaForjaSheetKey,
  Stage2LaForjaSheetState
> = {
  gym: { status: 'idle', retries: 0, nextRetryAt: 0 },
  ring: { status: 'idle', retries: 0, nextRetryAt: 0 },
  bags: { status: 'idle', retries: 0, nextRetryAt: 0 },
  shadow: { status: 'idle', retries: 0, nextRetryAt: 0 },
  pads: { status: 'idle', retries: 0, nextRetryAt: 0 },
};
let stage2LaForjaSecondaryScheduled = false;

// Perimeter flood-fill removal for pure-white studio backdrops (preserves outlined white fabric like
// the trainer's tracksuit, white trunks, and Mexican flag stripe) with crisp light-halo de-fringing.
function clearWhiteSpriteBackdrop(
  canvas: HTMLCanvasElement,
  edgeTol = 22,
  interiorPureWhiteMinArea = 0,
  interiorPureWhiteThresh = 246
): void {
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
  const minVal = 255 - edgeTol;

  const isEdgeWhite = (idx: number): boolean => {
    const p = idx * 4;
    return d[p] >= minVal && d[p + 1] >= minVal && d[p + 2] >= minVal;
  };

  const enqueue = (x: number, y: number): void => {
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const idx = y * w + x;
    if (visited[idx]) return;
    if (isEdgeWhite(idx)) {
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

  // Optional enclosed pure-white gap removal (safe for heavy-bag chains where white stripe is <= 205)
  if (interiorPureWhiteMinArea > 0) {
    const holeVisited = new Uint8Array(total);
    const compBuf = new Int32Array(total);
    const isPureWhite = (idx: number): boolean => {
      const p = idx * 4;
      return (
        d[p] >= interiorPureWhiteThresh &&
        d[p + 1] >= interiorPureWhiteThresh &&
        d[p + 2] >= interiorPureWhiteThresh
      );
    };
    for (let start = 0; start < total; start++) {
      if (removed[start] || holeVisited[start] || !isPureWhite(start)) continue;
      let cHead = 0;
      let cTail = 0;
      holeVisited[start] = 1;
      compBuf[cTail++] = start;
      while (cHead < cTail) {
        const cur = compBuf[cHead++];
        const cx = cur % w;
        const cy = (cur - cx) / w;
        if (cx > 0) {
          const n = cur - 1;
          if (!removed[n] && !holeVisited[n] && isPureWhite(n)) {
            holeVisited[n] = 1;
            compBuf[cTail++] = n;
          }
        }
        if (cx < w - 1) {
          const n = cur + 1;
          if (!removed[n] && !holeVisited[n] && isPureWhite(n)) {
            holeVisited[n] = 1;
            compBuf[cTail++] = n;
          }
        }
        if (cy > 0) {
          const n = cur - w;
          if (!removed[n] && !holeVisited[n] && isPureWhite(n)) {
            holeVisited[n] = 1;
            compBuf[cTail++] = n;
          }
        }
        if (cy < h - 1) {
          const n = cur + w;
          if (!removed[n] && !holeVisited[n] && isPureWhite(n)) {
            holeVisited[n] = 1;
            compBuf[cTail++] = n;
          }
        }
      }
      if (cTail >= interiorPureWhiteMinArea) {
        for (let k = 0; k < cTail; k++) {
          const idx = compBuf[k];
          removed[idx] = 1;
          d[idx * 4 + 3] = 0;
        }
      }
    }
  }

  // Crisp single-pass bright fringe attenuation along cleared silhouette edges
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const idx = y * w + x;
      if (removed[idx]) continue;
      if (
        !removed[idx - 1] &&
        !removed[idx + 1] &&
        !removed[idx - w] &&
        !removed[idx + w]
      ) {
        continue;
      }
      const p = idx * 4;
      const r = d[p];
      const g = d[p + 1];
      const b = d[p + 2];
      const hi = Math.max(r, g, b);
      const lo = Math.min(r, g, b);
      if (lo >= 198 && hi - lo <= 26) {
        const factor = Math.max(0, Math.min(1, (250 - lo) / 56));
        d[p + 3] = Math.round(d[p + 3] * factor);
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
}

function extractStage2LaForjaGymBackdrop(src: HTMLImageElement): boolean {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return false;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // Artwork spans x = 0..1080, y = 722..1332 on 1080x2340.
  // Split cleanly at the wooden baseboard seam (y = 1068..1070) so wooden posts align seamlessly!
  const wallCanvas = document.createElement('canvas');
  wallCanvas.width = 480;
  wallCanvas.height = 154;
  const wctx = wallCanvas.getContext('2d');
  if (wctx) {
    wctx.imageSmoothingEnabled = true;
    wctx.imageSmoothingQuality = 'high';
    try {
      wctx.drawImage(
        src,
        0,
        Math.round((722 / 2340) * nh),
        nw,
        Math.round((348 / 2340) * nh),
        0,
        0,
        wallCanvas.width,
        wallCanvas.height
      );
      stage2LaForjaWallSprite = wallCanvas;
    } catch {
      stage2LaForjaWallSprite = null;
    }
  }

  const floorCanvas = document.createElement('canvas');
  floorCanvas.width = 480;
  floorCanvas.height = 118;
  const fctx = floorCanvas.getContext('2d');
  if (fctx) {
    fctx.imageSmoothingEnabled = true;
    fctx.imageSmoothingQuality = 'high';
    try {
      fctx.drawImage(
        src,
        0,
        Math.round((1066 / 2340) * nh),
        nw,
        Math.round((266 / 2340) * nh),
        0,
        0,
        floorCanvas.width,
        floorCanvas.height
      );
      stage2LaForjaFloorSprite = floorCanvas;
    } catch {
      stage2LaForjaFloorSprite = null;
    }
  }

  return Boolean(stage2LaForjaWallSprite && stage2LaForjaFloorSprite);
}

function extractStage2LaForjaRing(src: HTMLImageElement): boolean {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return false;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // Measured LA FORJA ring bounds on pure black: x=34..1045 (w=1011), y=604..1392 (h=788)
  const ox = 34;
  const oy = 604;
  const ow = 1011;
  const oh = 788;
  const outW = 320;
  const outH = 248;
  const pad = 2;

  const raw = document.createElement('canvas');
  raw.width = outW + pad * 2;
  raw.height = outH + pad * 2;
  const rctx = raw.getContext('2d');
  if (!rctx) return false;
  rctx.fillStyle = '#000000';
  rctx.fillRect(0, 0, raw.width, raw.height);
  rctx.imageSmoothingEnabled = true;
  rctx.imageSmoothingQuality = 'high';
  try {
    rctx.drawImage(
      src,
      Math.round((ox / 1080) * nw),
      Math.round((oy / 2340) * nh),
      Math.round((ow / 1080) * nw),
      Math.round((oh / 2340) * nh),
      pad,
      pad,
      outW,
      outH
    );
  } catch {
    return false;
  }

  // Seed back-rope & side-rope pure-black gaps so the gym wall shows cleanly between the ropes
  const extraSeeds: Array<[number, number]> = [];
  for (const ry of [50, 75, 105, 130]) {
    for (const rx of [180, 505, 830]) {
      extraSeeds.push([
        pad + Math.round((rx / ow) * outW),
        pad + Math.round((ry / oh) * outH),
      ]);
    }
  }
  for (const ry of [165, 225, 290]) {
    extraSeeds.push([
      pad + Math.round((62 / ow) * outW),
      pad + Math.round((ry / oh) * outH),
    ]);
    extraSeeds.push([
      pad + Math.round((948 / ow) * outW),
      pad + Math.round((ry / oh) * outH),
    ]);
  }
  clearBlackSpriteBackdrop(raw, 16, 16, extraSeeds);

  const rw = raw.width;
  const rh = raw.height;
  const backCanvas = document.createElement('canvas');
  backCanvas.width = rw;
  backCanvas.height = rh;
  const bctx = backCanvas.getContext('2d');
  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = rw;
  frontCanvas.height = rh;
  const frctx = frontCanvas.getContext('2d');
  if (!bctx || !frctx) {
    stage2LaForjaRingBackSprite = raw;
    stage2LaForjaRingFrontSprite = null;
    return true;
  }

  bctx.drawImage(raw, 0, 0);
  frctx.drawImage(raw, 0, 0);

  // Exact measured coordinates of front 4 ropes, 2 vertical spacers, front corner posts, and apron+stairs
  const ropeBands: Array<[number, number]> = [
    [pad + Math.round((490 / oh) * outH), pad + Math.round((506 / oh) * outH)],
    [pad + Math.round((515 / oh) * outH), pad + Math.round((534 / oh) * outH)],
    [pad + Math.round((544 / oh) * outH), pad + Math.round((562 / oh) * outH)],
    [pad + Math.round((572 / oh) * outH), pad + Math.round((590 / oh) * outH)],
  ];
  const ropeLeftX = pad + Math.round((56 / ow) * outW);
  const ropeRightX = pad + Math.round((956 / ow) * outW);
  const spacerBands: Array<[number, number]> = [
    [pad + Math.round((344 / ow) * outW), pad + Math.round((368 / ow) * outW)],
    [pad + Math.round((642 / ow) * outW), pad + Math.round((666 / ow) * outW)],
  ];
  const spacerTopY = ropeBands[0][0];
  const spacerBotY = ropeBands[3][1];
  const skirtTopY = pad + Math.round((624 / oh) * outH);
  const cornerPostTopY = pad + Math.round((444 / oh) * outH);
  const leftPostInnerX = pad + Math.round((106 / ow) * outW);
  const rightPostInnerX = pad + Math.round((905 / ow) * outW);

  try {
    const bImg = bctx.getImageData(0, 0, rw, rh);
    const frImg = frctx.getImageData(0, 0, rw, rh);
    const bd = bImg.data;
    const fd = frImg.data;

    // Heal front 4 ropes & 2 vertical spacers on back sprite so fighters stand on clean LA FORJA canvas
    for (const [ryTop, ryBot] of ropeBands) {
      const sampleTop = Math.max(pad, ryTop - 2);
      const sampleBot = Math.min(rh - pad - 1, ryBot + 2);
      const span = Math.max(1, ryBot - ryTop);
      for (let x = ropeLeftX; x <= ropeRightX; x++) {
        const pTop = (sampleTop * rw + x) * 4;
        const pBot = (sampleBot * rw + x) * 4;
        for (let y = ryTop; y <= ryBot; y++) {
          const t = (y - ryTop) / span;
          const dst = (y * rw + x) * 4;
          bd[dst] = Math.round(bd[pTop] * (1 - t) + bd[pBot] * t);
          bd[dst + 1] = Math.round(bd[pTop + 1] * (1 - t) + bd[pBot + 1] * t);
          bd[dst + 2] = Math.round(bd[pTop + 2] * (1 - t) + bd[pBot + 2] * t);
          bd[dst + 3] = 255;
        }
      }
    }
    for (const [sxLeft, sxRight] of spacerBands) {
      const sampleLeft = Math.max(pad, sxLeft - 2);
      const sampleRight = Math.min(rw - pad - 1, sxRight + 2);
      const span = Math.max(1, sxRight - sxLeft);
      for (let y = spacerTopY; y <= spacerBotY; y++) {
        const pLeft = (y * rw + sampleLeft) * 4;
        const pRight = (y * rw + sampleRight) * 4;
        for (let x = sxLeft; x <= sxRight; x++) {
          const t = (x - sxLeft) / span;
          const dst = (y * rw + x) * 4;
          bd[dst] = Math.round(bd[pLeft] * (1 - t) + bd[pRight] * t);
          bd[dst + 1] = Math.round(bd[pLeft + 1] * (1 - t) + bd[pRight + 1] * t);
          bd[dst + 2] = Math.round(bd[pLeft + 2] * (1 - t) + bd[pRight + 2] * t);
          bd[dst + 3] = 255;
        }
      }
    }
    bctx.putImageData(bImg, 0, 0);

    // Front sprite keeps ONLY front 4 ropes, 2 vertical spacers, front corner posts, and LA FORJA apron+stairs
    for (let y = 0; y < rh; y++) {
      const inSkirt = y >= skirtTopY;
      const inRopeBand = ropeBands.some(([ryTop, ryBot]) => y >= ryTop && y <= ryBot);
      const inSpacerY = y >= spacerTopY && y <= spacerBotY;
      const inCornerY = y >= cornerPostTopY;
      for (let x = 0; x < rw; x++) {
        const inFrontRope = inRopeBand && x >= ropeLeftX - 4 && x <= ropeRightX + 4;
        const inFrontSpacer =
          inSpacerY && spacerBands.some(([sxL, sxR]) => x >= sxL && x <= sxR);
        const inFrontCorner =
          inCornerY && (x <= leftPostInnerX || x >= rightPostInnerX);
        if (!(inSkirt || inFrontRope || inFrontSpacer || inFrontCorner)) {
          fd[(y * rw + x) * 4 + 3] = 0;
        }
      }
    }
    frctx.putImageData(frImg, 0, 0);

    stage2LaForjaRingBackSprite = backCanvas;
    stage2LaForjaRingFrontSprite = frontCanvas;
    return true;
  } catch {
    stage2LaForjaRingBackSprite = raw;
    stage2LaForjaRingFrontSprite = null;
    return true;
  }
}

function extractStage2LaForjaWhiteFrames(
  src: HTMLImageElement,
  frames: Array<{ sx: number; sy: number; sw: number; sh: number }>,
  outW: number,
  outH: number,
  edgeTol = 22,
  interiorPureWhiteMinArea = 0,
  interiorPureWhiteThresh = 246
): Array<HTMLCanvasElement | null> {
  if (typeof document === 'undefined' || !isDrawableImage(src)) {
    return frames.map(() => null);
  }
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;
  return frames.map(({ sx, sy, sw, sh }) => {
    const c = document.createElement('canvas');
    c.width = outW;
    c.height = outH;
    const ctx = c.getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, outW, outH);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    const clampedX = Math.max(0, sx);
    const clampedY = Math.max(0, sy);
    const clippedLeft = clampedX - sx;
    const clippedTop = clampedY - sy;
    const availW = Math.min(sw - clippedLeft, 1080 - clampedX);
    const availH = Math.min(sh - clippedTop, 2340 - clampedY);
    if (availW <= 0 || availH <= 0) return null;
    try {
      ctx.drawImage(
        src,
        Math.round((clampedX / 1080) * nw),
        Math.round((clampedY / 2340) * nh),
        Math.round((availW / 1080) * nw),
        Math.round((availH / 2340) * nh),
        Math.round((clippedLeft / sw) * outW),
        Math.round((clippedTop / sh) * outH),
        Math.round((availW / sw) * outW),
        Math.round((availH / sh) * outH)
      );
    } catch {
      return null;
    }
    clearWhiteSpriteBackdrop(
      c,
      edgeTol,
      interiorPureWhiteMinArea,
      interiorPureWhiteThresh
    );
    return c;
  });
}

function loadStage2LaForjaSheet(
  key: Stage2LaForjaSheetKey,
  url: string,
  onExtract: (img: HTMLImageElement) => boolean
): void {
  if (typeof Image === 'undefined') return;
  const st = stage2LaForjaSheetStates[key];
  const now = Date.now();
  if (st.status === 'loaded' || st.status === 'loading') return;
  if (st.nextRetryAt > now) return;

  st.status = 'loading';
  const img = new Image();
  const scheduleRetry = () => {
    st.status = 'idle';
    st.retries += 1;
    const delayMs = Math.min(2200, 350 * st.retries);
    st.nextRetryAt = Date.now() + delayMs;
    if (st.retries <= 5 && typeof window !== 'undefined') {
      window.setTimeout(() => {
        loadStage2LaForjaSheet(key, url, onExtract);
      }, delayMs + 25);
    }
  };
  img.onload = () => {
    try {
      const ok = onExtract(img);
      if (ok) {
        st.status = 'loaded';
        st.nextRetryAt = 0;
      } else {
        scheduleRetry();
      }
    } catch {
      scheduleRetry();
    }
  };
  img.onerror = () => {
    scheduleRetry();
  };
  img.src = st.retries > 0 ? `${url}?r=${st.retries}` : url;
}

function loadStage2LaForjaBagsSheet(): void {
  loadStage2LaForjaSheet('bags', STAGE2_LA_FORJA_BAGS_URL, (bagsImg) => {
    const rowYs = [669, 871, 1073];
    const chainTopCXs = [268, 462, 617, 811];
    const nextBags: Array<Array<HTMLCanvasElement | null>> = [];
    for (let row = 0; row < 3; row++) {
      const frames = chainTopCXs.map((cx) => ({
        sx: cx - 66,
        sy: rowYs[row],
        sw: 132,
        sh: 202,
      }));
      // Safe enclosed pure-white clearing inside chain triangles (Mexican flag stripe is <= 205!)
      nextBags.push(
        extractStage2LaForjaWhiteFrames(bagsImg, frames, 56, 86, 22, 4, 236)
      );
    }
    stage2LaForjaBagSprites = nextBags;
    return Boolean(nextBags[0]?.[0]);
  });
}

function loadStage2LaForjaShadowboxSheet(): void {
  loadStage2LaForjaSheet('shadow', STAGE2_LA_FORJA_SHADOWBOX_URL, (shadowImg) => {
    const shadowCells = [
      // Row 0 (y=684..956)
      { sx: 130 - 105, sy: 684, sw: 248, sh: 274 },
      { sx: 393 - 105, sy: 684, sw: 248, sh: 274 },
      { sx: 666 - 105, sy: 684, sw: 248, sh: 274 },
      { sx: 939 - 105, sy: 684, sw: 248, sh: 274 },
      // Row 1 (y=986..1260)
      { sx: 133 - 105, sy: 986, sw: 248, sh: 274 },
      { sx: 417 - 105, sy: 986, sw: 248, sh: 274 },
      { sx: 664 - 105, sy: 986, sw: 248, sh: 274 },
      { sx: 939 - 105, sy: 986, sw: 248, sh: 274 },
    ];
    stage2LaForjaShadowboxSprites = extractStage2LaForjaWhiteFrames(
      shadowImg,
      shadowCells,
      96,
      106,
      22,
      0
    );
    return Boolean(stage2LaForjaShadowboxSprites[0]);
  });
}

function loadStage2LaForjaPadsSheet(): void {
  loadStage2LaForjaSheet('pads', STAGE2_LA_FORJA_PADS_URL, (padsImg) => {
    const padCells = [
      // Row 0 (y=732..956)
      { sx: 141 - 124, sy: 732, sw: 248, sh: 224 },
      { sx: 406 - 124, sy: 732, sw: 248, sh: 224 },
      { sx: 672 - 124, sy: 732, sw: 248, sh: 224 },
      { sx: 935 - 124, sy: 732, sw: 248, sh: 224 },
      // Row 1 (y=1008..1232)
      { sx: 142 - 124, sy: 1008, sw: 248, sh: 224 },
      { sx: 406 - 124, sy: 1008, sw: 248, sh: 224 },
      { sx: 673 - 124, sy: 1008, sw: 248, sh: 224 },
      { sx: 937 - 124, sy: 1008, sw: 248, sh: 224 },
    ];
    stage2LaForjaPadsSprites = extractStage2LaForjaWhiteFrames(
      padsImg,
      padCells,
      112,
      100,
      22,
      0
    );
    return Boolean(stage2LaForjaPadsSprites[0]);
  });
}

function ensureStage2LaForjaSpritesLoaded(): void {
  if (typeof Image === 'undefined') return;

  // Priority 1 (Immediate): LA FORJA Gym Interior (wall + wood floor) & Boxing Ring (back + front ropes)
  // Load ONLY these 2 essential sheets first so mobile browsers never starve or drop the arena!
  loadStage2LaForjaSheet('gym', STAGE2_LA_FORJA_GYM_URL, extractStage2LaForjaGymBackdrop);
  loadStage2LaForjaSheet('ring', STAGE2_LA_FORJA_RING_URL, extractStage2LaForjaRing);

  // Priority 2 (Staggered): Hanging heavy bags, shadowboxers, and mitt-drill trainers
  if (!stage2LaForjaSecondaryScheduled) {
    stage2LaForjaSecondaryScheduled = true;
    if (typeof window !== 'undefined') {
      window.setTimeout(loadStage2LaForjaBagsSheet, 320);
      window.setTimeout(loadStage2LaForjaShadowboxSheet, 680);
      window.setTimeout(loadStage2LaForjaPadsSheet, 1040);
    } else {
      loadStage2LaForjaBagsSheet();
      loadStage2LaForjaShadowboxSheet();
      loadStage2LaForjaPadsSheet();
    }
  } else {
    // Allow automatic recovery if a deferred secondary sheet previously errored and its retry timer elapsed
    if (stage2LaForjaSheetStates.bags.status === 'idle' && stage2LaForjaSheetStates.bags.retries > 0) {
      loadStage2LaForjaBagsSheet();
    }
    if (stage2LaForjaSheetStates.shadow.status === 'idle' && stage2LaForjaSheetStates.shadow.retries > 0) {
      loadStage2LaForjaShadowboxSheet();
    }
    if (stage2LaForjaSheetStates.pads.status === 'idle' && stage2LaForjaSheetStates.pads.retries > 0) {
      loadStage2LaForjaPadsSheet();
    }
  }
}

// Keep Stone Hands' LA FORJA ring compact (a tight phone-booth puncher's ring matching his ~236px width!)
function getStage2LaForjaRingRect(
  ringLeftSX: number,
  ringRightSX: number,
  metrics: ViewportMetrics
): {
  x: number;
  y: number;
  w: number;
  h: number;
  matTop: number;
  matBottom: number;
} {
  const { laneTop, laneHeight, viewH } = metrics;
  const matTop = laneTop + 10;
  const matBottom = laneTop + laneHeight - 10;
  const matH = Math.max(46, matBottom - matTop);

  // Inside the 1011x788 LA FORJA ring crop:
  // Playable canvas spans relY = 165..628 (topRatio = 0.2094, spanRatio = 0.5876),
  // and inner canvas width spans ~82% of the sprite width.
  const matTopRatio = 165 / 788;
  const matSpanRatio = 463 / 788;
  let dstH = Math.round(matH / matSpanRatio);
  const dstW = Math.round((ringRightSX - ringLeftSX) / 0.80);
  const centerX = (ringLeftSX + ringRightSX) * 0.5;
  const x = Math.round(centerX - dstW * 0.5);
  let y = Math.round(matTop - dstH * matTopRatio);

  // Keep twin wooden entry stairs comfortably framed above the bottom viewport edge
  const maxBottom = viewH + 2;
  if (y + dstH > maxBottom) {
    const excess = y + dstH - maxBottom;
    dstH = Math.max(Math.round(matH / 0.65), dstH - excess);
    y = Math.round(matTop - dstH * matTopRatio);
  }
  return { x, y, w: dstW, h: dstH, matTop, matBottom };
}

// =========================================================================
// Stage 1 Smoke's Boxing Gym custom pixel-art sprite assets (6 sprite sheets)
// =========================================================================
const STAGE1_SMOKES_SIGN_URL =
  '/assets/aistudio/Screenshot_20261213_034909_Google_6fec3980.jpg';
const STAGE1_SMOKES_POSTERS_CLOCK_URL =
  '/assets/aistudio/Screenshot_20261212_232630_Google_97fb0003.jpg';
const STAGE1_SMOKES_GLOVES_ROPES_URL =
  '/assets/aistudio/Screenshot_20261212_232159_Google_cf00f297.jpg';
const STAGE1_SMOKES_DOUBLE_END_URL =
  '/assets/aistudio/Screenshot_20261212_231738_Google_02681be7.jpg';
const STAGE1_SMOKES_HEAVY_BAG_URL =
  '/assets/aistudio/Screenshot_20261212_231349_Google_13d4741f.jpg';
const STAGE1_SMOKES_RING_FLOOR_URL =
  '/assets/aistudio/Screenshot_20261212_234506_Google_fc9b83bb.jpg';
const STAGE1_SMOKES_NEW_RING_URL =
  '/assets/aistudio/Screenshot_20261216_225850_Google_ec7ae39b.jpg';
const STAGE1_SMOKES_CROWD_HYPE_URL =
  '/assets/aistudio/Screenshot_20261216_230221_Google_4b302040.jpg';
const STAGE1_SMOKES_SIDE_CROWD_URL =
  '/assets/aistudio/Screenshot_20261216_231437_Google_acaa9155.jpg';
const STAGE1_SMOKES_WALL_WINDOWS_URL =
  '/assets/aistudio/Screenshot_20261213_044806_Google_1c0bd30d.jpg';

let smokesGymSpritesLoaded = false;
let smokesSignSprite: HTMLCanvasElement | null = null;
let smokesPosterSprites: Array<HTMLCanvasElement | null> = [null, null, null];
let smokesClockSprite: HTMLCanvasElement | null = null;
let smokesGlovesRopesSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let smokesDoubleEndSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let smokesHeavyBagSprites: Array<HTMLCanvasElement | null> = [null, null, null, null];
let smokesFloorPlanksSprite: HTMLCanvasElement | null = null;
let smokesRingBackSprite: HTMLCanvasElement | null = null;
let smokesRingFrontSprite: HTMLCanvasElement | null = null;
let smokesBrickWallSprite: HTMLCanvasElement | null = null;
let smokesWindowBankSprite: HTMLCanvasElement | null = null;
const smokesCrowdLeftInner: Array<HTMLCanvasElement | null> = [null, null, null, null];
const smokesCrowdLeftOuter: Array<HTMLCanvasElement | null> = [null, null, null, null];
const smokesCrowdRightInner: Array<HTMLCanvasElement | null> = [null, null, null, null];
const smokesCrowdRightOuter: Array<HTMLCanvasElement | null> = [null, null, null, null];
const smokesMaskedHypeFrames: Array<HTMLCanvasElement | null> = [
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
];

function clearCoolGrayBackdrop(
  canvas: HTMLCanvasElement,
  clearInterior?: (x: number, y: number, w: number, h: number) => boolean
): void {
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
  const data = imgData.data;
  const total = w * h;
  const visited = new Uint8Array(total);
  const removed = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  // All 6 Smoke's Gym sheets share a cool light-gray (#d1d6dd) backdrop where b >= r - 2,
  // distinct from warm cream canvas/posters/tape where r > b.
  const isBgGray = (idx: number) => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    return (
      r >= 184 &&
      g >= 188 &&
      b >= 192 &&
      r <= 238 &&
      g <= 240 &&
      b <= 245 &&
      maxC - minC <= 26 &&
      b >= r - 4
    );
  };

  const enqueue = (x: number, y: number) => {
    const idx = y * w + x;
    if (visited[idx]) return;
    if (isBgGray(idx)) {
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

  if (clearInterior) {
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        if (!clearInterior(x, y, w, h)) continue;
        const idx = y * w + x;
        if (visited[idx]) continue;
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        if (
          r >= 196 &&
          g >= 200 &&
          b >= 204 &&
          r <= 230 &&
          g <= 232 &&
          b <= 238 &&
          maxC - minC <= 20 &&
          b >= r - 1
        ) {
          visited[idx] = 1;
          queue[tail++] = idx;
        }
      }
    }
  }

  while (head < tail) {
    const idx = queue[head++];
    removed[idx] = 1;
    data[idx * 4 + 3] = 0;
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) enqueue(x - 1, y);
    if (x < w - 1) enqueue(x + 1, y);
    if (y > 0) enqueue(x, y - 1);
    if (y < h - 1) enqueue(x, y + 1);
  }

  // One-pass JPEG fringe cleanup along transparent border
  const edgeClear: number[] = [];
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const idx = y * w + x;
      if (removed[idx]) continue;
      if (
        removed[idx - 1] ||
        removed[idx + 1] ||
        removed[idx - w] ||
        removed[idx + w]
      ) {
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        if (r >= 165 && g >= 168 && b >= 172 && maxC - minC <= 26 && b >= r - 5) {
          edgeClear.push(idx);
        }
      }
    }
  }
  for (const idx of edgeClear) {
    data[idx * 4 + 3] = 0;
  }

  ctx.putImageData(imgData, 0, 0);
}

function cropSmokesRegion(
  src: HTMLImageElement,
  rx0: number,
  ry0: number,
  rx1: number,
  ry1: number,
  outW: number,
  outH: number,
  clearInterior?: (x: number, y: number, w: number, h: number) => boolean
): HTMLCanvasElement | null {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return null;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;
  const sx = Math.max(0, Math.round(rx0 * nw));
  const sy = Math.max(0, Math.round(ry0 * nh));
  const sw = Math.max(8, Math.min(nw - sx, Math.round((rx1 - rx0) * nw)));
  const sh = Math.max(8, Math.min(nh - sy, Math.round((ry1 - ry0) * nh)));
  const pad = 2;
  const canvas = document.createElement('canvas');
  canvas.width = outW + pad * 2;
  canvas.height = outH + pad * 2;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = '#d2d7dc';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  try {
    ctx.drawImage(src, sx, sy, sw, sh, pad, pad, outW, outH);
  } catch {
    return null;
  }
  clearCoolGrayBackdrop(canvas, clearInterior);
  return canvas;
}

function extractSmokesCenteredFrames(
  src: HTMLImageElement,
  frames: Array<{ x0: number; x1: number; pivotX: number }>,
  y0: number,
  y1: number,
  halfSpanSrc: number,
  outW: number,
  outH: number,
  clearInterior: boolean
): Array<HTMLCanvasElement | null> {
  if (typeof document === 'undefined' || !isDrawableImage(src)) {
    return frames.map(() => null);
  }
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;
  const sxScale = nw / 1080;
  const syScale = nh / 2340;
  const sy = Math.max(0, Math.round(y0 * syScale));
  const sh = Math.max(12, Math.min(nh - sy, Math.round((y1 - y0) * syScale)));
  const fullSpan = halfSpanSrc * 2;

  return frames.map((f) => {
    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#d2d7dc';
    ctx.fillRect(0, 0, outW, outH);

    const sx = Math.max(0, Math.round(f.x0 * sxScale));
    const sw = Math.max(8, Math.min(nw - sx, Math.round((f.x1 - f.x0) * sxScale)));
    const dx = Math.round(((f.x0 - (f.pivotX - halfSpanSrc)) / fullSpan) * outW);
    const dw = Math.max(8, Math.round(((f.x1 - f.x0) / fullSpan) * outW));
    try {
      ctx.drawImage(src, sx, sy, sw, sh, dx, 2, dw, outH - 4);
    } catch {
      return null;
    }
    clearCoolGrayBackdrop(canvas, clearInterior ? () => true : undefined);
    return canvas;
  });
}

function extractSmokesFloorPlanks(src: HTMLImageElement): void {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // Weathered dark hardwood floor plank tile (bottom half: y=1156..1682)
  const floorCanvas = document.createElement('canvas');
  floorCanvas.width = 220;
  floorCanvas.height = 108;
  const fctx = floorCanvas.getContext('2d');
  if (fctx) {
    fctx.imageSmoothingEnabled = false;
    const fy = Math.round((1156 / 2340) * nh);
    const fh = Math.max(32, Math.round(((1682 - 1156) / 2340) * nh));
    try {
      fctx.drawImage(src, 0, fy, nw, fh, 0, 0, floorCanvas.width, floorCanvas.height);
      smokesFloorPlanksSprite = floorCanvas;
    } catch {
      // ignore
    }
  }
}

/**
 * Extracts Smoke's gritty green/charcoal/white "SMOKE" boxing ring from the 1080×2340
 * dark-backdrop asset (x=49..1030, y=643..1342) and splits it into Back (canvas with
 * SMOKE logo, back ropes, side ropes) and Front (4 foreground ropes, 2 vertical black
 * separator straps, front corner posts, and draped green/black ring skirt).
 */
function extractSmokesNewRing(src: HTMLImageElement): void {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;
  if (nw < 100 || nh < 100) return;

  const srcX0 = 49;
  const srcY0 = 643;
  const srcW = 982;
  const srcH = 700;
  const outW = 340;
  const outH = 242;
  const pad = 2;

  const baseRing = document.createElement('canvas');
  baseRing.width = outW + pad * 2;
  baseRing.height = outH + pad * 2;
  const baseCtx = baseRing.getContext('2d');
  if (!baseCtx) return;
  baseCtx.imageSmoothingEnabled = true;
  baseCtx.imageSmoothingQuality = 'high';
  baseCtx.fillStyle = '#14171c';
  baseCtx.fillRect(0, 0, baseRing.width, baseRing.height);

  try {
    baseCtx.drawImage(
      src,
      Math.round((srcX0 / 1080) * nw),
      Math.round((srcY0 / 2340) * nh),
      Math.round((srcW / 1080) * nw),
      Math.round((srcH / 2340) * nh),
      pad,
      pad,
      outW,
      outH
    );
  } catch {
    return;
  }

  const rw = baseRing.width;
  const rh = baseRing.height;

  // Flood-fill out the dark slate background RGB(20, 23, 28) from borders & gaps between back/side ropes
  try {
    const imgData = baseCtx.getImageData(0, 0, rw, rh);
    const d = imgData.data;
    const total = rw * rh;
    const cleared = new Uint8Array(total);
    const queue = new Int32Array(total);
    let qHead = 0;
    let qTail = 0;

    const isDarkSlateBg = (r: number, g: number, b: number, strict: boolean): boolean => {
      const tol = strict ? 10 : 14;
      return (
        Math.abs(r - 20) <= tol &&
        Math.abs(g - 23) <= tol &&
        Math.abs(b - 28) <= tol + 2 &&
        Math.max(r, g, b) <= (strict ? 36 : 44)
      );
    };

    const enqueue = (idx: number) => {
      if (cleared[idx]) return;
      const o = idx * 4;
      if (isDarkSlateBg(d[o], d[o + 1], d[o + 2], false)) {
        cleared[idx] = 1;
        d[o + 3] = 0;
        queue[qTail++] = idx;
      }
    };

    for (let x = 0; x < rw; x++) {
      enqueue(x);
      enqueue((rh - 1) * rw + x);
    }
    for (let y = 1; y < rh - 1; y++) {
      enqueue(y * rw);
      enqueue(y * rw + (rw - 1));
    }
    while (qHead < qTail) {
      const idx = queue[qHead++];
      const x = idx % rw;
      const y = (idx - x) / rw;
      if (x > 0) enqueue(idx - 1);
      if (x + 1 < rw) enqueue(idx + 1);
      if (y > 0) enqueue(idx - rw);
      if (y + 1 < rh) enqueue(idx + rw);
    }

    // Clear enclosed dark slate gaps ONLY between back horizontal ropes & side ropes
    for (let y = 1; y < rh - 1; y++) {
      const relY = (y - pad) / outH;
      for (let x = 1; x < rw - 1; x++) {
        const relX = (x - pad) / outW;
        const inRopeGapZone =
          relY < 0.232 || (relY < 0.78 && (relX < 0.165 || relX > 0.835));
        if (!inRopeGapZone) continue;
        const idx = y * rw + x;
        if (cleared[idx]) continue;
        const o = idx * 4;
        if (isDarkSlateBg(d[o], d[o + 1], d[o + 2], true)) {
          cleared[idx] = 1;
          d[o + 3] = 0;
        }
      }
    }

    baseCtx.putImageData(imgData, 0, 0);
  } catch {
    // ignore
  }

  const backCanvas = document.createElement('canvas');
  backCanvas.width = rw;
  backCanvas.height = rh;
  const bctx = backCanvas.getContext('2d');
  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = rw;
  frontCanvas.height = rh;
  const frctx = frontCanvas.getContext('2d');
  if (!bctx || !frctx) return;

  bctx.imageSmoothingEnabled = true;
  bctx.drawImage(baseRing, 0, 0);
  frctx.imageSmoothingEnabled = true;
  frctx.drawImage(baseRing, 0, 0);

  try {
    const bImg = bctx.getImageData(0, 0, rw, rh);
    const frImg = frctx.getImageData(0, 0, rw, rh);
    const bd = bImg.data;
    const fd = frImg.data;

    const mapX = (srcX: number) => Math.round(pad + ((srcX - srcX0) / srcW) * outW);
    const mapY = (srcY: number) => Math.round(pad + ((srcY - srcY0) / srcH) * outH);

    // Measured front posts, 4 front horizontal ropes, 2 vertical separator straps, and apron skirt
    const postLeftInnerX = mapX(192);
    const postRightInnerX = mapX(888);
    const frontPostTopY = mapY(972);
    const apronTopY = mapY(1198);

    const ropeBands: Array<[number, number]> = [
      [mapY(998), mapY(1018)],
      [mapY(1042), mapY(1062)],
      [mapY(1086), mapY(1106)],
      [mapY(1126), mapY(1146)],
    ];
    const strapBandsX: Array<[number, number]> = [
      [mapX(376), mapX(398)],
      [mapX(680), mapX(702)],
    ];
    const strapTopY = mapY(998);
    const strapBotY = mapY(1146);

    // 1) On smokesRingBack: smoothly heal the 4 front horizontal rope bands and 2 vertical black
    // straps over the cream canvas mat so fighters never appear behind duplicate front ropes
    for (const [ryTop, ryBot] of ropeBands) {
      const sampleTop = Math.max(pad, ryTop - 2);
      const sampleBot = Math.min(rh - pad - 1, ryBot + 2);
      const span = Math.max(1, ryBot - ryTop);
      for (let x = postLeftInnerX; x <= postRightInnerX; x++) {
        const pTop = (sampleTop * rw + x) * 4;
        const pBot = (sampleBot * rw + x) * 4;
        for (let y = ryTop; y <= ryBot; y++) {
          const t = (y - ryTop) / span;
          const dst = (y * rw + x) * 4;
          bd[dst] = Math.round(bd[pTop] * (1 - t) + bd[pBot] * t);
          bd[dst + 1] = Math.round(bd[pTop + 1] * (1 - t) + bd[pBot + 1] * t);
          bd[dst + 2] = Math.round(bd[pTop + 2] * (1 - t) + bd[pBot + 2] * t);
          bd[dst + 3] = 255;
        }
      }
    }
    for (const [sx0, sx1] of strapBandsX) {
      const sampleL = Math.max(pad, sx0 - 2);
      const sampleR = Math.min(rw - pad - 1, sx1 + 2);
      const spanX = Math.max(1, sx1 - sx0);
      for (let y = strapTopY; y <= strapBotY; y++) {
        const pL = (y * rw + sampleL) * 4;
        const pR = (y * rw + sampleR) * 4;
        for (let x = sx0; x <= sx1; x++) {
          const t = (x - sx0) / spanX;
          const dst = (y * rw + x) * 4;
          bd[dst] = Math.round(bd[pL] * (1 - t) + bd[pR] * t);
          bd[dst + 1] = Math.round(bd[pL + 1] * (1 - t) + bd[pR + 1] * t);
          bd[dst + 2] = Math.round(bd[pL + 2] * (1 - t) + bd[pR + 2] * t);
          bd[dst + 3] = 255;
        }
      }
    }
    bctx.putImageData(bImg, 0, 0);

    // 2) On smokesRingFront: keep ONLY the 4 front horizontal ropes, 2 vertical separator straps,
    // front left/right posts & turnbuckles, and the draped green/black front ring apron skirt
    for (let y = 0; y < rh; y++) {
      const inApron = y >= apronTopY;
      const inRopeBand = ropeBands.some(([ryTop, ryBot]) => y >= ryTop && y <= ryBot);
      const inStrapY = y >= strapTopY && y <= strapBotY;
      const inFrontPostY = y >= frontPostTopY;
      for (let x = 0; x < rw; x++) {
        const inFrontLeftPost = inFrontPostY && x <= postLeftInnerX + 2;
        const inFrontRightPost = inFrontPostY && x >= postRightInnerX - 2;
        const inFrontRope =
          inRopeBand && x >= postLeftInnerX - 6 && x <= postRightInnerX + 6;
        const inStrap =
          inStrapY && strapBandsX.some(([sx0, sx1]) => x >= sx0 && x <= sx1);
        const keep =
          inApron || inFrontLeftPost || inFrontRightPost || inFrontRope || inStrap;
        if (!keep) {
          fd[(y * rw + x) * 4 + 3] = 0;
        }
      }
    }
    frctx.putImageData(frImg, 0, 0);

    smokesRingBackSprite = backCanvas;
    smokesRingFrontSprite = frontCanvas;
  } catch {
    smokesRingBackSprite = baseRing;
    smokesRingFrontSprite = null;
  }
}

/**
 * Extracts all 8 cheering crowd frames (left side + right side) and all 8 standalone
 * frames of the green ski-mask hype man from the 1080×2340 2×4 sprite sheet.
 */
function extractSmokesCrowdAndHypeSprites(src: HTMLImageElement): void {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;
  if (nw < 100 || nh < 100) return;

  // Measured 2 rows × 4 columns in 1080×2340:
  // Row 0: y=656..904 (h=248), Row 1: y=1050..1298 (h=248), Cols: 4 × 270px
  const rowYs = [656, 1050];
  const cellH1080 = 248;
  const cellW1080 = 270;

  // Key out the dark RGB(19,22,27) backdrop + faint neutral gray '+' grid & thin horizontal guide line
  const clearDarkCrowdBackdrop = (canvas: HTMLCanvasElement, keepCenterComponentOnly: boolean): void => {
    const cctx = canvas.getContext('2d');
    if (!cctx) return;
    const w = canvas.width;
    const h = canvas.height;
    let imgData: ImageData;
    try {
      imgData = cctx.getImageData(0, 0, w, h);
    } catch {
      return;
    }
    const d = imgData.data;
    const total = w * h;
    const cleared = new Uint8Array(total);
    const queue = new Int32Array(total);
    let qHead = 0;
    let qTail = 0;

    const isDarkBgOrGuide = (r: number, g: number, b: number, loose: boolean): boolean => {
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const sat = maxC - minC;
      // Dark backdrop RGB(19, 22, 27)
      if (
        Math.abs(r - 19) <= (loose ? 14 : 10) &&
        Math.abs(g - 22) <= (loose ? 14 : 10) &&
        Math.abs(b - 27) <= (loose ? 16 : 11)
      ) {
        return true;
      }
      // Faint neutral gray '+' crosshairs & 1px horizontal ring guide line
      if (maxC <= (loose ? 54 : 48) && minC >= 14 && sat <= 10) {
        return true;
      }
      return false;
    };

    const enqueue = (idx: number) => {
      if (cleared[idx]) return;
      const o = idx * 4;
      if (d[o + 3] === 0) {
        cleared[idx] = 1;
        queue[qTail++] = idx;
        return;
      }
      if (isDarkBgOrGuide(d[o], d[o + 1], d[o + 2], true)) {
        cleared[idx] = 1;
        d[o + 3] = 0;
        queue[qTail++] = idx;
      }
    };

    for (let x = 0; x < w; x++) {
      enqueue(x);
      enqueue((h - 1) * w + x);
    }
    for (let y = 1; y < h - 1; y++) {
      enqueue(y * w);
      enqueue(y * w + (w - 1));
    }
    while (qHead < qTail) {
      const idx = queue[qHead++];
      const x = idx % w;
      const y = (idx - x) / w;
      if (x > 0) enqueue(idx - 1);
      if (x + 1 < w) enqueue(idx + 1);
      if (y > 0) enqueue(idx - w);
      if (y + 1 < h) enqueue(idx + w);
    }

    // Clear small enclosed dark-bg pockets between arms/legs
    for (let i = 0; i < total; i++) {
      if (cleared[i]) continue;
      const o = i * 4;
      if (isDarkBgOrGuide(d[o], d[o + 1], d[o + 2], false)) {
        cleared[i] = 1;
        d[o + 3] = 0;
      }
    }

    if (keepCenterComponentOnly) {
      // Isolate ONLY the standalone green-masked hype man connected component touching center torso
      const visited = new Uint8Array(total);
      const keepMask = new Uint8Array(total);
      const compBuf = new Int32Array(total);
      const cxMin = Math.round(w * 0.34);
      const cxMax = Math.round(w * 0.66);
      const cyMin = Math.round(h * 0.18);
      const cyMax = Math.round(h * 0.78);

      for (let i = 0; i < total; i++) {
        if (cleared[i] || visited[i]) continue;
        let head = 0;
        let tail = 0;
        visited[i] = 1;
        compBuf[tail++] = i;
        let hitsCenter = false;
        while (head < tail) {
          const idx = compBuf[head++];
          const x = idx % w;
          const y = (idx - x) / w;
          if (x >= cxMin && x <= cxMax && y >= cyMin && y <= cyMax) {
            hitsCenter = true;
          }
          for (let dy = -1; dy <= 1; dy++) {
            const ny = y + dy;
            if (ny < 0 || ny >= h) continue;
            for (let dx = -1; dx <= 1; dx++) {
              if (dx === 0 && dy === 0) continue;
              const nx = x + dx;
              if (nx < 0 || nx >= w) continue;
              const nb = ny * w + nx;
              if (!cleared[nb] && !visited[nb]) {
                visited[nb] = 1;
                compBuf[tail++] = nb;
              }
            }
          }
        }
        if (hitsCenter && tail >= 40) {
          for (let k = 0; k < tail; k++) {
            keepMask[compBuf[k]] = 1;
          }
        }
      }
      for (let i = 0; i < total; i++) {
        if (!keepMask[i]) {
          d[i * 4 + 3] = 0;
        }
      }
    }

    cctx.putImageData(imgData, 0, 0);
  };

  let frameIdx = 0;
  for (let r = 0; r < rowYs.length; r++) {
    const cellY = Math.round((rowYs[r] / 2340) * nh);
    const cellH = Math.min(nh - cellY, Math.round((cellH1080 / 2340) * nh));
    for (let c = 0; c < 4; c++) {
      const cellX = Math.round(((c * cellW1080) / 1080) * nw);
      const cellW = Math.min(nw - cellX, Math.round((cellW1080 / 1080) * nw));

      // Standalone Green Masked Hype Man (top center x=76..194, y=0..118)
      {
        const mxOff = Math.round((76 / 270) * cellW);
        const mw = Math.round((118 / 270) * cellW);
        const mh = Math.round((118 / 248) * cellH);
        const mc = document.createElement('canvas');
        mc.width = mw;
        mc.height = mh;
        const mctx = mc.getContext('2d');
        if (mctx) {
          try {
            mctx.drawImage(src, cellX + mxOff, cellY, mw, mh, 0, 0, mw, mh);
            // Mask lower outer corners where left/right crowd heads sit so they never merge
            mctx.clearRect(0, Math.round(mh * 0.46), Math.round(mw * 0.16), mh);
            mctx.clearRect(
              Math.round(mw * 0.84),
              Math.round(mh * 0.46),
              mw,
              mh
            );
            clearDarkCrowdBackdrop(mc, true);
            const trimmed = trimTransparentCanvas(mc, 2);
            const outC = document.createElement('canvas');
            outC.width = 96;
            outC.height = 96;
            const octx = outC.getContext('2d');
            if (octx) {
              octx.imageSmoothingEnabled = true;
              octx.imageSmoothingQuality = 'high';
              const scale = Math.min(
                (outC.width - 4) / Math.max(1, trimmed.width),
                (outC.height - 4) / Math.max(1, trimmed.height)
              );
              const dw = Math.round(trimmed.width * scale);
              const dh = Math.round(trimmed.height * scale);
              const dx = Math.round((outC.width - dw) * 0.5);
              const dy = outC.height - 2 - dh;
              octx.drawImage(trimmed, dx, dy, dw, dh);
              smokesMaskedHypeFrames[frameIdx] = outC;
            }
          } catch {
            // ignore
          }
        }
      }

      frameIdx++;
    }
  }
}

/**
 * Extracts the 4-frame animated cheering crowd packs for the left & right sides of
 * Smoke's boxing ring from the 1080×2340 4-row dark-backdrop crowd sheet.
 * Col 2 (x=543..778) = full unclipped left-of-ring crew facing right toward the ring;
 * Col 1 (x=300..537) = full unclipped right-of-ring crew facing left toward the ring;
 * Col 0 (x=0..234)   = outer-left flanking crew; Col 3 (x=842..1079) = outer-right flanking crew.
 */
function extractSmokesSideCrowds(src: HTMLImageElement): void {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;
  if (nw < 100 || nh < 100) return;

  // Measured 4 rows strictly clear of the horizontal grid divider lines (y=606..609, 966..969, 1326..1329)
  const rows: Array<[number, number]> = [
    [324, 278],
    [672, 290],
    [1034, 288],
    [1396, 288],
  ];
  // Strictly clear of the center vertical divider line at x=539..541
  const cols: Array<{
    sx: number;
    sw: number;
    target: Array<HTMLCanvasElement | null>;
  }> = [
    { sx: 0, sw: 234, target: smokesCrowdLeftOuter },
    { sx: 300, sw: 237, target: smokesCrowdRightInner },
    { sx: 543, sw: 235, target: smokesCrowdLeftInner },
    { sx: 842, sw: 237, target: smokesCrowdRightOuter },
  ];

  const clearDarkCharcoalBg = (canvas: HTMLCanvasElement): void => {
    const cctx = canvas.getContext('2d');
    if (!cctx) return;
    const w = canvas.width;
    const h = canvas.height;
    let imgData: ImageData;
    try {
      imgData = cctx.getImageData(0, 0, w, h);
    } catch {
      return;
    }
    const d = imgData.data;
    const total = w * h;
    const cleared = new Uint8Array(total);
    const queue = new Int32Array(total);
    let qHead = 0;
    let qTail = 0;

    // Solid dark charcoal background RGB(14, 15, 19)
    const isBg = (r: number, g: number, b: number, loose: boolean): boolean => {
      const tol = loose ? 13 : 8;
      return (
        Math.abs(r - 14) <= tol &&
        Math.abs(g - 15) <= tol &&
        Math.abs(b - 19) <= tol + 2 &&
        Math.max(r, g, b) <= (loose ? 34 : 26)
      );
    };

    const enqueue = (idx: number) => {
      if (cleared[idx]) return;
      const o = idx * 4;
      if (isBg(d[o], d[o + 1], d[o + 2], true)) {
        cleared[idx] = 1;
        d[o + 3] = 0;
        queue[qTail++] = idx;
      }
    };

    for (let x = 0; x < w; x++) {
      enqueue(x);
      enqueue((h - 1) * w + x);
    }
    for (let y = 1; y < h - 1; y++) {
      enqueue(y * w);
      enqueue(y * w + (w - 1));
    }
    while (qHead < qTail) {
      const idx = queue[qHead++];
      const x = idx % w;
      const y = (idx - x) / w;
      if (x > 0) enqueue(idx - 1);
      if (x + 1 < w) enqueue(idx + 1);
      if (y > 0) enqueue(idx - w);
      if (y + 1 < h) enqueue(idx + w);
    }

    // Clear enclosed dark-charcoal pockets between raised arms/heads (connected components >= 12px)
    const visited = new Uint8Array(total);
    const compBuf = new Int32Array(total);
    for (let i = 0; i < total; i++) {
      if (cleared[i] || visited[i]) continue;
      const o = i * 4;
      if (!isBg(d[o], d[o + 1], d[o + 2], false)) continue;
      let head = 0;
      let tail = 0;
      visited[i] = 1;
      compBuf[tail++] = i;
      while (head < tail) {
        const idx = compBuf[head++];
        const x = idx % w;
        const y = (idx - x) / w;
        const nbs = [
          x > 0 ? idx - 1 : -1,
          x + 1 < w ? idx + 1 : -1,
          y > 0 ? idx - w : -1,
          y + 1 < h ? idx + w : -1,
        ];
        for (let k = 0; k < 4; k++) {
          const nb = nbs[k];
          if (nb < 0 || cleared[nb] || visited[nb]) continue;
          const no = nb * 4;
          if (isBg(d[no], d[no + 1], d[no + 2], false)) {
            visited[nb] = 1;
            compBuf[tail++] = nb;
          }
        }
      }
      if (tail >= 12) {
        for (let k = 0; k < tail; k++) {
          const idx = compBuf[k];
          cleared[idx] = 1;
          d[idx * 4 + 3] = 0;
        }
      }
    }

    cctx.putImageData(imgData, 0, 0);
  };

  for (let r = 0; r < rows.length; r++) {
    const [ry, rh1080] = rows[r];
    const sy = Math.round((ry / 2340) * nh);
    const sh = Math.min(nh - sy, Math.round((rh1080 / 2340) * nh));
    for (const col of cols) {
      const sx = Math.round((col.sx / 1080) * nw);
      const sw = Math.min(nw - sx, Math.round((col.sw / 1080) * nw));
      if (sw <= 16 || sh <= 16) continue;

      const nativeC = document.createElement('canvas');
      nativeC.width = sw;
      nativeC.height = sh;
      const nctx = nativeC.getContext('2d');
      if (!nctx) continue;
      try {
        nctx.drawImage(src, sx, sy, sw, sh, 0, 0, sw, sh);
      } catch {
        continue;
      }
      clearDarkCharcoalBg(nativeC);
      const trimmed = trimTransparentCanvas(nativeC, 2);

      // Anchor each frame cleanly to a shared foot baseline so there is zero vertical jitter
      const outW = 160;
      const outH = 196;
      const outC = document.createElement('canvas');
      outC.width = outW;
      outC.height = outH;
      const octx = outC.getContext('2d');
      if (octx) {
        octx.imageSmoothingEnabled = true;
        octx.imageSmoothingQuality = 'high';
        const scale = Math.min(
          (outW - 4) / Math.max(1, trimmed.width),
          (outH - 4) / Math.max(1, trimmed.height)
        );
        const dw = Math.round(trimmed.width * scale);
        const dh = Math.round(trimmed.height * scale);
        const dx = Math.round((outW - dw) * 0.5);
        const dy = outH - 2 - dh;
        octx.drawImage(trimmed, dx, dy, dw, dh);
        col.target[r] = outC;
      } else {
        col.target[r] = trimmed;
      }
    }
  }
}

function getSmokesGymRingSpriteRect(
  ringLeftSX: number,
  ringRightSX: number,
  metrics: ViewportMetrics
): { x: number; y: number; w: number; h: number } {
  const { laneTop, laneHeight } = metrics;
  const frontLeft = ringLeftSX - 2;
  const frontRight = ringRightSX + 2;
  const ringBodyW = frontRight - frontLeft;
  const matTop = laneTop + 5;
  const matBottom = laneTop + laneHeight - 10;
  const matH = Math.max(44, matBottom - matTop);

  // Within Smoke's new cropped ring (x=49..1030 w=982, y=643..1342 h=700):
  // Playable cream canvas mat spans relY 0.235..0.796 (height fraction 0.561)
  // and front inner width spans ~78% of the sprite width.
  const h = Math.round(matH / 0.561);
  const y = Math.round(matTop - h * 0.235);
  const w = Math.round(Math.max(48, ringBodyW) / 0.78);
  const x = Math.round((frontLeft + frontRight) * 0.5 - w * 0.5);
  return { x, y, w, h };
}

/**
 * Exact trapezoidal playable mat bounds for Stage 1 Smoke's new boxing ring so neither
 * fighter's feet, shadow, nor stance can step outside the angled green/black ropes.
 */
export function getStage1SmokesRingBounds(
  y: number,
  laneHeight: number
): { minX: number; maxX: number; minY: number; maxY: number } {
  const matH = Math.max(44, laneHeight - 15);
  const minY = Math.round(5 + matH * 0.14);
  const maxY = Math.max(minY + 18, Math.round(5 + matH * 0.84));
  const clampedY = Math.max(minY, Math.min(maxY, y));
  const t = maxY > minY ? (clampedY - minY) / (maxY - minY) : 0.5;

  const leftBack = STAGE1_RING_LEFT + 32; // 1319
  const leftFront = STAGE1_RING_LEFT + 16; // 1303
  const rightBack = STAGE1_RING_RIGHT - 32; // 1461
  const rightFront = STAGE1_RING_RIGHT - 16; // 1477

  const minX = Math.round(leftBack + (leftFront - leftBack) * t);
  const maxX = Math.round(rightBack + (rightFront - rightBack) * t);
  return { minX, maxX, minY, maxY };
}

function ensureSmokesGymSpritesLoaded(): void {
  if (typeof Image === 'undefined') return;
  smokesGymSpritesLoaded = true;

  // Priority 0: Core New Smoke Ring + 8-Frame Cheering Crowds & Masked Hype Man + Hardwood Floor + Brick Wall
  loadRetriableSheet('s1_newring', STAGE1_SMOKES_NEW_RING_URL, (ringImg) => {
    extractSmokesNewRing(ringImg);
  });

  loadRetriableSheet('s1_crowdhype', STAGE1_SMOKES_CROWD_HYPE_URL, (chImg) => {
    extractSmokesCrowdAndHypeSprites(chImg);
  });

  loadRetriableSheet('s1_sidecrowd', STAGE1_SMOKES_SIDE_CROWD_URL, (scImg) => {
    extractSmokesSideCrowds(scImg);
  });

  loadRetriableSheet('s1_ringfloor', STAGE1_SMOKES_RING_FLOOR_URL, (rfImg) => {
    extractSmokesFloorPlanks(rfImg);
  });

  loadRetriableSheet('s1_brickwin', STAGE1_SMOKES_WALL_WINDOWS_URL, (wwImg) => {
    const nw = wwImg.naturalWidth || 1080;
    const nh = wwImg.naturalHeight || 2340;
    const sx = nw / 1080;
    const sy = nh / 2340;

    const brickC = document.createElement('canvas');
    brickC.width = 360;
    brickC.height = 141;
    const bctx = brickC.getContext('2d');
    if (bctx) {
      bctx.imageSmoothingEnabled = true;
      bctx.drawImage(
        wwImg,
        0,
        Math.round(398 * sy),
        nw,
        Math.round(423 * sy),
        0,
        0,
        brickC.width,
        brickC.height
      );
      smokesBrickWallSprite = brickC;
    }

    const winC = document.createElement('canvas');
    winC.width = 216;
    winC.height = 76;
    const wctx = winC.getContext('2d');
    if (wctx) {
      wctx.imageSmoothingEnabled = true;
      wctx.drawImage(
        wwImg,
        Math.round(110 * sx),
        Math.round(1114 * sy),
        Math.round(859 * sx),
        Math.round(301 * sy),
        0,
        0,
        winC.width,
        winC.height
      );
      smokesWindowBankSprite = winC;
    }
  });

  // Priority 1 (staggered): Marquee sign, posters/clock, wall gloves/ropes, bags
  loadRetriableSheet(
    's1_sign',
    STAGE1_SMOKES_SIGN_URL,
    (signImg) => {
      smokesSignSprite = cropSmokesRegion(
        signImg,
        68 / 1080,
        824 / 2340,
        1012 / 1080,
        1126 / 2340,
        252,
        80,
        () => true
      );
    },
    100
  );

  loadRetriableSheet(
    's1_posters',
    STAGE1_SMOKES_POSTERS_CLOCK_URL,
    (pcImg) => {
      smokesPosterSprites = [
        cropSmokesRegion(pcImg, 31 / 1080, 805 / 2340, 264 / 1080, 1137 / 2340, 56, 80),
        cropSmokesRegion(pcImg, 295 / 1080, 805 / 2340, 528 / 1080, 1137 / 2340, 56, 80),
        cropSmokesRegion(pcImg, 815 / 1080, 805 / 2340, 1048 / 1080, 1137 / 2340, 56, 80),
      ];
      smokesClockSprite = cropSmokesRegion(
        pcImg,
        571 / 1080,
        865 / 2340,
        778 / 1080,
        1079 / 2340,
        52,
        54
      );
    },
    140
  );

  loadRetriableSheet(
    's1_gloves',
    STAGE1_SMOKES_GLOVES_ROPES_URL,
    (grImg) => {
      smokesGlovesRopesSprites = extractSmokesCenteredFrames(
        grImg,
        [
          { x0: 25, x1: 248, pivotX: 136 },
          { x0: 295, x1: 530, pivotX: 410 },
          { x0: 565, x1: 788, pivotX: 676 },
          { x0: 830, x1: 1062, pivotX: 944 },
        ],
        864,
        1075,
        122,
        74,
        66,
        true
      );
    },
    180
  );

  loadRetriableSheet(
    's1_doubleend',
    STAGE1_SMOKES_DOUBLE_END_URL,
    (deImg) => {
      smokesDoubleEndSprites = extractSmokesCenteredFrames(
        deImg,
        [
          { x0: 39, x1: 233, pivotX: 136 },
          { x0: 324, x1: 521, pivotX: 402 },
          { x0: 577, x1: 771, pivotX: 674 },
          { x0: 824, x1: 1021, pivotX: 944 },
        ],
        316,
        1618,
        128,
        48,
        196,
        true
      );
    },
    220
  );

  loadRetriableSheet(
    's1_heavybag',
    STAGE1_SMOKES_HEAVY_BAG_URL,
    (hbImg) => {
      smokesHeavyBagSprites = extractSmokesCenteredFrames(
        hbImg,
        [
          { x0: 42, x1: 227, pivotX: 134 },
          { x0: 289, x1: 525, pivotX: 486 },
          { x0: 582, x1: 767, pivotX: 675 },
          { x0: 824, x1: 1059, pivotX: 863 },
        ],
        250,
        1318,
        202,
        84,
        220,
        true
      );
    },
    260
  );
}

// =============================================================================
// STAGE 5 SWEET SCIENCE GYM — PIXEL-ART ANIMATED SPRITE SHEETS (12 ASSETS)
// =============================================================================
const STAGE5_SWEET_WOMAN_PINK_URL =
  '/assets/aistudio/Screenshot_20261212_225600_Google_3680c1d6.jpg';
const STAGE5_SWEET_NEON_SIGN_URL =
  '/assets/aistudio/Screenshot_20261216_221414_Google_14499f35.jpg';
const STAGE5_SWEET_NEON_TUBE_URL =
  '/assets/aistudio/Screenshot_20261212_230112_Google_ad14717e.jpg';
const STAGE5_SWEET_MAN_RED_URL =
  '/assets/aistudio/Screenshot_20261212_224656_Google_ee25821a.jpg';
const STAGE5_SWEET_VIP_BAR_URL =
  '/assets/aistudio/Screenshot_20261212_225207_Google_b39bd8c5.jpg';
const STAGE5_SWEET_MAN_PURPLE_URL =
  '/assets/aistudio/Screenshot_20261212_224408_Google_dce2075f.jpg';
const STAGE5_SWEET_RING_CANVAS_URL =
  '/assets/aistudio/Screenshot_20261212_223327_Google_c5b9f30e.jpg';
const STAGE5_SWEET_SPEED_BAG_URL =
  '/assets/aistudio/Screenshot_20261212_224115_Google_98cb96ec.jpg';
const STAGE5_SWEET_RED_BAG_URL =
  '/assets/aistudio/Screenshot_20261212_222337_Google_0626fe00.jpg';
const STAGE5_SWEET_BLUE_BAG_URL =
  '/assets/aistudio/Screenshot_20261212_222406_Google_df9d6a0b.jpg';
const STAGE5_SWEET_NEON_ROPES_URL =
  '/assets/aistudio/Screenshot_20261212_222817_Google_b9a8db02.jpg';
const STAGE5_SWEET_DJ_BOOTH_URL =
  '/assets/aistudio/Screenshot_20261212_222252_Google_1f6c3b8a.jpg';
const STAGE5_SWEET_DANCER_CROWD_A_URL =
  '/assets/aistudio/Screenshot_20261216_220556_Google_19ec6072.jpg';
const STAGE5_SWEET_DANCER_CROWD_B_URL =
  '/assets/aistudio/Screenshot_20261216_220408_Google_5d12d2bf.jpg';

let sweetScienceGymSpritesLoaded = false;
let sweetNeonSignFrames: HTMLCanvasElement[] = [];
let sweetNeonTubeFrames: HTMLCanvasElement[] = [];
let sweetDjBoothFrames: HTMLCanvasElement[] = [];
let sweetVipBarFrames: HTMLCanvasElement[] = [];
let sweetSpeedBagFrames: HTMLCanvasElement[] = [];
let sweetRedBagFrames: HTMLCanvasElement[] = [];
let sweetBlueBagFrames: HTMLCanvasElement[] = [];
let sweetWomanPinkFrames: HTMLCanvasElement[] = [];
let sweetManRedFrames: HTMLCanvasElement[] = [];
let sweetManPurpleFrames: HTMLCanvasElement[] = [];
let sweetRingCanvasFrames: HTMLCanvasElement[] = [];
let sweetRingRopesBackFrames: HTMLCanvasElement[] = [];
let sweetRingRopesFrontFrames: HTMLCanvasElement[] = [];
const sweetDancerCrowdLeftOuter: Array<HTMLCanvasElement | null> = [null, null];
const sweetDancerCrowdLeftInner: Array<HTMLCanvasElement | null> = [null, null];
const sweetDancerCrowdRightInner: Array<HTMLCanvasElement | null> = [null, null];
const sweetDancerCrowdRightOuter: Array<HTMLCanvasElement | null> = [null, null];

/**
 * Flood-fill removes a dark uniform background from an opaque pixel-art sprite
 * while preserving all internal dark outlines, dark jeans, vinyls, and chains.
 */
function keyOutSweetDarkBackground(
  cctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  bgTol: number = 22,
  softGlowTol: number = 0
): void {
  const imgData = cctx.getImageData(0, 0, w, h);
  const d = imgData.data;

  // Sample average dark background color ONLY from opaque dark border pixels
  // (ignoring transparent padding pixels added by pivot alignment)
  let bgR = 0;
  let bgG = 0;
  let bgB = 0;
  let count = 0;
  const samplePixel = (pIdx: number) => {
    const i = pIdx * 4;
    if (d[i + 3] >= 200 && d[i] < 45 && d[i + 1] < 45 && d[i + 2] < 55) {
      bgR += d[i];
      bgG += d[i + 1];
      bgB += d[i + 2];
      count++;
    }
  };
  for (let x = 0; x < w; x += 2) {
    samplePixel(x);
    samplePixel((h - 1) * w + x);
  }
  for (let y = 1; y < h - 1; y += 2) {
    samplePixel(y * w);
    samplePixel(y * w + (w - 1));
  }
  if (count > 0) {
    bgR = Math.round(bgR / count);
    bgG = Math.round(bgG / count);
    bgB = Math.round(bgB / count);
  } else {
    bgR = 18;
    bgG = 15;
    bgB = 24;
  }

  const total = w * h;
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isBg = (pIdx: number): boolean => {
    const i = pIdx * 4;
    // Allow BFS to flow freely through already-transparent canvas margins into the drawn sprite's dark backdrop
    if (d[i + 3] < 16) return true;
    const dr = Math.abs(d[i] - bgR);
    const dg = Math.abs(d[i + 1] - bgG);
    const db = Math.abs(d[i + 2] - bgB);
    return Math.max(dr, dg, db) <= bgTol;
  };

  const enqueue = (pIdx: number) => {
    if (!visited[pIdx] && isBg(pIdx)) {
      visited[pIdx] = 1;
      queue[tail++] = pIdx;
    }
  };

  for (let x = 0; x < w; x++) {
    enqueue(x);
    enqueue((h - 1) * w + x);
  }
  for (let y = 1; y < h - 1; y++) {
    enqueue(y * w);
    enqueue(y * w + (w - 1));
  }

  while (head < tail) {
    const cur = queue[head++];
    d[cur * 4 + 3] = 0;
    const cx = cur % w;
    const cy = (cur - cx) / w;
    if (cx > 0) enqueue(cur - 1);
    if (cx < w - 1) enqueue(cur + 1);
    if (cy > 0) enqueue(cur - w);
    if (cy < h - 1) enqueue(cur + w);
  }

  // Optional soft feather on near-background dark/glow fringe touching removed bg
  if (softGlowTol > 0) {
    const passes = 2;
    for (let pass = 0; pass < passes; pass++) {
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const p = y * w + x;
          const i = p * 4;
          if (d[i + 3] === 0) continue;
          const hasTransparentNeighbor =
            d[(p - 1) * 4 + 3] === 0 ||
            d[(p + 1) * 4 + 3] === 0 ||
            d[(p - w) * 4 + 3] === 0 ||
            d[(p + w) * 4 + 3] === 0;
          if (!hasTransparentNeighbor) continue;
          const dr = Math.max(0, d[i] - bgR);
          const dg = Math.max(0, d[i + 1] - bgG);
          const db = Math.max(0, d[i + 2] - bgB);
          const peak = Math.max(dr, dg, db);
          if (peak <= softGlowTol) {
            const frac = Math.max(0, Math.min(1, (peak - 4) / Math.max(1, softGlowTol - 4)));
            d[i + 3] = Math.round(d[i + 3] * frac);
          }
        }
      }
    }
  }

  cctx.putImageData(imgData, 0, 0);
}

/**
 * Extracts glowing neon artwork on a black/near-black background into smooth
 * premultiplied-free RGBA so red/pink/blue neon blooms seamlessly over dark walls
 * while preserving metal brackets, chains, and corner post hardware.
 */
function keyOutSweetNeonGlow(
  cctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  bgFloor: [number, number, number],
  lowCut: number = 8,
  highCut: number = 42
): void {
  const imgData = cctx.getImageData(0, 0, w, h);
  const d = imgData.data;
  const [bgR, bgG, bgB] = bgFloor;
  const span = Math.max(1, highCut - lowCut);

  for (let i = 0; i < d.length; i += 4) {
    const dr = Math.max(0, d[i] - bgR);
    const dg = Math.max(0, d[i + 1] - bgG);
    const db = Math.max(0, d[i + 2] - bgB);
    const peak = Math.max(dr, dg, db);
    if (peak <= lowCut) {
      d[i + 3] = 0;
    } else if (peak < highCut) {
      const a = (peak - lowCut) / span;
      // Lift RGB out of the black floor so soft neon edges stay luminous
      const lift = 1 / Math.max(0.28, a);
      d[i] = Math.min(255, Math.round(dr * lift));
      d[i + 1] = Math.min(255, Math.round(dg * lift));
      d[i + 2] = Math.min(255, Math.round(db * lift));
      d[i + 3] = Math.round(a * 255);
    }
  }

  cctx.putImageData(imgData, 0, 0);
}

/**
 * Extracts pivot-aligned horizontal frames (4 frames side-by-side in 1080x2340)
 * from Sweet Science sprite sheets. Supports either opaque dark-bg flood-fill
 * or luminous neon-bloom alpha extraction.
 */
function extractSweetPivotFrames(
  img: HTMLImageElement,
  specs: Array<{ x0: number; x1: number; pivotX: number }>,
  y0: number,
  y1: number,
  halfSpanSrc: number,
  outW: number,
  outH: number,
  mode: 'opaque' | 'opaque_soft' | 'neon',
  neonFloor: [number, number, number] = [0, 0, 0],
  alignBottom: boolean = false
): HTMLCanvasElement[] {
  const nw = img.naturalWidth || 1080;
  const nh = img.naturalHeight || 2340;
  const sxScale = nw / 1080;
  const syScale = nh / 2340;
  const fullSrcW = halfSpanSrc * 2;
  const srcH = y1 - y0;

  return specs.map((sp) => {
    const c = document.createElement('canvas');
    c.width = outW;
    c.height = outH;
    const cctx = c.getContext('2d');
    if (!cctx) return c;
    cctx.imageSmoothingEnabled = true;

    const frameSrcW = sp.x1 - sp.x0;
    const relLeft = (sp.x0 - (sp.pivotX - halfSpanSrc)) / fullSrcW;
    const dstX = Math.round(relLeft * outW);
    const dstW = Math.max(1, Math.round((frameSrcW / fullSrcW) * outW));
    const dstY = alignBottom ? outH - Math.round((srcH / srcH) * outH) : 0;

    cctx.drawImage(
      img,
      Math.round(sp.x0 * sxScale),
      Math.round(y0 * syScale),
      Math.round(frameSrcW * sxScale),
      Math.round(srcH * syScale),
      dstX,
      dstY,
      dstW,
      outH
    );

    if (mode === 'neon') {
      keyOutSweetNeonGlow(cctx, outW, outH, neonFloor, 8, 44);
    } else if (mode === 'opaque_soft') {
      keyOutSweetDarkBackground(cctx, outW, outH, 18, 26);
    } else {
      keyOutSweetDarkBackground(cctx, outW, outH, 22, 14);
    }
    return c;
  });
}

/**
 * Shared screen-space rect calculator for Sweet Science's 4-frame neon ring
 * canvas mat and matching back/front neon rope layers so fighters box cleanly
 * on top of the "Sweet Science" logo and behind the glowing front neon ropes.
 */
function getSweetScienceRingRects(
  ringLeftSX: number,
  ringRightSX: number,
  metrics: ViewportMetrics
): {
  canvasRect: { x: number; y: number; w: number; h: number };
  ropesRect: { x: number; y: number; w: number; h: number };
  frontLeft: number;
  frontRight: number;
  matTop: number;
  matBottom: number;
} {
  const { laneTop, laneHeight } = metrics;
  const roadTop = laneTop;
  const frontLeft = ringLeftSX - 2;
  const frontRight = ringRightSX + 2;
  const matTop = roadTop + 5;
  const matBottom = laneTop + laneHeight - 10;
  const matH = Math.max(42, matBottom - matTop);
  const ringBodyW = Math.max(40, frontRight - frontLeft);
  const centerX = (frontLeft + frontRight) * 0.5;

  // Canvas trapezoid sprite sits snugly over the raised ring platform
  const canvasW = Math.round(ringBodyW + 10);
  const canvasH = Math.round(matH + 6);
  const canvasX = Math.round(centerX - canvasW * 0.5);
  const canvasY = Math.round(matTop - 2);

  // Neon ring ropes sprite wraps the canvas mat:
  // Back post bottoms sit at relY ≈ 0.27 (aligned to matTop),
  // Front post bottoms sit at relY ≈ 0.98 (aligned to matBottom + 5).
  const ropesW = Math.round(canvasW * (516 / 474));
  const ropesH = Math.round((matH + 6) / 0.71);
  const ropesX = Math.round(centerX - ropesW * 0.5);
  const ropesY = Math.round(matBottom + 5 - ropesH * 0.985);

  return {
    canvasRect: { x: canvasX, y: canvasY, w: canvasW, h: canvasH },
    ropesRect: { x: ropesX, y: ropesY, w: ropesW, h: ropesH },
    frontLeft,
    frontRight,
    matTop,
    matBottom,
  };
}

/**
 * Exact trapezoidal playable mat bounds for Stage 5 Sweet Science's neon boxing ring
 * so neither fighter's feet, shadow, nor stance can step outside the angled left/right ropes.
 */
export function getStage5SweetScienceRingBounds(
  y: number,
  laneHeight: number
): { minX: number; maxX: number; minY: number; maxY: number } {
  const matH = Math.max(42, laneHeight - 15);
  // Measured playable canvas surface inside RING_CANVAS spans ~0.22..0.76 of canvasH
  // (below ~0.78 is the dark front apron skirt outside the front ropes; above ~0.22 is behind the back ropes).
  const minY = Math.round(5 + matH * 0.24);
  const maxY = Math.max(minY + 18, Math.round(5 + matH * 0.74));
  const clampedY = Math.max(minY, Math.min(maxY, y));
  const t = maxY > minY ? (clampedY - minY) / (maxY - minY) : 0.5;

  // Measured inner neon ropes taper from ~1274..1467 at the back to ~1263..1478 at the front.
  // Keeping a ~29px stance/body inset guarantees neither fighter's boots, shadow, nor lunge
  // ever steps onto or outside the angled side ropes at any depth.
  const leftBack = STAGE5_RING_LEFT + 52; // 1304
  const leftFront = STAGE5_RING_LEFT + 40; // 1292
  const rightBack = STAGE5_RING_RIGHT - 52; // 1436
  const rightFront = STAGE5_RING_RIGHT - 40; // 1448

  const minX = Math.round(leftBack + (leftFront - leftBack) * t);
  const maxX = Math.round(rightBack + (rightFront - rightBack) * t);
  return { minX, maxX, minY, maxY };
}

function ensureSweetScienceGymSpritesLoaded(): void {
  if (typeof Image === 'undefined') return;
  sweetScienceGymSpritesLoaded = true;

  // Priority 0 (immediate): Ring canvas, neon ropes, and VIP bar (core readiness checks)
  loadRetriableSheet('s5_ringcanvas', STAGE5_SWEET_RING_CANVAS_URL, (rcImg) => {
    const nw = rcImg.naturalWidth || 1080;
    const nh = rcImg.naturalHeight || 2340;
    const sx = nw / 1080;
    const sy = nh / 2340;
    const quads = [
      { x0: 28, y0: 504, x1: 512, y1: 794 },
      { x0: 568, y0: 504, x1: 1052, y1: 794 },
      { x0: 28, y0: 1224, x1: 512, y1: 1514 },
      { x0: 568, y0: 1224, x1: 1052, y1: 1514 },
    ];
    sweetRingCanvasFrames = quads.map((q) => {
      const c = document.createElement('canvas');
      c.width = 280;
      c.height = 168;
      const cctx = c.getContext('2d');
      if (!cctx) return c;
      cctx.imageSmoothingEnabled = true;
      cctx.drawImage(
        rcImg,
        Math.round(q.x0 * sx),
        Math.round(q.y0 * sy),
        Math.round((q.x1 - q.x0) * sx),
        Math.round((q.y1 - q.y0) * sy),
        0,
        0,
        c.width,
        c.height
      );
      keyOutSweetDarkBackground(cctx, c.width, c.height, 20, 14);
      return c;
    });
  });

  loadRetriableSheet('s5_ringropes', STAGE5_SWEET_NEON_ROPES_URL, (nrImg) => {
    const nw = nrImg.naturalWidth || 1080;
    const nh = nrImg.naturalHeight || 2340;
    const sx = nw / 1080;
    const sy = nh / 2340;
    const quads = [
      { x0: 10, y0: 572, x1: 528, y1: 956 },
      { x0: 550, y0: 572, x1: 1068, y1: 956 },
      { x0: 10, y0: 1126, x1: 528, y1: 1510 },
      { x0: 550, y0: 1126, x1: 1068, y1: 1510 },
    ];
    const outW = 304;
    const outH = 224;
    const splitY = Math.round(outH * 0.708);
    const backs: HTMLCanvasElement[] = [];
    const fronts: HTMLCanvasElement[] = [];

    for (const q of quads) {
      const full = document.createElement('canvas');
      full.width = outW;
      full.height = outH;
      const fctx = full.getContext('2d');
      if (!fctx) continue;
      fctx.imageSmoothingEnabled = true;
      fctx.drawImage(
        nrImg,
        Math.round(q.x0 * sx),
        Math.round(q.y0 * sy),
        Math.round((q.x1 - q.x0) * sx),
        Math.round((q.y1 - q.y0) * sy),
        0,
        0,
        outW,
        outH
      );
      keyOutSweetNeonGlow(fctx, outW, outH, [13, 11, 20], 9, 40);

      const backC = document.createElement('canvas');
      backC.width = outW;
      backC.height = outH;
      const bctx = backC.getContext('2d');
      if (bctx) {
        bctx.drawImage(full, 0, 0, outW, splitY, 0, 0, outW, splitY);
      }

      const frontC = document.createElement('canvas');
      frontC.width = outW;
      frontC.height = outH;
      const frctx = frontC.getContext('2d');
      if (frctx) {
        frctx.drawImage(
          full,
          0,
          splitY,
          outW,
          outH - splitY,
          0,
          splitY,
          outW,
          outH - splitY
        );
      }

      backs.push(backC);
      fronts.push(frontC);
    }
    sweetRingRopesBackFrames = backs;
    sweetRingRopesFrontFrames = fronts;
  });

  loadRetriableSheet('s5_vipbar', STAGE5_SWEET_VIP_BAR_URL, (barImg) => {
    sweetVipBarFrames = extractSweetPivotFrames(
      barImg,
      [
        { x0: 6, x1: 264, pivotX: 135 },
        { x0: 274, x1: 534, pivotX: 404 },
        { x0: 542, x1: 804, pivotX: 673 },
        { x0: 814, x1: 1072, pivotX: 943 },
      ],
      852,
      1112,
      132,
      128,
      126,
      'opaque_soft'
    );
  });

  // Priority 1 (staggered): Hanging Red/Blue Animated Neon Sign, DJ booth, neon tubes
  loadRetriableSheet(
    's5_sign',
    STAGE5_SWEET_NEON_SIGN_URL,
    (signImg) => {
      sweetNeonSignFrames = extractSweetNeonSignCheckerFrames(signImg);
    },
    100
  );

  loadRetriableSheet(
    's5_dj',
    STAGE5_SWEET_DJ_BOOTH_URL,
    (djImg) => {
      sweetDjBoothFrames = extractSweetPivotFrames(
        djImg,
        [
          { x0: 6, x1: 264, pivotX: 134 },
          { x0: 274, x1: 534, pivotX: 404 },
          { x0: 544, x1: 804, pivotX: 674 },
          { x0: 814, x1: 1074, pivotX: 944 },
        ],
        852,
        1102,
        132,
        128,
        122,
        'opaque'
      );
    },
    130
  );

  loadRetriableSheet(
    's5_tube',
    STAGE5_SWEET_NEON_TUBE_URL,
    (tubeImg) => {
      sweetNeonTubeFrames = extractSweetPivotFrames(
        tubeImg,
        [
          { x0: 44, x1: 226, pivotX: 135 },
          { x0: 314, x1: 496, pivotX: 405 },
          { x0: 584, x1: 766, pivotX: 675 },
          { x0: 852, x1: 1036, pivotX: 944 },
        ],
        584,
        1360,
        94,
        36,
        148,
        'neon',
        [0, 0, 0]
      );
    },
    160
  );

  // Priority 2 (staggered): Punching bags & lounge spectators
  loadRetriableSheet(
    's5_speedbag',
    STAGE5_SWEET_SPEED_BAG_URL,
    (sbImg) => {
      sweetSpeedBagFrames = extractSweetPivotFrames(
        sbImg,
        [
          { x0: 20, x1: 276, pivotX: 169 },
          { x0: 305, x1: 524, pivotX: 416 },
          { x0: 555, x1: 804, pivotX: 663 },
          { x0: 805, x1: 1022, pivotX: 911 },
        ],
        786,
        1098,
        156,
        96,
        96,
        'opaque'
      );
    },
    200
  );

  loadRetriableSheet(
    's5_redbag',
    STAGE5_SWEET_RED_BAG_URL,
    (rbImg) => {
      sweetRedBagFrames = extractSweetPivotFrames(
        rbImg,
        [
          { x0: 40, x1: 226, pivotX: 182 },
          { x0: 320, x1: 476, pivotX: 430 },
          { x0: 612, x1: 748, pivotX: 666 },
          { x0: 856, x1: 1040, pivotX: 896 },
        ],
        724,
        1160,
        150,
        92,
        136,
        'opaque'
      );
    },
    230
  );

  loadRetriableSheet(
    's5_bluebag',
    STAGE5_SWEET_BLUE_BAG_URL,
    (bbImg) => {
      sweetBlueBagFrames = extractSweetPivotFrames(
        bbImg,
        [
          { x0: 40, x1: 226, pivotX: 182 },
          { x0: 320, x1: 476, pivotX: 430 },
          { x0: 612, x1: 748, pivotX: 666 },
          { x0: 856, x1: 1040, pivotX: 896 },
        ],
        724,
        1160,
        150,
        92,
        136,
        'opaque'
      );
    },
    260
  );

  loadRetriableSheet(
    's5_womanpink',
    STAGE5_SWEET_WOMAN_PINK_URL,
    (wpImg) => {
      sweetWomanPinkFrames = extractSweetPivotFrames(
        wpImg,
        [
          { x0: 30, x1: 250, pivotX: 141 },
          { x0: 305, x1: 515, pivotX: 409 },
          { x0: 564, x1: 786, pivotX: 674 },
          { x0: 818, x1: 1020, pivotX: 935 },
        ],
        740,
        1212,
        124,
        74,
        142,
        'opaque',
        [0, 0, 0],
        true
      );
    },
    300
  );

  loadRetriableSheet(
    's5_manred',
    STAGE5_SWEET_MAN_RED_URL,
    (mrImg) => {
      sweetManRedFrames = extractSweetPivotFrames(
        mrImg,
        [
          { x0: 34, x1: 250, pivotX: 141 },
          { x0: 305, x1: 516, pivotX: 410 },
          { x0: 564, x1: 786, pivotX: 674 },
          { x0: 818, x1: 1020, pivotX: 935 },
        ],
        748,
        1212,
        124,
        74,
        140,
        'opaque',
        [0, 0, 0],
        true
      );
    },
    330
  );

  loadRetriableSheet(
    's5_manpurple',
    STAGE5_SWEET_MAN_PURPLE_URL,
    (mpImg) => {
      sweetManPurpleFrames = extractSweetPivotFrames(
        mpImg,
        [
          { x0: 30, x1: 255, pivotX: 142 },
          { x0: 290, x1: 520, pivotX: 411 },
          { x0: 554, x1: 778, pivotX: 668 },
          { x0: 818, x1: 1048, pivotX: 935 },
        ],
        792,
        1212,
        128,
        78,
        128,
        'opaque',
        [0, 0, 0],
        true
      );
    },
    360
  );

  loadRetriableSheet(
    's5_dancercrowd_a',
    STAGE5_SWEET_DANCER_CROWD_A_URL,
    (imgA) => {
      extractSweetDancerCrowdSheet(imgA, 0);
    },
    390
  );

  loadRetriableSheet(
    's5_dancercrowd_b',
    STAGE5_SWEET_DANCER_CROWD_B_URL,
    (imgB) => {
      extractSweetDancerCrowdSheet(imgB, 1);
    },
    420
  );
}

/**
 * Extracts all 8 frames (Row 0: 4 crimson-red pulse frames, Row 1: 4 cyan-blue pulse frames)
 * from the 1080×2340 checkerboard-backed "SWEET SCIENCE BOXING GYM" hanging sign sheet
 * with consistent fixed-window framing so the sign never jitters as its glow pulses.
 */
function extractSweetNeonSignCheckerFrames(src: HTMLImageElement): HTMLCanvasElement[] {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return [];
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;
  if (nw < 100 || nh < 100) return [];

  // Measured 2 rows × 4 cols in 1080×2340 — cropped tightly around the bolted sign box & neon glow
  // with the tall upper chains trimmed off so the entire sign hangs clearly visible in the gym:
  // Row 0 (red neon): y=805..955 (h=150), Row 1 (blue neon): y=1035..1185 (h=150)
  const rowYs = [805, 1035];
  const cellH1080 = 150;
  const colXs = [1, 271, 540, 809];
  const cellW1080 = 267;

  const isChecker = (r: number, g: number, b: number, loose: boolean): boolean => {
    const tol = loose ? 13 : 8;
    if (
      Math.abs(r - 38) <= tol &&
      Math.abs(g - 41) <= tol &&
      Math.abs(b - 48) <= tol + 1
    ) {
      return true;
    }
    if (
      Math.abs(r - 53) <= tol &&
      Math.abs(g - 56) <= tol &&
      Math.abs(b - 63) <= tol + 1
    ) {
      return true;
    }
    const minR = loose ? 30 : 34;
    const maxR = loose ? 63 : 58;
    return (
      r >= minR &&
      r <= maxR &&
      Math.abs(g - r - 3) <= (loose ? 6 : 4) &&
      Math.abs(b - r - 10) <= (loose ? 7 : 5)
    );
  };

  const outFrames: HTMLCanvasElement[] = [];
  const outW = 224;
  const outH = 126;

  for (const ry of rowYs) {
    const sy = Math.round((ry / 2340) * nh);
    const sh = Math.min(nh - sy, Math.round((cellH1080 / 2340) * nh));
    for (const cx of colXs) {
      const sx = Math.round((cx / 1080) * nw);
      const sw = Math.min(nw - sx, Math.round((cellW1080 / 1080) * nw));
      if (sw <= 16 || sh <= 16) continue;

      const nativeC = document.createElement('canvas');
      nativeC.width = sw;
      nativeC.height = sh;
      const nctx = nativeC.getContext('2d');
      if (!nctx) continue;
      try {
        nctx.drawImage(src, sx, sy, sw, sh, 0, 0, sw, sh);
      } catch {
        continue;
      }

      let imgData: ImageData;
      try {
        imgData = nctx.getImageData(0, 0, sw, sh);
      } catch {
        continue;
      }
      const d = imgData.data;
      const total = sw * sh;
      const cleared = new Uint8Array(total);
      const queue = new Int32Array(total);
      let qHead = 0;
      let qTail = 0;

      const enqueue = (idx: number) => {
        if (cleared[idx]) return;
        const o = idx * 4;
        if (isChecker(d[o], d[o + 1], d[o + 2], true)) {
          cleared[idx] = 1;
          d[o + 3] = 0;
          queue[qTail++] = idx;
        }
      };

      // 1) Flood-fill exterior checkerboard from all 4 edges
      for (let x = 0; x < sw; x++) {
        enqueue(x);
        enqueue((sh - 1) * sw + x);
      }
      for (let y = 1; y < sh - 1; y++) {
        enqueue(y * sw);
        enqueue(y * sw + (sw - 1));
      }
      while (qHead < qTail) {
        const idx = queue[qHead++];
        const x = idx % sw;
        const y = (idx - x) / sw;
        if (x > 0) enqueue(idx - 1);
        if (x + 1 < sw) enqueue(idx + 1);
        if (y > 0) enqueue(idx - sw);
        if (y + 1 < sh) enqueue(idx + sw);
      }

      // 2) Clear any tiny enclosed checkerboard pixels in the trimmed top bracket margin
      const chainLimitY = Math.round(sh * 0.14);
      for (let y = 1; y < chainLimitY; y++) {
        for (let x = 1; x < sw - 1; x++) {
          const idx = y * sw + x;
          if (cleared[idx]) continue;
          const o = idx * 4;
          if (isChecker(d[o], d[o + 1], d[o + 2], false)) {
            cleared[idx] = 1;
            d[o + 3] = 0;
          }
        }
      }

      // 3) Soften 1px checkerboard anti-alias fringe around outer sign/chain silhouette
      for (let y = 1; y < sh - 1; y++) {
        for (let x = 1; x < sw - 1; x++) {
          const idx = y * sw + x;
          if (cleared[idx]) continue;
          if (
            !cleared[idx - 1] &&
            !cleared[idx + 1] &&
            !cleared[idx - sw] &&
            !cleared[idx + sw]
          ) {
            continue;
          }
          const o = idx * 4;
          const r = d[o];
          const g = d[o + 1];
          const b = d[o + 2];
          if (r >= 24 && r <= 72 && Math.abs(g - r) <= 9 && b >= r + 2 && b <= r + 18) {
            d[o + 3] = Math.round(d[o + 3] * 0.22);
          }
        }
      }

      nctx.putImageData(imgData, 0, 0);

      const outC = document.createElement('canvas');
      outC.width = outW;
      outC.height = outH;
      const octx = outC.getContext('2d');
      if (octx) {
        octx.imageSmoothingEnabled = true;
        octx.imageSmoothingQuality = 'high';
        octx.drawImage(nativeC, 0, 0, outW, outH);
        outFrames.push(outC);
      } else {
        outFrames.push(nativeC);
      }
    }
  }
  return outFrames;
}

/**
 * Extracts the 4 neon club-dancer crowd clusters from a 1080×2340 checkerboard-backed
 * Sweet Science gym dancer sheet at native resolution before trimming and scaling,
 * removing both exterior and enclosed checkerboard tiles while keeping dark outlines
 * and vibrant neon outfits intact.
 */
function extractSweetDancerCrowdSheet(src: HTMLImageElement, frameIdx: 0 | 1): void {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;
  if (nw < 100 || nh < 100) return;

  // Measured cell bounds in 1080×2340 checkerboard sheets (y=780..1176)
  const cropY = Math.round((780 / 2340) * nh);
  const cropH = Math.round((396 / 2340) * nh);
  const cols: Array<{
    sx: number;
    sw: number;
    target: Array<HTMLCanvasElement | null>;
  }> = [
    { sx: 6, sw: 256, target: sweetDancerCrowdLeftOuter },
    { sx: 268, sw: 268, target: sweetDancerCrowdLeftInner },
    { sx: 538, sw: 268, target: sweetDancerCrowdRightInner },
    { sx: 808, sw: 268, target: sweetDancerCrowdRightOuter },
  ];

  const isCheckerColor = (r: number, g: number, b: number, loose: boolean): boolean => {
    const tol = loose ? 14 : 9;
    const nearDark =
      Math.abs(r - 38) <= tol && Math.abs(g - 41) <= tol && Math.abs(b - 48) <= tol + 1;
    if (nearDark) return true;
    const nearLight =
      Math.abs(r - 53) <= tol && Math.abs(g - 56) <= tol && Math.abs(b - 63) <= tol + 1;
    if (nearLight) return true;
    // Anti-aliased tile transition between dark (38,41,48) and light (53,56,63)
    const minR = loose ? 29 : 34;
    const maxR = loose ? 64 : 58;
    const gOffTol = loose ? 7 : 4;
    const bOffTol = loose ? 8 : 5;
    return (
      r >= minR &&
      r <= maxR &&
      Math.abs(g - r - 3) <= gOffTol &&
      Math.abs(b - r - 10) <= bOffTol
    );
  };

  for (const col of cols) {
    const sx = Math.round((col.sx / 1080) * nw);
    const sw = Math.min(nw - sx, Math.round((col.sw / 1080) * nw));
    if (sw <= 16 || cropH <= 16) continue;

    const nativeC = document.createElement('canvas');
    nativeC.width = sw;
    nativeC.height = cropH;
    const nctx = nativeC.getContext('2d');
    if (!nctx) continue;
    try {
      nctx.drawImage(src, sx, cropY, sw, cropH, 0, 0, sw, cropH);
    } catch {
      continue;
    }

    let imgData: ImageData;
    try {
      imgData = nctx.getImageData(0, 0, sw, cropH);
    } catch {
      continue;
    }
    const d = imgData.data;
    const total = sw * cropH;
    const cleared = new Uint8Array(total);
    const queue = new Int32Array(total);
    let qHead = 0;
    let qTail = 0;

    const enqueueIfChecker = (idx: number) => {
      if (cleared[idx]) return;
      const o = idx * 4;
      if (isCheckerColor(d[o], d[o + 1], d[o + 2], true)) {
        cleared[idx] = 1;
        d[o + 3] = 0;
        queue[qTail++] = idx;
      }
    };

    // 1) Flood-fill exterior checkerboard from all 4 borders
    for (let x = 0; x < sw; x++) {
      enqueueIfChecker(x);
      enqueueIfChecker((cropH - 1) * sw + x);
    }
    for (let y = 1; y < cropH - 1; y++) {
      enqueueIfChecker(y * sw);
      enqueueIfChecker(y * sw + (sw - 1));
    }
    while (qHead < qTail) {
      const idx = queue[qHead++];
      const x = idx % sw;
      const y = (idx - x) / sw;
      if (x > 0) enqueueIfChecker(idx - 1);
      if (x + 1 < sw) enqueueIfChecker(idx + 1);
      if (y > 0) enqueueIfChecker(idx - sw);
      if (y + 1 < cropH) enqueueIfChecker(idx + sw);
    }

    // 2) Clear enclosed interior checkerboard pockets between raised arms/legs
    const visited = new Uint8Array(total);
    const compBuf = new Int32Array(total);
    for (let i = 0; i < total; i++) {
      if (cleared[i] || visited[i]) continue;
      const o = i * 4;
      if (!isCheckerColor(d[o], d[o + 1], d[o + 2], false)) continue;
      let cHead = 0;
      let cTail = 0;
      visited[i] = 1;
      compBuf[cTail++] = i;
      let hasDark = false;
      let hasLight = false;
      while (cHead < cTail) {
        const idx = compBuf[cHead++];
        const po = idx * 4;
        if (d[po] <= 44) hasDark = true;
        if (d[po] >= 48) hasLight = true;
        const x = idx % sw;
        const y = (idx - x) / sw;
        const nbs = [
          x > 0 ? idx - 1 : -1,
          x + 1 < sw ? idx + 1 : -1,
          y > 0 ? idx - sw : -1,
          y + 1 < cropH ? idx + sw : -1,
        ];
        for (let k = 0; k < 4; k++) {
          const nb = nbs[k];
          if (nb < 0 || cleared[nb] || visited[nb]) continue;
          const no = nb * 4;
          if (isCheckerColor(d[no], d[no + 1], d[no + 2], false)) {
            visited[nb] = 1;
            compBuf[cTail++] = nb;
          }
        }
      }
      // Clear if it's a verified checkerboard gap (both tiles or clean pocket >= 14px)
      if ((hasDark && hasLight && cTail >= 10) || (cTail >= 18 && cTail <= 2200)) {
        for (let k = 0; k < cTail; k++) {
          const idx = compBuf[k];
          cleared[idx] = 1;
          d[idx * 4 + 3] = 0;
        }
      }
    }

    // 3) Soften 1px checkerboard anti-alias fringe touching cleared background
    for (let y = 1; y < cropH - 1; y++) {
      for (let x = 1; x < sw - 1; x++) {
        const idx = y * sw + x;
        if (cleared[idx]) continue;
        if (
          !cleared[idx - 1] &&
          !cleared[idx + 1] &&
          !cleared[idx - sw] &&
          !cleared[idx + sw]
        ) {
          continue;
        }
        const o = idx * 4;
        const r = d[o];
        const g = d[o + 1];
        const b = d[o + 2];
        if (r >= 24 && r <= 72 && Math.abs(g - r) <= 9 && b >= r + 2 && b <= r + 18) {
          d[o + 3] = Math.round(d[o + 3] * 0.25);
        }
      }
    }

    nctx.putImageData(imgData, 0, 0);
    const trimmed = trimTransparentCanvas(nativeC, 2);

    // Downscale crisply to high-res sprite height for smooth rendering
    const targetH = 196;
    const scale = targetH / Math.max(1, trimmed.height);
    const outW = Math.max(16, Math.round(trimmed.width * scale));
    const outC = document.createElement('canvas');
    outC.width = outW;
    outC.height = targetH;
    const octx = outC.getContext('2d');
    if (octx) {
      octx.imageSmoothingEnabled = true;
      octx.imageSmoothingQuality = 'high';
      octx.drawImage(trimmed, 0, 0, outW, targetH);
      col.target[frameIdx] = outC;
    } else {
      col.target[frameIdx] = trimmed;
    }
  }
}

export const STAGE8_STAIR_START_X = 936;
export const STAGE8_STAIR_STEP_W = 32.5;
export const STAGE8_STAIR_STEPS = 8;
export const STAGE8_STAIR_STEP_H = 12;

export type Stage8Zone =
  | 'subway_car'
  | 'subway_station'
  | 'subway_stairs'
  | 'skyscraper_hall'
  | 'nyc_rooftop';

export function getStage8Zone(cameraX: number): Stage8Zone {
  if (cameraX >= STAGE8_ROOFTOP_CAMERA_THRESHOLD) return 'nyc_rooftop';
  if (cameraX >= STAGE8_SKYSCRAPER_CAMERA_THRESHOLD) return 'skyscraper_hall';
  if (cameraX >= STAGE8_STAIRS_CAMERA_THRESHOLD) return 'subway_stairs';
  if (cameraX >= STAGE8_STATION_CAMERA_THRESHOLD) return 'subway_station';
  return 'subway_car';
}

export function getStage8StairElevation(
  worldX: number,
  cameraX: number
): number {
  if (getStage8Zone(cameraX) !== 'subway_stairs') return 0;
  if (worldX <= STAGE8_STAIR_START_X) return 0;
  const rawSteps = (worldX - STAGE8_STAIR_START_X) / STAGE8_STAIR_STEP_W;
  const clamped = Math.max(0, Math.min(STAGE8_STAIR_STEPS, rawSteps));
  const idx = Math.floor(clamped);
  const frac = clamped - idx;
  const riserBlend = Math.min(1, frac / 0.25);
  return Math.round((idx + riserBlend) * STAGE8_STAIR_STEP_H);
}

export function getStage8LaneBounds(
  laneHeight: number,
  cameraX: number
): { minY: number; maxY: number } {
  if (cameraX < STAGE8_STATION_CAMERA_THRESHOLD) {
    // Tighter close-quarters fight aisle inside the NYC subway car
    return {
      minY: Math.max(16, Math.round(laneHeight * 0.24)),
      maxY: Math.max(48, Math.round(laneHeight * 0.72)),
    };
  }
  if (
    cameraX >= STAGE8_STAIRS_CAMERA_THRESHOLD &&
    cameraX < STAGE8_SKYSCRAPER_CAMERA_THRESHOLD
  ) {
    // Keep fighters planted squarely on the 8 concrete subway exit steps & landings
    const minY = Math.max(48, Math.round(laneHeight * 0.42));
    return {
      minY,
      maxY: Math.min(laneHeight - 10, minY + 54),
    };
  }
  if (cameraX >= STAGE8_ROOFTOP_CAMERA_THRESHOLD) {
    // Inside The Champ's luxury penthouse boxing ring canvas
    return {
      minY: 14,
      maxY: Math.max(48, laneHeight - 15),
    };
  }
  return { minY: 4, maxY: laneHeight };
}

function isDrawableImage(
  img: HTMLImageElement | null | undefined
): img is HTMLImageElement {
  return Boolean(
    img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0
  );
}

const retriableSheetState = new Map<string, 'loading' | 'loaded'>();
const MAX_CONCURRENT_BG_SHEETS = 6;
let inFlightBgSheets = 0;
const bgSheetQueue: Array<() => void> = [];
const pendingBgBakes: Array<() => void> = [];
let bgBakeRafScheduled = false;

function flushBgBakes(): void {
  bgBakeRafScheduled = false;
  const startMs = typeof performance !== 'undefined' ? performance.now() : 0;
  let count = 0;
  while (pendingBgBakes.length > 0) {
    const job = pendingBgBakes.shift()!;
    job();
    count += 1;
    if (
      count >= 1 &&
      typeof performance !== 'undefined' &&
      performance.now() - startMs >= 10
    ) {
      break;
    }
  }
  if (pendingBgBakes.length > 0) {
    scheduleBgBakeFlush();
  }
}

function scheduleBgBakeFlush(): void {
  if (bgBakeRafScheduled) return;
  bgBakeRafScheduled = true;
  if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
    window.requestAnimationFrame(flushBgBakes);
  } else {
    flushBgBakes();
  }
}

function pumpBgSheetQueue(): void {
  while (inFlightBgSheets < MAX_CONCURRENT_BG_SHEETS && bgSheetQueue.length > 0) {
    const next = bgSheetQueue.shift()!;
    inFlightBgSheets += 1;
    next();
  }
}

function loadRetriableSheet(
  key: string,
  url: string,
  onReady: (img: HTMLImageElement) => void,
  delayMs = 0
): void {
  if (typeof Image === 'undefined') return;
  const st = retriableSheetState.get(key);
  if (st === 'loading' || st === 'loaded') return;
  retriableSheetState.set(key, 'loading');

  let attempt = 0;
  const enqueueAttempt = () => {
    bgSheetQueue.push(runAttempt);
    pumpBgSheetQueue();
  };

  const runAttempt = () => {
    const img = new Image();
    img.decoding = 'async';
    (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority =
      delayMs > 0 ? 'low' : 'high';

    let settled = false;
    let stallTimer: number | null = null;
    const clearStall = () => {
      if (stallTimer !== null && typeof window !== 'undefined') {
        window.clearTimeout(stallTimer);
        stallTimer = null;
      }
    };

    const releaseBgSlot = () => {
      inFlightBgSheets = Math.max(0, inFlightBgSheets - 1);
      pumpBgSheetQueue();
    };

    const handleFailure = () => {
      if (settled) return;
      settled = true;
      clearStall();
      releaseBgSlot();
      attempt += 1;
      if (attempt <= 2 && typeof window !== 'undefined') {
        window.setTimeout(enqueueAttempt, 300 * attempt);
        return;
      }
      retriableSheetState.delete(key);
    };

    if (typeof window !== 'undefined') {
      stallTimer = window.setTimeout(() => {
        img.onload = null;
        img.onerror = null;
        handleFailure();
      }, 7000);
    }

    img.onload = () => {
      if (settled) return;
      settled = true;
      clearStall();
      releaseBgSlot();
      if (img.naturalWidth <= 0 || img.naturalHeight <= 0) {
        settled = false;
        inFlightBgSheets += 1;
        handleFailure();
        return;
      }
      pendingBgBakes.push(() => {
        try {
          onReady(img);
          retriableSheetState.set(key, 'loaded');
        } catch {
          retriableSheetState.delete(key);
        }
      });
      scheduleBgBakeFlush();
    };
    img.onerror = handleFailure;

    img.src =
      attempt === 0
        ? url
        : url.includes('?')
        ? `${url}&r=${attempt}`
        : `${url}?r=${attempt}`;
  };

  if (delayMs > 0 && typeof window !== 'undefined') {
    window.setTimeout(enqueueAttempt, delayMs);
  } else {
    enqueueAttempt();
  }
}

function loadAsset(slot: LoadedImageAsset, src: string): void {
  if (typeof Image === 'undefined') return;
  if (slot.img) {
    // Clear broken element after cooldown so transient fetch errors can recover
    if (slot.img.complete && slot.img.naturalWidth === 0) {
      slot.img = null;
      slot.loaded = false;
    } else {
      return;
    }
  }
  if (Date.now() < slot.retryAt) return;

  const img = new Image();
  img.decoding = 'async';
  (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = 'high';
  img.onload = () => {
    try {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        slot.loaded = true;
      } else {
        slot.loaded = false;
        slot.img = null;
        slot.retryAt = Date.now() + 4000;
      }
    } catch {
      slot.loaded = false;
      slot.img = null;
      slot.retryAt = Date.now() + 4000;
    }
  };
  img.onerror = () => {
    slot.loaded = false;
    slot.img = null;
    slot.retryAt = Date.now() + 4000;
  };
  slot.img = img;
  img.src = src;
}

// =========================================================================
// Stage 8 The Greatest Coliseum custom sprite assets (Championship Ring + 4-Step Cheering Crowd)
// =========================================================================
const STAGE1_SMOKES_EXTERIOR_URL = '/assets/city/smokes_gym_exterior.png?v=1';
const STAGE2_LA_FORJA_EXTERIOR_URL = '/assets/city/la_forja_gym_exterior.png?v=1';
const STAGE3_HITMAN_EXTERIOR_URL = '/assets/city/hitman_gym_exterior.png?v=2';
const STAGE5_CLUB_FRAME_URLS = [
  '/assets/city/club_sweet_science_0.png?v=2',
  '/assets/city/club_sweet_science_1.png?v=2',
  '/assets/city/club_sweet_science_2.png?v=2',
  '/assets/city/club_sweet_science_3.png?v=2',
  '/assets/city/club_sweet_science_4.png?v=2',
  '/assets/city/club_sweet_science_5.png?v=2',
  '/assets/city/club_sweet_science_6.png?v=2',
  '/assets/city/club_sweet_science_7.png?v=2',
];
const STAGE8_COLISEUM_RING_URL = stage8ColiseumRingUrl;
const STAGE8_COLISEUM_EXTERIOR_URL = '/assets/city/gym_8.png?v=3';
const STAGE8_COLISEUM_CROWD_URL =
  '/assets/aistudio/Screenshot_20261213_134340_ChatGPT_70943e08.jpg';
const STAGE8_COLISEUM_CAMERAMAN_URL =
  '/assets/aistudio/Screenshot_20261217_091325_Google_6ed5713a.jpg';

let stage1SmokesExteriorSprite: HTMLImageElement | null = null;
let stage2LaForjaExteriorSprite: HTMLImageElement | null = null;
let stage3HitmanExteriorSprite: HTMLImageElement | null = null;
const clubSweetScienceFrames: Array<HTMLImageElement | null> = new Array(
  STAGE5_CLUB_FRAME_URLS.length
).fill(null);
let stage8ColiseumSpritesLoaded = false;
let coliseumExteriorSprite: HTMLImageElement | null = null;
let coliseumRingBackSprite: HTMLCanvasElement | null = null;
let coliseumRingFrontSprite: HTMLCanvasElement | null = null;
let coliseumCrowdFrames: Array<HTMLCanvasElement | null> = [null, null, null, null];
const coliseumCameramanRightFrames: Array<HTMLCanvasElement | null> = new Array(8).fill(null);
const coliseumCameramanLeftFrames: Array<HTMLCanvasElement | null> = new Array(8).fill(null);

function clearColiseumDarkBackdrop(
  canvas: HTMLCanvasElement,
  clearInterior?: (x: number, y: number, w: number, h: number) => boolean
): void {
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
  const data = imgData.data;
  const total = w * h;
  const visited = new Uint8Array(total);
  const removed = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  // Source ring sits on a uniform dark charcoal (#12161b) backdrop: RGB ~(18, 22, 27)
  const isDarkBg = (idx: number, strict: boolean) => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    if (strict) {
      return (
        r >= 10 &&
        r <= 34 &&
        g >= 12 &&
        g <= 38 &&
        b >= 15 &&
        b <= 44 &&
        maxC - minC <= 15 &&
        b >= r - 2
      );
    }
    return (
      r <= 46 &&
      g <= 50 &&
      b <= 58 &&
      maxC - minC <= 20 &&
      b >= r - 3
    );
  };

  const enqueue = (x: number, y: number, strict: boolean) => {
    const idx = y * w + x;
    if (visited[idx]) return;
    if (isDarkBg(idx, strict)) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    enqueue(x, 0, false);
    enqueue(x, h - 1, false);
  }
  for (let y = 0; y < h; y++) {
    enqueue(0, y, false);
    enqueue(w - 1, y, false);
  }

  // Seed interior gaps between the 4 back ropes & side ropes so the cheering Coliseum crowd shows through
  if (clearInterior) {
    for (let y = 2; y < h - 2; y++) {
      for (let x = 2; x < w - 2; x++) {
        if (!clearInterior(x, y, w, h)) continue;
        enqueue(x, y, true);
      }
    }
  }

  while (head < tail) {
    const idx = queue[head++];
    removed[idx] = 1;
    data[idx * 4 + 3] = 0;
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) enqueue(x - 1, y, false);
    if (x < w - 1) enqueue(x + 1, y, false);
    if (y > 0) enqueue(x, y - 1, false);
    if (y < h - 1) enqueue(x, y + 1, false);
  }

  // Soft 1-pass anti-halo fringe cleanup along pixels touching removed charcoal background
  const edgeClear: number[] = [];
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const idx = y * w + x;
      if (removed[idx]) continue;
      if (
        removed[idx - 1] ||
        removed[idx + 1] ||
        removed[idx - w] ||
        removed[idx + w]
      ) {
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        if (maxC <= 64 && maxC - minC <= 22 && b >= r - 4) {
          edgeClear.push(idx);
        }
      }
    }
  }
  for (const idx of edgeClear) {
    data[idx * 4 + 3] = 0;
  }

  ctx.putImageData(imgData, 0, 0);
}

function extractColiseumRingSprites(src: HTMLImageElement): void {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // Source bounding box in 1200x896 illustrated dark-blue canvas ring: x=52..1148 (w=1096), y=46..852 (h=806)
  const srcX0 = 52;
  const srcY0 = 46;
  const srcW = 1096;
  const srcH = 806;
  const outW = 408;
  const outH = 300;
  const pad = 2;

  const baseRing = document.createElement('canvas');
  baseRing.width = outW + pad * 2;
  baseRing.height = outH + pad * 2;
  const baseCtx = baseRing.getContext('2d');
  if (!baseCtx) return;
  baseCtx.imageSmoothingEnabled = true;
  baseCtx.imageSmoothingQuality = 'high';
  baseCtx.fillStyle = '#14151a';
  baseCtx.fillRect(0, 0, baseRing.width, baseRing.height);

  try {
    baseCtx.drawImage(
      src,
      Math.round((srcX0 / 1200) * nw),
      Math.round((srcY0 / 896) * nh),
      Math.round((srcW / 1200) * nw),
      Math.round((srcH / 896) * nh),
      pad,
      pad,
      outW,
      outH
    );
  } catch {
    return;
  }

  const mapX = (sx: number) => Math.round(pad + ((sx - srcX0) / srcW) * outW);
  const mapY = (sy: number) => Math.round(pad + ((sy - srcY0) / srcH) * outH);

  // Clear outer dark charcoal backdrop + interior gaps between back ropes & side ropes
  clearColiseumDarkBackdrop(baseRing, (x, y) => {
    if (y < mapY(196)) return true;
    if (y <= mapY(732)) {
      const t = Math.max(0, Math.min(1, (y - mapY(196)) / Math.max(1, mapY(732) - mapY(196))));
      const canvasLeft = mapX(132 - t * 62);
      const canvasRight = mapX(1068 + t * 62);
      if (x < canvasLeft || x > canvasRight) return true;
    }
    return false;
  });

  const rw = baseRing.width;
  const rh = baseRing.height;
  const backCanvas = document.createElement('canvas');
  backCanvas.width = rw;
  backCanvas.height = rh;
  const bctx = backCanvas.getContext('2d');
  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = rw;
  frontCanvas.height = rh;
  const frctx = frontCanvas.getContext('2d');
  if (!bctx || !frctx) return;

  bctx.drawImage(baseRing, 0, 0);
  frctx.drawImage(baseRing, 0, 0);

  try {
    const bImg = bctx.getImageData(0, 0, rw, rh);
    const frImg = frctx.getImageData(0, 0, rw, rh);
    const bd = bImg.data;
    const fd = frImg.data;

    // 4 front horizontal rope bands (alternating Royal Blue & Gold)
    const ropeBands: Array<[number, number]> = [
      [mapY(581), mapY(595)],
      [mapY(610), mapY(625)],
      [mapY(641), mapY(655)],
      [mapY(670), mapY(685)],
    ];
    // 2 vertical white front rope spacer straps
    const strapCols: Array<[number, number]> = [
      [mapX(432), mapX(448)],
      [mapX(752), mapX(768)],
    ];

    const ropeLeftX = mapX(160);
    const ropeRightX = mapX(1040);
    const strapTopY = mapY(581);
    const strapBotY = mapY(685);

    // On coliseumRingBackSprite: smoothly heal the 4 front horizontal rope bands across
    // the dark blue canvas (skipping the 2 narrow strap columns first), then heal those 2
    // narrow vertical strap columns horizontally from the clean dark blue canvas on either side!
    for (const [ryTop, ryBot] of ropeBands) {
      const sampleTop = Math.max(pad, ryTop - 2);
      const sampleBot = Math.min(rh - pad - 1, ryBot + 2);
      const span = Math.max(1, ryBot - ryTop);
      for (let x = ropeLeftX; x <= ropeRightX; x++) {
        if (strapCols.some(([sx0, sx1]) => x >= sx0 && x <= sx1)) continue;
        const pTop = (sampleTop * rw + x) * 4;
        const pBot = (sampleBot * rw + x) * 4;
        for (let y = ryTop; y <= ryBot; y++) {
          const t = (y - ryTop) / span;
          const dst = (y * rw + x) * 4;
          bd[dst] = Math.round(bd[pTop] * (1 - t) + bd[pBot] * t);
          bd[dst + 1] = Math.round(bd[pTop + 1] * (1 - t) + bd[pBot + 1] * t);
          bd[dst + 2] = Math.round(bd[pTop + 2] * (1 - t) + bd[pBot + 2] * t);
          bd[dst + 3] = 255;
        }
      }
    }
    for (const [sx0, sx1] of strapCols) {
      const sampleL = Math.max(pad, sx0 - 2);
      const sampleR = Math.min(rw - pad - 1, sx1 + 2);
      const span = Math.max(1, sx1 - sx0);
      for (let y = strapTopY; y <= strapBotY; y++) {
        const pL = (y * rw + sampleL) * 4;
        const pR = (y * rw + sampleR) * 4;
        for (let x = sx0; x <= sx1; x++) {
          const t = (x - sx0) / span;
          const dst = (y * rw + x) * 4;
          bd[dst] = Math.round(bd[pL] * (1 - t) + bd[pR] * t);
          bd[dst + 1] = Math.round(bd[pL + 1] * (1 - t) + bd[pR + 1] * t);
          bd[dst + 2] = Math.round(bd[pL + 2] * (1 - t) + bd[pR + 2] * t);
          bd[dst + 3] = 255;
        }
      }
    }
    bctx.putImageData(bImg, 0, 0);

    // On coliseumRingFrontSprite: keep ONLY the front skirt, front 4 horizontal ropes,
    // front 2 vertical white rope spacer straps, and front corner posts & blue corner pads!
    const skirtTopY = mapY(733);
    const outerPostTopY = mapY(579);
    const cornerPadTopY = mapY(554);
    const leftPadInnerX = mapX(165);
    const leftPadOuterX = mapX(118);
    const rightPadInnerX = mapX(1035);
    const rightPadOuterX = mapX(1082);

    for (let y = 0; y < rh; y++) {
      const inSkirt = y >= skirtTopY;
      const inRopeBand = ropeBands.some(([ryTop, ryBot]) => y >= ryTop && y <= ryBot);
      const inStrapY = y >= strapTopY && y <= strapBotY;
      const inOuterPostY = y >= outerPostTopY;
      const inCornerPadY = y >= cornerPadTopY;
      for (let x = 0; x < rw; x++) {
        const inFrontRope = inRopeBand && x >= ropeLeftX - 4 && x <= ropeRightX + 4;
        const inFrontStrap =
          inStrapY && strapCols.some(([sx0, sx1]) => x >= sx0 && x <= sx1);
        const inFrontLeftCorner =
          (inOuterPostY && x <= leftPadInnerX) ||
          (inCornerPadY && x >= leftPadOuterX && x <= leftPadInnerX);
        const inFrontRightCorner =
          (inOuterPostY && x >= rightPadInnerX) ||
          (inCornerPadY && x >= rightPadInnerX && x <= rightPadOuterX);
        const keep =
          inSkirt ||
          inFrontRope ||
          inFrontStrap ||
          inFrontLeftCorner ||
          inFrontRightCorner;
        if (!keep) {
          fd[(y * rw + x) * 4 + 3] = 0;
        }
      }
    }
    frctx.putImageData(frImg, 0, 0);

    coliseumRingBackSprite = backCanvas;
    coliseumRingFrontSprite = frontCanvas;
  } catch {
    coliseumRingBackSprite = baseRing;
    coliseumRingFrontSprite = null;
  }
}

function extractColiseumCrowdFrames(src: HTMLImageElement): void {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;

  // Exact aligned 2x2 grid in 1080x2340 screenshot, cropped cleanly right below the ringside
  // front-row fans & "★ THE GREATEST ★" banner (above the redundant bottom ring apron)
  const panels: Array<{ x0: number; y0: number; w: number; h: number }> = [
    { x0: 13, y0: 821, w: 514, h: 270 }, // Frame 0 (Top-Left)
    { x0: 553, y0: 821, w: 514, h: 270 }, // Frame 1 (Top-Right)
    { x0: 13, y0: 1177, w: 514, h: 270 }, // Frame 2 (Bottom-Left)
    { x0: 553, y0: 1177, w: 514, h: 270 }, // Frame 3 (Bottom-Right)
  ];

  const outW = 514;
  const outH = 270;
  coliseumCrowdFrames = panels.map((p) => {
    const c = document.createElement('canvas');
    c.width = outW;
    c.height = outH;
    const cctx = c.getContext('2d');
    if (!cctx) return null;
    cctx.imageSmoothingEnabled = true;
    cctx.imageSmoothingQuality = 'high';
    try {
      cctx.drawImage(
        src,
        Math.round((p.x0 / 1080) * nw),
        Math.round((p.y0 / 2340) * nh),
        Math.round((p.w / 1080) * nw),
        Math.round((p.h / 2340) * nh),
        0,
        0,
        outW,
        outH
      );
      return c;
    } catch {
      return null;
    }
  });
}

function extractColiseumCameramanFrames(src: HTMLImageElement): void {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return;
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;
  const scaleX = nw / 1080;
  const scaleY = nh / 2340;

  // Measured 4x4 grid on the 1080x2340 light-gray sheet:
  // Rows 0-1 = 8 frames facing RIGHT (left ringside cameraman)
  // Rows 2-3 = 8 frames facing LEFT (right ringside cameraman)
  const rows: Array<[number, number]> = [
    [298, 326],
    [632, 326],
    [980, 326],
    [1314, 326],
  ];
  const cols: Array<[number, number]> = [
    [68, 232],
    [306, 234],
    [542, 236],
    [782, 232],
  ];

  interface RawCamCell {
    canvas: HTMLCanvasElement;
    minX: number;
    minY: number;
    bw: number;
    bh: number;
  }

  const rawCells: Array<RawCamCell | null> = new Array(16).fill(null);
  let maxSpan = 1;

  for (let rIdx = 0; rIdx < rows.length; rIdx++) {
    const [ry, rh] = rows[rIdx];
    for (let cIdx = 0; cIdx < cols.length; cIdx++) {
      const [cx, cw] = cols[cIdx];
      const cellIdx = rIdx * 4 + cIdx;

      const sx = Math.max(0, Math.round(cx * scaleX));
      const sy = Math.max(0, Math.round(ry * scaleY));
      const sw = Math.max(8, Math.min(nw - sx, Math.round(cw * scaleX)));
      const sh = Math.max(8, Math.min(nh - sy, Math.round(rh * scaleY)));

      const cell = document.createElement('canvas');
      cell.width = sw;
      cell.height = sh;
      const cctx = cell.getContext('2d', { willReadFrequently: true });
      if (!cctx) continue;
      cctx.drawImage(src, sx, sy, sw, sh, 0, 0, sw, sh);

      let imgData: ImageData;
      try {
        imgData = cctx.getImageData(0, 0, sw, sh);
      } catch {
        continue;
      }
      const d = imgData.data;
      const total = sw * sh;

      // Sample solid light silver-gray backdrop from corner (2, 2)
      const bgOff = (2 * sw + 2) * 4;
      const bgR = d[bgOff];
      const bgG = d[bgOff + 1];
      const bgB = d[bgOff + 2];

      const isBackdropMatch = (p: number, tol: number): boolean => {
        const r = d[p];
        const g = d[p + 1];
        const b = d[p + 2];
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        return (
          Math.abs(r - bgR) <= tol &&
          Math.abs(g - bgG) <= tol &&
          Math.abs(b - bgB) <= tol &&
          maxC - minC <= 24
        );
      };

      // Pass 1: Border flood-fill to clear outer silver-gray backdrop cleanly
      const visited = new Uint8Array(total);
      const queue = new Int32Array(total);
      let qHead = 0;
      let qTail = 0;
      const enqueue = (idx: number) => {
        if (visited[idx]) return;
        if (!isBackdropMatch(idx * 4, 28)) return;
        visited[idx] = 1;
        queue[qTail++] = idx;
      };
      for (let x = 0; x < sw; x++) {
        enqueue(x);
        enqueue((sh - 1) * sw + x);
      }
      for (let y = 1; y < sh - 1; y++) {
        enqueue(y * sw);
        enqueue(y * sw + (sw - 1));
      }
      while (qHead < qTail) {
        const idx = queue[qHead++];
        d[idx * 4 + 3] = 0;
        const x = idx % sw;
        const y = (idx - x) / sw;
        if (x > 0) enqueue(idx - 1);
        if (x < sw - 1) enqueue(idx + 1);
        if (y > 0) enqueue(idx - sw);
        if (y < sh - 1) enqueue(idx + sw);
      }

      // Pass 2: Clear enclosed backdrop pockets (e.g., inside the hanging camera cable loop)
      const pocketVisited = new Uint8Array(total);
      const pocketQueue = new Int32Array(total);
      for (let i = 0; i < total; i++) {
        if (d[i * 4 + 3] === 0 || pocketVisited[i]) continue;
        if (!isBackdropMatch(i * 4, 16)) continue;
        let ph = 0;
        let pt = 0;
        pocketVisited[i] = 1;
        pocketQueue[pt++] = i;
        while (ph < pt) {
          const idx = pocketQueue[ph++];
          const x = idx % sw;
          const y = (idx - x) / sw;
          const tryN = (nIdx: number) => {
            if (pocketVisited[nIdx] || d[nIdx * 4 + 3] === 0) return;
            if (!isBackdropMatch(nIdx * 4, 18)) return;
            pocketVisited[nIdx] = 1;
            pocketQueue[pt++] = nIdx;
          };
          if (x > 0) tryN(idx - 1);
          if (x < sw - 1) tryN(idx + 1);
          if (y > 0) tryN(idx - sw);
          if (y < sh - 1) tryN(idx + sw);
        }
        // Enclosed cable loop / arm gap is large (>= 45 px); tiny press badge/highlights stay untouched
        if (pt >= 45) {
          for (let k = 0; k < pt; k++) {
            d[pocketQueue[k] * 4 + 3] = 0;
          }
        }
      }

      // Pass 3: Soft 1px fringe cleanup on bright light-gray edge pixels touching transparency
      const alphaSnap = new Uint8Array(total);
      for (let i = 0; i < total; i++) alphaSnap[i] = d[i * 4 + 3];
      for (let y = 0; y < sh; y++) {
        for (let x = 0; x < sw; x++) {
          const idx = y * sw + x;
          if (alphaSnap[idx] === 0) continue;
          const touchesEmpty =
            (x > 0 && alphaSnap[idx - 1] === 0) ||
            (x < sw - 1 && alphaSnap[idx + 1] === 0) ||
            (y > 0 && alphaSnap[idx - sw] === 0) ||
            (y < sh - 1 && alphaSnap[idx + sw] === 0);
          if (!touchesEmpty) continue;
          const p = idx * 4;
          const luma = d[p] + d[p + 1] + d[p + 2];
          if (luma > 460 && isBackdropMatch(p, 40)) {
            d[p + 3] = 0;
          }
        }
      }

      cctx.putImageData(imgData, 0, 0);

      let minX = sw;
      let minY = sh;
      let maxX = -1;
      let maxY = -1;
      for (let y = 0; y < sh; y++) {
        for (let x = 0; x < sw; x++) {
          if (d[(y * sw + x) * 4 + 3] > 24) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX <= minX || maxY <= minY) continue;
      const bw = maxX - minX + 1;
      const bh = maxY - minY + 1;
      if (bw > maxSpan) maxSpan = bw;
      if (bh > maxSpan) maxSpan = bh;
      rawCells[cellIdx] = { canvas: cell, minX, minY, bw, bh };
    }
  }

  // Normalize all 16 frames with one unified scale into foot-anchored 128x128 sprites
  const outSize = 128;
  const uniformScale = 120 / Math.max(1, maxSpan);

  for (let i = 0; i < 16; i++) {
    const raw = rawCells[i];
    if (!raw) continue;
    const out = document.createElement('canvas');
    out.width = outSize;
    out.height = outSize;
    const octx = out.getContext('2d');
    if (!octx) continue;
    octx.imageSmoothingEnabled = true;
    octx.imageSmoothingQuality = 'high';
    const dw = Math.max(4, Math.round(raw.bw * uniformScale));
    const dh = Math.max(4, Math.round(raw.bh * uniformScale));
    const dx = Math.round((outSize - dw) * 0.5);
    const dy = outSize - 4 - dh;
    octx.drawImage(
      raw.canvas,
      raw.minX,
      raw.minY,
      raw.bw,
      raw.bh,
      dx,
      dy,
      dw,
      dh
    );
    if (i < 8) {
      coliseumCameramanRightFrames[i] = out;
    } else {
      coliseumCameramanLeftFrames[i - 8] = out;
    }
  }
}

function drawColiseumRingsideCameraman(
  ctx: CanvasRenderingContext2D,
  frames: Array<HTMLCanvasElement | null>,
  baseX: number,
  footY: number,
  size: number,
  time: number,
  phaseOffset: number,
  dirToRing: 1 | -1,
  baseTiltRad: number = 0
): void {
  if (!frames[0]) return;
  const frameIdx = Math.floor((time + phaseOffset) * 3.8) % 8;
  const sprite = frames[frameIdx] ?? frames[0];
  if (!sprite) return;

  // Subtle ringside step & live pan sweep as the cameraman tracks action across the whole ring
  const leanDx = Math.sin((time + phaseOffset) * 1.45) * 2.4 * dirToRing;
  const panTilt = baseTiltRad + Math.sin((time + phaseOffset) * 1.15) * 0.032;
  const drawX = Math.round(baseX + leanDx);
  const groundY = Math.round(footY);

  ctx.save();
  // Grounded dark floor shadow on the Coliseum arena deck
  ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
  ctx.beginPath();
  ctx.ellipse(
    drawX,
    groundY - 1,
    Math.round(size * 0.25),
    Math.max(3, Math.round(size * 0.085)),
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  // Pivot subtly at ground anchor so the camera tilts cleanly toward the fighters in the ring
  ctx.translate(drawX, groundY);
  if (Math.abs(panTilt) > 0.001) {
    ctx.rotate(panTilt);
  }
  ctx.drawImage(
    sprite,
    -Math.round(size * 0.5),
    -size + 3,
    size,
    size
  );
  ctx.restore();
  ctx.imageSmoothingEnabled = false;
}

function ensureStage1SmokesExteriorLoaded(): void {
  if (typeof Image === 'undefined') return;
  if (stage1SmokesExteriorSprite) return;
  loadRetriableSheet(
    's1_smokes_exterior',
    STAGE1_SMOKES_EXTERIOR_URL,
    (extImg) => {
      stage1SmokesExteriorSprite = extImg;
    }
  );
}

function ensureStage2LaForjaExteriorLoaded(): void {
  if (typeof Image === 'undefined') return;
  if (stage2LaForjaExteriorSprite) return;
  loadRetriableSheet(
    's2_la_forja_exterior',
    STAGE2_LA_FORJA_EXTERIOR_URL,
    (extImg) => {
      stage2LaForjaExteriorSprite = extImg;
    }
  );
}

function ensureStage3HitmanExteriorLoaded(): void {
  if (typeof Image === 'undefined') return;
  if (stage3HitmanExteriorSprite) return;
  loadRetriableSheet(
    's3_hitman_exterior',
    STAGE3_HITMAN_EXTERIOR_URL,
    (extImg) => {
      stage3HitmanExteriorSprite = extImg;
    }
  );
}

function ensureStage5ClubExteriorLoaded(): void {
  if (typeof Image === 'undefined') return;
  for (let i = 0; i < STAGE5_CLUB_FRAME_URLS.length; i++) {
    if (clubSweetScienceFrames[i]) continue;
    const frameIndex = i;
    loadRetriableSheet(
      `s5_club_frame_${frameIndex}`,
      STAGE5_CLUB_FRAME_URLS[frameIndex],
      (frameImg) => {
        clubSweetScienceFrames[frameIndex] = frameImg;
      }
    );
  }
}

function ensureStage8ColiseumSpritesLoaded(): void {
  if (typeof Image === 'undefined') return;
  stage8ColiseumSpritesLoaded = true;

  loadRetriableSheet('s8_exterior', STAGE8_COLISEUM_EXTERIOR_URL, (extImg) => {
    coliseumExteriorSprite = extImg;
  });

  loadRetriableSheet('s8_ring', STAGE8_COLISEUM_RING_URL, (ringImg) => {
    extractColiseumRingSprites(ringImg);
  });

  loadRetriableSheet('s8_crowd', STAGE8_COLISEUM_CROWD_URL, (crowdImg) => {
    extractColiseumCrowdFrames(crowdImg);
  });

  loadRetriableSheet('s8_cameraman', STAGE8_COLISEUM_CAMERAMAN_URL, (camImg) => {
    extractColiseumCameramanFrames(camImg);
  });
}

/**
 * Shared screen-space rect for The Greatest's Coliseum championship ring sprite so
 * the background layer (canvas + back/side ropes) and foreground layer (front 4 ropes +
 * posts + skirt) line up pixel-for-pixel around the fighters.
 */
function getColiseumRingRect(
  ringLeftSX: number,
  ringRightSX: number,
  metrics: ViewportMetrics
): {
  x: number;
  y: number;
  w: number;
  h: number;
  frontLeft: number;
  frontRight: number;
  matTop: number;
  matBottom: number;
} {
  const { laneTop, laneHeight } = metrics;
  const frontLeft = ringLeftSX - 2;
  const frontRight = ringRightSX + 2;
  const matTop = laneTop + 5;
  const matBottom = laneTop + laneHeight - 10;
  const matH = Math.max(44, matBottom - matTop);

  // Inside cropped ring (x=52..1148 w=1096, y=46..852 h=806):
  // Playable dark-blue canvas spans relY 0.1873..0.8536 (span 0.6663) and usable relX ~0.945
  const dstH = Math.round(matH / 0.6663);
  const dstY = Math.round(matTop - dstH * 0.1873);
  const dstW = Math.round(Math.max(48, frontRight - frontLeft) / 0.945);
  const centerX = (frontLeft + frontRight) * 0.5;
  const dstX = Math.round(centerX - dstW * 0.5);

  return {
    x: dstX,
    y: dstY,
    w: dstW,
    h: dstH,
    frontLeft,
    frontRight,
    matTop,
    matBottom,
  };
}

/**
 * Exact trapezoidal playable mat bounds for Stage 8 The Greatest's Coliseum Ring so
 * neither fighter's boots, shadow, nor stance can ever walk onto or over the back ropes,
 * front ropes, apron skirt, or angled left/right side ropes.
 */
export function getStage8ColiseumRingBounds(
  y: number,
  laneHeight: number
): { minX: number; maxX: number; minY: number; maxY: number } {
  // Matches getColiseumRingRect's matTop (5) .. matBottom (laneHeight - 10):
  // - Above ~0.16*matH puts feet/shadow onto the back ropes & back corner pad bases.
  // - Below ~0.80*matH puts feet/shadow onto the front ropes (srcY 581..685) and front apron (690..733).
  const matH = Math.max(44, laneHeight - 15);
  const minY = Math.round(5 + matH * 0.16);
  const maxY = Math.max(minY + 18, Math.round(5 + matH * 0.8));
  const clampedY = Math.max(minY, Math.min(maxY, y));
  const t = maxY > minY ? (clampedY - minY) / (maxY - minY) : 0.5;

  // Measured inner angled blue/gold side ropes span ~1261..1519 near the back ropes
  // and ~1249..1531 near the front ropes. Keeping a 25px stance/boot/shadow inset ensures
  // fighters stay strictly on the dark-blue canvas and never step onto the ropes at any depth.
  const leftBack = STAGE7_RING_LEFT + 64; // 1286
  const leftFront = STAGE7_RING_LEFT + 52; // 1274
  const rightBack = STAGE7_RING_RIGHT - 64; // 1494
  const rightFront = STAGE7_RING_RIGHT - 52; // 1506

  const minX = Math.round(leftBack + (leftFront - leftBack) * t);
  const maxX = Math.round(rightBack + (rightFront - rightBack) * t);
  return { minX, maxX, minY, maxY };
}

function ensureStageAssetsLoaded(stageNum: number): void {
  if (stageNum !== 6) {
    loadAsset(sharedSkyAsset, stage1SkyUrl);
    const cfg = STAGE_COMIC_CONFIGS[stageNum];
    if (cfg) {
      if (cfg.panels && cfg.panels.length > 0) {
        const seen = new Set<string>();
        for (const panel of cfg.panels) {
          if (seen.has(panel.url)) continue;
          seen.add(panel.url);
          loadAsset(getOrCreateBuildingUrlAsset(panel.url), panel.url);
        }
        stageBuildingAssets[stageNum] = getOrCreateBuildingUrlAsset(cfg.panels[0].url);
      } else {
        if (!stageBuildingAssets[stageNum]) {
          stageBuildingAssets[stageNum] = { img: null, loaded: false, retryAt: 0 };
        }
        loadAsset(stageBuildingAssets[stageNum], cfg.url);
      }
    }
  }
  const streetKind = getStreetKindForStage(stageNum);
  if (streetKind) {
    ensureStreetSurfaceLoaded(streetKind);
  }
  if (stageNum !== 6 && stageNum !== 9) {
    ensureStreetLampSpritesLoaded();
  }
  if (stageNum === 4) {
    ensureStage4MarketStallSpritesLoaded();
    ensureStage4PopManStorefrontLoaded();
    ensureStage4LanternGarlandSpritesLoaded();
  } else if (stageNum === 6) {
    ensureStage6MidwaySpritesLoaded();
  } else if (stageNum === 7) {
    loadAsset(stage7BackyardAsset, stage7BackyardUrl);
    ensureStage7BackyardGrassLoaded();
    ensureStage7BigGRingSpritesLoaded();
    ensureBackyardCrowdSpritesLoaded();
  } else if (stageNum === 8) {
    ensureStage8ColiseumSpritesLoaded();
  } else if (stageNum === 9) {
    loadAsset(stage8StationAsset, STAGE9_SUBWAY_STATION_HALLWAY_URL);
    ensureStage9SubwaySpritesLoaded();
    if (typeof window !== 'undefined') {
      window.setTimeout(() => {
        loadAsset(stage8StairsAsset, stage8SubwayStairsUrl);
        loadAsset(stage8SkyscraperAsset, stage8SkyscraperHallUrl);
        loadAsset(stage8RooftopAsset, stage8NycRooftopUrl);
        ensureChampGirlfriendSpritesLoaded();
      }, 450);
    } else {
      loadAsset(stage8StairsAsset, stage8SubwayStairsUrl);
      loadAsset(stage8SkyscraperAsset, stage8SkyscraperHallUrl);
      loadAsset(stage8RooftopAsset, stage8NycRooftopUrl);
      ensureChampGirlfriendSpritesLoaded();
    }
  }
}

let deferredArenaWarmTimer: number | null = null;

export function preloadStageBackground(
  stageNum: number,
  mode: 'street' | 'arena' | 'all' = 'all',
  skipDeferredArena = false
): void {
  if (typeof Image === 'undefined') return;

  const loadArena = () => {
    switch (stageNum) {
      case 1:
        ensureSmokesGymSpritesLoaded();
        break;
      case 2:
        ensureStage2LaForjaSpritesLoaded();
        break;
      case 3:
        ensureStage3HitmanGymSpritesLoaded();
        break;
      case 4:
        ensureStage4PopManGymSpritesLoaded();
        ensureStage4LanternGarlandSpritesLoaded();
        break;
      case 5:
        ensureSweetScienceGymSpritesLoaded();
        break;
      case 6:
        loadAsset(stage6TentAsset, stage6CarnivalTentUrl);
        ensureStage6GypsyRingSpritesLoaded();
        ensureCarnivalBleacherSpritesLoaded();
        ensureCarnivalFrontRowSpritesLoaded();
        break;
      case 7:
        loadAsset(stage7BackyardAsset, stage7BackyardUrl);
        ensureStage7BackyardGrassLoaded();
        ensureStage7BigGRingSpritesLoaded();
        ensureStage7BackyardCrowdAndCoolerLoaded();
        break;
      case 8:
        ensureStage8ColiseumSpritesLoaded();
        break;
      case 9:
        ensureStage9ChampRooftopSpritesLoaded();
        ensureStage9ChampPenthouseSpritesLoaded();
        break;
      default:
        ensureSmokesGymSpritesLoaded();
        break;
    }
  };

  if (mode === 'arena') {
    loadArena();
    return;
  }

  if (stageNum === 1) {
    ensureStage1SmokesExteriorLoaded();
  } else if (stageNum === 2) {
    ensureStage2LaForjaExteriorLoaded();
  } else if (stageNum === 3) {
    ensureStage3HitmanExteriorLoaded();
  } else if (stageNum === 5) {
    ensureStage5ClubExteriorLoaded();
  } else if (stageNum === 8) {
    ensureStage8ColiseumSpritesLoaded();
  } else if (stageNum === 9) {
    ensureStage9SubwaySpritesLoaded();
  }
  ensureStageAssetsLoaded(stageNum);

  if (mode === 'all') {
    loadArena();
  } else if (!skipDeferredArena && typeof window !== 'undefined') {
    // Deduplicate & delay arena pre-warm well past street load so it never starves
    // the active street loading gate or Wave 1 startup.
    if (deferredArenaWarmTimer !== null) {
      window.clearTimeout(deferredArenaWarmTimer);
    }
    deferredArenaWarmTimer = window.setTimeout(() => {
      deferredArenaWarmTimer = null;
      loadArena();
    }, 3200);
  }
}

export function getStageBackgroundLoadProgress(
  stageNum: number,
  isArena: boolean
): { ready: boolean; loaded: number; total: number } {
  let checks: boolean[];
  if (isArena) {
    switch (stageNum) {
      case 1:
        checks = [
          Boolean(smokesBrickWallSprite),
          Boolean(smokesRingBackSprite),
          Boolean(smokesFloorPlanksSprite),
          Boolean(smokesCrowdLeftInner[0]),
          Boolean(smokesMaskedHypeFrames[0]),
        ];
        break;
      case 2:
        checks = [
          Boolean(stage2LaForjaWallSprite),
          Boolean(stage2LaForjaFloorSprite),
          Boolean(stage2LaForjaRingBackSprite),
          Boolean(stage2LaForjaRingFrontSprite),
        ];
        break;
      case 3:
        checks = [
          Boolean(stage3HitmanWallTopSprites[0]),
          Boolean(stage3HitmanFloorSprites[0]),
          Boolean(stage3HitmanRingBackSprites[0]),
          Boolean(stage3HitmanRedBagSprites[0]),
          Boolean(stage3HitmanBagBoxerSprites[0]),
          Boolean(stage3HitmanJumpRopeSprites[0]),
        ];
        break;
      case 4:
        checks = [
          Boolean(stage4PopManWallSprites[0]),
          Boolean(stage4PopManRingBackSprites[0]),
          Boolean(stage4PopManBagSprites[0]),
          Boolean(stage4PopManGirlSprites[0]),
          Boolean(stage4PopManLightSprites[0]),
          Boolean(stage4PopManLanternSprites[0]),
        ];
        break;
      case 5:
        checks = [
          sweetRingCanvasFrames.length > 0,
          sweetRingRopesBackFrames.length > 0,
          sweetVipBarFrames.length > 0,
          Boolean(sweetDancerCrowdLeftInner[0]),
        ];
        break;
      case 6:
        checks = [
          Boolean(stage6GypsyRingBackSprite),
          Boolean(carnivalBleacherSprites[0]),
          Boolean(carnivalFrontRowSprites[0]),
          Boolean(stage6LionFrames[0]),
          Boolean(stage6TigerFrames[0]),
        ];
        break;
      case 7:
        checks = [
          stage7BackyardAsset.loaded,
          Boolean(stage7BackyardGrassSprite),
          Boolean(stage7BigGRingBackSprite),
          Boolean(stage7BackyardCrowdLeftInner[0]),
          Boolean(stage7BackyardCoolerSprite),
        ];
        break;
      case 8:
        checks = [
          Boolean(coliseumRingBackSprite),
          Boolean(coliseumCrowdFrames[0]),
          Boolean(coliseumCameramanRightFrames[0]),
          Boolean(coliseumCameramanLeftFrames[0]),
        ];
        break;
      case 9:
        checks = [
          Boolean(stage9ChampWallSprites[0]),
          Boolean(stage9ChampRingBackSprite),
          Boolean(stage9RooftopAssets.sky),
          Boolean(stage9RooftopAssets.city),
          Boolean(stage9RooftopAssets.crowd),
          Boolean(stage9RooftopAssets.ringBack),
          Boolean(stage9RooftopAssets.ringFront),
        ];
        break;
      default:
        checks = [sharedSkyAsset.loaded];
        break;
    }
  } else {
    const stageCfg = STAGE_COMIC_CONFIGS[stageNum];
    const bldgLoaded =
      stageCfg?.panels && stageCfg.panels.length > 0
        ? stageCfg.panels.every((p) => Boolean(stageBuildingUrlAssets[p.url]?.loaded))
        : Boolean(stageBuildingAssets[stageNum]?.loaded);
    const streetKind = getStreetKindForStage(stageNum);
    const streetLoaded = streetKind ? Boolean(streetSurfaceSprites[streetKind]) : true;
    if (stageNum === 4) {
      checks = [
        sharedSkyAsset.loaded,
        bldgLoaded,
        streetLoaded,
        Boolean(stage4MarketStallFrames[0]),
        Boolean(stage4PopManStorefrontSprite),
        Boolean(stage4LanternGarlandFrames[0]),
      ];
    } else if (stageNum === 5) {
      checks = [
        sharedSkyAsset.loaded,
        bldgLoaded,
        streetLoaded,
        Boolean(clubSweetScienceFrames[0]),
      ];
    } else if (stageNum === 6) {
      checks = [
        streetLoaded,
        Boolean(stage6MidwaySprites.ferrisWheel[0]),
        Boolean(stage6MidwaySprites.carouselFrames[0]),
        Boolean(stage6MidwaySprites.stringLights[0]),
      ];
    } else if (stageNum === 7) {
      checks = [
        sharedSkyAsset.loaded,
        bldgLoaded,
        streetLoaded,
        stage7BackyardAsset.loaded,
        Boolean(stage7BackyardGrassSprite),
        Boolean(stage7BigGRingBackSprite),
        Boolean(backyardCrowdSprites[0]?.[0]),
      ];
    } else if (stageNum === 8) {
      checks = [
        sharedSkyAsset.loaded,
        bldgLoaded,
        streetLoaded,
        Boolean(coliseumExteriorSprite),
      ];
    } else if (stageNum === 9) {
      // Only gate Stage 9 start on the Subway Car & Hallway; late-stage stairs/lobby
      // PNGs stream smoothly in the background before the player ever reaches Wave 4.
      checks = [
        sharedSkyAsset.loaded,
        bldgLoaded,
        stage8StationAsset.loaded,
        Boolean(stage9SubwayAssets.tracks),
        Boolean(stage9SubwayAssets.wheels),
        Boolean(stage9SubwayAssets.passengersA),
        Boolean(stage9SubwayAssets.passengersB),
        Boolean(stage9SubwayAssets.pole),
        Boolean(stage9SubwayAssets.floor),
        Boolean(stage9SubwayAssets.ground),
        Boolean(stage9SubwayAssets.stationFloor),
      ];
    } else if (stageNum === 1) {
      checks = [
        sharedSkyAsset.loaded,
        bldgLoaded,
        streetLoaded,
        Boolean(stage1SmokesExteriorSprite),
      ];
    } else if (stageNum === 2) {
      checks = [
        sharedSkyAsset.loaded,
        bldgLoaded,
        streetLoaded,
        Boolean(stage2LaForjaExteriorSprite),
      ];
    } else if (stageNum === 3) {
      checks = [
        sharedSkyAsset.loaded,
        bldgLoaded,
        streetLoaded,
        Boolean(stage3HitmanExteriorSprite),
      ];
    } else {
      checks = [sharedSkyAsset.loaded, bldgLoaded, streetLoaded];
    }
  }

  const loaded = checks.filter(Boolean).length;
  const total = checks.length;
  return { ready: loaded >= total, loaded, total };
}

export function waitForStageBackgroundReady(
  stageNum: number,
  isArena: boolean,
  onProgress?: (loaded: number, total: number) => void,
  timeoutMs = 8000
): Promise<void> {
  preloadStageBackground(stageNum, isArena ? 'arena' : 'street', true);
  const initial = getStageBackgroundLoadProgress(stageNum, isArena);
  onProgress?.(initial.loaded, initial.total);
  if (initial.ready || typeof window === 'undefined') {
    return Promise.resolve();
  }

  return new Promise<void>((resolve) => {
    const start = Date.now();
    let ticks = 0;
    const timer = window.setInterval(() => {
      ticks += 1;
      if (ticks % 28 === 0) {
        preloadStageBackground(stageNum, isArena ? 'arena' : 'street', true);
      }
      const state = getStageBackgroundLoadProgress(stageNum, isArena);
      onProgress?.(state.loaded, state.total);
      if (state.ready || Date.now() - start >= timeoutMs) {
        window.clearInterval(timer);
        resolve();
      }
    }, 25);
  });
}

export function preloadStage1Backdrop(): void {
  ensureStageAssetsLoaded(1);
}

interface ComicTexturePatterns {
  halftoneDark: CanvasPattern | null;
  halftoneWarm: CanvasPattern | null;
  crossHatch: CanvasPattern | null;
  asphaltGrit: CanvasPattern | null;
}

let cachedPatterns: ComicTexturePatterns | null = null;

function getComicPatterns(ctx: CanvasRenderingContext2D): ComicTexturePatterns {
  if (cachedPatterns) return cachedPatterns;
  if (typeof document === 'undefined') {
    return {
      halftoneDark: null,
      halftoneWarm: null,
      crossHatch: null,
      asphaltGrit: null,
    };
  }

  const makePattern = (
    w: number,
    h: number,
    drawFn: (pctx: CanvasRenderingContext2D) => void
  ): CanvasPattern | null => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const pctx = c.getContext('2d');
    if (!pctx) return null;
    drawFn(pctx);
    return ctx.createPattern(c, 'repeat');
  };

  // Fine Ben-Day dark ink dots (compact small scale)
  const halftoneDark = makePattern(4, 4, (pctx) => {
    pctx.fillStyle = 'rgba(9, 9, 11, 0.28)';
    pctx.fillRect(1, 1, 1, 1);
    pctx.fillRect(3, 3, 1, 1);
  });

  // Fine warm comic print dots for dusk sky
  const halftoneWarm = makePattern(6, 6, (pctx) => {
    pctx.fillStyle = 'rgba(217, 119, 6, 0.16)';
    pctx.fillRect(1, 1, 1, 1);
    pctx.fillRect(4, 4, 1, 1);
  });

  // Hand-inked comic cross-hatch texture
  const crossHatch = makePattern(6, 6, (pctx) => {
    pctx.strokeStyle = 'rgba(9, 9, 11, 0.2)';
    pctx.lineWidth = 0.8;
    pctx.beginPath();
    pctx.moveTo(0, 6);
    pctx.lineTo(6, 0);
    pctx.stroke();
  });

  // Fine-scale blacktop asphalt aggregate & grit speckles
  const asphaltGrit = makePattern(12, 12, (pctx) => {
    pctx.fillStyle = 'rgba(9, 9, 11, 0.42)';
    pctx.fillRect(1, 2, 1, 1);
    pctx.fillRect(6, 1, 1, 1);
    pctx.fillRect(9, 6, 1, 1);
    pctx.fillRect(3, 9, 1, 1);
    pctx.fillStyle = 'rgba(148, 163, 184, 0.12)';
    pctx.fillRect(5, 5, 1, 1);
    pctx.fillRect(10, 10, 1, 1);
    pctx.fillRect(2, 7, 1, 1);
  });

  cachedPatterns = {
    halftoneDark,
    halftoneWarm,
    crossHatch,
    asphaltGrit,
  };
  return cachedPatterns;
}

export function computeViewportMetrics(
  pixelWidth: number,
  pixelHeight: number,
  _hasTouchOverlay: boolean
): ViewportMetrics {
  const safeW = Math.max(300, pixelWidth);
  const safeH = Math.max(200, pixelHeight);
  const aspect = safeW / safeH;

  if (aspect >= 1.15) {
    // Landscape / Desktop: balanced ~45% backdrop, ~50% blacktop movement arena, bottom apron
    const viewH = 240;
    const viewW = Math.min(580, Math.max(350, Math.round(viewH * aspect)));
    const laneTop = 108;
    const bottomApron = 12;
    const laneHeight = viewH - laneTop - bottomApron;
    return { viewW, viewH, laneTop, laneHeight };
  }

  // Portrait / Compact Mobile (canvas sits cleanly between top HUD and bottom control deck):
  // Balanced proportions (~46% comic street backdrop, ~50% blacktop street lane)
  const viewW = 288;
  const viewH = Math.min(360, Math.max(250, Math.round(viewW / aspect)));
  const laneTop = Math.round(viewH * 0.46);
  const bottomApron = 12;
  const laneHeight = Math.max(122, viewH - laneTop - bottomApron);
  return { viewW, viewH, laneTop, laneHeight };
}

function drawDitheredSky(
  ctx: CanvasRenderingContext2D,
  viewW: number,
  skyBottom: number,
  skyTop: string,
  skyMid: string,
  skyTint: string
): void {
  const grad = ctx.createLinearGradient(0, 0, 0, Math.max(40, skyBottom));
  grad.addColorStop(0, skyTop);
  grad.addColorStop(0.55, skyMid);
  grad.addColorStop(1, skyTint);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, viewW, skyBottom + 2);

  ctx.fillStyle = '#fef08a';
  const starStep = Math.floor(viewW / 6);
  for (let i = 0; i < 7; i++) {
    const sx = (i * starStep + 22) % viewW;
    const sy = 10 + ((i * 19) % Math.max(24, skyBottom - 40));
    ctx.fillRect(sx, sy, 1, 1);
  }

  const moonX = Math.max(40, viewW - 64);
  const moonY = Math.min(24, Math.max(10, Math.floor(skyBottom * 0.14)));
  ctx.fillStyle = '#fef9c3';
  ctx.fillRect(moonX, moonY, 12, 12);
  ctx.fillStyle = '#fde047';
  ctx.fillRect(moonX + 2, moonY + 2, 8, 8);
}

function drawDistantSkyline(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  viewW: number,
  horizonY: number
): void {
  const parallax = Math.floor(cameraX * 0.25);
  const buildings = [
    { w: 46, h: 64, c: '#111827' },
    { w: 34, h: 48, c: '#172033' },
    { w: 58, h: 74, c: '#0f172a' },
    { w: 40, h: 55, c: '#1a243b' },
    { w: 52, h: 68, c: '#111827' },
  ];
  const cycleW = buildings.reduce((acc, b) => acc + b.w, 0);
  let x = -(parallax % cycleW);
  while (x < viewW + cycleW) {
    for (let i = 0; i < buildings.length; i++) {
      const b = buildings[i];
      const by = horizonY - b.h;
      ctx.fillStyle = b.c;
      ctx.fillRect(x, by, b.w - 1, b.h);
      ctx.fillStyle = '#fbbf24';
      for (let wy = by + 6; wy < horizonY - 8; wy += 9) {
        for (let wx = x + 5; wx < x + b.w - 8; wx += 8) {
          if ((wx + wy + i) % 3 !== 0) {
            ctx.fillRect(wx, wy, 3, 4);
          }
        }
      }
      x += b.w;
    }
  }
}

function drawBrickBuildings(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  stageNum: number,
  viewW: number,
  curbTopY: number
): void {
  const scroll = Math.floor(cameraX * 0.75);
  const blockW = 128;
  const startBlock = Math.floor(scroll / blockW) - 1;
  const endBlock = startBlock + Math.ceil(viewW / blockW) + 2;
  const bldgHeight = 84;
  const bldgTop = curbTopY - bldgHeight;

  for (let b = startBlock; b <= endBlock; b++) {
    const bx = b * blockW - scroll;
    const variant = ((b % 3) + 3) % 3;

    const wallColor =
      variant === 0 ? '#5c3329' : variant === 1 ? '#4b3832' : '#3d2c2e';
    const trimColor =
      variant === 0 ? '#8c503e' : variant === 1 ? '#70554c' : '#5e4548';
    ctx.fillStyle = wallColor;
    ctx.fillRect(bx, bldgTop, blockW - 2, bldgHeight);

    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    for (let my = bldgTop + 6; my < curbTopY - 30; my += 6) {
      ctx.fillRect(bx, my, blockW - 2, 1);
    }

    ctx.fillStyle = '#291a19';
    ctx.fillRect(bx - 1, bldgTop - 4, blockW, 5);
    ctx.fillStyle = trimColor;
    ctx.fillRect(bx, bldgTop, blockW - 2, 2);

    for (let wx = bx + 12; wx < bx + blockW - 20; wx += 26) {
      for (let wy = bldgTop + 10; wy <= bldgTop + 36; wy += 24) {
        ctx.fillStyle = '#18181b';
        ctx.fillRect(wx - 1, wy - 1, 16, 18);
        const lit = (wx + wy + b + stageNum) % 2 === 0;
        ctx.fillStyle = lit ? '#fbbf24' : '#1e293b';
        ctx.fillRect(wx + 1, wy + 1, 12, 14);
      }
    }

    const shopTop = curbTopY - 32;
    ctx.fillStyle = '#18181b';
    ctx.fillRect(bx + 6, shopTop, blockW - 14, 32);
    if (variant === 0) {
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(bx + 8, shopTop, 54, 10);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(bx + 10, shopTop + 2, 50, 6);
    } else if (variant === 1) {
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(bx + 8, shopTop, blockW - 18, 10);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(bx + 14, shopTop + 3, 44, 4);
    } else {
      for (let ax = bx + 8; ax < bx + blockW - 16; ax += 8) {
        ctx.fillStyle = ((ax - bx) / 8) % 2 === 0 ? '#1d4ed8' : '#e2e8f0';
        ctx.fillRect(ax, shopTop, 8, 8);
      }
    }

    if (b % 2 === 0) {
      const lx = bx + 98;
      const lampH = Math.max(54, curbTopY + 2 - (bldgTop + 12));
      if (!drawAnimatedStreetLamp(ctx, lx, curbTopY + 2, lampH, time, b + stageNum * 7, true)) {
        const lampTop = bldgTop + 14;
        ctx.fillStyle = '#334155';
        ctx.fillRect(lx, lampTop, 3, curbTopY + 2 - lampTop);
        ctx.fillRect(lx - 12, lampTop, 15, 3);
        const flicker = 0.12 + Math.sin(time * 5 + b) * 0.02;
        ctx.fillStyle = `rgba(253, 224, 71, ${flicker})`;
        ctx.beginPath();
        ctx.moveTo(lx - 10, lampTop + 3);
        ctx.lineTo(lx - 34, curbTopY + 14);
        ctx.lineTo(lx + 14, curbTopY + 14);
        ctx.closePath();
        ctx.fill();
      }
    }
  }
}

function drawComicAlleyGap(
  ctx: CanvasRenderingContext2D,
  x: number,
  w: number,
  bldgTop: number,
  curbY: number,
  time: number,
  glowColor: string
): void {
  ctx.fillStyle = '#291815';
  ctx.fillRect(x, bldgTop, 4, curbY - bldgTop);
  ctx.fillRect(x + w - 4, bldgTop, 4, curbY - bldgTop);
  ctx.fillStyle = '#09090b';
  ctx.fillRect(x + 3, bldgTop, 1.5, curbY - bldgTop);
  ctx.fillRect(x + w - 4.5, bldgTop, 1.5, curbY - bldgTop);

  const fenceTop = Math.max(bldgTop + 14, curbY - 18);
  ctx.strokeStyle = '#09090b';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(x + 3, fenceTop);
  ctx.lineTo(x + w - 3, fenceTop);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(203, 213, 225, 0.52)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  for (let fx = x + 5; fx < x + w - 5; fx += 6) {
    ctx.moveTo(fx, fenceTop);
    ctx.lineTo(fx + 4, curbY - 1);
    ctx.moveTo(fx + 4, fenceTop);
    ctx.lineTo(fx, curbY - 1);
  }
  ctx.stroke();

  const poleX = x + Math.round(w * 0.44);
  const alleyLampH = Math.max(52, curbY - bldgTop - 2);
  if (
    !drawAnimatedStreetLamp(
      ctx,
      poleX,
      curbY,
      alleyLampH,
      time,
      Math.round(x * 0.13),
      false,
      0.9
    )
  ) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(poleX - 1, bldgTop + 4, 5, curbY - bldgTop - 4);
    ctx.fillStyle = '#452c1e';
    ctx.fillRect(poleX, bldgTop + 5, 3, curbY - bldgTop - 5);
    ctx.fillStyle = '#09090b';
    ctx.fillRect(poleX - 7, bldgTop + 10, 14, 3);

    ctx.fillStyle = glowColor;
    ctx.beginPath();
    ctx.moveTo(poleX + 1, bldgTop + 13);
    ctx.lineTo(poleX - 14, curbY + 6);
    ctx.lineTo(poleX + 16, curbY + 6);
    ctx.closePath();
    ctx.fill();
    const pulse = 0.78 + Math.sin(time * 4.5) * 0.22;
    ctx.fillStyle = `rgba(254, 240, 138, ${pulse})`;
    ctx.fillRect(poleX - 1, bldgTop + 12, 4, 2);
  }
}

function drawComicSmallStormDrain(
  ctx: CanvasRenderingContext2D,
  x: number,
  curbY: number
): void {
  const w = 15;
  const h = 4;
  ctx.fillStyle = '#09090b';
  ctx.fillRect(x, curbY - 1, w, h);
  ctx.fillStyle = '#52525b';
  for (let gx = x + 2; gx < x + w - 1; gx += 3) {
    ctx.fillRect(gx, curbY, 1, h - 2);
  }
  ctx.fillStyle = '#64748b';
  ctx.fillRect(x - 1, curbY - 2, w + 2, 1);
}

function drawComicSmallSewerGrate(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number
): void {
  const rx = 5.5;
  const ry = 2.4;
  ctx.fillStyle = '#27272a';
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#09090b';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.strokeStyle = '#52525b';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(cx - 3.2, cy - 0.8);
  ctx.lineTo(cx + 3.2, cy - 0.8);
  ctx.moveTo(cx - 3.5, cy + 0.6);
  ctx.lineTo(cx + 3.5, cy + 0.6);
  ctx.stroke();
}

function drawBottomStreetProps(
  ctx: CanvasRenderingContext2D,
  bx: number,
  bottomY: number,
  variant: number
): void {
  // Small foreground comic props tucked cleanly along the bottom border of the screen
  if (variant === 0) {
    // Small comic fire hydrant silhouette / curb cone
    const cx = bx + 22;
    ctx.fillStyle = '#09090b';
    ctx.fillRect(cx - 3, bottomY - 5, 6, 6);
    ctx.fillStyle = '#ea580c';
    ctx.fillRect(cx - 2, bottomY - 4, 4, 4);
    ctx.fillStyle = '#fed7aa';
    ctx.fillRect(cx - 1, bottomY - 3, 2, 1);
  } else if (variant === 1) {
    // Small tied comic trash sack + crumpled paper
    const tx = bx + 64;
    ctx.fillStyle = '#09090b';
    ctx.fillRect(tx, bottomY - 4, 8, 5);
    ctx.fillStyle = '#334155';
    ctx.fillRect(tx + 1, bottomY - 3, 6, 3);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(tx + 12, bottomY - 1, 3, 2);
  } else {
    // Small crushed soda can & curb reflector
    const rx = bx + 42;
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(rx, bottomY - 1, 3, 2);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(rx + 28, bottomY, 4, 2);
  }
}

interface ClubSpectatorSpec {
  seed: number;
  skin: string;
  outfit: string;
  hair: string;
  hatOrShades: 'shades' | 'none' | 'cap';
  cheer: string;
  scale: number;
}

const CLUB_SIDE_CROWD: ClubSpectatorSpec[] = [
  { seed: 1, skin: '#8d5524', outfit: '#18181b', hair: '#09090b', hatOrShades: 'shades', cheer: 'GET EM!', scale: 0.72 },
  { seed: 2, skin: '#c68642', outfit: '#be185d', hair: '#1c1917', hatOrShades: 'none', cheer: 'OH!!', scale: 0.68 },
  { seed: 3, skin: '#e0ac69', outfit: '#7e22ce', hair: '#451a03', hatOrShades: 'none', cheer: 'HIT HIM!', scale: 0.7 },
  { seed: 4, skin: '#6b3e26', outfit: '#b91c1c', hair: '#09090b', hatOrShades: 'cap', cheer: 'K.O.!', scale: 0.73 },
  { seed: 5, skin: '#f1c27d', outfit: '#0f172a', hair: '#78350f', hatOrShades: 'shades', cheer: 'WHOA!', scale: 0.71 },
  { seed: 6, skin: '#9a5b32', outfit: '#d97706', hair: '#111827', hatOrShades: 'none', cheer: 'YEAH!', scale: 0.69 },
];

function drawClubSpectator(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  facing: 1 | -1,
  time: number,
  spec: ClubSpectatorSpec,
  showCheer: boolean
): void {
  const bob = Math.abs(Math.sin(time * 5.2 + spec.seed * 1.7)) * 1.8;
  const armLift = Math.sin(time * 8.4 + spec.seed * 2.3) > 0.15 ? -7 : -2;

  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Floor contact shadow
  ctx.fillStyle = 'rgba(9, 9, 11, 0.55)';
  ctx.beginPath();
  ctx.ellipse(0, 1, 7 * spec.scale, 2.2 * spec.scale, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(facing * spec.scale, spec.scale);
  ctx.translate(0, -bob);

  // Legs
  ctx.fillStyle = '#09090b';
  ctx.fillRect(-5, -12, 4, 12);
  ctx.fillRect(1, -12, 4, 12);
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(-4, -11, 2, 10);
  ctx.fillRect(2, -11, 2, 10);

  // Torso / Club attire with comic outline
  ctx.fillStyle = '#09090b';
  ctx.fillRect(-7, -25, 14, 14);
  ctx.fillStyle = spec.outfit;
  ctx.fillRect(-6, -24, 12, 12);

  // Cheering arm raised toward the fight
  ctx.fillStyle = '#09090b';
  ctx.fillRect(4, -24 + armLift, 4, 9);
  ctx.fillStyle = spec.skin;
  ctx.fillRect(5, -23 + armLift, 2, 7);

  // Head
  ctx.fillStyle = '#09090b';
  ctx.fillRect(-5, -35, 10, 10);
  ctx.fillStyle = spec.skin;
  ctx.fillRect(-4, -34, 8, 8);

  // Hair / Cap / Shades
  ctx.fillStyle = spec.hair;
  ctx.fillRect(-4, -35, 8, 3);
  if (spec.hatOrShades === 'shades') {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(-1, -31, 6, 2);
  } else if (spec.hatOrShades === 'cap') {
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-4, -36, 9, 3);
  } else {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(2, -31, 2, 2);
  }

  ctx.restore();

  if (showCheer) {
    const pulse = (time * 0.55 + spec.seed * 0.37) % 3.6;
    if (pulse < 0.8) {
      const bx = Math.round(x);
      const by = Math.round(y - 30 * spec.scale - pulse * 5);
      ctx.save();
      ctx.font = 'bold 5px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      ctx.strokeStyle = '#09090b';
      ctx.lineWidth = 2.2;
      ctx.strokeText(spec.cheer, bx, by);
      ctx.fillStyle = '#f472b6';
      ctx.fillText(spec.cheer, bx, by);
      ctx.restore();
    }
  }
}

function drawPenthouseInteriorBackdrop(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  ensureStage9ChampPenthouseSpritesLoaded();
  const { viewW, laneTop } = metrics;
  const wallBottomY = laneTop;
  const lightState = getChampPenthouseLightState(time);

  ctx.save();

  // 1) Locked Luxury Penthouse Backdrop (Manhattan night skyline, marble columns & crystal chandelier)
  // Always uses the single stable reference frame so the skyline and columns never shift or jitter.
  const wallSprite = stage9ChampWallSprites[0];
  if (wallSprite) {
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(wallSprite, 0, 0, viewW, wallBottomY + 2);
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
  } else {
    const skyGrad = ctx.createLinearGradient(0, 0, 0, wallBottomY);
    skyGrad.addColorStop(0, '#071426');
    skyGrad.addColorStop(0.6, '#142947');
    skyGrad.addColorStop(1, '#1d2432');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, viewW, wallBottomY);
  }

  // Subtle distant Manhattan helicopter searchlight sweeping slowly behind the penthouse glass
  const sweepPhase = (time * 0.22) % 1;
  const beamBaseX = Math.round(viewW * (0.18 + Math.sin(sweepPhase * Math.PI * 2) * 0.26));
  const beamTopX = Math.round(beamBaseX + Math.cos(time * 0.45) * 44);
  ctx.save();
  const beamGrad = ctx.createLinearGradient(beamBaseX, wallBottomY * 0.85, beamTopX, 0);
  beamGrad.addColorStop(0, 'rgba(186, 230, 253, 0.08)');
  beamGrad.addColorStop(0.6, 'rgba(186, 230, 253, 0.04)');
  beamGrad.addColorStop(1, 'rgba(186, 230, 253, 0)');
  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(beamBaseX - 8, wallBottomY * 0.85);
  ctx.lineTo(beamBaseX + 8, wallBottomY * 0.85);
  ctx.lineTo(beamTopX + 26, 0);
  ctx.lineTo(beamTopX - 26, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 2) Dramatic Flickering Chandelier Bright-to-Dark Atmospheric Shift!
  // When brightness drops (or electrical flicker dips), darken the penthouse room smoothly into dramatic shadow
  const darknessAlpha = Math.max(0, (1 - lightState.brightness) * 0.54);
  if (darknessAlpha > 0.015) {
    ctx.fillStyle = `rgba(4, 7, 16, ${darknessAlpha.toFixed(3)})`;
    ctx.fillRect(0, 0, viewW, wallBottomY + 2);
  }

  // When bright, radiate grand golden chandelier sparkle beams & warm crystal glow down across the skyline
  const chanX = Math.round(viewW * 0.5);
  const chanY = Math.max(18, Math.round(wallBottomY * 0.25));
  if (lightState.brightness > 0.25) {
    const glowStrength = (lightState.brightness - 0.2) / 0.8;
    const haloGrad = ctx.createRadialGradient(
      chanX,
      chanY,
      4,
      chanX,
      chanY + 14,
      Math.max(70, Math.round(viewW * 0.34))
    );
    haloGrad.addColorStop(
      0,
      `rgba(255, 248, 205, ${(0.38 * glowStrength).toFixed(3)})`
    );
    haloGrad.addColorStop(
      0.45,
      `rgba(250, 204, 21, ${(0.16 * glowStrength).toFixed(3)})`
    );
    haloGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = haloGrad;
    ctx.fillRect(0, 0, viewW, wallBottomY);

    // Sparkling crystal light glints twinkling along the chandelier rim
    const sparklePhase = Math.floor(time * 9);
    ctx.fillStyle = `rgba(255, 253, 232, ${(0.85 * glowStrength).toFixed(3)})`;
    for (let s = 0; s < 7; s++) {
      if ((s + sparklePhase) % 2 !== 0) continue;
      const sx = chanX + Math.round((s - 3) * (viewW * 0.036));
      const sy = chanY + ((s * 7) % 11) - 4;
      ctx.fillRect(sx, sy, 2, 2);
      ctx.fillRect(sx - 2, sy, 6, 1);
      ctx.fillRect(sx, sy - 2, 1, 6);
    }
  }

  ctx.restore();
}

function drawFurCoatCheerWoman(
  ctx: CanvasRenderingContext2D,
  baseX: number,
  y: number,
  viewW: number,
  time: number,
  mood: PenthouseCheerMood
): void {
  ensureStage9ChampPenthouseSpritesLoaded();
  const isLost = mood === 'crying';
  const isShocked = mood === 'shocked';
  const isCelebrating = mood === 'celebrating';
  const isHype = mood === 'hype';

  // Track crying walk-off timeline when The Champ loses; reset cleanly whenever a new fight/round is active
  if (isLost) {
    if (champGfCryingStartTime === null || time < champGfCryingStartTime) {
      champGfCryingStartTime = time;
    }
  } else {
    champGfCryingStartTime = null;
  }

  const cryElapsed =
    isLost && champGfCryingStartTime !== null
      ? Math.max(0, time - champGfCryingStartTime)
      : 0;

  // When The Champ loses: she stops celebrating, wipes tears/cries for 1.35s, then walks off-screen crying!
  const walkDelay = 1.35;
  const isWalkingOffCrying = isLost && cryElapsed >= walkDelay;
  const walkOffsetX = isWalkingOffCrying ? (cryElapsed - walkDelay) * 30 : 0;
  const drawX = baseX + walkOffsetX;

  // Once she has walked completely off the right side of the penthouse crying, stop drawing her
  if (isWalkingOffCrying && drawX > viewW + 46) {
    return;
  }

  const cryFrames = champGirlfriendFrames.cry.filter(
    (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
  );
  const celFrames = champGirlfriendFrames.celebrate.filter(
    (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
  );

  let sprite: HTMLCanvasElement | null = null;
  if (isLost && cryFrames.length > 0) {
    if (!isWalkingOffCrying) {
      // Phase 1: Stops celebrating, covers face & wipes tears in disbelief (frames 0..2)
      const sobCount = Math.min(3, cryFrames.length);
      const sobIdx = Math.floor(cryElapsed * 3.2) % sobCount;
      sprite = cryFrames[sobIdx];
    } else {
      // Phase 2: Walks off-screen crying (walking stride frames 3..7)
      const walkFrames = cryFrames.length >= 4 ? cryFrames.slice(3) : cryFrames;
      const walkIdx = Math.floor((cryElapsed - walkDelay) * 6.0) % walkFrames.length;
      sprite = walkFrames[walkIdx];
    }
  } else if (isShocked && cryFrames.length > 0) {
    // Brief worried/shocked reaction when Champ takes heavy damage while still fighting
    const shockIdx = Math.floor(time * 3.4) % Math.min(2, cryFrames.length);
    sprite = cryFrames[shockIdx];
  } else if (celFrames.length > 0) {
    // Cheering during the fight, hyped when Champ lands shots, going wild celebrating when Champ wins!
    const fps = isCelebrating ? 7.6 : isHype ? 6.2 : 4.4;
    const frameIdx = Math.floor(time * fps) % celFrames.length;
    sprite = celFrames[frameIdx];
  } else if (cryFrames.length > 0) {
    sprite = cryFrames[0];
  }

  if (sprite) {
    const targetH = 82;
    const targetW = Math.round(
      targetH * (sprite.width / Math.max(1, sprite.height))
    );
    const bounce = isWalkingOffCrying
      ? Math.abs(Math.sin((cryElapsed - walkDelay) * 7.5)) * 1.6
      : isLost || isShocked
      ? Math.sin(time * 9) * 0.5
      : Math.abs(
          Math.sin(time * (isCelebrating ? 8.8 : isHype ? 7.0 : 4.6))
        ) * (isCelebrating ? 3.4 : isHype ? 2.1 : 1.0);

    ctx.save();
    ctx.translate(Math.round(drawX), Math.round(y));

    // Soft grounded shadow directly beneath her heels
    ctx.fillStyle = 'rgba(9, 9, 11, 0.50)';
    ctx.beginPath();
    ctx.ellipse(0, 1, 14, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    if (isWalkingOffCrying) {
      // Walk away toward the right exit crying
      ctx.save();
      ctx.scale(-1, 1);
      ctx.drawImage(
        sprite,
        -Math.round(targetW * 0.5),
        -targetH - Math.round(bounce),
        targetW,
        targetH
      );
      ctx.restore();
    } else {
      ctx.drawImage(
        sprite,
        -Math.round(targetW * 0.5),
        -targetH - Math.round(bounce),
        targetW,
        targetH
      );
    }
    ctx.imageSmoothingEnabled = false;

    // Sparkling gold celebration stars when The Champ wins or during hype cheering
    if (!isLost && !isShocked && (isCelebrating || isHype || Math.sin(time * 7) > 0.35)) {
      const spY = -targetH - Math.round(bounce);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-Math.round(targetW * 0.42), spY + 4, 2, 2);
      ctx.fillRect(Math.round(targetW * 0.38), spY + 6, 2, 2);
      if (isCelebrating) {
        ctx.fillStyle = '#facc15';
        ctx.fillRect(-Math.round(targetW * 0.28), spY - 3, 2, 2);
        ctx.fillRect(Math.round(targetW * 0.22), spY - 4, 2, 2);
      }
    }

    ctx.restore();
    return;
  }

  // Lightweight fallback silhouette if sprites are still decoding
  ctx.save();
  ctx.translate(Math.round(drawX), Math.round(y));
  ctx.fillStyle = 'rgba(9, 9, 11, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 1, 13, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(-10, -48, 20, 48);
  ctx.restore();
}

export function renderStage8NycForeground(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics,
  penthouseCheerMood: PenthouseCheerMood = 'cheering',
  showChampGirlfriend = true,
  useChampRooftop = false
): void {
  const { viewW, viewH, laneTop, laneHeight } = metrics;
  if (useChampRooftop) {
    drawChampRooftopForeground(
      ctx,
      cameraX,
      time,
      metrics,
      penthouseCheerMood,
      showChampGirlfriend
    );
    return;
  }
  const zone = getStage8Zone(cameraX);
  const bottomY = Math.min(viewH - 2, laneTop + laneHeight + 9);

  if (zone === 'subway_car') {
    ensureStage9SubwaySpritesLoaded();
    // Architectural cutaway cross-section of the near subway car sill + 8-step rushing tunnel ground + synced tracks + bolted stanchion poles
    const floorBotY = laneTop + Math.round(laneHeight * 0.73);
    const aisleTopY = laneTop + Math.round(laneHeight * 0.23);
    const aisleH = Math.max(24, floorBotY - aisleTopY);
    const underH = Math.max(14, viewH - floorBotY);
    const carStep = 340;
    const carScroll = Math.floor(cameraX * 0.82);
    const groundScroll = Math.floor(cameraX);
    const floorSprite = stage9SubwayAssets.floor;
    const floorSize = getRooftopSpriteSize(floorSprite);
    const tracksSprite = stage9SubwayAssets.tracks;
    const tracksSize = getRooftopSpriteSize(tracksSprite);
    const wheelsSprite = stage9SubwayAssets.wheels;
    const wheelsSize = getRooftopSpriteSize(wheelsSprite);
    const groundSprite = stage9SubwayAssets.ground;
    const groundSize = getRooftopSpriteSize(groundSprite);
    const poleSprite = stage9SubwayAssets.pole;
    const poleSize = getRooftopSpriteSize(poleSprite);

    const sillH =
      floorSprite && floorSize.w > 0 && floorSize.h > 0
        ? Math.max(11, Math.min(15, Math.round(aisleH * 0.21)))
        : 12;

    // 1) Weathered riveted metal cutaway floor sill / chassis edge along bottom of fight aisle
    if (floorSprite && floorSize.w > 0 && floorSize.h > 0) {
      const srcFloorH = Math.round(floorSize.h * 0.78);
      const srcSillY = srcFloorH;
      const srcSillH = Math.max(8, floorSize.h - srcSillY);
      const tileW = Math.max(
        80,
        Math.round(aisleH * (floorSize.w / Math.max(1, srcFloorH)))
      );
      const sillOff = -(((groundScroll % tileW) + tileW) % tileW);
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      for (let tx = sillOff; tx < viewW + tileW; tx += tileW) {
        ctx.drawImage(
          floorSprite,
          0,
          srcSillY,
          floorSize.w,
          srcSillH,
          tx,
          floorBotY,
          tileW + 1,
          sillH
        );
      }
      ctx.restore();
    } else {
      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, floorBotY, viewW, 2);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(0, floorBotY + 2, viewW, 4);
      ctx.fillStyle = '#334155';
      ctx.fillRect(0, floorBotY + 6, viewW, 4);
      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, floorBotY + 10, viewW, 2);

      const rivetOff = -(carScroll % 18);
      ctx.fillStyle = '#cbd5e1';
      for (let rx = rivetOff; rx < viewW; rx += 18) {
        ctx.fillRect(rx, floorBotY + 3, 2, 2);
      }
    }

    const carOff = -(((carScroll % carStep) + carStep) % carStep);

    // 2) 8-step rushing NYC subway tunnel ground under the tracks + synchronized subway tracks
    const underTop = floorBotY + sillH - 1;
    if (underTop < viewH) {
      const availUnderH = Math.max(14, viewH - underTop);
      ctx.fillStyle = '#07090f';
      ctx.fillRect(0, underTop, viewW, availUnderH);

      // Shared 8-step motion clock so ground gravel and track ties step together with zero slip
      const SUBWAY_MOTION_FPS = 18;
      const motionStep = Math.floor(time * SUBWAY_MOTION_FPS);
      const groundFrameIdx =
        ((motionStep % STAGE9_SUBWAY_GROUND_FRAMES) +
          STAGE9_SUBWAY_GROUND_FRAMES) %
        STAGE9_SUBWAY_GROUND_FRAMES;

      let groundTileW = Math.max(140, Math.round(availUnderH * 4.41));

      if (groundSprite && groundSize.w > 0 && groundSize.h > 0) {
        const frameW = groundSize.w;
        const frameH = Math.floor(groundSize.h / STAGE9_SUBWAY_GROUND_FRAMES);
        groundTileW = Math.max(
          120,
          Math.round(availUnderH * (frameW / Math.max(1, frameH)))
        );
        const groundCamOff = -(((groundScroll % groundTileW) + groundTileW) % groundTileW);
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        for (let tx = groundCamOff; tx < viewW + groundTileW; tx += groundTileW) {
          ctx.drawImage(
            groundSprite,
            0,
            groundFrameIdx * frameH,
            frameW,
            frameH,
            tx,
            underTop,
            groundTileW + 1,
            availUnderH
          );
        }
        ctx.restore();
      }

      // Illustrated subway tracks (steel rail + wooden crossties + ballast) locked to the exact 8-step ground motion
      // Leave a compact dark undercarriage bay directly under the floor sill so the rolling bogie wheel trucks sit clearly on the rail
      const bogieBayH =
        wheelsSprite && wheelsSize.w > 0 && wheelsSize.h > 0
          ? Math.max(5, Math.min(11, Math.round(availUnderH * 0.3)))
          : 0;
      if (bogieBayH > 0) {
        ctx.fillStyle = 'rgba(7, 9, 15, 0.78)';
        ctx.fillRect(0, underTop, viewW, bogieBayH + 1);
      }
      const trackTop = underTop + bogieBayH;
      const trackAvailH = Math.max(10, viewH - trackTop);
      const trackDrawH =
        groundSprite && groundSize.w > 0
          ? Math.max(11, Math.min(17, Math.round(trackAvailH * (bogieBayH > 0 ? 0.72 : 0.46))))
          : trackAvailH;

      if (tracksSprite && tracksSize.w > 0 && tracksSize.h > 0) {
        const trackTileW = Math.max(
          120,
          Math.round(trackDrawH * (tracksSize.w / tracksSize.h))
        );
        // Advance tracks by the exact same 1/8th groundTileW step on every frame tick
        const stepShiftPx = Math.round(
          motionStep * (groundTileW / STAGE9_SUBWAY_GROUND_FRAMES)
        );
        const trackScroll =
          (((stepShiftPx + groundScroll) % trackTileW) + trackTileW) %
          trackTileW;
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        for (let tx = -trackScroll; tx < viewW + trackTileW; tx += trackTileW) {
          ctx.drawImage(
            tracksSprite,
            0,
            0,
            tracksSize.w,
            tracksSize.h,
            tx,
            trackTop,
            trackTileW + 1,
            trackDrawH
          );
        }
        ctx.restore();

        // Soft grounding shadow seam blending track ballast into the rushing tunnel gravel beneath
        if (trackTop + trackDrawH < viewH) {
          ctx.fillStyle = 'rgba(7, 9, 15, 0.45)';
          ctx.fillRect(0, trackTop + trackDrawH - 1, viewW, 3);
        }
      } else {
        const tieScroll = Math.floor(time * 360) % 24;
        ctx.fillStyle = '#292524';
        for (let tx = -tieScroll; tx < viewW + 24; tx += 24) {
          ctx.fillRect(tx, trackTop + 2, 10, Math.max(4, underH - 14));
        }
        ctx.fillStyle = '#71717a';
        ctx.fillRect(0, trackTop + 3, viewW, 2);
        ctx.fillStyle = '#d97706';
        ctx.fillRect(0, Math.min(viewH - 2, trackTop + 7), viewW, 1);
      }

      // Rolling bogie wheel assemblies riding cleanly on top of the steel rail under each car
      if (wheelsSprite && wheelsSize.w > 0 && wheelsSize.h > 0) {
        const bogieH = Math.max(13, Math.min(20, bogieBayH + 7));
        const bogieW = Math.round(bogieH * (wheelsSize.w / wheelsSize.h));
        const railContactY = trackTop + Math.max(2, Math.round(trackDrawH * 0.17));
        const jitterY = motionStep % 4 === 0 ? -0.5 : 0;
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        for (let cx = carOff - carStep; cx < viewW + carStep; cx += carStep) {
          for (const wx of [cx + 56, cx + carStep - 64]) {
            const drawX = Math.round(wx - bogieW * 0.5);
            const drawY = Math.round(railContactY - bogieH + jitterY);
            // Contact shadow along the steel rail beneath the two steel wheels
            ctx.fillStyle = 'rgba(0, 0, 0, 0.52)';
            ctx.fillRect(drawX + Math.round(bogieW * 0.08), railContactY - 1, Math.round(bogieW * 0.84), 2);
            ctx.drawImage(
              wheelsSprite,
              0,
              0,
              wheelsSize.w,
              wheelsSize.h,
              drawX,
              drawY,
              bogieW,
              bogieH
            );
            // Subtle rolling wheel highlight glints & occasional rail-contact spark flicker
            const sparkHash = Math.abs(Math.floor(wx) + motionStep * 13) % 11;
            if (sparkHash === 0 || sparkHash === 5) {
              const wheelX = sparkHash === 0 ? drawX + Math.round(bogieW * 0.22) : drawX + Math.round(bogieW * 0.78);
              ctx.fillStyle = 'rgba(251, 191, 36, 0.85)';
              ctx.fillRect(wheelX - 2, railContactY - 1, 2, 1);
              ctx.fillStyle = 'rgba(254, 240, 138, 0.7)';
              ctx.fillRect(wheelX - 5, railContactY - 2, 2, 1);
            }
          }
        }
        ctx.restore();
      } else {
        for (let cx = carOff - carStep; cx < viewW + carStep; cx += carStep) {
          for (const wx of [cx + 44, cx + carStep - 56]) {
            ctx.fillStyle = '#09090b';
            ctx.fillRect(wx - 12, trackTop - 3, 26, 7);
            ctx.fillStyle = '#52525b';
            ctx.beginPath();
            ctx.arc(wx - 4, trackTop + 2.5, 3.5, 0, Math.PI * 2);
            ctx.arc(wx + 8, trackTop + 2.5, 3.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    // 3) Bolted weathered steel subway stanchion poles anchored from roof lip down onto cutaway floor sill
    const poleStep = 176;
    const poleOffset = -(((groundScroll % poleStep) + poleStep) % poleStep);
    if (poleSprite && poleSize.w > 0 && poleSize.h > 0) {
      const poleTop = 3;
      const poleBottom = floorBotY + 3;
      const poleH = Math.max(64, poleBottom - poleTop);
      const poleW = Math.max(
        18,
        Math.round(poleH * (poleSize.w / poleSize.h))
      );
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      for (let px = poleOffset; px < viewW + poleStep; px += poleStep) {
        const poleCenterX = px + 62;
        const drawX = Math.round(poleCenterX - poleW * 0.5);
        // Subtle grounding shadow right beneath the bolted floor flange
        ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
        ctx.fillRect(drawX + 1, poleBottom - 2, poleW - 2, 3);
        ctx.globalAlpha = 0.94;
        ctx.drawImage(
          poleSprite,
          0,
          0,
          poleSize.w,
          poleSize.h,
          drawX,
          poleTop,
          poleW,
          poleH
        );
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    } else {
      for (let px = poleOffset; px < viewW + poleStep; px += poleStep) {
        const poleX = px + 44;
        ctx.fillStyle = 'rgba(9, 9, 11, 0.55)';
        ctx.fillRect(poleX - 1, 22, 4, floorBotY - 14);
        ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
        ctx.fillRect(poleX, 22, 2, floorBotY - 14);
      }
    }

    // Thin top cutaway roof rim framing the cross-section
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, viewW, 3);
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, 3, viewW, 2);
    return;
  }

  if (zone === 'subway_station') {
    // Gritty green riveted I-beams along the station foreground edges
    const pillarStep = 140;
    const scroll = Math.floor(cameraX);
    const offset = -(scroll % pillarStep);
    for (let px = offset - pillarStep; px < viewW + pillarStep; px += pillarStep) {
      ctx.fillStyle = 'rgba(9, 9, 11, 0.78)';
      ctx.fillRect(px + 20, bottomY - 22, 10, 24);
      ctx.fillStyle = '#14532d';
      ctx.fillRect(px + 21, bottomY - 21, 8, 22);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(px + 22, bottomY - 20, 2, 20);
    }
    return;
  }

  if (zone === 'subway_stairs') {
    // Custom staircase sprites already include the painted back handrail, green side girder, and under-stair tiled wall
    if (
      stage9SubwayAssets.stairsWall &&
      stage9SubwayAssets.stairsSteps &&
      stage9SubwayAssets.stairsUnderWall
    ) {
      return;
    }
    // Fallback procedural handrail while custom sprites finish decoding
    const scroll = Math.floor(cameraX);
    const baseY = Math.min(viewH - 3, laneTop + laneHeight + 4);
    const railStep = 32;
    const startX = Math.floor(scroll / railStep) * railStep;

    ctx.save();
    ctx.strokeStyle = '#09090b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let wx = startX - railStep; wx <= scroll + viewW + railStep; wx += railStep) {
      const sx = wx - scroll;
      const elev = getStage8StairElevation(wx, cameraX);
      const ry = baseY - 12 - elev;
      if (wx === startX - railStep) ctx.moveTo(sx, ry);
      else ctx.lineTo(sx, ry);
    }
    ctx.stroke();

    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let wx = startX - railStep; wx <= scroll + viewW + railStep; wx += railStep) {
      const sx = wx - scroll;
      const elev = getStage8StairElevation(wx, cameraX);
      const ry = baseY - 12 - elev;
      if (wx === startX - railStep) ctx.moveTo(sx, ry);
      else ctx.lineTo(sx, ry);
    }
    ctx.stroke();

    for (let wx = startX; wx <= scroll + viewW + railStep; wx += railStep * 2) {
      const sx = wx - scroll;
      const elev = getStage8StairElevation(wx, cameraX);
      const ry = baseY - 12 - elev;
      ctx.fillStyle = '#09090b';
      ctx.fillRect(sx - 1, ry, 3, 14);
      ctx.fillStyle = '#166534';
      ctx.fillRect(sx, ry + 1, 1, 12);
    }
    ctx.restore();
    return;
  }

  if (zone === 'skyscraper_hall') {
    // Open luxury tower lobby hallway without foreground stanchion ropes/posts
    return;
  }

  if (useChampRooftop) {
    drawChampRooftopForeground(
      ctx,
      cameraX,
      time,
      metrics,
      penthouseCheerMood,
      showChampGirlfriend
    );
    return;
  }

  // Luxury Skyscraper Penthouse Boxing Ring Foreground (White Tiger indoor penthouse fight):
  // Illustrated THE CHAMP front 4 gold ropes, gold corner posts, royal crown-tasseled apron & twin stairs,
  // plus The Champ's girlfriend cheering / celebrating on wins / crying & walking off on losses!
  ensureStage9ChampPenthouseSpritesLoaded();
  const groundScroll = Math.floor(cameraX);
  const ringLeftSX = STAGE8_PENTHOUSE_RING_LEFT - groundScroll;
  const ringRightSX = STAGE8_PENTHOUSE_RING_RIGHT - groundScroll;
  const rect = getStage9ChampRingRect(ringLeftSX, ringRightSX, metrics);

  if (stage9ChampRingFrontSprite) {
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(
      stage9ChampRingFrontSprite,
      2,
      2,
      stage9ChampRingFrontSprite.width - 4,
      stage9ChampRingFrontSprite.height - 4,
      rect.x,
      rect.y,
      rect.w,
      rect.h
    );
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
  } else {
    // Clean gold-rope fallback until THE CHAMP ring sprite finishes decoding
    const frontLeft = ringLeftSX - 2;
    const frontRight = ringRightSX + 2;
    const matBottom = laneTop + laneHeight - 10;
    const ropeOffsets = [30, 22, 14, 6];
    for (let i = 0; i < ropeOffsets.length; i++) {
      const ry = matBottom - ropeOffsets[i];
      ctx.fillStyle = '#09090b';
      ctx.fillRect(frontLeft, ry - 1, frontRight - frontLeft, 3);
      ctx.fillStyle = '#eab308';
      ctx.fillRect(frontLeft, ry, frontRight - frontLeft, 1.5);
    }
    for (const px of [frontLeft - 4, frontRight - 4]) {
      ctx.fillStyle = '#09090b';
      ctx.fillRect(px - 1, matBottom - 36, 10, 42);
      ctx.fillStyle = '#ca8a04';
      ctx.fillRect(px, matBottom - 35, 8, 40);
    }
  }

  // The Champ's Girlfriend in her white fur coat ringside right!
  // Only appears when The Champ himself is fighting — never during White Tiger or other bouts.
  if (showChampGirlfriend) {
    const womanX = Math.min(viewW - 24, Math.max(rect.x + rect.w + 10, viewW - 56));
    const womanY = Math.min(viewH - 2, rect.y + rect.h - 2);
    drawFurCoatCheerWoman(ctx, womanX, womanY, viewW, time, penthouseCheerMood);
  }
}

export const renderStage8ClubForeground = renderStage8NycForeground;

const DINGY_CARNIVAL_CROWD: Array<{
  seed: number;
  skin: string;
  coat: string;
  pants: string;
  hat: 'beanie' | 'cap' | 'none';
}> = [
  { seed: 1, skin: '#9ca3af', coat: '#3f3f46', pants: '#27272a', hat: 'beanie' },
  { seed: 2, skin: '#a8a29e', coat: '#4b4536', pants: '#1c1917', hat: 'none' },
  { seed: 3, skin: '#b89f84', coat: '#364135', pants: '#1e293b', hat: 'cap' },
  { seed: 4, skin: '#8c7d70', coat: '#523a2f', pants: '#18181b', hat: 'none' },
  { seed: 5, skin: '#9c8c7e', coat: '#2e3440', pants: '#111827', hat: 'beanie' },
];

function drawDingyCarnivalSpectator(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  facing: 1 | -1,
  time: number,
  spec: (typeof DINGY_CARNIVAL_CROWD)[number],
  scale = 0.72
): void {
  const sway = Math.sin(time * 2.4 + spec.seed * 1.9) * 1.1;
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  ctx.fillStyle = 'rgba(9, 9, 11, 0.55)';
  ctx.beginPath();
  ctx.ellipse(0, 1, 6.5 * scale, 2 * scale, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(facing * scale, scale);
  ctx.translate(0, sway * 0.4);

  // Tattered trousers & muddy boots
  ctx.fillStyle = '#09090b';
  ctx.fillRect(-5, -12, 4, 12);
  ctx.fillRect(1, -12, 4, 12);
  ctx.fillStyle = spec.pants;
  ctx.fillRect(-4, -11, 2, 10);
  ctx.fillRect(2, -11, 2, 10);

  // Dingy ragged coat with patched grime
  ctx.fillStyle = '#09090b';
  ctx.fillRect(-7, -25, 14, 14);
  ctx.fillStyle = spec.coat;
  ctx.fillRect(-6, -24, 12, 12);
  ctx.fillStyle = 'rgba(24, 24, 27, 0.45)';
  ctx.fillRect(-5, -16, 4, 3);
  ctx.fillRect(2, -21, 3, 4);

  // Hunched head & scruff
  ctx.fillStyle = '#09090b';
  ctx.fillRect(-5, -34, 10, 10);
  ctx.fillStyle = spec.skin;
  ctx.fillRect(-4, -33, 8, 8);
  ctx.fillStyle = '#18181b';
  ctx.fillRect(1, -30, 2, 2);

  if (spec.hat === 'beanie') {
    ctx.fillStyle = '#27272a';
    ctx.fillRect(-5, -36, 10, 4);
  } else if (spec.hat === 'cap') {
    ctx.fillStyle = '#3f3f46';
    ctx.fillRect(-4, -35, 10, 3);
  } else {
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(-4, -34, 8, 3);
  }

  ctx.restore();
}

function drawCarnivalSpriteGrounded(
  ctx: CanvasRenderingContext2D,
  sprite: HTMLCanvasElement | null,
  centerX: number,
  groundY: number,
  targetH: number,
  glowAlpha = 0.14,
  smooth = false
): void {
  if (!sprite) return;
  const drawW = Math.max(12, Math.round(targetH * (sprite.width / Math.max(1, sprite.height))));
  const drawX = Math.round(centerX - drawW * 0.5);
  const drawY = Math.round(groundY - targetH);

  // Subtle warm carnival lantern pool + grounded contact shadow beneath each booth/tent
  if (glowAlpha > 0) {
    ctx.fillStyle = `rgba(251, 191, 36, ${glowAlpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(
      Math.round(centerX),
      Math.round(groundY - 1),
      Math.round(drawW * 0.54),
      5,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(4, 6, 14, 0.52)';
  ctx.beginPath();
  ctx.ellipse(
    Math.round(centerX),
    Math.round(groundY),
    Math.round(drawW * 0.45),
    3,
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();

  const prevSmooth = ctx.imageSmoothingEnabled;
  ctx.imageSmoothingEnabled = smooth;
  ctx.drawImage(sprite, drawX, drawY, drawW, targetH);
  ctx.imageSmoothingEnabled = prevSmooth;
}

function drawCardThrowerAct(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  curbY: number,
  time: number,
  phaseOffset = 0
): void {
  const frames = stage6MidwaySprites.cardThrower;
  const valid = frames.filter((f): f is HTMLCanvasElement => Boolean(f));
  if (valid.length === 0) return;

  // Punchy 4-step rhythm: windup (0.42s) -> flick throw (0.18s) -> mid-flight zip (0.18s) -> stuck & cheer (0.58s)
  const cycle = (time + phaseOffset) % 1.36;
  const frameIdx =
    cycle < 0.42 ? 0 : cycle < 0.60 ? 1 : cycle < 0.78 ? 2 : 3;
  const img = frames[frameIdx] ?? valid[frameIdx % valid.length];
  const targetH = 66;

  ctx.save();
  // Soft spotlight cone above the Card Thrower stage so the act pops cleanly against the night midway
  const spotGrad = ctx.createLinearGradient(centerX, Math.max(0, curbY - 96), centerX, curbY);
  spotGrad.addColorStop(0, 'rgba(254, 240, 138, 0.14)');
  spotGrad.addColorStop(1, 'rgba(254, 240, 138, 0.02)');
  ctx.fillStyle = spotGrad;
  ctx.beginPath();
  ctx.moveTo(centerX - 18, Math.max(0, curbY - 96));
  ctx.lineTo(centerX + 18, Math.max(0, curbY - 96));
  ctx.lineTo(centerX + 52, curbY + 2);
  ctx.lineTo(centerX - 52, curbY + 2);
  ctx.closePath();
  ctx.fill();

  drawCarnivalSpriteGrounded(ctx, img, centerX, curbY + 1, targetH, 0.16);
  ctx.restore();
}

function drawCarnivalMidwayBackdrop(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  const { viewW, laneTop } = metrics;
  const curbY = laneTop;
  ensureStage6MidwaySpritesLoaded();

  ctx.save();

  // 1) Deep Midnight Carnival Sky with subtle warm midway horizon glow
  const skyGrad = ctx.createLinearGradient(0, 0, 0, curbY);
  skyGrad.addColorStop(0, '#040917');
  skyGrad.addColorStop(0.55, '#0b1633');
  skyGrad.addColorStop(0.86, '#152242');
  skyGrad.addColorStop(1, '#1e1b2e');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, viewW, curbY);

  // Twinkling night sky stars
  const starScroll = Math.floor(cameraX * 0.08);
  for (let i = 0; i < 34; i++) {
    const sx = ((i * 59 + 17 - starScroll) % (viewW + 40) + viewW + 40) % (viewW + 40) - 20;
    const sy = 5 + ((i * 23) % Math.max(24, Math.round(curbY * 0.56)));
    const twinkle = 0.3 + Math.sin(time * 2.8 + i * 1.7) * 0.35;
    ctx.fillStyle = `rgba(226, 232, 240, ${Math.max(0.12, twinkle).toFixed(2)})`;
    ctx.fillRect(sx, sy, i % 5 === 0 ? 2 : 1, 1);
  }

  // Distant glowing animated 8-frame Neon Carnival Ferris Wheel on the horizon (0.18x parallax)
  const ferrisFrames = stage6MidwaySprites.ferrisWheel.filter(
    (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
  );
  const wheelPositions = [175, 555];
  for (let wIdx = 0; wIdx < wheelPositions.length; wIdx++) {
    const wx = wheelPositions[wIdx];
    const sx = wx - Math.floor(cameraX * 0.18);
    if (sx < -96 || sx > viewW + 96) continue;

    if (ferrisFrames.length > 0) {
      const frameIdx = Math.floor(time * 6.5 + wIdx * 3) % ferrisFrames.length;
      const wheelImg = ferrisFrames[frameIdx];
      const wheelH = Math.min(curbY - 2, 98);
      const wheelW = Math.round(
        wheelH * (wheelImg.width / Math.max(1, wheelImg.height))
      );
      const baseY = curbY - 7;
      const topY = baseY - wheelH;
      ctx.save();
      // Soft atmospheric neon glow behind the illuminated wheel
      const halo = ctx.createRadialGradient(
        sx,
        topY + wheelH * 0.44,
        6,
        sx,
        topY + wheelH * 0.44,
        wheelW * 0.72
      );
      halo.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
      halo.addColorStop(0.55, 'rgba(251, 191, 36, 0.12)');
      halo.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(
        sx - Math.round(wheelW * 0.78),
        topY - 8,
        Math.round(wheelW * 1.56),
        wheelH + 16
      );
      ctx.imageSmoothingEnabled = true;
      ctx.globalAlpha = 0.98;
      ctx.drawImage(
        wheelImg,
        Math.round(sx - wheelW / 2),
        Math.round(topY),
        wheelW,
        wheelH
      );
      ctx.restore();
    } else {
      const wy = Math.max(36, curbY - 52);
      const radius = 32;
      ctx.save();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(sx, wy, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(248, 113, 113, 0.18)';
      ctx.beginPath();
      ctx.arc(sx, wy, radius * 0.62, 0, Math.PI * 2);
      ctx.stroke();

      // Support A-frame legs
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx, wy);
      ctx.lineTo(sx - 16, curbY);
      ctx.moveTo(sx, wy);
      ctx.lineTo(sx + 16, curbY);
      ctx.stroke();

      // Rotating spokes & lit passenger gondolas
      const rot = time * 0.32;
      for (let s = 0; s < 10; s++) {
        const a = rot + (s * Math.PI * 2) / 10;
        const gx = sx + Math.cos(a) * radius;
        const gy = wy + Math.sin(a) * radius;
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(sx, wy);
        ctx.lineTo(gx, gy);
        ctx.stroke();
        ctx.fillStyle = s % 2 === 0 ? 'rgba(253, 224, 71, 0.65)' : 'rgba(248, 113, 113, 0.6)';
        ctx.fillRect(Math.round(gx - 2), Math.round(gy - 1), 4, 3);
      }
      ctx.restore();
    }
  }

  // Soft warm midway ground strip behind the curb
  const midwayFloorH = 22;
  const midwayTop = Math.max(0, curbY - midwayFloorH);
  const floorGrad = ctx.createLinearGradient(0, midwayTop, 0, curbY);
  floorGrad.addColorStop(0, '#0f1324');
  floorGrad.addColorStop(1, '#1a141c');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, midwayTop, viewW, midwayFloorH);

  // 2) Distant Back-Midway Tent Row (0.42x parallax) with generous spacing between tall circus tents
  const backTents: Array<{
    worldX: number;
    sprite: HTMLCanvasElement | null;
    h: number;
  }> = [
    { worldX: 70, sprite: stage6MidwaySprites.blueGoldTent, h: 66 },
    { worldX: 245, sprite: stage6MidwaySprites.purpleTent, h: 58 },
    { worldX: 430, sprite: stage6MidwaySprites.redCreamTent, h: 68 },
    { worldX: 615, sprite: stage6MidwaySprites.curtainTent, h: 62 },
    { worldX: 790, sprite: stage6MidwaySprites.blueGoldTent, h: 66 },
  ];
  const backScroll = Math.floor(cameraX * 0.42);
  ctx.save();
  ctx.globalAlpha = 0.86;
  for (const t of backTents) {
    const sx = t.worldX - backScroll;
    if (sx < -120 || sx > viewW + 120) continue;
    drawCarnivalSpriteGrounded(ctx, t.sprite, sx, curbY - 12, t.h, 0.08);
  }
  ctx.restore();

  // Subtle dark picket/rope midway rail separating back tents from the front midway row
  ctx.fillStyle = '#09090b';
  ctx.fillRect(0, curbY - 13, viewW, 2);
  ctx.fillStyle = '#3b241c';
  ctx.fillRect(0, curbY - 12, viewW, 1);

  // 3) Main Spaced Carnival Midway Booths, Fast-Spinning Carousel & Card Thrower Acts (0.78x scroll)
  const carouselFrames = stage6MidwaySprites.carouselFrames.filter(
    (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
  );
  const midwayLineup: Array<{
    worldX: number;
    kind: 'sprite' | 'card_thrower' | 'carousel';
    sprite?: HTMLCanvasElement | null;
    h: number;
    phaseOffset?: number;
  }> = [
    { worldX: 46, kind: 'sprite', sprite: stage6MidwaySprites.woodTicketBooth, h: 54 },
    { worldX: 152, kind: 'sprite', sprite: stage6MidwaySprites.popcornPavilion, h: 74 },
    { worldX: 266, kind: 'carousel', h: 80, phaseOffset: 0 },
    { worldX: 378, kind: 'card_thrower', h: 66, phaseOffset: 0 },
    { worldX: 472, kind: 'sprite', sprite: stage6MidwaySprites.shootingGallery, h: 62 },
    { worldX: 556, kind: 'sprite', sprite: stage6MidwaySprites.snowConeCart, h: 50 },
    { worldX: 664, kind: 'carousel', h: 82, phaseOffset: 3 },
    { worldX: 780, kind: 'sprite', sprite: stage6MidwaySprites.purpleBalloonBooth, h: 62 },
    { worldX: 896, kind: 'card_thrower', h: 66, phaseOffset: 0.68 },
    { worldX: 1024, kind: 'sprite', sprite: stage6MidwaySprites.dartTeddyBooth, h: 64 },
    { worldX: 1126, kind: 'sprite', sprite: stage6MidwaySprites.foodWagonCart, h: 54 },
  ];

  const frontScroll = Math.floor(cameraX * 0.78);
  for (const item of midwayLineup) {
    const sx = item.worldX - frontScroll;
    if (sx < -130 || sx > viewW + 130) continue;
    if (item.kind === 'card_thrower') {
      drawCardThrowerAct(ctx, sx, curbY, time, item.phaseOffset ?? 0);
    } else if (item.kind === 'carousel') {
      if (carouselFrames.length > 0) {
        // Spin very fast (17.5 fps across all 8 carousel frames!)
        const frameIdx =
          (Math.floor(time * 17.5) + Math.round(item.phaseOffset ?? 0)) %
          carouselFrames.length;
        const cImg = carouselFrames[frameIdx];
        const drawW = Math.max(
          20,
          Math.round(item.h * (cImg.width / Math.max(1, cImg.height)))
        );
        const drawX = Math.round(sx - drawW * 0.5);
        const drawY = Math.round(curbY + 1 - item.h);
        ctx.save();
        // Warm golden carousel marquee glow on the midway floor
        ctx.fillStyle = 'rgba(251, 191, 36, 0.22)';
        ctx.beginPath();
        ctx.ellipse(
          Math.round(sx),
          Math.round(curbY),
          Math.round(drawW * 0.54),
          6,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.fillStyle = 'rgba(4, 6, 14, 0.56)';
        ctx.beginPath();
        ctx.ellipse(
          Math.round(sx),
          Math.round(curbY + 1),
          Math.round(drawW * 0.46),
          3.5,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(cImg, drawX, drawY, drawW, item.h);
        ctx.restore();
      }
    } else {
      drawCarnivalSpriteGrounded(ctx, item.sprite ?? null, sx, curbY + 1, item.h, 0.14);
    }
  }

  // Secondary accent booths spaced neatly in between far left & approach stretches
  const extraAccentLineup: Array<{
    worldX: number;
    sprite: HTMLCanvasElement | null;
    h: number;
  }> = [
    { worldX: -58, sprite: stage6MidwaySprites.cottonCandyStand, h: 60 },
    { worldX: 722, sprite: stage6MidwaySprites.bottleTossBooth, h: 52 },
    { worldX: 960, sprite: stage6MidwaySprites.bellTicketBooth, h: 50 },
  ];
  for (const acc of extraAccentLineup) {
    const sx = acc.worldX - frontScroll;
    if (sx < -100 || sx > viewW + 100) continue;
    drawCarnivalSpriteGrounded(ctx, acc.sprite, sx, curbY - 3, acc.h, 0.1);
  }

  // 4) Grand Red-and-Cream MIDWAY Big-Top Tent Entrance right outside in the carnival street (framed behind Clown Boxer!)
  const tentDoorCenterX =
    895 - Math.floor(cameraX * 0.86) + Math.round(viewW * 0.45);
  if (tentDoorCenterX > -240 && tentDoorCenterX < viewW + 240) {
    const tentH = Math.min(curbY + 2, 114);
    if (stage6MidwaySprites.bigTopEntrance) {
      drawCarnivalSpriteGrounded(
        ctx,
        stage6MidwaySprites.bigTopEntrance,
        tentDoorCenterX,
        curbY + 4,
        tentH,
        0.22,
        true
      );
    }
  }

  // 5) Overhead Glowing 8-Frame Carnival String Lights hanging along the top of the screen
  const lightFrames = stage6MidwaySprites.stringLights.filter(
    (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
  );
  const lightScroll = Math.floor(cameraX * 0.55);
  if (lightFrames.length > 0) {
    const spanW = 192;
    const spanH = 26;
    const startSpan = Math.floor(lightScroll / spanW) - 1;
    const endSpan = startSpan + Math.ceil(viewW / spanW) + 2;
    const baseFrame = Math.floor(time * 7.5);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    for (let s = startSpan; s <= endSpan; s++) {
      const drawX = s * spanW - lightScroll;
      const fIdx = (baseFrame + Math.abs(s * 2)) % lightFrames.length;
      ctx.drawImage(lightFrames[fIdx], drawX, 0, spanW + 1, spanH);
    }
    ctx.restore();
  } else {
    const bulbStep = 26;
    const startBulb = Math.floor(lightScroll / bulbStep) - 1;
    const endBulb = startBulb + Math.ceil(viewW / bulbStep) + 2;
    const bulbColors = ['#f59e0b', '#ef4444', '#fef08a', '#38bdf8'];
    ctx.strokeStyle = 'rgba(9, 9, 11, 0.85)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    for (let i = startBulb; i <= endBulb; i++) {
      const bx = i * bulbStep - lightScroll;
      const sag = Math.sin((i % 4) * (Math.PI / 3)) * 5;
      const by = 5 + Math.abs(sag);
      if (i === startBulb) ctx.moveTo(bx, by);
      else ctx.lineTo(bx, by);
    }
    ctx.stroke();
    for (let i = startBulb; i <= endBulb; i++) {
      const bx = i * bulbStep - lightScroll;
      const sag = Math.sin((i % 4) * (Math.PI / 3)) * 5;
      const by = 5 + Math.abs(sag);
      const twinkle = 0.45 + Math.sin(time * 4.2 + i * 1.5) * 0.4;
      const col = bulbColors[Math.abs(i) % bulbColors.length];
      ctx.globalAlpha = twinkle * 0.34;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(bx, by + 2, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.72 + twinkle * 0.28;
      ctx.fillRect(bx - 1, by + 1, 2, 2);
    }
    ctx.globalAlpha = 1;
  }

  ctx.restore();
}

function drawCarnivalTentInteriorBackdrop(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  const { viewW, laneTop } = metrics;
  const wallBottomY = laneTop;
  const groundScroll = Math.floor(cameraX);
  const ringCenterSX = STAGE6_RING_CENTER - groundScroll;

  ctx.save();

  // 1) Grand Striped Big-Top Circus Tent Interior Canopy converging toward the center peak
  const peakX = Math.max(viewW * 0.25, Math.min(viewW * 0.75, ringCenterSX));
  const peakY = -28;
  const stripeCount = 18;
  const fanSpan = viewW + 180;
  const fanLeft = -90;
  for (let i = 0; i < stripeCount; i++) {
    const x1 = fanLeft + (i * fanSpan) / stripeCount;
    const x2 = fanLeft + ((i + 1) * fanSpan) / stripeCount;
    ctx.fillStyle = i % 2 === 0 ? '#7c1317' : '#d6c39c';
    ctx.beginPath();
    ctx.moveTo(peakX, peakY);
    ctx.lineTo(x2, wallBottomY);
    ctx.lineTo(x1, wallBottomY);
    ctx.closePath();
    ctx.fill();

    // Subtle shadowed fold crease along each tent canvas seam
    ctx.strokeStyle = 'rgba(20, 6, 8, 0.38)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(peakX, peakY);
    ctx.lineTo(x1, wallBottomY);
    ctx.stroke();
  }

  // Atmospheric radial shading inside the big-top tent (warmer in center, deeper vignette near edges)
  const tentShade = ctx.createLinearGradient(0, 0, 0, wallBottomY);
  tentShade.addColorStop(0, 'rgba(18, 6, 8, 0.62)');
  tentShade.addColorStop(0.38, 'rgba(28, 10, 12, 0.26)');
  tentShade.addColorStop(1, 'rgba(15, 7, 9, 0.72)');
  ctx.fillStyle = tentShade;
  ctx.fillRect(0, 0, viewW, wallBottomY);

  // Heavy dark timber main circus poles supporting the big-top roof on left & right flanks
  const polePositions = [Math.round(viewW * 0.14), Math.round(viewW * 0.86)];
  for (const px of polePositions) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(px - 5, 0, 10, wallBottomY);
    ctx.fillStyle = '#5c3419';
    ctx.fillRect(px - 4, 0, 8, wallBottomY);
    ctx.fillStyle = '#854d27';
    ctx.fillRect(px - 3, 0, 2, wallBottomY);
    // Brass rigging bands around circus tent poles
    ctx.fillStyle = '#eab308';
    ctx.fillRect(px - 4, 16, 8, 3);
    ctx.fillRect(px - 4, 42, 8, 3);
  }

  // Draped festive carnival pennant bunting strings + twinkling warm light bulbs across the ceiling
  const pennantColors = ['#ef4444', '#facc15', '#2563eb', '#f8fafc', '#10b981'];
  const stringConfigs = [
    { x0: -10, y0: 8, x1: peakX, y1: 22, sag: 12 },
    { x0: peakX, y0: 22, x1: viewW + 10, y1: 8, sag: 12 },
    { x0: -10, y0: 24, x1: viewW + 10, y1: 24, sag: 16 },
  ];
  for (let sIdx = 0; sIdx < stringConfigs.length; sIdx++) {
    const sc = stringConfigs[sIdx];
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(sc.x0, sc.y0);
    ctx.quadraticCurveTo(
      (sc.x0 + sc.x1) * 0.5,
      (sc.y0 + sc.y1) * 0.5 + sc.sag,
      sc.x1,
      sc.y1
    );
    ctx.stroke();

    const steps = sIdx === 2 ? 18 : 11;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const omt = 1 - t;
      const bx = omt * omt * sc.x0 + 2 * omt * t * ((sc.x0 + sc.x1) * 0.5) + t * t * sc.x1;
      const by =
        omt * omt * sc.y0 +
        2 * omt * t * ((sc.y0 + sc.y1) * 0.5 + sc.sag) +
        t * t * sc.y1;

      if (sIdx < 2) {
        // Triangular circus pennant flag gently fluttering
        const flutter = Math.sin(time * 3.2 + i * 0.9 + sIdx) * 1.2;
        ctx.fillStyle = pennantColors[(i + sIdx * 2) % pennantColors.length];
        ctx.beginPath();
        ctx.moveTo(bx - 3.5, by);
        ctx.lineTo(bx + 3.5, by);
        ctx.lineTo(bx + flutter, by + 7);
        ctx.closePath();
        ctx.fill();
      } else {
        // Glowing warm carnival light bulbs
        const twinkle = 0.72 + Math.sin(time * 4.5 + i * 1.1) * 0.28;
        ctx.fillStyle = `rgba(253, 224, 71, ${(twinkle * 0.35).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(bx, by + 1, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = i % 3 === 0 ? '#fef08a' : '#fffbeb';
        ctx.beginPath();
        ctx.arc(bx, by + 1, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // 2) Dramatic Overhead Circus Spotlight Beams shining down onto the boxing ring
  const spotSources = [
    { x: peakX - 58, targetX: ringCenterSX - 44, sway: Math.sin(time * 1.3) * 14 },
    { x: peakX, targetX: ringCenterSX, sway: Math.sin(time * 0.9 + 1.2) * 8 },
    { x: peakX + 58, targetX: ringCenterSX + 44, sway: Math.cos(time * 1.4) * 14 },
  ];
  for (let i = 0; i < spotSources.length; i++) {
    const sp = spotSources[i];
    const beamGrad = ctx.createLinearGradient(sp.x, 12, sp.targetX + sp.sway, wallBottomY + 12);
    beamGrad.addColorStop(0, i === 1 ? 'rgba(254, 249, 195, 0.24)' : 'rgba(253, 224, 71, 0.16)');
    beamGrad.addColorStop(1, 'rgba(254, 240, 138, 0.02)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(sp.x - 5, 10);
    ctx.lineTo(sp.x + 5, 10);
    ctx.lineTo(sp.targetX + sp.sway + 42, wallBottomY + 6);
    ctx.lineTo(sp.targetX + sp.sway - 42, wallBottomY + 6);
    ctx.closePath();
    ctx.fill();

    // Hanging overhead spotlight housing
    ctx.fillStyle = '#09090b';
    ctx.fillRect(sp.x - 5, 7, 10, 6);
    ctx.fillStyle = '#fef9c3';
    ctx.fillRect(sp.x - 3, 11, 6, 2);
  }

  // 3) HUGE Multi-Tiered Cheering Carnival Crowd packed shoulder-to-shoulder in bleachers!
  ensureCarnivalBleacherSpritesLoaded();
  const bleacherTop = Math.max(30, wallBottomY - 76);
  // Dark timber bleacher grandstand backing
  const standGrad = ctx.createLinearGradient(0, bleacherTop, 0, wallBottomY);
  standGrad.addColorStop(0, '#160b0d');
  standGrad.addColorStop(0.5, '#241215');
  standGrad.addColorStop(1, '#1a0e0c');
  ctx.fillStyle = standGrad;
  ctx.fillRect(0, bleacherTop, viewW, wallBottomY - bleacherTop);

  const validBleacherFrames = carnivalBleacherSprites.filter(
    (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
  );
  if (validBleacherFrames.length > 0) {
    // Render the 3-frame cheering bleacher crowd sprites side-by-side across the big-top tent stands!
    const targetH = Math.max(58, Math.min(82, wallBottomY - 22));
    const sampleFrame = validBleacherFrames[0];
    const targetW = Math.max(48, Math.round(targetH * (sampleFrame.width / Math.max(1, sampleFrame.height))));
    const tileStep = Math.max(44, targetW - 3);
    const scrollPx = Math.floor(groundScroll * 0.25);
    const startTile = Math.floor(scrollPx / tileStep) - 1;
    const tileCount = Math.ceil(viewW / tileStep) + 3;
    const bleacherBaseY = wallBottomY - 5;

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    for (let i = 0; i < tileCount; i++) {
      const tileIdx = startTile + i;
      const sx = tileIdx * tileStep - scrollPx;
      if (sx + targetW < -4 || sx > viewW + 4) continue;
      // Stagger each bleacher section's cheering phase so a lively stadium wave ripples across the crowd
      const frameIdx =
        Math.floor(time * 4.4 + Math.abs(tileIdx) * 0.85) % validBleacherFrames.length;
      const frame = validBleacherFrames[frameIdx];
      const drawW = Math.round(targetH * (frame.width / Math.max(1, frame.height)));
      const drawY = Math.round(bleacherBaseY - targetH);
      const flip = Math.abs(tileIdx) % 2 === 1;
      if (flip) {
        ctx.save();
        ctx.translate(sx + drawW, drawY);
        ctx.scale(-1, 1);
        ctx.drawImage(frame, 0, 0, drawW, targetH);
        ctx.restore();
      } else {
        ctx.drawImage(frame, sx, drawY, drawW, targetH);
      }
    }
    // Subtle warm big-top arena shading over the bleachers so they integrate naturally under the spotlights
    const crowdShade = ctx.createLinearGradient(0, bleacherBaseY - targetH, 0, bleacherBaseY);
    crowdShade.addColorStop(0, 'rgba(18, 8, 12, 0.26)');
    crowdShade.addColorStop(0.55, 'rgba(24, 10, 14, 0.08)');
    crowdShade.addColorStop(1, 'rgba(12, 6, 8, 0.22)');
    ctx.fillStyle = crowdShade;
    ctx.fillRect(0, bleacherBaseY - targetH, viewW, targetH);
    ctx.restore();
  }

  // Occasional bright camera flash sparkles popping inside the cheering carnival stands!
  for (let f = 0; f < 4; f++) {
    const flashCycle = (time * 1.7 + f * 1.91) % 3.2;
    if (flashCycle < 0.14) {
      const fx = ((f * 97 + Math.floor(time * 0.6) * 53) % Math.max(40, viewW - 32)) + 16;
      const fy = bleacherTop + 10 + ((f * 19) % Math.max(14, wallBottomY - bleacherTop - 22));
      const flashAlpha = 1 - flashCycle / 0.14;
      ctx.fillStyle = `rgba(255, 255, 255, ${(flashAlpha * 0.85).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(fx, fy, 4 * flashAlpha + 1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 4) Crimson & Gold Carnival Arena Guardrail Banner separating the stands from the ringside floor
  const railY = wallBottomY - 8;
  ctx.fillStyle = '#09090b';
  ctx.fillRect(0, railY - 1, viewW, 9);
  ctx.fillStyle = '#7f1d1d';
  ctx.fillRect(0, railY, viewW, 7);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(0, railY, viewW, 1.5);
  ctx.fillRect(0, railY + 6, viewW, 1);

  // Scalloped red/cream decorative banner blocks along the guardrail
  for (let bx = -(groundScroll % 28); bx < viewW; bx += 28) {
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(bx + 2, railY + 2, 10, 3);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(bx + 14, railY + 2, 12, 3);
  }

  // Center marquee plaque mounted on the guardrail behind the ring
  const plaqueW = 148;
  const plaqueX = Math.round(ringCenterSX - plaqueW / 2);
  ctx.fillStyle = '#09090b';
  ctx.fillRect(plaqueX - 1, railY - 3, plaqueW + 2, 11);
  ctx.fillStyle = '#450a0a';
  ctx.fillRect(plaqueX, railY - 2, plaqueW, 9);
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 1;
  ctx.strokeRect(plaqueX + 0.5, railY - 1.5, plaqueW - 1, 8);
  ctx.font = 'bold 5px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fef08a';
  ctx.fillText('BIG-TOP BOXING ARENA', ringCenterSX, railY + 5);

  ctx.restore();
}

export function renderStage6CarnivalForeground(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  const { viewW, viewH, laneTop, laneHeight } = metrics;
  const insideTent = cameraX >= STAGE6_TENT_CAMERA_THRESHOLD;
  if (!insideTent) return;

  const ringLeftSX = STAGE6_RING_LEFT - Math.floor(cameraX);
  const ringRightSX = STAGE6_RING_RIGHT - Math.floor(cameraX);
  const frontLeft = ringLeftSX - 3;
  const frontRight = ringRightSX + 3;
  const frontY = laneTop + laneHeight - 10;
  const ropeOffsets = [29, 19, 9];
  const ropeColors = ['#dc2626', '#fef3c7', '#dc2626'];

  ensureStage6GypsyRingSpritesLoaded();

  ctx.save();

  if (frontRight > -24 && frontLeft < viewW + 24) {
    if (stage6GypsyRingFrontSprite) {
      // Draw Gypsy King's illustrated front 3 ropes, red/blue front corner posts, and black skirt over fighters
      const rect = getStage6GypsyRingRect(ringLeftSX, ringRightSX, metrics);
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(
        stage6GypsyRingFrontSprite,
        2,
        2,
        stage6GypsyRingFrontSprite.width - 4,
        stage6GypsyRingFrontSprite.height - 4,
        rect.x,
        rect.y,
        rect.w,
        rect.h
      );
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    } else {
      // Fallback procedural front ropes & posts while sprite decodes
      for (let i = 0; i < ropeOffsets.length; i++) {
        const ry = frontY - ropeOffsets[i];
        ctx.globalAlpha = 0.94;
        ctx.fillStyle = '#09090b';
        ctx.fillRect(frontLeft + 2, ry - 1, frontRight - frontLeft - 4, 3.2);
        ctx.fillStyle = ropeColors[i];
        ctx.fillRect(frontLeft + 2, ry, frontRight - frontLeft - 4, 1.7);
      }
      ctx.globalAlpha = 1;

      const corners = [
        { x: frontLeft - 2, pad: '#b91c1c', hi: '#f87171', dark: '#7f1d1d', side: 1 },
        { x: frontRight - 8, pad: '#1d4ed8', hi: '#60a5fa', dark: '#1e3a8a', side: -1 },
      ];
      for (const c of corners) {
        ctx.fillStyle = '#09090b';
        ctx.fillRect(c.x - 1, frontY - 36, 12, 44);
        ctx.fillStyle = c.pad;
        ctx.fillRect(c.x, frontY - 35, 10, 42);
        ctx.fillStyle = c.hi;
        ctx.fillRect(c.x + 1, frontY - 34, 2, 40);
        ctx.fillStyle = c.dark;
        ctx.fillRect(c.x + 8, frontY - 34, 2, 40);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(c.x, frontY - 24, 10, 2);
        ctx.fillRect(c.x, frontY - 12, 10, 2);
        ctx.fillStyle = '#09090b';
        ctx.fillRect(c.x, frontY - 37, 10, 2);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(c.x + 1, frontY - 36, 8, 1.5);
        const innerPadX = c.side > 0 ? c.x + 11 : c.x - 8;
        ctx.fillStyle = '#09090b';
        ctx.fillRect(innerPadX - 1, frontY - 32, 8, 25);
        ctx.fillStyle = c.side > 0 ? '#dc2626' : '#2563eb';
        ctx.fillRect(innerPadX, frontY - 31, 6, 23);
        ctx.fillStyle = '#e2e8f0';
        for (const ro of ropeOffsets) {
          ctx.fillRect(c.side > 0 ? c.x + 10 : c.x - 3, frontY - ro, 3, 2);
        }
      }
    }
  }

  ensureCarnivalFrontRowSpritesLoaded();
  const validFrontRowFrames = carnivalFrontRowSprites.filter(
    (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
  );
  if (validFrontRowFrames.length > 0) {
    // 4-frame animated cheering ringside table row stretching across the entire bottom of the ring & screen
    const rowH = Math.max(36, Math.min(54, Math.round(viewH * 0.175)));
    const sampleFrame = validFrontRowFrames[0];
    const rowW = Math.max(
      180,
      Math.round(rowH * (sampleFrame.width / Math.max(1, sampleFrame.height)))
    );
    const tileStep = Math.max(160, rowW - 2);
    const scrollPx = Math.floor(cameraX * 0.5);
    const startTile = Math.floor(scrollPx / tileStep) - 1;
    const tileCount = Math.ceil(viewW / tileStep) + 3;
    const drawY = Math.round(viewH - rowH + 4);
    // Smooth cheering cadence: Frame 1 -> Frame 2 -> Frame 3 -> Frame 4 -> Frame 3 -> Frame 2
    const cheerSeq = [0, 1, 2, 3, 2, 1];

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    for (let i = 0; i < tileCount; i++) {
      const tileIdx = startTile + i;
      const sx = tileIdx * tileStep - scrollPx;
      if (sx + rowW < -4 || sx > viewW + 4) continue;
      const seqPos =
        Math.floor(time * 5.2 + Math.abs(tileIdx) * 1.3) % cheerSeq.length;
      const frame =
        validFrontRowFrames[cheerSeq[seqPos] % validFrontRowFrames.length];
      const drawW = Math.round(rowH * (frame.width / Math.max(1, frame.height)));
      ctx.drawImage(frame, sx, drawY, drawW, rowH);
    }
    ctx.restore();
  }

  ctx.restore();
}

interface BackyardGuestSpec {
  skin: string;
  shirt: string;
  pants: string;
  hair: string;
  hatColor: string | null;
  prop: 'plate' | 'cup' | 'both' | 'bottle';
  phase: number;
  spriteIdx: number;
}

const BACKYARD_COOKOUT_CROWD: BackyardGuestSpec[] = [
  // Back row behind the ropes (5 distinct backyard guests)
  { skin: '#8d5524', shirt: '#16a34a', pants: '#1e3a8a', hair: '#111827', hatColor: null, prop: 'both', phase: 0.2, spriteIdx: 0 },
  { skin: '#e0ac69', shirt: '#ec4899', pants: '#334155', hair: '#78350f', hatColor: null, prop: 'both', phase: 1.1, spriteIdx: 1 },
  { skin: '#f1c27d', shirt: '#dc2626', pants: '#1f2937', hair: '#92400e', hatColor: null, prop: 'cup', phase: 2.0, spriteIdx: 2 },
  { skin: '#8d5524', shirt: '#eab308', pants: '#1e293b', hair: '#111827', hatColor: null, prop: 'cup', phase: 2.9, spriteIdx: 3 },
  { skin: '#7c4527', shirt: '#9333ea', pants: '#0f172a', hair: '#09090b', hatColor: null, prop: 'cup', phase: 3.7, spriteIdx: 4 },
  // Left & right grass beside ring aprons (2 more distinct guests)
  { skin: '#6b3e26', shirt: '#ea580c', pants: '#1e293b', hair: '#09090b', hatColor: '#2563eb', prop: 'cup', phase: 4.5, spriteIdx: 5 },
  { skin: '#f1c27d', shirt: '#f8fafc', pants: '#1e3a5f', hair: '#92400e', hatColor: null, prop: 'cup', phase: 5.2, spriteIdx: 6 },
  // Foreground bottom grass corners (staggered celebratory wave)
  { skin: '#7c4527', shirt: '#9333ea', pants: '#334155', hair: '#09090b', hatColor: null, prop: 'cup', phase: 0.8, spriteIdx: 4 },
  { skin: '#e0ac69', shirt: '#ec4899', pants: '#1e293b', hair: '#78350f', hatColor: null, prop: 'both', phase: 1.9, spriteIdx: 1 },
];

function drawBackyardSpectator(
  ctx: CanvasRenderingContext2D,
  x: number,
  footY: number,
  facing: 1 | -1,
  time: number,
  spec: BackyardGuestSpec,
  scale = 1
): void {
  ensureBackyardCrowdSpritesLoaded();
  const bx = Math.round(x);
  const by = Math.round(footY);

  const sheetFrames = backyardCrowdSprites[spec.spriteIdx % backyardCrowdSprites.length];
  const loadedFrames = sheetFrames
    ? sheetFrames.filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      )
    : [];

  if (loadedFrames.length > 0) {
    const fps = 5.0 + (spec.spriteIdx % 3) * 0.55;
    const frameIdx = Math.floor(time * fps + spec.phase * 1.9) % loadedFrames.length;
    const frame = loadedFrames[frameIdx];
    const drawH = Math.round(44 * scale);
    const drawW = Math.max(12, Math.round(drawH * (frame.width / Math.max(1, frame.height))));
    const shadowW = frameIdx === 2 ? Math.round(drawW * 0.42) : Math.round(drawW * 0.56);

    ctx.save();
    ctx.translate(bx, by);
    // Subtle ground shadow beneath jumping/cheering guest
    ctx.fillStyle = frameIdx === 2 ? 'rgba(0,0,0,0.22)' : 'rgba(0,0,0,0.34)';
    ctx.fillRect(-Math.round(shadowW / 2), -2, shadowW, 3);
    ctx.scale(facing, 1);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(frame, -Math.round(drawW / 2), -drawH, drawW, drawH);
    ctx.restore();
    return;
  }

  const cheer = Math.sin(time * 5.2 + spec.phase) > 0.32 ? 1 : 0;
  const bob = Math.round(Math.sin(time * 3.8 + spec.phase) * 0.9);

  ctx.save();
  ctx.translate(bx, by);
  ctx.scale(facing * scale, scale);

  // Ground shadow
  ctx.fillStyle = 'rgba(0,0,0,0.34)';
  ctx.fillRect(-6, -1, 12, 3);

  // Legs / shorts & sneakers
  ctx.fillStyle = '#09090b';
  ctx.fillRect(-5, -11, 10, 11);
  ctx.fillStyle = spec.pants;
  ctx.fillRect(-4, -10, 3, 7);
  ctx.fillRect(1, -10, 3, 7);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(-5, -3, 4, 2);
  ctx.fillRect(1, -3, 4, 2);

  // Torso (cookout shirt / tee)
  ctx.fillStyle = '#09090b';
  ctx.fillRect(-6, -22 + bob, 12, 12);
  ctx.fillStyle = spec.shirt;
  ctx.fillRect(-5, -21 + bob, 10, 10);
  // Subtle collar / shirt highlight
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(-3, -20 + bob, 4, 2);

  // Head
  ctx.fillStyle = '#09090b';
  ctx.fillRect(-4, -30 + bob, 8, 8);
  ctx.fillStyle = spec.skin;
  ctx.fillRect(-3, -29 + bob, 6, 6);
  // Eyes / smile looking toward ring
  ctx.fillStyle = '#09090b';
  ctx.fillRect(0, -27 + bob, 1, 1);
  ctx.fillRect(2, -27 + bob, 1, 1);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, -25 + bob, 2, 1);

  // Hair or baseball cap
  if (spec.hatColor) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(-5, -32 + bob, 10, 4);
    ctx.fillStyle = spec.hatColor;
    ctx.fillRect(-4, -31 + bob, 7, 3);
    ctx.fillRect(2, -29 + bob, 4, 1);
  } else {
    ctx.fillStyle = spec.hair;
    ctx.fillRect(-4, -31 + bob, 8, 3);
  }

  // Left arm holding BBQ paper food plate (burgers / hot dog / ribs)
  if (spec.prop === 'plate' || spec.prop === 'both') {
    const py = -16 + bob;
    // Arm
    ctx.fillStyle = '#09090b';
    ctx.fillRect(-9, py - 1, 5, 4);
    ctx.fillStyle = spec.skin;
    ctx.fillRect(-8, py, 3, 2);
    // White paper plate piled with BBQ food
    ctx.fillStyle = '#09090b';
    ctx.fillRect(-13, py - 1, 10, 4);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-12, py, 8, 2);
    // Burger / BBQ rib & corn on the plate
    ctx.fillStyle = '#92400e';
    ctx.fillRect(-11, py - 3, 4, 3);
    ctx.fillStyle = '#d97706';
    ctx.fillRect(-11, py - 4, 4, 1);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-7, py - 2, 2, 2);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(-9, py - 2, 2, 1);
  } else {
    // Relaxed left arm
    ctx.fillStyle = '#09090b';
    ctx.fillRect(-8, -19 + bob, 3, 7);
    ctx.fillStyle = spec.skin;
    ctx.fillRect(-7, -18 + bob, 2, 5);
  }

  // Right arm raising Red Solo Cup or cold bottle drink!
  const armLift = cheer ? -6 : -1;
  const dy = -19 + bob + armLift;
  ctx.fillStyle = '#09090b';
  ctx.fillRect(5, dy, 4, 7);
  ctx.fillStyle = spec.skin;
  ctx.fillRect(6, dy + 1, 2, 5);

  if (spec.prop === 'cup' || spec.prop === 'both') {
    // Iconic red party cup with white rim
    ctx.fillStyle = '#09090b';
    ctx.fillRect(5, dy - 5, 6, 7);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(6, dy - 3, 4, 4);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(6, dy - 4, 4, 1);
  } else if (spec.prop === 'bottle') {
    // Cold amber/green glass beverage bottle
    ctx.fillStyle = '#09090b';
    ctx.fillRect(6, dy - 6, 4, 8);
    ctx.fillStyle = '#15803d';
    ctx.fillRect(7, dy - 3, 2, 4);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(7, dy - 5, 2, 2);
  } else {
    // Cheering fist when holding plate only
    ctx.fillStyle = '#09090b';
    ctx.fillRect(5, dy - 3, 4, 4);
    ctx.fillStyle = spec.skin;
    ctx.fillRect(6, dy - 2, 2, 2);
  }

  ctx.restore();
}

function drawAsianMarketTownOverlay(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  const { viewW, laneTop } = metrics;
  const curbY = laneTop;

  ctx.save();
  // Warm twilight crimson/amber market atmosphere
  ctx.fillStyle = 'rgba(24, 10, 18, 0.14)';
  ctx.fillRect(0, 0, viewW, curbY);

  // 1) Overhead hanging Asian Market glowing red & gold lantern garlands (8-frame animated sprite sheet)
  ensureStage4LanternGarlandSpritesLoaded();
  const lanternScroll = Math.floor(cameraX * 0.62);
  const hasGarlandSprites = Boolean(stage4LanternGarlandFrames[0]);

  if (hasGarlandSprites) {
    const spanW = 148;
    const spanH = Math.round(spanW * (52 / 240));
    const startSpan = Math.floor(lanternScroll / spanW) - 1;
    const endSpan = startSpan + Math.ceil(viewW / spanW) + 2;
    const baseFrame = Math.floor(time * 5.8);

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    for (let i = startSpan; i <= endSpan; i++) {
      const gx = i * spanW - lanternScroll;
      const frameIdx =
        (((baseFrame + Math.abs(i) * 2) % 8) + 8) %
        stage4LanternGarlandFrames.length;
      const frame =
        stage4LanternGarlandFrames[frameIdx] ?? stage4LanternGarlandFrames[0];
      if (!frame) continue;

      // Soft warm lantern twilight glow along the upper street eaves behind the garland
      const glow = ctx.createLinearGradient(0, 0, 0, spanH + 8);
      glow.addColorStop(0, 'rgba(239, 68, 68, 0.14)');
      glow.addColorStop(0.55, 'rgba(251, 146, 60, 0.12)');
      glow.addColorStop(1, 'rgba(251, 146, 60, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(gx, 0, spanW + 1, spanH + 8);

      const gentleSwayY = Math.sin(time * 2.0 + i * 1.3) * 0.8;
      ctx.drawImage(frame, Math.round(gx), Math.round(1 + gentleSwayY), spanW + 1, spanH);
    }
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
  } else {
    // Procedural fallback lanterns while the 8-frame garland decodes
    const lanternStep = 34;
    const startL = Math.floor(lanternScroll / lanternStep) - 1;
    const endL = startL + Math.ceil(viewW / lanternStep) + 2;

    ctx.strokeStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let i = startL; i <= endL; i++) {
      const lx = i * lanternStep - lanternScroll;
      const sag = Math.abs(Math.sin((i % 4) * (Math.PI / 3))) * 7;
      const ly = 7 + sag;
      if (i === startL) ctx.moveTo(lx, ly);
      else ctx.lineTo(lx, ly);
    }
    ctx.stroke();

    for (let i = startL; i <= endL; i++) {
      const lx = i * lanternStep - lanternScroll;
      const sag = Math.abs(Math.sin((i % 4) * (Math.PI / 3))) * 7;
      const ly = 7 + sag;
      const sway = Math.round(Math.sin(time * 2.2 + i * 1.1) * 1.5);
      const isGold = Math.abs(i) % 3 === 1;
      const pulse = 0.72 + Math.sin(time * 3.4 + i * 1.7) * 0.18;

      ctx.globalAlpha = pulse * 0.28;
      ctx.fillStyle = isGold ? '#facc15' : '#ef4444';
      ctx.beginPath();
      ctx.arc(lx + sway, ly + 8, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.fillStyle = '#09090b';
      ctx.fillRect(lx, ly, 1, 3);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(lx - 2 + sway, ly + 3, 5, 2);

      ctx.fillStyle = '#09090b';
      ctx.fillRect(lx - 4 + sway, ly + 4, 9, 8);
      ctx.fillStyle = isGold ? '#f59e0b' : '#dc2626';
      ctx.fillRect(lx - 3 + sway, ly + 5, 7, 6);
      ctx.fillStyle = isGold ? '#fef08a' : '#fb7185';
      ctx.fillRect(lx - 1 + sway, ly + 6, 3, 4);

      ctx.fillStyle = '#facc15';
      ctx.fillRect(lx - 2 + sway, ly + 11, 5, 1);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(lx + sway, ly + 12, 1, 3);
    }
  }

  // 2) Single 8-step illustrated Asian Market food vendor in the center of Stage 4
  // walking back and forth on the sidewalk hawking his steaming plate of street food
  ensureStage4MarketStallSpritesLoaded();
  const vendorBaseX = 485 - Math.floor(cameraX * 0.84);
  const vendorFrames = stage4MarketStallFrames.filter(
    (f): f is HTMLCanvasElement => Boolean(f)
  );
  if (vendorFrames.length > 0 && vendorBaseX > -110 && vendorBaseX < viewW + 110) {
    // Smooth 8-step pacing cycle walking back and forth along the center market sidewalk
    const paceAngle = time * 0.85;
    const paceOffset = Math.sin(paceAngle) * 26;
    const facingDir = Math.cos(paceAngle) >= 0 ? 1 : -1;
    const frameIdx =
      Math.floor(
        ((time * 5.6) % vendorFrames.length + vendorFrames.length) %
          vendorFrames.length
      );
    const frameCanvas = vendorFrames[frameIdx] ?? vendorFrames[0];

    const vendorH = Math.min(curbY - 10, 66);
    const vendorW = Math.round(
      vendorH * (frameCanvas.width / Math.max(1, frameCanvas.height))
    );
    const vx = Math.round(vendorBaseX + paceOffset);
    const footY = curbY + 2;
    const topY = footY - vendorH;

    // Grounded sidewalk shadow beneath the walking vendor's shoes
    ctx.fillStyle = 'rgba(2, 6, 23, 0.45)';
    ctx.beginPath();
    ctx.ellipse(
      vx + Math.round(vendorW * 0.5),
      footY,
      Math.round(vendorW * 0.42),
      3.5,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    if (facingDir < 0) {
      ctx.translate(vx + vendorW, topY);
      ctx.scale(-1, 1);
      ctx.drawImage(frameCanvas, 0, 0, vendorW, vendorH);
    } else {
      ctx.drawImage(frameCanvas, vx, topY, vendorW, vendorH);
    }
    ctx.restore();
    ctx.imageSmoothingEnabled = false;

    // Subtle rising steam wisps drifting up from his hot food plate
    for (let w = 0; w < 2; w++) {
      const prog = (time * 0.6 + w * 0.48) % 1;
      const wx =
        vx +
        Math.round(vendorW * (facingDir > 0 ? 0.54 : 0.46)) +
        Math.round(Math.sin(prog * 5 + w) * 2);
      const wy = topY + Math.round(vendorH * 0.36) - Math.round(prog * 11);
      ctx.fillStyle = `rgba(248, 250, 252, ${(Math.sin(prog * Math.PI) * 0.38).toFixed(2)})`;
      ctx.fillRect(wx, wy, 2, 2);
    }
  }

  // 3) Standout "POP-MAN GYM" Boxing Gym Storefront at the end of the Asian Market street
  // Framed right behind the Dragon showdown before Under Dog enters Pop-Man Gym
  ensureStage4PopManStorefrontLoaded();
  const gymWorldX = 1015;
  const gymSX = gymWorldX - Math.floor(cameraX * 0.92);
  if (gymSX > -200 && gymSX < viewW + 180) {
    if (stage4PopManStorefrontSprite) {
      const gh = Math.min(curbY - 2, 118);
      const gw = Math.round(
        gh *
          (stage4PopManStorefrontSprite.width /
            stage4PopManStorefrontSprite.height)
      );
      const gx = gymSX;
      const gy = curbY - gh + 2;

      // Grounded dark building shadow along the sidewalk base
      ctx.fillStyle = 'rgba(2, 6, 23, 0.5)';
      ctx.fillRect(gx + 6, curbY - 1, gw - 12, 4);

      // Warm ambient marquee & doorway spill glowing behind the storefront
      const glowPulse = 0.14 + Math.sin(time * 3.4) * 0.04;
      const marqueeGlow = ctx.createRadialGradient(
        gx + Math.round(gw * 0.5),
        gy + Math.round(gh * 0.48),
        8,
        gx + Math.round(gw * 0.5),
        gy + Math.round(gh * 0.52),
        Math.round(gw * 0.62)
      );
      marqueeGlow.addColorStop(0, `rgba(250, 204, 21, ${glowPulse.toFixed(3)})`);
      marqueeGlow.addColorStop(0.6, `rgba(59, 130, 246, ${(glowPulse * 0.45).toFixed(3)})`);
      marqueeGlow.addColorStop(1, 'rgba(59, 130, 246, 0)');
      ctx.fillStyle = marqueeGlow;
      ctx.fillRect(gx - 20, gy - 10, gw + 40, gh + 16);

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(stage4PopManStorefrontSprite, gx, gy, gw, gh);
      ctx.restore();
      ctx.imageSmoothingEnabled = false;

      // Subtle warm golden light pooling softly in front of the double gym doors
      const doorPool = ctx.createLinearGradient(0, curbY - 10, 0, curbY + 4);
      doorPool.addColorStop(0, `rgba(254, 240, 138, ${(0.16 + Math.sin(time * 3.8) * 0.04).toFixed(3)})`);
      doorPool.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = doorPool;
      ctx.fillRect(gx + Math.round(gw * 0.34), curbY - 8, Math.round(gw * 0.32), 12);
    } else {
    const gw = 132;
    const gh = Math.min(curbY - 6, 102);
    const gx = gymSX;
    const gy = curbY - gh;

    // Building brick/plaster body
    ctx.fillStyle = '#09090b';
    ctx.fillRect(gx - 2, gy - 4, gw + 4, gh + 5);
    ctx.fillStyle = '#5c2620';
    ctx.fillRect(gx, gy, gw, gh);

    // Subtle horizontal brick courses
    ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
    for (let by = gy + 6; by < curbY; by += 6) {
      ctx.fillRect(gx, by, gw, 1);
    }

    // Curved Asian-market tiled eaves roof trim
    ctx.fillStyle = '#09090b';
    ctx.fillRect(gx - 7, gy - 7, gw + 14, 9);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(gx - 5, gy - 5, gw + 10, 6);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(gx - 5, gy - 1, gw + 10, 2);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(gx - 5, gy - 6, 4, 2);
    ctx.fillRect(gx + gw + 1, gy - 6, 4, 2);

    // Upstairs warm-lit boxing gym windows with silhouette punching bags inside
    const winY = gy + 7;
    const winH = 22;
    for (const wx of [gx + 10, gx + 48, gx + 86]) {
      ctx.fillStyle = '#09090b';
      ctx.fillRect(wx - 1, winY - 1, 34, winH + 2);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(wx, winY, 32, winH);
      ctx.fillStyle = 'rgba(245, 158, 11, 0.42)';
      ctx.fillRect(wx, winY, 32, winH);
      // Heavy bag silhouette swaying inside window
      const bagSway = Math.round(Math.sin(time * 2.4 + wx) * 1);
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(wx + 14 + bagSway, winY + 3, 5, 12);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(wx + 16 + bagSway, winY, 1, 3);
      // Window muntin crossbars
      ctx.fillStyle = '#09090b';
      ctx.fillRect(wx + 15, winY, 2, winH);
      ctx.fillRect(wx, winY + 11, 32, 2);
    }

    // Bold Illuminated Marquee Sign: "POP-MAN GYM"
    const signY = gy + 34;
    ctx.fillStyle = '#09090b';
    ctx.fillRect(gx + 4, signY - 1, gw - 8, 22);
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(gx + 6, signY + 1, gw - 12, 18);
    // Crimson/gold arcade marquee border
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(gx + 6.5, signY + 1.5, gw - 13, 17);

    // Blinking marquee bulbs around the sign border
    for (let bx = gx + 9; bx < gx + gw - 9; bx += 10) {
      const lit = (Math.floor(time * 5 + bx) % 2) === 0;
      ctx.fillStyle = lit ? '#fef08a' : '#f59e0b';
      ctx.fillRect(bx, signY + 2, 2, 2);
      ctx.fillRect(bx, signY + 16, 2, 2);
    }

    // Little red boxing gloves flanking sign
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(gx + 10, signY + 7, 6, 6);
    ctx.fillRect(gx + gw - 16, signY + 7, 6, 6);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(gx + 10, signY + 12, 6, 2);
    ctx.fillRect(gx + gw - 16, signY + 12, 6, 2);

    ctx.fillStyle = '#09090b';
    ctx.font = 'bold 7px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('POP-MAN GYM', gx + Math.round(gw * 0.5) + 1, signY + 14);
    ctx.fillStyle = '#fef08a';
    ctx.fillText('POP-MAN GYM', gx + Math.round(gw * 0.5), signY + 13);

    // Wide Open Double Gym Doors bathed in warm golden interior light
    const doorW = 46;
    const doorH = Math.max(26, curbY - (signY + 24));
    const doorX = gx + Math.round((gw - doorW) * 0.5);
    const doorY = curbY - doorH;
    ctx.fillStyle = '#09090b';
    ctx.fillRect(doorX - 2, doorY - 2, doorW + 4, doorH + 3);
    ctx.fillStyle = '#1e1b2e';
    ctx.fillRect(doorX, doorY, doorW, doorH);

    // Warm ring spotlight glow spilling out the open gym doors
    const glowAlpha = 0.42 + Math.sin(time * 3.8) * 0.08;
    const doorGrad = ctx.createLinearGradient(0, doorY, 0, curbY);
    doorGrad.addColorStop(0, `rgba(254, 240, 138, ${(glowAlpha + 0.18).toFixed(2)})`);
    doorGrad.addColorStop(1, `rgba(245, 158, 11, ${glowAlpha.toFixed(2)})`);
    ctx.fillStyle = doorGrad;
    ctx.fillRect(doorX + 4, doorY + 2, doorW - 8, doorH - 2);

    // Visible mini silhouette of ropes inside the open doorway
    ctx.fillStyle = 'rgba(220, 38, 38, 0.55)';
    ctx.fillRect(doorX + 6, doorY + Math.round(doorH * 0.55), doorW - 12, 1);
    ctx.fillStyle = 'rgba(248, 250, 252, 0.65)';
    ctx.fillRect(doorX + 6, doorY + Math.round(doorH * 0.68), doorW - 12, 1);

    // Red lanterns hanging on either side of the Pop-Man Gym entrance
    for (const lx of [doorX - 11, doorX + doorW + 10]) {
      ctx.fillStyle = 'rgba(239, 68, 68, 0.32)';
      ctx.beginPath();
      ctx.arc(lx, doorY + 9, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#09090b';
      ctx.fillRect(lx - 4, doorY + 4, 8, 10);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(lx - 3, doorY + 5, 6, 8);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(lx - 2, doorY + 4, 4, 2);
      ctx.fillRect(lx - 2, doorY + 12, 4, 1);
    }

    // Side fight poster plaques flanking the gym entrance
    for (const pxPos of [gx + 10, gx + gw - 28]) {
      ctx.fillStyle = '#09090b';
      ctx.fillRect(pxPos - 1, doorY + 4, 20, 24);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(pxPos, doorY + 5, 18, 22);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(pxPos + 2, doorY + 7, 14, 4);
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(pxPos + 3, doorY + 13, 12, 9);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(pxPos + 5, doorY + 15, 8, 5);
    }
    }
  }

  ctx.restore();
}

function drawDojoCalligraphyScroll(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
): void {
  // Hanging string & pin
  ctx.fillStyle = '#1f1712';
  ctx.fillRect(x + Math.floor(w / 2), y - 4, 1, 2);
  ctx.strokeStyle = '#3f3126';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + 2, y);
  ctx.lineTo(x + w / 2, y - 4);
  ctx.lineTo(x + w - 2, y);
  ctx.stroke();

  // Top & bottom dark wooden scroll dowels
  ctx.fillStyle = '#110c09';
  ctx.fillRect(x - 2, y - 1, w + 4, 3);
  ctx.fillRect(x - 2, y + h - 1, w + 4, 3);
  ctx.fillStyle = '#5c4028';
  ctx.fillRect(x - 1, y, w + 2, 1);
  ctx.fillRect(x - 1, y + h, w + 2, 1);

  // Cream parchment body + subtle border
  ctx.fillStyle = '#1a1510';
  ctx.fillRect(x - 1, y + 1, w + 2, h - 2);
  ctx.fillStyle = '#dfd4b8';
  ctx.fillRect(x, y + 2, w, h - 4);
  ctx.fillStyle = '#c8baa0';
  ctx.fillRect(x + 1, y + 3, w - 2, 1);
  ctx.fillRect(x + 1, y + h - 5, w - 2, 1);

  // Inner ink frame
  ctx.strokeStyle = 'rgba(46, 38, 28, 0.55)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 1.5, y + 3.5, w - 3, h - 7);

  // Crisp 16-bit vertical Kanji calligraphy brush strokes (武 合 道)
  const cx = x + Math.floor(w / 2);
  ctx.fillStyle = '#1c1814';
  const charYs = [y + 6, y + Math.floor(h * 0.44), y + Math.floor(h * 0.7)];
  for (let i = 0; i < charYs.length; i++) {
    const cy = charYs[i];
    if (cy + 5 > y + h - 4) break;
    if (i === 0) {
      // 武
      ctx.fillRect(cx - 3, cy, 6, 1);
      ctx.fillRect(cx - 4, cy + 2, 8, 1);
      ctx.fillRect(cx - 2, cy + 1, 1, 4);
      ctx.fillRect(cx + 1, cy - 1, 2, 5);
      ctx.fillRect(cx - 3, cy + 4, 5, 1);
    } else if (i === 1) {
      // 合
      ctx.fillRect(cx - 1, cy, 2, 1);
      ctx.fillRect(cx - 3, cy + 1, 6, 1);
      ctx.fillRect(cx - 2, cy + 2, 4, 1);
      ctx.fillRect(cx - 3, cy + 3, 1, 3);
      ctx.fillRect(cx + 2, cy + 3, 1, 3);
      ctx.fillRect(cx - 3, cy + 5, 6, 1);
    } else {
      // 道
      ctx.fillRect(cx - 2, cy, 5, 1);
      ctx.fillRect(cx - 1, cy + 1, 3, 3);
      ctx.fillRect(cx - 4, cy + 2, 2, 3);
      ctx.fillRect(cx - 4, cy + 5, 8, 1);
    }
  }
}

function drawExposedBrickPatch(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rows: number,
  cols: number,
  seed: number
): void {
  const bw = 9;
  const bh = 5;
  for (let r = 0; r < rows; r++) {
    const rowCols = Math.max(
      1,
      cols - Math.floor(Math.abs(Math.sin(seed + r * 1.35)) * Math.max(1, cols - 2))
    );
    const startCol = Math.floor(
      Math.abs(Math.cos(seed + r * 0.9)) * Math.max(1, cols - rowCols + 1)
    );
    const stagger = (r % 2) * 4;
    for (let c = startCol; c < startCol + rowCols; c++) {
      const bx = x + c * bw + stagger;
      const by = y + r * bh;
      // Cracked plaster rim around brick cavity
      ctx.fillStyle = '#434d47';
      ctx.fillRect(bx - 1, by - 1, bw + 1, bh + 1);
      // Warm terracotta brick face
      const shade = (r + c + seed) % 3;
      ctx.fillStyle =
        shade === 0 ? '#8a4332' : shade === 1 ? '#753729' : '#9c523c';
      ctx.fillRect(bx, by, bw - 1, bh - 1);
      // Subtle top highlight on worn brick
      ctx.fillStyle = 'rgba(226, 160, 128, 0.28)';
      ctx.fillRect(bx, by, bw - 2, 1);
    }
  }
}

function drawHangingRedLantern(
  ctx: CanvasRenderingContext2D,
  x: number,
  topY: number,
  time: number,
  phase: number
): void {
  const sway = Math.round(Math.sin(time * 1.4 + phase) * 1.2);
  const lx = x + sway;
  const ly = topY + 12;

  // Soft warm amber-crimson light halo on rafters & plaster
  const glow = ctx.createRadialGradient(lx, ly, 2, lx, ly, 36);
  glow.addColorStop(0, 'rgba(251, 146, 60, 0.34)');
  glow.addColorStop(0.5, 'rgba(220, 38, 38, 0.14)');
  glow.addColorStop(1, 'rgba(220, 38, 38, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(lx - 36, ly - 36, 72, 72);

  // Hanging cord
  ctx.fillStyle = '#18110d';
  ctx.fillRect(x, topY, 1, 5);

  // Top & bottom dark bronze caps
  ctx.fillStyle = '#140f0c';
  ctx.fillRect(lx - 5, ly - 9, 10, 3);
  ctx.fillRect(lx - 5, ly + 7, 10, 3);
  ctx.fillStyle = '#b45309';
  ctx.fillRect(lx - 4, ly - 8, 8, 1);
  ctx.fillRect(lx - 4, ly + 8, 8, 1);

  // Ribbed round crimson/orange paper lantern globe
  ctx.fillStyle = '#09090b';
  ctx.beginPath();
  ctx.ellipse(lx, ly, 11, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  const bodyGrad = ctx.createRadialGradient(lx - 2, ly - 2, 1, lx, ly, 10);
  bodyGrad.addColorStop(0, '#fde047');
  bodyGrad.addColorStop(0.35, '#f97316');
  bodyGrad.addColorStop(0.8, '#dc2626');
  bodyGrad.addColorStop(1, '#7f1d1d');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(lx, ly, 10, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Vertical silk ribs
  ctx.strokeStyle = 'rgba(69, 10, 10, 0.55)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(lx, ly, 5, 8, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(lx, ly - 8);
  ctx.lineTo(lx, ly + 8);
  ctx.stroke();

  // Hanging crimson silk tassel
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(lx - 1, ly + 10, 2, 7);
  ctx.fillStyle = '#f97316';
  ctx.fillRect(lx - 1, ly + 10, 2, 2);
}

function drawPopManRingsideGirl(
  ctx: CanvasRenderingContext2D,
  x: number,
  feetY: number,
  time: number
): void {
  const bob = Math.round(Math.sin(time * 2.4) * 0.6);
  const y = feetY + bob;

  // Ground shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
  ctx.fillRect(x - 6, feetY - 2, 12, 3);

  // Dark fitted pants
  ctx.fillStyle = '#09090b';
  ctx.fillRect(x - 4, y - 16, 8, 15);
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(x - 3, y - 15, 2, 13);
  ctx.fillRect(x + 1, y - 15, 2, 13);

  // Light grey athletic tank top (from comic reference)
  ctx.fillStyle = '#09090b';
  ctx.fillRect(x - 5, y - 28, 10, 13);
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(x - 4, y - 27, 8, 11);
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(x - 3, y - 26, 3, 9);

  // Arms & hands tucked calmly near waist
  ctx.fillStyle = '#e5a97c';
  ctx.fillRect(x - 6, y - 26, 2, 10);
  ctx.fillRect(x + 4, y - 26, 2, 10);

  // Long flowing jet-black hair behind shoulders + head
  ctx.fillStyle = '#09090b';
  ctx.fillRect(x - 6, y - 38, 12, 13);
  ctx.fillStyle = '#1e1b24';
  ctx.fillRect(x - 5, y - 37, 10, 11);
  // Face (looking left toward the boxing ring)
  ctx.fillStyle = '#f3be96';
  ctx.fillRect(x - 4, y - 36, 7, 7);
  // Hair bangs & glossy sheen
  ctx.fillStyle = '#09090b';
  ctx.fillRect(x - 5, y - 38, 10, 3);
  ctx.fillRect(x + 1, y - 36, 4, 9);
  ctx.fillStyle = '#334155';
  ctx.fillRect(x - 3, y - 37, 5, 1);
  // Eyes & warm blush
  ctx.fillStyle = '#09090b';
  ctx.fillRect(x - 3, y - 33, 1, 1);
  ctx.fillRect(x - 1, y - 33, 1, 1);
  ctx.fillStyle = '#f43f5e';
  ctx.fillRect(x - 2, y - 31, 2, 1);
}

function drawHitmanGymInteriorBackdrop(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  ensureStage3HitmanGymSpritesLoaded();

  const { viewW, laneTop } = metrics;
  const wallBottomY = laneTop;
  const groundScroll = Math.floor(cameraX);
  const ringCenterSX = STAGE3_RING_CENTER - groundScroll;
  const ringLeftSX = STAGE3_RING_LEFT - groundScroll;
  const ringRightSX = STAGE3_RING_RIGHT - groundScroll;
  const lightLevel = getHitmanGymLightLevel(time);

  ctx.save();

  // 1) Illustrated 4-Frame Hitman Boxing Gym Back Wall (brick, loft balcony, red fist banners, stairs & synced overhead lighting!)
  const wallSprite =
    stage3HitmanWallTopSprites[lightLevel] ?? stage3HitmanWallTopSprites[2];
  if (wallSprite) {
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(wallSprite, 0, 0, viewW, wallBottomY + 2);
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
  } else {
    const wallGrad = ctx.createLinearGradient(0, 0, 0, wallBottomY);
    wallGrad.addColorStop(0, '#181110');
    wallGrad.addColorStop(0.5, '#301b16');
    wallGrad.addColorStop(1, '#1d1210');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 0, viewW, wallBottomY);
  }

  // 2) Long Swinging Heavy Bags (Red & Black) hanging in the VERY BACK behind all the working-out fighters!
  // Flanking tall bags hang from the upper rafters; inner-back bags hang from the balcony beam so the
  // "HITMAN BOXING" banner stays crisp & readable while 6 long heavy bags swing continuously across the back!
  const backBagH = Math.min(Math.max(46, Math.round(wallBottomY * 0.56)), 74);
  const backBagW = Math.round(backBagH * (96 / 194));
  const upperBeamY = Math.max(8, Math.round(wallBottomY * 0.16));
  const balconyBeamY = Math.max(24, Math.round(wallBottomY * 0.44));
  const backBagSlots: Array<{
    x: number;
    topY: number;
    color: 'red' | 'black';
    speed: number;
    phase: number;
    scale: number;
  }> = [
    { x: Math.max(18, Math.round(viewW * 0.08)), topY: upperBeamY, color: 'red', speed: 2.5, phase: 0, scale: 1.0 },
    { x: Math.round(viewW * 0.21), topY: upperBeamY + 4, color: 'black', speed: 2.85, phase: 1.5, scale: 0.92 },
    { x: Math.round(viewW * 0.37), topY: balconyBeamY, color: 'red', speed: 2.35, phase: 2.7, scale: 0.72 },
    { x: Math.round(viewW * 0.63), topY: balconyBeamY, color: 'black', speed: 2.65, phase: 0.9, scale: 0.72 },
    { x: Math.round(viewW * 0.79), topY: upperBeamY + 4, color: 'red', speed: 2.95, phase: 2.1, scale: 0.92 },
    { x: Math.min(viewW - 18, Math.round(viewW * 0.92)), topY: upperBeamY, color: 'black', speed: 2.4, phase: 3.3, scale: 1.0 },
  ];

  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  for (const slot of backBagSlots) {
    const frames =
      slot.color === 'red'
        ? stage3HitmanRedBagSprites
        : stage3HitmanBlackBagSprites;
    const fIdx = Math.floor(time * slot.speed + slot.phase) % 4;
    const bagSprite = frames[fIdx] ?? frames[1];
    if (!bagSprite) continue;
    const bw = Math.round(backBagW * slot.scale);
    const bh = Math.round(backBagH * slot.scale);
    ctx.drawImage(
      bagSprite,
      Math.round(slot.x - bw * 0.5),
      slot.topY,
      bw,
      bh
    );
  }
  ctx.restore();
  ctx.imageSmoothingEnabled = false;

  // 3) Spread-Out Fighters Constantly Working Out Behind the Boxing Ring (in FRONT of the back heavy bags!)
  // Mix of shadowboxing combos, fast jump-rope skipping, and heavy-bag hammering spread across the whole gym!
  const drawMirrored = (
    sprite: HTMLCanvasElement,
    cx: number,
    bottomY: number,
    w: number,
    h: number,
    flip: boolean,
    shadowRadiusScale = 0.32
  ) => {
    // Grounded concrete floor shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
    ctx.beginPath();
    ctx.ellipse(
      Math.round(cx),
      Math.round(bottomY - 1),
      Math.round(w * shadowRadiusScale),
      2.6,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    if (flip) {
      ctx.translate(Math.round(cx), Math.round(bottomY - h));
      ctx.scale(-1, 1);
      ctx.drawImage(sprite, Math.round(-w * 0.5), 0, w, h);
    } else {
      ctx.drawImage(sprite, Math.round(cx - w * 0.5), Math.round(bottomY - h), w, h);
    }
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
  };

  // Back-row gym fighters standing on the rear gym floor behind the boxing ring
  const backFighterH = Math.min(Math.max(40, Math.round(wallBottomY * 0.43)), 56);
  const backJumpH = Math.round(backFighterH * 1.18);
  const backShadowW = Math.round(backFighterH * (128 / 138));
  const backJumpW = Math.round(backJumpH * (104 / 200));

  // Position 4 back-row athletes evenly spread behind the ring (between left & right wings)
  const backWorkouts: Array<{
    kind: 'shadow' | 'jump';
    x: number;
    feetY: number;
    flip: boolean;
    fps: number;
    phase: number;
    scale: number;
  }> = [
    {
      kind: 'shadow',
      x: Math.max(54, Math.round(ringLeftSX + 22)),
      feetY: wallBottomY + 5,
      flip: false,
      fps: 6.8,
      phase: 0,
      scale: 0.96,
    },
    {
      kind: 'jump',
      x: Math.round(ringCenterSX - 44),
      feetY: wallBottomY + 3,
      flip: false,
      fps: 8.6,
      phase: 1,
      scale: 0.92,
    },
    {
      kind: 'shadow',
      x: Math.round(ringCenterSX + 42),
      feetY: wallBottomY + 3,
      flip: true,
      fps: 7.4,
      phase: 3,
      scale: 0.92,
    },
    {
      kind: 'jump',
      x: Math.min(viewW - 54, Math.round(ringRightSX - 20)),
      feetY: wallBottomY + 5,
      flip: true,
      fps: 8.0,
      phase: 2,
      scale: 0.96,
    },
  ];

  // Dynamic shadowboxing combo pattern (jab-cross-hook-uppercut-guard nonstop rhythm)
  const shadowPattern = [0, 1, 2, 1, 3, 4, 5, 3, 2, 1, 0, 4];

  for (const w of backWorkouts) {
    if (w.kind === 'shadow') {
      const idx =
        shadowPattern[Math.floor(time * w.fps + w.phase) % shadowPattern.length];
      const sp = stage3HitmanShadowboxSprites[idx] ?? stage3HitmanShadowboxSprites[0];
      if (!sp) continue;
      drawMirrored(
        sp,
        w.x,
        w.feetY,
        Math.round(backShadowW * w.scale),
        Math.round(backFighterH * w.scale),
        w.flip,
        0.26
      );
    } else {
      const idx = Math.floor(time * w.fps + w.phase) % 4;
      const sp = stage3HitmanJumpRopeSprites[idx] ?? stage3HitmanJumpRopeSprites[0];
      if (!sp) continue;
      drawMirrored(
        sp,
        w.x,
        w.feetY,
        Math.round(backJumpW * w.scale),
        Math.round(backJumpH * w.scale),
        w.flip,
        0.28
      );
    }
  }

  // 4) Dramatic Overhead Volumetric Light Cones & Shimmering Chalk Dust Motes synced to Hitman Gym's lights!
  const lampXs = [
    Math.round(viewW * 0.23),
    Math.round(ringCenterSX),
    Math.round(viewW * 0.77),
  ];
  const coneAlpha =
    lightLevel === 0 ? 0.05 : lightLevel === 1 ? 0.14 : lightLevel === 2 ? 0.21 : 0.26;
  const coneColorTop =
    lightLevel === 3
      ? `rgba(255, 118, 86, ${(coneAlpha * 1.2).toFixed(3)})`
      : lightLevel === 2
      ? `rgba(255, 224, 158, ${(coneAlpha * 1.15).toFixed(3)})`
      : `rgba(255, 186, 116, ${coneAlpha.toFixed(3)})`;
  const coneColorMid =
    lightLevel === 3
      ? `rgba(239, 68, 68, ${(coneAlpha * 0.55).toFixed(3)})`
      : `rgba(251, 191, 36, ${(coneAlpha * 0.42).toFixed(3)})`;

  ctx.save();
  for (const lx of lampXs) {
    const coneTopY = Math.max(12, Math.round(wallBottomY * 0.16));
    const coneSpread = Math.round(viewW * 0.16);
    const coneGrad = ctx.createLinearGradient(lx, coneTopY, lx, wallBottomY + 18);
    coneGrad.addColorStop(0, coneColorTop);
    coneGrad.addColorStop(0.55, coneColorMid);
    coneGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(lx - 10, coneTopY);
    ctx.lineTo(lx + 10, coneTopY);
    ctx.lineTo(lx + coneSpread, wallBottomY + 18);
    ctx.lineTo(lx - coneSpread, wallBottomY + 18);
    ctx.closePath();
    ctx.fill();

    // Bright hot bulb glare core
    const glareR = lightLevel === 0 ? 5 : lightLevel === 3 ? 16 : 12;
    const glareGrad = ctx.createRadialGradient(lx, coneTopY + 2, 1, lx, coneTopY + 2, glareR);
    glareGrad.addColorStop(
      0,
      lightLevel === 3 ? 'rgba(255, 225, 210, 0.85)' : 'rgba(255, 248, 220, 0.82)'
    );
    glareGrad.addColorStop(
      0.5,
      lightLevel === 3 ? 'rgba(239, 68, 68, 0.36)' : 'rgba(245, 158, 11, 0.28)'
    );
    glareGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glareGrad;
    ctx.beginPath();
    ctx.arc(lx, coneTopY + 2, glareR, 0, Math.PI * 2);
    ctx.fill();
  }

  // Drifting chalk & sweat dust motes catching the gym lights
  const moteAlpha = lightLevel === 0 ? 0.14 : lightLevel === 3 ? 0.38 : 0.28;
  ctx.fillStyle =
    lightLevel === 3
      ? `rgba(254, 202, 202, ${moteAlpha})`
      : `rgba(254, 243, 199, ${moteAlpha})`;
  for (let m = 0; m < 16; m++) {
    const mx =
      (((m * 73 + time * (5 + (m % 4) * 2.2) + Math.sin(time * 1.1 + m) * 8) %
        (viewW + 20)) +
        (viewW + 20)) %
        (viewW + 20) -
      10;
    const my =
      18 +
      (((m * 39 - time * (3.2 + (m % 3) * 1.4)) % Math.max(30, wallBottomY - 22)) +
        Math.max(30, wallBottomY - 22)) %
        Math.max(30, wallBottomY - 22);
    ctx.fillRect(Math.round(mx), Math.round(my), m % 3 === 0 ? 1.5 : 1, 1);
  }
  ctx.restore();

  // Subtle ambient dim / crimson room mood wash so back bags & fighters share the gym's lighting
  if (lightLevel === 0) {
    ctx.fillStyle = 'rgba(6, 10, 20, 0.22)';
    ctx.fillRect(0, 0, viewW, wallBottomY);
  } else if (lightLevel === 3) {
    const redWash = ctx.createRadialGradient(
      ringCenterSX,
      Math.round(wallBottomY * 0.45),
      12,
      ringCenterSX,
      Math.round(wallBottomY * 0.55),
      Math.round(viewW * 0.52)
    );
    redWash.addColorStop(0, 'rgba(239, 68, 68, 0.14)');
    redWash.addColorStop(1, 'rgba(239, 68, 68, 0)');
    ctx.fillStyle = redWash;
    ctx.fillRect(0, 0, viewW, wallBottomY);
  }

  ctx.restore();
}

export function renderStage3HitmanGymForeground(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  if (cameraX < STAGE3_GYM_CAMERA_THRESHOLD) return;
  const { viewW, laneTop, laneHeight } = metrics;
  const ringLeftSX = STAGE3_RING_LEFT - Math.floor(cameraX);
  const ringRightSX = STAGE3_RING_RIGHT - Math.floor(cameraX);
  if (ringRightSX < -30 || ringLeftSX > viewW + 30) return;

  ensureStage3HitmanGymSpritesLoaded();
  const lightLevel = getHitmanGymLightLevel(time);
  const frontRingSprite =
    stage3HitmanRingFrontSprites[lightLevel] ?? stage3HitmanRingFrontSprites[2];

  ctx.save();
  if (frontRingSprite) {
    const rect = getStage3HitmanRingRect(ringLeftSX, ringRightSX, metrics);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(
      frontRingSprite,
      2,
      2,
      frontRingSprite.width - 4,
      frontRingSprite.height - 4,
      rect.x,
      rect.y,
      rect.w,
      rect.h
    );
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
  } else {
    // Fallback procedural front ropes & dark steel posts while sprite decodes
    const frontLeft = ringLeftSX - 2;
    const frontRight = ringRightSX + 2;
    const frontY = laneTop + laneHeight - 10;
    const ropeOffsets = [32, 24, 16, 8];
    for (let i = 0; i < ropeOffsets.length; i++) {
      const ry = frontY - ropeOffsets[i];
      ctx.fillStyle = '#09090b';
      ctx.fillRect(frontLeft + 2, ry - 1, frontRight - frontLeft - 4, 3);
      ctx.fillStyle = i % 2 === 0 ? '#dc2626' : '#f1f5f9';
      ctx.fillRect(frontLeft + 2, ry, frontRight - frontLeft - 4, 1.5);
    }
  }
  ctx.restore();
}

function drawPopManGymInteriorBackdrop(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  ensureStage4PopManGymSpritesLoaded();

  const { viewW, laneTop } = metrics;
  const wallBottomY = laneTop;
  const groundScroll = Math.floor(cameraX);
  const ringCenterSX = STAGE4_RING_CENTER - groundScroll;
  const ringLeftSX = STAGE4_RING_LEFT - groundScroll;
  const ringRightSX = STAGE4_RING_RIGHT - groundScroll;

  const leftCornerX = Math.max(24, ringLeftSX - 30);
  const rightCornerX = Math.min(viewW - 24, ringRightSX + 30);
  const lightLevel = getPopManGymLightLevel(time);

  ctx.save();

  const wallSprite = stage4PopManWallSprites[lightLevel] ?? stage4PopManWallSprites[2];
  if (wallSprite) {
    // 1) Illustrated 4-frame flickering timber rafters, slatted windows, cracked plaster & exposed brick walls!
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(wallSprite, 0, 0, viewW, wallBottomY + 2);
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
  } else {
    // Fallback procedural plaster/brick interior while sprite sheet decodes
    const backWallGrad = ctx.createLinearGradient(0, 14, 0, wallBottomY);
    backWallGrad.addColorStop(0, '#4c5952');
    backWallGrad.addColorStop(0.32, '#6c7c73');
    backWallGrad.addColorStop(0.75, '#5d6b63');
    backWallGrad.addColorStop(1, '#46524b');
    ctx.fillStyle = backWallGrad;
    ctx.fillRect(0, 0, viewW, wallBottomY);

    drawExposedBrickPatch(ctx, leftCornerX + 16, Math.max(52, wallBottomY - 40), 6, 6, 2);
    drawExposedBrickPatch(ctx, ringCenterSX + 36, Math.max(36, wallBottomY - 62), 7, 5, 7);
    drawExposedBrickPatch(ctx, rightCornerX - 38, Math.max(48, wallBottomY - 44), 6, 4, 11);

    ctx.fillStyle = '#16100b';
    ctx.fillRect(0, wallBottomY - 6, viewW, 6);
    ctx.fillStyle = '#3c2a1d';
    ctx.fillRect(0, wallBottomY - 5, viewW, 2);

    ctx.fillStyle = '#18110c';
    ctx.fillRect(0, 0, viewW, 17);
    ctx.fillStyle = '#2d2016';
    ctx.fillRect(0, 0, viewW, 13);
  }

  // 2) Carved Dark-Wood Plaque ("POP-MAN GYM") centered high beneath the ceiling beam
  const plaqueW = 94;
  const plaqueH = 16;
  const plaqueX = Math.round(ringCenterSX - plaqueW / 2);
  const plaqueY = Math.max(12, Math.round(wallBottomY * 0.14));
  ctx.fillStyle = '#110c09';
  ctx.fillRect(plaqueX - 2, plaqueY - 2, plaqueW + 4, plaqueH + 4);
  ctx.fillStyle = lightLevel === 0 ? '#24170e' : '#362417';
  ctx.fillRect(plaqueX, plaqueY, plaqueW, plaqueH);
  ctx.strokeStyle = lightLevel >= 2 ? '#d97706' : '#92400e';
  ctx.lineWidth = 1;
  ctx.strokeRect(plaqueX + 1.5, plaqueY + 1.5, plaqueW - 3, plaqueH - 3);
  ctx.fillStyle = '#09090b';
  ctx.font = 'bold 6.5px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('POP-MAN GYM', ringCenterSX + 1, plaqueY + 11.5);
  ctx.fillStyle = lightLevel === 0 ? '#b49456' : lightLevel === 3 ? '#fef08a' : '#f5d078';
  ctx.fillText('POP-MAN GYM', ringCenterSX, plaqueY + 10.5);

  // 3) 4-Frame Swinging Heavy Bags mounted to left & right rafters (ping-pong swing out of phase!)
  const bagCycle = [0, 1, 2, 3, 2, 1];
  const bagStep = Math.floor(time * 2.6);
  const leftBagSprite = stage4PopManBagSprites[bagCycle[bagStep % bagCycle.length]];
  const rightBagSprite = stage4PopManBagSprites[bagCycle[(bagStep + 3) % bagCycle.length]];
  const bagH = Math.min(Math.max(54, wallBottomY - 14), 84);
  const bagW = Math.round(bagH * (104 / 206));
  const leftBagX = Math.max(Math.round(bagW * 0.55), ringLeftSX - 34);
  const rightBagX = Math.min(viewW - Math.round(bagW * 0.55), ringRightSX + 34);

  if (leftBagSprite && rightBagSprite) {
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(leftBagSprite, Math.round(leftBagX - bagW * 0.5), 2, bagW, bagH);
    ctx.drawImage(rightBagSprite, Math.round(rightBagX - bagW * 0.5), 2, bagW, bagH);
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
  } else {
    const bagX = Math.min(viewW - 14, rightCornerX + 12);
    if (bagX > rightCornerX - 10 && bagX < viewW - 4) {
      const sway = Math.round(Math.sin(time * 1.7) * 1.5);
      const bagTop = Math.max(28, wallBottomY - 56);
      const fallbackBagH = 38;
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(bagX, 17);
      ctx.lineTo(bagX + sway, bagTop);
      ctx.stroke();
      ctx.fillStyle = '#09090b';
      ctx.fillRect(bagX + sway - 8, bagTop + 5, 16, fallbackBagH + 2);
      ctx.fillStyle = '#272b33';
      ctx.fillRect(bagX + sway - 7, bagTop + 6, 14, fallbackBagH);
    }
  }

  // 4) 4-Frame Glowing Hanging Red Asian Lanterns + upper rafters 8-frame Asian lantern garland
  ensureStage4LanternGarlandSpritesLoaded();
  const gymGarlandFrame =
    stage4LanternGarlandFrames[Math.floor(time * 5.2) % stage4LanternGarlandFrames.length] ??
    stage4LanternGarlandFrames[0];
  if (gymGarlandFrame) {
    const gSpanW = Math.max(120, Math.min(170, Math.round(viewW * 0.42)));
    const gSpanH = Math.round(gSpanW * (52 / 240));
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.globalAlpha = 0.88;
    for (let gx = 0; gx < viewW; gx += gSpanW) {
      ctx.drawImage(gymGarlandFrame, gx, 0, gSpanW + 1, gSpanH);
    }
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
  }

  const lanternSprite =
    stage4PopManLanternSprites[lightLevel] ?? stage4PopManLanternSprites[2];
  if (lanternSprite) {
    const lanH = Math.min(Math.max(36, Math.round(wallBottomY * 0.48)), 52);
    const lanW = Math.round(lanH * (92 / 162));
    const lanternPositions = [
      { x: Math.max(24, ringLeftSX + 12), phase: 0.2 },
      { x: Math.min(viewW - 24, ringRightSX - 12), phase: 1.9 },
    ];
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    for (const lp of lanternPositions) {
      const sway = Math.round(Math.sin(time * 1.4 + lp.phase) * 1.2);
      ctx.drawImage(
        lanternSprite,
        Math.round(lp.x + sway - lanW * 0.5),
        1,
        lanW,
        lanH
      );
    }
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
  } else {
    drawHangingRedLantern(ctx, leftCornerX + 14, 17, time, 0.2);
    drawHangingRedLantern(ctx, rightCornerX - 14, 17, time, 1.9);
  }

  // 5) Twin 4-Frame Flickering Overhead Industrial Lights shining down onto the walls & boxing ring!
  const lightSprite = stage4PopManLightSprites[lightLevel] ?? stage4PopManLightSprites[2];
  const lampXs = [ringCenterSX - 56, ringCenterSX + 56];
  if (lightSprite) {
    const lampH = Math.min(Math.max(76, wallBottomY + 22), 124);
    const lampW = Math.round(lampH * (112 / 244));
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    for (const lx of lampXs) {
      ctx.drawImage(lightSprite, Math.round(lx - lampW * 0.5), 0, lampW, lampH);
    }
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
  } else {
    for (const lx of lampXs) {
      ctx.fillStyle = '#0f1217';
      ctx.fillRect(lx - 1, 16, 2, 8);
      ctx.fillStyle = '#09090b';
      ctx.fillRect(lx - 10, 23, 20, 6);
      ctx.fillStyle = '#334155';
      ctx.fillRect(lx - 9, 24, 18, 4);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(lx - 7, 28, 14, 2);
    }
  }

  // 6) 4-Frame Cheering Woman Standing Behind the Ring, centered cleanly between the two overhead lights!
  const girlCycle = [1, 2, 3, 2, 1, 0, 1, 2, 3, 2];
  const girlIdx = girlCycle[Math.floor(time * 2.8) % girlCycle.length];
  const girlSprite = stage4PopManGirlSprites[girlIdx];
  const girlCenterX = ringCenterSX;
  const girlFeetY = wallBottomY + 7;
  if (girlSprite) {
    const girlH = Math.min(Math.max(48, Math.round(wallBottomY * 0.58)), 64);
    const girlW = Math.round(girlH * (88 / 164));
    const gx = Math.round(girlCenterX - girlW * 0.5);
    const gy = Math.round(girlFeetY - girlH);
    // Grounded ringside shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
    ctx.beginPath();
    ctx.ellipse(girlCenterX, girlFeetY - 2, Math.round(girlW * 0.34), 3, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(girlSprite, gx, gy, girlW, girlH);
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
  } else {
    drawPopManRingsideGirl(ctx, girlCenterX, wallBottomY + 2, time);
  }

  // Subtle ambient dim/warm wash on dimmest flicker frame so heavy bags & cheering woman share room darkness
  if (lightLevel === 0) {
    ctx.fillStyle = 'rgba(6, 10, 22, 0.24)';
    ctx.fillRect(0, 0, viewW, wallBottomY);
  } else if (lightLevel === 3) {
    const warmWash = ctx.createRadialGradient(
      ringCenterSX,
      Math.round(wallBottomY * 0.45),
      10,
      ringCenterSX,
      Math.round(wallBottomY * 0.55),
      Math.round(viewW * 0.48)
    );
    warmWash.addColorStop(0, 'rgba(254, 240, 138, 0.12)');
    warmWash.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = warmWash;
    ctx.fillRect(0, 0, viewW, wallBottomY);
  }

  ctx.restore();
}

export function renderStage4GymForeground(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  if (cameraX < STAGE4_GYM_CAMERA_THRESHOLD) return;
  const { viewW, laneTop, laneHeight } = metrics;
  const ringLeftSX = STAGE4_RING_LEFT - Math.floor(cameraX);
  const ringRightSX = STAGE4_RING_RIGHT - Math.floor(cameraX);
  if (ringRightSX < -30 || ringLeftSX > viewW + 30) return;

  // Front ring edge sits slightly above the very bottom so the gym floor wraps around the ring!
  const frontLeft = ringLeftSX - 2;
  const frontRight = ringRightSX + 2;
  const frontY = laneTop + laneHeight - 10;
  const ropeOffsets = [29, 19, 9];
  const ropeColors = ['#dc2626', '#f1f5f9', '#3b82f6'];

  ensureStage4PopManGymSpritesLoaded();
  const lightLevel = getPopManGymLightLevel(time);
  const frontRingSprite =
    stage4PopManRingFrontSprites[lightLevel] ?? stage4PopManRingFrontSprites[2];

  ctx.save();
  if (frontRingSprite) {
    // Draw Pop-Man's illustrated front 3 ropes, red/blue/gold corner posts, and star skirt synced to gym light!
    const rect = getStage4PopManRingRect(ringLeftSX, ringRightSX, metrics);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(
      frontRingSprite,
      2,
      2,
      frontRingSprite.width - 4,
      frontRingSprite.height - 4,
      rect.x,
      rect.y,
      rect.w,
      rect.h
    );
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
  } else {
    // Fallback procedural front ropes & posts while sprite decodes
    for (let i = 0; i < ropeOffsets.length; i++) {
      const ry = frontY - ropeOffsets[i];
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = '#09090b';
      ctx.fillRect(frontLeft + 2, ry - 1, frontRight - frontLeft - 4, 3);
      ctx.fillStyle = ropeColors[i];
      ctx.fillRect(frontLeft + 2, ry, frontRight - frontLeft - 4, 1.5);
    }
    ctx.globalAlpha = 1;

    // Front chunky ribbed corner posts matching the comic's blue & crimson padded turnbuckle columns
    const corners = [
      { x: frontLeft - 2, pad: '#b91c1c', hi: '#ef4444', dark: '#7f1d1d', side: 1 },
      { x: frontRight - 8, pad: '#3872a8', hi: '#60a5fa', dark: '#1e3a5f', side: -1 },
    ];
    for (const c of corners) {
      // Steel base post rising from the ring apron
      ctx.fillStyle = '#09090b';
      ctx.fillRect(c.x - 1, frontY - 35, 12, 41);
      ctx.fillStyle = '#475569';
      ctx.fillRect(c.x + 1, frontY - 34, 8, 39);
      // Thick cushioned corner pad
      ctx.fillStyle = c.pad;
      ctx.fillRect(c.x, frontY - 32, 10, 26);
      ctx.fillStyle = c.hi;
      ctx.fillRect(c.x + 1, frontY - 31, 2, 24);
      ctx.fillStyle = c.dark;
      ctx.fillRect(c.x + 8, frontY - 31, 2, 24);
      // Ribbed stitching lines across corner pad (from comic blue corner pad)
      ctx.fillStyle = '#09090b';
      ctx.fillRect(c.x, frontY - 32, 10, 1);
      ctx.fillRect(c.x, frontY - 23, 10, 1);
      ctx.fillRect(c.x, frontY - 14, 10, 1);
      ctx.fillRect(c.x, frontY - 6, 10, 1);
      // Metallic turnbuckle hooks fastening ropes to posts
      ctx.fillStyle = '#cbd5e1';
      for (const ro of ropeOffsets) {
        ctx.fillRect(c.side > 0 ? c.x + 10 : c.x - 3, frontY - ro, 3, 2);
      }
    }
  }

  // Cornerman's wooden gym stool & water bucket sitting on the wooden gym floor outside the ring
  const stoolX = frontLeft - 20;
  if (stoolX > 2) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(stoolX - 1, frontY - 4, 12, 11);
    ctx.fillStyle = '#92400e';
    ctx.fillRect(stoolX, frontY - 3, 10, 3);
    ctx.fillStyle = '#5c3415';
    ctx.fillRect(stoolX + 1, frontY, 2, 6);
    ctx.fillRect(stoolX + 7, frontY, 2, 6);
  }
  const bucketX = frontRight + 9;
  if (bucketX < viewW - 14) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(bucketX - 1, frontY - 5, 11, 12);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(bucketX, frontY - 4, 9, 10);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(bucketX + 1, frontY - 6, 5, 3); // white corner towel draped over bucket
  }

  ctx.restore();
}

export function renderStage7BackyardForeground(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  if (cameraX < STAGE7_BACKYARD_CAMERA_THRESHOLD) return;
  const { viewW, laneTop, laneHeight } = metrics;
  const ringLeftSX = STAGE7_BACKYARD_RING_LEFT - Math.floor(cameraX);
  const ringRightSX = STAGE7_BACKYARD_RING_RIGHT - Math.floor(cameraX);
  if (ringRightSX < -30 || ringLeftSX > viewW + 30) return;

  const frontY = laneTop + laneHeight - 2;
  const ropeOffsets = [22, 15, 8];
  const ropeColors = ['#dc2626', '#f8fafc', '#dc2626'];

  ensureStage7BigGRingSpritesLoaded();

  const ringRect = getStage7BigGRingRect(ringLeftSX, ringRightSX, metrics);
  ctx.save();
  if (stage7BigGRingFrontSprite) {
    // Draw Big G's illustrated front 3 ropes, red/blue front corner posts, and black skirt over fighters
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(
      stage7BigGRingFrontSprite,
      2,
      2,
      stage7BigGRingFrontSprite.width - 4,
      stage7BigGRingFrontSprite.height - 4,
      ringRect.x,
      ringRect.y,
      ringRect.w,
      ringRect.h
    );
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
  } else {
    // Fallback procedural front ropes & posts while sprite decodes
    for (let i = 0; i < ropeOffsets.length; i++) {
      const ry = frontY - ropeOffsets[i];
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = '#09090b';
      ctx.fillRect(ringLeftSX, ry - 1, ringRightSX - ringLeftSX, 3);
      ctx.fillStyle = ropeColors[i];
      ctx.fillRect(ringLeftSX, ry, ringRightSX - ringLeftSX, 1.5);
    }
    ctx.globalAlpha = 1;

    const corners = [
      { x: ringLeftSX - 1, pad: '#dc2626', hi: '#f87171' },
      { x: ringRightSX - 6, pad: '#2563eb', hi: '#60a5fa' },
    ];
    for (const c of corners) {
      ctx.fillStyle = '#09090b';
      ctx.fillRect(c.x - 1, frontY - 27, 9, 30);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(c.x, frontY - 26, 7, 28);
      ctx.fillStyle = c.pad;
      ctx.fillRect(c.x - 1, frontY - 24, 9, 16);
      ctx.fillStyle = c.hi;
      ctx.fillRect(c.x, frontY - 23, 2, 14);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(c.x - 1, frontY - 24, 9, 2);
      ctx.fillRect(c.x - 1, frontY - 10, 9, 2);
    }
  }

  // Illustrated red-and-white drink cooler sitting on the grass outside the front-right apron of Big G's ring
  ensureStage7BackyardCrowdAndCoolerLoaded();
  if (stage7BackyardCoolerSprite) {
    const coolerW = 36;
    const coolerH = Math.round(
      coolerW * (stage7BackyardCoolerSprite.height / Math.max(1, stage7BackyardCoolerSprite.width))
    );
    const coolerX = Math.round(ringRect.x + ringRect.w - 6);
    const coolerBottomY = Math.round(ringRect.y + ringRect.h + 4);
    const coolerY = coolerBottomY - coolerH;
    if (coolerX < viewW + 4 && coolerX + coolerW > -4) {
      ctx.fillStyle = 'rgba(10, 20, 8, 0.44)';
      ctx.beginPath();
      ctx.ellipse(
        Math.round(coolerX + coolerW * 0.5),
        coolerBottomY - 2,
        Math.round(coolerW * 0.46),
        5,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(
        stage7BackyardCoolerSprite,
        coolerX,
        coolerY,
        coolerW,
        coolerH
      );
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    }
  }

  ctx.restore();
}

function drawSmokesGymInteriorBackdrop(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  ensureSmokesGymSpritesLoaded();
  const { viewW, laneTop } = metrics;
  const wallBottomY = laneTop;
  const groundScroll = Math.floor(cameraX);
  const ringCenterSX = STAGE1_RING_CENTER - groundScroll;
  const ringLeftSX = STAGE1_RING_LEFT - groundScroll;
  const ringRightSX = STAGE1_RING_RIGHT - groundScroll;
  const leftCornerX = Math.max(22, ringLeftSX - 44);
  const rightCornerX = Math.min(viewW - 22, ringRightSX + 44);

  ctx.save();

  // 1) Classic weathered red-brown brick back wall of an old-school boxing gym
  const wainscotY = Math.max(wallBottomY - 30, Math.round(wallBottomY * 0.68));
  if (smokesBrickWallSprite) {
    const wallTop = 14;
    const brickDrawH = Math.max(48, wainscotY - wallTop + 2);
    const brickDrawW = Math.max(
      120,
      Math.round(brickDrawH * (smokesBrickWallSprite.width / smokesBrickWallSprite.height))
    );
    const brickScrollOff = -((groundScroll % brickDrawW) + brickDrawW) % brickDrawW;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    for (let bx = brickScrollOff; bx < viewW; bx += brickDrawW) {
      ctx.drawImage(smokesBrickWallSprite, bx, wallTop, brickDrawW, brickDrawH);
    }
    ctx.restore();
    // Subtle top ceiling shadow & lower ambient shading to ground the room depth
    const wallShade = ctx.createLinearGradient(0, wallTop, 0, wainscotY);
    wallShade.addColorStop(0, 'rgba(14, 6, 5, 0.42)');
    wallShade.addColorStop(0.22, 'rgba(14, 6, 5, 0.08)');
    wallShade.addColorStop(0.85, 'rgba(14, 6, 5, 0.06)');
    wallShade.addColorStop(1, 'rgba(14, 6, 5, 0.28)');
    ctx.fillStyle = wallShade;
    ctx.fillRect(0, wallTop, viewW, brickDrawH);
  } else {
    const brickWallGrad = ctx.createLinearGradient(0, 14, 0, wallBottomY);
    brickWallGrad.addColorStop(0, '#3b1d18');
    brickWallGrad.addColorStop(0.45, '#5b2b22');
    brickWallGrad.addColorStop(0.85, '#47211a');
    brickWallGrad.addColorStop(1, '#2d1511');
    ctx.fillStyle = brickWallGrad;
    ctx.fillRect(0, 0, viewW, wallBottomY);

    ctx.fillStyle = 'rgba(20, 9, 7, 0.34)';
    for (let by = 18; by < wainscotY; by += 6) {
      ctx.fillRect(0, by, viewW, 1);
      const rowOff = ((Math.floor(by / 6) % 2) * 7) % 14;
      for (let bx = rowOff; bx < viewW; bx += 14) {
        ctx.fillRect(bx, by, 1, 6);
      }
    }
    for (let by = 19; by < wainscotY - 4; by += 12) {
      for (let bx = 6; bx < viewW - 10; bx += 28) {
        const hash = (bx * 13 + by * 7) % 5;
        if (hash === 0) {
          ctx.fillStyle = 'rgba(180, 83, 52, 0.18)';
          ctx.fillRect(bx, by, 12, 5);
        } else if (hash === 2) {
          ctx.fillStyle = 'rgba(30, 12, 9, 0.2)';
          ctx.fillRect(bx + 14, by + 6, 12, 5);
        }
      }
    }
  }

  // Angled darker left & right room side walls for enclosed interior depth
  if (leftCornerX > 0) {
    const leftGrad = ctx.createLinearGradient(0, 0, leftCornerX, 0);
    if (smokesBrickWallSprite) {
      leftGrad.addColorStop(0, 'rgba(16, 7, 5, 0.62)');
      leftGrad.addColorStop(1, 'rgba(24, 10, 8, 0.24)');
    } else {
      leftGrad.addColorStop(0, '#24110e');
      leftGrad.addColorStop(1, '#3f1e18');
    }
    ctx.fillStyle = leftGrad;
    ctx.fillRect(0, 14, leftCornerX, wallBottomY - 14);
  }
  if (rightCornerX < viewW) {
    const rightGrad = ctx.createLinearGradient(rightCornerX, 0, viewW, 0);
    if (smokesBrickWallSprite) {
      rightGrad.addColorStop(0, 'rgba(24, 10, 8, 0.24)');
      rightGrad.addColorStop(1, 'rgba(14, 6, 5, 0.64)');
    } else {
      rightGrad.addColorStop(0, '#3f1e18');
      rightGrad.addColorStop(1, '#200f0c');
    }
    ctx.fillStyle = rightGrad;
    ctx.fillRect(rightCornerX, 14, viewW - rightCornerX, wallBottomY - 14);
  }

  // Dark varnished wood wainscoting along the lower gym wall
  const wainGrad = ctx.createLinearGradient(0, wainscotY, 0, wallBottomY);
  wainGrad.addColorStop(0, '#4a2e1b');
  wainGrad.addColorStop(0.5, '#3a2314');
  wainGrad.addColorStop(1, '#26160c');
  ctx.fillStyle = wainGrad;
  ctx.fillRect(0, wainscotY, viewW, wallBottomY - wainscotY);
  ctx.fillStyle = '#120a06';
  ctx.fillRect(0, wainscotY - 2, viewW, 3);
  ctx.fillStyle = '#7c4d2d';
  ctx.fillRect(0, wainscotY, viewW, 1);
  // Vertical wood paneling seams
  ctx.fillStyle = 'rgba(15, 8, 4, 0.45)';
  for (let wx = 0; wx < viewW; wx += 10) {
    ctx.fillRect(wx, wainscotY + 1, 1, wallBottomY - wainscotY);
  }

  // 2) High frosted industrial steel-mullion gym windows glowing with warm late-afternoon light
  const winY = 18;
  const winH = smokesWindowBankSprite
    ? Math.min(26, Math.max(18, Math.round(wallBottomY * 0.21)))
    : Math.min(24, Math.max(16, Math.round(wallBottomY * 0.2)));
  const winW = smokesWindowBankSprite
    ? Math.round(winH * (smokesWindowBankSprite.width / smokesWindowBankSprite.height))
    : 46;
  const winXs = [leftCornerX + 10, rightCornerX - winW - 10];
  for (const wx of winXs) {
    if (wx < 4 || wx + winW > viewW - 4) continue;
    if (smokesWindowBankSprite) {
      // Soft warm afternoon sunlight spill onto the surrounding bricks
      const sunSpill = ctx.createRadialGradient(
        wx + winW * 0.5,
        winY + winH * 0.5,
        6,
        wx + winW * 0.5,
        winY + winH * 0.5,
        winW * 0.72
      );
      sunSpill.addColorStop(0, 'rgba(254, 215, 130, 0.22)');
      sunSpill.addColorStop(1, 'rgba(254, 215, 130, 0)');
      ctx.fillStyle = sunSpill;
      ctx.fillRect(wx - 12, winY - 4, winW + 24, winH + 18);

      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(smokesWindowBankSprite, wx, winY, winW, winH);
      ctx.restore();
    } else {
      ctx.fillStyle = '#0f0a08';
      ctx.fillRect(wx - 2, winY - 2, winW + 4, winH + 4);
      const wGrad = ctx.createLinearGradient(wx, winY, wx, winY + winH);
      wGrad.addColorStop(0, '#fef3c7');
      wGrad.addColorStop(0.55, '#d97706');
      wGrad.addColorStop(1, '#78350f');
      ctx.fillStyle = wGrad;
      ctx.fillRect(wx, winY, winW, winH);
      ctx.fillStyle = 'rgba(255, 251, 235, 0.28)';
      ctx.beginPath();
      ctx.moveTo(wx + 4, winY);
      ctx.lineTo(wx + 18, winY);
      ctx.lineTo(wx + 8, winY + winH);
      ctx.lineTo(wx, winY + winH);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#1c1917';
      ctx.fillRect(wx + Math.round(winW / 3), winY, 2, winH);
      ctx.fillRect(wx + Math.round((winW * 2) / 3), winY, 2, winH);
      ctx.fillRect(wx, winY + Math.round(winH / 2), winW, 2);
    }
  }

  // 3) Steel/dark timber corner wall columns
  for (const cx of [leftCornerX - 3, rightCornerX - 3]) {
    ctx.fillStyle = '#0c0806';
    ctx.fillRect(cx - 1, 14, 8, wallBottomY - 14);
    ctx.fillStyle = '#332219';
    ctx.fillRect(cx, 14, 6, wallBottomY - 14);
    ctx.fillStyle = '#573c2b';
    ctx.fillRect(cx + 1, 14, 1, wallBottomY - 14);
  }

  // 4) Classic Vintage Sign: "SMOKE'S BOXING GYM" centered high on the brick wall
  const signW = smokesSignSprite ? 116 : 128;
  const signH = smokesSignSprite ? 37 : 19;
  const signX = Math.round(ringCenterSX - signW / 2);
  const signY = smokesSignSprite
    ? Math.max(16, Math.round(wallBottomY * 0.14))
    : Math.max(19, Math.round(wallBottomY * 0.17));
  if (smokesSignSprite) {
    // Subtle warm golden glow on the bricks behind the illuminated sign
    const glow = ctx.createRadialGradient(
      ringCenterSX,
      signY + signH * 0.58,
      6,
      ringCenterSX,
      signY + signH * 0.58,
      signW * 0.62
    );
    glow.addColorStop(0, 'rgba(254, 240, 138, 0.24)');
    glow.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(signX - 18, signY - 4, signW + 36, signH + 14);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(smokesSignSprite, signX, signY, signW, signH);
    ctx.restore();
  } else {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(signX - 2, signY - 2, signW + 4, signH + 4);
    ctx.fillStyle = '#5c1414';
    ctx.fillRect(signX, signY, signW, signH);
    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 1;
    ctx.strokeRect(signX + 1.5, signY + 1.5, signW - 3, signH - 3);
    ctx.fillStyle = '#09090b';
    ctx.font = 'bold 6.5px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillText("SMOKE'S BOXING GYM", ringCenterSX + 1, signY + 13);
    ctx.fillStyle = '#fef08a';
    ctx.fillText("SMOKE'S BOXING GYM", ringCenterSX, signY + 12);
  }

  // 5) Vintage Framed Boxing Fight Posters & Classic Wall Round Timer Clock
  const posterY = smokesSignSprite
    ? Math.max(signY + signH - 1, wainscotY - 28)
    : Math.max(signY + signH + 5, wainscotY - 30);
  const posterSlots = [
    { x: ringCenterSX - 76, w: 21, h: 30, bg: '#f5e6c8', band: '#b91c1c', sprite: smokesPosterSprites[0] },
    { x: ringCenterSX - 49, w: 21, h: 30, bg: '#fef3c7', band: '#1d4ed8', sprite: smokesPosterSprites[1] },
    { x: ringCenterSX + 44, w: 21, h: 30, bg: '#f5e6c8', band: '#991b1b', sprite: smokesPosterSprites[2] },
  ];
  for (const ps of posterSlots) {
    if (ps.sprite) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(ps.sprite, ps.x, posterY, ps.w, ps.h);
      ctx.restore();
    } else {
      ctx.fillStyle = '#120a06';
      ctx.fillRect(ps.x - 1, posterY - 1, ps.w + 2, ps.h + 2);
      ctx.fillStyle = ps.bg;
      ctx.fillRect(ps.x, posterY, ps.w, ps.h);
      ctx.fillStyle = ps.band;
      ctx.fillRect(ps.x + 1, posterY + 2, ps.w - 2, 4);
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(ps.x + Math.round(ps.w * 0.38), posterY + 8, 5, 7);
      ctx.fillRect(ps.x + 2, posterY + 17, ps.w - 4, 1);
      ctx.fillRect(ps.x + 3, posterY + 20, ps.w - 6, 1);
    }
  }

  // Classic Boxing Gym Round Timer Clock mounted right of center
  const clockX = ringCenterSX + 15;
  const clockY = posterY + 3;
  if (smokesClockSprite) {
    const cw = 21;
    const ch = 22;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(smokesClockSprite, clockX, clockY, cw, ch);
    ctx.restore();
    // Subtle live sweeping red second hand & blinking green round indicator on the pixel-art clock
    const cx = clockX + cw * 0.5;
    const cy = clockY + ch * 0.49;
    const handAng = time * 0.9 - Math.PI / 2;
    ctx.strokeStyle = 'rgba(220, 38, 38, 0.85)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(handAng) * 5.2, cy + Math.sin(handAng) * 5.2);
    ctx.stroke();
    ctx.fillStyle = Math.floor(time * 2) % 2 === 0 ? '#4ade80' : '#166534';
    ctx.fillRect(clockX + cw - 5, clockY + ch - 5, 2, 2);
  } else {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(clockX - 1, clockY - 1, 20, 20);
    ctx.fillStyle = '#334155';
    ctx.fillRect(clockX, clockY, 18, 18);
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(clockX + 9, clockY + 9, 6.5, 0, Math.PI * 2);
    ctx.fill();
    const handAng = time * 0.9 - Math.PI / 2;
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(clockX + 9, clockY + 9);
    ctx.lineTo(
      clockX + 9 + Math.cos(handAng) * 4.5,
      clockY + 9 + Math.sin(handAng) * 4.5
    );
    ctx.stroke();
    ctx.fillStyle = Math.floor(time * 2) % 2 === 0 ? '#22c55e' : '#166534';
    ctx.fillRect(clockX + 2, clockY + 15, 2, 2);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(clockX + 14, clockY + 15, 2, 2);
  }

  // 6) Wall-Mounted Speed Bag & Wooden Swivel Platform (left-center brick wall)
  const sbX = leftCornerX + 28;
  const sbBoardY = Math.max(44, wainscotY - 22);
  if (sbX > 14 && sbX < ringLeftSX + 8) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(sbX - 12, sbBoardY - 6, 24, 3);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(sbX - 10, sbBoardY - 5, 3, 6);
    ctx.fillRect(sbX + 7, sbBoardY - 5, 3, 6);
    ctx.fillStyle = '#09090b';
    ctx.fillRect(sbX - 13, sbBoardY - 1, 26, 6);
    ctx.fillStyle = '#92400e';
    ctx.fillRect(sbX - 12, sbBoardY, 24, 4);
    ctx.fillStyle = '#b45309';
    ctx.fillRect(sbX - 10, sbBoardY + 1, 20, 1);
    const sbSway = Math.round(Math.sin(time * 4.2) * 1.5);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(sbX - 1, sbBoardY + 4, 2, 3);
    ctx.fillStyle = '#09090b';
    ctx.beginPath();
    ctx.ellipse(sbX + sbSway, sbBoardY + 12, 5.5, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#b91c1c';
    ctx.beginPath();
    ctx.ellipse(sbX + sbSway, sbBoardY + 12, 4.5, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f87171';
    ctx.fillRect(sbX + sbSway - 2, sbBoardY + 9, 1.5, 4);
  }

  // 7) Double-End Bag stretched floor-to-ceiling (right-back gym corner, 4-frame animated sprite)
  const debX = rightCornerX - 24;
  const validDoubleEnd = smokesDoubleEndSprites.filter(
    (f): f is HTMLCanvasElement => f !== null
  );
  if (debX > ringRightSX - 8 && debX < viewW - 14) {
    if (validDoubleEnd.length > 0) {
      const debFrame = validDoubleEnd[Math.floor(time * 5.2) % validDoubleEnd.length];
      const debH = Math.max(54, wallBottomY - 16);
      const debW = Math.max(16, Math.round(debH * (debFrame.width / debFrame.height)));
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(debFrame, Math.round(debX - debW / 2), 16, debW, debH);
      ctx.restore();
    } else {
      const debSway = Math.round(Math.sin(time * 2.8 + 1.1) * 1.5);
      const debY = Math.max(50, wainscotY - 6);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(debX, 17);
      ctx.lineTo(debX + debSway, debY - 6);
      ctx.moveTo(debX + debSway, debY + 6);
      ctx.lineTo(debX, wallBottomY - 2);
      ctx.stroke();
      ctx.fillStyle = '#09090b';
      ctx.beginPath();
      ctx.arc(debX + debSway, debY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(debX + debSway, debY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#eab308';
      ctx.fillRect(debX + debSway - 4, debY - 1, 8, 2);
    }
  }

  // 8) Classic Gym Equipment along the back wainscoting: Dumbbell Weight Rack + Animated Wall Gloves/Jump Ropes
  const rackX = Math.max(leftCornerX + 10, ringCenterSX - 82);
  const rackW = 46;
  const rackY = wallBottomY - 16;
  if (rackX + rackW < rightCornerX - 10) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(rackX - 1, rackY, rackW + 2, 15);
    ctx.fillStyle = '#334155';
    ctx.fillRect(rackX, rackY + 2, 3, 13);
    ctx.fillRect(rackX + rackW - 3, rackY + 2, 3, 13);
    ctx.fillRect(rackX, rackY + 4, rackW, 2);
    ctx.fillRect(rackX, rackY + 10, rackW, 2);
    for (let dx = 4; dx < rackW - 8; dx += 9) {
      for (const tierY of [rackY + 1, rackY + 7]) {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(rackX + dx, tierY, 2, 4);
        ctx.fillRect(rackX + dx + 5, tierY, 2, 4);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(rackX + dx + 2, tierY + 1, 3, 2);
      }
    }
  }

  // Wall Gear Peg Board with swaying Jump Ropes & Spare Red Boxing Gloves (right of center, 4-frame sprite)
  const pegX = Math.min(rightCornerX - 44, ringCenterSX + 42);
  const pegY = wainscotY + 1;
  const validGlovesRopes = smokesGlovesRopesSprites.filter(
    (f): f is HTMLCanvasElement => f !== null
  );
  if (validGlovesRopes.length > 0) {
    const grFrame =
      validGlovesRopes[Math.floor(time * 3.2) % validGlovesRopes.length];
    const grW = 34;
    const grH = Math.round(grW * (grFrame.height / grFrame.width));
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(grFrame, pegX, pegY, grW, grH);
    ctx.restore();
  } else {
    ctx.fillStyle = '#1c1009';
    ctx.fillRect(pegX, pegY + 3, 34, 4);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(pegX + 7, pegY + 14, 3, 7, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#38bdf8';
    ctx.beginPath();
    ctx.ellipse(pegX + 15, pegY + 14, 3, 7, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#09090b';
    ctx.fillRect(pegX + 22, pegY + 7, 10, 9);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(pegX + 23, pegY + 8, 4, 6);
    ctx.fillRect(pegX + 27, pegY + 9, 4, 6);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(pegX + 23, pegY + 7, 4, 1.5);
    ctx.fillRect(pegX + 27, pegY + 8, 4, 1.5);
  }

  // 8b) Subtle rising warm gym steam / smoke haze wisps catching the overhead light
  ctx.save();
  for (let w = 0; w < 5; w++) {
    const cycle = (time * (0.14 + w * 0.025) + w * 0.23) % 1;
    const wx = Math.round(
      ringCenterSX + (w - 2) * 48 + Math.sin(time * 0.9 + w * 1.7) * 14
    );
    const wy = Math.round(wallBottomY - 8 - cycle * (wallBottomY * 0.72));
    const alpha = Math.sin(cycle * Math.PI) * 0.075;
    if (alpha > 0.008) {
      const r = 16 + cycle * 18;
      const hazeGrad = ctx.createRadialGradient(wx, wy, 2, wx, wy, r);
      hazeGrad.addColorStop(0, `rgba(254, 243, 199, ${alpha.toFixed(3)})`);
      hazeGrad.addColorStop(1, 'rgba(254, 243, 199, 0)');
      ctx.fillStyle = hazeGrad;
      ctx.fillRect(wx - r, wy - r, r * 2, r * 2);
    }
  }
  ctx.restore();

  // 9) Exposed Steel Ceiling Girders & Timber Ceiling Planks
  ctx.fillStyle = '#140c08';
  ctx.fillRect(0, 0, viewW, 17);
  ctx.fillStyle = '#291b14';
  ctx.fillRect(0, 0, viewW, 13);
  ctx.strokeStyle = '#0f0906';
  ctx.lineWidth = 3;
  for (let rx = -20; rx <= viewW + 20; rx += 24) {
    const tilt = Math.round((rx - ringCenterSX) * 0.14);
    ctx.beginPath();
    ctx.moveTo(rx + tilt, 0);
    ctx.lineTo(rx, 15);
    ctx.stroke();
  }
  // Horizontal ceiling steel I-beam
  ctx.fillStyle = '#0c0a09';
  ctx.fillRect(0, 14, viewW, 5);
  ctx.fillStyle = '#44403c';
  ctx.fillRect(0, 15, viewW, 2);

  // 10) Twin Classic Hanging Heavy Punching Bags (4-frame swinging vintage brown leather heavy bags)
  const validHeavyBags = smokesHeavyBagSprites.filter(
    (f): f is HTMLCanvasElement => f !== null
  );
  const heavyBags = [
    {
      x: Math.max(18, leftCornerX - 8),
      color: '#881313',
      hi: '#dc2626',
      dark: '#450a0a',
      phase: 0.3,
      frameOffset: 0,
    },
    {
      x: Math.min(viewW - 18, rightCornerX + 8),
      color: '#5c3418',
      hi: '#92400e',
      dark: '#2e180a',
      phase: 2.1,
      frameOffset: 2,
    },
  ];
  for (const bag of heavyBags) {
    if (bag.x < 6 || bag.x > viewW - 6) continue;
    if (validHeavyBags.length > 0) {
      const hbFrame =
        validHeavyBags[
          (Math.floor(time * 3.4) + bag.frameOffset) % validHeavyBags.length
        ];
      const hbH = Math.min(82, Math.max(58, wallBottomY - 16));
      const hbW = Math.max(24, Math.round(hbH * (hbFrame.width / hbFrame.height)));
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(hbFrame, Math.round(bag.x - hbW / 2), 16, hbW, hbH);
      ctx.restore();
    } else {
      const sway = Math.round(Math.sin(time * 1.6 + bag.phase) * 1.4);
      const bagTop = Math.max(28, wallBottomY - 58);
      const bagH = 38;
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(bag.x, 17);
      ctx.lineTo(bag.x + sway, bagTop);
      ctx.stroke();
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(bag.x + sway, bagTop);
      ctx.lineTo(bag.x + sway - 6, bagTop + 6);
      ctx.moveTo(bag.x + sway, bagTop);
      ctx.lineTo(bag.x + sway + 6, bagTop + 6);
      ctx.stroke();
      ctx.fillStyle = '#09090b';
      ctx.fillRect(bag.x + sway - 8, bagTop + 5, 16, bagH + 2);
      ctx.fillStyle = bag.color;
      ctx.fillRect(bag.x + sway - 7, bagTop + 6, 14, bagH);
      ctx.fillStyle = bag.hi;
      ctx.fillRect(bag.x + sway - 5, bagTop + 7, 3, bagH - 2);
      ctx.fillStyle = bag.dark;
      ctx.fillRect(bag.x + sway + 3, bagTop + 7, 4, bagH - 2);
      ctx.fillStyle = '#e5e7eb';
      ctx.fillRect(bag.x + sway - 7, bagTop + 18, 14, 4);
      ctx.fillStyle = '#9ca3af';
      ctx.fillRect(bag.x + sway + 2, bagTop + 18, 5, 4);
    }
  }

  // 11) Twin Classic Vintage Green-Enamel Industrial Ring Lights + Smoky Golden Spotlights
  const lampXs = smokesSignSprite
    ? [ringCenterSX - 76, ringCenterSX + 76]
    : [ringCenterSX - 48, ringCenterSX + 48];
  for (const lx of lampXs) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(lx - 1, 16, 2, 8);
    ctx.fillStyle = '#09090b';
    ctx.fillRect(lx - 10, 23, 20, 6);
    ctx.fillStyle = '#14532d';
    ctx.fillRect(lx - 9, 24, 18, 4);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(lx - 6, 24, 4, 2);
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(lx - 7, 28, 14, 2);

    const coneGrad = ctx.createLinearGradient(lx, 29, lx, wallBottomY + 62);
    coneGrad.addColorStop(0, 'rgba(254, 240, 138, 0.22)');
    coneGrad.addColorStop(0.55, 'rgba(254, 240, 138, 0.08)');
    coneGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(lx - 8, 30);
    ctx.lineTo(lx - 58, wallBottomY + 62);
    ctx.lineTo(lx + 58, wallBottomY + 62);
    ctx.lineTo(lx + 8, 30);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

export function renderStage1SmokesGymForeground(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  _time: number,
  metrics: ViewportMetrics
): void {
  if (cameraX < STAGE1_GYM_CAMERA_THRESHOLD) return;
  ensureSmokesGymSpritesLoaded();
  const { viewW, laneTop, laneHeight } = metrics;
  const ringLeftSX = STAGE1_RING_LEFT - Math.floor(cameraX);
  const ringRightSX = STAGE1_RING_RIGHT - Math.floor(cameraX);
  if (ringRightSX < -30 || ringLeftSX > viewW + 30) return;

  // Foreground ring layer (front 4 green/white/black ropes, 2 vertical straps, front posts & draped green/black apron)
  if (smokesRingFrontSprite) {
    const r = getSmokesGymRingSpriteRect(ringLeftSX, ringRightSX, metrics);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(smokesRingFrontSprite, r.x, r.y, r.w, r.h);
    ctx.restore();
    return;
  }

  const frontLeft = ringLeftSX - 2;
  const frontRight = ringRightSX + 2;
  const frontY = laneTop + laneHeight - 10;
  const ropeOffsets = [27, 18, 9];
  const ropeColors = ['#dc2626', '#f8fafc', '#1d4ed8'];

  ctx.save();
  // Front 3 horizontal ropes of Smoke's small boxing ring
  for (let i = 0; i < ropeOffsets.length; i++) {
    const ry = frontY - ropeOffsets[i];
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = '#09090b';
    ctx.fillRect(frontLeft + 2, ry - 1, frontRight - frontLeft - 4, 3);
    ctx.fillStyle = ropeColors[i];
    ctx.fillRect(frontLeft + 2, ry, frontRight - frontLeft - 4, 1.5);
  }
  ctx.globalAlpha = 1;

  // Classic red & blue padded corner posts
  const corners = [
    { x: frontLeft - 2, pad: '#b91c1c', hi: '#f87171', dark: '#7f1d1d', side: 1 },
    { x: frontRight - 7, pad: '#1d4ed8', hi: '#60a5fa', dark: '#1e3a8a', side: -1 },
  ];
  for (const c of corners) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(c.x - 1, frontY - 33, 11, 39);
    ctx.fillStyle = '#475569';
    ctx.fillRect(c.x + 1, frontY - 32, 7, 37);
    ctx.fillStyle = c.pad;
    ctx.fillRect(c.x, frontY - 30, 9, 24);
    ctx.fillStyle = c.hi;
    ctx.fillRect(c.x + 1, frontY - 29, 2, 22);
    ctx.fillStyle = c.dark;
    ctx.fillRect(c.x + 7, frontY - 29, 2, 22);
    ctx.fillStyle = '#09090b';
    ctx.fillRect(c.x, frontY - 22, 9, 1);
    ctx.fillRect(c.x, frontY - 14, 9, 1);
    ctx.fillStyle = '#cbd5e1';
    for (const ro of ropeOffsets) {
      ctx.fillRect(c.side > 0 ? c.x + 9 : c.x - 3, frontY - ro, 3, 2);
    }
  }

  // Ringside wooden cornerman's stool & vintage brass boxing bell table outside the small ring
  const stoolX = frontLeft - 22;
  if (stoolX > 2) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(stoolX - 1, frontY - 4, 12, 11);
    ctx.fillStyle = '#92400e';
    ctx.fillRect(stoolX, frontY - 3, 10, 3);
    ctx.fillStyle = '#5c3415';
    ctx.fillRect(stoolX + 1, frontY, 2, 6);
    ctx.fillRect(stoolX + 7, frontY, 2, 6);
  }
  const bucketX = frontRight + 10;
  if (bucketX < viewW - 14) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(bucketX - 1, frontY - 5, 11, 12);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(bucketX, frontY - 4, 9, 10);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(bucketX + 1, frontY - 6, 5, 3);
    // Brass ringside bell beside the bucket
    if (bucketX + 15 < viewW - 4) {
      ctx.fillStyle = '#09090b';
      ctx.fillRect(bucketX + 12, frontY + 1, 9, 6);
      ctx.fillStyle = '#eab308';
      ctx.fillRect(bucketX + 13, frontY + 2, 7, 4);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(bucketX + 14, frontY + 2, 3, 2);
    }
  }

  ctx.restore();
}

function drawStoneHandsGymInteriorBackdrop(
  ctx: CanvasRenderingContext2D,
  _cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  ensureStage2LaForjaSpritesLoaded();
  const { viewW, laneTop } = metrics;
  const wallBottomY = laneTop;

  ctx.save();

  // 1) Illustrated LA FORJA Mexican Boxing Gym interior backdrop (mural, Mexican flag,
  // Virgin of Guadalupe shrine, ceiling rafters, pendant lamps & elevated wooden side walkways)
  if (stage2LaForjaWallSprite) {
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(stage2LaForjaWallSprite, 0, 0, viewW, wallBottomY + 2);
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
  } else {
    const wallGrad = ctx.createLinearGradient(0, 0, 0, wallBottomY);
    wallGrad.addColorStop(0, '#2a1c12');
    wallGrad.addColorStop(0.55, '#594230');
    wallGrad.addColorStop(1, '#3b281c');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 0, viewW, wallBottomY);
  }

  // 2) Warm golden pendant lamp light cones & glowing bulbs matching LA FORJA's overhead lights
  const lampXs = [
    Math.round(viewW * 0.358),
    Math.round(viewW * 0.642),
    Math.round(viewW * 0.93),
  ];
  const lampY = Math.max(12, Math.round(wallBottomY * 0.24));
  const warmPulse = 0.92 + Math.sin(time * 2.4) * 0.08;
  for (let i = 0; i < lampXs.length; i++) {
    const lx = lampXs[i];
    const coneSpread = i === 2 ? Math.round(viewW * 0.1) : Math.round(viewW * 0.16);
    const coneGrad = ctx.createLinearGradient(lx, lampY, lx, wallBottomY + 18);
    coneGrad.addColorStop(0, `rgba(255, 224, 152, ${(0.22 * warmPulse).toFixed(3)})`);
    coneGrad.addColorStop(0.55, `rgba(245, 180, 96, ${(0.08 * warmPulse).toFixed(3)})`);
    coneGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(lx - 8, lampY);
    ctx.lineTo(lx + 8, lampY);
    ctx.lineTo(lx + coneSpread, wallBottomY + 18);
    ctx.lineTo(lx - coneSpread, wallBottomY + 18);
    ctx.closePath();
    ctx.fill();

    const glareR = i === 2 ? 8 : 11;
    const glareGrad = ctx.createRadialGradient(lx, lampY + 1, 1, lx, lampY + 1, glareR);
    glareGrad.addColorStop(0, 'rgba(255, 248, 220, 0.72)');
    glareGrad.addColorStop(0.55, 'rgba(245, 166, 62, 0.26)');
    glareGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glareGrad;
    ctx.beginPath();
    ctx.arc(lx, lampY + 1, glareR, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle flickering candle glow on the Virgin of Guadalupe shrine along the right wooden balcony
  const shrineX = Math.round(viewW * 0.855);
  const shrineY = Math.round(wallBottomY * 0.45);
  const candleFlicker = 0.8 + Math.sin(time * 9.5) * 0.12 + Math.sin(time * 15.2) * 0.08;
  const shrineGlow = ctx.createRadialGradient(
    shrineX,
    shrineY,
    2,
    shrineX,
    shrineY,
    Math.max(16, Math.round(wallBottomY * 0.22))
  );
  shrineGlow.addColorStop(0, `rgba(255, 210, 118, ${(0.28 * candleFlicker).toFixed(3)})`);
  shrineGlow.addColorStop(0.6, `rgba(245, 138, 42, ${(0.1 * candleFlicker).toFixed(3)})`);
  shrineGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = shrineGlow;
  ctx.beginPath();
  ctx.arc(shrineX, shrineY, Math.max(16, Math.round(wallBottomY * 0.22)), 0, Math.PI * 2);
  ctx.fill();

  // Warm drifting chalk & wood-dust motes catching the gym's pendant lamps
  ctx.fillStyle = 'rgba(254, 240, 199, 0.26)';
  for (let m = 0; m < 14; m++) {
    const mx =
      (((m * 81 + time * (4.2 + (m % 4) * 1.6) + Math.sin(time * 1.1 + m) * 7) %
        (viewW + 18)) +
        (viewW + 18)) %
        (viewW + 18) -
      9;
    const my =
      14 +
      (((m * 37 - time * (2.6 + (m % 3) * 1.1)) % Math.max(28, wallBottomY - 18)) +
        Math.max(28, wallBottomY - 18)) %
        Math.max(28, wallBottomY - 18);
    ctx.fillRect(Math.round(mx), Math.round(my), m % 3 === 0 ? 1.5 : 1, 1);
  }

  ctx.restore();
}

export function renderStage2StoneHandsGymForeground(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  _time: number,
  metrics: ViewportMetrics
): void {
  if (cameraX < STAGE2_GYM_CAMERA_THRESHOLD) return;
  const { viewW, laneTop, laneHeight } = metrics;
  const ringLeftSX = STAGE2_RING_LEFT - Math.floor(cameraX);
  const ringRightSX = STAGE2_RING_RIGHT - Math.floor(cameraX);
  if (ringRightSX < -24 || ringLeftSX > viewW + 24) return;

  ensureStage2LaForjaSpritesLoaded();
  ctx.save();

  if (stage2LaForjaRingFrontSprite) {
    const rect = getStage2LaForjaRingRect(ringLeftSX, ringRightSX, metrics);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(
      stage2LaForjaRingFrontSprite,
      2,
      2,
      stage2LaForjaRingFrontSprite.width - 4,
      stage2LaForjaRingFrontSprite.height - 4,
      rect.x,
      rect.y,
      rect.w,
      rect.h
    );
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
  } else {
    // Clean fallback matching LA FORJA's 4 red/black ropes & wooden corner posts until sprite loads
    const frontLeft = ringLeftSX - 2;
    const frontRight = ringRightSX + 2;
    const frontY = laneTop + laneHeight - 10;
    const ropeOffsets = [30, 22, 14, 6];
    const ropeColors = ['#b91c1c', '#1c1917', '#b91c1c', '#1c1917'];
    for (let i = 0; i < ropeOffsets.length; i++) {
      const ry = frontY - ropeOffsets[i];
      ctx.fillStyle = '#09090b';
      ctx.fillRect(frontLeft, ry - 1, frontRight - frontLeft, 3.2);
      ctx.fillStyle = ropeColors[i];
      ctx.fillRect(frontLeft, ry, frontRight - frontLeft, 1.8);
    }
    for (const cx of [frontLeft - 4, frontRight - 5]) {
      ctx.fillStyle = '#09090b';
      ctx.fillRect(cx - 1, frontY - 36, 10, 42);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(cx, frontY - 35, 8, 40);
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(cx + 1, frontY - 30, 6, 22);
    }
  }

  ctx.restore();
}

const SWEET_SCIENCE_CROWD_SPECS: ClubSpectatorSpec[] = [
  { seed: 11, skin: '#8d5524', outfit: '#be123c', hair: '#09090b', hatOrShades: 'shades', cheer: 'SWEET!', scale: 0.72 },
  { seed: 12, skin: '#c68642', outfit: '#7e22ce', hair: '#18181b', hatOrShades: 'none', cheer: 'OOOH!', scale: 0.69 },
  { seed: 13, skin: '#e0ac69', outfit: '#0f172a', hair: '#f59e0b', hatOrShades: 'cap', cheer: 'CLEAN!', scale: 0.71 },
  { seed: 14, skin: '#5c3317', outfit: '#db2777', hair: '#111827', hatOrShades: 'shades', cheer: 'LETS GO!', scale: 0.7 },
  { seed: 15, skin: '#f1c27d', outfit: '#1d4ed8', hair: '#27272a', hatOrShades: 'none', cheer: 'WHOA!', scale: 0.68 },
  { seed: 16, skin: '#a5693c', outfit: '#dc2626', hair: '#09090b', hatOrShades: 'shades', cheer: 'YES!', scale: 0.73 },
  { seed: 17, skin: '#7c4722', outfit: '#6d28d9', hair: '#18181b', hatOrShades: 'cap', cheer: 'SMOOTH!', scale: 0.7 },
  { seed: 18, skin: '#d49a6a', outfit: '#e11d48', hair: '#09090b', hatOrShades: 'none', cheer: 'BOX!', scale: 0.71 },
];

function drawSweetSpectatorSprite(
  ctx: CanvasRenderingContext2D,
  frames: HTMLCanvasElement[],
  footX: number,
  footY: number,
  targetH: number,
  facing: 1 | -1,
  time: number,
  phase: number,
  rate: number = 4.6
): void {
  if (frames.length === 0) return;
  const idx = Math.floor(Math.abs(time * rate + phase)) % frames.length;
  const sp = frames[idx];
  const drawW = Math.round(targetH * (sp.width / Math.max(1, sp.height)));
  const drawH = Math.round(targetH);
  ctx.save();
  ctx.translate(Math.round(footX), Math.round(footY));
  if (facing < 0) ctx.scale(-1, 1);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(sp, -Math.round(drawW * 0.5), -drawH, drawW, drawH);
  ctx.restore();
}

function getSweetNeonPulseFrame(time: number, phaseOffset: number = 0): number {
  // Smooth club beat pulse sequence through the 4 intensity frames (0=dim, 1=bright, 2=blazing, 3=dim/alt)
  const seq = [0, 1, 2, 1, 3, 1];
  const step = Math.floor(Math.abs(time * 3.8 + phaseOffset)) % seq.length;
  return seq[step];
}

function drawSweetScienceGymInteriorBackdrop(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  ensureSweetScienceGymSpritesLoaded();

  const { viewW, laneTop } = metrics;
  const wallBottomY = laneTop;
  const groundScroll = Math.floor(cameraX);
  const ringCenterSX = STAGE5_RING_CENTER - groundScroll;
  const ringLeftSX = STAGE5_RING_LEFT - groundScroll;
  const ringRightSX = STAGE5_RING_RIGHT - groundScroll;
  const leftCornerX = Math.max(24, ringLeftSX - 50);
  const rightCornerX = Math.min(viewW - 24, ringRightSX + 50);
  const neonPulse = 0.84 + Math.sin(time * 5.2) * 0.16;
  const beatPulse = Math.pow(0.5 + 0.5 * Math.sin(time * 8.2), 2);
  const pingPong4 = [0, 1, 2, 3, 2, 1];

  ctx.save();

  // 1) Moody upscale club-gym interior walls (midnight plum / obsidian acoustic panels)
  const wallGrad = ctx.createLinearGradient(0, 14, 0, wallBottomY);
  wallGrad.addColorStop(0, '#090612');
  wallGrad.addColorStop(0.45, '#190c26');
  wallGrad.addColorStop(0.85, '#1b0b1c');
  wallGrad.addColorStop(1, '#0e0712');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, viewW, wallBottomY);

  // Subtle dark architectural wall paneling & velvet club sheen
  const wainscotY = Math.max(wallBottomY - 26, Math.round(wallBottomY * 0.72));
  ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
  for (let px = 14; px < viewW; px += 22) {
    ctx.fillRect(px, 18, 1, wainscotY - 18);
  }
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  for (let py = 26; py < wainscotY; py += 12) {
    ctx.fillRect(0, py, viewW, 1);
  }

  // Angled darker left & right side walls for enclosed club-gym room depth
  if (leftCornerX > 0) {
    const leftGrad = ctx.createLinearGradient(0, 0, leftCornerX, 0);
    leftGrad.addColorStop(0, '#07040d');
    leftGrad.addColorStop(1, '#180b24');
    ctx.fillStyle = leftGrad;
    ctx.fillRect(0, 14, leftCornerX, wallBottomY - 14);
  }
  if (rightCornerX < viewW) {
    const rightGrad = ctx.createLinearGradient(rightCornerX, 0, viewW, 0);
    rightGrad.addColorStop(0, '#180b24');
    rightGrad.addColorStop(1, '#07040d');
    ctx.fillStyle = rightGrad;
    ctx.fillRect(rightCornerX, 14, viewW - rightCornerX, wallBottomY - 14);
  }

  // Lower dark acoustic wainscoting trimmed with thin glowing red neon cove light
  ctx.fillStyle = '#0d0814';
  ctx.fillRect(0, wainscotY, viewW, wallBottomY - wainscotY);
  ctx.fillStyle = `rgba(239, 68, 68, ${(0.55 * neonPulse).toFixed(2)})`;
  ctx.fillRect(0, wainscotY - 1, viewW, 2);
  ctx.fillStyle = 'rgba(254, 202, 202, 0.45)';
  ctx.fillRect(0, wainscotY, viewW, 1);

  // Vertical glowing club neon wall light tubes mounted along architectural wall columns
  const ledCols = [
    leftCornerX - 2,
    Math.round(ringCenterSX - 88),
    Math.round(ringCenterSX + 88),
    rightCornerX + 2,
  ];
  const tubeH = Math.max(48, wainscotY - 14);
  const tubeW = Math.round(tubeH * (36 / 148));
  for (let i = 0; i < ledCols.length; i++) {
    const lx = ledCols[i];
    if (lx < 4 || lx > viewW - 4) continue;
    if (sweetNeonTubeFrames.length === 4) {
      const fIdx = pingPong4[Math.floor(Math.abs(time * 4.2 + i * 1.5)) % pingPong4.length];
      const tubeSp = sweetNeonTubeFrames[fIdx];
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(
        tubeSp,
        Math.round(lx - tubeW * 0.5),
        17,
        tubeW,
        tubeH
      );
      ctx.restore();
    } else {
      const isRed = i % 2 === 0;
      const glowColor = isRed
        ? `rgba(239, 68, 68, ${(0.22 + beatPulse * 0.14).toFixed(2)})`
        : `rgba(217, 70, 239, ${(0.18 + beatPulse * 0.12).toFixed(2)})`;
      ctx.fillStyle = glowColor;
      ctx.fillRect(lx - 4, 16, 10, wallBottomY - 16);
      ctx.fillStyle = '#09090b';
      ctx.fillRect(lx - 1, 16, 4, wallBottomY - 16);
      ctx.fillStyle = isRed ? '#ef4444' : '#e879f9';
      ctx.fillRect(lx, 17, 2, wallBottomY - 18);
      ctx.fillStyle = '#fff1f2';
      ctx.fillRect(lx, 17, 1, wallBottomY - 18);
    }
  }

  // 2) Sweeping Nightclub Spotlight Cones cutting through hazy gym air
  const beamOrigins = [
    { x: ringCenterSX - 62, sway: Math.sin(time * 1.4) * 28, color: '239, 68, 68' },
    { x: ringCenterSX, sway: Math.sin(time * 1.1 + 1.4) * 18, color: '244, 63, 94' },
    { x: ringCenterSX + 62, sway: Math.cos(time * 1.5) * 28, color: '59, 130, 246' },
  ];
  for (const b of beamOrigins) {
    const bGrad = ctx.createLinearGradient(b.x, 16, b.x + b.sway, wallBottomY + 46);
    bGrad.addColorStop(0, `rgba(${b.color}, ${(0.20 + beatPulse * 0.08).toFixed(2)})`);
    bGrad.addColorStop(0.55, `rgba(${b.color}, 0.06)`);
    bGrad.addColorStop(1, `rgba(${b.color}, 0)`);
    ctx.fillStyle = bGrad;
    ctx.beginPath();
    ctx.moveTo(b.x - 5, 16);
    ctx.lineTo(b.x + 5, 16);
    ctx.lineTo(b.x + b.sway + 46, wallBottomY + 46);
    ctx.lineTo(b.x + b.sway - 46, wallBottomY + 46);
    ctx.closePath();
    ctx.fill();
  }

  // 3) Glowing Hanging Neon Sign: "SWEET SCIENCE BOXING GYM" centered high on the back wall
  const flicker =
    Math.sin(time * 27) > 0.96 ? 0.78 : 0.92 + Math.sin(time * 4.5) * 0.08;
  if (sweetNeonSignFrames.length >= 4) {
    // 8-frame sheet: 0..3 crimson-red pulse, 4..7 electric cyan-blue pulse
    const signSeq =
      sweetNeonSignFrames.length >= 8
        ? [0, 1, 2, 3, 3, 2, 1, 0, 4, 5, 6, 7, 7, 6, 5, 4]
        : pingPong4;
    const signFrameIdx =
      signSeq[Math.floor(Math.abs(time * 4.4)) % signSeq.length];
    const signSp = sweetNeonSignFrames[signFrameIdx] ?? sweetNeonSignFrames[0];
    const isBluePhase = signFrameIdx >= 4;
    const intensityFrac = ((signFrameIdx % 4) + 1) / 4;
    // Hang cleanly right under the ceiling steel truss and well above the back crowd & fighters
    const signDrawY = 17;
    const signDrawH = Math.max(46, Math.min(64, wallBottomY - 58));
    const signDrawW = Math.round(signDrawH * (signSp.width / Math.max(1, signSp.height)));
    const signDrawX = Math.round(ringCenterSX - signDrawW * 0.5);

    // Ambient crimson-red or electric-cyan wall halo synced to the sign's live neon color
    const haloGrad = ctx.createRadialGradient(
      ringCenterSX,
      signDrawY + signDrawH * 0.5,
      8,
      ringCenterSX,
      signDrawY + signDrawH * 0.5,
      84
    );
    const haloRGB = isBluePhase ? '56, 189, 248' : '239, 68, 68';
    const haloOuterRGB = isBluePhase ? '14, 165, 233' : '225, 29, 72';
    haloGrad.addColorStop(
      0,
      `rgba(${haloRGB}, ${(0.14 + 0.22 * intensityFrac * flicker).toFixed(2)})`
    );
    haloGrad.addColorStop(
      0.55,
      `rgba(${haloOuterRGB}, ${(0.05 + 0.10 * intensityFrac * flicker).toFixed(2)})`
    );
    haloGrad.addColorStop(1, `rgba(${haloOuterRGB}, 0)`);
    ctx.fillStyle = haloGrad;
    ctx.fillRect(signDrawX - 24, signDrawY - 6, signDrawW + 48, signDrawH + 22);

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(signSp, signDrawX, signDrawY, signDrawW, signDrawH);
    ctx.restore();
  } else {
    const signW = 148;
    const signH = 22;
    const signX = Math.round(ringCenterSX - signW / 2);
    const signY = Math.max(18, Math.round(wallBottomY * 0.16));
    const haloGrad = ctx.createRadialGradient(
      ringCenterSX,
      signY + signH * 0.5,
      8,
      ringCenterSX,
      signY + signH * 0.5,
      92
    );
    haloGrad.addColorStop(0, `rgba(239, 68, 68, ${(0.34 * flicker).toFixed(2)})`);
    haloGrad.addColorStop(0.55, `rgba(225, 29, 72, ${(0.14 * flicker).toFixed(2)})`);
    haloGrad.addColorStop(1, 'rgba(225, 29, 72, 0)');
    ctx.fillStyle = haloGrad;
    ctx.fillRect(signX - 28, signY - 14, signW + 56, signH + 28);

    ctx.fillStyle = '#07050a';
    ctx.fillRect(signX - 2, signY - 2, signW + 4, signH + 4);
    ctx.fillStyle = '#14091a';
    ctx.fillRect(signX, signY, signW, signH);

    ctx.save();
    ctx.shadowColor = '#ef4444';
    ctx.shadowBlur = 7 * flicker;
    ctx.strokeStyle = '#ff2a55';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(signX + 1.5, signY + 1.5, signW - 3, signH - 3);
    ctx.strokeStyle = '#fecdd3';
    ctx.lineWidth = 0.7;
    ctx.strokeRect(signX + 1.5, signY + 1.5, signW - 3, signH - 3);

    ctx.font = 'bold 6.5px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ff1f4b';
    ctx.fillText('SWEET SCIENCE GYM', ringCenterSX, signY + 14);
    ctx.shadowBlur = 3 * flicker;
    ctx.fillStyle = '#ffe4e6';
    ctx.fillText('SWEET SCIENCE GYM', ringCenterSX, signY + 13.6);
    ctx.restore();
  }

  // 4) Club DJ Booth (back-left side) — 4-frame animated DJ spinning turntables, twin speakers & red LED EQ
  if (sweetDjBoothFrames.length === 4) {
    const djFrame = Math.floor(Math.abs(time * 5.2)) % 4;
    const djSp = sweetDjBoothFrames[djFrame];
    const djDrawW = 68;
    const djDrawH = Math.round(djDrawW * (djSp.height / Math.max(1, djSp.width)));
    const djCenterX = Math.max(leftCornerX + 24, Math.round(ringCenterSX - 102));
    if (djCenterX - djDrawW * 0.5 < viewW && djCenterX + djDrawW * 0.5 > 0) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        djSp,
        Math.round(djCenterX - djDrawW * 0.5),
        Math.round(wallBottomY - djDrawH + 3),
        djDrawW,
        djDrawH
      );
      ctx.restore();
    }
  } else {
    const djW = 54;
    const djH = 26;
    const djX = Math.max(leftCornerX + 8, Math.round(ringCenterSX - 102));
    const djY = wallBottomY - djH;
    if (djX > 8 && djX + djW < ringCenterSX - 10) {
      ctx.fillStyle = '#09090b';
      ctx.fillRect(djX - 1, djY - 1, djW + 2, djH + 1);
      ctx.fillStyle = '#181024';
      ctx.fillRect(djX, djY, djW, djH);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(djX, djY, djW, 2);
    }
  }

  // 5) Glowing Neon VIP Bar Counter (back-right club lounge) — 4-frame pulsing red/cyan neon bar & stools
  if (sweetVipBarFrames.length === 4) {
    const barFrame = pingPong4[Math.floor(Math.abs(time * 3.4)) % pingPong4.length];
    const barSp = sweetVipBarFrames[barFrame];
    const barDrawW = 74;
    const barDrawH = Math.round(barDrawW * (barSp.height / Math.max(1, barSp.width)));
    const barCenterX = Math.min(rightCornerX - 20, Math.round(ringCenterSX + 104));
    if (barCenterX - barDrawW * 0.5 < viewW && barCenterX + barDrawW * 0.5 > 0) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        barSp,
        Math.round(barCenterX - barDrawW * 0.5),
        Math.round(wallBottomY - barDrawH + 6),
        barDrawW,
        barDrawH
      );
      ctx.restore();
    }
  }

  // 6) Ceiling-Mounted Wooden Speed Bag (upper-right gym training area) — fast 4-frame rebound cycle
  const sbPivotX = Math.min(rightCornerX - 20, Math.round(ringCenterSX + 74));
  if (sbPivotX > ringCenterSX + 20 && sbPivotX < viewW - 10) {
    if (sweetSpeedBagFrames.length === 4) {
      const sbFrame = pingPong4[Math.floor(Math.abs(time * 7.8)) % pingPong4.length];
      const sbSp = sweetSpeedBagFrames[sbFrame];
      const sbDrawW = 36;
      const sbDrawH = Math.round(sbDrawW * (sbSp.height / Math.max(1, sbSp.width)));
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        sbSp,
        Math.round(sbPivotX - sbDrawW * 0.5),
        16,
        sbDrawW,
        sbDrawH
      );
      ctx.restore();
    }
  }

  // 7) Exposed Black Steel Club Lighting Truss across the ceiling
  ctx.fillStyle = '#07050c';
  ctx.fillRect(0, 0, viewW, 17);
  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 12, viewW, 5);
  ctx.strokeStyle = '#3f3f46';
  ctx.lineWidth = 1;
  for (let tx = 0; tx < viewW; tx += 12) {
    ctx.beginPath();
    ctx.moveTo(tx, 12);
    ctx.lineTo(tx + 6, 17);
    ctx.lineTo(tx + 12, 12);
    ctx.stroke();
  }
  for (let lx = 24; lx < viewW - 12; lx += 44) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(lx - 3, 15, 6, 4);
    ctx.fillStyle = (lx / 44) % 2 === 0 ? '#ef4444' : '#3b82f6';
    ctx.fillRect(lx - 2, 18, 4, 2);
  }

  // 8) Swinging Red & Blue Heavy Punching Bags hanging from ceiling steel truss on left & right walls
  const redBagX = Math.max(16, leftCornerX - 14);
  if (redBagX > 4 && redBagX < viewW - 4) {
    if (sweetRedBagFrames.length === 4) {
      const fIdx = pingPong4[Math.floor(Math.abs(time * 3.1 + 0.5)) % pingPong4.length];
      const sp = sweetRedBagFrames[fIdx];
      const bagH = Math.min(68, Math.max(46, wallBottomY - 26));
      const bagW = Math.round(bagH * (sp.width / Math.max(1, sp.height)));
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(sp, Math.round(redBagX - bagW * 0.5), 16, bagW, bagH);
      ctx.restore();
    }
  }
  const blueBagX = Math.min(viewW - 16, rightCornerX + 14);
  if (blueBagX > 4 && blueBagX < viewW - 4) {
    if (sweetBlueBagFrames.length === 4) {
      const fIdx = pingPong4[Math.floor(Math.abs(time * 3.1 + 3.2)) % pingPong4.length];
      const sp = sweetBlueBagFrames[fIdx];
      const bagH = Math.min(68, Math.max(46, wallBottomY - 26));
      const bagW = Math.round(bagH * (sp.width / Math.max(1, sp.height)));
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(sp, Math.round(blueBagX - bagW * 0.5), 16, bagW, bagH);
      ctx.restore();
    }
  }

  // 9) Animated Club Crowd cheering & dancing around the back of the ring and lounge
  const hasSweetCrowdSprites =
    sweetWomanPinkFrames.length === 4 &&
    sweetManRedFrames.length === 4 &&
    sweetManPurpleFrames.length === 4;
  const hasSweetSideDancerPacks =
    Boolean(sweetDancerCrowdLeftInner[0] || sweetDancerCrowdLeftInner[1]) &&
    Boolean(sweetDancerCrowdRightInner[0] || sweetDancerCrowdRightInner[1]);

  if (hasSweetCrowdSprites) {
    const spriteCrowdSlots: Array<{
      x: number;
      y: number;
      facing: 1 | -1;
      frames: HTMLCanvasElement[];
      h: number;
      phase: number;
      rate: number;
    }> = hasSweetSideDancerPacks
      ? [
          // Keep lively back-of-ring VIP lounge dancers while the new neon crowd packs flank both sides
          { x: ringLeftSX + 34, y: wallBottomY + 1, facing: 1, frames: sweetManRedFrames, h: 41, phase: 2.3, rate: 4.5 },
          { x: ringCenterSX - 22, y: wallBottomY + 1, facing: 1, frames: sweetWomanPinkFrames, h: 41, phase: 0.7, rate: 5.0 },
          { x: ringCenterSX + 22, y: wallBottomY + 1, facing: -1, frames: sweetManPurpleFrames, h: 40, phase: 1.9, rate: 4.3 },
          { x: ringRightSX - 34, y: wallBottomY + 1, facing: -1, frames: sweetManRedFrames, h: 41, phase: 3.1, rate: 4.7 },
        ]
      : [
          { x: ringLeftSX - 26, y: wallBottomY + 4, facing: 1, frames: sweetManPurpleFrames, h: 40, phase: 0.2, rate: 4.4 },
          { x: ringLeftSX - 4, y: wallBottomY + 2, facing: 1, frames: sweetWomanPinkFrames, h: 42, phase: 1.4, rate: 4.8 },
          { x: ringLeftSX + 34, y: wallBottomY + 1, facing: 1, frames: sweetManRedFrames, h: 41, phase: 2.3, rate: 4.5 },
          { x: ringCenterSX - 22, y: wallBottomY + 1, facing: 1, frames: sweetWomanPinkFrames, h: 41, phase: 0.7, rate: 5.0 },
          { x: ringCenterSX + 22, y: wallBottomY + 1, facing: -1, frames: sweetManPurpleFrames, h: 40, phase: 1.9, rate: 4.3 },
          { x: ringRightSX - 34, y: wallBottomY + 1, facing: -1, frames: sweetManRedFrames, h: 41, phase: 3.1, rate: 4.7 },
          { x: ringRightSX + 4, y: wallBottomY + 2, facing: -1, frames: sweetWomanPinkFrames, h: 42, phase: 2.6, rate: 4.9 },
          { x: ringRightSX + 28, y: wallBottomY + 4, facing: -1, frames: sweetManPurpleFrames, h: 40, phase: 0.9, rate: 4.2 },
        ];
    for (const cs of spriteCrowdSlots) {
      if (cs.x < -16 || cs.x > viewW + 16) continue;
      drawSweetSpectatorSprite(
        ctx,
        cs.frames,
        cs.x,
        cs.y,
        cs.h,
        cs.facing,
        time,
        cs.phase,
        cs.rate
      );
    }
  } else {
    const crowdSlots: Array<{ x: number; y: number; facing: 1 | -1; specIdx: number; cheer: boolean }> = [
      { x: ringLeftSX - 26, y: wallBottomY + 1, facing: 1, specIdx: 0, cheer: true },
      { x: ringLeftSX - 10, y: wallBottomY - 1, facing: 1, specIdx: 1, cheer: false },
      { x: ringLeftSX + 26, y: wallBottomY - 1, facing: 1, specIdx: 2, cheer: true },
      { x: ringCenterSX - 18, y: wallBottomY - 2, facing: 1, specIdx: 3, cheer: false },
      { x: ringCenterSX + 18, y: wallBottomY - 2, facing: -1, specIdx: 4, cheer: true },
      { x: ringRightSX - 26, y: wallBottomY - 1, facing: -1, specIdx: 5, cheer: false },
      { x: ringRightSX + 10, y: wallBottomY - 1, facing: -1, specIdx: 6, cheer: true },
      { x: ringRightSX + 26, y: wallBottomY + 1, facing: -1, specIdx: 7, cheer: false },
    ];
    for (const cs of crowdSlots) {
      if (cs.x < 8 || cs.x > viewW - 8) continue;
      drawClubSpectator(
        ctx,
        cs.x,
        cs.y,
        cs.facing,
        time,
        SWEET_SCIENCE_CROWD_SPECS[cs.specIdx],
        cs.cheer
      );
    }
  }

  ctx.restore();
}

export function renderStage5SweetScienceGymForeground(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  if (cameraX < STAGE5_GYM_CAMERA_THRESHOLD) return;
  ensureSweetScienceGymSpritesLoaded();

  const { viewW } = metrics;
  const ringLeftSX = STAGE5_RING_LEFT - Math.floor(cameraX);
  const ringRightSX = STAGE5_RING_RIGHT - Math.floor(cameraX);
  if (ringRightSX < -40 || ringLeftSX > viewW + 40) return;

  const { ropesRect, frontLeft, frontRight, matBottom } = getSweetScienceRingRects(
    ringLeftSX,
    ringRightSX,
    metrics
  );
  const frontY = matBottom;
  const neonPulse = 0.8 + Math.sin(time * 5.8) * 0.2;

  ctx.save();

  // Front 3 glowing red/blue neon ropes + front crimson/blue corner posts in front of fighters
  if (sweetRingRopesFrontFrames.length === 4) {
    const fIdx = getSweetNeonPulseFrame(time);
    const frontSp = sweetRingRopesFrontFrames[fIdx];
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(frontSp, ropesRect.x, ropesRect.y, ropesRect.w, ropesRect.h);
  } else {
    const ropeOffsets = [27, 18, 9];
    for (let i = 0; i < ropeOffsets.length; i++) {
      const ry = frontY - ropeOffsets[i];
      const isNeonRed = i !== 1;
      if (isNeonRed) {
        ctx.fillStyle = `rgba(239, 68, 68, ${(0.28 * neonPulse).toFixed(2)})`;
        ctx.fillRect(frontLeft + 2, ry - 3, frontRight - frontLeft - 4, 7);
      }
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = '#09090b';
      ctx.fillRect(frontLeft + 2, ry - 1, frontRight - frontLeft - 4, 3);
      ctx.fillStyle = isNeonRed ? '#ff1e42' : '#38bdf8';
      ctx.fillRect(frontLeft + 2, ry, frontRight - frontLeft - 4, 1.6);
      if (isNeonRed) {
        ctx.fillStyle = '#fecdd3';
        ctx.fillRect(frontLeft + 3, ry, frontRight - frontLeft - 6, 0.7);
      }
    }
    ctx.globalAlpha = 1;

    const corners = [
      { x: frontLeft - 2, pad: '#991b1b', hi: '#f87171', dark: '#450a0a', side: 1 },
      { x: frontRight - 7, pad: '#1e3a8a', hi: '#60a5fa', dark: '#172554', side: -1 },
    ];
    for (const c of corners) {
      ctx.fillStyle = '#09090b';
      ctx.fillRect(c.x - 1, frontY - 33, 11, 39);
      ctx.fillStyle = '#27272a';
      ctx.fillRect(c.x + 1, frontY - 32, 7, 37);
      ctx.fillStyle = c.pad;
      ctx.fillRect(c.x, frontY - 30, 9, 24);
      ctx.fillStyle = c.hi;
      ctx.fillRect(c.x + 1, frontY - 29, 2, 22);
      ctx.fillStyle = c.dark;
      ctx.fillRect(c.x + 7, frontY - 29, 2, 22);
    }
  }

  // Animated ringside club spectators cheering in the foreground left & right corners
  // (Superseded by the full neon dancer crowd packs flanking both sides of the ring once loaded)
  const hasSweetSideDancerPacks =
    Boolean(sweetDancerCrowdLeftInner[0] || sweetDancerCrowdLeftInner[1]) &&
    Boolean(sweetDancerCrowdRightInner[0] || sweetDancerCrowdRightInner[1]);
  const hasSweetCrowdSprites =
    sweetWomanPinkFrames.length === 4 &&
    sweetManRedFrames.length === 4 &&
    sweetManPurpleFrames.length === 4;

  if (!hasSweetSideDancerPacks && hasSweetCrowdSprites) {
    const fgLeftX = frontLeft - 24;
    if (fgLeftX > -12) {
      drawSweetSpectatorSprite(
        ctx,
        sweetManRedFrames,
        fgLeftX,
        frontY + 12,
        48,
        1,
        time,
        0.5,
        4.8
      );
    }
    const fgOuterLeftX = frontLeft - 48;
    if (fgOuterLeftX > -8) {
      drawSweetSpectatorSprite(
        ctx,
        sweetWomanPinkFrames,
        fgOuterLeftX,
        frontY + 15,
        50,
        1,
        time,
        2.1,
        5.1
      );
    }
    const fgRightX = frontRight + 24;
    if (fgRightX < viewW + 12) {
      drawSweetSpectatorSprite(
        ctx,
        sweetWomanPinkFrames,
        fgRightX,
        frontY + 12,
        48,
        -1,
        time,
        1.3,
        4.9
      );
    }
    const fgOuterRightX = frontRight + 48;
    if (fgOuterRightX < viewW + 8) {
      drawSweetSpectatorSprite(
        ctx,
        sweetManPurpleFrames,
        fgOuterRightX,
        frontY + 15,
        49,
        -1,
        time,
        2.8,
        4.5
      );
    }
  } else if (!hasSweetSideDancerPacks) {
    const fgLeftX = frontLeft - 20;
    if (fgLeftX > 10) {
      drawClubSpectator(
        ctx,
        fgLeftX,
        frontY + 9,
        1,
        time + 0.6,
        SWEET_SCIENCE_CROWD_SPECS[5],
        false
      );
    }
    const fgRightX = frontRight + 20;
    if (fgRightX < viewW - 10) {
      drawClubSpectator(
        ctx,
        fgRightX,
        frontY + 9,
        -1,
        time + 1.3,
        SWEET_SCIENCE_CROWD_SPECS[1],
        false
      );
    }
  }

  ctx.restore();
}

let greatestGlobeEmblemCanvas: HTMLCanvasElement | null = null;

function drawArchedEmblemText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number,
  isBottom: boolean
): void {
  const chars = Array.from(text);
  if (chars.length === 0) return;
  const step = chars.length > 1 ? (endAngle - startAngle) / (chars.length - 1) : 0;
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (ch === ' ') continue;
    const angle = startAngle + step * i;
    ctx.save();
    ctx.translate(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
    ctx.rotate(isBottom ? angle - Math.PI / 2 : angle + Math.PI / 2);
    ctx.lineJoin = 'round';
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#09090b';
    ctx.strokeText(ch, 0, 0);
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = '#facc15';
    ctx.strokeText(ch, 0, 0);
    ctx.fillStyle = '#1d4ed8';
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

function getGreatestGlobeEmblemCanvas(): HTMLCanvasElement | null {
  if (greatestGlobeEmblemCanvas) return greatestGlobeEmblemCanvas;
  if (typeof document === 'undefined') return null;

  const size = 256;
  const cx = size / 2;
  const cy = size / 2;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const gctx = canvas.getContext('2d');
  if (!gctx) return null;

  // Outer championship ring bands framing the globe and wrapped lettering
  gctx.beginPath();
  gctx.arc(cx, cy, 120, 0, Math.PI * 2);
  gctx.fillStyle = 'rgba(248, 250, 252, 0.92)';
  gctx.fill();
  gctx.lineWidth = 4;
  gctx.strokeStyle = '#1d4ed8';
  gctx.stroke();

  gctx.beginPath();
  gctx.arc(cx, cy, 114, 0, Math.PI * 2);
  gctx.lineWidth = 2.5;
  gctx.strokeStyle = '#facc15';
  gctx.stroke();

  // Blue-ocean globe with yellow land masses
  const globeR = 72;
  gctx.save();
  gctx.beginPath();
  gctx.arc(cx, cy, globeR, 0, Math.PI * 2);
  gctx.clip();

  // Vivid blue ocean water gradient
  const oceanGrad = gctx.createRadialGradient(
    cx - 20,
    cy - 22,
    8,
    cx,
    cy,
    globeR + 6
  );
  oceanGrad.addColorStop(0, '#38bdf8');
  oceanGrad.addColorStop(0.42, '#2563eb');
  oceanGrad.addColorStop(0.82, '#1d4ed8');
  oceanGrad.addColorStop(1, '#1e3a8a');
  gctx.fillStyle = oceanGrad;
  gctx.fillRect(cx - globeR, cy - globeR, globeR * 2, globeR * 2);

  // Subtle latitude & longitude grid lines on the ocean
  gctx.strokeStyle = 'rgba(191, 219, 254, 0.34)';
  gctx.lineWidth = 1.6;
  for (const latY of [-38, -14, 14, 38]) {
    gctx.beginPath();
    gctx.moveTo(cx - globeR, cy + latY);
    gctx.quadraticCurveTo(cx, cy + latY + (latY < 0 ? -5 : 5), cx + globeR, cy + latY);
    gctx.stroke();
  }
  for (const rx of [22, 48]) {
    gctx.beginPath();
    gctx.ellipse(cx, cy, rx, globeR, 0, 0, Math.PI * 2);
    gctx.stroke();
  }

  // Yellow continents / land masses (Americas, Europe, Africa, Asia, Australia)
  const drawContinent = (pts: Array<[number, number]>) => {
    gctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      const [px, py] = pts[i];
      if (i === 0) gctx.moveTo(cx + px, cy + py);
      else gctx.lineTo(cx + px, cy + py);
    }
    gctx.closePath();
    gctx.fillStyle = '#facc15';
    gctx.fill();
    gctx.lineWidth = 2.2;
    gctx.strokeStyle = '#1e3a8a';
    gctx.stroke();
    // Warm sunlit highlight strip
    gctx.save();
    gctx.clip();
    gctx.fillStyle = '#fef08a';
    gctx.fillRect(cx - globeR, cy - globeR, globeR * 2, globeR * 0.55);
    gctx.restore();
  };

  // North America
  drawContinent([
    [-64, -44],
    [-46, -54],
    [-26, -46],
    [-18, -30],
    [-25, -14],
    [-36, -6],
    [-40, 2],
    [-48, -2],
    [-58, -18],
    [-66, -30],
  ]);
  // Greenland
  drawContinent([
    [-18, -62],
    [-2, -62],
    [-5, -48],
    [-18, -50],
  ]);
  // South America
  drawContinent([
    [-34, 6],
    [-18, 12],
    [-10, 26],
    [-18, 46],
    [-26, 62],
    [-36, 54],
    [-38, 32],
    [-42, 16],
  ]);
  // Europe
  drawContinent([
    [8, -54],
    [32, -52],
    [40, -34],
    [24, -26],
    [8, -32],
    [4, -44],
  ]);
  // Africa
  drawContinent([
    [6, -20],
    [28, -22],
    [42, -6],
    [46, 12],
    [36, 36],
    [24, 52],
    [14, 44],
    [10, 22],
    [2, 4],
  ]);
  // Asia
  drawContinent([
    [34, -52],
    [62, -40],
    [70, -14],
    [56, 2],
    [42, -8],
    [34, -26],
  ]);
  // Australia
  drawContinent([
    [46, 26],
    [66, 24],
    [68, 42],
    [52, 46],
    [44, 38],
  ]);

  // Subtle glossy globe highlight
  const gloss = gctx.createRadialGradient(cx - 26, cy - 28, 2, cx - 22, cy - 24, 40);
  gloss.addColorStop(0, 'rgba(255, 255, 255, 0.34)');
  gloss.addColorStop(1, 'rgba(255, 255, 255, 0)');
  gctx.fillStyle = gloss;
  gctx.beginPath();
  gctx.arc(cx, cy, globeR, 0, Math.PI * 2);
  gctx.fill();
  gctx.restore();

  // Crisp globe outline + yellow trim ring
  gctx.beginPath();
  gctx.arc(cx, cy, globeR, 0, Math.PI * 2);
  gctx.lineWidth = 4;
  gctx.strokeStyle = '#09090b';
  gctx.stroke();
  gctx.beginPath();
  gctx.arc(cx, cy, globeR + 3, 0, Math.PI * 2);
  gctx.lineWidth = 2;
  gctx.strokeStyle = '#facc15';
  gctx.stroke();

  // "THE GREATEST" wrapped cleanly around the top and bottom arcs of the globe
  gctx.font = '900 24px Impact, "Arial Black", sans-serif';
  drawArchedEmblemText(
    gctx,
    'THE GREATEST',
    cx,
    cy,
    95,
    -Math.PI * 0.87,
    -Math.PI * 0.13,
    false
  );
  drawArchedEmblemText(
    gctx,
    'THE GREATEST',
    cx,
    cy,
    95,
    Math.PI * 0.86,
    Math.PI * 0.14,
    true
  );

  // Twin championship gold & blue stars at 9 o'clock and 3 o'clock completing the wrap
  for (const sx of [cx - 95, cx + 95]) {
    gctx.save();
    gctx.translate(sx, cy);
    gctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 10 : 4.5;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      if (i === 0) gctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else gctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    gctx.closePath();
    gctx.fillStyle = '#facc15';
    gctx.fill();
    gctx.lineWidth = 2.5;
    gctx.strokeStyle = '#1d4ed8';
    gctx.stroke();
    gctx.restore();
  }

  greatestGlobeEmblemCanvas = canvas;
  return canvas;
}

function drawSmokesGymEntrance(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  ensureStage1SmokesExteriorLoaded();
  const { viewW, laneTop } = metrics;
  const curbY = laneTop;
  // Smoke's Boxing Gym sits right on the Southside sidewalk behind Mask Up (lockCameraX = 1020)
  const gymCenterX = Math.round(1020 - cameraX + viewW * 0.5);
  if (gymCenterX < -220 || gymCenterX > viewW + 220) return;

  const sprite = stage1SmokesExteriorSprite;
  if (
    !sprite ||
    !sprite.complete ||
    sprite.naturalWidth === 0 ||
    sprite.naturalHeight === 0
  ) {
    return;
  }

  ctx.save();
  const aspect = sprite.naturalWidth / sprite.naturalHeight;
  const drawH = Math.max(106, Math.min(curbY + 4, 146));
  const drawW = Math.round(drawH * aspect);
  const drawX = gymCenterX - Math.round(drawW * 0.5);
  const drawY = curbY - drawH + 3;

  // Grounding contact shadow along the curb under Smoke's sidewalk slab
  ctx.fillStyle = 'rgba(8, 6, 14, 0.45)';
  ctx.fillRect(drawX - 4, curbY - 1, drawW + 8, 4);

  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(sprite, drawX, drawY, drawW, drawH);
  ctx.imageSmoothingEnabled = false;

  // Warm tungsten glow from the gooseneck sign lamp above "SMOKE'S BOXING GYM"
  const pulse = 0.16 + Math.sin(time * 3.1) * 0.04;
  const lx = drawX + drawW * 0.502;
  const ly = drawY + drawH * 0.285;
  const lampGlow = ctx.createRadialGradient(lx, ly, 1, lx, ly, drawW * 0.14);
  lampGlow.addColorStop(0, `rgba(254, 240, 138, ${(pulse * 1.2).toFixed(2)})`);
  lampGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
  ctx.fillStyle = lampGlow;
  ctx.beginPath();
  ctx.arc(lx, ly, drawW * 0.14, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawLaForjaGymEntrance(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  ensureStage2LaForjaExteriorLoaded();
  const { viewW, laneTop } = metrics;
  const curbY = laneTop;
  // LA FORJA Boxing Club sits prominently on the Dockside sidewalk during the final pre-gym street fight
  // (centered at world camera 975 so it frames cleanly across both Rookie Wave 4 [860] and Contender/Champion Wave 5 [1040]!)
  const gymCenterX = Math.round(975 - cameraX + viewW * 0.5);
  if (gymCenterX < -220 || gymCenterX > viewW + 220) return;

  const sprite = stage2LaForjaExteriorSprite;
  if (
    !sprite ||
    !sprite.complete ||
    sprite.naturalWidth === 0 ||
    sprite.naturalHeight === 0
  ) {
    return;
  }

  ctx.save();
  const aspect = sprite.naturalWidth / sprite.naturalHeight;
  const drawH = Math.max(114, Math.min(curbY + 6, 152));
  const drawW = Math.round(drawH * aspect);
  const drawX = gymCenterX - Math.round(drawW * 0.5);
  const drawY = curbY - drawH + 3;

  // Grounding contact shadow along the curb under the LA FORJA sidewalk slab
  ctx.fillStyle = 'rgba(8, 6, 14, 0.45)';
  ctx.fillRect(drawX - 4, curbY - 1, drawW + 8, 4);

  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(sprite, drawX, drawY, drawW, drawH);
  ctx.imageSmoothingEnabled = false;

  // Subtle warm lantern glow at the twin entry lanterns flanking the wooden double doors
  const pulse = 0.15 + Math.sin(time * 2.9 + 0.7) * 0.04;
  const lanternY = drawY + drawH * 0.705;
  for (const fracX of [0.375, 0.625]) {
    const lx = drawX + drawW * fracX;
    const lampGlow = ctx.createRadialGradient(lx, lanternY, 1, lx, lanternY, drawW * 0.09);
    lampGlow.addColorStop(0, `rgba(254, 240, 138, ${(pulse * 1.15).toFixed(2)})`);
    lampGlow.addColorStop(1, 'rgba(251, 146, 60, 0)');
    ctx.fillStyle = lampGlow;
    ctx.beginPath();
    ctx.arc(lx, lanternY, drawW * 0.09, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawHitmanGymEntrance(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  ensureStage3HitmanExteriorLoaded();
  const { viewW, laneTop } = metrics;
  const curbY = laneTop;
  // Unwarped Hitman's Gym building stands centered on the Midtown sidewalk right behind Ghost (lockCameraX = 1020)
  const gymCenterX = Math.round(1020 - cameraX + viewW * 0.5);
  if (gymCenterX < -200 || gymCenterX > viewW + 200) return;

  const sprite = stage3HitmanExteriorSprite;
  if (
    !sprite ||
    !sprite.complete ||
    sprite.naturalWidth === 0 ||
    sprite.naturalHeight === 0
  ) {
    return;
  }

  ctx.save();
  const aspect = sprite.naturalWidth / sprite.naturalHeight;
  const drawH = Math.max(122, Math.min(curbY + 6, 158));
  const drawW = Math.round(drawH * aspect);
  const drawX = gymCenterX - Math.round(drawW * 0.5);
  const drawY = curbY - drawH + 3;

  // Grounding contact shadow along the curb under the gym sidewalk slab
  ctx.fillStyle = 'rgba(8, 6, 14, 0.45)';
  ctx.fillRect(drawX - 4, curbY - 1, drawW + 8, 4);

  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(sprite, drawX, drawY, drawW, drawH);
  ctx.imageSmoothingEnabled = false;

  // Subtle warm tungsten glow from the gooseneck banner lamps & entrance sconces
  const pulse = 0.16 + Math.sin(time * 3.4) * 0.04;
  const lampY = drawY + drawH * 0.22;
  const lampOffsets = [-drawW * 0.15, drawW * 0.15];
  for (const lxOff of lampOffsets) {
    const lx = gymCenterX + lxOff;
    const lampGlow = ctx.createRadialGradient(lx, lampY, 1, lx, lampY, drawW * 0.14);
    lampGlow.addColorStop(0, `rgba(254, 240, 138, ${(pulse * 1.15).toFixed(2)})`);
    lampGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = lampGlow;
    ctx.beginPath();
    ctx.arc(lx, lampY, drawW * 0.14, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawClubSweetScienceEntrance(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  ensureStage5ClubExteriorLoaded();
  const { viewW, laneTop } = metrics;
  const curbY = laneTop;
  // Club Sweet Science storefront sits centered right behind the Twin Security Guards wave (lockCameraX = 1020)
  const clubCenterX = Math.round(1020 - cameraX + viewW * 0.5);
  if (clubCenterX < -180 || clubCenterX > viewW + 180) return;

  const readyFrames = clubSweetScienceFrames.filter(
    (img): img is HTMLImageElement =>
      !!img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0
  );
  if (readyFrames.length === 0) return;

  // Cycle smoothly through all 8 pixel-locked frames so dancers and sweeping pink/purple club lights animate inside steady windows
  const frameIdx = Math.floor(time * 6.0) % readyFrames.length;
  const sprite = readyFrames[frameIdx];

  ctx.save();
  const aspect = sprite.naturalWidth / sprite.naturalHeight;
  const drawH = Math.max(122, Math.min(curbY + 6, 162));
  const drawW = Math.round(drawH * aspect);
  const drawX = clubCenterX - Math.round(drawW * 0.5);
  const drawY = curbY - drawH + 3;

  // Soft crimson-magenta club ambience spilling around the building facade onto Velvet Avenue
  const pulse = 0.22 + Math.sin(time * 5.2) * 0.08;
  const signY = drawY + drawH * 0.44;
  const neonHalo = ctx.createRadialGradient(
    clubCenterX,
    signY,
    6,
    clubCenterX,
    signY,
    drawW * 0.62
  );
  neonHalo.addColorStop(0, `rgba(236, 72, 153, ${(pulse * 1.05).toFixed(2)})`);
  neonHalo.addColorStop(0.55, `rgba(225, 29, 72, ${(pulse * 0.42).toFixed(2)})`);
  neonHalo.addColorStop(1, 'rgba(225, 29, 72, 0)');
  ctx.fillStyle = neonHalo;
  ctx.beginPath();
  ctx.arc(clubCenterX, signY, drawW * 0.62, 0, Math.PI * 2);
  ctx.fill();

  // Grounding contact shadow along the curb under the club steps & velvet ropes
  ctx.fillStyle = 'rgba(8, 6, 14, 0.42)';
  ctx.fillRect(drawX - 4, curbY - 1, drawW + 8, 4);

  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(sprite, drawX, drawY, drawW, drawH);
  ctx.imageSmoothingEnabled = false;

  // Subtle living shimmer on the central "CLUB SWEET SCIENCE" neon sign (kept tight so windows stay crisp)
  const signGlow = ctx.createRadialGradient(
    clubCenterX,
    signY,
    2,
    clubCenterX,
    signY,
    drawW * 0.22
  );
  signGlow.addColorStop(0, `rgba(255, 228, 230, ${(pulse * 0.45).toFixed(2)})`);
  signGlow.addColorStop(1, 'rgba(251, 113, 133, 0)');
  ctx.fillStyle = signGlow;
  ctx.beginPath();
  ctx.arc(clubCenterX, signY, drawW * 0.22, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawLouisvilleColiseumEntrance(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  ensureStage8ColiseumSpritesLoaded();
  const { viewW, laneTop } = metrics;
  const curbY = laneTop;
  // Grand stone Coliseum archway rising on the right end of Louisville Square after Coach
  const archCenterX = Math.round(1258 - cameraX * 0.94 + viewW * 0.24);
  if (archCenterX < -150 || archCenterX > viewW + 170) return;

  ctx.save();
  const wallW = 148;
  const wallH = Math.max(76, Math.min(curbY - 8, 108));
  const wallL = archCenterX - Math.round(wallW * 0.5);
  const wallTop = curbY - wallH;

  // Stadium floodlight beams rising from inside the open-top Coliseum behind the facade
  for (let b = -1; b <= 1; b++) {
    const bx = archCenterX + b * 40;
    const sway = Math.sin(time * 0.9 + b * 1.4) * 14;
    ctx.fillStyle = 'rgba(254, 240, 138, 0.14)';
    ctx.beginPath();
    ctx.moveTo(bx - 6, wallTop + 6);
    ctx.lineTo(bx + 6, wallTop + 6);
    ctx.lineTo(bx + sway + 24, 0);
    ctx.lineTo(bx + sway - 16, 0);
    ctx.closePath();
    ctx.fill();
  }

  // Render the custom illustrated "THE GREATEST" Coliseum sprite when loaded
  if (
    coliseumExteriorSprite &&
    coliseumExteriorSprite.complete &&
    coliseumExteriorSprite.naturalWidth > 0 &&
    coliseumExteriorSprite.naturalHeight > 0
  ) {
    const aspect =
      coliseumExteriorSprite.naturalWidth / coliseumExteriorSprite.naturalHeight;
    const drawH = Math.max(96, Math.min(curbY + 2, 138));
    const drawW = Math.round(drawH * aspect);
    const drawX = archCenterX - Math.round(drawW * 0.5);
    const drawY = curbY - drawH + 4;

    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(coliseumExteriorSprite, drawX, drawY, drawW, drawH);
    ctx.imageSmoothingEnabled = false;

    // Subtle living golden pulse inside the main Coliseum archway & flaming braziers
    const pulse = 0.22 + Math.sin(time * 4.2) * 0.08;
    const archGlowY = drawY + drawH * 0.54;
    const archGlow = ctx.createRadialGradient(
      archCenterX,
      archGlowY,
      2,
      archCenterX,
      archGlowY,
      drawW * 0.18
    );
    archGlow.addColorStop(0, `rgba(254, 240, 138, ${pulse.toFixed(2)})`);
    archGlow.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = archGlow;
    ctx.beginPath();
    ctx.arc(archCenterX, archGlowY, drawW * 0.18, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    return;
  }

  // Classical travertine Coliseum exterior stone facade (instant fallback while loading)
  ctx.fillStyle = '#09090b';
  ctx.fillRect(wallL - 2, wallTop - 2, wallW + 4, wallH + 3);
  const stoneGrad = ctx.createLinearGradient(0, wallTop, 0, curbY);
  stoneGrad.addColorStop(0, '#e2d4b7');
  stoneGrad.addColorStop(0.55, '#c4b18e');
  stoneGrad.addColorStop(1, '#8c7a5b');
  ctx.fillStyle = stoneGrad;
  ctx.fillRect(wallL, wallTop, wallW, wallH);

  // Horizontal stone courses & upper classical parapet arches
  ctx.fillStyle = 'rgba(9, 9, 11, 0.28)';
  for (let sy = wallTop + 12; sy < curbY; sy += 12) {
    ctx.fillRect(wallL, sy, wallW, 1);
  }
  // Upper row of open-air Roman arches along the parapet
  for (let i = 0; i < 6; i++) {
    const ax = wallL + 10 + i * 22;
    const ay = wallTop + 14;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(ax, ay + 4, 14, 15);
    ctx.beginPath();
    ctx.arc(ax + 7, ay + 4, 7, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = '#09090b';
    ctx.lineWidth = 1;
    ctx.strokeRect(ax, ay + 4, 14, 15);
  }

  // Royal Blue & Championship Yellow cornice sign: "COLISEUM"
  const signW = 92;
  const signH = 15;
  const signX = archCenterX - Math.round(signW / 2);
  const signY = wallTop + 34;
  ctx.fillStyle = '#09090b';
  ctx.fillRect(signX - 2, signY - 2, signW + 4, signH + 4);
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(signX, signY, signW, signH);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(signX, signY, signW, 2);
  ctx.fillRect(signX, signY + signH - 2, signW, 2);
  ctx.font = 'bold 7px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#09090b';
  ctx.fillText('COLISEUM', archCenterX + 1, signY + 11);
  ctx.fillStyle = '#fef08a';
  ctx.fillText('COLISEUM', archCenterX, signY + 10);

  // Grand glowing arched stadium tunnel doorway inviting Under Dog inside
  const doorW = 46;
  const doorH = Math.min(44, curbY - (signY + signH + 4));
  const doorL = archCenterX - Math.round(doorW / 2);
  const doorTop = curbY - doorH;
  ctx.fillStyle = '#09090b';
  ctx.beginPath();
  ctx.moveTo(doorL - 2, curbY);
  ctx.lineTo(doorL - 2, doorTop + 16);
  ctx.arc(archCenterX, doorTop + 16, doorW / 2 + 2, Math.PI, 0);
  ctx.lineTo(doorL + doorW + 2, curbY);
  ctx.closePath();
  ctx.fill();

  const glowPulse = 0.72 + Math.sin(time * 4) * 0.14;
  const doorGrad = ctx.createLinearGradient(0, doorTop, 0, curbY);
  doorGrad.addColorStop(0, `rgba(250, 204, 21, ${glowPulse.toFixed(2)})`);
  doorGrad.addColorStop(0.55, 'rgba(37, 99, 235, 0.75)');
  doorGrad.addColorStop(1, 'rgba(15, 23, 42, 0.94)');
  ctx.fillStyle = doorGrad;
  ctx.beginPath();
  ctx.moveTo(doorL, curbY);
  ctx.lineTo(doorL, doorTop + 16);
  ctx.arc(archCenterX, doorTop + 16, doorW / 2, Math.PI, 0);
  ctx.lineTo(doorL + doorW, curbY);
  ctx.closePath();
  ctx.fill();

  // Flanking Blue & Yellow championship banners hanging beside the stone columns
  for (const bx of [doorL - 18, doorL + doorW + 6]) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(bx - 1, signY + 16, 13, 30);
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(bx, signY + 17, 11, 28);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(bx + 2, signY + 17, 7, 2);
    ctx.fillRect(bx + 2, signY + 41, 7, 2);
    ctx.fillRect(bx + 4, signY + 25, 3, 10);
  }
  ctx.restore();
}

function drawColiseumInteriorBackdrop(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  metrics: ViewportMetrics
): void {
  ensureStage8ColiseumSpritesLoaded();
  const { viewW, laneTop } = metrics;
  const curbY = laneTop;
  const cx = Math.round(viewW * 0.5);
  const parallax = Math.round((cameraX - STAGE8_COLISEUM_CAMERA_THRESHOLD) * 0.08);
  const rimBaseY = Math.max(26, Math.round(curbY * 0.34));

  // If the 4-step animated Coliseum cheering crowd sprite frames are loaded, render them full-width!
  const crowdFrameIdx = Math.floor(time * 5.2) % 4;
  const crowdFrame =
    coliseumCrowdFrames[crowdFrameIdx] ??
    coliseumCrowdFrames.find((f) => f !== null) ??
    null;
  if (crowdFrame) {
    ctx.save();
    ctx.fillStyle = '#070b14';
    ctx.fillRect(0, 0, viewW, curbY + 8);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    // Slight panoramic overscan with subtle parallax so the Coliseum bowl feels expansive & alive
    const padX = 12;
    const shiftX = Math.max(-padX, Math.min(padX, -parallax));
    ctx.drawImage(
      crowdFrame,
      -padX + shiftX,
      0,
      viewW + padX * 2,
      curbY + 8
    );
    ctx.imageSmoothingEnabled = false;

    // Sparkling camera flashes popping across the packed animated Coliseum crowd!
    for (let f = 0; f < 8; f++) {
      const cycle = (time * 1.9 + f * 0.73) % 1;
      if (cycle < 0.14) {
        const fx = Math.round((((f * 97 + Math.floor(time * 2) * 43) % (viewW - 24)) + 12));
        const fy = Math.round(
          curbY * 0.28 + ((f * 29 + Math.floor(time) * 13) % Math.max(16, Math.round(curbY * 0.5)))
        );
        const alpha = (1 - cycle / 0.14) * 0.92;
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
        ctx.fillRect(fx - 3, fy, 7, 1);
        ctx.fillRect(fx, fy - 3, 1, 7);
        ctx.fillStyle = `rgba(254, 240, 138, ${(alpha * 0.75).toFixed(2)})`;
        ctx.fillRect(fx - 1, fy - 1, 3, 3);
      }
    }
    ctx.restore();
    return;
  }

  ctx.save();

  // 1) Wide OPEN-TOP Evening / Golden-Dusk Sky directly overhead
  const skyGrad = ctx.createLinearGradient(0, 0, 0, rimBaseY + 28);
  skyGrad.addColorStop(0, '#07132c');
  skyGrad.addColorStop(0.42, '#13326b');
  skyGrad.addColorStop(0.78, '#2957a4');
  skyGrad.addColorStop(1, '#d97706');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, viewW, curbY);

  // Twinkling twilight stars high in the open-top Coliseum sky
  for (let s = 0; s < 22; s++) {
    const sx = ((s * 67 + 19 - parallax) % viewW + viewW) % viewW;
    const sy = 3 + ((s * 17) % Math.max(10, rimBaseY - 8));
    const tw = 0.35 + Math.sin(time * 2.8 + s * 1.9) * 0.4;
    ctx.fillStyle = `rgba(254, 249, 195, ${Math.max(0.12, tw).toFixed(2)})`;
    ctx.fillRect(sx, sy, s % 4 === 0 ? 2 : 1, 1);
  }

  // Soft evening clouds drifting across the open sky above the coliseum rim
  ctx.fillStyle = 'rgba(253, 224, 171, 0.16)';
  for (let c = 0; c < 4; c++) {
    const cloudX = (((c * 130 + Math.floor(time * 3.5)) % (viewW + 100)) - 50);
    const cloudY = 12 + (c % 2) * 9;
    ctx.beginPath();
    ctx.ellipse(cloudX, cloudY, 26 + (c % 2) * 10, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2) Towering Open-Air Stadium Floodlight Stanchions & Sweeping Light Beams
  const towerPositions = [
    { x: Math.round(viewW * 0.11), y: rimBaseY - 12, beamDx: 68 },
    { x: Math.round(viewW * 0.31), y: rimBaseY - 4, beamDx: 28 },
    { x: Math.round(viewW * 0.69), y: rimBaseY - 4, beamDx: -28 },
    { x: Math.round(viewW * 0.89), y: rimBaseY - 12, beamDx: -68 },
  ];
  for (let ti = 0; ti < towerPositions.length; ti++) {
    const t = towerPositions[ti];
    const tx = t.x - Math.round(parallax * 0.4);
    const ty = Math.max(5, t.y - 12);
    // Volumetric floodlight cone shining down onto the ring
    const beamGrad = ctx.createLinearGradient(tx, ty, tx + t.beamDx, curbY + 12);
    beamGrad.addColorStop(0, 'rgba(254, 249, 195, 0.28)');
    beamGrad.addColorStop(0.55, 'rgba(191, 219, 254, 0.09)');
    beamGrad.addColorStop(1, 'rgba(254, 249, 195, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(tx - 6, ty + 4);
    ctx.lineTo(tx + 6, ty + 4);
    ctx.lineTo(tx + t.beamDx + 42, curbY + 8);
    ctx.lineTo(tx + t.beamDx - 42, curbY + 8);
    ctx.closePath();
    ctx.fill();

    // Steel tower mast & glowing light bank
    ctx.fillStyle = '#09090b';
    ctx.fillRect(tx - 2, ty + 5, 4, 22);
    ctx.fillStyle = '#475569';
    ctx.fillRect(tx - 1, ty + 5, 2, 21);
    ctx.fillStyle = '#09090b';
    ctx.fillRect(tx - 9, ty - 1, 18, 8);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(tx - 8, ty, 16, 6);
    for (let bx = -6; bx <= 4; bx += 4) {
      ctx.fillStyle = '#fef9c3';
      ctx.fillRect(tx + bx, ty + 1, 3, 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(tx + bx, ty + 3, 3, 2);
    }
  }

  // Helper for curved Coliseum bowl y-profile (higher on left/right edges, sweeping lower in center)
  const bowlCurveY = (x: number, centerY: number, lift: number): number => {
    const norm = (x - cx) / Math.max(1, viewW * 0.5);
    return centerY - lift * norm * norm;
  };

  // 3) Monumental Classical Open-Top Coliseum Upper Stone Wall & Arched Colonnade
  const upperRimLift = Math.min(20, Math.round(curbY * 0.14));
  const upperWallTop = rimBaseY + 8;
  const upperWallBot = Math.round(curbY * 0.52);

  // Fill curved limestone Coliseum upper rim
  ctx.beginPath();
  ctx.moveTo(0, curbY);
  for (let x = 0; x <= viewW; x += 8) {
    ctx.lineTo(x, bowlCurveY(x, upperWallTop, upperRimLift));
  }
  ctx.lineTo(viewW, curbY);
  ctx.closePath();
  const rimGrad = ctx.createLinearGradient(0, upperWallTop - upperRimLift, 0, curbY);
  rimGrad.addColorStop(0, '#d6c6a5');
  rimGrad.addColorStop(0.28, '#9f8b69');
  rimGrad.addColorStop(0.55, '#3b332b');
  rimGrad.addColorStop(1, '#171c2b');
  ctx.fillStyle = rimGrad;
  ctx.fill();

  // Crisp dark comic outline along the open-top parapet cornice
  ctx.strokeStyle = '#09090b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = 0; x <= viewW; x += 8) {
    const ry = bowlCurveY(x, upperWallTop, upperRimLift);
    if (x === 0) ctx.moveTo(x, ry);
    else ctx.lineTo(x, ry);
  }
  ctx.stroke();

  // Roman-style arched gallery openings along the upper Coliseum rim
  const archStep = 22;
  for (let ax = 6 - (parallax % archStep); ax < viewW; ax += archStep) {
    const ay = Math.round(bowlCurveY(ax + 7, upperWallTop, upperRimLift)) + 4;
    const archH = Math.max(9, Math.round((upperWallBot - upperWallTop) * 0.56));
    ctx.fillStyle = '#0f1d3a';
    ctx.fillRect(ax + 1, ay + 4, 12, archH);
    ctx.beginPath();
    ctx.arc(ax + 7, ay + 4, 6, Math.PI, 0);
    ctx.fill();
    // Warm sunlit keystone highlight on arch edge
    ctx.strokeStyle = '#f3e7ce';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(ax + 7, ay + 4, 6, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  }

  // Fluttering Blue & Yellow Championship Pennants along the open-top rim
  for (let i = 0; i < 11; i++) {
    const fx = Math.round(((i + 0.5) / 11) * viewW);
    const fy = Math.round(bowlCurveY(fx, upperWallTop, upperRimLift));
    const wave = Math.round(Math.sin(time * 5.2 + i * 0.9) * 2);
    ctx.fillStyle = '#09090b';
    ctx.fillRect(fx, fy - 11, 1, 11);
    ctx.fillStyle = i % 2 === 0 ? '#2563eb' : '#facc15';
    ctx.beginPath();
    ctx.moveTo(fx + 1, fy - 11);
    ctx.lineTo(fx + 11, fy - 9 + wave);
    ctx.lineTo(fx + 1, fy - 6);
    ctx.closePath();
    ctx.fill();
  }

  // 4) Three Curved Coliseum Seating Tiers Packed with Animated Cheering Crowd!
  const crowdColors = [
    '#2563eb',
    '#facc15',
    '#f8fafc',
    '#3b82f6',
    '#fde047',
    '#ef4444',
    '#38bdf8',
    '#fb923c',
    '#eab308',
    '#e2e8f0',
  ];
  const skinTones = ['#f3c6a5', '#d99b66', '#9b643b', '#6d4123', '#f5d0b5'];

  const drawTierCrowd = (
    tierTopCenter: number,
    tierBotCenter: number,
    lift: number,
    rows: number,
    seatStep: number,
    seedOffset: number,
    personScale: number
  ) => {
    // Tier dark bowl backdrop
    ctx.beginPath();
    for (let x = 0; x <= viewW; x += 8) {
      const y = bowlCurveY(x, tierTopCenter, lift);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    for (let x = viewW; x >= 0; x -= 8) {
      ctx.lineTo(x, bowlCurveY(x, tierBotCenter, lift * 0.65));
    }
    ctx.closePath();
    ctx.fillStyle = '#151c2e';
    ctx.fill();

    // Stadium concrete radial staircases dividing sections
    ctx.fillStyle = 'rgba(214, 198, 165, 0.32)';
    for (const frac of [0.16, 0.36, 0.64, 0.84]) {
      const sxTop = Math.round(viewW * frac);
      const sxBot = Math.round(cx + (sxTop - cx) * 0.86);
      const syTop = Math.round(bowlCurveY(sxTop, tierTopCenter, lift));
      const syBot = Math.round(bowlCurveY(sxBot, tierBotCenter, lift * 0.65));
      ctx.beginPath();
      ctx.moveTo(sxTop - 2, syTop);
      ctx.lineTo(sxTop + 2, syTop);
      ctx.lineTo(sxBot + 3, syBot);
      ctx.lineTo(sxBot - 3, syBot);
      ctx.closePath();
      ctx.fill();
    }

    // Animated cheering spectators filling every row
    for (let r = 0; r < rows; r++) {
      const fracY = (r + 0.6) / rows;
      const rowCenterY = tierTopCenter + (tierBotCenter - tierTopCenter) * fracY;
      const rowLift = lift * (1 - fracY * 0.35);
      const rowOffset = (r % 2) * Math.round(seatStep * 0.5);

      for (let x = rowOffset; x < viewW + seatStep; x += seatStep) {
        const idx = Math.abs(Math.round(x * 3 + r * 31 + seedOffset));
        // Skip tiny staircase strips so rows read cleanly as stadium sections
        const normX = x / Math.max(1, viewW);
        if (
          Math.abs(normX - 0.16) < 0.012 ||
          Math.abs(normX - 0.36) < 0.012 ||
          Math.abs(normX - 0.64) < 0.012 ||
          Math.abs(normX - 0.84) < 0.012
        ) {
          continue;
        }
        const baseY = bowlCurveY(x, rowCenterY, rowLift);
        // Living cheering bounce + rolling stadium wave across the coliseum!
        const waveBoost = Math.max(
          0,
          Math.sin(time * 2.6 - normX * 6.5) * 1.4
        );
        const hop =
          Math.abs(Math.sin(time * (4.5 + (idx % 4) * 0.9) + idx * 0.7)) *
            (1.6 + waveBoost) *
            personScale;
        const py = Math.round(baseY - hop);
        const shirt = crowdColors[idx % crowdColors.length];
        const skin = skinTones[(idx >> 2) % skinTones.length];
        const w = Math.max(3, Math.round(4 * personScale));
        const h = Math.max(3, Math.round(4 * personScale));
        const headR = Math.max(1, Math.round(1.6 * personScale));

        // Shirt torso
        ctx.fillStyle = shirt;
        ctx.fillRect(Math.round(x - w * 0.5), py, w, h);
        // Head
        ctx.fillStyle = skin;
        ctx.fillRect(Math.round(x - headR), py - Math.max(2, Math.round(2.4 * personScale)), headR * 2, Math.max(2, Math.round(2.2 * personScale)));
        // Raised cheering arms pumping in the air!
        if ((idx + Math.floor(time * 5 + r)) % 3 !== 0) {
          ctx.fillStyle = skin;
          const armH = Math.max(2, Math.round(3.2 * personScale));
          ctx.fillRect(Math.round(x - w * 0.5 - 1), py - armH + 1, 1, armH);
          ctx.fillRect(Math.round(x + w * 0.5), py - armH + 1, 1, armH);
        }
        // Occasional yellow/white cheering pennant/sign held high
        if (idx % 29 === 0) {
          ctx.fillStyle = idx % 2 === 0 ? '#facc15' : '#f8fafc';
          ctx.fillRect(Math.round(x - 3), py - Math.round(6 * personScale), 6, 3);
        }
      }
    }
  };

  // Upper Deck Crowd
  const midFasciaY = Math.round(curbY * 0.66);
  const lowerFasciaY = Math.round(curbY * 0.85);
  drawTierCrowd(upperWallBot - 2, midFasciaY - 2, upperRimLift * 0.72, 4, 6, 17, 0.85);

  // Curved Royal Blue & Championship Yellow Stadium Fascia Ribbon separating Upper & Mid Decks
  const drawFasciaRibbon = (centerY: number, lift: number, thick: number, showTitle: boolean) => {
    ctx.beginPath();
    for (let x = 0; x <= viewW; x += 8) {
      const y = bowlCurveY(x, centerY, lift);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    for (let x = viewW; x >= 0; x -= 8) {
      ctx.lineTo(x, bowlCurveY(x, centerY + thick, lift));
    }
    ctx.closePath();
    ctx.fillStyle = '#1d4ed8';
    ctx.fill();
    ctx.strokeStyle = '#09090b';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Bright Championship Yellow top & bottom fascia trim
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let x = 0; x <= viewW; x += 8) {
      const y = bowlCurveY(x, centerY + 1, lift);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    if (showTitle) {
      ctx.font = 'bold 5px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fef08a';
      ctx.fillText('★ COLISEUM · THE GREATEST ★', cx, centerY + thick - 2);
    }
  };

  drawFasciaRibbon(midFasciaY - 3, upperRimLift * 0.52, 9, true);

  // Mid & Lower Ringside Bowl Crowd (bigger, closer cheering fans!)
  drawTierCrowd(midFasciaY + 6, lowerFasciaY - 2, upperRimLift * 0.4, 4, 7, 113, 1.05);
  drawFasciaRibbon(lowerFasciaY - 2, upperRimLift * 0.22, 5, false);
  drawTierCrowd(lowerFasciaY + 3, curbY + 1, upperRimLift * 0.14, 2, 9, 251, 1.25);

  // 5) Sparkling Camera Flashes popping across the packed Coliseum crowd!
  for (let f = 0; f < 9; f++) {
    const cycle = (time * 1.9 + f * 0.73) % 1;
    if (cycle < 0.14) {
      const fx = Math.round((((f * 97 + Math.floor(time * 2) * 43) % (viewW - 24)) + 12));
      const fy = Math.round(
        upperWallBot + ((f * 29 + Math.floor(time) * 13) % Math.max(16, curbY - upperWallBot - 6))
      );
      const alpha = (1 - cycle / 0.14) * 0.95;
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
      ctx.fillRect(fx - 3, fy, 7, 1);
      ctx.fillRect(fx, fy - 3, 1, 7);
      ctx.fillStyle = `rgba(254, 240, 138, ${(alpha * 0.75).toFixed(2)})`;
      ctx.fillRect(fx - 1, fy - 1, 3, 3);
    }
  }

  ctx.restore();
}

export function renderStage7RingForeground(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  metrics: ViewportMetrics
): void {
  if (cameraX < STAGE8_COLISEUM_CAMERA_THRESHOLD) return;
  ensureStage8ColiseumSpritesLoaded();
  const { viewW, laneTop, laneHeight } = metrics;
  const ringLeftSX = STAGE7_RING_LEFT - Math.floor(cameraX);
  const ringRightSX = STAGE7_RING_RIGHT - Math.floor(cameraX);
  if (ringRightSX < -20 || ringLeftSX > viewW + 20) return;

  // Draw the custom illustrated front ropes, vertical white straps, corner posts, and blue/gold skirt
  // directly over fighters' legs/feet using the exact shared Coliseum ring rectangle!
  if (coliseumRingFrontSprite) {
    const rect = getColiseumRingRect(ringLeftSX, ringRightSX, metrics);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(
      coliseumRingFrontSprite,
      2,
      2,
      coliseumRingFrontSprite.width - 4,
      coliseumRingFrontSprite.height - 4,
      rect.x,
      rect.y,
      rect.w,
      rect.h
    );
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
    return;
  }

  const frontLeft = ringLeftSX - 2;
  const frontRight = ringRightSX + 2;
  const frontY = laneTop + laneHeight - 10;
  // 4 Championship Coliseum Ropes: alternating Royal Blue & Championship Yellow!
  const ropeOffsets = [29, 22, 15, 8];
  const ropeColors = ['#2563eb', '#facc15', '#2563eb', '#facc15'];
  const ropeHighlights = ['#60a5fa', '#fef08a', '#60a5fa', '#fef08a'];

  ctx.save();
  // Front 4 horizontal blue & yellow boxing ropes spanning across the Coliseum ring
  for (let i = 0; i < ropeOffsets.length; i++) {
    const ry = frontY - ropeOffsets[i];
    ctx.globalAlpha = 0.94;
    ctx.fillStyle = '#09090b';
    ctx.fillRect(frontLeft + 2, ry - 1, frontRight - frontLeft - 4, 3.5);
    ctx.fillStyle = ropeColors[i];
    ctx.fillRect(frontLeft + 2, ry, frontRight - frontLeft - 4, 1.8);
    ctx.fillStyle = ropeHighlights[i];
    ctx.fillRect(frontLeft + 4, ry, frontRight - frontLeft - 8, 0.7);
  }
  ctx.globalAlpha = 1;

  // Front padded corner posts & turnbuckles (Blue left corner, Yellow right corner)
  const corners = [
    {
      x: frontLeft - 2,
      pad: '#1d4ed8',
      hi: '#60a5fa',
      dark: '#1e3a8a',
      cap: '#facc15',
      side: 1,
    },
    {
      x: frontRight - 7,
      pad: '#eab308',
      hi: '#fef08a',
      dark: '#a16207',
      cap: '#2563eb',
      side: -1,
    },
  ];
  for (const c of corners) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(c.x - 1, frontY - 35, 11, 41);
    ctx.fillStyle = '#475569';
    ctx.fillRect(c.x + 1, frontY - 34, 7, 39);
    ctx.fillStyle = c.cap;
    ctx.fillRect(c.x, frontY - 34, 9, 3);
    ctx.fillStyle = c.pad;
    ctx.fillRect(c.x, frontY - 31, 9, 25);
    ctx.fillStyle = c.hi;
    ctx.fillRect(c.x + 1, frontY - 30, 2, 23);
    ctx.fillStyle = c.dark;
    ctx.fillRect(c.x + 7, frontY - 30, 2, 23);
    ctx.fillStyle = '#09090b';
    ctx.fillRect(c.x, frontY - 23, 9, 1);
    ctx.fillRect(c.x, frontY - 15, 9, 1);
    ctx.fillStyle = '#e2e8f0';
    for (const ro of ropeOffsets) {
      ctx.fillRect(c.side > 0 ? c.x + 9 : c.x - 3, frontY - ro, 3, 2);
    }
  }
  ctx.restore();
}

function renderComicStageBackground(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  stageNum: number,
  skyTop: string,
  skyMid: string,
  skyTint: string,
  metrics: ViewportMetrics,
  useChampRooftop = false,
  penthouseCheerMood: PenthouseCheerMood = 'cheering',
  showChampGirlfriend = true
): void {
  const { viewW, viewH, laneTop, laneHeight } = metrics;
  const patterns = getComicPatterns(ctx);
  const cfg = STAGE_COMIC_CONFIGS[stageNum] ?? STAGE_COMIC_CONFIGS[1];

  const curbY = laneTop;
  const isSmokesGym =
    stageNum === 1 && cameraX >= STAGE1_GYM_CAMERA_THRESHOLD;
  const isStoneHandsGym =
    stageNum === 2 && cameraX >= STAGE2_GYM_CAMERA_THRESHOLD;
  const isHitmanGym =
    stageNum === 3 && cameraX >= STAGE3_GYM_CAMERA_THRESHOLD;
  const isAsianMarketStage = stageNum === 4;
  const isPopManGym =
    isAsianMarketStage && cameraX >= STAGE4_GYM_CAMERA_THRESHOLD;
  const isSweetScienceGym =
    stageNum === 5 && cameraX >= STAGE5_GYM_CAMERA_THRESHOLD;
  const isSuburbanStage = stageNum === 7;
  const isBackyardStage =
    isSuburbanStage && cameraX >= STAGE7_BACKYARD_CAMERA_THRESHOLD;
  const isLouisvilleStage = stageNum === 8;
  const isColiseumArena =
    isLouisvilleStage && cameraX >= STAGE8_COLISEUM_CAMERA_THRESHOLD;
  const isNycStage = stageNum === 9;
  const stage8Zone = isNycStage ? getStage8Zone(cameraX) : null;
  const isCarnivalStage = stageNum === 6;
  const isInsideTent = isCarnivalStage && cameraX >= STAGE6_TENT_CAMERA_THRESHOLD;
  const isFullBackdrop = isNycStage || isCarnivalStage || isSuburbanStage;

  const isDedicatedArenaView =
    isSmokesGym ||
    isStoneHandsGym ||
    isHitmanGym ||
    isPopManGym ||
    isSweetScienceGym ||
    isInsideTent ||
    isBackyardStage ||
    isColiseumArena ||
    stage8Zone === 'nyc_rooftop';

  if (isDedicatedArenaView) {
    preloadStageBackground(stageNum, 'arena');
  } else {
    ensureStageAssetsLoaded(stageNum);
  }

  if (
    stage8Zone === 'subway_stairs' &&
    drawStage9SubwayStairsScene(ctx, cameraX, time, metrics)
  ) {
    return;
  }

  const bldgAsset = isInsideTent
    ? stage6TentAsset
    : isBackyardStage
    ? stage7BackyardAsset
    : stage8Zone === 'nyc_rooftop'
    ? stage8RooftopAsset
    : stage8Zone === 'skyscraper_hall'
    ? stage8SkyscraperAsset
    : stage8Zone === 'subway_stairs'
    ? stage8StairsAsset
    : stage8Zone === 'subway_station'
    ? stage8StationAsset
    : stageBuildingAssets[stageNum] ?? stageBuildingAssets[1];
  const activeCropX = isInsideTent
    ? 0.14
    : isBackyardStage
    ? 0
    : stage8Zone === 'subway_station'
    ? 0
    : stage8Zone === 'subway_stairs'
    ? 0
    : cfg.cropX;
  const activeCropY = isBackyardStage
    ? 0.06
    : stage8Zone === 'subway_station'
    ? 0
    : cfg.cropY;
  const activeCropW = isInsideTent
    ? 0.72
    : isBackyardStage
    ? 1
    : stage8Zone === 'subway_station'
    ? 1
    : stage8Zone === 'subway_stairs'
    ? 1
    : cfg.cropW;
  const activeCropH = isInsideTent
    ? 0.77
    : isBackyardStage
    ? 0.75
    : stage8Zone === 'nyc_rooftop'
    ? 0.66
    : stage8Zone === 'skyscraper_hall'
    ? 0.78
    : stage8Zone === 'subway_stairs'
    ? 0.64
    : stage8Zone === 'subway_station'
    ? 1
    : cfg.cropH;

  // Base comic slate backing
  ctx.fillStyle =
    isSmokesGym
      ? '#16100c'
      : isStoneHandsGym
      ? '#1c130d'
      : isHitmanGym
      ? '#140d0c'
      : isPopManGym
      ? '#141118'
      : isSweetScienceGym
      ? '#0b0612'
      : isColiseumArena
      ? '#07132c'
      : stage8Zone === 'nyc_rooftop'
      ? '#060a16'
      : stage8Zone === 'skyscraper_hall'
      ? '#0b0e18'
      : stage8Zone === 'subway_stairs' || stage8Zone === 'subway_station'
      ? '#081112'
      : isNycStage
      ? '#0c0d14'
      : isInsideTent
      ? '#11080a'
      : isCarnivalStage
      ? '#070912'
      : '#14171f';
  ctx.fillRect(0, 0, viewW, viewH);

  // =========================================================================
  // LAYER 1 (0.14x Parallax): Sky / Night Skyline / Underground Ceiling / Gym
  // =========================================================================
  const isPenthouseArena = isNycStage && stage8Zone === 'nyc_rooftop';
  const isCarnivalMidway = isCarnivalStage && !isInsideTent;
  if (isSmokesGym) {
    drawSmokesGymInteriorBackdrop(ctx, cameraX, time, metrics);
  } else if (isStoneHandsGym) {
    drawStoneHandsGymInteriorBackdrop(ctx, cameraX, time, metrics);
  } else if (isHitmanGym) {
    drawHitmanGymInteriorBackdrop(ctx, cameraX, time, metrics);
  } else if (isPopManGym) {
    drawPopManGymInteriorBackdrop(ctx, cameraX, time, metrics);
  } else if (isSweetScienceGym) {
    drawSweetScienceGymInteriorBackdrop(ctx, cameraX, time, metrics);
  } else if (isColiseumArena) {
    drawColiseumInteriorBackdrop(ctx, cameraX, time, metrics);
  } else if (isNycStage && useChampRooftop) {
    drawChampRooftopBackdrop(
      ctx,
      cameraX,
      time,
      metrics,
      penthouseCheerMood,
      showChampGirlfriend
    );
    return;
  } else if (isPenthouseArena) {
    drawPenthouseInteriorBackdrop(ctx, cameraX, time, metrics);
  } else if (isInsideTent) {
    drawCarnivalTentInteriorBackdrop(ctx, cameraX, time, metrics);
  } else if (isCarnivalMidway) {
    drawCarnivalMidwayBackdrop(ctx, cameraX, time, metrics);
  } else if (isNycStage) {
    const ceilGrad = ctx.createLinearGradient(0, 0, 0, curbY);
    if (stage8Zone === 'skyscraper_hall') {
      ceilGrad.addColorStop(0, '#090d1a');
      ceilGrad.addColorStop(1, '#1b233a');
    } else if (stage8Zone === 'subway_stairs' || stage8Zone === 'subway_station') {
      ceilGrad.addColorStop(0, '#071210');
      ceilGrad.addColorStop(1, '#132420');
    } else {
      ceilGrad.addColorStop(0, '#0b0c12');
      ceilGrad.addColorStop(1, '#1b1d26');
    }
    ctx.fillStyle = ceilGrad;
    ctx.fillRect(0, 0, viewW, curbY);
  } else {
    let drewSkyImage = false;
    if (sharedSkyAsset.loaded && isDrawableImage(sharedSkyAsset.img)) {
      ctx.save();
      try {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        const skySrcW = sharedSkyAsset.img.naturalWidth;
        const skySrcH = sharedSkyAsset.img.naturalHeight;
        const skyDrawH = curbY + 10;
        const skyDrawW = Math.max(viewW, Math.round(skyDrawH * (skySrcW / skySrcH)));
        const skyScroll = Math.floor(cameraX * 0.14);
        const startSky = Math.floor(skyScroll / skyDrawW) - 1;
        const endSky = startSky + Math.ceil(viewW / skyDrawW) + 2;
        for (let s = startSky; s <= endSky; s++) {
          const sx = s * skyDrawW - skyScroll;
          ctx.drawImage(
            sharedSkyAsset.img,
            0,
            0,
            skySrcW,
            skySrcH,
            sx,
            0,
            skyDrawW,
            skyDrawH
          );
        }
        drewSkyImage = true;
      } catch {
        sharedSkyAsset.loaded = false;
        sharedSkyAsset.img = null;
        sharedSkyAsset.retryAt = Date.now() + 4000;
      } finally {
        ctx.restore();
        ctx.imageSmoothingEnabled = false;
      }
    }
    if (!drewSkyImage) {
      drawDitheredSky(ctx, viewW, curbY, skyTop, skyMid, skyTint);
      drawDistantSkyline(ctx, cameraX, viewW, curbY - 6);
    }
  }

  if (!isSmokesGym && !isStoneHandsGym && !isHitmanGym && !isPopManGym && !isSweetScienceGym && !isColiseumArena && !isPenthouseArena && !isInsideTent && !isCarnivalMidway) {
    ctx.fillStyle = cfg.roadTint;
    ctx.fillRect(0, 0, viewW, curbY);
    if (patterns.halftoneWarm) {
      ctx.fillStyle = patterns.halftoneWarm;
      ctx.fillRect(0, 0, viewW, curbY);
    }
  }

  // =========================================================================
  // LAYER 2 (0.48x Parallax): Comic Street Buildings, Dark Carnival / Tent, OR Strip Club
  // =========================================================================
  const isSubwayCutaway = stage8Zone === 'subway_car';
  const cutawayFloorTopY = curbY + Math.round(laneHeight * 0.23);
  const bldgLayerH = isSubwayCutaway
    ? cutawayFloorTopY
    : isFullBackdrop
    ? curbY
    : Math.min(curbY, Math.max(88, Math.round(curbY * 0.88)));
  const bldgTop = isSubwayCutaway ? 0 : curbY - bldgLayerH;
  let backyardDrawX = 0;
  let backyardDrawW = viewW;
  let drewBldgImage = isSmokesGym || isStoneHandsGym || isHitmanGym || isPopManGym || isSweetScienceGym || isColiseumArena || isPenthouseArena || isInsideTent || isCarnivalMidway;
  const useMultiBuildingPanels =
    !isInsideTent &&
    !isBackyardStage &&
    !isNycStage &&
    !isCarnivalStage &&
    Boolean(cfg.panels && cfg.panels.length > 0);
  const multiPanelsReady =
    useMultiBuildingPanels &&
    Boolean(
      cfg.panels?.some(
        (p) =>
          stageBuildingUrlAssets[p.url]?.loaded &&
          isDrawableImage(stageBuildingUrlAssets[p.url]?.img)
      )
    );
  const canDrawBldgLayer =
    !isSmokesGym &&
    !isStoneHandsGym &&
    !isHitmanGym &&
    !isPopManGym &&
    !isSweetScienceGym &&
    !isColiseumArena &&
    !isPenthouseArena &&
    !isInsideTent &&
    !isCarnivalMidway &&
    (multiPanelsReady || (bldgAsset?.loaded && isDrawableImage(bldgAsset.img)));

  if (canDrawBldgLayer) {
    ctx.save();
    try {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      const isSubwayStairs = stage8Zone === 'subway_stairs';

      if (useMultiBuildingPanels && cfg.panels && cfg.panels.length > 0) {
        const panelW = Math.round(bldgLayerH * (isSuburbanStage ? 1.78 : 1.84));
        const alleyW = isFullBackdrop ? 0 : 34;
        const cycleW = panelW + alleyW;
        const bldgScroll = Math.floor(cameraX * 0.48);
        const startTile = Math.floor(bldgScroll / cycleW) - 1;
        const endTile = startTile + Math.ceil(viewW / cycleW) + 2;
        const panelCount = cfg.panels.length;

        for (let t = startTile; t <= endTile; t++) {
          const tx = t * cycleW - bldgScroll;
          const panelIdx = ((t % panelCount) + panelCount) % panelCount;
          const panel = cfg.panels[panelIdx];
          let panelAsset = stageBuildingUrlAssets[panel.url];
          let drawCropX = panel.cropX;
          let drawCropY = panel.cropY;
          let drawCropW = panel.cropW;
          let drawCropH = panel.cropH;

          if (!panelAsset?.loaded || !isDrawableImage(panelAsset.img)) {
            const fallbackPanel = cfg.panels.find(
              (p) =>
                stageBuildingUrlAssets[p.url]?.loaded &&
                isDrawableImage(stageBuildingUrlAssets[p.url]?.img)
            );
            if (fallbackPanel) {
              panelAsset = stageBuildingUrlAssets[fallbackPanel.url];
              drawCropX = fallbackPanel.cropX;
              drawCropY = fallbackPanel.cropY;
              drawCropW = fallbackPanel.cropW;
              drawCropH = fallbackPanel.cropH;
            } else if (bldgAsset?.loaded && isDrawableImage(bldgAsset.img)) {
              panelAsset = bldgAsset;
              drawCropX = activeCropX;
              drawCropY = activeCropY;
              drawCropW = activeCropW;
              drawCropH = activeCropH;
            }
          }

          if (panelAsset?.loaded && isDrawableImage(panelAsset.img)) {
            const natW = panelAsset.img.naturalWidth;
            const natH = panelAsset.img.naturalHeight;
            const srcX = Math.round(natW * drawCropX);
            const srcY = Math.round(natH * drawCropY);
            const srcW = Math.round(natW * drawCropW);
            const srcH = Math.round(natH * drawCropH);
            ctx.drawImage(
              panelAsset.img,
              srcX,
              srcY,
              srcW,
              srcH,
              tx,
              bldgTop,
              isFullBackdrop ? panelW + 1 : panelW,
              bldgLayerH
            );
          }

          if (patterns.crossHatch) {
            ctx.save();
            ctx.globalAlpha = isFullBackdrop ? 0.1 : 0.2;
            ctx.fillStyle = patterns.crossHatch;
            ctx.fillRect(tx, bldgTop, panelW, bldgLayerH);
            ctx.restore();
          }
          if (patterns.halftoneDark) {
            ctx.save();
            ctx.globalAlpha = 0.16;
            ctx.fillStyle = patterns.halftoneDark;
            ctx.fillRect(tx, bldgTop, panelW, Math.round(bldgLayerH * 0.35));
            ctx.restore();
          }
          if (!isFullBackdrop) {
            drawComicAlleyGap(
              ctx,
              tx + panelW,
              alleyW,
              bldgTop,
              curbY,
              time,
              cfg.alleyGlow
            );
          }
        }
      } else if (bldgAsset?.loaded && isDrawableImage(bldgAsset.img)) {
        const natW = bldgAsset.img.naturalWidth;
        const natH = bldgAsset.img.naturalHeight;
        const srcX = Math.round(natW * activeCropX);
        const srcY = Math.round(natH * activeCropY);
        const srcW = Math.round(natW * activeCropW);
        const srcH = Math.round(natH * activeCropH);

        if (isBackyardStage) {
          // Fit the entire Backyard Cookout panorama (porch, smoking BBQ grill, swimming pool, picnic table) cleanly with subtle camera parallax
          const naturalFitW = Math.round(bldgLayerH * (srcW / srcH));
          const drawW = Math.max(viewW, Math.min(Math.round(viewW * 1.18), naturalFitW));
          const maxPan = Math.max(0, drawW - viewW);
          const camNorm = Math.max(
            0,
            Math.min(1, (cameraX - STAGE7_BACKYARD_CAMERA_THRESHOLD) / 200)
          );
          const tx = -Math.round(maxPan * 0.5 + (camNorm - 0.5) * maxPan * 0.35);
          backyardDrawX = tx;
          backyardDrawW = drawW;
          ctx.drawImage(
            bldgAsset.img,
            srcX,
            srcY,
            srcW,
            srcH,
            tx,
            bldgTop,
            drawW,
            bldgLayerH
          );
        } else if (isSubwayStairs) {
          const stairProgress = Math.max(
            0,
            Math.min(
              1,
              (cameraX - STAGE8_STAIRS_CAMERA_THRESHOLD) /
                (STAGE8_SKYSCRAPER_CAMERA_THRESHOLD - STAGE8_STAIRS_CAMERA_THRESHOLD)
            )
          );
          const drawW = Math.max(viewW + 130, Math.round(bldgLayerH * 3.5));
          const tx = -Math.round(stairProgress * (drawW - viewW));
          ctx.drawImage(
            bldgAsset.img,
            srcX,
            srcY,
            srcW,
            srcH,
            tx,
            bldgTop,
            drawW,
            bldgLayerH
          );
          if (patterns.crossHatch) {
            ctx.save();
            ctx.globalAlpha = 0.14;
            ctx.fillStyle = patterns.crossHatch;
            ctx.fillRect(tx, bldgTop, drawW, bldgLayerH);
            ctx.restore();
          }
        } else {
          const isSubwayStationHall = stage8Zone === 'subway_station';
          const panelW = isSubwayCutaway
            ? 340
            : Math.round(bldgLayerH * (srcW / srcH));
          const alleyW = isFullBackdrop ? 0 : 54;
          const cycleW = panelW + alleyW;
          const bldgScroll = Math.floor(
            cameraX * (isSubwayCutaway || isSubwayStationHall ? 0.82 : 0.48)
          );
          const startTile = Math.floor(bldgScroll / cycleW) - 1;
          const endTile = startTile + Math.ceil(viewW / cycleW) + 2;

          for (let t = startTile; t <= endTile; t++) {
            const tx = t * cycleW - bldgScroll;
            ctx.drawImage(
              bldgAsset.img,
              srcX,
              srcY,
              srcW,
              srcH,
              tx,
              bldgTop,
              isSubwayStationHall ? panelW + 1 : panelW,
              bldgLayerH
            );

            if (!isSubwayStationHall && patterns.crossHatch) {
              ctx.save();
              ctx.globalAlpha = isFullBackdrop ? 0.14 : 0.24;
              ctx.fillStyle = patterns.crossHatch;
              ctx.fillRect(tx, bldgTop, panelW, bldgLayerH);
              ctx.restore();
            }
            if (!isSubwayStationHall && patterns.halftoneDark) {
              ctx.save();
              ctx.globalAlpha = isCarnivalStage ? 0.34 : 0.18;
              ctx.fillStyle = patterns.halftoneDark;
              ctx.fillRect(
                tx,
                bldgTop,
                panelW,
                isCarnivalStage ? bldgLayerH : Math.round(bldgLayerH * 0.35)
              );
              ctx.restore();
            }

            if (isSubwayCutaway) {
              // Accordion rubber gangway coupler joining coupled cutaway subway cars
              ctx.fillStyle = '#09090b';
              ctx.fillRect(tx + panelW - 8, Math.round(bldgLayerH * 0.22), 16, Math.round(bldgLayerH * 0.78));
              ctx.fillStyle = '#1f2937';
              ctx.fillRect(tx + panelW - 5, Math.round(bldgLayerH * 0.25), 10, Math.round(bldgLayerH * 0.73));
              ctx.fillStyle = '#334155';
              for (let fold = -3; fold <= 3; fold += 3) {
                ctx.fillRect(tx + panelW + fold, Math.round(bldgLayerH * 0.26), 1, Math.round(bldgLayerH * 0.7));
              }
            } else if (!isFullBackdrop) {
              drawComicAlleyGap(
                ctx,
                tx + panelW,
                alleyW,
                bldgTop,
                curbY,
                time,
                cfg.alleyGlow
              );
            }
          }
        }
      }
      drewBldgImage = true;
    } catch {
      if (bldgAsset) {
        bldgAsset.loaded = false;
        bldgAsset.img = null;
        bldgAsset.retryAt = Date.now() + 4000;
      }
    } finally {
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    }
  }
  if (!drewBldgImage) {
    drawBrickBuildings(ctx, cameraX, time, stageNum, viewW, curbY);
  }

  // Stage 4 Outdoor Asian Market Town lanterns, street stalls, & Pop-Man Gym storefront
  if (isAsianMarketStage && !isPopManGym) {
    drawAsianMarketTownOverlay(ctx, cameraX, time, metrics);
  }

  // Stage 6 Inside Big-Top Tent Spotlights (outdoor midway sprites & Card Thrower rendered in drawCarnivalMidwayBackdrop)
  if (isCarnivalStage && isInsideTent) {
    // Dark gloomy shadow veil + smoky amber circus spotlights inside the Big-Top Tent
    ctx.fillStyle = 'rgba(10, 4, 6, 0.22)';
    ctx.fillRect(0, 0, viewW, curbY);
    ctx.save();
    for (let s = 0; s < 3; s++) {
      const originX = Math.round(viewW * (0.2 + s * 0.3));
      const sway = Math.sin(time * (1.1 + s * 0.25) + s * 1.7) * 26;
      ctx.fillStyle =
        s === 1
          ? 'rgba(251, 191, 36, 0.14)'
          : 'rgba(220, 38, 38, 0.1)';
      ctx.beginPath();
      ctx.moveTo(originX, 0);
      ctx.lineTo(originX - 44 + sway, curbY + 40);
      ctx.lineTo(originX + 44 + sway, curbY + 40);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // Animated Stage 8 NYC lighting & atmospheric sweeps per zone
  if (isNycStage) {
    ctx.save();
    if (stage8Zone === 'nyc_rooftop') {
      // Flickering golden chandelier spotlight beam synced to bright-to-dark penthouse lighting
      const lightState = getChampPenthouseLightState(time);
      const chanX = Math.round(viewW * 0.5);
      const beamAlpha = Math.max(0, (lightState.brightness - 0.16) * 0.14);
      if (beamAlpha > 0.008) {
        const beamGrad = ctx.createLinearGradient(chanX, 18, chanX, curbY + 26);
        beamGrad.addColorStop(0, `rgba(255, 245, 196, ${(beamAlpha * 1.4).toFixed(3)})`);
        beamGrad.addColorStop(0.55, `rgba(250, 204, 21, ${(beamAlpha * 0.65).toFixed(3)})`);
        beamGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(chanX - 28, 18);
        ctx.lineTo(chanX + 28, 18);
        ctx.lineTo(chanX + 92, curbY + 26);
        ctx.lineTo(chanX - 92, curbY + 26);
        ctx.closePath();
        ctx.fill();
      }
    } else if (stage8Zone === 'subway_car') {
      // Flashing tunnel lights streaking outside the moving cutaway subway car windows
      const streak = (time * 280) % 120;
      for (let sx = -streak; sx < viewW + 60; sx += 120) {
        ctx.fillStyle = 'rgba(251, 146, 60, 0.12)';
        ctx.fillRect(
          sx,
          Math.round(bldgLayerH * 0.44),
          28,
          Math.round(bldgLayerH * 0.22)
        );
      }
      // Subtle train vibration shadow flicker
      if (Math.sin(time * 22) > 0.85) {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.1)';
        ctx.fillRect(0, 0, viewW, bldgLayerH);
      }
    } else if (stage8Zone === 'subway_stairs') {
      // Warm NYC streetlamp glow spilling down the subway exit staircase from the top right
      const topX = Math.min(viewW + 40, Math.max(viewW * 0.65, STAGE8_STAIR_START_X + STAGE8_STAIR_STEPS * STAGE8_STAIR_STEP_W - cameraX));
      ctx.fillStyle = 'rgba(251, 191, 36, 0.14)';
      ctx.beginPath();
      ctx.moveTo(topX, 0);
      ctx.lineTo(topX - 115, curbY + 26);
      ctx.lineTo(topX + 45, curbY + 26);
      ctx.closePath();
      ctx.fill();
    } else if (stage8Zone === 'subway_station') {
      // Underground station teal & amber overhead light pools
      for (let s = 0; s < 3; s++) {
        const ox = Math.round(viewW * (0.18 + s * 0.32));
        ctx.fillStyle =
          s === 1 ? 'rgba(45, 212, 191, 0.08)' : 'rgba(251, 191, 36, 0.09)';
        ctx.beginPath();
        ctx.moveTo(ox, 0);
        ctx.lineTo(ox - 46, curbY + 20);
        ctx.lineTo(ox + 46, curbY + 20);
        ctx.closePath();
        ctx.fill();
      }
    } else {
      // Skyscraper top-floor panoramic windows: subtle warm indoor ceiling pools + twinkling NYC city skyline lights outside
      for (let s = 0; s < 2; s++) {
        const ox = Math.round(viewW * (0.28 + s * 0.44));
        ctx.fillStyle = 'rgba(250, 204, 21, 0.07)';
        ctx.beginPath();
        ctx.moveTo(ox, 0);
        ctx.lineTo(ox - 54, curbY + 24);
        ctx.lineTo(ox + 54, curbY + 24);
        ctx.closePath();
        ctx.fill();
      }
      // Subtle twinkling distant Manhattan lights & red spire beacons visible outside the glass
      const cityScroll = Math.floor(cameraX * 0.48);
      for (let lx = -(cityScroll % 38); lx < viewW; lx += 38) {
        const twinkle = 0.35 + Math.sin(time * 2.6 + lx * 0.13) * 0.3;
        ctx.fillStyle = `rgba(253, 224, 71, ${twinkle.toFixed(2)})`;
        ctx.fillRect(lx + 10, Math.round(curbY * 0.52) + ((lx * 7) % 18), 2, 1);
      }
      if (Math.sin(time * 4) > 0.25) {
        for (let rx = 54 - (cityScroll % 120); rx < viewW; rx += 120) {
          ctx.fillStyle = 'rgba(239, 68, 68, 0.75)';
          ctx.fillRect(rx, Math.round(curbY * 0.34), 2, 2);
        }
      }
    }
    ctx.restore();
  }

  // Stage 7 Suburban Neighborhood Approach: Wooden backyard gate & BBQ smoke peeking over fence
  if (isSuburbanStage && !isBackyardStage) {
    const gateScreenX = 955 - Math.floor(cameraX * 0.88) + Math.round(viewW * 0.22);
    if (gateScreenX > -90 && gateScreenX < viewW + 90) {
      ctx.save();
      const gateY = curbY - 38;
      // Rising BBQ smoke wisps peeking over Big G's wooden backyard fence
      for (let s = 0; s < 4; s++) {
        const prog = (time * 0.4 + s * 0.25) % 1;
        const sx = gateScreenX + 16 + Math.round(Math.sin(prog * 5 + s) * 6 + prog * 10);
        const sy = gateY - 4 - Math.round(prog * 28);
        ctx.fillStyle = `rgba(241, 245, 249, ${(Math.sin(prog * Math.PI) * 0.42).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 3 + prog * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      // Wooden backyard gate entrance leading into Big G's cookout
      ctx.fillStyle = '#09090b';
      ctx.fillRect(gateScreenX - 2, gateY - 2, 46, 41);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(gateScreenX, gateY, 42, 38);
      for (let px = 4; px < 40; px += 7) {
        ctx.fillStyle = '#451a03';
        ctx.fillRect(gateScreenX + px, gateY, 1, 38);
      }
      // Open glowing golden backyard entry gap + wooden sign
      ctx.fillStyle = '#fbbf24';
      ctx.globalAlpha = 0.28 + Math.sin(time * 4) * 0.08;
      ctx.fillRect(gateScreenX + 12, gateY + 6, 18, 32);
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#09090b';
      ctx.fillRect(gateScreenX + 3, gateY - 12, 36, 11);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(gateScreenX + 4, gateY - 11, 34, 9);
      ctx.fillStyle = '#991b1b';
      ctx.font = 'bold 5px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('BIG G', gateScreenX + 21, gateY - 4);
      ctx.restore();
    }
  }

  // Stage 7 Big G's Backyard: Animated shimmering swimming pool + live smoking charcoal BBQ grill
  if (isBackyardStage) {
    ctx.save();
    // Twinkling warm golden string lights along left porch roof
    const porchRight = backyardDrawX + Math.round(backyardDrawW * 0.29);
    const porchStart = backyardDrawX + Math.round(backyardDrawW * 0.08);
    for (let i = 0; i < 6; i++) {
      const lx = porchStart + Math.round(((porchRight - porchStart) * i) / 5);
      const ly = bldgTop + Math.round(bldgLayerH * (0.26 + i * 0.018));
      const pulse = 0.45 + Math.sin(time * 4.2 + i * 1.4) * 0.35;
      ctx.fillStyle = `rgba(254, 240, 138, ${pulse.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(lx, ly, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Animated swimming pool shimmering cyan/white water ripples
    const poolL = backyardDrawX + Math.round(backyardDrawW * 0.42);
    const poolR = backyardDrawX + Math.round(backyardDrawW * 0.78);
    const poolTopY = bldgTop + Math.round(bldgLayerH * 0.76);
    const poolBotY = bldgTop + Math.round(bldgLayerH * 0.89);
    for (let r = 0; r < 8; r++) {
      const rx =
        poolL +
        ((r * 23 + Math.round(Math.sin(time * 2.1 + r) * 5)) %
          Math.max(16, poolR - poolL - 12));
      const ry = poolTopY + ((r * 5) % Math.max(6, poolBotY - poolTopY));
      const alpha = 0.35 + Math.sin(time * 4.5 + r * 1.7) * 0.3;
      ctx.fillStyle = `rgba(224, 242, 254, ${Math.max(0.1, alpha).toFixed(2)})`;
      ctx.fillRect(rx, ry, 7 + (r % 3) * 3, 1);
    }

    // Live BBQ grill glowing flickering coals & continuous rising pixel smoke plumes
    const grillX = backyardDrawX + Math.round(backyardDrawW * 0.348);
    const grillY = bldgTop + Math.round(bldgLayerH * 0.745);
    const emberGlow = 0.55 + Math.sin(time * 9.5) * 0.3;
    ctx.fillStyle = `rgba(251, 146, 60, ${emberGlow.toFixed(2)})`;
    ctx.fillRect(grillX - 7, grillY - 1, 14, 3);
    ctx.fillStyle = `rgba(254, 240, 138, ${(emberGlow * 0.85).toFixed(2)})`;
    ctx.fillRect(grillX - 4 + Math.round(Math.sin(time * 11) * 2), grillY, 6, 1);

    // 7 continuous drifting pixel smoke clouds rising upward from the smoking grill
    for (let s = 0; s < 7; s++) {
      const progress = (time * 0.42 + s / 7) % 1;
      const sx =
        grillX +
        Math.round(
          Math.sin(progress * Math.PI * 2.4 + s * 1.3) * (3 + progress * 8) +
            progress * 9
        );
      const sy = grillY - 4 - Math.round(progress * Math.min(54, bldgLayerH * 0.52));
      const radius = Math.round(3 + progress * 6);
      const alpha = Math.sin(progress * Math.PI) * 0.48;
      ctx.fillStyle = `rgba(241, 245, 249, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, radius, 0, Math.PI * 2);
      ctx.fill();
      if (progress < 0.35) {
        // Tiny glowing orange BBQ ember floating up from the grates
        ctx.fillStyle = `rgba(251, 146, 60, ${(0.8 - progress * 2).toFixed(2)})`;
        ctx.fillRect(sx - 1, sy + 2, 1, 1);
      }
    }
    ctx.restore();
  }

  // Stage 1 Southside Alley Approach: Smoke's Boxing Gym storefront on the sidewalk right behind Mask Up!
  if (stageNum === 1 && !isSmokesGym) {
    drawSmokesGymEntrance(ctx, cameraX, time, metrics);
  }

  // Stage 2 Dockside Approach: LA FORJA Boxing Club storefront on the sidewalk during the final pre-gym street fight!
  if (stageNum === 2 && !isStoneHandsGym) {
    drawLaForjaGymEntrance(ctx, cameraX, time, metrics);
  }

  // Stage 3 Midtown Corridor Approach: Unwarped Hitman's Gym storefront on the sidewalk right behind Ghost!
  if (stageNum === 3 && !isHitmanGym) {
    drawHitmanGymEntrance(ctx, cameraX, time, metrics);
  }

  // Stage 5 Velvet Avenue Approach: Club Sweet Science storefront right behind the Twin Security Guards!
  if (stageNum === 5 && !isSweetScienceGym) {
    drawClubSweetScienceEntrance(ctx, cameraX, time, metrics);
  }

  // Stage 8 Louisville Square Approach: Grand Coliseum Stone Archway ahead after fighting Coach
  if (isLouisvilleStage && !isColiseumArena) {
    drawLouisvilleColiseumEntrance(ctx, cameraX, time, metrics);
  }

  // Thin ankle-height divider: Zone-matched trim on Stage 9, gym baseboard on Stage 1 / Stage 4 / Stage 5 Gym, coliseum barrier on Stage 8, grass on Stage 7, OR sidewalk curb
  if (isSweetScienceGym) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, curbY - 2, viewW, 3);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(0, curbY + 1, viewW, 1.5);
  } else if (isColiseumArena) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, curbY - 2, viewW, 3);
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(0, curbY, viewW, 2);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, curbY + 2, viewW, 1);
  } else if (isStoneHandsGym) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, curbY - 1, viewW, 2);
    ctx.fillStyle = '#4a3221';
    ctx.fillRect(0, curbY + 1, viewW, 2);
  } else if (isHitmanGym) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, curbY - 1, viewW, 2);
    ctx.fillStyle = '#3b241d';
    ctx.fillRect(0, curbY + 1, viewW, 2);
  } else if (isPopManGym || isSmokesGym) {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, curbY - 2, viewW, 3);
    ctx.fillStyle = isSmokesGym ? '#5c2d16' : '#78350f';
    ctx.fillRect(0, curbY + 1, viewW, 2);
  } else if (isNycStage) {
    if (stage8Zone !== 'subway_car' && stage8Zone !== 'subway_stairs') {
      ctx.fillStyle =
        stage8Zone === 'nyc_rooftop'
          ? '#64748b'
          : stage8Zone === 'skyscraper_hall'
          ? '#b45309'
          : '#eab308';
      ctx.fillRect(0, curbY - 2, viewW, 2);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, curbY, viewW, 2);
      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, curbY + 2, viewW, 1);
    }
  } else if (isBackyardStage) {
    // Natural backyard lawn transition border right below the pool deck & grill
    ctx.fillStyle = '#5c9135';
    ctx.fillRect(0, curbY - 1, viewW, 2);
    ctx.fillStyle = '#3f6a22';
    ctx.fillRect(0, curbY + 1, viewW, 2);
  } else {
    ctx.fillStyle = '#7c8594';
    ctx.fillRect(0, curbY - 2, viewW, 2);
    ctx.fillStyle = '#3f4654';
    ctx.fillRect(0, curbY, viewW, 2);
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, curbY + 2, viewW, 1);

    // Animated flickering vintage street lamps lining the sidewalk curb on all outdoor street levels
    if (!isInsideTent && !isCarnivalMidway) {
      const lampH = Math.min(Math.max(66, Math.round(curbY * 0.86)), 96);
      if (isAsianMarketStage) {
        // Place street lamps neatly between the three Asian Market food stalls
        const marketScroll = Math.floor(cameraX * 0.86);
        const marketLampXs = [48, 340, 690, 1080];
        for (let i = 0; i < marketLampXs.length; i++) {
          const sx = marketLampXs[i] - marketScroll;
          if (sx < -50 || sx > viewW + 50) continue;
          drawAnimatedStreetLamp(ctx, sx, curbY + 1, lampH, time, i * 11 + 4, i % 2 === 1);
        }
      } else {
        const lampStep = 235;
        const lampScroll = Math.floor(cameraX * 0.84);
        const firstLamp = Math.floor((lampScroll - 60) / lampStep);
        const lastLamp = Math.ceil((lampScroll + viewW + 60) / lampStep);
        for (let l = firstLamp; l <= lastLamp; l++) {
          const sx = l * lampStep + 72 - lampScroll;
          if (sx < -50 || sx > viewW + 50) continue;
          // Keep clear of Stage 7's wooden backyard gate entrance
          if (isSuburbanStage) {
            const gateSX = 955 - Math.floor(cameraX * 0.88) + Math.round(viewW * 0.22);
            if (Math.abs(sx - (gateSX + 21)) < 48) continue;
          }
          drawAnimatedStreetLamp(
            ctx,
            sx,
            curbY + 1,
            lampH,
            time,
            l * 13 + stageNum * 5,
            Math.abs(l) % 2 === 1
          );
        }
      }
    }
  }

  // =========================================================================
  // LAYER 3 (1.0x Scroll): Gym Floor & Ring / Stage 8 Coliseum / Stage 9 NYC / Stage 7 Lawn / Street Asphalt
  // =========================================================================
  const roadTop = isSubwayCutaway ? cutawayFloorTopY : curbY + 3;
  const roadH = Math.max(40, viewH - roadTop);
  const groundScroll = Math.floor(cameraX);

  ctx.fillStyle =
    isSweetScienceGym
      ? '#120c1a'
      : isColiseumArena
      ? '#0e172a'
      : isStoneHandsGym
      ? '#6b4c33'
      : isHitmanGym
      ? '#2b201b'
      : isPopManGym || isSmokesGym
      ? '#6e4526'
      : isBackyardStage
      ? '#4d7c2c'
      : stage8Zone === 'nyc_rooftop'
      ? '#1b202b'
      : stage8Zone === 'skyscraper_hall'
      ? '#121726'
      : stage8Zone === 'subway_station'
      ? '#191d21'
      : cfg.roadBase;
  ctx.fillRect(0, roadTop, viewW, roadH);

  ctx.fillStyle =
    isSweetScienceGym
      ? '#1b1126'
      : isColiseumArena
      ? '#162447'
      : isStoneHandsGym
      ? '#553a25'
      : isHitmanGym
      ? '#221814'
      : isPopManGym || isSmokesGym
      ? '#5c371d'
      : isBackyardStage
      ? '#436e25'
      : cfg.roadAlt;
  for (let ry = roadTop + 8; ry < viewH; ry += 16) {
    ctx.fillRect(0, ry, viewW, 3);
  }

  if (!isPopManGym && !isSmokesGym && !isStoneHandsGym && !isHitmanGym && !isSweetScienceGym && !isColiseumArena) {
    ctx.fillStyle = cfg.roadTint;
    ctx.fillRect(0, roadTop, viewW, roadH);
  }

  if (!isPopManGym && !isSmokesGym && !isStoneHandsGym && !isHitmanGym && !isSweetScienceGym && !isColiseumArena && patterns.asphaltGrit) {
    ctx.fillStyle = patterns.asphaltGrit;
    ctx.fillRect(0, roadTop, viewW, roadH);
  }
  if (patterns.halftoneDark) {
    ctx.save();
    ctx.globalAlpha = 0.42;
    ctx.fillStyle = patterns.halftoneDark;
    ctx.fillRect(0, roadTop, viewW, 7);
    ctx.restore();
  }

  const blockStep = 96;
  const firstBlock = Math.floor(groundScroll / blockStep) - 1;
  const lastBlock = firstBlock + Math.ceil(viewW / blockStep) + 2;

  if (isSmokesGym) {
    ensureSmokesGymSpritesLoaded();
    // Weathered dark hardwood floorboards of Smoke's classic boxing gym
    if (smokesFloorPlanksSprite) {
      const tileH = roadH;
      const tileW = Math.max(
        140,
        Math.round(tileH * (smokesFloorPlanksSprite.width / smokesFloorPlanksSprite.height))
      );
      const startX = -(((groundScroll % tileW) + tileW) % tileW);
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      for (let tx = startX; tx < viewW + tileW; tx += tileW) {
        ctx.drawImage(smokesFloorPlanksSprite, tx, roadTop, tileW, tileH);
      }
      // Subtle top shadow along gym baseboard for depth
      const topShade = ctx.createLinearGradient(0, roadTop, 0, roadTop + 14);
      topShade.addColorStop(0, 'rgba(10, 5, 2, 0.48)');
      topShade.addColorStop(1, 'rgba(10, 5, 2, 0)');
      ctx.fillStyle = topShade;
      ctx.fillRect(0, roadTop, viewW, 14);
      ctx.restore();
    } else {
      const floorGrad = ctx.createLinearGradient(0, roadTop, 0, viewH);
      floorGrad.addColorStop(0, '#3b2416');
      floorGrad.addColorStop(0.5, '#523320');
      floorGrad.addColorStop(1, '#2b190f');
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, roadTop, viewW, roadH);

      ctx.fillStyle = 'rgba(14, 7, 3, 0.42)';
      for (let gy = roadTop + 4; gy < viewH; gy += 8) {
        ctx.fillRect(0, gy, viewW, 1);
      }
      const plankStep = 38;
      const plankOff = -(groundScroll % plankStep);
      ctx.fillStyle = 'rgba(18, 10, 5, 0.34)';
      for (let pxPos = plankOff; pxPos < viewW; pxPos += plankStep) {
        ctx.fillRect(pxPos, roadTop, 1, roadH);
      }
    }

    const ringLeftSX = STAGE1_RING_LEFT - groundScroll;
    const ringRightSX = STAGE1_RING_RIGHT - groundScroll;
    const leftCornerX = Math.max(22, ringLeftSX - 44);
    const rightCornerX = Math.min(viewW - 22, ringRightSX + 44);

    // Angled side-wall floor corner seams
    ctx.strokeStyle = '#140a05';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(leftCornerX, roadTop);
    ctx.lineTo(0, viewH);
    ctx.moveTo(rightCornerX, roadTop);
    ctx.lineTo(viewW, viewH);
    ctx.stroke();

    // Small raised classic gym boxing ring (tighter 206px sparring ring!)
    const backLeft = ringLeftSX + 8;
    const backRight = ringRightSX - 8;
    const frontLeft = ringLeftSX - 2;
    const frontRight = ringRightSX + 2;
    const matTop = roadTop + 6;
    const matBottom = laneTop + laneHeight - 10;
    const matH = Math.max(42, matBottom - matTop);

    // Cast platform shadow on the gym floor
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.beginPath();
    ctx.moveTo(backLeft - 7, matTop + 4);
    ctx.lineTo(backRight + 7, matTop + 4);
    ctx.lineTo(frontRight + 9, matBottom + 9);
    ctx.lineTo(frontLeft - 9, matBottom + 9);
    ctx.closePath();
    ctx.fill();

    const ringRect = getSmokesGymRingSpriteRect(ringLeftSX, ringRightSX, metrics);

    // 1) Green Ski-Mask Hype Man walking back & forth OUTSIDE the top of Smoke's boxing ring, cheering Smoke on!
    const hypeFrameIdx = Math.floor(Math.abs(time * 6.4)) % 8;
    const hypeSp = smokesMaskedHypeFrames[hypeFrameIdx] ?? smokesMaskedHypeFrames[0];
    if (hypeSp) {
      const paceCycle = (time * 0.24) % 2;
      const goingRight = paceCycle < 1;
      const rawT = goingRight ? paceCycle : 2 - paceCycle;
      // Smooth ease-in-out at both corners as he turns around to pace back across the top of the ring
      const smoothT = rawT * rawT * (3 - 2 * rawT);
      const paceMinX = ringLeftSX + 26;
      const paceMaxX = ringRightSX - 26;
      const hypeX = Math.round(paceMinX + (paceMaxX - paceMinX) * smoothT);
      const hypeStepBob = Math.round(-Math.abs(Math.sin(time * 9.6)) * 2.4);
      const hypeH = 52;
      const hypeW = Math.round(hypeH * (hypeSp.width / Math.max(1, hypeSp.height)));
      // Stand just behind the back green/black ropes so his torso, mask & cheering fists rise above the top rope
      const hypeFootY = Math.round(ringRect.y + ringRect.h * 0.27);

      ctx.fillStyle = 'rgba(0, 0, 0, 0.44)';
      ctx.beginPath();
      ctx.ellipse(hypeX, hypeFootY - 2, Math.round(hypeW * 0.34), 4, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(hypeX, hypeFootY + hypeStepBob);
      if (!goingRight) ctx.scale(-1, 1);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(hypeSp, -Math.round(hypeW * 0.5), -hypeH, hypeW, hypeH);
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    }

    // 2) 4-Step Animated Cheering Crowds standing on BOTH the left and right sides of Smoke's boxing ring
    const crowdInnerIdx = Math.floor(Math.abs(time * 5.2)) % 4;
    const crowdOuterIdx = (crowdInnerIdx + 2) % 4;
    const leftInnerBob = Math.round(-Math.abs(Math.sin(time * 5.2)) * 1.8);
    const rightInnerBob = Math.round(-Math.abs(Math.sin(time * 5.2 + 1.4)) * 1.8);
    const crowdTargetH = Math.round(Math.max(82, Math.min(104, matH * 1.4)));
    const crowdBottomY = matBottom + 7;

    const drawSmokesCrowdPack = (
      sprite: HTMLCanvasElement,
      x: number,
      bottomY: number,
      targetH: number
    ) => {
      const aspect = sprite.width / Math.max(1, sprite.height);
      const drawW = Math.round(targetH * aspect);
      const drawY = bottomY - targetH;

      ctx.fillStyle = 'rgba(0, 0, 0, 0.44)';
      ctx.beginPath();
      ctx.ellipse(
        Math.round(x + drawW * 0.5),
        bottomY - 2,
        Math.round(drawW * 0.44),
        6,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(sprite, Math.round(x), Math.round(drawY), drawW, targetH);
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    };

    const leftInnerSp = smokesCrowdLeftInner[crowdInnerIdx] ?? smokesCrowdLeftInner[0];
    const leftOuterSp = smokesCrowdLeftOuter[crowdOuterIdx] ?? smokesCrowdLeftOuter[0];
    const rightInnerSp = smokesCrowdRightInner[crowdOuterIdx] ?? smokesCrowdRightInner[0];
    const rightOuterSp = smokesCrowdRightOuter[crowdInnerIdx] ?? smokesCrowdRightOuter[0];

    // Left side cheering crowd packs (facing right toward Smoke's ring)
    if (leftInnerSp) {
      const innerW = Math.round(
        crowdTargetH * (leftInnerSp.width / Math.max(1, leftInnerSp.height))
      );
      const innerLeftX = ringRect.x + 24 - innerW;
      if (leftOuterSp) {
        const outerH = Math.round(crowdTargetH * 0.94);
        const outerW = Math.round(
          outerH * (leftOuterSp.width / Math.max(1, leftOuterSp.height))
        );
        drawSmokesCrowdPack(
          leftOuterSp,
          innerLeftX - outerW * 0.64,
          crowdBottomY - 4 + rightInnerBob,
          outerH
        );
      }
      drawSmokesCrowdPack(
        leftInnerSp,
        innerLeftX,
        crowdBottomY + leftInnerBob,
        crowdTargetH
      );
    }

    // Right side cheering crowd packs (facing left toward Smoke's ring)
    if (rightInnerSp) {
      const innerW = Math.round(
        crowdTargetH * (rightInnerSp.width / Math.max(1, rightInnerSp.height))
      );
      const innerRightX = ringRect.x + ringRect.w - 24;
      if (rightOuterSp) {
        const outerH = Math.round(crowdTargetH * 0.94);
        drawSmokesCrowdPack(
          rightOuterSp,
          innerRightX + innerW * 0.64,
          crowdBottomY - 4 + leftInnerBob,
          outerH
        );
      }
      drawSmokesCrowdPack(
        rightInnerSp,
        innerRightX,
        crowdBottomY + rightInnerBob,
        crowdTargetH
      );
    }

    // 3) Smoke's New Gritty Green/White "SMOKE" Boxing Ring (Back layer: canvas, SMOKE logo, back & side ropes)
    if (smokesRingBackSprite) {
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(smokesRingBackSprite, ringRect.x, ringRect.y, ringRect.w, ringRect.h);
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    } else {

    // Small wooden ring steps on left side
    const stepY = matTop + Math.round(matH * 0.54);
    ctx.fillStyle = '#09090b';
    ctx.fillRect(ringLeftSX - 15, stepY - 8, 14, 18);
    ctx.fillStyle = '#5c3418';
    ctx.fillRect(ringLeftSX - 14, stepY - 7, 4, 16);
    ctx.fillStyle = '#7c4722';
    ctx.fillRect(ringLeftSX - 10, stepY - 7, 4, 16);
    ctx.fillStyle = '#9a5b2c';
    ctx.fillRect(ringLeftSX - 6, stepY - 7, 4, 16);

    // Deep burgundy/crimson classic gym ring apron skirt
    ctx.fillStyle = '#09090b';
    ctx.fillRect(frontLeft - 2, matBottom - 1, frontRight - frontLeft + 4, 9);
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(frontLeft, matBottom, frontRight - frontLeft, 7);
    ctx.fillStyle = '#450a0a';
    ctx.fillRect(frontLeft, matBottom + 5, frontRight - frontLeft, 2);
    ctx.fillStyle = '#eab308';
    ctx.fillRect(frontLeft, matBottom, frontRight - frontLeft, 1.5);

    // Worn vintage cream/tan canvas mat
    ctx.fillStyle = '#09090b';
    ctx.beginPath();
    ctx.moveTo(backLeft - 2, matTop - 2);
    ctx.lineTo(backRight + 2, matTop - 2);
    ctx.lineTo(frontRight + 2, matBottom + 1);
    ctx.lineTo(frontLeft - 2, matBottom + 1);
    ctx.closePath();
    ctx.fill();

    const matGrad = ctx.createLinearGradient(0, matTop, 0, matBottom);
    matGrad.addColorStop(0, '#c8bc9e');
    matGrad.addColorStop(0.45, '#dfd3b5');
    matGrad.addColorStop(1, '#cfc2a1');
    ctx.fillStyle = matGrad;
    ctx.beginPath();
    ctx.moveTo(backLeft, matTop);
    ctx.lineTo(backRight, matTop);
    ctx.lineTo(frontRight, matBottom);
    ctx.lineTo(frontLeft, matBottom);
    ctx.closePath();
    ctx.fill();

    // Overhead warm spotlight pool on the small ring canvas
    const centerX = Math.round((frontLeft + frontRight) * 0.5);
    const centerY = matTop + Math.round(matH * 0.52);
    ctx.fillStyle = 'rgba(254, 249, 195, 0.32)';
    ctx.beginPath();
    ctx.ellipse(
      centerX,
      centerY,
      Math.round((frontRight - frontLeft) * 0.35),
      Math.round(matH * 0.34),
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Inner stitched canvas border line
    ctx.strokeStyle = 'rgba(120, 53, 15, 0.38)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(backLeft + 7, matTop + 4);
    ctx.lineTo(backRight - 7, matTop + 4);
    ctx.lineTo(frontRight - 7, matBottom - 4);
    ctx.lineTo(frontLeft + 7, matBottom - 4);
    ctx.closePath();
    ctx.stroke();

    // Back steel corner posts with classic red & blue pads
    const backRopeTop = matTop - 30;
    const backPosts = [
      { x: backLeft - 4, pad: '#b91c1c', hi: '#f87171', dark: '#7f1d1d' },
      { x: backRight - 5, pad: '#1d4ed8', hi: '#60a5fa', dark: '#1e3a8a' },
    ];
    for (const p of backPosts) {
      ctx.fillStyle = '#09090b';
      ctx.fillRect(p.x - 1, backRopeTop - 2, 10, 34);
      ctx.fillStyle = '#475569';
      ctx.fillRect(p.x, backRopeTop - 1, 8, 32);
      ctx.fillStyle = p.pad;
      ctx.fillRect(p.x, backRopeTop + 2, 8, 22);
      ctx.fillStyle = p.hi;
      ctx.fillRect(p.x + 1, backRopeTop + 3, 2, 20);
      ctx.fillStyle = p.dark;
      ctx.fillRect(p.x + 6, backRopeTop + 3, 2, 20);
    }

    // Back 3 horizontal ropes + Left & Right diagonal side ropes
    const backRopeOffsets = [27, 18, 9];
    const ropeColors = ['#dc2626', '#f8fafc', '#1d4ed8'];
    for (let i = 0; i < backRopeOffsets.length; i++) {
      const backRY = matTop - backRopeOffsets[i];
      const frontRY = matBottom - backRopeOffsets[i];

      ctx.fillStyle = '#09090b';
      ctx.fillRect(backLeft, backRY - 1, backRight - backLeft, 3);
      ctx.fillStyle = ropeColors[i];
      ctx.fillRect(backLeft, backRY, backRight - backLeft, 1.5);

      ctx.strokeStyle = '#09090b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(backLeft + 1, backRY + 0.5);
      ctx.lineTo(frontLeft + 2, frontRY + 0.5);
      ctx.stroke();
      ctx.strokeStyle = ropeColors[i];
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(backLeft + 1, backRY + 0.5);
      ctx.lineTo(frontLeft + 2, frontRY + 0.5);
      ctx.stroke();

      ctx.strokeStyle = '#09090b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(backRight - 1, backRY + 0.5);
      ctx.lineTo(frontRight - 2, frontRY + 0.5);
      ctx.stroke();
      ctx.strokeStyle = ropeColors[i];
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(backRight - 1, backRY + 0.5);
      ctx.lineTo(frontRight - 2, frontRY + 0.5);
      ctx.stroke();
    }
    }
  } else if (isStoneHandsGym) {
    ensureStage2LaForjaSpritesLoaded();
    const wallBottomY = laneTop;

    // 1) Illustrated LA FORJA weathered rustic wooden plank floor (aligns seamlessly with wooden walkway posts)
    if (stage2LaForjaFloorSprite) {
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(stage2LaForjaFloorSprite, 0, roadTop - 3, viewW, roadH + 4);
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    } else {
      const floorGrad = ctx.createLinearGradient(0, roadTop, 0, viewH);
      floorGrad.addColorStop(0, '#785a40');
      floorGrad.addColorStop(0.55, '#664932');
      floorGrad.addColorStop(1, '#4a3322');
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, roadTop, viewW, roadH);
    }

    const ringLeftSX = STAGE2_RING_LEFT - groundScroll;
    const ringRightSX = STAGE2_RING_RIGHT - groundScroll;
    const ringCenterSX = STAGE2_RING_CENTER - groundScroll;

    // 2) Mixed-Up Heavy Bags Hanging Directly From Both Wooden Side Walkways (no uniform direction/order!)
    // Anchored right onto the angled wooden side-pathway beams along the left & right walls.
    // Swing cycle runs smoothly across the 4 pivot-locked frames [0 -> 1 -> 0 -> 2 -> 3 -> 2].
    const swingCycle = [0, 1, 3, 2];
    const sideWalkwayBags = [
      // Left wooden side walkway (descending in perspective toward outer-left edge)
      {
        x: Math.round(viewW * 0.228),
        anchorY: Math.round(wallBottomY * 0.715),
        style: 1, // Aztec brown leather
        scale: 0.82,
        flip: true,
        fps: 2.35,
        phase: 0.4,
        reverse: true,
      },
      {
        x: Math.round(viewW * 0.125),
        anchorY: Math.round(wallBottomY * 0.772),
        style: 0, // Mexican flag
        scale: 0.94,
        flip: false,
        fps: 2.95,
        phase: 2.7,
        reverse: false,
      },
      {
        x: Math.round(viewW * 0.058),
        anchorY: Math.round(wallBottomY * 0.812),
        style: 2, // Red & black LA FORJA
        scale: 1.08,
        flip: true,
        fps: 3.55,
        phase: 1.2,
        reverse: true,
      },
      // Right wooden side walkway (different mixed style order, flips & swing directions!)
      {
        x: Math.round(viewW * 0.772),
        anchorY: Math.round(wallBottomY * 0.715),
        style: 0, // Mexican flag
        scale: 0.82,
        flip: true,
        fps: 3.1,
        phase: 1.9,
        reverse: true,
      },
      {
        x: Math.round(viewW * 0.852),
        anchorY: Math.round(wallBottomY * 0.755),
        style: 2, // Red & black LA FORJA
        scale: 0.96,
        flip: false,
        fps: 3.45,
        phase: 0.1,
        reverse: false,
      },
      {
        x: Math.round(viewW * 0.932),
        anchorY: Math.round(wallBottomY * 0.805),
        style: 1, // Aztec brown leather
        scale: 1.08,
        flip: false,
        fps: 2.55,
        phase: 2.3,
        reverse: false,
      },
    ];

    const baseBagH = Math.min(Math.max(38, Math.round(wallBottomY * 0.34)), 54);
    for (const bag of sideWalkwayBags) {
      const styleFrames = stage2LaForjaBagSprites[bag.style];
      if (!styleFrames) continue;
      const step = Math.floor(time * bag.fps + bag.phase) % swingCycle.length;
      const cycleIdx = bag.reverse ? (swingCycle.length - 1 - step) : step;
      const frameIdx = swingCycle[cycleIdx];
      const sp = styleFrames[frameIdx] ?? styleFrames[0];
      if (!sp) continue;

      const bh = Math.round(baseBagH * bag.scale);
      const bw = Math.round(bh * (68 / 104));

      // Iron ring hook bolted directly into the underside of the wooden side pathway
      ctx.fillStyle = '#1c1917';
      ctx.fillRect(bag.x - 2, bag.anchorY - 2, 4, 3);
      ctx.fillStyle = '#a8a29e';
      ctx.fillRect(bag.x - 1, bag.anchorY - 1, 2, 2);

      // Soft floor shadow directly beneath hanging bag
      ctx.fillStyle = 'rgba(18, 10, 4, 0.30)';
      ctx.beginPath();
      ctx.ellipse(
        bag.x,
        Math.max(roadTop + 4, bag.anchorY + bh + 3),
        Math.round(bw * 0.24),
        2.2,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      if (bag.flip) {
        ctx.translate(bag.x, bag.anchorY);
        ctx.scale(-1, 1);
        ctx.drawImage(sp, Math.round(-bw * 0.5), 0, bw, bh);
      } else {
        ctx.drawImage(sp, Math.round(bag.x - bw * 0.5), bag.anchorY, bw, bh);
      }
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    }

    // 3) Background Working-Out Fighters: 8-Frame Boxer & Trainer Pad Work + 8-Frame Shadowboxers!
    const drawGymTrainerSprite = (
      sp: HTMLCanvasElement,
      cx: number,
      feetY: number,
      w: number,
      h: number,
      flip: boolean,
      shadowScale: number
    ) => {
      ctx.fillStyle = 'rgba(18, 10, 4, 0.40)';
      ctx.beginPath();
      ctx.ellipse(
        Math.round(cx),
        Math.round(feetY - 1),
        Math.round(w * shadowScale),
        2.8,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      if (flip) {
        ctx.translate(Math.round(cx), Math.round(feetY - h));
        ctx.scale(-1, 1);
        ctx.drawImage(sp, Math.round(-w * 0.5), 0, w, h);
      } else {
        ctx.drawImage(sp, Math.round(cx - w * 0.5), Math.round(feetY - h), w, h);
      }
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    };

    const backFighterH = Math.min(Math.max(46, Math.round(wallBottomY * 0.43)), 64);
    const backPadW = Math.round(backFighterH * (140 / 126));
    const backShadowW = Math.round(backFighterH * (118 / 130));
    const ringRect = getStage2LaForjaRingRect(ringLeftSX, ringRightSX, metrics);
    const rightOutsideStart = ringRect.x + ringRect.w;
    const availableRightW = viewW - rightOutsideStart;

    // Back-row shadowboxers standing along the weathered wood floor behind the compact ring:
    const backStations: Array<{
      kind: 'pads' | 'shadow';
      x: number;
      feetY: number;
      flip: boolean;
      fps: number;
      phase: number;
      scale: number;
    }> = [
      {
        kind: 'shadow',
        x: Math.round(ringCenterSX - 26),
        feetY: roadTop + 4,
        flip: false,
        fps: 8.8,
        phase: 2,
        scale: 0.9,
      },
      {
        kind: 'shadow',
        x: Math.round(ringCenterSX + 26),
        feetY: roadTop + 4,
        flip: true,
        fps: 8.1,
        phase: 5,
        scale: 0.9,
      },
    ];

    // Portrait fallback when viewport has no room outside the right side of the ring:
    if (availableRightW < 46) {
      backStations.push({
        kind: 'pads',
        x: Math.min(viewW - 28, Math.round(ringRightSX + 6)),
        feetY: roadTop + 8,
        flip: true,
        fps: 7.9,
        phase: 2,
        scale: 0.96,
      });
    }

    for (const st of backStations) {
      if (st.kind === 'pads') {
        const idx = Math.floor(time * st.fps + st.phase) % 8;
        const sp = stage2LaForjaPadsSprites[idx] ?? stage2LaForjaPadsSprites[0];
        if (!sp) continue;
        drawGymTrainerSprite(
          sp,
          st.x,
          st.feetY,
          Math.round(backPadW * st.scale),
          Math.round(backFighterH * st.scale),
          st.flip,
          0.38
        );
      } else {
        const idx = Math.floor(time * st.fps + st.phase) % 8;
        const sp =
          stage2LaForjaShadowboxSprites[idx] ?? stage2LaForjaShadowboxSprites[0];
        if (!sp) continue;
        drawGymTrainerSprite(
          sp,
          st.x,
          st.feetY,
          Math.round(backShadowW * st.scale),
          Math.round(backFighterH * st.scale),
          st.flip,
          0.26
        );
      }
    }

    // Left-wing heavy-bag boxer on the wood floor when viewport gives room beside the compact ring
    const sideShadowH = Math.min(Math.max(52, Math.round(wallBottomY * 0.48)), 70);
    const sideShadowW = Math.round(sideShadowH * (118 / 130));
    const sideFeetY = roadTop + Math.min(20, Math.round(roadH * 0.22));
    if (ringLeftSX >= 58) {
      const idxL = Math.floor(time * 8.6 + 1) % 8;
      const spL =
        stage2LaForjaShadowboxSprites[idxL] ?? stage2LaForjaShadowboxSprites[0];
      if (spL) {
        // Stand solidly on the wooden gym floor on the inner (right) side of the Mexican-flag heavy bag,
        // mirrored to face left toward the bag so he never clips into the left wooden wall!
        const leftBagX = Math.round(viewW * 0.125);
        const leftBoxerX = Math.max(
          leftBagX + 18,
          Math.min(ringLeftSX - 20, leftBagX + 24)
        );
        drawGymTrainerSprite(
          spL,
          leftBoxerX,
          sideFeetY + 7,
          sideShadowW,
          sideShadowH,
          true,
          0.26
        );
      }
    }

    // 4) Compact LA FORJA BOXING CLUB Ring (small puncher's ring right at Stone Hands' original 236px width!)
    if (stage2LaForjaRingBackSprite) {
      const rect = ringRect;

      // Warm overhead pendant light pool onto wooden floor around the compact ring
      const spotGlow = ctx.createRadialGradient(
        Math.round(rect.x + rect.w * 0.5),
        Math.round(rect.y + rect.h * 0.52),
        Math.round(rect.w * 0.14),
        Math.round(rect.x + rect.w * 0.5),
        Math.round(rect.y + rect.h * 0.52),
        Math.round(rect.w * 0.62)
      );
      spotGlow.addColorStop(0, 'rgba(255, 224, 152, 0.22)');
      spotGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = spotGlow;
      ctx.fillRect(rect.x - 24, rect.y - 12, rect.w + 48, rect.h + 24);

      // Grounded dark platform shadow on the weathered wooden planks
      ctx.fillStyle = 'rgba(18, 10, 4, 0.52)';
      ctx.beginPath();
      ctx.ellipse(
        Math.round(rect.x + rect.w * 0.5),
        rect.y + rect.h - 4,
        Math.round(rect.w * 0.48),
        9,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(
        stage2LaForjaRingBackSprite,
        2,
        2,
        stage2LaForjaRingBackSprite.width - 4,
        stage2LaForjaRingBackSprite.height - 4,
        rect.x,
        rect.y,
        rect.w,
        rect.h
      );
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    } else {
      // Compact rustic fallback ring while LA FORJA ring sprite loads
      const backLeft = ringLeftSX + 8;
      const backRight = ringRightSX - 8;
      const frontLeft = ringLeftSX - 2;
      const frontRight = ringRightSX + 2;
      const matTop = roadTop + 6;
      const matBottom = laneTop + laneHeight - 10;

      ctx.fillStyle = '#09090b';
      ctx.fillRect(frontLeft - 2, matBottom - 1, frontRight - frontLeft + 4, 10);
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(frontLeft, matBottom, frontRight - frontLeft, 8);
      ctx.fillStyle = '#d6c5a7';
      ctx.beginPath();
      ctx.moveTo(backLeft, matTop);
      ctx.lineTo(backRight, matTop);
      ctx.lineTo(frontRight, matBottom);
      ctx.lineTo(frontLeft, matBottom);
      ctx.closePath();
      ctx.fill();
    }

    // 5) Clear, unobstructed Boxer & Trainer hand-pad stations on the wooden floor
    // OUTSIDE the right side of the boxing ring (above the right-side controls so every punch is clearly visible!)
    if (availableRightW >= 46) {
      const padH = Math.min(Math.max(50, Math.round(wallBottomY * 0.48)), 66);
      const padW = Math.round(padH * (140 / 126));
      if (availableRightW >= 96) {
        const pair1X = Math.round(
          rightOutsideStart + Math.max(padW * 0.44, availableRightW * 0.3)
        );
        const pair1FeetY = roadTop + Math.min(24, Math.round(roadH * 0.2));
        const sp1 =
          stage2LaForjaPadsSprites[Math.floor(time * 8.1) % 8] ??
          stage2LaForjaPadsSprites[0];
        if (sp1) {
          drawGymTrainerSprite(sp1, pair1X, pair1FeetY, padW, padH, false, 0.38);
        }

        const pair2X = Math.min(
          viewW - Math.round(padW * 0.5),
          Math.round(
            rightOutsideStart + Math.max(padW * 1.18, availableRightW * 0.72)
          )
        );
        const pair2FeetY = roadTop + Math.min(36, Math.round(roadH * 0.3));
        const sp2 =
          stage2LaForjaPadsSprites[Math.floor(time * 7.6 + 4) % 8] ??
          stage2LaForjaPadsSprites[0];
        if (sp2) {
          drawGymTrainerSprite(sp2, pair2X, pair2FeetY, padW, padH, true, 0.38);
        }
      } else {
        const pairX = Math.min(
          viewW - Math.round(padW * 0.48),
          Math.round(rightOutsideStart + availableRightW * 0.5)
        );
        const pairFeetY = roadTop + Math.min(28, Math.round(roadH * 0.24));
        const sp1 =
          stage2LaForjaPadsSprites[Math.floor(time * 8.0) % 8] ??
          stage2LaForjaPadsSprites[0];
        if (sp1) {
          drawGymTrainerSprite(sp1, pairX, pairFeetY, padW, padH, false, 0.38);
        }
      }
    }
  } else if (isHitmanGym) {
    ensureStage3HitmanGymSpritesLoaded();
    const lightLevel = getHitmanGymLightLevel(time);

    // 1) Illustrated 4-Frame Cracked Concrete Gym Floor synced to overhead amber & crimson gym lights!
    const floorSprite =
      stage3HitmanFloorSprites[lightLevel] ?? stage3HitmanFloorSprites[2];
    if (floorSprite) {
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(floorSprite, 0, roadTop - 3, viewW, roadH + 4);
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    } else {
      const floorGrad = ctx.createLinearGradient(0, roadTop, 0, viewH);
      floorGrad.addColorStop(0, lightLevel === 3 ? '#3b1c17' : '#2a221f');
      floorGrad.addColorStop(0.5, lightLevel === 3 ? '#52241c' : '#3a302b');
      floorGrad.addColorStop(1, '#1b1513');
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, roadTop, viewW, roadH);
    }

    const ringLeftSX = STAGE3_RING_LEFT - groundScroll;
    const ringRightSX = STAGE3_RING_RIGHT - groundScroll;

    // 2) Twin Side-Wing Heavy-Bag Boxers (8-frame brown tracksuit!) working out right beside BOTH sides of the ring!
    // Placed on the concrete floor flanking the ring left & right so fighters are spread all around the gym!
    const sideBagBoxerH = Math.min(Math.max(66, Math.round(laneTop * 0.62)), 86);
    const sideBagBoxerW = Math.round(sideBagBoxerH * (118 / 162));
    const sideFeetY = roadTop + Math.min(20, Math.round(roadH * 0.22));
    const leftSideX = Math.max(Math.round(sideBagBoxerW * 0.44), ringLeftSX - 50);
    const rightSideX = Math.min(viewW - Math.round(sideBagBoxerW * 0.44), ringRightSX + 50);

    const drawSideBagBoxer = (cx: number, flip: boolean, fps: number, phase: number) => {
      const idx = Math.floor(time * fps + phase) % 8;
      const sp = stage3HitmanBagBoxerSprites[idx] ?? stage3HitmanBagBoxerSprites[0];
      if (!sp) return;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.46)';
      ctx.beginPath();
      ctx.ellipse(
        Math.round(cx),
        Math.round(sideFeetY - 2),
        Math.round(sideBagBoxerW * 0.36),
        3.2,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      if (flip) {
        ctx.translate(Math.round(cx), Math.round(sideFeetY - sideBagBoxerH));
        ctx.scale(-1, 1);
        ctx.drawImage(sp, Math.round(-sideBagBoxerW * 0.5), 0, sideBagBoxerW, sideBagBoxerH);
      } else {
        ctx.drawImage(
          sp,
          Math.round(cx - sideBagBoxerW * 0.5),
          Math.round(sideFeetY - sideBagBoxerH),
          sideBagBoxerW,
          sideBagBoxerH
        );
      }
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    };

    drawSideBagBoxer(leftSideX, false, 7.6, 0);
    drawSideBagBoxer(rightSideX, true, 8.2, 4);

    // 3) Hitman's 4-Frame Illustrated Boxing Ring ("★ HITMAN BOXING ★") synced to gym light!
    const backRingSprite =
      stage3HitmanRingBackSprites[lightLevel] ?? stage3HitmanRingBackSprites[2];
    if (backRingSprite) {
      const rect = getStage3HitmanRingRect(ringLeftSX, ringRightSX, metrics);
      // Warm amber / fiery red overhead spotlight spill onto concrete floor beneath Hitman's ring
      if (lightLevel >= 2) {
        const spotGlow = ctx.createRadialGradient(
          Math.round(rect.x + rect.w * 0.5),
          Math.round(rect.y + rect.h * 0.55),
          Math.round(rect.w * 0.14),
          Math.round(rect.x + rect.w * 0.5),
          Math.round(rect.y + rect.h * 0.55),
          Math.round(rect.w * 0.6)
        );
        spotGlow.addColorStop(
          0,
          lightLevel === 3 ? 'rgba(239, 68, 68, 0.28)' : 'rgba(251, 191, 36, 0.20)'
        );
        spotGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = spotGlow;
        ctx.fillRect(rect.x - 28, rect.y - 16, rect.w + 56, rect.h + 32);
      }

      // Grounded dark floor shadow beneath Hitman's ring platform
      ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
      ctx.beginPath();
      ctx.ellipse(
        Math.round(rect.x + rect.w * 0.5),
        rect.y + rect.h - 2,
        Math.round(rect.w * 0.5),
        10,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(
        backRingSprite,
        2,
        2,
        backRingSprite.width - 4,
        backRingSprite.height - 4,
        rect.x,
        rect.y,
        rect.w,
        rect.h
      );
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    } else {
      // Procedural fallback ring while sprite sheet decodes
      const matTop = roadTop + 4;
      const matBottom = laneTop + laneHeight - 10;
      ctx.fillStyle = '#09090b';
      ctx.fillRect(ringLeftSX - 2, matTop, ringRightSX - ringLeftSX + 4, matBottom - matTop + 8);
      ctx.fillStyle = '#e7d5c3';
      ctx.fillRect(ringLeftSX + 2, matTop + 3, ringRightSX - ringLeftSX - 4, matBottom - matTop - 4);
    }
  } else if (isSweetScienceGym) {
    ensureSweetScienceGymSpritesLoaded();

    // Sleek dark polished club-gym floor reflecting crimson & electric-blue neon glow
    const floorGrad = ctx.createLinearGradient(0, roadTop, 0, viewH);
    floorGrad.addColorStop(0, '#100a18');
    floorGrad.addColorStop(0.5, '#190f24');
    floorGrad.addColorStop(1, '#0c0712');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, roadTop, viewW, roadH);

    // Glossy dark floorboard / tile seams
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    for (let gy = roadTop + 5; gy < viewH; gy += 9) {
      ctx.fillRect(0, gy, viewW, 1);
    }
    const plankStep = 40;
    const plankOff = -(groundScroll % plankStep);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    for (let pxPos = plankOff; pxPos < viewW; pxPos += plankStep) {
      ctx.fillRect(pxPos, roadTop, 1, roadH);
    }

    const ringLeftSX = STAGE5_RING_LEFT - groundScroll;
    const ringRightSX = STAGE5_RING_RIGHT - groundScroll;
    const leftCornerX = Math.max(24, ringLeftSX - 50);
    const rightCornerX = Math.min(viewW - 24, ringRightSX + 50);

    // Angled side-wall floor corner seams for enclosed club-gym room depth
    ctx.strokeStyle = '#07040d';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(leftCornerX, roadTop);
    ctx.lineTo(0, viewH);
    ctx.moveTo(rightCornerX, roadTop);
    ctx.lineTo(viewW, viewH);
    ctx.stroke();

    const { canvasRect, ropesRect, frontLeft, frontRight, matTop, matBottom } =
      getSweetScienceRingRects(ringLeftSX, ringRightSX, metrics);
    const backLeft = ringLeftSX + 8;
    const backRight = ringRightSX - 8;
    const matH = Math.max(42, matBottom - matTop);
    const neonPulse = 0.8 + Math.sin(time * 5.8) * 0.2;

    // Dual crimson-left & electric-blue-right neon underglow cast onto the dark club floor
    const leftGlow = ctx.createRadialGradient(
      frontLeft + Math.round((frontRight - frontLeft) * 0.25),
      matBottom + 2,
      14,
      frontLeft + Math.round((frontRight - frontLeft) * 0.25),
      matBottom + 2,
      Math.round((frontRight - frontLeft) * 0.48)
    );
    leftGlow.addColorStop(0, `rgba(239, 68, 68, ${(0.30 * neonPulse).toFixed(2)})`);
    leftGlow.addColorStop(1, 'rgba(239, 68, 68, 0)');
    ctx.fillStyle = leftGlow;
    ctx.fillRect(frontLeft - 36, matTop - 2, frontRight - frontLeft + 72, matH + 26);

    const rightGlow = ctx.createRadialGradient(
      frontRight - Math.round((frontRight - frontLeft) * 0.25),
      matBottom + 2,
      14,
      frontRight - Math.round((frontRight - frontLeft) * 0.25),
      matBottom + 2,
      Math.round((frontRight - frontLeft) * 0.48)
    );
    rightGlow.addColorStop(0, `rgba(56, 189, 248, ${(0.26 * neonPulse).toFixed(2)})`);
    rightGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = rightGlow;
    ctx.fillRect(frontLeft - 36, matTop - 2, frontRight - frontLeft + 72, matH + 26);

    // Cast platform shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.58)';
    ctx.beginPath();
    ctx.moveTo(backLeft - 7, matTop + 4);
    ctx.lineTo(backRight + 7, matTop + 4);
    ctx.lineTo(frontRight + 9, matBottom + 9);
    ctx.lineTo(frontLeft - 9, matBottom + 9);
    ctx.closePath();
    ctx.fill();

    // Animated neon club dancer crowd packs flanking BOTH the left and right sides of Sweet Science's ring
    const sweetInnerFrame = Math.floor(time * 3.8) % 2;
    const sweetOuterFrame = Math.floor(time * 3.8 + 1) % 2;
    const sweetInnerBobY = Math.round(-Math.abs(Math.sin(time * 7.6)) * 2.2);
    const sweetOuterBobY = Math.round(-Math.abs(Math.sin(time * 7.6 + 1.4)) * 2.2);
    const sweetCrowdTargetH = Math.round(Math.max(84, Math.min(108, matH * 1.34)));
    const sweetCrowdBottomY = matBottom + 6;

    const drawSweetDancerCrowdPack = (
      sprite: HTMLCanvasElement,
      x: number,
      bottomY: number,
      targetH: number,
      glowRgba: string
    ) => {
      const aspect = sprite.width / Math.max(1, sprite.height);
      const drawW = Math.round(targetH * aspect);
      const drawY = bottomY - targetH;

      // Grounded dark club floor shadow + subtle neon floor bounce beneath dancers' sneakers
      ctx.fillStyle = 'rgba(6, 4, 14, 0.56)';
      ctx.beginPath();
      ctx.ellipse(
        Math.round(x + drawW * 0.5),
        bottomY - 2,
        Math.round(drawW * 0.45),
        6,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.fillStyle = glowRgba;
      ctx.beginPath();
      ctx.ellipse(
        Math.round(x + drawW * 0.5),
        bottomY - 1,
        Math.round(drawW * 0.42),
        4,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(sprite, Math.round(x), Math.round(drawY), drawW, targetH);
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    };

    const sweetLeftInner =
      sweetDancerCrowdLeftInner[sweetInnerFrame] ?? sweetDancerCrowdLeftInner[0];
    const sweetLeftOuter =
      sweetDancerCrowdLeftOuter[sweetOuterFrame] ?? sweetDancerCrowdLeftOuter[0];
    const sweetRightInner =
      sweetDancerCrowdRightInner[sweetOuterFrame] ?? sweetDancerCrowdRightInner[0];
    const sweetRightOuter =
      sweetDancerCrowdRightOuter[sweetInnerFrame] ?? sweetDancerCrowdRightOuter[0];

    // Left side of Sweet Science's boxing ring (crimson/magenta neon club glow)
    if (sweetLeftInner) {
      const innerW = Math.round(
        sweetCrowdTargetH * (sweetLeftInner.width / Math.max(1, sweetLeftInner.height))
      );
      const innerLeftX = frontLeft + 4 - innerW;
      if (sweetLeftOuter) {
        const outerH = Math.round(sweetCrowdTargetH * 0.94);
        const outerW = Math.round(
          outerH * (sweetLeftOuter.width / Math.max(1, sweetLeftOuter.height))
        );
        drawSweetDancerCrowdPack(
          sweetLeftOuter,
          innerLeftX - outerW * 0.64,
          sweetCrowdBottomY - 5 + sweetOuterBobY,
          outerH,
          `rgba(239, 68, 68, ${(0.18 * neonPulse).toFixed(2)})`
        );
      }
      drawSweetDancerCrowdPack(
        sweetLeftInner,
        innerLeftX,
        sweetCrowdBottomY + sweetInnerBobY,
        sweetCrowdTargetH,
        `rgba(236, 72, 153, ${(0.22 * neonPulse).toFixed(2)})`
      );
    }

    // Right side of Sweet Science's boxing ring (electric-blue/violet neon club glow)
    if (sweetRightInner) {
      const innerW = Math.round(
        sweetCrowdTargetH * (sweetRightInner.width / Math.max(1, sweetRightInner.height))
      );
      const innerRightX = frontRight - 4;
      if (sweetRightOuter) {
        const outerH = Math.round(sweetCrowdTargetH * 0.94);
        drawSweetDancerCrowdPack(
          sweetRightOuter,
          innerRightX + innerW * 0.64,
          sweetCrowdBottomY - 5 + sweetInnerBobY,
          outerH,
          `rgba(56, 189, 248, ${(0.18 * neonPulse).toFixed(2)})`
        );
      }
      drawSweetDancerCrowdPack(
        sweetRightInner,
        innerRightX,
        sweetCrowdBottomY + sweetOuterBobY,
        sweetCrowdTargetH,
        `rgba(168, 85, 247, ${(0.22 * neonPulse).toFixed(2)})`
      );
    }

    // Sleek dark steel ring steps on left side with red neon riser highlight
    const stepY = matTop + Math.round(matH * 0.54);
    ctx.fillStyle = '#09090b';
    ctx.fillRect(ringLeftSX - 15, stepY - 8, 14, 18);
    ctx.fillStyle = '#27272a';
    ctx.fillRect(ringLeftSX - 14, stepY - 7, 4, 16);
    ctx.fillStyle = '#3f3f46';
    ctx.fillRect(ringLeftSX - 10, stepY - 7, 4, 16);
    ctx.fillStyle = '#52525b';
    ctx.fillRect(ringLeftSX - 6, stepY - 7, 4, 16);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(ringLeftSX - 14, stepY - 7, 12, 1);

    // Obsidian club ring apron skirt beneath the canvas mat
    ctx.fillStyle = '#09090b';
    ctx.fillRect(frontLeft - 3, matBottom - 1, frontRight - frontLeft + 6, 9);
    ctx.fillStyle = '#18181b';
    ctx.fillRect(frontLeft - 1, matBottom, frontRight - frontLeft + 2, 7);
    ctx.fillStyle = `rgba(239, 68, 68, ${(0.75 * neonPulse).toFixed(2)})`;
    ctx.fillRect(frontLeft - 1, matBottom + 6, Math.round((frontRight - frontLeft) * 0.5), 1.5);
    ctx.fillStyle = `rgba(56, 189, 248, ${(0.75 * neonPulse).toFixed(2)})`;
    ctx.fillRect(
      frontLeft - 1 + Math.round((frontRight - frontLeft) * 0.5),
      matBottom + 6,
      Math.round((frontRight - frontLeft) * 0.5) + 2,
      1.5
    );

    const neonRingFrame = getSweetNeonPulseFrame(time);

    // Animated 4-frame "Sweet Science" neon-lit boxing ring canvas mat
    if (sweetRingCanvasFrames.length === 4) {
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(
        sweetRingCanvasFrames[neonRingFrame],
        canvasRect.x,
        canvasRect.y,
        canvasRect.w,
        canvasRect.h
      );
      ctx.restore();
    } else {
      ctx.fillStyle = '#09090b';
      ctx.beginPath();
      ctx.moveTo(backLeft - 2, matTop - 2);
      ctx.lineTo(backRight + 2, matTop - 2);
      ctx.lineTo(frontRight + 2, matBottom + 1);
      ctx.lineTo(frontLeft - 2, matBottom + 1);
      ctx.closePath();
      ctx.fill();

      const matGrad = ctx.createLinearGradient(0, matTop, 0, matBottom);
      matGrad.addColorStop(0, '#1e2030');
      matGrad.addColorStop(0.5, '#27293d');
      matGrad.addColorStop(1, '#1a1b2a');
      ctx.fillStyle = matGrad;
      ctx.beginPath();
      ctx.moveTo(backLeft, matTop);
      ctx.lineTo(backRight, matTop);
      ctx.lineTo(frontRight, matBottom);
      ctx.lineTo(frontLeft, matBottom);
      ctx.closePath();
      ctx.fill();
    }

    // Animated 4-frame back neon ring ropes, back corner posts & diagonal side ropes (BEHIND fighters)
    if (sweetRingRopesBackFrames.length === 4) {
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(
        sweetRingRopesBackFrames[neonRingFrame],
        ropesRect.x,
        ropesRect.y,
        ropesRect.w,
        ropesRect.h
      );
      ctx.restore();
    } else {
      const backRopeTop = matTop - 30;
      const backPosts = [
        { x: backLeft - 4, pad: '#991b1b', hi: '#f87171', dark: '#450a0a' },
        { x: backRight - 5, pad: '#1e3a8a', hi: '#60a5fa', dark: '#172554' },
      ];
      for (const p of backPosts) {
        ctx.fillStyle = '#09090b';
        ctx.fillRect(p.x - 1, backRopeTop - 2, 10, 34);
        ctx.fillStyle = p.pad;
        ctx.fillRect(p.x, backRopeTop + 2, 8, 22);
      }
      const backRopeOffsets = [27, 18, 9];
      for (let i = 0; i < backRopeOffsets.length; i++) {
        const backRY = matTop - backRopeOffsets[i];
        const frontRY = matBottom - backRopeOffsets[i];
        const ropeColor = i !== 1 ? '#ff1e42' : '#38bdf8';
        ctx.fillStyle = ropeColor;
        ctx.fillRect(backLeft, backRY, backRight - backLeft, 1.5);
        ctx.strokeStyle = ropeColor;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(backLeft + 1, backRY + 0.5);
        ctx.lineTo(frontLeft + 2, frontRY + 0.5);
        ctx.moveTo(backRight - 1, backRY + 0.5);
        ctx.lineTo(frontRight - 2, frontRY + 0.5);
        ctx.stroke();
      }
    }
  } else if (isPopManGym) {
    const lightLevel = getPopManGymLightLevel(time);
    // Aged timber gym floor whose warmth dims and brightens in lockstep with the flickering overhead lights!
    const floorPalettes: Array<[string, string, string]> = [
      ['#1a120d', '#241912', '#130d09'],
      ['#241912', '#322319', '#1b120d'],
      ['#2f2117', '#422e20', '#231710'],
      ['#3b291b', '#523a26', '#2b1d13'],
    ];
    const [fl0, fl1, fl2] = floorPalettes[lightLevel];
    const floorGrad = ctx.createLinearGradient(0, roadTop, 0, viewH);
    floorGrad.addColorStop(0, fl0);
    floorGrad.addColorStop(0.5, fl1);
    floorGrad.addColorStop(1, fl2);
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, roadTop, viewW, roadH);

    // Horizontal timber floorboard seams & warm wood grain
    ctx.fillStyle = 'rgba(12, 8, 5, 0.45)';
    for (let gy = roadTop + 4; gy < viewH; gy += 9) {
      ctx.fillRect(0, gy, viewW, 1);
    }
    const plankStep = 42;
    const plankOff = -(groundScroll % plankStep);
    ctx.fillStyle = 'rgba(18, 11, 6, 0.36)';
    for (let pxPos = plankOff; pxPos < viewW; pxPos += plankStep) {
      ctx.fillRect(pxPos, roadTop, 1, roadH);
    }

    const ringLeftSX = STAGE4_RING_LEFT - groundScroll;
    const ringRightSX = STAGE4_RING_RIGHT - groundScroll;
    const leftCornerX = Math.max(24, ringLeftSX - 30);
    const rightCornerX = Math.min(viewW - 24, ringRightSX + 30);

    // Angled side-wall floor corner seams confirming the fighters are INSIDE an enclosed room
    ctx.strokeStyle = '#120c08';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(leftCornerX, roadTop);
    ctx.lineTo(0, viewH);
    ctx.moveTo(rightCornerX, roadTop);
    ctx.lineTo(viewW, viewH);
    ctx.stroke();

    // 3D Perspective Elevated Boxing Ring INSIDE the room (trapezoid mat + apron + 4-sided ropes)
    const backLeft = ringLeftSX + 8;
    const backRight = ringRightSX - 8;
    const frontLeft = ringLeftSX - 2;
    const frontRight = ringRightSX + 2;
    const matTop = roadTop + 5;
    const matBottom = laneTop + laneHeight - 10;
    const matH = Math.max(44, matBottom - matTop);

    ensureStage4PopManGymSpritesLoaded();
    const backRingSprite =
      stage4PopManRingBackSprites[lightLevel] ?? stage4PopManRingBackSprites[2];

    if (backRingSprite) {
      const rect = getStage4PopManRingRect(ringLeftSX, ringRightSX, metrics);
      // Warm golden floor halo directly beneath Pop-Man's ring on Full Spotlight frames!
      if (lightLevel === 3) {
        const spotGlow = ctx.createRadialGradient(
          Math.round(rect.x + rect.w * 0.5),
          Math.round(rect.y + rect.h * 0.5),
          Math.round(rect.w * 0.14),
          Math.round(rect.x + rect.w * 0.5),
          Math.round(rect.y + rect.h * 0.5),
          Math.round(rect.w * 0.58)
        );
        spotGlow.addColorStop(0, 'rgba(253, 224, 71, 0.24)');
        spotGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
        ctx.fillStyle = spotGlow;
        ctx.fillRect(rect.x - 24, rect.y - 16, rect.w + 48, rect.h + 32);
      }

      // Grounded dark wooden-floor shadow directly beneath Pop-Man's ring base
      ctx.fillStyle = 'rgba(0, 0, 0, 0.52)';
      ctx.beginPath();
      ctx.ellipse(
        Math.round(rect.x + rect.w * 0.5),
        rect.y + rect.h - 2,
        Math.round(rect.w * 0.51),
        10,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(
        backRingSprite,
        2,
        2,
        backRingSprite.width - 4,
        backRingSprite.height - 4,
        rect.x,
        rect.y,
        rect.w,
        rect.h
      );
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    } else {
      // Fallback procedural ring while Pop-Man ring sprite decodes
      ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
      ctx.beginPath();
      ctx.moveTo(backLeft - 8, matTop + 4);
      ctx.lineTo(backRight + 8, matTop + 4);
      ctx.lineTo(frontRight + 10, matBottom + 10);
      ctx.lineTo(frontLeft - 10, matBottom + 10);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#09090b';
      ctx.fillRect(frontLeft - 2, matBottom - 1, frontRight - frontLeft + 4, 9);
      ctx.fillStyle = '#252c36';
      ctx.fillRect(frontLeft, matBottom, frontRight - frontLeft, 7);
      ctx.fillStyle = '#181d25';
      ctx.fillRect(frontLeft, matBottom + 5, frontRight - frontLeft, 2);
      ctx.fillStyle = '#3872a8';
      ctx.fillRect(frontLeft, matBottom, frontRight - frontLeft, 2);

      ctx.fillStyle = '#09090b';
      ctx.beginPath();
      ctx.moveTo(backLeft - 2, matTop - 2);
      ctx.lineTo(backRight + 2, matTop - 2);
      ctx.lineTo(frontRight + 2, matBottom + 1);
      ctx.lineTo(frontLeft - 2, matBottom + 1);
      ctx.closePath();
      ctx.fill();

      const matGrad = ctx.createLinearGradient(0, matTop, 0, matBottom);
      matGrad.addColorStop(0, '#cfc7b4');
      matGrad.addColorStop(0.45, '#e5decb');
      matGrad.addColorStop(1, '#d7ceb8');
      ctx.fillStyle = matGrad;
      ctx.beginPath();
      ctx.moveTo(backLeft, matTop);
      ctx.lineTo(backRight, matTop);
      ctx.lineTo(frontRight, matBottom);
      ctx.lineTo(frontLeft, matBottom);
      ctx.closePath();
      ctx.fill();

      const centerX = Math.round((frontLeft + frontRight) * 0.5);
      const centerY = matTop + Math.round(matH * 0.52);
      ctx.fillStyle = 'rgba(255, 250, 232, 0.34)';
      ctx.beginPath();
      ctx.ellipse(
        centerX,
        centerY,
        Math.round((frontRight - frontLeft) * 0.36),
        Math.round(matH * 0.34),
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.strokeStyle = 'rgba(71, 85, 105, 0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(backLeft + 8, matTop + 5);
      ctx.lineTo(backRight - 8, matTop + 5);
      ctx.lineTo(frontRight - 8, matBottom - 5);
      ctx.lineTo(frontLeft + 8, matBottom - 5);
      ctx.closePath();
      ctx.stroke();

      const backRopeTop = matTop - 32;
      const backPosts = [
        { x: backLeft - 4, pad: '#b91c1c', hi: '#ef4444', dark: '#7f1d1d' },
        { x: backRight - 6, pad: '#3872a8', hi: '#60a5fa', dark: '#1e3a5f' },
      ];
      for (const p of backPosts) {
        ctx.fillStyle = '#09090b';
        ctx.fillRect(p.x - 1, backRopeTop - 2, 11, 36);
        ctx.fillStyle = '#475569';
        ctx.fillRect(p.x, backRopeTop - 1, 9, 34);
        ctx.fillStyle = p.pad;
        ctx.fillRect(p.x, backRopeTop + 2, 9, 24);
        ctx.fillStyle = p.hi;
        ctx.fillRect(p.x + 1, backRopeTop + 3, 2, 22);
        ctx.fillStyle = p.dark;
        ctx.fillRect(p.x + 7, backRopeTop + 3, 2, 22);
        ctx.fillStyle = '#09090b';
        ctx.fillRect(p.x, backRopeTop + 10, 9, 1);
        ctx.fillRect(p.x, backRopeTop + 18, 9, 1);
      }

      const backRopeOffsets = [29, 19, 9];
      const ropeColors = ['#dc2626', '#f1f5f9', '#3b82f6'];
      for (let i = 0; i < backRopeOffsets.length; i++) {
        const backRY = matTop - backRopeOffsets[i];
        const frontRY = matBottom - backRopeOffsets[i];

        ctx.fillStyle = '#09090b';
        ctx.fillRect(backLeft, backRY - 1, backRight - backLeft, 3);
        ctx.fillStyle = ropeColors[i];
        ctx.fillRect(backLeft, backRY, backRight - backLeft, 1.5);

        ctx.strokeStyle = '#09090b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(backLeft + 1, backRY + 0.5);
        ctx.lineTo(frontLeft + 2, frontRY + 0.5);
        ctx.stroke();
        ctx.strokeStyle = ropeColors[i];
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(backLeft + 1, backRY + 0.5);
        ctx.lineTo(frontLeft + 2, frontRY + 0.5);
        ctx.stroke();

        ctx.strokeStyle = '#09090b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(backRight - 1, backRY + 0.5);
        ctx.lineTo(frontRight - 2, frontRY + 0.5);
        ctx.stroke();
        ctx.strokeStyle = ropeColors[i];
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(backRight - 1, backRY + 0.5);
        ctx.lineTo(frontRight - 2, frontRY + 0.5);
        ctx.stroke();
      }
    }
  } else if (isNycStage) {
    if (stage8Zone === 'subway_car') {
      ensureStage9SubwaySpritesLoaded();
      const floorBotY = laneTop + Math.round(laneHeight * 0.73);
      const aisleH = Math.max(24, floorBotY - roadTop);
      const floorSprite = stage9SubwayAssets.floor;
      const floorSize = getRooftopSpriteSize(floorSprite);

      if (floorSprite && floorSize.w > 0 && floorSize.h > 0) {
        // Illustrated ribbed dark-grey tiled NYC subway car floor (top 78% of floor sheet; bottom 22% metal sill draws in foreground)
        const srcFloorH = Math.round(floorSize.h * 0.78);
        const tileW = Math.max(
          80,
          Math.round(aisleH * (floorSize.w / Math.max(1, srcFloorH)))
        );
        const floorOff = -(((groundScroll % tileW) + tileW) % tileW);
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        for (let tx = floorOff; tx < viewW + tileW; tx += tileW) {
          ctx.drawImage(
            floorSprite,
            0,
            0,
            floorSize.w,
            srcFloorH,
            tx,
            roadTop,
            tileW + 1,
            aisleH + 2
          );
        }
        ctx.restore();

        // Subtle recessed bench shadow lip along the top edge where seats meet the floor
        ctx.fillStyle = 'rgba(9, 9, 11, 0.45)';
        ctx.fillRect(0, roadTop, viewW, 3);
        // Subtle overhead fluorescent light gleam down the center aisle
        ctx.fillStyle = 'rgba(254, 240, 138, 0.05)';
        ctx.fillRect(
          0,
          roadTop + Math.round(aisleH * 0.25),
          viewW,
          Math.max(10, Math.round(aisleH * 0.36))
        );
      } else {
        // Fallback while sprite finishes decoding
        ctx.fillStyle = '#09090b';
        ctx.fillRect(0, roadTop, viewW, 2);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
        ctx.fillRect(0, roadTop + 2, viewW, 5);

        const treadStep = 34;
        const treadOff = -(groundScroll % treadStep);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
        for (let tx = treadOff; tx < viewW; tx += treadStep) {
          ctx.fillRect(tx, roadTop + 2, 1, roadH);
        }
        ctx.fillStyle = 'rgba(254, 240, 138, 0.07)';
        ctx.fillRect(0, roadTop + 14, viewW, Math.max(12, Math.round(laneHeight * 0.24)));
        ctx.fillStyle = 'rgba(234, 179, 8, 0.34)';
        ctx.fillRect(0, roadTop + Math.round(laneHeight * 0.26), viewW, 1);
      }

      // Cheering subway passengers seated squarely on the orange & blue chairs behind the fight aisle
      const passA = stage9SubwayAssets.passengersA;
      const passB = stage9SubwayAssets.passengersB;
      const passASize = getRooftopSpriteSize(passA);
      const passBSize = getRooftopSpriteSize(passB);
      if (
        (passA && passASize.w > 0 && passASize.h > 0) ||
        (passB && passBSize.w > 0 && passBSize.h > 0)
      ) {
        const subwayPanelW = 340;
        const subwayScroll = Math.floor(cameraX * 0.82);
        const startCar = Math.floor(subwayScroll / subwayPanelW) - 1;
        const endCar = startCar + Math.ceil(viewW / subwayPanelW) + 2;
        const seatCellH = Math.round(bldgLayerH * 0.63);
        const seatCellW = Math.round(seatCellH * (264 / 304));
        const bootsFloorY = roadTop + 2;
        const drawY = Math.round(bootsFloorY - seatCellH);

        // Two alternating rhythmic chant cycles so the two seated trios trade chants cleanly:
        // Group A: "UNDERDOG!" -> "KNOCK'UM OUT!!!" while Group B claps,
        // then Group B: "UN-" -> "-DER-" -> "DOG!" while Group A claps!
        const seqA = [0, 1, 2, 3, 3, 4, 5, 4, 5, 6, 7, 6, 2, 1];
        const seqB = [6, 7, 1, 2, 0, 1, 2, 3, 3, 4, 4, 5, 5, 6];
        const beatIdx = Math.floor(time * 2.85);

        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        for (let t = startCar; t <= endCar; t++) {
          const tx = t * subwayPanelW - subwayScroll;
          const carPhase = Math.abs(t * 3);

          const drawTrio = (
            sheet: HTMLCanvasElement | HTMLImageElement | null,
            sheetSize: { w: number; h: number },
            centerRatio: number,
            seq: number[]
          ) => {
            if (!sheet || sheetSize.w <= 0 || sheetSize.h <= 0) return;
            const frameIdx = seq[(beatIdx + carPhase) % seq.length];
            const col = frameIdx % 4;
            const row = Math.floor(frameIdx / 4);
            const srcW = Math.floor(sheetSize.w / 4);
            const srcH = Math.floor(sheetSize.h / 2);
            const drawX = Math.round(tx + subwayPanelW * centerRatio - seatCellW * 0.5);
            // Subtle contact shadow grounding their boots on the subway car aisle floor
            ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
            ctx.fillRect(
              drawX + Math.round(seatCellW * 0.08),
              bootsFloorY - 2,
              Math.round(seatCellW * 0.84),
              3
            );
            ctx.drawImage(
              sheet,
              col * srcW,
              row * srcH,
              srcW,
              srcH,
              drawX,
              drawY,
              seatCellW,
              seatCellH
            );
          };

          drawTrio(passA, passASize, 0.486, seqA);
          drawTrio(passB, passBSize, 0.716, seqB);
        }
        ctx.restore();
      }
    } else if (stage8Zone === 'subway_stairs') {
      // Ascending 2.5D concrete NYC subway exit steps going up left-to-right
      const firstWorldStep = Math.floor((groundScroll - STAGE8_STAIR_START_X) / STAGE8_STAIR_STEP_W) - 1;
      const lastWorldStep = firstWorldStep + Math.ceil(viewW / STAGE8_STAIR_STEP_W) + 3;

      for (let s = firstWorldStep; s <= lastWorldStep; s++) {
        const wx = STAGE8_STAIR_START_X + s * STAGE8_STAIR_STEP_W;
        const sx = wx - groundScroll;
        const clampedStep = Math.max(0, Math.min(STAGE8_STAIR_STEPS, s));
        const elev = Math.round(clampedStep * STAGE8_STAIR_STEP_H);
        const stepTopY = curbY + 1 - elev;
        const stepBotY = Math.min(viewH, curbY + laneHeight + 10 - elev);

        // White/gritty tiled stairwell wall section filling gap above rising steps
        if (stepTopY < curbY + 2) {
          ctx.fillStyle = '#273035';
          ctx.fillRect(sx, stepTopY - 4, STAGE8_STAIR_STEP_W + 1, 5);
        }

        // Dark concrete under-void below the ascending staircase
        if (stepBotY < viewH) {
          ctx.fillStyle = '#090b10';
          ctx.fillRect(sx, stepBotY, STAGE8_STAIR_STEP_W + 1, viewH - stepBotY);
        }

        // Concrete stair tread deck
        const isStepZone = s >= 0 && s < STAGE8_STAIR_STEPS;
        ctx.fillStyle = isStepZone ? (s % 2 === 0 ? '#2b303a' : '#252a33') : '#232730';
        ctx.fillRect(sx, stepTopY, STAGE8_STAIR_STEP_W + 1, Math.max(20, stepBotY - stepTopY));

        // Gritty tread lines & back baseboard edge
        ctx.fillStyle = '#09090b';
        ctx.fillRect(sx, stepTopY - 1, STAGE8_STAIR_STEP_W + 1, 2);

        if (s >= 0 && s <= STAGE8_STAIR_STEPS) {
          // Crisp vertical concrete stair riser + NYC yellow anti-slip safety nosing strip
          ctx.fillStyle = '#09090b';
          ctx.fillRect(sx - 2, stepTopY, 2, Math.max(20, stepBotY - stepTopY));
          ctx.fillStyle = '#ca8a04';
          ctx.fillRect(sx, stepTopY + 1, 3, Math.max(18, stepBotY - stepTopY - 1));
          ctx.fillStyle = '#fde047';
          ctx.fillRect(sx + 1, stepTopY + 2, 1, Math.max(16, stepBotY - stepTopY - 3));
        }

        // Subtle back-wall green steel handrail following the incline
        ctx.fillStyle = '#14532d';
        ctx.fillRect(sx, stepTopY - 14, STAGE8_STAIR_STEP_W + 1, 2);
      }
    } else if (stage8Zone === 'subway_station') {
      // Custom dark-comic subway station hallway floor sprite (weathered tiles + top/bottom yellow safety strips)
      ensureStage9SubwaySpritesLoaded();
      const stationFloorImg = stage9SubwayAssets.stationFloor;
      if (stationFloorImg) {
        const floorSize = getRooftopSpriteSize(stationFloorImg);
        const floorTop = Math.max(0, roadTop - 3);
        const floorH = Math.max(40, viewH - floorTop + 1);
        const tileW = Math.max(
          260,
          Math.round(floorH * (floorSize.w / Math.max(1, floorSize.h)))
        );
        const floorOff = -(((groundScroll % tileW) + tileW) % tileW);
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        for (let tx = floorOff - tileW; tx < viewW + tileW; tx += tileW) {
          ctx.drawImage(stationFloorImg, tx, floorTop, tileW + 1, floorH);
        }
        ctx.restore();
        ctx.imageSmoothingEnabled = false;

        // Subtle contact shadow right where the tiled hallway wall meets the floor
        ctx.fillStyle = 'rgba(9, 9, 11, 0.36)';
        ctx.fillRect(0, floorTop, viewW, 2);
      } else {
        // Fallback while sprite finishes decoding
        const tileStep = 42;
        const tileOff = -(groundScroll % tileStep);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
        for (let tx = tileOff; tx < viewW; tx += tileStep) {
          ctx.fillRect(tx, roadTop, 1, roadH);
        }
        const safetyY = roadTop + Math.max(24, laneHeight - 10);
        ctx.fillStyle = '#09090b';
        ctx.fillRect(0, safetyY - 1, viewW, 5);
        ctx.fillStyle = '#eab308';
        ctx.fillRect(0, safetyY, viewW, 3);
        for (let bx = tileOff; bx < viewW; bx += 12) {
          ctx.fillStyle = '#a16207';
          ctx.fillRect(bx, safetyY + 1, 4, 1);
        }
      }
    } else if (stage8Zone === 'skyscraper_hall') {
      // Custom Champ Tower lobby ornate royal carpet floor sprite with gold/brass trim
      ensureStage9SubwaySpritesLoaded();
      const lobbyFloorImg = stage9SubwayAssets.towerLobbyFloor;
      if (lobbyFloorImg) {
        const floorSize = getRooftopSpriteSize(lobbyFloorImg);
        const floorTop = Math.max(0, roadTop - 3);
        const floorH = Math.max(40, viewH - floorTop + 1);
        const tileW = Math.max(
          240,
          Math.round(floorH * (floorSize.w / Math.max(1, floorSize.h)))
        );
        const floorOff = -(((groundScroll % tileW) + tileW) % tileW);
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        for (let tx = floorOff - tileW; tx < viewW + tileW; tx += tileW) {
          ctx.drawImage(lobbyFloorImg, tx, floorTop, tileW + 1, floorH);
        }
        ctx.restore();
        ctx.imageSmoothingEnabled = false;

        // Subtle contact shadow where the panoramic tower wall sill meets the top brass carpet edge
        ctx.fillStyle = 'rgba(9, 9, 11, 0.34)';
        ctx.fillRect(0, floorTop, viewW, 2);
      } else {
        // Fallback while sprite finishes decoding
        const tileStep = 48;
        const tileOff = -(groundScroll % tileStep);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
        for (let tx = tileOff; tx < viewW; tx += tileStep) {
          ctx.fillRect(tx, roadTop, 1, roadH);
        }
        ctx.fillStyle = 'rgba(250, 204, 21, 0.08)';
        ctx.fillRect(0, roadTop + 2, viewW, 12);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.06)';
        ctx.fillRect(0, roadTop + 14, viewW, 10);
        for (let b = firstBlock; b <= lastBlock; b++) {
          const bx = b * blockStep - groundScroll;
          ctx.fillStyle = 'rgba(250, 204, 21, 0.09)';
          ctx.beginPath();
          ctx.ellipse(bx + 48, roadTop + Math.round(laneHeight * 0.46), 30, 9, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else {
      // Inside The Champ's Luxury Skyscraper Penthouse:
      // 1) Locked Stone Penthouse Floor synced to flickering bright-to-dark chandelier lights
      ensureStage9ChampPenthouseSpritesLoaded();
      const lightState = getChampPenthouseLightState(time);
      const floorSprite = stage9ChampFloorSprites[0];
      if (floorSprite) {
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(floorSprite, 0, roadTop - 3, viewW, roadH + 4);
        ctx.restore();
        ctx.imageSmoothingEnabled = false;
      } else {
        const pentFloorGrad = ctx.createLinearGradient(0, roadTop, 0, viewH);
        pentFloorGrad.addColorStop(0, '#443b32');
        pentFloorGrad.addColorStop(0.6, '#332c25');
        pentFloorGrad.addColorStop(1, '#221d18');
        ctx.fillStyle = pentFloorGrad;
        ctx.fillRect(0, roadTop, viewW, roadH);
      }

      // Sync dark moody veil across floor when chandelier dims/flickers dark
      const floorDarkAlpha = Math.max(0, (1 - lightState.brightness) * 0.46);
      if (floorDarkAlpha > 0.015) {
        ctx.fillStyle = `rgba(4, 7, 16, ${floorDarkAlpha.toFixed(3)})`;
        ctx.fillRect(0, roadTop - 2, viewW, roadH + 3);
      }

      const ringLeftSX = STAGE8_PENTHOUSE_RING_LEFT - groundScroll;
      const ringRightSX = STAGE8_PENTHOUSE_RING_RIGHT - groundScroll;
      const rect = getStage9ChampRingRect(ringLeftSX, ringRightSX, metrics);

      // 2) The Champ's Gold Leather Heavy Bag off to the LEFT side of the compact ring
      // Positioned in the open penthouse left wing where the full ceiling-to-floor chain & full swing arc are visible!
      // Smooth full pendulum cycle: Q0 (far left) -> Q3 (mid left) -> Q1 (center) -> Q2 (far right) -> Q1 -> Q3
      const bagCycle = [0, 3, 1, 2, 1, 3];
      const bagFrameIdx = bagCycle[Math.floor(time * 3.1) % bagCycle.length];
      const bagSprite =
        stage9ChampBagSprites[bagFrameIdx] ?? stage9ChampBagSprites[1];
      if (bagSprite) {
        // Place off to the left of the compact ring with plenty of clearance for its full left-to-right swing
        const leftOpenSpace = Math.max(48, rect.x);
        const bagPivotX = Math.max(
          30,
          Math.min(rect.x - 16, Math.round(leftOpenSpace * 0.56))
        );
        const bagTopY = 2;
        const bagH = Math.min(
          Math.round(laneTop + laneHeight * 0.44),
          Math.max(108, Math.round(viewH * 0.58))
        );
        const bagW = Math.round(bagH * (104 / 260));

        // Grounded swinging shadow on the penthouse stone floor beneath the gold heavy bag
        const swingShadowOffset =
          bagFrameIdx === 0
            ? -Math.round(bagW * 0.24)
            : bagFrameIdx === 3
            ? -Math.round(bagW * 0.14)
            : bagFrameIdx === 2
            ? Math.round(bagW * 0.22)
            : 0;
        ctx.fillStyle = 'rgba(8, 6, 4, 0.46)';
        ctx.beginPath();
        ctx.ellipse(
          bagPivotX + swingShadowOffset,
          Math.max(roadTop + 10, bagTopY + bagH + 2),
          Math.round(bagW * 0.22),
          3.0,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();

        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(
          bagSprite,
          Math.round(bagPivotX - bagW * 0.5),
          bagTopY,
          bagW,
          bagH
        );
        ctx.restore();
        ctx.imageSmoothingEnabled = false;
      }

      // 3) Compact Puncher's THE CHAMP Boxing Ring (smaller footprint — less room to dance around!)
      if (stage9ChampRingBackSprite) {
        // Warm golden chandelier spotlight pool spilling around THE CHAMP's ring when lights are bright
        if (lightState.brightness > 0.28) {
          const poolAlpha = ((lightState.brightness - 0.25) / 0.75) * 0.24;
          const spotGlow = ctx.createRadialGradient(
            Math.round(rect.x + rect.w * 0.5),
            Math.round(rect.y + rect.h * 0.5),
            Math.round(rect.w * 0.12),
            Math.round(rect.x + rect.w * 0.5),
            Math.round(rect.y + rect.h * 0.5),
            Math.round(rect.w * 0.62)
          );
          spotGlow.addColorStop(0, `rgba(255, 236, 170, ${poolAlpha.toFixed(3)})`);
          spotGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = spotGlow;
          ctx.fillRect(rect.x - 26, rect.y - 12, rect.w + 52, rect.h + 24);
        }

        // Grounded dark platform shadow on the stone floor beneath THE CHAMP's ring
        ctx.fillStyle = 'rgba(6, 5, 4, 0.58)';
        ctx.beginPath();
        ctx.ellipse(
          Math.round(rect.x + rect.w * 0.5),
          rect.y + rect.h - 4,
          Math.round(rect.w * 0.48),
          9,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();

        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(
          stage9ChampRingBackSprite,
          2,
          2,
          stage9ChampRingBackSprite.width - 4,
          stage9ChampRingBackSprite.height - 4,
          rect.x,
          rect.y,
          rect.w,
          rect.h
        );
        ctx.restore();
        ctx.imageSmoothingEnabled = false;
      } else {
        // Compact charcoal & gold fallback ring while THE CHAMP ring sprite decodes
        const backLeft = ringLeftSX + 8;
        const backRight = ringRightSX - 8;
        const frontLeft = ringLeftSX - 2;
        const frontRight = ringRightSX + 2;
        const matTop = roadTop + 6;
        const matBottom = laneTop + laneHeight - 10;

        ctx.fillStyle = '#09090b';
        ctx.fillRect(frontLeft - 2, matBottom - 1, frontRight - frontLeft + 4, 10);
        ctx.fillStyle = '#292524';
        ctx.fillRect(frontLeft, matBottom, frontRight - frontLeft, 8);
        ctx.fillStyle = '#1c1917';
        ctx.beginPath();
        ctx.moveTo(backLeft, matTop);
        ctx.lineTo(backRight, matTop);
        ctx.lineTo(frontRight, matBottom);
        ctx.lineTo(frontLeft, matBottom);
        ctx.closePath();
        ctx.fill();
      }
    }
  } else if (isInsideTent) {
    // Inside the Big-Top Boxing Arena: Gypsy King's illustrated burgundy boxing ring
    // aligned cleanly to STAGE6_RING_LEFT..STAGE6_RING_RIGHT!
    ensureStage6GypsyRingSpritesLoaded();
    const ringLeftSX = STAGE6_RING_LEFT - groundScroll;
    const ringRightSX = STAGE6_RING_RIGHT - groundScroll;
    const backLeft = ringLeftSX + 8;
    const backRight = ringRightSX - 8;
    const frontLeft = ringLeftSX - 3;
    const frontRight = ringRightSX + 3;
    const matTop = roadTop + 5;
    const matBottom = laneTop + laneHeight - 10;
    const matH = Math.max(44, matBottom - matTop);

    const sawdustGrad = ctx.createLinearGradient(0, roadTop, 0, viewH);
    sawdustGrad.addColorStop(0, '#2a1811');
    sawdustGrad.addColorStop(0.55, '#1f120d');
    sawdustGrad.addColorStop(1, '#140b08');
    ctx.fillStyle = sawdustGrad;
    ctx.fillRect(0, roadTop, viewW, roadH);

    const rect = getStage6GypsyRingRect(ringLeftSX, ringRightSX, metrics);
    if (stage6GypsyRingBackSprite) {
      // Grounded dark arena shadow directly beneath the ring base
      ctx.fillStyle = 'rgba(0, 0, 0, 0.52)';
      ctx.beginPath();
      ctx.ellipse(
        Math.round(rect.x + rect.w * 0.5),
        rect.y + rect.h - 2,
        Math.round(rect.w * 0.52),
        10,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(
        stage6GypsyRingBackSprite,
        2,
        2,
        stage6GypsyRingBackSprite.width - 4,
        stage6GypsyRingBackSprite.height - 4,
        rect.x,
        rect.y,
        rect.w,
        rect.h
      );
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    } else {
      // Fallback procedural ring while sprite decodes
      ctx.fillStyle = '#09090b';
      ctx.fillRect(frontLeft - 2, matBottom - 1, frontRight - frontLeft + 4, 11);
      const apronW = Math.max(10, frontRight - frontLeft);
      const apronStripes = 16;
      for (let i = 0; i < apronStripes; i++) {
        const sx = frontLeft + (i * apronW) / apronStripes;
        const sw = apronW / apronStripes + 1;
        ctx.fillStyle = i % 2 === 0 ? '#991b1b' : '#e7d8b9';
        ctx.fillRect(sx, matBottom, sw, 9);
      }
      ctx.fillStyle = '#facc15';
      ctx.fillRect(frontLeft, matBottom, apronW, 2);

      ctx.fillStyle = '#271a18';
      ctx.beginPath();
      ctx.moveTo(backLeft - 2, matTop - 2);
      ctx.lineTo(backRight + 2, matTop - 2);
      ctx.lineTo(frontRight + 2, matBottom + 1);
      ctx.lineTo(frontLeft - 2, matBottom + 1);
      ctx.closePath();
      ctx.fill();

      const matGrad = ctx.createLinearGradient(0, matTop, 0, matBottom);
      matGrad.addColorStop(0, '#5a181c');
      matGrad.addColorStop(0.5, '#6b1e23');
      matGrad.addColorStop(1, '#4a1216');
      ctx.fillStyle = matGrad;
      ctx.beginPath();
      ctx.moveTo(backLeft, matTop);
      ctx.lineTo(backRight, matTop);
      ctx.lineTo(frontRight, matBottom);
      ctx.lineTo(frontLeft, matBottom);
      ctx.closePath();
      ctx.fill();

      const centerX = Math.round((frontLeft + frontRight) * 0.5);
      const centerY = matTop + Math.round(matH * 0.48);
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, 28, 10, 0, 0, Math.PI * 2);
      ctx.stroke();

      const backRopeTop = matTop - 32;
      const backPosts = [
        { x: backLeft - 4, pad: '#b91c1c', hi: '#f87171', dark: '#7f1d1d' },
        { x: backRight - 6, pad: '#1d4ed8', hi: '#60a5fa', dark: '#1e3a8a' },
      ];
      for (const p of backPosts) {
        ctx.fillStyle = '#09090b';
        ctx.fillRect(p.x - 1, backRopeTop - 1, 11, 35);
        ctx.fillStyle = p.pad;
        ctx.fillRect(p.x, backRopeTop, 9, 33);
        ctx.fillStyle = p.hi;
        ctx.fillRect(p.x + 1, backRopeTop + 1, 2, 31);
        ctx.fillStyle = p.dark;
        ctx.fillRect(p.x + 7, backRopeTop + 1, 2, 31);
      }

      const backRopeOffsets = [29, 19, 9];
      const ropeColors = ['#dc2626', '#fef3c7', '#dc2626'];
      for (let i = 0; i < backRopeOffsets.length; i++) {
        const backRY = matTop - backRopeOffsets[i];
        const frontRY = matBottom - backRopeOffsets[i];

        ctx.fillStyle = '#09090b';
        ctx.fillRect(backLeft, backRY - 1, backRight - backLeft, 3);
        ctx.fillStyle = ropeColors[i];
        ctx.fillRect(backLeft, backRY, backRight - backLeft, 1.5);

        ctx.strokeStyle = '#09090b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(backLeft + 1, backRY + 0.5);
        ctx.lineTo(frontLeft + 2, frontRY + 0.5);
        ctx.stroke();
        ctx.strokeStyle = ropeColors[i];
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(backLeft + 1, backRY + 0.5);
        ctx.lineTo(frontLeft + 2, frontRY + 0.5);
        ctx.stroke();

        ctx.strokeStyle = '#09090b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(backRight - 1, backRY + 0.5);
        ctx.lineTo(frontRight - 2, frontRY + 0.5);
        ctx.stroke();
        ctx.strokeStyle = ropeColors[i];
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(backRight - 1, backRY + 0.5);
        ctx.lineTo(frontRight - 2, frontRY + 0.5);
        ctx.stroke();
      }
    }

    // Prowling circus Lion (left opening) & Tiger (right opening) outside Gypsy King's ring,
    // pacing along the sawdust aisles and periodically jumping/lunging toward the boxing ring.
    if (stage6LionFrames[0] || stage6TigerFrames[0]) {
      const frontCrowdTop = Math.round(viewH - Math.max(36, Math.min(54, Math.round(viewH * 0.175))) + 10);
      const backFootY = Math.round(rect.matTop + 12);
      const frontFootY = Math.max(
        backFootY + 24,
        Math.min(Math.round(rect.y + rect.h - 2), frontCrowdTop)
      );
      const catBaseSize = Math.max(48, Math.min(62, Math.round(rect.h * 0.44)));

      if (stage6LionFrames[0] && rect.x > 16) {
        const leftOpen = Math.max(32, rect.x);
        const leftBaseX = Math.max(
          24,
          Math.round(rect.x - Math.max(22, Math.min(34, leftOpen * 0.48)))
        );
        drawStage6ProwlingBigCat(
          ctx,
          stage6LionFrames,
          'left',
          leftBaseX,
          backFootY,
          frontFootY,
          catBaseSize,
          time,
          0
        );
      }

      if (stage6TigerFrames[0] && rect.x + rect.w < viewW - 16) {
        const rightEdge = rect.x + rect.w;
        const rightOpen = Math.max(32, viewW - rightEdge);
        const rightBaseX = Math.min(
          viewW - 24,
          Math.round(rightEdge + Math.max(22, Math.min(34, rightOpen * 0.48)))
        );
        drawStage6ProwlingBigCat(
          ctx,
          stage6TigerFrames,
          'right',
          rightBaseX,
          backFootY,
          frontFootY,
          catBaseSize,
          time,
          4.1
        );
      }
    }
  } else if (isBackyardStage) {
    ensureStage7BackyardGrassLoaded();
    if (stage7BackyardGrassSprite) {
      // Illustrated mowed-stripe backyard grass surface tiled seamlessly across Big G's yard
      const lawnTop = Math.max(0, curbY - 1);
      const lawnH = Math.max(40, viewH - lawnTop);
      const tileW = Math.max(
        260,
        Math.round(
          lawnH *
            (stage7BackyardGrassSprite.width /
              Math.max(1, stage7BackyardGrassSprite.height))
        )
      );
      const startTile = Math.floor(groundScroll / tileW) - 1;
      const endTile = startTile + Math.ceil(viewW / tileW) + 2;
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      for (let t = startTile; t <= endTile; t++) {
        const tx = t * tileW - groundScroll;
        const flip = Math.abs(t) % 2 === 1;
        if (flip) {
          ctx.save();
          ctx.translate(tx + tileW + 1, lawnTop);
          ctx.scale(-1, 1);
          ctx.drawImage(stage7BackyardGrassSprite, 0, 0, tileW + 2, lawnH);
          ctx.restore();
        } else {
          ctx.drawImage(stage7BackyardGrassSprite, tx, lawnTop, tileW + 2, lawnH);
        }
      }
      // Subtle grounded shade right along the backyard patio/pool transition edge
      const topShade = ctx.createLinearGradient(0, lawnTop, 0, lawnTop + 9);
      topShade.addColorStop(0, 'rgba(18, 32, 10, 0.36)');
      topShade.addColorStop(1, 'rgba(18, 32, 10, 0)');
      ctx.fillStyle = topShade;
      ctx.fillRect(0, lawnTop, viewW, 9);
      ctx.restore();
    } else {
      // Fallback procedural mowed green backyard lawn while sprite decodes
      ctx.fillStyle = '#588c32';
      for (let gy = roadTop + 4; gy < viewH; gy += 14) {
        ctx.fillRect(0, gy, viewW, 6);
      }
      for (let g = 0; g < 36; g++) {
        const gx = ((g * 47 + 19 - Math.floor(groundScroll * 0.9)) % (viewW + 40) + viewW + 40) % (viewW + 40) - 20;
        const gy = roadTop + 4 + ((g * 29) % Math.max(20, roadH - 12));
        ctx.fillStyle = g % 2 === 0 ? '#2f5418' : '#74ad43';
        ctx.fillRect(gx, gy, 2, 2);
        ctx.fillRect(gx + 2, gy - 1, 1, 2);
      }
    }

    const ringLeftSX = STAGE7_BACKYARD_RING_LEFT - groundScroll;
    const ringRightSX = STAGE7_BACKYARD_RING_RIGHT - groundScroll;
    const ringW = ringRightSX - ringLeftSX;
    const matTop = roadTop + 4;
    const matBottom = laneTop + laneHeight - 2;
    const matH = Math.max(46, matBottom - matTop);

    const ringRect = getStage7BigGRingRect(ringLeftSX, ringRightSX, metrics);

    ensureStage7BigGRingSpritesLoaded();
    ensureStage7BackyardCrowdAndCoolerLoaded();

    // Animated illustrated cheering crowds standing on BOTH the left side and right side of Big G's ring
    const crowdTargetH = Math.round(ringRect.h * 0.96);
    const crowdBottomY = Math.round(ringRect.y + ringRect.h + 2);
    const innerFrameIdx = Math.floor(time * 3.8) % 2;
    const outerFrameIdx = Math.floor(time * 3.8 + 1) % 2;
    const innerBobY = innerFrameIdx === 1 ? -1 : 0;
    const outerBobY = outerFrameIdx === 1 ? -1 : 0;

    const drawBackyardCrowdPack = (
      sprite: HTMLCanvasElement | null,
      x: number,
      bottomY: number,
      targetH: number
    ) => {
      if (!sprite || sprite.width <= 0 || sprite.height <= 0) return;
      const drawW = Math.round(targetH * (sprite.width / sprite.height));
      if (x + drawW < -10 || x > viewW + 10) return;
      const drawY = bottomY - targetH;
      // Soft grounded shadow on the backyard grass under the crowd
      ctx.fillStyle = 'rgba(10, 22, 8, 0.38)';
      ctx.beginPath();
      ctx.ellipse(
        Math.round(x + drawW * 0.5),
        bottomY - 2,
        Math.round(drawW * 0.44),
        6,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(sprite, Math.round(x), Math.round(drawY), drawW, targetH);
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    };

    const leftInnerSprite =
      stage7BackyardCrowdLeftInner[innerFrameIdx] ?? stage7BackyardCrowdLeftInner[0];
    const leftOuterSprite =
      stage7BackyardCrowdLeftOuter[outerFrameIdx] ?? stage7BackyardCrowdLeftOuter[0];
    const rightInnerSprite =
      stage7BackyardCrowdRightInner[outerFrameIdx] ?? stage7BackyardCrowdRightInner[0];
    const rightOuterSprite =
      stage7BackyardCrowdRightOuter[innerFrameIdx] ?? stage7BackyardCrowdRightOuter[0];

    // Left side cheering crowds (facing right toward Big G's ring)
    if (leftInnerSprite) {
      const innerW = Math.round(
        crowdTargetH * (leftInnerSprite.width / leftInnerSprite.height)
      );
      const innerLeftX = ringRect.x + 24 - innerW;
      if (leftOuterSprite) {
        const outerH = Math.round(crowdTargetH * 0.94);
        const outerW = Math.round(
          outerH * (leftOuterSprite.width / leftOuterSprite.height)
        );
        drawBackyardCrowdPack(
          leftOuterSprite,
          innerLeftX - outerW * 0.72,
          crowdBottomY - 3 + outerBobY,
          outerH
        );
      }
      drawBackyardCrowdPack(
        leftInnerSprite,
        innerLeftX,
        crowdBottomY + innerBobY,
        crowdTargetH
      );
    }

    // Right side cheering crowds (facing left toward Big G's ring)
    if (rightInnerSprite) {
      const innerW = Math.round(
        crowdTargetH * (rightInnerSprite.width / rightInnerSprite.height)
      );
      const innerRightX = ringRect.x + ringRect.w - 24;
      if (rightOuterSprite) {
        const outerH = Math.round(crowdTargetH * 0.94);
        drawBackyardCrowdPack(
          rightOuterSprite,
          innerRightX + innerW * 0.72,
          crowdBottomY - 3 + innerBobY,
          outerH
        );
      }
      drawBackyardCrowdPack(
        rightInnerSprite,
        innerRightX,
        crowdBottomY + outerBobY,
        crowdTargetH
      );
    }

    if (stage7BigGRingBackSprite) {
      const rect = ringRect;
      // Grounded dark grass shadow directly beneath Big G's ring base
      ctx.fillStyle = 'rgba(10, 20, 8, 0.48)';
      ctx.beginPath();
      ctx.ellipse(
        Math.round(rect.x + rect.w * 0.5),
        rect.y + rect.h - 2,
        Math.round(rect.w * 0.52),
        10,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(
        stage7BigGRingBackSprite,
        2,
        2,
        stage7BigGRingBackSprite.width - 4,
        stage7BigGRingBackSprite.height - 4,
        rect.x,
        rect.y,
        rect.w,
        rect.h
      );
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    } else {
      // Fallback procedural backyard ring while sprite decodes
      ctx.fillStyle = 'rgba(10, 20, 8, 0.45)';
      ctx.fillRect(ringLeftSX - 5, matTop + 3, ringW + 10, matH + 6);

      ctx.fillStyle = '#09090b';
      ctx.fillRect(ringLeftSX - 3, matTop - 2, ringW + 6, matH + 6);
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(ringLeftSX - 1, matTop, ringW + 2, matH + 3);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(ringLeftSX, matTop + 1, ringW, 2);
      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(ringLeftSX + 3, matTop + 3, ringW - 6, matH - 4);
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(ringLeftSX + 5, matTop + 5, ringW - 10, matH - 8);

      const backRopeTop = matTop - 24;
      const backPosts = [
        { x: ringLeftSX - 1, pad: '#dc2626', hi: '#f87171' },
        { x: ringRightSX - 6, pad: '#2563eb', hi: '#60a5fa' },
      ];
      for (const p of backPosts) {
        ctx.fillStyle = '#09090b';
        ctx.fillRect(p.x - 1, backRopeTop - 2, 9, 28);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(p.x, backRopeTop - 1, 7, 26);
        ctx.fillStyle = p.pad;
        ctx.fillRect(p.x - 1, backRopeTop + 2, 9, 16);
        ctx.fillStyle = p.hi;
        ctx.fillRect(p.x, backRopeTop + 3, 2, 14);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(p.x - 1, backRopeTop + 2, 9, 2);
      }

      const backRopeOffsets = [22, 15, 8];
      const ropeColors = ['#dc2626', '#f8fafc', '#dc2626'];
      for (let i = 0; i < backRopeOffsets.length; i++) {
        const ry = matTop - backRopeOffsets[i];
        ctx.fillStyle = '#09090b';
        ctx.fillRect(ringLeftSX, ry - 1, ringW, 3);
        ctx.fillStyle = ropeColors[i];
        ctx.fillRect(ringLeftSX, ry, ringW, 1.5);
      }
    }
  } else {
    const streetKind = getStreetKindForStage(stageNum);
    if (streetKind) {
      ensureStreetSurfaceLoaded(streetKind);
    }
    const streetSprite = streetKind ? streetSurfaceSprites[streetKind] : null;
    if (streetSprite) {
      // Seamless 1:1 scrolling illustrated street strip (top sidewalk + curb + asphalt + yellow dashes + bottom curb)
      const streetTop = curbY - 2;
      const streetH = Math.max(44, viewH - streetTop);
      const tileW = Math.max(
        180,
        Math.round(streetH * (streetSprite.width / Math.max(1, streetSprite.height)))
      );
      const firstTile = Math.floor(groundScroll / tileW) - 1;
      const lastTile = firstTile + Math.ceil(viewW / tileW) + 2;

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      for (let t = firstTile; t <= lastTile; t++) {
        const tx = t * tileW - groundScroll;
        const flip = Math.abs(t) % 2 === 1;
        if (flip) {
          ctx.save();
          ctx.translate(tx + tileW, streetTop);
          ctx.scale(-1, 1);
          ctx.drawImage(streetSprite, 0, 0, tileW + 1, streetH);
          ctx.restore();
        } else {
          ctx.drawImage(streetSprite, tx, streetTop, tileW + 1, streetH);
        }
      }
      ctx.restore();
      ctx.imageSmoothingEnabled = false;

      // Subtle atmospheric stage glaze (kept clear on Stage 7 so Big G's warm golden street shines naturally)
      if (stageNum !== 7) {
        ctx.save();
        ctx.globalAlpha = stageNum === 6 ? 0.42 : 0.22;
        ctx.fillStyle = cfg.roadTint;
        ctx.fillRect(0, streetTop, viewW, streetH);
        ctx.restore();
      }

      // Grounded building-base contact shadow right along the top edge of the sidewalk
      const curbShadow = ctx.createLinearGradient(0, streetTop, 0, streetTop + 7);
      curbShadow.addColorStop(0, 'rgba(6, 8, 12, 0.45)');
      curbShadow.addColorStop(1, 'rgba(6, 8, 12, 0)');
      ctx.fillStyle = curbShadow;
      ctx.fillRect(0, streetTop, viewW, 7);
    } else {
      // Fallback procedural street blacktop while illustrated street strip decodes
      const dashStep = 46;
      const dashOffset = -(groundScroll % dashStep);
      const centerLineY = roadTop + Math.round(laneHeight * 0.48);
      for (let dx = dashOffset; dx < viewW; dx += dashStep) {
        ctx.fillStyle = '#09090b';
        ctx.fillRect(dx, centerLineY, 20, 3);
        ctx.fillStyle = cfg.roadStripe;
        ctx.fillRect(dx + 1, centerLineY + 1, 18, 1);
      }

      // Small-scale 1:1 scrolling blacktop cracks, patched tar seams, small storm drains & grates
      for (let b = firstBlock; b <= lastBlock; b++) {
        const bx = b * blockStep - groundScroll;
        const seed = Math.abs(b * 41 + stageNum * 17 + 13);

        if (b % 2 === 0) {
          drawComicSmallStormDrain(ctx, bx + 18, roadTop);
        }

        if (b % 3 === 1) {
          const gx = bx + 48 + (seed % 18);
          const gy = roadTop + 14 + (seed % Math.max(16, laneHeight - 28));
          drawComicSmallSewerGrate(ctx, gx, gy);
        }

        // Fine comic-ink blacktop cracks
        const crackY = roadTop + 10 + (seed % Math.max(20, roadH - 24));
        ctx.strokeStyle = 'rgba(9, 9, 11, 0.85)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(bx + 8, crackY);
        ctx.lineTo(bx + 17, crackY + 2);
        ctx.lineTo(bx + 25, crackY + 1);
        ctx.lineTo(bx + 32, crackY + 4);
        ctx.moveTo(bx + 17, crackY + 2);
        ctx.lineTo(bx + 15, crackY + 6);
        ctx.stroke();

        // Small weathered asphalt patch & tiny pebbles
        ctx.fillStyle = '#262a34';
        ctx.fillRect(bx + 52, crackY - 4, 14, 5);
        ctx.fillStyle = '#09090b';
        ctx.fillRect(bx + 52, crackY + 1, 14, 1);

        ctx.fillStyle = '#64748b';
        ctx.fillRect(bx + 28, crackY - 2, 2, 1);
        ctx.fillRect(bx + 74, crackY + 4, 2, 1);
      }
    }
  }

  // Stage 6 outdoor carnival midway sprites are rendered cleanly in drawCarnivalMidwayBackdrop above.

  // =========================================================================
  // STAGE 8 OPEN-TOP COLISEUM: Championship Ring for The Greatest bout
  // =========================================================================
  if (isColiseumArena) {
    // Repaint clean dark navy Coliseum arena floor over street lines
    const arenaFloorGrad = ctx.createLinearGradient(0, roadTop, 0, viewH);
    arenaFloorGrad.addColorStop(0, '#0f172a');
    arenaFloorGrad.addColorStop(0.5, '#172554');
    arenaFloorGrad.addColorStop(1, '#090d1a');
    ctx.fillStyle = arenaFloorGrad;
    ctx.fillRect(0, roadTop, viewW, roadH);

    const ringLeftSX = STAGE7_RING_LEFT - groundScroll;
    const ringRightSX = STAGE7_RING_RIGHT - groundScroll;
    if (ringRightSX > -30 && ringLeftSX < viewW + 30) {
      const backLeft = ringLeftSX + 10;
      const backRight = ringRightSX - 10;
      const frontLeft = ringLeftSX - 2;
      const frontRight = ringRightSX + 2;
      const matTop = roadTop + 5;
      const matBottom = laneTop + laneHeight - 10;
      const matH = Math.max(44, matBottom - matTop);
      const skirtH = 11;

      // Overhead stadium spotlight halo spilling onto the Coliseum floor around the ring
      const spotCX = Math.round((frontLeft + frontRight) * 0.5);
      const spotCY = Math.round((matTop + matBottom) * 0.5);
      const floorSpot = ctx.createRadialGradient(
        spotCX,
        spotCY,
        32,
        spotCX,
        spotCY,
        Math.round(viewW * 0.48)
      );
      floorSpot.addColorStop(0, 'rgba(254, 249, 195, 0.24)');
      floorSpot.addColorStop(0.65, 'rgba(37, 99, 235, 0.14)');
      floorSpot.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = floorSpot;
      ctx.fillRect(0, roadTop, viewW, roadH);

      // Cheering ringside spectators only when procedural fallback backdrop is showing
      const hasColiseumCrowdSprite = coliseumCrowdFrames.some((f) => f !== null);
      if (!hasColiseumCrowdSprite) {
        for (let cx = 14; cx < viewW - 10; cx += 24) {
          const spec = CLUB_SIDE_CROWD[Math.abs(Math.round(cx * 3)) % CLUB_SIDE_CROWD.length];
          drawClubSpectator(ctx, cx, roadTop + 2, cx < spotCX ? 1 : -1, time, spec, false);
        }
      }

      // Draw The Greatest's new illustrated Championship Ring sprite (white canvas + globe emblem +
      // blue/gold back & side ropes; front ropes & skirt render over fighters in renderStage7RingForeground)
      const rect = getColiseumRingRect(ringLeftSX, ringRightSX, metrics);
      if (coliseumRingBackSprite) {
        // Grounded dark arena shadow directly beneath the ring base
        ctx.fillStyle = 'rgba(0, 0, 0, 0.56)';
        ctx.beginPath();
        ctx.ellipse(
          Math.round(rect.x + rect.w * 0.5),
          rect.y + rect.h - 2,
          Math.round(rect.w * 0.52),
          10,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();

        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(
          coliseumRingBackSprite,
          2,
          2,
          coliseumRingBackSprite.width - 4,
          coliseumRingBackSprite.height - 4,
          rect.x,
          rect.y,
          rect.w,
          rect.h
        );
        ctx.restore();
        ctx.imageSmoothingEnabled = false;
      } else {
        // Fallback procedural Coliseum Ring while sprite decodes
        // Cast stadium shadow underneath the raised Championship Ring
        ctx.fillStyle = 'rgba(0, 0, 0, 0.56)';
        ctx.beginPath();
        ctx.moveTo(backLeft - 10, matTop + 6);
        ctx.lineTo(backRight + 10, matTop + 6);
        ctx.lineTo(frontRight + 12, matBottom + skirtH + 4);
        ctx.lineTo(frontLeft - 12, matBottom + skirtH + 4);
        ctx.closePath();
        ctx.fill();

      // Left entry metal ring steps leading up onto the white canvas
      const stepCenterY = matTop + Math.round(matH * 0.52);
      const stepX = frontLeft - 14;
      ctx.fillStyle = '#09090b';
      ctx.fillRect(stepX - 1, stepCenterY - 10, 15, 22);
      ctx.fillStyle = '#475569';
      ctx.fillRect(stepX, stepCenterY - 9, 5, 20);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(stepX + 5, stepCenterY - 9, 4, 20);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(stepX + 9, stepCenterY - 9, 4, 20);
      ctx.fillStyle = '#2563eb';
      ctx.fillRect(stepX, stepCenterY - 9, 13, 2);
      ctx.fillRect(stepX, stepCenterY + 9, 13, 2);

      // =====================================================================
      // YELLOW RING SKIRT WITH BLUE TRIM (Left side, Right side, & Front!)
      // =====================================================================
      // Left angled side skirt (Yellow body + Royal Blue top & bottom trim)
      ctx.fillStyle = '#09090b';
      ctx.beginPath();
      ctx.moveTo(backLeft - 2, matTop);
      ctx.lineTo(frontLeft - 2, matBottom);
      ctx.lineTo(frontLeft - 2, matBottom + skirtH + 1);
      ctx.lineTo(backLeft - 2, matTop + skirtH - 1);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.moveTo(backLeft - 1, matTop + 1);
      ctx.lineTo(frontLeft - 1, matBottom);
      ctx.lineTo(frontLeft - 1, matBottom + skirtH);
      ctx.lineTo(backLeft - 1, matTop + skirtH - 2);
      ctx.closePath();
      ctx.fill();

      // Blue top & bottom trim on Left side skirt
      ctx.strokeStyle = '#1d4ed8';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(backLeft - 1, matTop + 2);
      ctx.lineTo(frontLeft - 1, matBottom + 1.5);
      ctx.moveTo(backLeft - 1, matTop + skirtH - 3);
      ctx.lineTo(frontLeft - 1, matBottom + skirtH - 1.5);
      ctx.stroke();

      // Right angled side skirt (Yellow body + Royal Blue top & bottom trim)
      ctx.fillStyle = '#09090b';
      ctx.beginPath();
      ctx.moveTo(backRight + 2, matTop);
      ctx.lineTo(frontRight + 2, matBottom);
      ctx.lineTo(frontRight + 2, matBottom + skirtH + 1);
      ctx.lineTo(backRight + 2, matTop + skirtH - 1);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.moveTo(backRight + 1, matTop + 1);
      ctx.lineTo(frontRight + 1, matBottom);
      ctx.lineTo(frontRight + 1, matBottom + skirtH);
      ctx.lineTo(backRight + 1, matTop + skirtH - 2);
      ctx.closePath();
      ctx.fill();

      // Blue top & bottom trim on Right side skirt
      ctx.strokeStyle = '#1d4ed8';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(backRight + 1, matTop + 2);
      ctx.lineTo(frontRight + 1, matBottom + 1.5);
      ctx.moveTo(backRight + 1, matTop + skirtH - 3);
      ctx.lineTo(frontRight + 1, matBottom + skirtH - 1.5);
      ctx.stroke();

      // Front ring skirt: Vibrant Championship Yellow with bold Royal Blue trim!
      const frontSkirtW = frontRight - frontLeft;
      ctx.fillStyle = '#09090b';
      ctx.fillRect(frontLeft - 2, matBottom - 1, frontSkirtW + 4, skirtH + 2);
      const skirtGrad = ctx.createLinearGradient(0, matBottom, 0, matBottom + skirtH);
      skirtGrad.addColorStop(0, '#fde047');
      skirtGrad.addColorStop(0.45, '#facc15');
      skirtGrad.addColorStop(1, '#ca8a04');
      ctx.fillStyle = skirtGrad;
      ctx.fillRect(frontLeft, matBottom, frontSkirtW, skirtH);

      // Subtle vertical cloth drape pleats along the yellow skirt
      for (let px = frontLeft + 10; px < frontRight - 8; px += 14) {
        ctx.fillStyle = 'rgba(161, 98, 7, 0.28)';
        ctx.fillRect(px, matBottom + 2, 2, skirtH - 4);
        ctx.fillStyle = 'rgba(254, 249, 195, 0.34)';
        ctx.fillRect(px + 2, matBottom + 2, 1, skirtH - 4);
      }

      // Bold Royal Blue Top & Bottom Trim + Blue Side Corner Trim on Front Skirt
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(frontLeft, matBottom, frontSkirtW, 2.5);
      ctx.fillRect(frontLeft, matBottom + skirtH - 2.5, frontSkirtW, 2.5);
      ctx.fillRect(frontLeft, matBottom, 4, skirtH);
      ctx.fillRect(frontRight - 4, matBottom, 4, skirtH);
      // Bright sky-blue inner piping along trim
      ctx.fillStyle = '#60a5fa';
      ctx.fillRect(frontLeft + 4, matBottom + 2, frontSkirtW - 8, 0.7);
      ctx.fillRect(frontLeft + 4, matBottom + skirtH - 2.7, frontSkirtW - 8, 0.7);

      // =====================================================================
      // WHITE BOXING CANVAS FLOOR
      // =====================================================================
      ctx.fillStyle = '#09090b';
      ctx.beginPath();
      ctx.moveTo(backLeft - 2, matTop - 2);
      ctx.lineTo(backRight + 2, matTop - 2);
      ctx.lineTo(frontRight + 2, matBottom + 1);
      ctx.lineTo(frontLeft - 2, matBottom + 1);
      ctx.closePath();
      ctx.fill();

      const whiteCanvasGrad = ctx.createLinearGradient(0, matTop, 0, matBottom);
      whiteCanvasGrad.addColorStop(0, '#0f224d');
      whiteCanvasGrad.addColorStop(0.35, '#15316b');
      whiteCanvasGrad.addColorStop(0.75, '#12295c');
      whiteCanvasGrad.addColorStop(1, '#0c1c42');
      ctx.fillStyle = whiteCanvasGrad;
      ctx.beginPath();
      ctx.moveTo(backLeft, matTop);
      ctx.lineTo(backRight, matTop);
      ctx.lineTo(frontRight, matBottom);
      ctx.lineTo(frontLeft, matBottom);
      ctx.closePath();
      ctx.fill();

      // Clean blue & yellow perimeter canvas line inside the white mat
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.55)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(backLeft + 7, matTop + 4);
      ctx.lineTo(backRight - 7, matTop + 4);
      ctx.lineTo(frontRight - 7, matBottom - 4);
      ctx.lineTo(frontLeft + 7, matBottom - 4);
      ctx.closePath();
      ctx.stroke();

      // =====================================================================
      // CENTER CANVAS ARTWORK: "THE GREATEST" WRAPPED AROUND BLUE/YELLOW GLOBE
      // =====================================================================
      const emblem = getGreatestGlobeEmblemCanvas();
      if (emblem) {
        const emblemH = Math.max(36, Math.min(matH - 8, 52));
        const emblemW = Math.round(emblemH * 2.02);
        const centerX = Math.round((frontLeft + frontRight) * 0.5);
        const centerY = matTop + Math.round(matH * 0.5);
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.globalAlpha = 0.94;
        ctx.drawImage(
          emblem,
          Math.round(centerX - emblemW * 0.5),
          Math.round(centerY - emblemH * 0.5),
          emblemW,
          emblemH
        );
        ctx.restore();
        ctx.imageSmoothingEnabled = false;
      }

      // Soft bright overhead Coliseum spotlight bloom across the white canvas
      const matSpot = ctx.createRadialGradient(
        spotCX,
        spotCY,
        8,
        spotCX,
        spotCY,
        Math.round(frontSkirtW * 0.45)
      );
      matSpot.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
      matSpot.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = matSpot;
      ctx.beginPath();
      ctx.moveTo(backLeft, matTop);
      ctx.lineTo(backRight, matTop);
      ctx.lineTo(frontRight, matBottom);
      ctx.lineTo(frontLeft, matBottom);
      ctx.closePath();
      ctx.fill();

      // =====================================================================
      // BACK CORNER POSTS & BLUE + YELLOW BACK & SIDE BOXING ROPES
      // =====================================================================
      const backRopeTop = matTop - 32;
      const backPosts = [
        { x: backLeft - 4, pad: '#1d4ed8', hi: '#60a5fa', dark: '#1e3a8a', cap: '#facc15' },
        { x: backRight - 5, pad: '#eab308', hi: '#fef08a', dark: '#a16207', cap: '#2563eb' },
      ];
      for (const p of backPosts) {
        ctx.fillStyle = '#09090b';
        ctx.fillRect(p.x - 1, backRopeTop - 2, 10, 36);
        ctx.fillStyle = '#475569';
        ctx.fillRect(p.x, backRopeTop - 1, 8, 34);
        ctx.fillStyle = p.cap;
        ctx.fillRect(p.x, backRopeTop - 1, 8, 3);
        ctx.fillStyle = p.pad;
        ctx.fillRect(p.x, backRopeTop + 2, 8, 23);
        ctx.fillStyle = p.hi;
        ctx.fillRect(p.x + 1, backRopeTop + 3, 2, 21);
        ctx.fillStyle = p.dark;
        ctx.fillRect(p.x + 6, backRopeTop + 3, 2, 21);
      }

      // 4 Blue & Yellow Ropes: Back horizontal ropes + Left & Right diagonal side ropes
      const backRopeOffsets = [29, 22, 15, 8];
      const ropeColors = ['#2563eb', '#facc15', '#2563eb', '#facc15'];
      const ropeHighlights = ['#60a5fa', '#fef08a', '#60a5fa', '#fef08a'];
      for (let i = 0; i < backRopeOffsets.length; i++) {
        const backRY = matTop - backRopeOffsets[i];
        const frontRY = matBottom - backRopeOffsets[i];

        // Back horizontal rope
        ctx.fillStyle = '#09090b';
        ctx.fillRect(backLeft, backRY - 1, backRight - backLeft, 3.2);
        ctx.fillStyle = ropeColors[i];
        ctx.fillRect(backLeft, backRY, backRight - backLeft, 1.7);
        ctx.fillStyle = ropeHighlights[i];
        ctx.fillRect(backLeft + 2, backRY, backRight - backLeft - 4, 0.7);

        // Left angled perspective side rope
        ctx.strokeStyle = '#09090b';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(backLeft, backRY + 0.5);
        ctx.lineTo(frontLeft, frontRY + 0.5);
        ctx.stroke();
        ctx.strokeStyle = ropeColors[i];
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(backLeft, backRY + 0.5);
        ctx.lineTo(frontLeft, frontRY + 0.5);
        ctx.stroke();

        // Right angled perspective side rope
        ctx.strokeStyle = '#09090b';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(backRight, backRY + 0.5);
        ctx.lineTo(frontRight, frontRY + 0.5);
        ctx.stroke();
        ctx.strokeStyle = ropeColors[i];
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(backRight, backRY + 0.5);
        ctx.lineTo(frontRight, frontRY + 0.5);
        ctx.stroke();
      }
      }

      // Far-left corner cameraman positioned outside the upper-left end of The Greatest's ring,
      // angled downward-right to film the entire ring from the back-left broadcast corner.
      if (coliseumCameramanRightFrames[0] && rect.x > 14) {
        const camBaseSize = Math.max(54, Math.min(72, Math.round(rect.h * 0.48)));
        const leftSize = Math.round(camBaseSize * 0.88);
        const leftOpen = Math.max(24, rect.x);
        const leftCamX = Math.max(
          20,
          Math.round(rect.x - Math.max(10, Math.min(22, leftOpen * 0.34)))
        );
        const leftCamFootY = Math.round(
          rect.matTop + Math.max(18, (rect.matBottom - rect.matTop) * 0.28)
        );
        drawColiseumRingsideCameraman(
          ctx,
          coliseumCameramanRightFrames,
          leftCamX,
          leftCamFootY,
          leftSize,
          time,
          0,
          1,
          0.068
        );
      }
    }
  }

  // Bottom street apron & small comic foreground props tucked at bottom edge
  const bottomCurbY = laneTop + laneHeight + 2;
  if (bottomCurbY < viewH) {
    if (isColiseumArena) {
      ctx.fillStyle = '#090d1a';
      ctx.fillRect(0, bottomCurbY, viewW, viewH - bottomCurbY);
    } else if (isBackyardStage) {
      ctx.fillStyle = '#2d5016';
      ctx.fillRect(0, bottomCurbY, viewW, 2);
      ctx.fillStyle = '#1b340e';
      ctx.fillRect(0, bottomCurbY + 2, viewW, viewH - (bottomCurbY + 2));
    } else {
      ctx.fillStyle = isNycStage ? '#334155' : '#3f4654';
      ctx.fillRect(0, bottomCurbY, viewW, 2);
      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, bottomCurbY + 2, viewW, 1);
      ctx.fillStyle = isNycStage ? '#0f172a' : '#11131a';
      ctx.fillRect(0, bottomCurbY + 3, viewW, viewH - (bottomCurbY + 3));
      if (patterns.crossHatch) {
        ctx.fillStyle = patterns.crossHatch;
        ctx.fillRect(0, bottomCurbY + 3, viewW, viewH - (bottomCurbY + 3));
      }

      if (!isNycStage) {
        for (let b = firstBlock; b <= lastBlock; b++) {
          const bx = b * blockStep - groundScroll;
          drawBottomStreetProps(ctx, bx, viewH - 2, Math.abs(b + stageNum) % 3);
        }
      }
    }
  }

  // Opposite-end near-right corner cameraman positioned outside the front-right end of
  // The Greatest's ring on the foreground deck, angled upward-left across the whole ring.
  if (isColiseumArena && coliseumCameramanLeftFrames[0]) {
    const ringLeftSX = STAGE7_RING_LEFT - groundScroll;
    const ringRightSX = STAGE7_RING_RIGHT - groundScroll;
    if (ringRightSX > -30 && ringLeftSX < viewW + 30) {
      const rect = getColiseumRingRect(ringLeftSX, ringRightSX, metrics);
      const rightEdge = rect.x + rect.w;
      if (rightEdge < viewW - 14) {
        const camBaseSize = Math.max(54, Math.min(72, Math.round(rect.h * 0.48)));
        const rightSize = Math.round(camBaseSize * 1.06);
        const rightOpen = Math.max(24, viewW - rightEdge);
        const rightCamX = Math.min(
          viewW - 20,
          Math.round(rightEdge + Math.max(16, Math.min(28, rightOpen * 0.46)))
        );
        const rightCamFootY = Math.min(
          viewH - 4,
          Math.round(rect.y + rect.h + 2)
        );
        drawColiseumRingsideCameraman(
          ctx,
          coliseumCameramanLeftFrames,
          rightCamX,
          rightCamFootY,
          rightSize,
          time,
          2.7,
          -1,
          0.068
        );
      }
    }
  }
}

export function renderStreetBackground(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
  stageNum: number,
  skyTop: string,
  skyMid: string,
  skyTint: string,
  metrics: ViewportMetrics,
  useChampRooftop = false,
  penthouseCheerMood: PenthouseCheerMood = 'cheering',
  showChampGirlfriend = true
): void {
  renderComicStageBackground(
    ctx,
    cameraX,
    time,
    stageNum,
    skyTop,
    skyMid,
    skyTint,
    metrics,
    useChampRooftop,
    penthouseCheerMood,
    showChampGirlfriend
  );
}
