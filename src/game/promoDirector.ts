import appLogoUrl from '../assets/app-logo.png';
import { arcadeAudio } from './audio';
import {
  computeViewportMetrics,
  preloadStageBackground,
  ViewportMetrics,
} from './background';
import { BoxingGameEngine } from './engine';
import {
  ensureFighterSpritesLoaded,
  isFighterCoreReady,
  preloadFighterImages,
} from './sprites';
import { getSuperPunchSpec } from './superPunches';
import { FighterPaletteId, InputState, SuperPunchId } from './types';

export type PromoAspect = '16:9' | '9:16';

export type PromoClipId =
  | 'popman_gym'
  | 'clown_carnival'
  | 'champ_rooftop_ko'
  | 'full_ad';

export interface PromoClipInfo {
  id: PromoClipId;
  label: string;
  shortLabel: string;
  description: string;
  durationSec: number;
  hasVoiceover: boolean;
  fileSlug: string;
}

export const PROMO_DURATION_SEC = 52.8;

export const PROMO_CLIPS: PromoClipInfo[] = [
  {
    id: 'full_ad',
    label: 'Full Promo Video (52s)',
    shortLabel: 'Full Promo Video',
    description: 'Fast 2-3s cuts across all 9 stages, street ambushes, super punches, champions & horizontal mode',
    durationSec: PROMO_DURATION_SEC,
    hasVoiceover: true,
    fileSlug: 'full-promo-video',
  },
  {
    id: 'popman_gym',
    label: "1. Pop-Man's Gym (11s)",
    shortLabel: 'Pop-Man Clip',
    description: "Pop-Man circles, holds distance & lands 3 Pop Punches as Under Dog presses forward",
    durationSec: 11.5,
    hasVoiceover: false,
    fileSlug: 'popman-gym-clip',
  },
  {
    id: 'clown_carnival',
    label: '2. Clown Boxer · Carnival (12s)',
    shortLabel: 'Clown Boxer Clip',
    description: "Under Dog battles Clown Boxer outside Gypsy King's tent & evades rushing fire punches",
    durationSec: 12.0,
    hasVoiceover: false,
    fileSlug: 'clown-boxer-carnival-clip',
  },
  {
    id: 'champ_rooftop_ko',
    label: '3. The Champ KO · Rooftop (10s)',
    shortLabel: 'Champ KO Clip',
    description: 'The Champ slips Under Dog, lands his Arching Gold Punch KO & laughs in victory pose',
    durationSec: 10.5,
    hasVoiceover: false,
    fileSlug: 'champ-rooftop-ko-clip',
  },
];

export function getPromoClipInfo(clipId: PromoClipId): PromoClipInfo {
  return PROMO_CLIPS.find((c) => c.id === clipId) ?? PROMO_CLIPS[0];
}

type PromoBeatId =
  | 'intro'
  | 'jump_alley'
  | 'jump_dock'
  | 'jump_market'
  | 'jump_carnival'
  | 'jump_velvet'
  | 'ring_smoke'
  | 'ring_popman'
  | 'ring_greatest'
  | 'ring_gypsy'
  | 'horizontal_showcase'
  | 'super_street_1'
  | 'super_street_2'
  | 'super_champ_stone'
  | 'super_champ_hitman'
  | 'super_champ_sugar'
  | 'super_champ_bigg'
  | 'super_champ_finale'
  | 'cta';

interface PromoBeat {
  id: PromoBeatId;
  start: number;
  end: number;
  headline: string;
  subline: string;
  accent: string;
  tag: string;
  superPunch?: SuperPunchId;
  superFireAt?: number;
  champCounterAt?: number;
}

const PROMO_BEATS: PromoBeat[] = [
  {
    id: 'intro',
    start: 0.0,
    end: 2.5,
    headline: 'WELCOME TO BOX CITY',
    subline: '9 STAGES · STREET BRAWLING · PRO BOXING',
    accent: '#facc15',
    tag: 'BOX CITY',
  },
  {
    id: 'jump_alley',
    start: 2.5,
    end: 5.2,
    headline: '9 STAGES OF ACTION',
    subline: 'JUMPED IN SOUTHSIDE ALLEY · FIGHT BACK!',
    accent: '#f97316',
    tag: 'STAGE 1 · SOUTHSIDE ALLEY',
    superPunch: 'underdog_cross',
    superFireAt: 1.05,
  },
  {
    id: 'jump_dock',
    start: 5.2,
    end: 7.8,
    headline: 'STREET BEAT-EM-UP',
    subline: 'SURROUNDED AT THE DOCKS · SMOKING HOOK!',
    accent: '#fb923c',
    tag: 'STAGE 2 · DOCKSIDE BLOCK',
    superPunch: 'smoke_hook',
    superFireAt: 0.95,
  },
  {
    id: 'jump_market',
    start: 7.8,
    end: 10.5,
    headline: 'FIGHT EVERY TERRITORY',
    subline: 'AMBUSHED IN ASIAN MARKET · STONE BREAKER!',
    accent: '#f59e0b',
    tag: 'STAGE 4 · ASIAN MARKET',
    superPunch: 'stone_breaker',
    superFireAt: 1.0,
  },
  {
    id: 'jump_carnival',
    start: 10.5,
    end: 13.3,
    headline: 'TAKE DOWN TOUGH CREWS',
    subline: 'CLOWN BOXER & CARNIVAL MOB · HITMAN BODY!',
    accent: '#ef4444',
    tag: 'STAGE 6 · MIDWAY CARNIVAL',
    superPunch: 'hitman_body',
    superFireAt: 1.05,
  },
  {
    id: 'jump_velvet',
    start: 13.3,
    end: 16.5,
    headline: 'EARN YOUR TITLE SHOT',
    subline: 'VELVET AVENUE AMBUSH · POP PUNCH BLAST!',
    accent: '#a855f7',
    tag: 'STAGE 5 · VELVET AVENUE',
    superPunch: 'popman_pop',
    superFireAt: 1.15,
  },
  {
    id: 'ring_smoke',
    start: 16.5,
    end: 19.3,
    headline: 'STEP INTO THE RING',
    subline: "SMOKE'S GYM · 1-ON-1 CHAMPIONSHIP BOUT",
    accent: '#f43f5e',
    tag: "STAGE 1 GYM · SMOKE",
    superPunch: 'underdog_cross',
    superFireAt: 1.25,
    champCounterAt: 0.55,
  },
  {
    id: 'ring_popman',
    start: 19.3,
    end: 22.3,
    headline: 'INTENSE 1-ON-1 BOXING',
    subline: 'POP-MAN CIRCLES & FIRES THE POP PUNCH!',
    accent: '#38bdf8',
    tag: "STAGE 4 GYM · POP-MAN",
  },
  {
    id: 'ring_greatest',
    start: 22.3,
    end: 25.6,
    headline: '360° BOXING ACTION',
    subline: 'THE GREATEST · FOOT SHUFFLE & BEE STING!',
    accent: '#facc15',
    tag: 'STAGE 8 COLISEUM · THE GREATEST',
  },
  {
    id: 'ring_gypsy',
    start: 25.6,
    end: 28.6,
    headline: 'HEAVYWEIGHT WARS',
    subline: 'GYPSY KING BIG TOP · GYPSY BOOM SUPER!',
    accent: '#fb923c',
    tag: 'STAGE 6 TENT · GYPSY KING',
    superPunch: 'gypsy_boom',
    superFireAt: 1.25,
    champCounterAt: 0.55,
  },
  {
    id: 'horizontal_showcase',
    start: 28.6,
    end: 31.6,
    headline: 'PLAY HORIZONTALLY',
    subline: 'TURN SIDEWAYS · FULL WIDESCREEN CONTROLS',
    accent: '#22d3ee',
    tag: 'LANDSCAPE & PORTRAIT MODES',
  },
  {
    id: 'super_street_1',
    start: 31.6,
    end: 34.3,
    headline: 'UNLOCK SUPER MOVES',
    subline: 'JUMPED IN MIDTOWN · SWEET SCIENCE FLURRY!',
    accent: '#ec4899',
    tag: 'STAGE 3 · MIDTOWN CORRIDOR',
    superPunch: 'sweet_flurry',
    superFireAt: 0.95,
  },
  {
    id: 'super_street_2',
    start: 34.3,
    end: 36.9,
    headline: 'DEVASTATING PUNCHES',
    subline: 'BACKYARD BRAWL · BIG G CLUB SMASH!',
    accent: '#a855f7',
    tag: "STAGE 7 · BIG G'S BACKYARD",
    superPunch: 'bigg_club',
    superFireAt: 0.95,
  },
  {
    id: 'super_champ_stone',
    start: 36.9,
    end: 39.4,
    headline: 'EXPLOIT WEAKNESSES',
    subline: 'VS STONE HANDS · SMOKING HOOK COUNTER!',
    accent: '#f97316',
    tag: 'STAGE 2 GYM · STONE HANDS',
    superPunch: 'smoke_hook',
    superFireAt: 1.15,
    champCounterAt: 0.45,
  },
  {
    id: 'super_champ_hitman',
    start: 39.4,
    end: 41.8,
    headline: 'FIGHT TO THE TOP',
    subline: 'VS HITMAN · STONE BREAKER BLAST!',
    accent: '#f59e0b',
    tag: "STAGE 3 GYM · HITMAN",
    superPunch: 'stone_breaker',
    superFireAt: 1.05,
    champCounterAt: 0.45,
  },
  {
    id: 'super_champ_sugar',
    start: 41.8,
    end: 44.3,
    headline: 'SEVEN CHAMPIONS',
    subline: 'VS SWEET SCIENCE · HITMAN BODY RIP!',
    accent: '#ec4899',
    tag: 'STAGE 5 CLUB · SWEET SCIENCE',
    superPunch: 'hitman_body',
    superFireAt: 1.1,
    champCounterAt: 0.45,
  },
  {
    id: 'super_champ_bigg',
    start: 44.3,
    end: 46.8,
    headline: 'NINE STAGES',
    subline: 'VS BIG G · GREATEST BEE STING SUPER!',
    accent: '#facc15',
    tag: 'STAGE 7 RING · BIG G',
    superPunch: 'greatest_sting',
    superFireAt: 1.05,
    champCounterAt: 0.45,
  },
  {
    id: 'super_champ_finale',
    start: 46.8,
    end: 49.1,
    headline: 'ONE ULTIMATE GOAL',
    subline: 'VS THE CHAMP · GOLDEN FINISHER CLASH!',
    accent: '#ef4444',
    tag: 'STAGE 9 ROOFTOP · THE CHAMP',
    superPunch: 'champ_gold',
    superFireAt: 1.05,
    champCounterAt: 0.42,
  },
  {
    id: 'cta',
    start: 49.1,
    end: PROMO_DURATION_SEC,
    headline: 'BECOME THE KING',
    subline: 'PLAY PORTRAIT OR HORIZONTALLY · FREE',
    accent: '#34d399',
    tag: 'KING OF BOX CITY',
  },
];

const PROMO_PALETTES: FighterPaletteId[] = [
  'hero',
  'street_black',
  'street_yellow',
  'street_purple',
  'street_red',
  'brawler_alley',
  'brawler_dock',
  'brawler_club',
  'brawler_carnie',
  'clown_boxer',
  'monkey_red',
  'champ_joe',
  'champ_stone',
  'champ_hitman',
  'champ_pacman',
  'champ_sugar',
  'champ_gypsy',
  'champ_greatest',
  'champ_champ',
];

function isDrawableImg(
  img: HTMLImageElement | null | undefined
): img is HTMLImageElement {
  return Boolean(
    img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0
  );
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export class PromoDirector {
  private engine: BoxingGameEngine;
  private bufferCanvas: HTMLCanvasElement;
  private bufferCtx: CanvasRenderingContext2D;
  private aspect: PromoAspect;
  private clipId: PromoClipId;
  private elapsed = 0;
  private activeBeatIdx = -1;
  private attackStepTimer = 0;
  private firedCues = new Set<string>();
  private flashAlpha = 0;
  private calloutText = '';
  private calloutAccent = '#facc15';
  private calloutTimer = 0;
  private trackedCropCenterX: number | null = null;
  private lastInput: InputState = {
    left: false,
    right: false,
    up: false,
    down: false,
    lightPressed: false,
    hookPressed: false,
    straightPressed: false,
    bodyBlastPressed: false,
    dodgePressed: false,
    blockHeld: false,
  };
  private heroPoster: HTMLImageElement | null = null;
  private rosterPoster: HTMLImageElement | null = null;

  constructor(aspect: PromoAspect, clipId: PromoClipId = 'popman_gym') {
    this.aspect = aspect;
    this.clipId = clipId;
    this.engine = new BoxingGameEngine({
      onStageClear: () => {},
      onVictory: () => {},
      onGameOver: () => {},
    });
    this.bufferCanvas = document.createElement('canvas');
    const bctx = this.bufferCanvas.getContext('2d');
    if (!bctx) {
      throw new Error('Could not create offscreen promo canvas');
    }
    this.bufferCtx = bctx;

    preloadFighterImages();
    this.loadPosters();
    this.reset(aspect, clipId);
  }

  private loadPosters(): void {
    if (typeof Image === 'undefined') return;
    const h = new Image();
    h.src = appLogoUrl;
    this.heroPoster = h;

    const r = new Image();
    r.src = '/assets/aistudio/Screenshot_20261203_211419_Google_dc827904.jpg';
    this.rosterPoster = r;
  }

  public async preloadAssets(): Promise<void> {
    preloadFighterImages();
    if (this.clipId === 'popman_gym') {
      ensureFighterSpritesLoaded('hero', false);
      ensureFighterSpritesLoaded('champ_pacman', false);
      preloadStageBackground(4, 'arena');
      const start = performance.now();
      await new Promise<void>((resolve) => {
        const check = () => {
          if (
            (isFighterCoreReady('hero') && isFighterCoreReady('champ_pacman')) ||
            performance.now() - start > 1200
          ) {
            resolve();
            return;
          }
          window.setTimeout(check, 60);
        };
        check();
      });
      return;
    }

    if (this.clipId === 'clown_carnival') {
      ensureFighterSpritesLoaded('hero', false);
      ensureFighterSpritesLoaded('clown_boxer', false);
      preloadStageBackground(6, 'street');
      const start = performance.now();
      await new Promise<void>((resolve) => {
        const check = () => {
          if (
            (isFighterCoreReady('hero') && isFighterCoreReady('clown_boxer')) ||
            performance.now() - start > 1200
          ) {
            resolve();
            return;
          }
          window.setTimeout(check, 60);
        };
        check();
      });
      return;
    }

    if (this.clipId === 'champ_rooftop_ko') {
      ensureFighterSpritesLoaded('hero', false);
      ensureFighterSpritesLoaded('champ_champ', false);
      preloadStageBackground(9, 'arena');
      const start = performance.now();
      await new Promise<void>((resolve) => {
        const check = () => {
          if (
            (isFighterCoreReady('hero') && isFighterCoreReady('champ_champ')) ||
            performance.now() - start > 1200
          ) {
            resolve();
            return;
          }
          window.setTimeout(check, 60);
        };
        check();
      });
      return;
    }

    for (const pal of PROMO_PALETTES) {
      ensureFighterSpritesLoaded(pal, false);
    }
    for (let st = 1; st <= 9; st++) {
      preloadStageBackground(st, 'all');
    }

    // Wait briefly so critical fighter sprites & stage backdrops finish decoding before capture starts
    const corePalettes: FighterPaletteId[] = [
      'hero',
      'street_black',
      'champ_joe',
      'champ_pacman',
      'champ_greatest',
      'champ_sugar',
      'champ_champ',
    ];
    const start = performance.now();
    await new Promise<void>((resolve) => {
      const check = () => {
        const allReady =
          corePalettes.every((p) => isFighterCoreReady(p)) &&
          isDrawableImg(this.heroPoster);
        if (allReady || performance.now() - start > 1800) {
          resolve();
          return;
        }
        window.setTimeout(check, 70);
      };
      check();
    });
  }

  public getOutputDimensions(): { width: number; height: number } {
    return this.aspect === '16:9'
      ? { width: 1280, height: 720 }
      : { width: 720, height: 1280 };
  }

  private getGameMetrics(beatId?: PromoBeatId): ViewportMetrics {
    if (this.aspect === '16:9' || beatId === 'horizontal_showcase') {
      return computeViewportMetrics(1280, 720, false);
    }
    return computeViewportMetrics(720, 1280, false);
  }

  private syncBufferToMetrics(metrics: ViewportMetrics): void {
    if (
      this.bufferCanvas.width !== metrics.viewW ||
      this.bufferCanvas.height !== metrics.viewH
    ) {
      this.bufferCanvas.width = metrics.viewW;
      this.bufferCanvas.height = metrics.viewH;
    }
  }

  private triggerCallout(text: string, accent: string, duration = 1.45): void {
    this.calloutText = text;
    this.calloutAccent = accent;
    this.calloutTimer = duration;
  }

  private fireSuperPunch(id: SuperPunchId, accent: string): void {
    this.engine.setPromoSuperPunch(id);
    const def = getSuperPunchSpec(id);
    this.triggerCallout(`SUPER · ${def.name.toUpperCase()}!`, accent, 1.55);
  }

  public getClipInfo(): PromoClipInfo {
    return getPromoClipInfo(this.clipId);
  }

  public getDuration(): number {
    return this.getClipInfo().durationSec;
  }

  public reset(
    aspect: PromoAspect = this.aspect,
    clipId: PromoClipId = this.clipId
  ): void {
    this.aspect = aspect;
    this.clipId = clipId;
    this.elapsed = 0;
    this.activeBeatIdx = -1;
    this.attackStepTimer = 0;
    this.firedCues.clear();
    this.flashAlpha = 0;
    this.calloutText = '';
    this.calloutTimer = 0;
    this.trackedCropCenterX = null;

    if (this.clipId === 'popman_gym') {
      const metrics = this.getGameMetrics('ring_popman');
      this.syncBufferToMetrics(metrics);
      this.engine.resetRun('CONTENDER', metrics.laneHeight);
      this.engine.setupPromoScene(
        4,
        [
          {
            palette: 'champ_pacman',
            name: 'POP-MAN',
            offsetX: 74,
            y: 0.54,
            hp: 260,
            isBoss: true,
          },
        ],
        45,
        { arenaMode: true, metrics }
      );
      arcadeAudio.playBell();
      return;
    }

    if (this.clipId === 'clown_carnival') {
      const metrics = this.getGameMetrics('jump_carnival');
      this.syncBufferToMetrics(metrics);
      this.engine.resetRun('CONTENDER', metrics.laneHeight);
      this.engine.setupPromoScene(
        6,
        [
          {
            palette: 'clown_boxer',
            name: 'CLOWN BOXER',
            offsetX: 98,
            y: 0.54,
            hp: 260,
            isBoss: true,
          },
        ],
        55,
        {
          arenaMode: false,
          metrics,
          cameraX: 915,
          lockCamera: true,
        }
      );
      arcadeAudio.playBell();
      return;
    }

    if (this.clipId === 'champ_rooftop_ko') {
      const metrics = this.getGameMetrics('super_champ_finale');
      this.syncBufferToMetrics(metrics);
      this.engine.resetRun('CHAMPION', metrics.laneHeight);
      this.engine.setupPromoScene(
        9,
        [
          {
            palette: 'champ_champ',
            name: 'THE CHAMP',
            offsetX: 64,
            y: 0.54,
            hp: 260,
            isBoss: true,
          },
        ],
        60,
        { arenaMode: true, metrics }
      );
      arcadeAudio.playBell();
      return;
    }

    const metrics = this.getGameMetrics('intro');
    this.syncBufferToMetrics(metrics);
    this.engine.resetRun('ROOKIE', metrics.laneHeight);
    this.enterBeat(0);
  }

  public getElapsed(): number {
    return this.elapsed;
  }

  public isFinished(): boolean {
    return this.elapsed >= this.getDuration();
  }

  private enterBeat(beatIdx: number): void {
    this.activeBeatIdx = beatIdx;
    this.attackStepTimer = 0;
    this.firedCues.clear();
    this.calloutTimer = 0;
    this.trackedCropCenterX = null;
    this.flashAlpha = beatIdx === 0 ? 0.45 : 0.65;

    const beat = PROMO_BEATS[beatIdx];
    if (!beat) return;

    const metrics = this.getGameMetrics(beat.id);
    this.syncBufferToMetrics(metrics);

    switch (beat.id) {
      case 'intro': {
        this.engine.setupPromoScene(1, [], 100, {
          arenaMode: false,
          metrics,
          centerPlayer: true,
          lockCamera: true,
        });
        arcadeAudio.playBell();
        break;
      }
      case 'jump_alley': {
        this.engine.setupPromoScene(
          1,
          [
            { palette: 'street_black', name: 'CHOP', offsetX: 46, y: 0.54, hp: 135 },
            { palette: 'street_yellow', name: 'STACHE', offsetX: -48, y: 0.44, hp: 130 },
            { palette: 'street_purple', name: 'SHADE', offsetX: 72, y: 0.66, hp: 120 },
          ],
          100,
          { arenaMode: false, metrics, centerPlayer: true, lockCamera: true }
        );
        break;
      }
      case 'jump_dock': {
        this.engine.setupPromoScene(
          2,
          [
            { palette: 'brawler_dock', name: 'ANCHOR', offsetX: 46, y: 0.54, hp: 140 },
            { palette: 'street_black', name: 'KNUCKLES', offsetX: -48, y: 0.62, hp: 130 },
            { palette: 'brawler_alley', name: 'SCRAPPY', offsetX: 74, y: 0.42, hp: 125 },
          ],
          100,
          { arenaMode: false, metrics, centerPlayer: true, lockCamera: true }
        );
        break;
      }
      case 'jump_market': {
        this.engine.setupPromoScene(
          4,
          [
            { palette: 'brawler_alley', name: 'TYPHOON', offsetX: 46, y: 0.54, hp: 140 },
            { palette: 'brawler_club', name: 'SHEN', offsetX: -48, y: 0.45, hp: 135 },
            { palette: 'street_red', name: 'RAZOR', offsetX: 74, y: 0.66, hp: 125 },
          ],
          100,
          { arenaMode: false, metrics, centerPlayer: true, lockCamera: true }
        );
        break;
      }
      case 'jump_carnival': {
        this.engine.setupPromoScene(
          6,
          [
            { palette: 'clown_boxer', name: 'CLOWN BOXER', offsetX: 52, y: 0.54, hp: 170 },
            { palette: 'brawler_carnie', name: 'BOZO', offsetX: -50, y: 0.44, hp: 130 },
            { palette: 'street_yellow', name: 'HIGHROLLER', offsetX: 78, y: 0.66, hp: 125 },
          ],
          100,
          {
            arenaMode: false,
            metrics,
            cameraX: 915,
            centerPlayer: true,
            lockCamera: true,
          }
        );
        break;
      }
      case 'jump_velvet': {
        this.engine.setupPromoScene(
          5,
          [
            { palette: 'brawler_club', name: 'VELVET', offsetX: 46, y: 0.54, hp: 145 },
            { palette: 'street_purple', name: 'FLATTOP', offsetX: -48, y: 0.62, hp: 135 },
            { palette: 'street_red', name: 'RAZOR', offsetX: 74, y: 0.42, hp: 130 },
          ],
          100,
          { arenaMode: false, metrics, centerPlayer: true, lockCamera: true }
        );
        break;
      }
      case 'ring_smoke': {
        this.engine.setupPromoScene(
          1,
          [
            { palette: 'champ_joe', name: 'SMOKE', offsetX: 58, y: 0.54, hp: 240, isBoss: true },
          ],
          100,
          { arenaMode: true, metrics }
        );
        arcadeAudio.playBell();
        break;
      }
      case 'ring_popman': {
        this.engine.setupPromoScene(
          4,
          [
            { palette: 'champ_pacman', name: 'POP-MAN', offsetX: 66, y: 0.54, hp: 240, isBoss: true },
          ],
          85,
          { arenaMode: true, metrics }
        );
        break;
      }
      case 'ring_greatest': {
        this.engine.setupPromoScene(
          8,
          [
            { palette: 'champ_greatest', name: 'THE GREATEST', offsetX: 66, y: 0.54, hp: 240, isBoss: true },
          ],
          85,
          { arenaMode: true, metrics }
        );
        break;
      }
      case 'ring_gypsy': {
        this.engine.setupPromoScene(
          6,
          [
            { palette: 'champ_gypsy', name: 'GYPSY KING', offsetX: 60, y: 0.54, hp: 240, isBoss: true },
          ],
          100,
          { arenaMode: true, metrics }
        );
        break;
      }
      case 'horizontal_showcase': {
        this.engine.setupPromoScene(
          9,
          [
            { palette: 'champ_champ', name: 'THE CHAMP', offsetX: 74, y: 0.55, hp: 240, isBoss: true },
          ],
          100,
          { arenaMode: true, metrics }
        );
        break;
      }
      case 'super_street_1': {
        this.engine.setupPromoScene(
          3,
          [
            { palette: 'brawler_club', name: 'VIPER', offsetX: 46, y: 0.54, hp: 145 },
            { palette: 'street_black', name: 'CHOP', offsetX: -48, y: 0.44, hp: 135 },
            { palette: 'street_yellow', name: 'STACHE', offsetX: 74, y: 0.66, hp: 130 },
          ],
          100,
          { arenaMode: false, metrics, centerPlayer: true, lockCamera: true }
        );
        break;
      }
      case 'super_street_2': {
        this.engine.setupPromoScene(
          7,
          [
            { palette: 'monkey_red', name: 'RINGO', offsetX: 48, y: 0.54, hp: 140 },
            { palette: 'street_black', name: 'KNUCKLES', offsetX: -48, y: 0.62, hp: 135 },
            { palette: 'street_yellow', name: 'HIGHROLLER', offsetX: 74, y: 0.42, hp: 130 },
          ],
          100,
          { arenaMode: false, metrics, centerPlayer: true, lockCamera: true }
        );
        break;
      }
      case 'super_champ_stone': {
        this.engine.setupPromoScene(
          2,
          [
            { palette: 'champ_stone', name: 'STONE HANDS', offsetX: 58, y: 0.54, hp: 240, isBoss: true },
          ],
          100,
          { arenaMode: true, metrics }
        );
        break;
      }
      case 'super_champ_hitman': {
        this.engine.setupPromoScene(
          3,
          [
            { palette: 'champ_hitman', name: 'HITMAN', offsetX: 58, y: 0.54, hp: 240, isBoss: true },
          ],
          100,
          { arenaMode: true, metrics }
        );
        break;
      }
      case 'super_champ_sugar': {
        this.engine.setupPromoScene(
          5,
          [
            { palette: 'champ_sugar', name: 'SWEET SCIENCE', offsetX: 58, y: 0.54, hp: 240, isBoss: true },
          ],
          100,
          { arenaMode: true, metrics }
        );
        break;
      }
      case 'super_champ_bigg': {
        this.engine.setupPromoScene(
          7,
          [
            { palette: 'street_red', name: 'BIG G', offsetX: 58, y: 0.54, hp: 240, isBoss: true },
          ],
          100,
          { arenaMode: true, metrics }
        );
        break;
      }
      case 'super_champ_finale': {
        this.engine.setupPromoScene(
          9,
          [
            { palette: 'champ_champ', name: 'THE CHAMP', offsetX: 58, y: 0.55, hp: 240, isBoss: true },
          ],
          100,
          { arenaMode: true, metrics }
        );
        arcadeAudio.playBell();
        break;
      }
      case 'cta': {
        this.engine.setupPromoScene(9, [], 100, { arenaMode: true, metrics });
        this.engine.setPromoVictoryPose();
        arcadeAudio.playSpecial();
        break;
      }
    }

    if (beat.superPunch) {
      this.engine.setPromoSuperPunch(beat.superPunch);
    }
  }

  private cueOnce(key: string): boolean {
    if (this.firedCues.has(key)) return false;
    this.firedCues.add(key);
    return true;
  }

  private buildChoreographedInput(dt: number): InputState {
    const empty: InputState = {
      left: false,
      right: false,
      up: false,
      down: false,
      lightPressed: false,
      hookPressed: false,
      straightPressed: false,
      bodyBlastPressed: false,
      dodgePressed: false,
      blockHeld: false,
    };

    const beat = PROMO_BEATS[this.activeBeatIdx];
    if (!beat) return empty;

    const beatTime = this.elapsed - beat.start;
    const { player, enemies } = this.engine.getPromoState();

    // Keep Under Dog strong & energized during the fast montage
    if (player.hp < player.maxHp * 0.45) {
      player.hp = Math.round(player.maxHp * 0.72);
    }
    if (player.stamina < 30) {
      player.stamina = player.maxStamina;
    }
    for (const e of enemies) {
      if (e.isBoss && e.hp > 0 && e.hp < e.maxHp * 0.25) {
        e.hp = Math.round(e.maxHp * 0.48);
      }
    }

    this.attackStepTimer = Math.max(0, this.attackStepTimer - dt);

    if (beat.id === 'intro') {
      if (beatTime > 0.65 && beatTime < 1.1 && this.attackStepTimer <= 0) {
        empty.lightPressed = true;
        this.attackStepTimer = 0.24;
      } else if (beatTime > 1.35 && beatTime < 1.9 && this.attackStepTimer <= 0) {
        empty.hookPressed = true;
        this.attackStepTimer = 0.36;
      }
      return empty;
    }

    if (beat.id === 'cta') {
      this.engine.setPromoVictoryPose();
      return empty;
    }

    // Find closest standing opponent
    const standing = enemies
      .filter((e) => e.state !== 'knockdown' && e.hp > 0)
      .sort(
        (a, b) =>
          Math.hypot(a.x - player.x, a.y - player.y) -
          Math.hypot(b.x - player.x, b.y - player.y)
      );
    const target = standing[0];
    if (!target) {
      return empty;
    }

    const dx = target.x - player.x;
    const dy = target.y - player.y;

    // Signature Beat: POP-MAN circling + real multi-fist Pop Punch!
    if (beat.id === 'ring_popman') {
      if (beatTime >= 0.3 && this.cueOnce('pop_c')) {
        this.engine.triggerPromoChampionSignature('pop_circle');
      }
      if (beatTime >= 1.1 && this.cueOnce('pop_p')) {
        this.engine.triggerPromoChampionSignature('pop_punch');
        this.triggerCallout('POP-MAN · POP PUNCH!', '#38bdf8', 1.2);
        this.attackStepTimer = 0.55;
        return empty;
      }
      const lettingPopConnect = beatTime >= 0.95 && beatTime <= 1.55;
      if (Math.abs(dx) > 34) {
        if (dx > 0) empty.right = true;
        else empty.left = true;
      }
      if (Math.abs(dy) > 8) {
        if (dy > 0) empty.down = true;
        else empty.up = true;
      }
      if (!lettingPopConnect && Math.abs(dx) <= 44 && Math.abs(dy) <= 18 && this.attackStepTimer <= 0) {
        empty.hookPressed = Math.floor(beatTime * 3.2) % 2 === 1;
        empty.lightPressed = !empty.hookPressed;
        this.attackStepTimer = 0.28;
      }
      return empty;
    }

    // Signature Beat: THE GREATEST 360° Ali Foot Shuffle + Bee Sting & Power Cross!
    if (beat.id === 'ring_greatest') {
      if (beatTime >= 0.35 && this.cueOnce('gr_shuf')) {
        this.engine.triggerPromoChampionSignature('greatest_shuffle');
        this.triggerCallout('THE GREATEST · FOOT SHUFFLE!', '#facc15', 1.0);
        this.attackStepTimer = 0.65;
        return empty;
      }
      if (beatTime >= 1.2 && this.cueOnce('gr_sting')) {
        this.engine.triggerPromoChampionSignature('greatest_bee_sting');
        this.triggerCallout('BEE STING + POWER CROSS!', '#fb923c', 1.35);
        this.attackStepTimer = 0.75;
        return empty;
      }
      if (Math.abs(dx) > 38) {
        if (dx > 0) empty.right = true;
        else empty.left = true;
      }
      if (Math.abs(dy) > 8) {
        if (dy > 0) empty.down = true;
        else empty.up = true;
      }
      if (beatTime > 2.25 && Math.abs(dx) <= 44 && Math.abs(dy) <= 18 && this.attackStepTimer <= 0) {
        empty.hookPressed = true;
        this.attackStepTimer = 0.32;
      }
      return empty;
    }

    // Signature Beat: PLAY HORIZONTALLY Widescreen Rooftop Showcase!
    if (beat.id === 'horizontal_showcase') {
      if (beatTime >= 0.85 && this.cueOnce('horiz_champ')) {
        this.engine.triggerPromoChampionSignature('champ_power');
        this.attackStepTimer = 0.5;
        return empty;
      }
      if (beatTime >= 1.75 && this.cueOnce('horiz_super')) {
        this.engine.setPromoSuperPunch('underdog_cross');
        empty.straightPressed = true;
        this.attackStepTimer = 0.55;
        return empty;
      }
      if (Math.abs(dx) > 34) {
        if (dx > 0) empty.right = true;
        else empty.left = true;
      }
      if (Math.abs(dy) > 8) {
        if (dy > 0) empty.down = true;
        else empty.up = true;
      }
      if (Math.abs(dx) <= 42 && Math.abs(dy) <= 18 && this.attackStepTimer <= 0) {
        empty.lightPressed = true;
        this.attackStepTimer = 0.22;
      }
      return empty;
    }

    // Champion counter-punch cue for exciting back-and-forth battles!
    if (
      beat.champCounterAt !== undefined &&
      beatTime >= beat.champCounterAt &&
      this.cueOnce(`champ_counter_${beat.id}`)
    ) {
      this.engine.triggerPromoChampionSignature('champ_power');
      this.attackStepTimer = 0.45;
      return empty;
    }

    // Under Dog Super Punch cue (fires cleanly right into the action on every street ambush & champ bout!)
    if (
      beat.superPunch &&
      beat.superFireAt !== undefined &&
      beatTime >= beat.superFireAt &&
      Math.abs(dx) <= 68 &&
      Math.abs(dy) <= 26 &&
      this.cueOnce(`super_${beat.id}`)
    ) {
      this.fireSuperPunch(beat.superPunch, beat.accent);
      empty.straightPressed = true;
      this.attackStepTimer = 0.65;
      return empty;
    }

    // Close in rapidly & throw punch combos
    if (Math.abs(dx) > 28) {
      if (dx > 0) empty.right = true;
      else empty.left = true;
    }
    if (Math.abs(dy) > 8) {
      if (dy > 0) empty.down = true;
      else empty.up = true;
    }

    if (Math.abs(dx) <= 42 && Math.abs(dy) <= 18 && this.attackStepTimer <= 0) {
      const cycle = Math.floor(beatTime * 4.0) % 3;
      if (cycle === 2) {
        empty.hookPressed = true;
        this.attackStepTimer = 0.3;
      } else {
        empty.lightPressed = true;
        this.attackStepTimer = 0.19;
      }
    }

    return empty;
  }

  private buildPopManClipInput(dt: number): InputState {
    const empty: InputState = {
      left: false,
      right: false,
      up: false,
      down: false,
      lightPressed: false,
      hookPressed: false,
      straightPressed: false,
      bodyBlastPressed: false,
      dodgePressed: false,
      blockHeld: false,
    };

    const t = this.elapsed;
    const { player, enemies } = this.engine.getPromoState();

    // Keep both fighters lively & standing throughout the 11.5s clip
    if (player.hp < player.maxHp * 0.45) {
      player.hp = Math.round(player.maxHp * 0.72);
    }
    if (player.stamina < 30) {
      player.stamina = player.maxStamina;
    }
    const popMan = enemies.find((e) => e.hp > 0);
    if (!popMan) return empty;
    if (popMan.hp < popMan.maxHp * 0.4) {
      popMan.hp = Math.round(popMan.maxHp * 0.65);
    }

    this.attackStepTimer = Math.max(0, this.attackStepTimer - dt);

    // Pop-Man circles & keeps Under Dog at a distance, then lands his Pop Punch 3 distinct times!
    if (t >= 0.35 && this.cueOnce('popclip_circle_1')) {
      this.engine.triggerPromoChampionSignature('pop_circle');
    }
    if (t >= 1.85 && this.cueOnce('popclip_punch_1')) {
      this.engine.triggerPromoChampionSignature('pop_punch');
      this.attackStepTimer = 0.55;
      return empty;
    }
    if (t >= 3.05 && this.cueOnce('popclip_circle_2')) {
      this.engine.triggerPromoChampionSignature('pop_circle');
    }
    if (t >= 5.15 && this.cueOnce('popclip_punch_2')) {
      this.engine.triggerPromoChampionSignature('pop_punch');
      this.attackStepTimer = 0.55;
      return empty;
    }
    if (t >= 6.4 && this.cueOnce('popclip_circle_3')) {
      this.engine.triggerPromoChampionSignature('pop_circle');
    }
    if (t >= 8.35 && this.cueOnce('popclip_punch_3')) {
      this.engine.triggerPromoChampionSignature('pop_punch');
      this.attackStepTimer = 0.55;
      return empty;
    }
    if (t >= 9.6 && this.cueOnce('popclip_circle_4')) {
      this.engine.triggerPromoChampionSignature('pop_circle');
    }

    // Brief pause on Under Dog's punches right as Pop-Man's 3 Pop Punches snap out so they connect cleanly
    const popPunchWindow =
      (t >= 1.7 && t <= 2.35) ||
      (t >= 5.0 && t <= 5.65) ||
      (t >= 8.2 && t <= 8.85);

    const dx = popMan.x - player.x;
    const dy = popMan.y - player.y;

    // Under Dog persistently stalks forward trying to catch & hit Pop-Man!
    if (Math.abs(dx) > 28) {
      if (dx > 0) empty.right = true;
      else empty.left = true;
    }
    if (Math.abs(dy) > 7) {
      if (dy > 0) empty.down = true;
      else empty.up = true;
    }

    // Under Dog throws jabs & hooks as he presses forward trying to tag Pop-Man
    if (
      !popPunchWindow &&
      Math.abs(dx) <= 58 &&
      Math.abs(dy) <= 18 &&
      this.attackStepTimer <= 0
    ) {
      const swingHook = Math.floor(t * 2.6) % 3 === 2;
      if (swingHook) {
        empty.hookPressed = true;
        this.attackStepTimer = 0.42;
      } else {
        empty.lightPressed = true;
        this.attackStepTimer = 0.28;
      }
    }

    return empty;
  }

  private buildClownCarnivalClipInput(dt: number): InputState {
    const empty: InputState = {
      left: false,
      right: false,
      up: false,
      down: false,
      lightPressed: false,
      hookPressed: false,
      straightPressed: false,
      bodyBlastPressed: false,
      dodgePressed: false,
      blockHeld: false,
    };

    const t = this.elapsed;
    const { player, enemies } = this.engine.getPromoState();

    // Keep both fighters standing & active throughout the 12s carnival street showdown
    if (player.hp < player.maxHp * 0.42) {
      player.hp = Math.round(player.maxHp * 0.72);
    }
    if (player.stamina < 30) {
      player.stamina = player.maxStamina;
    }
    const clown = enemies.find((e) => e.hp > 0);
    if (!clown) return empty;
    if (clown.hp < clown.maxHp * 0.35) {
      clown.hp = Math.round(clown.maxHp * 0.65);
    }

    this.attackStepTimer = Math.max(0, this.attackStepTimer - dt);

    // Choreograph Clown Boxer zooming back & firing 3 blazing Rushing Fire Punches across the tent entrance
    if (t >= 1.65 && this.cueOnce('clown_pedal_1')) {
      this.engine.triggerPromoChampionSignature('clown_pedal_out');
    }
    if (t >= 2.35 && this.cueOnce('clown_rush_1')) {
      this.engine.triggerPromoChampionSignature('clown_fire_rush');
    }
    if (t >= 5.15 && this.cueOnce('clown_pedal_2')) {
      this.engine.triggerPromoChampionSignature('clown_pedal_out');
    }
    if (t >= 5.85 && this.cueOnce('clown_rush_2')) {
      this.engine.triggerPromoChampionSignature('clown_fire_rush');
    }
    if (t >= 8.5 && this.cueOnce('clown_pedal_3')) {
      this.engine.triggerPromoChampionSignature('clown_pedal_out');
    }
    if (t >= 9.2 && this.cueOnce('clown_rush_3')) {
      this.engine.triggerPromoChampionSignature('clown_fire_rush');
    }

    const dx = clown.x - player.x;
    const dy = clown.y - player.y;
    const isFirePunchRushing =
      clown.state === 'attack' && clown.attackKind === 'straight';

    if (isFirePunchRushing) {
      // Under Dog urgently moves up or down out of the lane trying to evade Clown Boxer's rushing fire punch!
      const evadeUp =
        player.y > 72 || (player.y > 42 && Math.floor(t / 3.2) % 2 === 0);
      if (evadeUp) empty.up = true;
      else empty.down = true;

      // Step slightly away laterally while weaving out of the flaming fist path
      if (dx > 0) empty.left = true;
      else empty.right = true;

      // Crisp evasive slip right as the rushing fire punch closes in!
      if (
        clown.animTimer >= 0.14 &&
        clown.animTimer <= 0.34 &&
        Math.abs(dx) < 88 &&
        this.attackStepTimer <= 0
      ) {
        empty.dodgePressed = true;
        this.attackStepTimer = 0.42;
      }
      return empty;
    }

    // Between fire rushes, Under Dog charges right back in to box Clown Boxer outside Gypsy King's tent!
    if (Math.abs(dx) > 30) {
      if (dx > 0) empty.right = true;
      else empty.left = true;
    }
    if (Math.abs(dy) > 8) {
      if (dy > 0) empty.down = true;
      else empty.up = true;
    }

    if (Math.abs(dx) <= 44 && Math.abs(dy) <= 18 && this.attackStepTimer <= 0) {
      const swingHook = Math.floor(t * 3.1) % 3 === 2;
      if (swingHook) {
        empty.hookPressed = true;
        this.attackStepTimer = 0.36;
      } else {
        empty.lightPressed = true;
        this.attackStepTimer = 0.23;
      }
    }

    return empty;
  }

  private buildChampRooftopKoClipInput(dt: number): InputState {
    const empty: InputState = {
      left: false,
      right: false,
      up: false,
      down: false,
      lightPressed: false,
      hookPressed: false,
      straightPressed: false,
      bodyBlastPressed: false,
      dodgePressed: false,
      blockHeld: false,
    };

    const t = this.elapsed;
    const { player, enemies } = this.engine.getPromoState();
    const champ = enemies.find((e) => e.hp > 0);
    if (!champ) return empty;

    this.attackStepTimer = Math.max(0, this.attackStepTimer - dt);

    // Phase 1 (0.0s - 2.4s): Back-and-forth rooftop fight before the slip & KO!
    if (t < 2.4) {
      if (player.hp < player.maxHp * 0.5) {
        player.hp = Math.round(player.maxHp * 0.65);
      }
      if (champ.hp < champ.maxHp * 0.5) {
        champ.hp = Math.round(champ.maxHp * 0.72);
      }
    }

    // Phase 2 (~2.45s): Under Dog swings a big hook -> The Champ slickly SLIPS it!
    if (t >= 2.4 && this.cueOnce('champko_hero_swing')) {
      empty.hookPressed = true;
      this.attackStepTimer = 0.6;
    }
    if (t >= 2.48 && this.cueOnce('champko_slip')) {
      this.engine.triggerPromoChampionSignature('champ_slip');
      return empty;
    }

    // Phase 3 (~2.95s): Immediately out of the slip, The Champ blasts his Arching Gold Punch for the KO!
    if (t >= 2.95 && this.cueOnce('champko_arch_gold')) {
      this.engine.triggerPromoChampionSignature('champ_arch_gold_ko');
      return empty;
    }

    // Phase 4 (as soon as Under Dog hits the rooftop canvas, or by ~3.85s):
    // Lock Under Dog knocked out cold & stop The Champ right beside him laughing in his victory pose!
    const playerDownOnMat =
      t >= 3.25 && player.hp <= 0 && player.state === 'knockdown' && player.z <= 0;
    if ((playerDownOnMat || t >= 3.85) && this.cueOnce('champko_victory_laugh')) {
      this.engine.triggerPromoChampionSignature('champ_ko_victory');
      return empty;
    }

    // Once KO / victory sequence has begun, keep controls idle so the KO & victory pose play cleanly
    if (t >= 2.45) {
      return empty;
    }

    // Opening rooftop exchange: Under Dog stalks forward & swings punches at The Champ
    const dx = champ.x - player.x;
    const dy = champ.y - player.y;
    if (Math.abs(dx) > 32) {
      if (dx > 0) empty.right = true;
      else empty.left = true;
    }
    if (Math.abs(dy) > 7) {
      if (dy > 0) empty.down = true;
      else empty.up = true;
    }

    if (Math.abs(dx) <= 44 && Math.abs(dy) <= 18 && this.attackStepTimer <= 0) {
      const swingHook = Math.floor(t * 2.8) % 3 === 2;
      if (swingHook) {
        empty.hookPressed = true;
        this.attackStepTimer = 0.36;
      } else {
        empty.lightPressed = true;
        this.attackStepTimer = 0.24;
      }
    }

    return empty;
  }

  private compositeCleanGameplayFrame(
    ctx: CanvasRenderingContext2D,
    metrics: ViewportMetrics
  ): void {
    const { width: outW, height: outH } = this.getOutputDimensions();

    ctx.save();
    ctx.fillStyle = '#090b12';
    ctx.fillRect(0, 0, outW, outH);
    ctx.imageSmoothingEnabled = false;

    if (this.aspect === '16:9') {
      ctx.drawImage(this.bufferCanvas, 0, 0, outW, outH);
    } else {
      // Full-screen edge-to-edge 9:16 vertical crop tracking both fighters
      const cropW = Math.min(
        metrics.viewW,
        Math.round(metrics.viewH * (outW / outH))
      );
      const cropX = this.computeVerticalCropX(metrics, cropW);
      ctx.drawImage(
        this.bufferCanvas,
        cropX,
        0,
        cropW,
        metrics.viewH,
        0,
        0,
        outW,
        outH
      );
    }

    ctx.restore();
  }

  public stepAndRender(outCtx: CanvasRenderingContext2D, dt: number): void {
    const safeDt = Math.min(0.05, Math.max(0.001, dt));
    const maxDur = this.getDuration();
    this.elapsed = Math.min(maxDur, this.elapsed + safeDt);

    if (
      this.clipId === 'popman_gym' ||
      this.clipId === 'clown_carnival' ||
      this.clipId === 'champ_rooftop_ko'
    ) {
      const metrics = this.getGameMetrics(
        this.clipId === 'popman_gym'
          ? 'ring_popman'
          : this.clipId === 'clown_carnival'
          ? 'jump_carnival'
          : 'super_champ_finale'
      );
      this.syncBufferToMetrics(metrics);

      const input =
        this.clipId === 'popman_gym'
          ? this.buildPopManClipInput(safeDt)
          : this.clipId === 'clown_carnival'
          ? this.buildClownCarnivalClipInput(safeDt)
          : this.buildChampRooftopKoClipInput(safeDt);
      this.lastInput = input;
      this.engine.update(safeDt, input, metrics);

      this.bufferCtx.clearRect(0, 0, metrics.viewW, metrics.viewH);
      this.engine.render(this.bufferCtx, metrics);

      this.compositeCleanGameplayFrame(outCtx, metrics);
      return;
    }

    const nextBeatIdx = PROMO_BEATS.findIndex(
      (b, idx) =>
        this.elapsed >= b.start &&
        (this.elapsed < b.end || idx === PROMO_BEATS.length - 1)
    );
    if (nextBeatIdx !== -1 && nextBeatIdx !== this.activeBeatIdx) {
      this.enterBeat(nextBeatIdx);
    }

    const beat = PROMO_BEATS[this.activeBeatIdx] ?? PROMO_BEATS[0];
    const metrics = this.getGameMetrics(beat.id);
    this.syncBufferToMetrics(metrics);

    const input = this.buildChoreographedInput(safeDt);
    this.lastInput = input;
    this.engine.update(safeDt, input, metrics);

    // Render genuine engine frame onto low-res pixel buffer
    this.bufferCtx.clearRect(0, 0, metrics.viewW, metrics.viewH);
    this.engine.render(this.bufferCtx, metrics);

    this.flashAlpha = Math.max(0, this.flashAlpha - safeDt * 2.8);
    this.calloutTimer = Math.max(0, this.calloutTimer - safeDt);
    this.compositeFrame(outCtx, metrics, beat);
  }

  private computeVerticalCropX(metrics: ViewportMetrics, cropW: number): number {
    const { player, enemies, cameraX } = this.engine.getPromoState();
    const playerScreenX = player.x - cameraX;
    const living = enemies.filter((e) => e.hp > 0);
    const hasLeftAndRight =
      living.some((e) => e.x < player.x - 10) &&
      living.some((e) => e.x > player.x + 10);

    let targetCenter = playerScreenX;
    if (!hasLeftAndRight) {
      const activeEnemy =
        living.find((e) => e.isBoss) ??
        living.sort(
          (a, b) =>
            Math.hypot(a.x - player.x, a.y - player.y) -
            Math.hypot(b.x - player.x, b.y - player.y)
        )[0];
      if (activeEnemy) {
        const enemyScreenX = activeEnemy.x - cameraX;
        // Keep Under Dog & opponent symmetrically centered in the vertical frame
        targetCenter = playerScreenX * 0.54 + enemyScreenX * 0.46;
      }
    }

    if (this.trackedCropCenterX === null) {
      this.trackedCropCenterX = targetCenter;
    } else {
      this.trackedCropCenterX += (targetCenter - this.trackedCropCenterX) * 0.28;
    }

    const maxLeft = Math.max(0, metrics.viewW - cropW);
    return Math.max(0, Math.min(maxLeft, this.trackedCropCenterX - cropW / 2));
  }

  private compositeFrame(
    ctx: CanvasRenderingContext2D,
    metrics: ViewportMetrics,
    beat: PromoBeat
  ): void {
    const { width: outW, height: outH } = this.getOutputDimensions();
    const beatTime = Math.max(0, this.elapsed - beat.start);
    const hud = this.engine.getHudSnapshot();

    ctx.save();
    ctx.fillStyle = '#090b12';
    ctx.fillRect(0, 0, outW, outH);

    if (beat.id === 'horizontal_showcase') {
      this.drawHorizontalShowcaseFrame(ctx, outW, outH, beat, beatTime, hud);
    } else if (this.aspect === '16:9') {
      // Full-bleed 1280x720 crisp pixel-art scale
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(this.bufferCanvas, 0, 0, outW, outH);

      // Bottom gradient for crisp captions
      const vig = ctx.createLinearGradient(0, outH * 0.62, 0, outH);
      vig.addColorStop(0, 'rgba(9, 11, 18, 0)');
      vig.addColorStop(1, 'rgba(9, 11, 18, 0.86)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, outH * 0.62, outW, outH * 0.38);

      this.drawBroadcastHud(ctx, 24, 18, outW - 48, hud, false);
      if (this.calloutTimer > 0 && this.calloutText) {
        this.drawActionCallout(ctx, outW / 2, 118, this.calloutText, this.calloutAccent);
      }
      this.drawComicCaptionBar(ctx, 36, outH - 118, outW - 72, beat, beatTime);
    } else {
      // FULL-SCREEN VERTICAL 9:16 TIKTOK AD (720×1280 edge-to-edge live gameplay!)
      const cropW = Math.min(
        metrics.viewW,
        Math.round(metrics.viewH * (outW / outH))
      );
      const cropX = this.computeVerticalCropX(metrics, cropW);

      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        this.bufferCanvas,
        cropX,
        0,
        cropW,
        metrics.viewH,
        0,
        0,
        outW,
        outH
      );

      // Subtle top cinematic vignette so floating TikTok header & HUD pop cleanly
      const topVig = ctx.createLinearGradient(0, 0, 0, 260);
      topVig.addColorStop(0, 'rgba(7, 10, 20, 0.82)');
      topVig.addColorStop(0.55, 'rgba(7, 10, 20, 0.35)');
      topVig.addColorStop(1, 'rgba(7, 10, 20, 0)');
      ctx.fillStyle = topVig;
      ctx.fillRect(0, 0, outW, 260);

      // Subtle bottom vignette for kinetic comic caption bar
      const botVig = ctx.createLinearGradient(0, outH - 360, 0, outH);
      botVig.addColorStop(0, 'rgba(7, 10, 20, 0)');
      botVig.addColorStop(0.45, 'rgba(7, 10, 20, 0.55)');
      botVig.addColorStop(1, 'rgba(7, 10, 20, 0.92)');
      ctx.fillStyle = botVig;
      ctx.fillRect(0, outH - 360, outW, 360);

      // Top TikTok-safe brand pill + live broadcast fighter health bars
      this.drawVerticalHeader(ctx, outW, beat);
      if (beat.id !== 'intro' && beat.id !== 'cta') {
        this.drawBroadcastHud(ctx, 20, 128, outW - 40, hud, true);
      }

      // Dramatic intro title slam on beat 0
      if (beat.id === 'intro') {
        this.drawIntroTitleSlam(ctx, outW, outH, beatTime);
      }

      // Big floating move callout banner (POP PUNCH!, FOOT SHUFFLE!, SUPER MOVES!)
      if (this.calloutTimer > 0 && this.calloutText) {
        this.drawActionCallout(ctx, outW / 2, 248, this.calloutText, this.calloutAccent);
      }

      // Kinetic lower-third caption bar sitting cleanly above TikTok's bottom UI safe zone
      if (beat.id !== 'cta') {
        this.drawComicCaptionBar(ctx, 26, outH - 246, outW - 52, beat, beatTime);
      }
    }

    // Finale End Card during final CTA beat
    if (beat.id === 'cta') {
      this.drawEndCardOverlay(ctx, outW, outH, beatTime);
    }

    // Crisp editorial cut flash
    if (this.flashAlpha > 0.01) {
      ctx.fillStyle = `rgba(255, 255, 255, ${(this.flashAlpha * 0.72).toFixed(3)})`;
      ctx.fillRect(0, 0, outW, outH);
    }

    ctx.restore();
  }

  private drawVerticalHeader(
    ctx: CanvasRenderingContext2D,
    outW: number,
    beat: PromoBeat
  ): void {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = 'bold 28px "Press Start 2P", monospace';
    ctx.fillStyle = '#09090b';
    ctx.fillText('BOX CITY', outW / 2 + 3, 74);
    ctx.fillStyle = '#facc15';
    ctx.fillText('BOX CITY', outW / 2, 70);

    // Compact stage/bout badge
    ctx.font = 'bold 16px "Chakra Petch", sans-serif';
    ctx.fillStyle = beat.accent;
    ctx.fillText(beat.tag, outW / 2, 104);
    ctx.restore();
  }

  private drawIntroTitleSlam(
    ctx: CanvasRenderingContext2D,
    outW: number,
    outH: number,
    beatTime: number
  ): void {
    const slam = Math.min(1, beatTime / 0.24);
    const scale = 1.45 - 0.45 * slam;
    ctx.save();
    ctx.translate(outW / 2, outH * 0.34);
    ctx.scale(scale, scale);
    ctx.globalAlpha = slam;

    if (isDrawableImg(this.heroPoster)) {
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(this.heroPoster, -110, -170, 220, 220);
    }

    ctx.textAlign = 'center';
    ctx.font = 'bold 42px "Press Start 2P", monospace';
    ctx.fillStyle = '#09090b';
    ctx.fillText('BOX CITY', 5, 102);
    ctx.fillStyle = '#facc15';
    ctx.fillText('BOX CITY', 0, 96);

    ctx.font = 'bold 22px "Chakra Petch", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('9 STAGES · 7 CHAMPIONS · 360° BOXING', 0, 138);
    ctx.restore();
  }

  private drawHorizontalShowcaseFrame(
    ctx: CanvasRenderingContext2D,
    outW: number,
    outH: number,
    beat: PromoBeat,
    beatTime: number,
    hud: ReturnType<BoxingGameEngine['getHudSnapshot']>
  ): void {
    ctx.save();

    if (this.aspect === '16:9') {
      // In 16:9 mode, render full widescreen + translucent mobile touch controls + landscape badge
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(this.bufferCanvas, 0, 0, outW, outH);
      this.drawTouchControlsOverlay(ctx, 0, 0, outW, outH);
      this.drawBroadcastHud(ctx, 24, 18, outW - 48, hud, false);
      this.drawRotatePhoneBadge(ctx, outW / 2, 132, beatTime, false);
      this.drawComicCaptionBar(ctx, 36, outH - 118, outW - 72, beat, beatTime);
      ctx.restore();
      return;
    }

    // 9:16 VERTICAL TIKTOK FULL-SCREEN HORIZONTAL LANDSCAPE SHOWCASE
    // 1. Full-bleed blurred/darkened backdrop of the live rooftop fight so the full 9:16 frame stays alive!
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    const bgScale = outH / this.bufferCanvas.height;
    const bgW = this.bufferCanvas.width * bgScale;
    const bgX = (outW - bgW) / 2;
    ctx.filter = 'blur(8px) brightness(0.36)';
    ctx.drawImage(this.bufferCanvas, bgX, 0, bgW, outH);
    ctx.restore();

    // Subtle glowing radial spotlight behind the horizontal phone
    const glow = ctx.createRadialGradient(
      outW / 2,
      outH * 0.49,
      60,
      outW / 2,
      outH * 0.49,
      430
    );
    glow.addColorStop(0, 'rgba(34, 211, 238, 0.34)');
    glow.addColorStop(0.55, 'rgba(245, 158, 11, 0.14)');
    glow.addColorStop(1, 'rgba(7, 10, 20, 0.72)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, outW, outH);

    // Top brand header
    this.drawVerticalHeader(ctx, outW, beat);

    // Animated rotating-phone icon + callout badge above the landscape device
    this.drawRotatePhoneBadge(ctx, outW / 2, 234, beatTime, true);

    // 2. Sleek Horizontal Smartphone Frame displaying crisp live 16:9 widescreen Box City!
    const enterEase = Math.min(1, beatTime / 0.35);
    const tiltAngle = (1 - enterEase) * -0.18;
    const phoneW = 672;
    const phoneH = 388;
    const phoneX = -phoneW / 2;
    const phoneY = -phoneH / 2;
    const screenPadX = 24;
    const screenPadY = 14;
    const screenW = phoneW - screenPadX * 2;
    const screenH = phoneH - screenPadY * 2;

    ctx.save();
    ctx.translate(outW / 2, outH * 0.495);
    ctx.rotate(tiltAngle);

    // Drop shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    roundRectPath(ctx, phoneX + 6, phoneY + 14, phoneW, phoneH, 34);
    ctx.fill();

    // Outer metallic phone chassis
    const bezelGrad = ctx.createLinearGradient(phoneX, phoneY, phoneX + phoneW, phoneY + phoneH);
    bezelGrad.addColorStop(0, '#1e293b');
    bezelGrad.addColorStop(0.5, '#0f172a');
    bezelGrad.addColorStop(1, '#334155');
    ctx.fillStyle = bezelGrad;
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    roundRectPath(ctx, phoneX, phoneY, phoneW, phoneH, 32);
    ctx.fill();
    ctx.stroke();

    // Camera / speaker pill on left bezel (horizontal orientation!)
    ctx.fillStyle = '#020617';
    roundRectPath(ctx, phoneX + 7, -34, 9, 68, 4);
    ctx.fill();

    // Clipped 16:9 live widescreen game display inside the horizontal phone
    ctx.save();
    roundRectPath(ctx, phoneX + screenPadX, phoneY + screenPadY, screenW, screenH, 16);
    ctx.clip();

    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(
      this.bufferCanvas,
      phoneX + screenPadX,
      phoneY + screenPadY,
      screenW,
      screenH
    );

    // Compact in-phone HUD bar
    this.drawMiniPhoneHud(ctx, phoneX + screenPadX + 10, phoneY + screenPadY + 8, screenW - 20, hud);

    // Translucent horizontal arcade controls inside the phone screen!
    this.drawTouchControlsOverlay(
      ctx,
      phoneX + screenPadX,
      phoneY + screenPadY,
      screenW,
      screenH
    );

    ctx.restore();

    // Subtle glass highlight across phone screen corner
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 2;
    roundRectPath(ctx, phoneX + screenPadX, phoneY + screenPadY, screenW, screenH, 16);
    ctx.stroke();

    ctx.restore();

    // Feature pill underneath the horizontal phone
    ctx.save();
    ctx.textAlign = 'center';
    const pillW = 540;
    const pillH = 54;
    const pillX = (outW - pillW) / 2;
    const pillY = outH * 0.495 + phoneH / 2 + 28;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 2.5;
    roundRectPath(ctx, pillX, pillY, pillW, pillH, 12);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 21px "Chakra Petch", sans-serif';
    ctx.fillStyle = '#e0f2fe';
    ctx.fillText('FULL WIDESCREEN CONTROLS · PLAY PORTRAIT OR LANDSCAPE', outW / 2, pillY + 34);
    ctx.restore();

    // Bottom TikTok-safe comic caption bar
    this.drawComicCaptionBar(ctx, 26, outH - 246, outW - 52, beat, beatTime);
    ctx.restore();
  }

  private drawRotatePhoneBadge(
    ctx: CanvasRenderingContext2D,
    centerX: number,
    centerY: number,
    beatTime: number,
    verticalLayout: boolean
  ): void {
    ctx.save();
    const w = verticalLayout ? 560 : 520;
    const h = 76;
    const x = centerX - w / 2;
    const y = centerY - h / 2;

    ctx.fillStyle = 'rgba(8, 15, 32, 0.92)';
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 3;
    roundRectPath(ctx, x, y, w, h, 14);
    ctx.fill();
    ctx.stroke();

    // Animated rotating mini-phone icon on left
    const rotCycle = Math.min(1, (beatTime % 1.8) / 0.65);
    const smoothRot = rotCycle * rotCycle * (3 - 2 * rotCycle);
    const angle = (-Math.PI / 2) * (1 - smoothRot); // rotates from portrait to horizontal!
    ctx.save();
    ctx.translate(x + 48, centerY);
    ctx.rotate(angle);
    ctx.fillStyle = '#22d3ee';
    roundRectPath(ctx, -22, -13, 44, 26, 5);
    ctx.fill();
    ctx.fillStyle = '#090d1a';
    roundRectPath(ctx, -17, -9, 34, 18, 2);
    ctx.fill();
    ctx.restore();

    ctx.textAlign = 'left';
    ctx.font = 'bold 21px "Press Start 2P", monospace';
    ctx.fillStyle = '#22d3ee';
    ctx.fillText('PLAY HORIZONTALLY!', x + 92, centerY - 2);
    ctx.font = 'bold 18px "Chakra Petch", sans-serif';
    ctx.fillStyle = '#f8fafc';
    ctx.fillText('ROTATE YOUR PHONE FOR WIDESCREEN RING ACTION', x + 92, centerY + 24);
    ctx.restore();
  }

  private drawMiniPhoneHud(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    hud: ReturnType<BoxingGameEngine['getHudSnapshot']>
  ): void {
    ctx.save();
    const barW = 148;
    ctx.fillStyle = 'rgba(9, 13, 24, 0.72)';
    roundRectPath(ctx, x, y, w, 34, 6);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.font = 'bold 10px "Press Start 2P", monospace';
    ctx.fillStyle = '#fde047';
    ctx.fillText('UNDER DOG', x + 10, y + 14);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x + 10, y + 19, barW, 8);
    const pRatio = Math.max(0, Math.min(1, hud.hp / Math.max(1, hud.maxHp)));
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(x + 10, y + 19, Math.round(barW * pRatio), 8);

    ctx.textAlign = 'center';
    ctx.font = 'bold 10px "Press Start 2P", monospace';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('16:9 WIDE', x + w / 2, y + 21);

    if (hud.activeEnemy) {
      ctx.textAlign = 'right';
      ctx.fillStyle = '#f87171';
      ctx.fillText(hud.activeEnemy.name, x + w - 10, y + 14);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(x + w - 10 - barW, y + 19, barW, 8);
      const eRatio = Math.max(
        0,
        Math.min(1, hud.activeEnemy.hp / Math.max(1, hud.activeEnemy.maxHp))
      );
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(x + w - 10 - barW, y + 19, Math.round(barW * eRatio), 8);
    }
    ctx.restore();
  }

  private drawTouchControlsOverlay(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number
  ): void {
    ctx.save();
    const scale = w / 624;
    const padR = 38 * scale;
    const padCx = x + 64 * scale;
    const padCy = y + h - 62 * scale;

    // Left virtual arcade joystick
    ctx.fillStyle = 'rgba(15, 23, 42, 0.52)';
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(padCx, padCy, padR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const stickDx = (this.lastInput.right ? 12 : this.lastInput.left ? -12 : 0) * scale;
    const stickDy = (this.lastInput.down ? 10 : this.lastInput.up ? -10 : 0) * scale;
    ctx.fillStyle = 'rgba(250, 204, 21, 0.85)';
    ctx.beginPath();
    ctx.arc(padCx + stickDx, padCy + stickDy, 15 * scale, 0, Math.PI * 2);
    ctx.fill();

    // Right action buttons: JAB, HOOK, SUPER, BLOCK
    const buttons: Array<{
      label: string;
      ox: number;
      oy: number;
      color: string;
      active: boolean;
    }> = [
      {
        label: 'JAB',
        ox: w - 118 * scale,
        oy: h - 54 * scale,
        color: '#38bdf8',
        active: this.lastInput.lightPressed,
      },
      {
        label: 'HOOK',
        ox: w - 58 * scale,
        oy: h - 78 * scale,
        color: '#f97316',
        active: this.lastInput.hookPressed,
      },
      {
        label: 'SUPER',
        ox: w - 54 * scale,
        oy: h - 134 * scale,
        color: '#facc15',
        active: this.lastInput.straightPressed,
      },
      {
        label: 'BLK',
        ox: w - 114 * scale,
        oy: h - 112 * scale,
        color: '#94a3b8',
        active: this.lastInput.blockHeld,
      },
    ];

    for (const btn of buttons) {
      const r = 22 * scale;
      ctx.fillStyle = btn.active ? btn.color : 'rgba(15, 23, 42, 0.58)';
      ctx.strokeStyle = btn.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + btn.ox, y + btn.oy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `bold ${Math.round(10 * scale)}px "Chakra Petch", sans-serif`;
      ctx.fillStyle = btn.active ? '#09090b' : '#f8fafc';
      ctx.fillText(btn.label, x + btn.ox, y + btn.oy + 1);
    }

    ctx.restore();
  }

  private drawActionCallout(
    ctx: CanvasRenderingContext2D,
    centerX: number,
    centerY: number,
    text: string,
    accent: string
  ): void {
    ctx.save();
    const fade = Math.min(1, this.calloutTimer / 0.25);
    ctx.globalAlpha = fade;
    ctx.font = 'bold 22px "Press Start 2P", monospace';
    const textW = ctx.measureText(text).width;
    const boxW = Math.min(660, textW + 48);
    const boxH = 54;
    const bx = centerX - boxW / 2;
    const by = centerY - boxH / 2;

    ctx.fillStyle = '#09090b';
    ctx.fillRect(bx + 5, by + 5, boxW, boxH);
    ctx.fillStyle = 'rgba(12, 16, 28, 0.94)';
    ctx.fillRect(bx, by, boxW, boxH);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(bx, by, boxW, boxH);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = accent;
    ctx.fillText(text, centerX, centerY + 2, boxW - 24);
    ctx.restore();
  }

  private drawBroadcastHud(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    hud: ReturnType<BoxingGameEngine['getHudSnapshot']>,
    compact: boolean
  ): void {
    ctx.save();
    const h = compact ? 64 : 58;
    ctx.fillStyle = 'rgba(11, 15, 28, 0.78)';
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.7)';
    ctx.lineWidth = 2;
    roundRectPath(ctx, x, y, w, h, 10);
    ctx.fill();
    ctx.stroke();

    const barW = Math.min(250, Math.round(w * (compact ? 0.34 : 0.28)));
    ctx.textAlign = 'left';
    ctx.font = compact
      ? 'bold 12px "Press Start 2P", monospace'
      : 'bold 13px "Press Start 2P", monospace';
    ctx.fillStyle = '#fde047';
    ctx.fillText('UNDER DOG', x + 14, y + 24);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x + 14, y + 34, barW, 14);
    const hpRatio = Math.max(0, Math.min(1, hud.hp / Math.max(1, hud.maxHp)));
    ctx.fillStyle = hpRatio > 0.35 ? '#22c55e' : '#ef4444';
    ctx.fillRect(x + 14, y + 34, Math.round(barW * hpRatio), 14);

    // Center Round + Stage
    ctx.textAlign = 'center';
    ctx.font = compact
      ? 'bold 12px "Press Start 2P", monospace'
      : 'bold 14px "Press Start 2P", monospace';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`LVL ${hud.stageNumber}/9`, x + w / 2, y + 24);
    ctx.font = 'bold 12px "Chakra Petch", sans-serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(hud.stageTitle, x + w / 2, y + 46, Math.round(w * 0.26));

    // Active Enemy HP or Score
    ctx.textAlign = 'right';
    if (hud.activeEnemy) {
      ctx.font = compact
        ? 'bold 12px "Press Start 2P", monospace'
        : 'bold 13px "Press Start 2P", monospace';
      ctx.fillStyle = hud.activeEnemy.isBoss ? '#f87171' : '#fb923c';
      ctx.fillText(hud.activeEnemy.name, x + w - 14, y + 24, barW + 20);

      const eRatio = Math.max(
        0,
        Math.min(1, hud.activeEnemy.hp / Math.max(1, hud.activeEnemy.maxHp))
      );
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(x + w - 14 - barW, y + 34, barW, 14);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(x + w - 14 - barW, y + 34, Math.round(barW * eRatio), 14);
    } else {
      ctx.font = 'bold 12px "Press Start 2P", monospace';
      ctx.fillStyle = '#facc15';
      ctx.fillText(
        `SCORE ${hud.score.toString().padStart(5, '0')}`,
        x + w - 14,
        y + 38
      );
    }
    ctx.restore();
  }

  private drawComicCaptionBar(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    beat: PromoBeat,
    beatTime: number
  ): void {
    const slideIn = Math.min(1, beatTime / 0.16);
    const offsetY = Math.round((1 - slideIn) * 18);
    const boxH = this.aspect === '9:16' ? 98 : 86;
    const centerX = x + w / 2;

    ctx.save();
    ctx.globalAlpha = slideIn;
    ctx.translate(0, offsetY);

    // Bold centered hard-shadow comic caption card
    ctx.fillStyle = '#09090b';
    ctx.fillRect(x + 6, y + 6, w, boxH);
    ctx.fillStyle = 'rgba(13, 18, 32, 0.94)';
    ctx.fillRect(x, y, w, boxH);
    ctx.strokeStyle = beat.accent;
    ctx.lineWidth = 3.5;
    ctx.strokeRect(x, y, w, boxH);

    // Symmetrical accent bars on both edges
    ctx.fillStyle = beat.accent;
    ctx.fillRect(x, y, 7, boxH);
    ctx.fillRect(x + w - 7, y, 7, boxH);

    ctx.textAlign = 'center';
    ctx.font =
      this.aspect === '16:9'
        ? 'bold 26px "Press Start 2P", monospace'
        : 'bold 22px "Press Start 2P", monospace';
    ctx.fillStyle = '#09090b';
    ctx.fillText(beat.headline, centerX + 3, y + 44, w - 42);
    ctx.fillStyle = beat.accent;
    ctx.fillText(beat.headline, centerX, y + 40, w - 42);

    ctx.font = 'bold 20px "Chakra Petch", sans-serif';
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(beat.subline, centerX, y + (this.aspect === '9:16' ? 76 : 70), w - 42);

    ctx.restore();
  }

  private drawEndCardOverlay(
    ctx: CanvasRenderingContext2D,
    outW: number,
    outH: number,
    beatTime: number
  ): void {
    const fade = Math.min(1, beatTime / 0.35);
    ctx.save();
    ctx.globalAlpha = fade;

    // Dark cinematic backdrop wash so the vertical end card pops
    ctx.fillStyle = 'rgba(6, 9, 18, 0.58)';
    ctx.fillRect(0, 0, outW, outH);

    const isWide = this.aspect === '16:9';
    const cardW = isWide ? 900 : 644;
    const cardH = isWide ? 410 : 640;
    const cx = Math.round((outW - cardW) / 2);
    const cy = Math.round((outH - cardH) / 2) - (isWide ? 10 : 18);

    ctx.fillStyle = 'rgba(9, 13, 24, 0.94)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 4.5;
    roundRectPath(ctx, cx, cy, cardW, cardH, 20);
    ctx.fill();
    ctx.stroke();

    if (isWide) {
      if (isDrawableImg(this.heroPoster)) {
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(this.heroPoster, cx + 28, cy + 36, 210, 210);
        ctx.restore();
      }
      if (isDrawableImg(this.rosterPoster)) {
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        roundRectPath(ctx, cx + cardW - 278, cy + 36, 250, 210, 12);
        ctx.clip();
        ctx.drawImage(this.rosterPoster, cx + cardW - 278, cy + 36, 250, 210);
        ctx.restore();
      }
    } else {
      const thumbSize = 210;
      if (isDrawableImg(this.heroPoster)) {
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(this.heroPoster, cx + 44, cy + 38, thumbSize, thumbSize);
        ctx.restore();
      }
      if (isDrawableImg(this.rosterPoster)) {
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        roundRectPath(ctx, cx + cardW - 294, cy + 38, 250, thumbSize, 12);
        ctx.clip();
        ctx.drawImage(this.rosterPoster, cx + cardW - 294, cy + 38, 250, thumbSize);
        ctx.restore();
      }
    }

    ctx.textAlign = 'center';
    ctx.font = isWide
      ? 'bold 28px "Press Start 2P", monospace'
      : 'bold 26px "Press Start 2P", monospace';
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(
      'BECOME THE KING OF',
      outW / 2,
      cy + (isWide ? 116 : 318)
    );

    ctx.font = isWide
      ? 'bold 42px "Press Start 2P", monospace'
      : 'bold 42px "Press Start 2P", monospace';
    ctx.fillStyle = '#09090b';
    ctx.fillText('BOX CITY!', outW / 2 + 4, cy + (isWide ? 174 : 382));
    ctx.fillStyle = '#facc15';
    ctx.fillText('BOX CITY!', outW / 2, cy + (isWide ? 170 : 378));

    ctx.font = 'bold 24px "Chakra Petch", sans-serif';
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(
      '7 CHAMPIONS · 9 STAGES · ONE ULTIMATE GOAL',
      outW / 2,
      cy + (isWide ? 290 : 444)
    );

    ctx.font = 'bold 22px "Chakra Petch", sans-serif';
    ctx.fillStyle = '#22d3ee';
    ctx.fillText(
      'PLAY PORTRAIT OR HORIZONTAL LANDSCAPE',
      outW / 2,
      cy + (isWide ? 330 : 488)
    );

    // Bold CTA button pill inside the end card
    const ctaW = isWide ? 420 : 460;
    const ctaH = 62;
    const ctaX = Math.round((outW - ctaW) / 2);
    const ctaY = cy + cardH - 96;
    ctx.fillStyle = '#10b981';
    roundRectPath(ctx, ctaX, ctaY, ctaW, ctaH, 12);
    ctx.fill();

    ctx.font = 'bold 20px "Press Start 2P", monospace';
    ctx.fillStyle = '#052e16';
    ctx.fillText('PLAY BOX CITY NOW', outW / 2, ctaY + 39);

    ctx.restore();
  }
}
