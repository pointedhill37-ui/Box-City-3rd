import { BrickThrower, FighterPaletteId, FighterPose } from './types';

export type HairStyle =
  | 'fade'
  | 'bald'
  | 'flattop'
  | 'curly'
  | 'afro'
  | 'tousled'
  | 'short_round';

export type FacialHairStyle =
  | 'none'
  | 'grey_beard'
  | 'full_brown_beard'
  | 'full_dark_beard'
  | 'mustache'
  | 'goatee'
  | 'champ_scar_grin';

export type TrunksPattern = 'solid' | 'stripe' | 'union_jack';

export interface FighterPalette {
  skinHighlight: string;
  skinBase: string;
  skinShadow: string;
  hair: string;
  hairStyle: HairStyle;
  facialHair: FacialHairStyle;
  waistbandColor: string;
  trunksHighlight: string;
  trunksBase: string;
  trunksShadow: string;
  trunksStripe: string | null;
  trunksPattern: TrunksPattern;
  bootsBase: string;
  bootsHighlight: string;
  tapeBase: string;
  tapeShadow: string;
  goldSparkle?: boolean;
  outline: string;
  bulk: number;
}

export const FIGHTER_PALETTES: Record<FighterPaletteId, FighterPalette> = {
  hero: {
    skinHighlight: '#b97447',
    skinBase: '#91532d',
    skinShadow: '#5e3117',
    hair: '#141418',
    hairStyle: 'fade',
    facialHair: 'grey_beard',
    waistbandColor: '#1e3a8a',
    trunksHighlight: '#3b82f6',
    trunksBase: '#1e40af',
    trunksShadow: '#172554',
    trunksStripe: '#60a5fa',
    trunksPattern: 'solid',
    bootsBase: '#181a24',
    bootsHighlight: '#475569',
    tapeBase: '#f8fafc',
    tapeShadow: '#94a3b8',
    outline: '#0d090c',
    bulk: 1,
  },
  street_black: {
    skinHighlight: '#e2a87e',
    skinBase: '#bd7d52',
    skinShadow: '#87502d',
    hair: '#2a1d17',
    hairStyle: 'bald',
    facialHair: 'none',
    waistbandColor: '#eab308',
    trunksHighlight: '#3f3f46',
    trunksBase: '#18181b',
    trunksShadow: '#09090b',
    trunksStripe: '#facc15',
    trunksPattern: 'stripe',
    bootsBase: '#181a24',
    bootsHighlight: '#eab308',
    tapeBase: '#f8fafc',
    tapeShadow: '#94a3b8',
    outline: '#120b0d',
    bulk: 0,
  },
  street_red: {
    skinHighlight: '#9d5f3c',
    skinBase: '#784326',
    skinShadow: '#4d2714',
    hair: '#1a1414',
    hairStyle: 'bald',
    facialHair: 'none',
    waistbandColor: '#f8fafc',
    trunksHighlight: '#ef4444',
    trunksBase: '#b91c1c',
    trunksShadow: '#7f1d1d',
    trunksStripe: '#fca5a5',
    trunksPattern: 'solid',
    bootsBase: '#181a24',
    bootsHighlight: '#475569',
    tapeBase: '#f8fafc',
    tapeShadow: '#94a3b8',
    outline: '#120b0d',
    bulk: 1,
  },
  street_purple: {
    skinHighlight: '#c67d4e',
    skinBase: '#9a5a32',
    skinShadow: '#5e3218',
    hair: '#e5a922',
    hairStyle: 'short_round',
    facialHair: 'mustache',
    waistbandColor: '#c81e2b',
    trunksHighlight: '#fbbf24',
    trunksBase: '#e5a922',
    trunksShadow: '#a16207',
    trunksStripe: '#b91c1c',
    trunksPattern: 'stripe',
    bootsBase: '#272c2a',
    bootsHighlight: '#4b5551',
    tapeBase: '#f8fafc',
    tapeShadow: '#94a3b8',
    outline: '#120b0d',
    bulk: 0,
  },
  street_yellow: {
    skinHighlight: '#f5c7a3',
    skinBase: '#de9f76',
    skinShadow: '#a66b46',
    hair: '#16141a',
    hairStyle: 'curly',
    facialHair: 'mustache',
    waistbandColor: '#dc2626',
    trunksHighlight: '#fde047',
    trunksBase: '#eab308',
    trunksShadow: '#a16207',
    trunksStripe: '#dc2626',
    trunksPattern: 'stripe',
    bootsBase: '#ca8a04',
    bootsHighlight: '#fef08a',
    tapeBase: '#f8fafc',
    tapeShadow: '#94a3b8',
    outline: '#120b0d',
    bulk: 1,
  },
  monkey_red: {
    skinHighlight: '#a16236',
    skinBase: '#7c4521',
    skinShadow: '#4f2810',
    hair: '#451a03',
    hairStyle: 'short_round',
    facialHair: 'none',
    waistbandColor: '#facc15',
    trunksHighlight: '#ef4444',
    trunksBase: '#b91c1c',
    trunksShadow: '#7f1d1d',
    trunksStripe: '#facc15',
    trunksPattern: 'stripe',
    bootsBase: '#7f1d1d',
    bootsHighlight: '#facc15',
    tapeBase: '#ef4444',
    tapeShadow: '#991b1b',
    outline: '#0d090c',
    bulk: 0,
  },
  monkey_blue: {
    skinHighlight: '#6b4c3b',
    skinBase: '#473024',
    skinShadow: '#291a12',
    hair: '#1c1917',
    hairStyle: 'short_round',
    facialHair: 'none',
    waistbandColor: '#facc15',
    trunksHighlight: '#3b82f6',
    trunksBase: '#1d4ed8',
    trunksShadow: '#1e3a8a',
    trunksStripe: '#facc15',
    trunksPattern: 'stripe',
    bootsBase: '#1e3a8a',
    bootsHighlight: '#60a5fa',
    tapeBase: '#2563eb',
    tapeShadow: '#1e3a8a',
    outline: '#0d090c',
    bulk: 0,
  },
  monkey_gold: {
    skinHighlight: '#c9883b',
    skinBase: '#9a5d1f',
    skinShadow: '#61370e',
    hair: '#451a03',
    hairStyle: 'short_round',
    facialHair: 'none',
    waistbandColor: '#facc15',
    trunksHighlight: '#22c55e',
    trunksBase: '#15803d',
    trunksShadow: '#14532d',
    trunksStripe: '#facc15',
    trunksPattern: 'stripe',
    bootsBase: '#14532d',
    bootsHighlight: '#facc15',
    tapeBase: '#facc15',
    tapeShadow: '#a16207',
    outline: '#0d090c',
    bulk: 0,
  },
  brawler_alley: {
    skinHighlight: '#d99a6c',
    skinBase: '#b07045',
    skinShadow: '#784625',
    hair: '#18181b',
    hairStyle: 'fade',
    facialHair: 'goatee',
    waistbandColor: '#facc15',
    trunksHighlight: '#84cc16',
    trunksBase: '#4d7c0f',
    trunksShadow: '#365314',
    trunksStripe: '#facc15',
    trunksPattern: 'stripe',
    bootsBase: '#1c1917',
    bootsHighlight: '#a3e635',
    tapeBase: '#f8fafc',
    tapeShadow: '#94a3b8',
    outline: '#0d090c',
    bulk: 0,
  },
  brawler_dock: {
    skinHighlight: '#f1c29e',
    skinBase: '#cf916a',
    skinShadow: '#945d3c',
    hair: '#1e293b',
    hairStyle: 'short_round',
    facialHair: 'full_dark_beard',
    waistbandColor: '#f8fafc',
    trunksHighlight: '#38bdf8',
    trunksBase: '#0369a1',
    trunksShadow: '#0c4a6e',
    trunksStripe: '#f8fafc',
    trunksPattern: 'stripe',
    bootsBase: '#0f172a',
    bootsHighlight: '#38bdf8',
    tapeBase: '#e2e8f0',
    tapeShadow: '#64748b',
    outline: '#0d090c',
    bulk: 1,
  },
  brawler_carnie: {
    skinHighlight: '#f8fafc',
    skinBase: '#e2e8f0',
    skinShadow: '#94a3b8',
    hair: '#dc2626',
    hairStyle: 'curly',
    facialHair: 'champ_scar_grin',
    waistbandColor: '#facc15',
    trunksHighlight: '#c084fc',
    trunksBase: '#7e22ce',
    trunksShadow: '#4c1d95',
    trunksStripe: '#ef4444',
    trunksPattern: 'stripe',
    bootsBase: '#7f1d1d',
    bootsHighlight: '#facc15',
    tapeBase: '#ef4444',
    tapeShadow: '#7f1d1d',
    outline: '#0d090c',
    bulk: 0,
  },
  clown_trike: {
    skinHighlight: '#f8fafc',
    skinBase: '#cbd5e1',
    skinShadow: '#64748b',
    hair: '#ef4444',
    hairStyle: 'afro',
    facialHair: 'champ_scar_grin',
    waistbandColor: '#facc15',
    trunksHighlight: '#3b82f6',
    trunksBase: '#dc2626',
    trunksShadow: '#7e22ce',
    trunksStripe: '#facc15',
    trunksPattern: 'stripe',
    bootsBase: '#b91c1c',
    bootsHighlight: '#facc15',
    tapeBase: '#f8fafc',
    tapeShadow: '#94a3b8',
    outline: '#0d090c',
    bulk: 1,
  },
  clown_boxer: {
    skinHighlight: '#f1f5f9',
    skinBase: '#cbd5e1',
    skinShadow: '#64748b',
    hair: '#ef4444',
    hairStyle: 'afro',
    facialHair: 'champ_scar_grin',
    waistbandColor: '#ef4444',
    trunksHighlight: '#facc15',
    trunksBase: '#2563eb',
    trunksShadow: '#7e22ce',
    trunksStripe: '#facc15',
    trunksPattern: 'stripe',
    bootsBase: '#dc2626',
    bootsHighlight: '#facc15',
    tapeBase: '#ffffff',
    tapeShadow: '#94a3b8',
    outline: '#09090b',
    bulk: 1,
  },
  twin_guard: {
    skinHighlight: '#e8b38c',
    skinBase: '#c68657',
    skinShadow: '#7c4827',
    hair: '#18181b',
    hairStyle: 'bald',
    facialHair: 'full_dark_beard',
    waistbandColor: '#71717a',
    trunksHighlight: '#3f3f46',
    trunksBase: '#27272a',
    trunksShadow: '#09090b',
    trunksStripe: '#fb7185',
    trunksPattern: 'solid',
    bootsBase: '#09090b',
    bootsHighlight: '#3f3f46',
    tapeBase: '#e4e4e7',
    tapeShadow: '#71717a',
    outline: '#09090b',
    bulk: 1.08,
  },
  dragon: {
    skinHighlight: '#f5c294',
    skinBase: '#d48b57',
    skinShadow: '#8c4c24',
    hair: '#111827',
    hairStyle: 'flattop',
    facialHair: 'none',
    waistbandColor: '#dc2626',
    trunksHighlight: '#38bdf8',
    trunksBase: '#0284c7',
    trunksShadow: '#075985',
    trunksStripe: '#dc2626',
    trunksPattern: 'stripe',
    bootsBase: '#1e293b',
    bootsHighlight: '#64748b',
    tapeBase: '#f8fafc',
    tapeShadow: '#cbd5e1',
    outline: '#09090b',
    bulk: 2,
  },
  ghost: {
    skinHighlight: '#f5c294',
    skinBase: '#d48b57',
    skinShadow: '#8c4c24',
    hair: '#78350f',
    hairStyle: 'short_round',
    facialHair: 'none',
    waistbandColor: '#facc15',
    trunksHighlight: '#92400e',
    trunksBase: '#5c260a',
    trunksShadow: '#3b1706',
    trunksStripe: '#facc15',
    trunksPattern: 'stripe',
    bootsBase: '#5c260a',
    bootsHighlight: '#b45309',
    tapeBase: '#f8fafc',
    tapeShadow: '#cbd5e1',
    outline: '#09090b',
    bulk: 0,
  },
  mask_up: {
    skinHighlight: '#e09a68',
    skinBase: '#b96d3b',
    skinShadow: '#733b18',
    hair: '#1f5c2e',
    hairStyle: 'short_round',
    facialHair: 'none',
    waistbandColor: '#f8fafc',
    trunksHighlight: '#2f8540',
    trunksBase: '#1f5c2e',
    trunksShadow: '#12381b',
    trunksStripe: '#f8fafc',
    trunksPattern: 'stripe',
    bootsBase: '#18181b',
    bootsHighlight: '#52525b',
    tapeBase: '#f8fafc',
    tapeShadow: '#cbd5e1',
    outline: '#09090b',
    bulk: 1,
  },
  coach: {
    skinHighlight: '#a86438',
    skinBase: '#7c4321',
    skinShadow: '#4a250f',
    hair: '#18181b',
    hairStyle: 'fade',
    facialHair: 'grey_beard',
    waistbandColor: '#facc15',
    trunksHighlight: '#3b82f6',
    trunksBase: '#1d4ed8',
    trunksShadow: '#1e3a8a',
    trunksStripe: '#f8fafc',
    trunksPattern: 'stripe',
    bootsBase: '#ca8a04',
    bootsHighlight: '#fde047',
    tapeBase: '#f8fafc',
    tapeShadow: '#cbd5e1',
    outline: '#09090b',
    bulk: 1,
  },
  white_tiger: {
    skinHighlight: '#ffffff',
    skinBase: '#f1f5f9',
    skinShadow: '#cbd5e1',
    hair: '#0f172a',
    hairStyle: 'short_round',
    facialHair: 'none',
    waistbandColor: '#facc15',
    trunksHighlight: '#27272a',
    trunksBase: '#18181b',
    trunksShadow: '#09090b',
    trunksStripe: '#facc15',
    trunksPattern: 'stripe',
    bootsBase: '#ca8a04',
    bootsHighlight: '#fde047',
    tapeBase: '#f8fafc',
    tapeShadow: '#cbd5e1',
    outline: '#09090b',
    bulk: 1,
  },
  alley_dog: {
    skinHighlight: '#f5b971',
    skinBase: '#c97b36',
    skinShadow: '#7c3f14',
    hair: '#b45309',
    hairStyle: 'short_round',
    facialHair: 'none',
    waistbandColor: '#f8fafc',
    trunksHighlight: '#eab308',
    trunksBase: '#b45309',
    trunksShadow: '#78350f',
    trunksStripe: '#fef3c7',
    trunksPattern: 'solid',
    bootsBase: '#fef3c7',
    bootsHighlight: '#ffffff',
    tapeBase: '#fef3c7',
    tapeShadow: '#d6d3d1',
    outline: '#0d090c',
    bulk: 0,
  },
  rottweiler: {
    skinHighlight: '#d97736',
    skinBase: '#9a4d1e',
    skinShadow: '#18181b',
    hair: '#09090b',
    hairStyle: 'short_round',
    facialHair: 'none',
    waistbandColor: '#facc15',
    trunksHighlight: '#27272a',
    trunksBase: '#111114',
    trunksShadow: '#09090b',
    trunksStripe: '#facc15',
    trunksPattern: 'solid',
    bootsBase: '#18181b',
    bootsHighlight: '#facc15',
    tapeBase: '#f8fafc',
    tapeShadow: '#cbd5e1',
    outline: '#09090b',
    bulk: 1,
  },
  brawler_club: {
    skinHighlight: '#9a5d3b',
    skinBase: '#724025',
    skinShadow: '#472512',
    hair: '#09090b',
    hairStyle: 'flattop',
    facialHair: 'goatee',
    waistbandColor: '#facc15',
    trunksHighlight: '#e11d48',
    trunksBase: '#18181b',
    trunksShadow: '#09090b',
    trunksStripe: '#facc15',
    trunksPattern: 'stripe',
    bootsBase: '#09090b',
    bootsHighlight: '#f43f5e',
    tapeBase: '#f8fafc',
    tapeShadow: '#64748b',
    goldSparkle: true,
    outline: '#0d090c',
    bulk: 1,
  },
  suburban_polo: {
    skinHighlight: '#f7cfa9',
    skinBase: '#dfad82',
    skinShadow: '#a6744c',
    hair: '#6b3e1e',
    hairStyle: 'fade',
    facialHair: 'none',
    waistbandColor: '#785a3a',
    trunksHighlight: '#e2cba2',
    trunksBase: '#c2a678',
    trunksShadow: '#8c724b',
    trunksStripe: '#7dd3fc',
    trunksPattern: 'stripe',
    bootsBase: '#f8fafc',
    bootsHighlight: '#cbd5e1',
    tapeBase: '#f7cfa9',
    tapeShadow: '#c79267',
    outline: '#0d090c',
    bulk: 0,
  },
  suburban_plaid: {
    skinHighlight: '#9a5d3b',
    skinBase: '#724025',
    skinShadow: '#472512',
    hair: '#14110f',
    hairStyle: 'fade',
    facialHair: 'full_dark_beard',
    waistbandColor: '#451a03',
    trunksHighlight: '#3b649c',
    trunksBase: '#274673',
    trunksShadow: '#172b4d',
    trunksStripe: '#d6c6a5',
    trunksPattern: 'stripe',
    bootsBase: '#713f12',
    bootsHighlight: '#a16207',
    tapeBase: '#9a5d3b',
    tapeShadow: '#5e331b',
    outline: '#0d090c',
    bulk: 0,
  },
  suburban_grill: {
    skinHighlight: '#f8d2b4',
    skinBase: '#e2ae88',
    skinShadow: '#b07855',
    hair: '#eab308',
    hairStyle: 'fade',
    facialHair: 'none',
    waistbandColor: '#57534e',
    trunksHighlight: '#a89f86',
    trunksBase: '#847b64',
    trunksShadow: '#575142',
    trunksStripe: '#f5f5f4',
    trunksPattern: 'stripe',
    bootsBase: '#78716c',
    bootsHighlight: '#a8a29e',
    tapeBase: '#f8d2b4',
    tapeShadow: '#c78f69',
    outline: '#0d090c',
    bulk: 1,
  },
  champ_joe: {
    skinHighlight: '#8e5434',
    skinBase: '#693b21',
    skinShadow: '#422211',
    hair: '#111115',
    hairStyle: 'fade',
    facialHair: 'none',
    waistbandColor: '#f8fafc',
    trunksHighlight: '#22c55e',
    trunksBase: '#15803d',
    trunksShadow: '#0d4f25',
    trunksStripe: '#dcfce7',
    trunksPattern: 'stripe',
    bootsBase: '#15803d',
    bootsHighlight: '#4ade80',
    tapeBase: '#f8fafc',
    tapeShadow: '#94a3b8',
    outline: '#0d090c',
    bulk: 1,
  },
  champ_stone: {
    skinHighlight: '#c9885b',
    skinBase: '#9e5f39',
    skinShadow: '#6b3b1e',
    hair: '#141418',
    hairStyle: 'fade',
    facialHair: 'full_dark_beard',
    waistbandColor: '#dc2626',
    trunksHighlight: '#ffffff',
    trunksBase: '#e2e8f0',
    trunksShadow: '#94a3b8',
    trunksStripe: '#dc2626',
    trunksPattern: 'stripe',
    bootsBase: '#7f1d1d',
    bootsHighlight: '#ef4444',
    tapeBase: '#f8fafc',
    tapeShadow: '#94a3b8',
    outline: '#0d090c',
    bulk: 1,
  },
  champ_hitman: {
    skinHighlight: '#8a5233',
    skinBase: '#653820',
    skinShadow: '#3f2010',
    hair: '#141318',
    hairStyle: 'afro',
    facialHair: 'none',
    waistbandColor: '#ca8a04',
    trunksHighlight: '#57534e',
    trunksBase: '#292524',
    trunksShadow: '#0c0a09',
    trunksStripe: '#facc15',
    trunksPattern: 'stripe',
    bootsBase: '#18181b',
    bootsHighlight: '#a8a29e',
    tapeBase: '#f8fafc',
    tapeShadow: '#94a3b8',
    outline: '#0d090c',
    bulk: 0,
  },
  champ_pacman: {
    skinHighlight: '#f2be99',
    skinBase: '#d49068',
    skinShadow: '#9c5f3d',
    hair: '#16141a',
    hairStyle: 'tousled',
    facialHair: 'goatee',
    waistbandColor: '#dc2626',
    trunksHighlight: '#3b82f6',
    trunksBase: '#1d4ed8',
    trunksShadow: '#1e3a8a',
    trunksStripe: '#ef4444',
    trunksPattern: 'stripe',
    bootsBase: '#b91c1c',
    bootsHighlight: '#60a5fa',
    tapeBase: '#f8fafc',
    tapeShadow: '#94a3b8',
    outline: '#0d090c',
    bulk: 0,
  },
  champ_sugar: {
    skinHighlight: '#b0693e',
    skinBase: '#854926',
    skinShadow: '#542914',
    hair: '#141418',
    hairStyle: 'flattop',
    facialHair: 'none',
    waistbandColor: '#eab308',
    trunksHighlight: '#a855f7',
    trunksBase: '#7e22ce',
    trunksShadow: '#4c1d95',
    trunksStripe: '#eab308',
    trunksPattern: 'stripe',
    bootsBase: '#6b21a8',
    bootsHighlight: '#facc15',
    tapeBase: '#f8fafc',
    tapeShadow: '#94a3b8',
    outline: '#0d090c',
    bulk: 0,
  },
  champ_gypsy: {
    skinHighlight: '#fbd5bc',
    skinBase: '#e8b08e',
    skinShadow: '#b87a58',
    hair: '#5c3a21',
    hairStyle: 'bald',
    facialHair: 'full_brown_beard',
    waistbandColor: '#f8fafc',
    trunksHighlight: '#3b82f6',
    trunksBase: '#1d4ed8',
    trunksShadow: '#1e3a8a',
    trunksStripe: '#dc2626',
    trunksPattern: 'union_jack',
    bootsBase: '#1d4ed8',
    bootsHighlight: '#ef4444',
    tapeBase: '#f8fafc',
    tapeShadow: '#94a3b8',
    outline: '#0d090c',
    bulk: 1,
  },
  champ_greatest: {
    skinHighlight: '#b06e44',
    skinBase: '#894e2b',
    skinShadow: '#592e16',
    hair: '#141418',
    hairStyle: 'fade',
    facialHair: 'goatee',
    waistbandColor: '#1d4ed8',
    trunksHighlight: '#fef08a',
    trunksBase: '#facc15',
    trunksShadow: '#ca8a04',
    trunksStripe: '#2563eb',
    trunksPattern: 'stripe',
    bootsBase: '#09090b',
    bootsHighlight: '#facc15',
    tapeBase: '#f8fafc',
    tapeShadow: '#94a3b8',
    outline: '#0d090c',
    bulk: 1,
  },
  champ_champ: {
    skinHighlight: '#9a5a35',
    skinBase: '#743e21',
    skinShadow: '#49220f',
    hair: '#121216',
    hairStyle: 'curly',
    facialHair: 'full_dark_beard',
    waistbandColor: '#eab308',
    trunksHighlight: '#3f3f46',
    trunksBase: '#18181b',
    trunksShadow: '#09090b',
    trunksStripe: '#facc15',
    trunksPattern: 'stripe',
    bootsBase: '#09090b',
    bootsHighlight: '#facc15',
    tapeBase: '#fde047',
    tapeShadow: '#ca8a04',
    goldSparkle: true,
    outline: '#050406',
    bulk: 1,
  },
};

const SPRITE_W = 64;
const SPRITE_H = 62;
export const SPRITE_ANCHOR_X = 24;
export const SPRITE_ANCHOR_Y = 59;

const spriteCache = new Map<string, HTMLCanvasElement>();
const fullBodyImages = new Map<FighterPaletteId, HTMLImageElement>();
const headImages = new Map<FighterPaletteId, HTMLImageElement>();
const actionImages = new Map<string, HTMLImageElement>();
const CLOWN_TRIKE_SOURCE_URL =
  '/assets/aistudio/Screenshot_20261209_003634_b621a902.jpg';
const CLOWN_TRIKE_THROW_SOURCE_URL =
  '/assets/aistudio/Screenshot_20261209_004448_f22d1fb5.jpg';
const CLOWN_BOXER_SHEET_URL =
  '/assets/aistudio/Screenshot_20261205_222038_Chrome_c4f2ea28.jpg';
const CLOWN_BOXER_RIDE_URL =
  '/assets/aistudio/Screenshot_20261209_010204_c9fa143e.jpg';
const CLOWN_BOXER_KNEEL_URL =
  '/assets/aistudio/Screenshot_20261205_222120_Chrome_81f3ebf4.jpg';
const CLOWN_BOXER_DOWN_URL =
  '/assets/aistudio/Screenshot_20261205_222230_Chrome_f0b0b4ee.jpg';
const CLOWN_BOXER_POWER_RUSH_URL =
  '/assets/aistudio/Screenshot_20261209_151445_60492b59.jpg';
const CLOWN_BOXER_VICTORY_URL =
  '/assets/aistudio/Screenshot_20261209_180624_3c388472.jpg';
const CLOWN_BOXER_DIZZY_URL =
  '/assets/aistudio/Screenshot_20261209_200505_c43e252a.jpg';
const BRICK_THROWER_RUN_BRICK_URL =
  '/assets/aistudio/Screenshot_20261205_213143_Chrome_9cc0a752.jpg';
const BRICK_THROWER_THROW_URL =
  '/assets/aistudio/Screenshot_20261205_212544_Chrome_8aef47b8.jpg';
const BRICK_THROWER_RUN_EMPTY_URL =
  '/assets/aistudio/Screenshot_20261205_213531_Chrome_48768f82.jpg';
const POP_MAN_SHEET_URL =
  '/assets/aistudio/Screenshot_20261205_040249_Google_cd613045.jpg';
const POP_MAN_STRAIGHT_URL =
  '/assets/aistudio/Screenshot_20261205_224129_Chrome_a2273906.jpg';
const POP_MAN_EXTRA_POSES_URL =
  '/assets/aistudio/Screenshot_20261207_015646_1500371f.jpg';
const POP_MAN_PUNCH_POP_URL =
  '/assets/aistudio/Screenshot_20261207_015330_8958296d.jpg';
const POP_MAN_WALK_URL =
  '/assets/aistudio/Screenshot_20261208_210417_7c43e4f2.jpg';
const POP_MAN_VICTORY_URL =
  '/assets/aistudio/Screenshot_20261208_210858_48ccc3ac.jpg';
const POP_MAN_DIZZY_URL =
  '/assets/aistudio/Screenshot_20261209_192918_13fe4014.jpg';
const MONKEY_SLAM_SHEET_URL =
  '/assets/aistudio/Screenshot_20261207_013354_8ca7855c.jpg';
const MONKEY_RUN_SHEET_URL =
  '/assets/aistudio/Screenshot_20261207_013334_92e8a8d3.jpg';
const MONKEY_CORE_SHEET_URL =
  '/assets/aistudio/Screenshot_20261207_013108_8b010c53.jpg';
const MONKEY_PUNCH_SHEET_URL =
  '/assets/aistudio/Screenshot_20261207_013547_6671d70c.jpg';
const MONKEY_KO_GETUP_SHEET_URL =
  '/assets/aistudio/Screenshot_20261211_215924_Google_a500b495.jpg';
const UNDERDOG_BODY_BLAST_SHEET1_URL =
  '/assets/aistudio/Screenshot_20261211_165914_Google_b262adbc.jpg';
const UNDERDOG_BODY_BLAST_SHEET2_URL =
  '/assets/aistudio/Screenshot_20261211_170327_Google_84154208.jpg';
const UNDERDOG_READY_WALK_URL =
  '/assets/aistudio/Screenshot_20261207_135437_93072bc5.jpg';
const UNDERDOG_GUARD_WALK_URL =
  '/assets/aistudio/Screenshot_20261207_135604_e5f57c87.jpg';
const UNDERDOG_VICTORY_URL =
  '/assets/aistudio/Screenshot_20261208_223354_77d2d85f.jpg';
const UNDERDOG_DIZZY_URL =
  '/assets/aistudio/Screenshot_20261209_181313_2871c9bb.jpg';
const UNDERDOG_KO_GROUND_URL =
  '/assets/aistudio/Screenshot_20261209_181218_e3b4c270.jpg';
const UNDERDOG_STRAIGHT_RIGHT_URL =
  '/assets/aistudio/Screenshot_20261211_163259_Google_377b020e.jpg';
const UNDERDOG_HOOK_COMBO_URL =
  '/assets/aistudio/Screenshot_20261211_163603_Google_276e7524.jpg';
const UNDERDOG_STONE_COMBO_URL =
  '/assets/aistudio/Screenshot_20261213_232128_Google_0919e82d.jpg';
const UNDERDOG_GYPSY_COMBO_URL =
  '/assets/aistudio/Screenshot_20261213_230813_Google_f1541131.jpg';
const UNDERDOG_GREATEST_STING_URL =
  '/assets/aistudio/Screenshot_20261213_221627_Google_a67be8e3.jpg';
const UNDERDOG_SMOKE_COMBO_URLS = [
  '/assets/sprites/underdog_smoke_combo_0.png?v=1',
  '/assets/sprites/underdog_smoke_combo_1.png?v=1',
  '/assets/sprites/underdog_smoke_combo_2.png?v=1',
] as const;
const UNDERDOG_CHAMP_GOLD_URL =
  '/assets/aistudio/Screenshot_20261214_223741_Google_591cf78a.jpg';
const UNDERDOG_BIGG_SLAM_URL =
  '/assets/aistudio/Screenshot_20261214_224600_Google_dcc49009.jpg';
const UNDERDOG_HITMAN_COMBO1_URL =
  '/assets/aistudio/Screenshot_20261207_140017_57d3f7f2.jpg';
const UNDERDOG_HITMAN_COMBO2_URL =
  '/assets/aistudio/Screenshot_20261207_140129_Gallery_a0e9e496.jpg';
const UNDERDOG_POPMAN_FLURRY_URL =
  '/assets/aistudio/Screenshot_20261216_180112_Google_9f6b4fc1.jpg';
const UNDERDOG_SWEET_CROSS_URL =
  '/assets/aistudio/Screenshot_20261216_192726_Google_0628a0ef.jpg';
const GREATEST_SHUFFLE_URL =
  '/assets/aistudio/Screenshot_20261207_014837_3ba366a8.jpg';
const GREATEST_FLURRY5_URL =
  '/assets/aistudio/Screenshot_20261207_012556_50364506.jpg';
const GREATEST_CROSS_URL =
  '/assets/aistudio/Screenshot_20261226_123054_ChatGPT_6d9b98e8.jpg';
const GREATEST_SLIDE_JAB_URL =
  '/assets/aistudio/Screenshot_20261207_012824_979ac32d.jpg';
const GREATEST_BLOCK_URL =
  '/assets/aistudio/Screenshot_20261207_214406_e19a0b01.jpg';
const GREATEST_WALK_URL =
  '/assets/aistudio/Screenshot_20261207_211624_7b6518d3.jpg';
const GREATEST_KO_GETUP_URL =
  '/assets/aistudio/Screenshot_20261207_205901_7a9e236d.jpg';
const GREATEST_VICTORY_URL =
  '/assets/aistudio/Screenshot_20261208_171047_a013d8f6.jpg';
const GREATEST_DAMAGE_KO_URL =
  '/assets/aistudio/Screenshot_20261208_170734_01493e65.jpg';
const GREATEST_DIZZY_URL =
  '/assets/aistudio/Screenshot_20261208_170805_25337856.jpg';
const JOE_VICTORY_URL =
  '/assets/aistudio/Screenshot_20261208_143408_73802f24.jpg';
const JOE_KO_GETUP_URL =
  '/assets/aistudio/Screenshot_20261208_143315_d244f26b.jpg';
const JOE_DODGE_URL =
  '/assets/aistudio/Screenshot_20261208_141246_c9cb0c45.jpg';
const JOE_COMBO1_URL =
  '/assets/aistudio/Screenshot_20261208_140537_b90fc0f9.jpg';
const JOE_COMBO2_URL =
  '/assets/aistudio/Screenshot_20261208_141217_cc0a8d9f.jpg';
const JOE_COMBO3_URL =
  '/assets/aistudio/Screenshot_20261208_141206_4b52830f.jpg';
const JOE_BLOCK_URL =
  '/assets/aistudio/Screenshot_20261208_164212_53ac0efb.jpg';
const JOE_WALK_URL =
  '/assets/aistudio/Screenshot_20261209_122912_ddb33bfe.jpg';
const JOE_GUARD_WALK_URL =
  '/assets/aistudio/Screenshot_20261209_122814_33fe462b.jpg';
const JOE_DIZZY_URL =
  '/assets/aistudio/Screenshot_20261209_192808_1de891b8.jpg';
const JOE_HIT_URL =
  '/assets/aistudio/Screenshot_20261211_202142_Google_4df89f0d.jpg';
const STONE_GUARD_WALK_URL =
  '/assets/aistudio/Screenshot_20261208_153013_74b7281e.jpg';
const STONE_WALK_URL =
  '/assets/aistudio/Screenshot_20261208_153023_d695334a.jpg';
const STONE_SLIP_COMBO_URL =
  '/assets/aistudio/Screenshot_20261208_152633_cbf9d733.jpg';
const STONE_DAMAGE_KO_URL =
  '/assets/aistudio/Screenshot_20261208_152701_6cee2e8d.jpg';
const STONE_VICTORY_URL =
  '/assets/aistudio/Screenshot_20261208_153257_29c44e31.jpg';
const STONE_JAB_URL =
  '/assets/aistudio/Screenshot_20261208_154412_94733131.jpg';
const STONE_DIZZY_URL =
  '/assets/aistudio/Screenshot_20261209_195112_2bdd56c6.jpg';
const STONE_SLIDE_COMBO_URL =
  '/assets/aistudio/Screenshot_20261211_221403_Google_98cb2a1c.jpg';
const SWEET_IDLE_URL =
  '/assets/aistudio/Screenshot_20261208_155051_Gallery_bd696825.jpg';
const SWEET_GUARD_WALK_URL =
  '/assets/aistudio/Screenshot_20261208_155442_ce84f985.jpg';
const SWEET_WALK_URL =
  '/assets/aistudio/Screenshot_20261208_155317_ae07cc5e.jpg';
const SWEET_FAST_COMBO_URL =
  '/assets/aistudio/Screenshot_20261208_155938_27df4c24.jpg';
const SWEET_DAMAGE_KO_URL =
  '/assets/aistudio/Screenshot_20261208_160144_2d9755fc.jpg';
const SWEET_FINISHER_URL =
  '/assets/aistudio/Screenshot_20261208_160328_a4944ec2.jpg';
const SWEET_VICTORY_URL =
  '/assets/aistudio/Screenshot_20261208_160846_7ad77a26.jpg';
const SWEET_SOLID_COMBO_URL =
  '/assets/aistudio/Screenshot_20261208_160855_197f4a57.jpg';
const SWEET_DIZZY_URL =
  '/assets/aistudio/Screenshot_20261209_202805_4429acb7.jpg';
const SWEET_SLIP_URL =
  '/assets/aistudio/Screenshot_20261212_175328_Google_3618df3b.jpg';
const CHAMP_WALK_URL =
  '/assets/aistudio/Screenshot_20261207_134618_dc0010f8.jpg';
const CHAMP_DAMAGE_KO_URL =
  '/assets/aistudio/Screenshot_20261208_164828_cce82b7a.jpg';
const CHAMP_VICTORY_URL =
  '/assets/aistudio/Screenshot_20261208_165031_1426d9b1.jpg';
const CHAMP_DODGE_URL =
  '/assets/aistudio/Screenshot_20261208_164055_936cab0a.jpg';
const CHAMP_DIZZY_URL =
  '/assets/aistudio/Screenshot_20261209_202544_79efbf38.jpg';
const CHAMP_BLOCK_URL =
  '/assets/aistudio/Screenshot_20261222_092826_8aad25c5.jpg';
const BIG_G_VICTORY_URL =
  '/assets/aistudio/Screenshot_20261208_203449_9c82db77.jpg';
const BIG_G_WALK_URL =
  '/assets/aistudio/Screenshot_20261208_203048_24c7eb58.jpg';
const BIG_G_POWER_RIGHT_URL =
  '/assets/aistudio/Screenshot_20261208_205218_303de6ba.jpg';
const BIG_G_DIZZY_URL =
  '/assets/aistudio/Screenshot_20261209_195547_6896626f.jpg';
const BIG_G_COMBAT_URL =
  '/assets/aistudio/Screenshot_20261211_225219_Google_ba079f91.jpg';
const BIG_G_GUARD_WALK_URL =
  '/assets/aistudio/Screenshot_20261212_124448_Google_df38a869.jpg';
const DRAGON_WALK_SHEET_URL =
  '/assets/aistudio/Screenshot_20261206_123435_Chrome_6529694c.jpg';
const DRAGON_ACTION_SHEET_URL =
  '/assets/aistudio/Screenshot_20261206_021905_Google_6d36b5d7.jpg';
const DRAGON_DIZZY_URL =
  '/assets/aistudio/Screenshot_20261209_202603_8a7d48dc.jpg';
const STREET_CLOWN_SHEET1_URL =
  '/assets/aistudio/Screenshot_20261206_165523_Chrome_22535310.jpg';
const STREET_CLOWN_SHEET2_URL =
  '/assets/aistudio/Screenshot_20261206_170109_Chrome_66cc074f.jpg';
const STREET_CLOWN_SHEET3_URL =
  '/assets/aistudio/Screenshot_20261206_170421_Chrome_2bcc1375.jpg';
const STREET_BLACK_IDLE_URL =
  '/assets/aistudio/Screenshot_20261210_001130_Gallery_1d6a7b2b.jpg';
const STREET_BLACK_COMBAT_URL =
  '/assets/aistudio/Screenshot_20261210_001758_4614e0eb.jpg';
const STREET_BLACK_KO_URL =
  '/assets/aistudio/Screenshot_20261210_002007_c91afb77.jpg';
const STREET_BLACK_WALK_URL =
  '/assets/aistudio/Screenshot_20261210_002342_52d58655.jpg';
const STREET_BLACK_GUARD_POWER_URL =
  '/assets/aistudio/Screenshot_20261210_001837_d210dd2a.jpg';
const STREET_YELLOW_WALK_URL =
  '/assets/aistudio/Screenshot_20261210_004041_33d92aed.jpg';
const STREET_YELLOW_COMBAT_URL =
  '/assets/aistudio/Screenshot_20261210_004016_e9d8a0cb.jpg';
const STREET_YELLOW_KO_URL =
  '/assets/aistudio/Screenshot_20261210_004027_4531dd5b.jpg';
const STREET_PURPLE_WALK_URL =
  '/assets/aistudio/Screenshot_20261206_210518_Chrome_cade1a24.jpg';
const STREET_PURPLE_ACTION_URL =
  '/assets/aistudio/Screenshot_20261206_210016_Chrome_1a128edb.jpg';
const SUBURBAN_BRAWLERS_SHEET_URL =
  '/assets/aistudio/Screenshot_20261210_013612_Google_ddd2a07f.jpg';
const HITMAN_KO_SHEET_URL =
  '/assets/aistudio/Screenshot_20261206_023059_Google_19e2edf6.jpg';
const HITMAN_MAIN_SHEET_URL =
  '/assets/aistudio/Screenshot_20261206_022852_Google_a01694ba.jpg';
const HITMAN_POWER_SHEET_URL =
  '/assets/aistudio/Screenshot_20261206_022939_Google_761fa4d5.jpg';
const HITMAN_GUARD_WALK_URL =
  '/assets/aistudio/Screenshot_20261207_020429_8b960f56.jpg';
const HITMAN_READY_WALK_URL =
  '/assets/aistudio/Screenshot_20261207_020437_e6e31875.jpg';
const HITMAN_DIZZY_URL =
  '/assets/aistudio/Screenshot_20261209_202619_04eaeef4.jpg';
const UNDERDOG_CROSS_SHEET_URL =
  '/assets/aistudio/Screenshot_20261206_181309_Chrome_6d14aee7.jpg';
const UNDERDOG_KO_SHEET_URL =
  '/assets/aistudio/Screenshot_20261206_173920_Chrome_fd2e8a54.jpg';
const UNDERDOG_DODGE_SHEET_URL =
  '/assets/aistudio/Screenshot_20261206_182317_Chrome_37fd0f8e.jpg';
const UNDERDOG_WALK_SHEET_URL =
  '/assets/aistudio/Screenshot_20261206_175253_Chrome_ad47b190.jpg';
const UNDERDOG_JAB_SHEET_URL =
  '/assets/aistudio/Screenshot_20261204_011914_Google_37cf3cf9.jpg';
const RD3_BRICK_RUN_EMPTY_URL =
  '/assets/aistudio/Screenshot_20261206_185709_Chrome_ccebbb1e.jpg';
const RD3_BRICK_WAIT_URL =
  '/assets/aistudio/Screenshot_20261206_184348_Chrome_36907bf7.jpg';
const RD3_BRICK_THROW_URL =
  '/assets/aistudio/Screenshot_20261206_191042_Chrome_e8e951ff.jpg';
const RD3_BRICK_RUN_BRICK_URL =
  '/assets/aistudio/Screenshot_20261206_184711_Chrome_d428e966.jpg';
const GHOST_BOXING_SHEET_URL =
  '/assets/aistudio/Screenshot_20261206_194411_Chrome_eb1d12a1.jpg';
const GHOST_3HIT_PUNCH_URL =
  '/assets/aistudio/Screenshot_20261206_203520_Chrome_175651e1.jpg';
const GHOST_POSES_SHEET_URL =
  '/assets/aistudio/Screenshot_20261206_203537_Chrome_0ce22fdc.jpg';
const GHOST_DIZZY_URL =
  '/assets/aistudio/Screenshot_20261209_125926_2234482a.jpg';
const GHOST_VICTORY_URL =
  '/assets/aistudio/Screenshot_20261209_125410_a85a3d09.jpg';
const COACH_DUCK_OVERHAND_URL =
  '/assets/aistudio/Screenshot_20261209_120527_d1b2a305.jpg';
const COACH_KO_URL =
  '/assets/aistudio/Screenshot_20261209_181211_7213bb7b.jpg';
const COACH_DIZZY_URL =
  '/assets/aistudio/Screenshot_20261209_194920_ff2b71d6.jpg';
const COACH_WALK_URL =
  '/assets/aistudio/Screenshot_20261209_113355_42a36309.jpg';
const COACH_GUARD_URL =
  '/assets/aistudio/Screenshot_20261209_113929_61e303a3.jpg';
const COACH_SWIRL_DODGE_URL =
  '/assets/aistudio/Screenshot_20261209_115151_cd05c11e.jpg';
const COACH_JABS_URL =
  '/assets/aistudio/Screenshot_20261209_120142_82c4c684.jpg';
const COACH_KNEEL_COMBO_URL =
  '/assets/aistudio/Screenshot_20261209_114203_70dcbce6.jpg';
const COACH_VICTORY_URL =
  '/assets/aistudio/Screenshot_20261209_120538_3929dda3.jpg';
const WHITE_TIGER_PUNCHES_URL =
  '/assets/aistudio/Screenshot_20261210_220709_Google_ddef8208.jpg';
const WHITE_TIGER_POUNCE5_URL =
  '/assets/aistudio/Screenshot_20261210_215854_Google_bafad1f2.jpg';
const WHITE_TIGER_IMPACT2_URL =
  '/assets/aistudio/Screenshot_20261210_215815_Google_d0d20386.jpg';
const WHITE_TIGER_CLAW_URL =
  '/assets/aistudio/Screenshot_20261210_212247_b55f5ad5.jpg';
const WHITE_TIGER_WALK_URL =
  '/assets/aistudio/Screenshot_20261210_211651_533e3f45.jpg';
const WHITE_TIGER_STAND_URL =
  '/assets/aistudio/Screenshot_20261219_174838_Google_875eb0f4.jpg';
const WHITE_TIGER_GUARD_URL =
  '/assets/aistudio/Screenshot_20261219_174826_Google_d0719374.jpg';
const WHITE_TIGER_ROAR_URL =
  '/assets/aistudio/Screenshot_20261210_232934_e22b7317.jpg';
const WHITE_TIGER_RECOVERY_URL =
  '/assets/aistudio/Screenshot_20261210_232632_Google_76526cdd.jpg';
const CHAMP_FREQ_PUNCH_URL =
  '/assets/aistudio/Screenshot_20261207_010328_471513aa.jpg';
const CHAMP_KO_PUNCH_URL =
  '/assets/aistudio/Screenshot_20261207_003833_13d237c5.jpg';
const CHAMP_UPPERCUT_LEFT_URL =
  '/assets/aistudio/Screenshot_20261205_032344_Google_ff67f5e8.jpg';
const CHAMP_UPPERCUT_RIGHT_URL =
  '/assets/aistudio/Screenshot_20261205_032149_Google_e4c3d935.jpg';
const GYPSY_SLIDE_SHEET_URL =
  '/assets/aistudio/Screenshot_20261207_020907_3941e5cb.jpg';
const GYPSY_WALK_SHEET_URL =
  '/assets/aistudio/Screenshot_20261207_021554_991995c9.jpg';
const GYPSY_STAGED_PUNCH_URL =
  '/assets/aistudio/Screenshot_20261207_023902_72fb248d.jpg';
const GYPSY_CORE_SHEET_URL =
  '/assets/aistudio/Screenshot_20261205_033630_Google_921d01b1.jpg';
const GYPSY_VICTORY_SHEET_URL =
  '/assets/aistudio/Screenshot_20261208_212222_06ea3249.jpg';
const GYPSY_DIZZY_URL =
  '/assets/aistudio/Screenshot_20261209_195340_9f0db661.jpg';
const MASK_UP_POSES_SHEET_URL =
  '/assets/aistudio/Screenshot_20261206_020854_Google_41e80317.jpg';
const MASK_UP_GUARD_WALK_URL =
  '/assets/aistudio/Screenshot_20261207_022249_9c7c7cbc.jpg';
const MASK_UP_WALK_SHEET_URL =
  '/assets/aistudio/Screenshot_20261207_021812_b0b46b4c.jpg';
const MASK_UP_VICTORY_URL =
  '/assets/aistudio/Screenshot_20261209_124110_6f44ff08.jpg';
const MASK_UP_DIZZY_URL =
  '/assets/aistudio/Screenshot_20261209_194632_Google_92b506e3.jpg';
const MASK_UP_SLIP_URLS = [
  '/assets/sprites/mask_up_slip_0.png?v=1',
  '/assets/sprites/mask_up_slip_1.png?v=1',
  '/assets/sprites/mask_up_slip_2.png?v=1',
  '/assets/sprites/mask_up_slip_3.png?v=1',
];
const MASK_UP_POWER_URLS = [
  '/assets/sprites/mask_up_power_0.png?v=1',
  '/assets/sprites/mask_up_power_1.png?v=1',
  '/assets/sprites/mask_up_power_2.png?v=1',
  '/assets/sprites/mask_up_power_3.png?v=1',
];
let clownTrikeCutout: HTMLCanvasElement | null = null;
const clownTrikeWalkFrames: Array<HTMLCanvasElement | null> = [
  null,
  null,
  null,
  null,
];
let clownTrikeThrowCutout: HTMLCanvasElement | null = null;
let clownTrikeHitCutout: HTMLCanvasElement | null = null;
let clownTrikeStaggerCutout: HTMLCanvasElement | null = null;
let clownTrikeFallCutout: HTMLCanvasElement | null = null;
let clownTrikeDownCutout: HTMLCanvasElement | null = null;
let clownFireballCutout: HTMLCanvasElement | null = null;
interface ClownBoxerFrames {
  roar: HTMLCanvasElement | null;
  stance: HTMLCanvasElement | null;
  punch: HTMLCanvasElement | null;
  guard: HTMLCanvasElement | null;
  kneel: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  powerRush0: HTMLCanvasElement | null;
  powerRush1: HTMLCanvasElement | null;
  powerRush2: HTMLCanvasElement | null;
  powerRush3: HTMLCanvasElement | null;
  victory0: HTMLCanvasElement | null;
  victory1: HTMLCanvasElement | null;
  victory2: HTMLCanvasElement | null;
  victory3: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  stagger: HTMLCanvasElement | null;
  dizzyA: HTMLCanvasElement | null;
  dizzyB: HTMLCanvasElement | null;
  dizzy0: HTMLCanvasElement | null;
  dizzy1: HTMLCanvasElement | null;
  dizzy2: HTMLCanvasElement | null;
  dizzy3: HTMLCanvasElement | null;
}
const clownBoxerFrames: ClownBoxerFrames = {
  roar: null,
  stance: null,
  punch: null,
  guard: null,
  kneel: null,
  down: null,
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  powerRush0: null,
  powerRush1: null,
  powerRush2: null,
  powerRush3: null,
  victory0: null,
  victory1: null,
  victory2: null,
  victory3: null,
  hit: null,
  stagger: null,
  dizzyA: null,
  dizzyB: null,
  dizzy0: null,
  dizzy1: null,
  dizzy2: null,
  dizzy3: null,
};
interface TwinGuardFrames {
  idle: HTMLImageElement | null;
  step: HTMLImageElement | null;
  jab: HTMLImageElement | null;
  cross: HTMLImageElement | null;
  uppercut: HTMLImageElement | null;
  guard: HTMLImageElement | null;
  hit: HTMLImageElement | null;
  kneelCombat: HTMLImageElement | null;
  walk0: HTMLImageElement | null;
  walk1: HTMLImageElement | null;
  walk2: HTMLImageElement | null;
  walk3: HTMLImageElement | null;
  walk4: HTMLImageElement | null;
  walk5: HTMLImageElement | null;
  walk6: HTMLImageElement | null;
  walk7: HTMLImageElement | null;
  stagger: HTMLImageElement | null;
  fall: HTMLImageElement | null;
  downSlam: HTMLImageElement | null;
  downFlat: HTMLImageElement | null;
  getup0: HTMLImageElement | null;
  kneel: HTMLImageElement | null;
  getup2: HTMLImageElement | null;
  ready: HTMLImageElement | null;
  rush0: HTMLImageElement | null;
  rush1: HTMLImageElement | null;
  rush2: HTMLImageElement | null;
  rush3: HTMLImageElement | null;
  rush4: HTMLImageElement | null;
  rush5: HTMLImageElement | null;
  sprint0: HTMLImageElement | null;
  sprint1: HTMLImageElement | null;
  sprint2: HTMLImageElement | null;
  sprint3: HTMLImageElement | null;
  smash0: HTMLImageElement | null;
  smash1: HTMLImageElement | null;
  smash2: HTMLImageElement | null;
  smash3: HTMLImageElement | null;
  roll0: HTMLImageElement | null;
  roll1: HTMLImageElement | null;
  roll2: HTMLImageElement | null;
  roll3: HTMLImageElement | null;
  roll4: HTMLImageElement | null;
  roll5: HTMLImageElement | null;
  elbow0: HTMLImageElement | null;
  elbow1: HTMLImageElement | null;
  elbow2: HTMLImageElement | null;
  elbow3: HTMLImageElement | null;
  headbutt0: HTMLImageElement | null;
  headbutt1: HTMLImageElement | null;
  headbutt2: HTMLImageElement | null;
  headbutt3: HTMLImageElement | null;
  headbutt4: HTMLImageElement | null;
  headbutt5: HTMLImageElement | null;
  spin0: HTMLImageElement | null;
  spin1: HTMLImageElement | null;
  spin2: HTMLImageElement | null;
  spin3: HTMLImageElement | null;
}
const twinGuardFrames: TwinGuardFrames = {
  idle: null,
  step: null,
  jab: null,
  cross: null,
  uppercut: null,
  guard: null,
  hit: null,
  kneelCombat: null,
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  walk4: null,
  walk5: null,
  walk6: null,
  walk7: null,
  stagger: null,
  fall: null,
  downSlam: null,
  downFlat: null,
  getup0: null,
  kneel: null,
  getup2: null,
  ready: null,
  rush0: null,
  rush1: null,
  rush2: null,
  rush3: null,
  rush4: null,
  rush5: null,
  sprint0: null,
  sprint1: null,
  sprint2: null,
  sprint3: null,
  smash0: null,
  smash1: null,
  smash2: null,
  smash3: null,
  roll0: null,
  roll1: null,
  roll2: null,
  roll3: null,
  roll4: null,
  roll5: null,
  elbow0: null,
  elbow1: null,
  elbow2: null,
  elbow3: null,
  headbutt0: null,
  headbutt1: null,
  headbutt2: null,
  headbutt3: null,
  headbutt4: null,
  headbutt5: null,
  spin0: null,
  spin1: null,
  spin2: null,
  spin3: null,
};
interface DogManFrames {
  idle0: HTMLImageElement | null;
  idle1: HTMLImageElement | null;
  run0: HTMLImageElement | null;
  run1: HTMLImageElement | null;
  run2: HTMLImageElement | null;
  run3: HTMLImageElement | null;
  charge: HTMLImageElement | null;
  bite0: HTMLImageElement | null;
  bite1: HTMLImageElement | null;
  hit: HTMLImageElement | null;
  stagger: HTMLImageElement | null;
  dizzy: HTMLImageElement | null;
  down: HTMLImageElement | null;
}
const dogManFrames: DogManFrames = {
  idle0: null,
  idle1: null,
  run0: null,
  run1: null,
  run2: null,
  run3: null,
  charge: null,
  bite0: null,
  bite1: null,
  hit: null,
  stagger: null,
  dizzy: null,
  down: null,
};
let lastAlleyDogWarmupAt = 0;
interface RottweilerFrames {
  idle0: HTMLImageElement | null;
  idle1: HTMLImageElement | null;
  ready: HTMLImageElement | null;
  run0: HTMLImageElement | null;
  run1: HTMLImageElement | null;
  run2: HTMLImageElement | null;
  charge: HTMLImageElement | null;
  bite0: HTMLImageElement | null;
  bite1: HTMLImageElement | null;
  hit: HTMLImageElement | null;
  stagger: HTMLImageElement | null;
  dizzy: HTMLImageElement | null;
  fall: HTMLImageElement | null;
  down: HTMLImageElement | null;
  getup0: HTMLImageElement | null;
  kneel: HTMLImageElement | null;
  stand: HTMLImageElement | null;
}
const rottweilerFrames: RottweilerFrames = {
  idle0: null,
  idle1: null,
  ready: null,
  run0: null,
  run1: null,
  run2: null,
  charge: null,
  bite0: null,
  bite1: null,
  hit: null,
  stagger: null,
  dizzy: null,
  fall: null,
  down: null,
  getup0: null,
  kneel: null,
  stand: null,
};
let lastRottweilerWarmupAt = 0;
interface BrickThrowerFrames {
  runBrickA: HTMLCanvasElement | null;
  runBrickB: HTMLCanvasElement | null;
  throwBody: HTMLCanvasElement | null;
  brickSprite: HTMLCanvasElement | null;
  runEmptyA: HTMLCanvasElement | null;
  runEmptyB: HTMLCanvasElement | null;
}
const brickThrowerFrames: BrickThrowerFrames = {
  runBrickA: null,
  runBrickB: null,
  throwBody: null,
  brickSprite: null,
  runEmptyA: null,
  runEmptyB: null,
};
interface Rd3BrickRunnerFrames {
  runEmpty0: HTMLCanvasElement | null;
  runEmpty1: HTMLCanvasElement | null;
  runEmpty2: HTMLCanvasElement | null;
  wait: HTMLCanvasElement | null;
  throwWindup: HTMLCanvasElement | null;
  throwAim: HTMLCanvasElement | null;
  throwRelease: HTMLCanvasElement | null;
  runBrick0: HTMLCanvasElement | null;
  runBrick1: HTMLCanvasElement | null;
  runBrick2: HTMLCanvasElement | null;
  brickSprite: HTMLCanvasElement | null;
}
const rd3BrickRunnerFrames: Rd3BrickRunnerFrames = {
  runEmpty0: null,
  runEmpty1: null,
  runEmpty2: null,
  wait: null,
  throwWindup: null,
  throwAim: null,
  throwRelease: null,
  runBrick0: null,
  runBrick1: null,
  runBrick2: null,
  brickSprite: null,
};
interface PopManFrames {
  idle: HTMLCanvasElement | null;
  dodge: HTMLCanvasElement | null;
  guard: HTMLCanvasElement | null;
  jab: HTMLCanvasElement | null;
  cross: HTMLCanvasElement | null;
  uppercut: HTMLCanvasElement | null;
  straight: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  stagger: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  kneel: HTMLCanvasElement | null;
  extraGuard: HTMLCanvasElement | null;
  extraIdle: HTMLCanvasElement | null;
  extraHit: HTMLCanvasElement | null;
  extraStagger: HTMLCanvasElement | null;
  extraFall: HTMLCanvasElement | null;
  extraDown: HTMLCanvasElement | null;
  punchPop0: HTMLCanvasElement | null;
  punchPop1: HTMLCanvasElement | null;
  punchPop2: HTMLCanvasElement | null;
  punchPop3: HTMLCanvasElement | null;
  punchPop4: HTMLCanvasElement | null;
  punchPop5: HTMLCanvasElement | null;
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  victory0: HTMLCanvasElement | null;
  victory1: HTMLCanvasElement | null;
  victory2: HTMLCanvasElement | null;
  victory3: HTMLCanvasElement | null;
  dizzy0: HTMLCanvasElement | null;
  dizzy1: HTMLCanvasElement | null;
  dizzy2: HTMLCanvasElement | null;
  dizzy3: HTMLCanvasElement | null;
  guardWalk0: HTMLCanvasElement | null;
  guardWalk1: HTMLCanvasElement | null;
  guardWalk2: HTMLCanvasElement | null;
  guardWalk3: HTMLCanvasElement | null;
}
const popManFrames: PopManFrames = {
  idle: null,
  dodge: null,
  guard: null,
  jab: null,
  cross: null,
  uppercut: null,
  straight: null,
  hit: null,
  stagger: null,
  down: null,
  kneel: null,
  extraGuard: null,
  extraIdle: null,
  extraHit: null,
  extraStagger: null,
  extraFall: null,
  extraDown: null,
  punchPop0: null,
  punchPop1: null,
  punchPop2: null,
  punchPop3: null,
  punchPop4: null,
  punchPop5: null,
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  victory0: null,
  victory1: null,
  victory2: null,
  victory3: null,
  dizzy0: null,
  dizzy1: null,
  dizzy2: null,
  dizzy3: null,
  guardWalk0: null,
  guardWalk1: null,
  guardWalk2: null,
  guardWalk3: null,
};
interface MonkeyFrames {
  guard: HTMLCanvasElement | null;
  step: HTMLCanvasElement | null;
  jab: HTMLCanvasElement | null;
  jabExt: HTMLCanvasElement | null;
  punchImpact: HTMLCanvasElement | null;
  doubleFist: HTMLCanvasElement | null;
  run0: HTMLCanvasElement | null;
  run1: HTMLCanvasElement | null;
  run2: HTMLCanvasElement | null;
  run3: HTMLCanvasElement | null;
  run4: HTMLCanvasElement | null;
  jumpLeap: HTMLCanvasElement | null;
  jumpDive: HTMLCanvasElement | null;
  jumpSlam: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  kneel: HTMLCanvasElement | null;
  getup: HTMLCanvasElement | null;
}
const monkeyFrames: MonkeyFrames = {
  guard: null,
  step: null,
  jab: null,
  jabExt: null,
  punchImpact: null,
  doubleFist: null,
  run0: null,
  run1: null,
  run2: null,
  run3: null,
  run4: null,
  jumpLeap: null,
  jumpDive: null,
  jumpSlam: null,
  down: null,
  kneel: null,
  getup: null,
};
interface DragonFrames {
  idle0: HTMLCanvasElement | null;
  idle1: HTMLCanvasElement | null;
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  guard: HTMLCanvasElement | null;
  dodge: HTMLCanvasElement | null;
  jab: HTMLCanvasElement | null;
  cross: HTMLCanvasElement | null;
  hook: HTMLCanvasElement | null;
  uppercut: HTMLCanvasElement | null;
  straight: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  stagger: HTMLCanvasElement | null;
  kneel: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  victory: HTMLCanvasElement | null;
  victory0: HTMLCanvasElement | null;
  victory1: HTMLCanvasElement | null;
  victory2: HTMLCanvasElement | null;
  victory3: HTMLCanvasElement | null;
  dizzy0: HTMLCanvasElement | null;
  dizzy1: HTMLCanvasElement | null;
  dizzy2: HTMLCanvasElement | null;
  dizzy3: HTMLCanvasElement | null;
}
const dragonFrames: DragonFrames = {
  idle0: null,
  idle1: null,
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  guard: null,
  dodge: null,
  jab: null,
  cross: null,
  hook: null,
  uppercut: null,
  straight: null,
  hit: null,
  stagger: null,
  kneel: null,
  down: null,
  victory: null,
  victory0: null,
  victory1: null,
  victory2: null,
  victory3: null,
  dizzy0: null,
  dizzy1: null,
  dizzy2: null,
  dizzy3: null,
};
interface GhostFrames {
  stance0: HTMLCanvasElement | null;
  stance1: HTMLCanvasElement | null;
  stance2: HTMLCanvasElement | null;
  stance3: HTMLCanvasElement | null;
  stance4: HTMLCanvasElement | null;
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  walk4: HTMLCanvasElement | null;
  threeHitPunch: HTMLCanvasElement | null;
  slideJab: HTMLCanvasElement | null;
  standIdle: HTMLCanvasElement | null;
  stand: HTMLCanvasElement | null;
  guard: HTMLCanvasElement | null;
  dodge: HTMLCanvasElement | null;
  dodgeCrouch: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  stagger: HTMLCanvasElement | null;
  kdStagger: HTMLCanvasElement | null;
  fall: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  kdDown: HTMLCanvasElement | null;
  kneel: HTMLCanvasElement | null;
  dizzy0: HTMLCanvasElement | null;
  dizzy1: HTMLCanvasElement | null;
  dizzy2: HTMLCanvasElement | null;
  dizzy3: HTMLCanvasElement | null;
  victory0: HTMLCanvasElement | null;
  victory1: HTMLCanvasElement | null;
  victory2: HTMLCanvasElement | null;
  victory3: HTMLCanvasElement | null;
}
const ghostFrames: GhostFrames = {
  stance0: null,
  stance1: null,
  stance2: null,
  stance3: null,
  stance4: null,
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  walk4: null,
  threeHitPunch: null,
  slideJab: null,
  standIdle: null,
  stand: null,
  guard: null,
  dodge: null,
  dodgeCrouch: null,
  hit: null,
  stagger: null,
  kdStagger: null,
  fall: null,
  down: null,
  kdDown: null,
  kneel: null,
  dizzy0: null,
  dizzy1: null,
  dizzy2: null,
  dizzy3: null,
  victory0: null,
  victory1: null,
  victory2: null,
  victory3: null,
};
interface CoachFrames {
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  guard0: HTMLCanvasElement | null;
  guard1: HTMLCanvasElement | null;
  guard2: HTMLCanvasElement | null;
  guard3: HTMLCanvasElement | null;
  dodge0: HTMLCanvasElement | null;
  dodge1: HTMLCanvasElement | null;
  dodge2: HTMLCanvasElement | null;
  dodge3: HTMLCanvasElement | null;
  jab0: HTMLCanvasElement | null;
  jab1: HTMLCanvasElement | null;
  cross0: HTMLCanvasElement | null;
  cross1: HTMLCanvasElement | null;
  power0: HTMLCanvasElement | null;
  power1: HTMLCanvasElement | null;
  power2: HTMLCanvasElement | null;
  duckOverhand: HTMLCanvasElement | null;
  victory: HTMLCanvasElement | null;
  victory0: HTMLCanvasElement | null;
  victory1: HTMLCanvasElement | null;
  victory2: HTMLCanvasElement | null;
  victory3: HTMLCanvasElement | null;
  kneel: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  dizzy0: HTMLCanvasElement | null;
  dizzy1: HTMLCanvasElement | null;
  dizzy2: HTMLCanvasElement | null;
  dizzy3: HTMLCanvasElement | null;
}
const coachFrames: CoachFrames = {
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  guard0: null,
  guard1: null,
  guard2: null,
  guard3: null,
  dodge0: null,
  dodge1: null,
  dodge2: null,
  dodge3: null,
  jab0: null,
  jab1: null,
  cross0: null,
  cross1: null,
  power0: null,
  power1: null,
  power2: null,
  duckOverhand: null,
  victory: null,
  victory0: null,
  victory1: null,
  victory2: null,
  victory3: null,
  kneel: null,
  down: null,
  dizzy0: null,
  dizzy1: null,
  dizzy2: null,
  dizzy3: null,
};
interface WhiteTigerFrames {
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  stand: HTMLCanvasElement | null;
  guard: HTMLCanvasElement | null;
  idle0: HTMLCanvasElement | null;
  jab: HTMLCanvasElement | null;
  hook: HTMLCanvasElement | null;
  cross: HTMLCanvasElement | null;
  pounce0: HTMLCanvasElement | null;
  pounce1: HTMLCanvasElement | null;
  pounce2: HTMLCanvasElement | null;
  pounceHit: HTMLCanvasElement | null;
  tigerClaw: HTMLCanvasElement | null;
  roar0: HTMLCanvasElement | null;
  roar1: HTMLCanvasElement | null;
  roar2: HTMLCanvasElement | null;
  roar3: HTMLCanvasElement | null;
  dizzy0: HTMLCanvasElement | null;
  dizzy1: HTMLCanvasElement | null;
  dizzy2: HTMLCanvasElement | null;
  dizzy3: HTMLCanvasElement | null;
  fall0: HTMLCanvasElement | null;
  fall1: HTMLCanvasElement | null;
  down0: HTMLCanvasElement | null;
  down1: HTMLCanvasElement | null;
  getup0: HTMLCanvasElement | null;
  getup1: HTMLCanvasElement | null;
  kneel: HTMLCanvasElement | null;
  ready: HTMLCanvasElement | null;
  stanceNew: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  rage: HTMLCanvasElement | null;
  stagger: HTMLCanvasElement | null;
  rageReady: HTMLCanvasElement | null;
}
const whiteTigerFrames: WhiteTigerFrames = {
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  stand: null,
  guard: null,
  idle0: null,
  jab: null,
  hook: null,
  cross: null,
  pounce0: null,
  pounce1: null,
  pounce2: null,
  pounceHit: null,
  tigerClaw: null,
  roar0: null,
  roar1: null,
  roar2: null,
  roar3: null,
  dizzy0: null,
  dizzy1: null,
  dizzy2: null,
  dizzy3: null,
  fall0: null,
  fall1: null,
  down0: null,
  down1: null,
  getup0: null,
  getup1: null,
  kneel: null,
  ready: null,
  stanceNew: null,
  hit: null,
  rage: null,
  stagger: null,
  rageReady: null,
};
interface ChampChampPunchFrames {
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  uppercut1: HTMLCanvasElement | null;
  uppercut2: HTMLCanvasElement | null;
  freq1: HTMLCanvasElement | null;
  freq2: HTMLCanvasElement | null;
  freq3: HTMLCanvasElement | null;
  freq4: HTMLCanvasElement | null;
  ko0: HTMLCanvasElement | null;
  ko1: HTMLCanvasElement | null;
  ko2: HTMLCanvasElement | null;
  ko3: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  stagger: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  kneel: HTMLCanvasElement | null;
  victory: HTMLCanvasElement | null;
  dodge0: HTMLCanvasElement | null;
  dodge1: HTMLCanvasElement | null;
  dodge2: HTMLCanvasElement | null;
  dodge3: HTMLCanvasElement | null;
  dizzy0: HTMLCanvasElement | null;
  dizzy1: HTMLCanvasElement | null;
  dizzy2: HTMLCanvasElement | null;
  dizzy3: HTMLCanvasElement | null;
  guard0: HTMLCanvasElement | null;
  guard1: HTMLCanvasElement | null;
  guard2: HTMLCanvasElement | null;
  guard3: HTMLCanvasElement | null;
  guard4: HTMLCanvasElement | null;
  victory0: HTMLCanvasElement | null;
  victory1: HTMLCanvasElement | null;
  victory2: HTMLCanvasElement | null;
  victory3: HTMLCanvasElement | null;
}
const champChampPunchFrames: ChampChampPunchFrames = {
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  uppercut1: null,
  uppercut2: null,
  freq1: null,
  freq2: null,
  freq3: null,
  freq4: null,
  ko0: null,
  ko1: null,
  ko2: null,
  ko3: null,
  hit: null,
  stagger: null,
  down: null,
  kneel: null,
  victory: null,
  dodge0: null,
  dodge1: null,
  dodge2: null,
  dodge3: null,
  dizzy0: null,
  dizzy1: null,
  dizzy2: null,
  dizzy3: null,
  guard0: null,
  guard1: null,
  guard2: null,
  guard3: null,
  guard4: null,
  victory0: null,
  victory1: null,
  victory2: null,
  victory3: null,
};
interface GypsyKingFrames {
  slide0: HTMLCanvasElement | null;
  slide1: HTMLCanvasElement | null;
  slide2: HTMLCanvasElement | null;
  slide3: HTMLCanvasElement | null;
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  walk4: HTMLCanvasElement | null;
  overhandWindup: HTMLCanvasElement | null;
  overhandSwing: HTMLCanvasElement | null;
  explodeLunge: HTMLCanvasElement | null;
  explodeImpact: HTMLCanvasElement | null;
  neutral: HTMLCanvasElement | null;
  crouch: HTMLCanvasElement | null;
  guard: HTMLCanvasElement | null;
  jab: HTMLCanvasElement | null;
  counterCross: HTMLCanvasElement | null;
  uppercut: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  stagger: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  victory0: HTMLCanvasElement | null;
  victory1: HTMLCanvasElement | null;
  victory2: HTMLCanvasElement | null;
  victory3: HTMLCanvasElement | null;
  dizzy0: HTMLCanvasElement | null;
  dizzy1: HTMLCanvasElement | null;
  dizzy2: HTMLCanvasElement | null;
  dizzy3: HTMLCanvasElement | null;
  kneel0: HTMLCanvasElement | null;
  kneel1: HTMLCanvasElement | null;
  kneel2: HTMLCanvasElement | null;
  guardWalk0: HTMLCanvasElement | null;
  guardWalk1: HTMLCanvasElement | null;
  guardWalk2: HTMLCanvasElement | null;
  guardWalk3: HTMLCanvasElement | null;
}
const gypsyKingFrames: GypsyKingFrames = {
  slide0: null,
  slide1: null,
  slide2: null,
  slide3: null,
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  walk4: null,
  overhandWindup: null,
  overhandSwing: null,
  explodeLunge: null,
  explodeImpact: null,
  neutral: null,
  crouch: null,
  guard: null,
  jab: null,
  counterCross: null,
  uppercut: null,
  hit: null,
  stagger: null,
  down: null,
  victory0: null,
  victory1: null,
  victory2: null,
  victory3: null,
  dizzy0: null,
  dizzy1: null,
  dizzy2: null,
  dizzy3: null,
  kneel0: null,
  kneel1: null,
  kneel2: null,
  guardWalk0: null,
  guardWalk1: null,
  guardWalk2: null,
  guardWalk3: null,
};
interface MaskUpFrames {
  idle0: HTMLCanvasElement | null;
  idle1: HTMLCanvasElement | null;
  guardStatic: HTMLCanvasElement | null;
  guardWalk0: HTMLCanvasElement | null;
  guardWalk1: HTMLCanvasElement | null;
  guardWalk2: HTMLCanvasElement | null;
  guardWalk3: HTMLCanvasElement | null;
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  jab: HTMLCanvasElement | null;
  cross: HTMLCanvasElement | null;
  hook: HTMLCanvasElement | null;
  straight: HTMLCanvasElement | null;
  uppercut: HTMLCanvasElement | null;
  dodge: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  kneel: HTMLCanvasElement | null;
  victory0: HTMLCanvasElement | null;
  victory1: HTMLCanvasElement | null;
  victory2: HTMLCanvasElement | null;
  victory3: HTMLCanvasElement | null;
  dizzy0: HTMLCanvasElement | null;
  dizzy1: HTMLCanvasElement | null;
  dizzy2: HTMLCanvasElement | null;
  dizzy3: HTMLCanvasElement | null;
  slip0: HTMLCanvasElement | null;
  slip1: HTMLCanvasElement | null;
  slip2: HTMLCanvasElement | null;
  slip3: HTMLCanvasElement | null;
  power0: HTMLCanvasElement | null;
  power1: HTMLCanvasElement | null;
  power2: HTMLCanvasElement | null;
  power3: HTMLCanvasElement | null;
  hitNew: HTMLCanvasElement | null;
  stagger: HTMLCanvasElement | null;
  brace: HTMLCanvasElement | null;
  ready: HTMLCanvasElement | null;
}
const maskUpFrames: MaskUpFrames = {
  idle0: null,
  idle1: null,
  guardStatic: null,
  guardWalk0: null,
  guardWalk1: null,
  guardWalk2: null,
  guardWalk3: null,
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  jab: null,
  cross: null,
  hook: null,
  straight: null,
  uppercut: null,
  dodge: null,
  hit: null,
  down: null,
  kneel: null,
  victory0: null,
  victory1: null,
  victory2: null,
  victory3: null,
  dizzy0: null,
  dizzy1: null,
  dizzy2: null,
  dizzy3: null,
  slip0: null,
  slip1: null,
  slip2: null,
  slip3: null,
  power0: null,
  power1: null,
  power2: null,
  power3: null,
  hitNew: null,
  stagger: null,
  brace: null,
  ready: null,
};
interface StreetClownFrames {
  idle0: HTMLCanvasElement | null;
  idle1: HTMLCanvasElement | null;
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  jab: HTMLCanvasElement | null;
  hook: HTMLCanvasElement | null;
  guard: HTMLCanvasElement | null;
  dodge: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  kneel: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  victory: HTMLCanvasElement | null;
}
const streetClownFrames: StreetClownFrames = {
  idle0: null,
  idle1: null,
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  jab: null,
  hook: null,
  guard: null,
  dodge: null,
  hit: null,
  kneel: null,
  down: null,
  victory: null,
};
interface BrawlerClubFrames {
  idle: HTMLImageElement | null;
  ready: HTMLImageElement | null;
  walk0: HTMLImageElement | null;
  walk1: HTMLImageElement | null;
  walk2: HTMLImageElement | null;
  walk3: HTMLImageElement | null;
  jab: HTMLImageElement | null;
  jabFx: HTMLImageElement | null;
  cross: HTMLImageElement | null;
  hook: HTMLImageElement | null;
  bodyHook: HTMLImageElement | null;
  straight: HTMLImageElement | null;
  uppercut: HTMLImageElement | null;
  guard: HTMLImageElement | null;
  hit: HTMLImageElement | null;
  down: HTMLImageElement | null;
  getup0: HTMLImageElement | null;
  kneel: HTMLImageElement | null;
}
const brawlerClubFrames: BrawlerClubFrames = {
  idle: null,
  ready: null,
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  jab: null,
  jabFx: null,
  cross: null,
  hook: null,
  bodyHook: null,
  straight: null,
  uppercut: null,
  guard: null,
  hit: null,
  down: null,
  getup0: null,
  kneel: null,
};
let lastBrawlerClubWarmupAt = 0;
interface BrawlerAlleyFrames {
  idle: HTMLImageElement | null;
  ready: HTMLImageElement | null;
  step: HTMLImageElement | null;
  run0: HTMLImageElement | null;
  run1: HTMLImageElement | null;
  run2: HTMLImageElement | null;
  run3: HTMLImageElement | null;
  jab: HTMLImageElement | null;
  punchLeft: HTMLImageElement | null;
  punchRight: HTMLImageElement | null;
  uppercut: HTMLImageElement | null;
  standBite0: HTMLImageElement | null;
  standBite1: HTMLImageElement | null;
  lungeStep: HTMLImageElement | null;
  lungeBite0: HTMLImageElement | null;
  lungeBite1: HTMLImageElement | null;
  guard: HTMLImageElement | null;
  hit: HTMLImageElement | null;
  dizzy: HTMLImageElement | null;
  fall: HTMLImageElement | null;
  down: HTMLImageElement | null;
  getup0: HTMLImageElement | null;
  kneel: HTMLImageElement | null;
}
const brawlerAlleyFrames: BrawlerAlleyFrames = {
  idle: null,
  ready: null,
  step: null,
  run0: null,
  run1: null,
  run2: null,
  run3: null,
  jab: null,
  punchLeft: null,
  punchRight: null,
  uppercut: null,
  standBite0: null,
  standBite1: null,
  lungeStep: null,
  lungeBite0: null,
  lungeBite1: null,
  guard: null,
  hit: null,
  dizzy: null,
  fall: null,
  down: null,
  getup0: null,
  kneel: null,
};
let lastBrawlerAlleyWarmupAt = 0;
interface StreetBlackFrames {
  idle0: HTMLCanvasElement | null;
  cocked: HTMLCanvasElement | null;
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  jab: HTMLCanvasElement | null;
  cross: HTMLCanvasElement | null;
  hook: HTMLCanvasElement | null;
  straight: HTMLCanvasElement | null;
  heavyStraight: HTMLCanvasElement | null;
  uppercut: HTMLCanvasElement | null;
  guard: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  stagger: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  kneel: HTMLCanvasElement | null;
  victory: HTMLCanvasElement | null;
}
const streetBlackFrames: StreetBlackFrames = {
  idle0: null,
  cocked: null,
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  jab: null,
  cross: null,
  hook: null,
  straight: null,
  heavyStraight: null,
  uppercut: null,
  guard: null,
  hit: null,
  stagger: null,
  down: null,
  kneel: null,
  victory: null,
};
interface EliteBrawlerFrames {
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  guard: HTMLCanvasElement | null;
  jab: HTMLCanvasElement | null;
  cross: HTMLCanvasElement | null;
  uppercut: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  stagger: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  kneel: HTMLCanvasElement | null;
}
const createEmptyEliteBrawlerFrames = (): EliteBrawlerFrames => ({
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  guard: null,
  jab: null,
  cross: null,
  uppercut: null,
  hit: null,
  stagger: null,
  down: null,
  kneel: null,
});
const streetYellowFrames: EliteBrawlerFrames = createEmptyEliteBrawlerFrames();
const streetPurpleFrames: EliteBrawlerFrames = createEmptyEliteBrawlerFrames();
type SuburbanBrawlerKey = 'suburban_polo' | 'suburban_plaid' | 'suburban_grill';
interface SuburbanBrawlerFrames {
  punch: HTMLCanvasElement | null;
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
}
const suburbanBrawlerFrames: Record<SuburbanBrawlerKey, SuburbanBrawlerFrames> = {
  suburban_polo: { punch: null, walk0: null, walk1: null, walk2: null, hit: null, down: null },
  suburban_plaid: { punch: null, walk0: null, walk1: null, walk2: null, hit: null, down: null },
  suburban_grill: { punch: null, walk0: null, walk1: null, walk2: null, hit: null, down: null },
};
interface HitmanFrames {
  idle0: HTMLCanvasElement | null;
  idle1: HTMLCanvasElement | null;
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  readyWalk0: HTMLCanvasElement | null;
  readyWalk1: HTMLCanvasElement | null;
  readyWalk2: HTMLCanvasElement | null;
  readyWalk3: HTMLCanvasElement | null;
  guard: HTMLCanvasElement | null;
  guardWalk0: HTMLCanvasElement | null;
  guardWalk1: HTMLCanvasElement | null;
  guardWalk2: HTMLCanvasElement | null;
  guardWalk3: HTMLCanvasElement | null;
  dodge: HTMLCanvasElement | null;
  jab: HTMLCanvasElement | null;
  cross: HTMLCanvasElement | null;
  bodyShot: HTMLCanvasElement | null;
  straight: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  stagger: HTMLCanvasElement | null;
  kneel: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  victory: HTMLCanvasElement | null;
  dizzy0: HTMLCanvasElement | null;
  dizzy1: HTMLCanvasElement | null;
  dizzy2: HTMLCanvasElement | null;
  dizzy3: HTMLCanvasElement | null;
  victory0: HTMLCanvasElement | null;
  victory1: HTMLCanvasElement | null;
  victory2: HTMLCanvasElement | null;
  victory3: HTMLCanvasElement | null;
  slipNew0: HTMLCanvasElement | null;
  slipNew1: HTMLCanvasElement | null;
  slipNew2: HTMLCanvasElement | null;
  slipNew3: HTMLCanvasElement | null;
}
const hitmanFrames: HitmanFrames = {
  idle0: null,
  idle1: null,
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  readyWalk0: null,
  readyWalk1: null,
  readyWalk2: null,
  readyWalk3: null,
  guard: null,
  guardWalk0: null,
  guardWalk1: null,
  guardWalk2: null,
  guardWalk3: null,
  dodge: null,
  jab: null,
  cross: null,
  bodyShot: null,
  straight: null,
  hit: null,
  stagger: null,
  kneel: null,
  down: null,
  victory: null,
  dizzy0: null,
  dizzy1: null,
  dizzy2: null,
  dizzy3: null,
  victory0: null,
  victory1: null,
  victory2: null,
  victory3: null,
  slipNew0: null,
  slipNew1: null,
  slipNew2: null,
  slipNew3: null,
};
interface UnderDogFrames {
  idle0: HTMLCanvasElement | null;
  idle1: HTMLCanvasElement | null;
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  readyWalk0: HTMLCanvasElement | null;
  readyWalk1: HTMLCanvasElement | null;
  readyWalk2: HTMLCanvasElement | null;
  readyWalk3: HTMLCanvasElement | null;
  guardWalk0: HTMLCanvasElement | null;
  guardWalk1: HTMLCanvasElement | null;
  guardWalk2: HTMLCanvasElement | null;
  guardWalk3: HTMLCanvasElement | null;
  jab: HTMLCanvasElement | null;
  cross: HTMLCanvasElement | null;
  rightCross: HTMLCanvasElement | null;
  straightRight: HTMLCanvasElement | null;
  hookJab: HTMLCanvasElement | null;
  hookWindup: HTMLCanvasElement | null;
  hookUppercut: HTMLCanvasElement | null;
  bodyBlastLaunch: HTMLCanvasElement | null;
  bodyBlastJab: HTMLCanvasElement | null;
  bodyBlastLoad: HTMLCanvasElement | null;
  bodyBlastCross: HTMLCanvasElement | null;
  guard: HTMLCanvasElement | null;
  dodge: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  stagger: HTMLCanvasElement | null;
  kneel: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  koGround: HTMLCanvasElement | null;
  dizzy0: HTMLCanvasElement | null;
  dizzy1: HTMLCanvasElement | null;
  dizzy2: HTMLCanvasElement | null;
  dizzy3: HTMLCanvasElement | null;
  victory: HTMLCanvasElement | null;
  victory0: HTMLCanvasElement | null;
  victory1: HTMLCanvasElement | null;
  victory2: HTMLCanvasElement | null;
  victory3: HTMLCanvasElement | null;
  stoneSlide0: HTMLCanvasElement | null;
  stoneSlide1: HTMLCanvasElement | null;
  stoneSlide2: HTMLCanvasElement | null;
  stoneSlide3: HTMLCanvasElement | null;
  gypsyCombo0: HTMLCanvasElement | null;
  gypsyCombo1: HTMLCanvasElement | null;
  gypsyCombo2: HTMLCanvasElement | null;
  gypsyCombo3: HTMLCanvasElement | null;
  greatestSting: HTMLCanvasElement | null;
  smokeDuck0: HTMLCanvasElement | null;
  smokeDuck1: HTMLCanvasElement | null;
  smokeDuck2: HTMLCanvasElement | null;
  champGold0: HTMLCanvasElement | null;
  champGold1: HTMLCanvasElement | null;
  biggSlam0: HTMLCanvasElement | null;
  biggSlam1: HTMLCanvasElement | null;
  biggSlam2: HTMLCanvasElement | null;
  hitmanCombo0: HTMLCanvasElement | null;
  hitmanCombo1: HTMLCanvasElement | null;
  popmanFlurry0: HTMLCanvasElement | null;
  popmanFlurry1: HTMLCanvasElement | null;
  popmanFlurry2: HTMLCanvasElement | null;
  popmanFlurry3: HTMLCanvasElement | null;
  popmanFlurry4: HTMLCanvasElement | null;
  popmanFlurry5: HTMLCanvasElement | null;
  sweetCross: HTMLCanvasElement | null;
}
const underDogFrames: UnderDogFrames = {
  idle0: null,
  idle1: null,
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  readyWalk0: null,
  readyWalk1: null,
  readyWalk2: null,
  readyWalk3: null,
  guardWalk0: null,
  guardWalk1: null,
  guardWalk2: null,
  guardWalk3: null,
  jab: null,
  cross: null,
  rightCross: null,
  straightRight: null,
  hookJab: null,
  hookWindup: null,
  hookUppercut: null,
  bodyBlastLaunch: null,
  bodyBlastJab: null,
  bodyBlastLoad: null,
  bodyBlastCross: null,
  guard: null,
  dodge: null,
  hit: null,
  stagger: null,
  kneel: null,
  down: null,
  koGround: null,
  dizzy0: null,
  dizzy1: null,
  dizzy2: null,
  dizzy3: null,
  victory: null,
  victory0: null,
  victory1: null,
  victory2: null,
  victory3: null,
  stoneSlide0: null,
  stoneSlide1: null,
  stoneSlide2: null,
  stoneSlide3: null,
  gypsyCombo0: null,
  gypsyCombo1: null,
  gypsyCombo2: null,
  gypsyCombo3: null,
  greatestSting: null,
  smokeDuck0: null,
  smokeDuck1: null,
  smokeDuck2: null,
  champGold0: null,
  champGold1: null,
  biggSlam0: null,
  biggSlam1: null,
  biggSlam2: null,
  hitmanCombo0: null,
  hitmanCombo1: null,
  popmanFlurry0: null,
  popmanFlurry1: null,
  popmanFlurry2: null,
  popmanFlurry3: null,
  popmanFlurry4: null,
  popmanFlurry5: null,
  sweetCross: null,
};
interface GreatestFrames {
  shuf0: HTMLCanvasElement | null;
  shuf1: HTMLCanvasElement | null;
  shuf2: HTMLCanvasElement | null;
  shuf3: HTMLCanvasElement | null;
  shuf4: HTMLCanvasElement | null;
  flurry5: HTMLCanvasElement | null;
  cross: HTMLCanvasElement | null;
  slide0: HTMLCanvasElement | null;
  slide1: HTMLCanvasElement | null;
  slide2: HTMLCanvasElement | null;
  slide3: HTMLCanvasElement | null;
  block: HTMLCanvasElement | null;
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  kneel: HTMLCanvasElement | null;
  standUp: HTMLCanvasElement | null;
  victory0: HTMLCanvasElement | null;
  victory1: HTMLCanvasElement | null;
  victory2: HTMLCanvasElement | null;
  victory3: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  stagger: HTMLCanvasElement | null;
  downNew: HTMLCanvasElement | null;
  dizzy0: HTMLCanvasElement | null;
  dizzy1: HTMLCanvasElement | null;
  dizzy2: HTMLCanvasElement | null;
  dizzy3: HTMLCanvasElement | null;
  guardWalk0: HTMLCanvasElement | null;
  guardWalk1: HTMLCanvasElement | null;
  guardWalk2: HTMLCanvasElement | null;
  guardWalk3: HTMLCanvasElement | null;
}
const greatestFrames: GreatestFrames = {
  shuf0: null,
  shuf1: null,
  shuf2: null,
  shuf3: null,
  shuf4: null,
  flurry5: null,
  cross: null,
  slide0: null,
  slide1: null,
  slide2: null,
  slide3: null,
  block: null,
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  down: null,
  kneel: null,
  standUp: null,
  victory0: null,
  victory1: null,
  victory2: null,
  victory3: null,
  hit: null,
  stagger: null,
  downNew: null,
  dizzy0: null,
  dizzy1: null,
  dizzy2: null,
  dizzy3: null,
  guardWalk0: null,
  guardWalk1: null,
  guardWalk2: null,
  guardWalk3: null,
};
interface SmokinJoeFrames {
  victory: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  getupDazed: HTMLCanvasElement | null;
  dodge0: HTMLCanvasElement | null;
  dodge1: HTMLCanvasElement | null;
  dodge2: HTMLCanvasElement | null;
  dodge3: HTMLCanvasElement | null;
  combo1: HTMLCanvasElement | null;
  combo2: HTMLCanvasElement | null;
  combo3: HTMLCanvasElement | null;
  block: HTMLCanvasElement | null;
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  guardWalk0: HTMLCanvasElement | null;
  guardWalk1: HTMLCanvasElement | null;
  guardWalk2: HTMLCanvasElement | null;
  guardWalk3: HTMLCanvasElement | null;
  dizzy0: HTMLCanvasElement | null;
  dizzy1: HTMLCanvasElement | null;
  dizzy2: HTMLCanvasElement | null;
  dizzy3: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  hitNew: HTMLCanvasElement | null;
  staggerNew: HTMLCanvasElement | null;
  dizzyNewA: HTMLCanvasElement | null;
  dizzyNewB: HTMLCanvasElement | null;
  victory0: HTMLCanvasElement | null;
  victory1: HTMLCanvasElement | null;
  victory2: HTMLCanvasElement | null;
  victory3: HTMLCanvasElement | null;
}
const smokinJoeFrames: SmokinJoeFrames = {
  victory: null,
  down: null,
  getupDazed: null,
  dodge0: null,
  dodge1: null,
  dodge2: null,
  dodge3: null,
  combo1: null,
  combo2: null,
  combo3: null,
  block: null,
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  guardWalk0: null,
  guardWalk1: null,
  guardWalk2: null,
  guardWalk3: null,
  dizzy0: null,
  dizzy1: null,
  dizzy2: null,
  dizzy3: null,
  hit: null,
  hitNew: null,
  staggerNew: null,
  dizzyNewA: null,
  dizzyNewB: null,
  victory0: null,
  victory1: null,
  victory2: null,
  victory3: null,
};
interface HandsOfStoneFrames {
  guardWalk0: HTMLCanvasElement | null;
  guardWalk1: HTMLCanvasElement | null;
  guardWalk2: HTMLCanvasElement | null;
  guardWalk3: HTMLCanvasElement | null;
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  slip0: HTMLCanvasElement | null;
  slip1: HTMLCanvasElement | null;
  bodyPunch: HTMLCanvasElement | null;
  headPunch: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  kneel: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  victory: HTMLCanvasElement | null;
  jab0: HTMLCanvasElement | null;
  jab1: HTMLCanvasElement | null;
  dizzy0: HTMLCanvasElement | null;
  dizzy1: HTMLCanvasElement | null;
  dizzy2: HTMLCanvasElement | null;
  dizzy3: HTMLCanvasElement | null;
  slideCombo0: HTMLCanvasElement | null;
  slideCombo1: HTMLCanvasElement | null;
  slideCombo2: HTMLCanvasElement | null;
  slideCombo3: HTMLCanvasElement | null;
  hitNew: HTMLCanvasElement | null;
  staggerNew: HTMLCanvasElement | null;
  dizzyNewA: HTMLCanvasElement | null;
  dizzyNewB: HTMLCanvasElement | null;
  victory0: HTMLCanvasElement | null;
  victory1: HTMLCanvasElement | null;
  victory2: HTMLCanvasElement | null;
  victory3: HTMLCanvasElement | null;
}
const handsOfStoneFrames: HandsOfStoneFrames = {
  guardWalk0: null,
  guardWalk1: null,
  guardWalk2: null,
  guardWalk3: null,
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  slip0: null,
  slip1: null,
  bodyPunch: null,
  headPunch: null,
  down: null,
  kneel: null,
  hit: null,
  victory: null,
  jab0: null,
  jab1: null,
  dizzy0: null,
  dizzy1: null,
  dizzy2: null,
  dizzy3: null,
  slideCombo0: null,
  slideCombo1: null,
  slideCombo2: null,
  slideCombo3: null,
  hitNew: null,
  staggerNew: null,
  dizzyNewA: null,
  dizzyNewB: null,
  victory0: null,
  victory1: null,
  victory2: null,
  victory3: null,
};
interface SweetScienceFrames {
  idle: HTMLCanvasElement | null;
  guardWalk0: HTMLCanvasElement | null;
  guardWalk1: HTMLCanvasElement | null;
  guardWalk2: HTMLCanvasElement | null;
  guardWalk3: HTMLCanvasElement | null;
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  fastJab: HTMLCanvasElement | null;
  fastCross: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  fall: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  kneel: HTMLCanvasElement | null;
  finisherJab: HTMLCanvasElement | null;
  finisherCross: HTMLCanvasElement | null;
  victory: HTMLCanvasElement | null;
  solidJab: HTMLCanvasElement | null;
  solidCross: HTMLCanvasElement | null;
  guardIdle: HTMLCanvasElement | null;
  solidHook: HTMLCanvasElement | null;
  dizzy0: HTMLCanvasElement | null;
  dizzy1: HTMLCanvasElement | null;
  dizzy2: HTMLCanvasElement | null;
  dizzy3: HTMLCanvasElement | null;
  slip0: HTMLCanvasElement | null;
  slip1: HTMLCanvasElement | null;
  slip2: HTMLCanvasElement | null;
  slip3: HTMLCanvasElement | null;
  hitNew: HTMLCanvasElement | null;
  staggerNew: HTMLCanvasElement | null;
  dizzyNewA: HTMLCanvasElement | null;
  dizzyNewB: HTMLCanvasElement | null;
  victory0: HTMLCanvasElement | null;
  victory1: HTMLCanvasElement | null;
  victory2: HTMLCanvasElement | null;
  victory3: HTMLCanvasElement | null;
}
const sweetScienceFrames: SweetScienceFrames = {
  idle: null,
  guardWalk0: null,
  guardWalk1: null,
  guardWalk2: null,
  guardWalk3: null,
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  fastJab: null,
  fastCross: null,
  hit: null,
  fall: null,
  down: null,
  kneel: null,
  finisherJab: null,
  finisherCross: null,
  victory: null,
  solidJab: null,
  solidCross: null,
  guardIdle: null,
  solidHook: null,
  dizzy0: null,
  dizzy1: null,
  dizzy2: null,
  dizzy3: null,
  slip0: null,
  slip1: null,
  slip2: null,
  slip3: null,
  hitNew: null,
  staggerNew: null,
  dizzyNewA: null,
  dizzyNewB: null,
  victory0: null,
  victory1: null,
  victory2: null,
  victory3: null,
};
interface BigGFrames {
  victory0: HTMLCanvasElement | null;
  victory1: HTMLCanvasElement | null;
  victory2: HTMLCanvasElement | null;
  victory3: HTMLCanvasElement | null;
  walk0: HTMLCanvasElement | null;
  walk1: HTMLCanvasElement | null;
  walk2: HTMLCanvasElement | null;
  walk3: HTMLCanvasElement | null;
  guardWalk0: HTMLCanvasElement | null;
  guardWalk1: HTMLCanvasElement | null;
  guardWalk2: HTMLCanvasElement | null;
  guardWalk3: HTMLCanvasElement | null;
  powerRight0: HTMLCanvasElement | null;
  powerRight1: HTMLCanvasElement | null;
  powerRight2: HTMLCanvasElement | null;
  dizzy0: HTMLCanvasElement | null;
  dizzy1: HTMLCanvasElement | null;
  dizzy2: HTMLCanvasElement | null;
  dizzy3: HTMLCanvasElement | null;
  jab: HTMLCanvasElement | null;
  cross: HTMLCanvasElement | null;
  hook: HTMLCanvasElement | null;
  block: HTMLCanvasElement | null;
  hit: HTMLCanvasElement | null;
  down: HTMLCanvasElement | null;
  kneel: HTMLCanvasElement | null;
  hitNew: HTMLCanvasElement | null;
  staggerNew: HTMLCanvasElement | null;
  dizzyNewA: HTMLCanvasElement | null;
  dizzyNewB: HTMLCanvasElement | null;
}
const bigGFrames: BigGFrames = {
  victory0: null,
  victory1: null,
  victory2: null,
  victory3: null,
  walk0: null,
  walk1: null,
  walk2: null,
  walk3: null,
  guardWalk0: null,
  guardWalk1: null,
  guardWalk2: null,
  guardWalk3: null,
  powerRight0: null,
  powerRight1: null,
  powerRight2: null,
  dizzy0: null,
  dizzy1: null,
  dizzy2: null,
  dizzy3: null,
  jab: null,
  cross: null,
  hook: null,
  block: null,
  hit: null,
  down: null,
  kneel: null,
  hitNew: null,
  staggerNew: null,
  dizzyNewA: null,
  dizzyNewB: null,
};
let imagesPreloaded = false;

type ActionSheetKey =
  | 'idle'
  | 'jab'
  | 'cross'
  | 'hook'
  | 'straight'
  | 'guard'
  | 'dodge'
  | 'hit'
  | 'stagger'
  | 'down';

const ACTION_SPRITE_MANIFEST: Partial<Record<FighterPaletteId, ActionSheetKey[]>> = {
  hero: ['hook', 'straight', 'down'],
  street_black: ['jab', 'down'],
  street_red: ['idle', 'jab', 'hook', 'straight', 'guard', 'dodge', 'hit', 'stagger', 'down'],
  street_purple: ['jab', 'hook', 'straight', 'down'],
  street_yellow: ['jab', 'hook', 'straight', 'down'],
  champ_champ: ['idle', 'jab', 'cross', 'hook', 'straight', 'guard'],
  champ_hitman: ['straight', 'down'],
};

const ALL_PALETTE_IDS: FighterPaletteId[] = [
  'hero',
  'street_black',
  'street_red',
  'street_purple',
  'street_yellow',
  'monkey_red',
  'monkey_blue',
  'monkey_gold',
  'brawler_alley',
  'brawler_dock',
  'brawler_carnie',
  'clown_trike',
  'clown_boxer',
  'dragon',
  'ghost',
  'mask_up',
  'coach',
  'white_tiger',
  'twin_guard',
  'alley_dog',
  'rottweiler',
  'brawler_club',
  'suburban_polo',
  'suburban_plaid',
  'suburban_grill',
  'champ_joe',
  'champ_stone',
  'champ_hitman',
  'champ_pacman',
  'champ_sugar',
  'champ_gypsy',
  'champ_greatest',
  'champ_champ',
];

function isMonkeyPalette(id: FighterPaletteId): boolean {
  return id === 'monkey_red' || id === 'monkey_blue' || id === 'monkey_gold';
}

function isProceduralBrawlerPalette(id: FighterPaletteId): boolean {
  return (
    id === 'brawler_dock' ||
    id === 'brawler_carnie'
  );
}

function isDrawableImage(
  img: HTMLImageElement | null | undefined
): img is HTMLImageElement {
  return Boolean(
    img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0
  );
}

/**
 * Extracts a clean transparent sprite from the user-provided Tricycle Fire-Juggling
 * Clown pixel-art image by removing its flat dark-navy (#0F2F58) backdrop via border
 * flood-fill plus interior wheel/frame pocket cleanup, then trimming tight to the art.
 */
function extractClownTrikeCutout(
  img: HTMLImageElement
): HTMLCanvasElement | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const workW = 256;
  const workH = Math.max(
    1,
    Math.round((img.naturalHeight / img.naturalWidth) * workW)
  );
  const work = document.createElement('canvas');
  work.width = workW;
  work.height = workH;
  const wctx = work.getContext('2d');
  if (!wctx) return null;
  wctx.imageSmoothingEnabled = false;
  wctx.drawImage(img, 0, 0, workW, workH);

  let imageData: ImageData;
  try {
    imageData = wctx.getImageData(0, 0, workW, workH);
  } catch {
    return work;
  }

  const data = imageData.data;
  const bgR = data[0];
  const bgG = data[1];
  const bgB = data[2];
  const total = workW * workH;
  const visited = new Uint8Array(total);
  const removed = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isBgColor = (idx: number, tolSq: number) => {
    const p = idx * 4;
    const dr = data[p] - bgR;
    const dg = data[p + 1] - bgG;
    const db = data[p + 2] - bgB;
    return dr * dr + dg * dg + db * db <= tolSq;
  };

  const enqueueIfBg = (x: number, y: number) => {
    const idx = y * workW + x;
    if (visited[idx]) return;
    if (isBgColor(idx, 52 * 52)) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < workW; x++) {
    enqueueIfBg(x, 0);
    enqueueIfBg(x, workH - 1);
  }
  for (let y = 0; y < workH; y++) {
    enqueueIfBg(0, y);
    enqueueIfBg(workW - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    removed[idx] = 1;
    data[idx * 4 + 3] = 0;
    const x = idx % workW;
    const y = (idx - x) / workW;
    if (x > 0) enqueueIfBg(x - 1, y);
    if (x < workW - 1) enqueueIfBg(x + 1, y);
    if (y > 0) enqueueIfBg(x, y - 1);
    if (y < workH - 1) enqueueIfBg(x, y + 1);
  }

  // Also clear enclosed #0F2F58 navy pockets inside the tricycle handlebars/frame/wheels
  for (let idx = 0; idx < total; idx++) {
    if (removed[idx]) continue;
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    if (r < 28 && g >= 32 && g <= 64 && b >= 70 && b <= 108 && b - r > 52) {
      removed[idx] = 1;
      data[p + 3] = 0;
    }
  }

  // Clean 1px navy JPEG anti-alias fringe touching transparent pixels
  for (let y = 1; y < workH - 1; y++) {
    for (let x = 1; x < workW - 1; x++) {
      const idx = y * workW + x;
      if (removed[idx]) continue;
      if (
        removed[idx - 1] ||
        removed[idx + 1] ||
        removed[idx - workW] ||
        removed[idx + workW]
      ) {
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        if (b > r + 24 && r < 46 && g < 78 && b < 130) {
          data[p + 3] = 0;
        }
      }
    }
  }

  wctx.putImageData(imageData, 0, 0);

  // Trim tightly around the visible clown & fireballs
  let minX = workW;
  let minY = workH;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < workH; y++) {
    for (let x = 0; x < workW; x++) {
      if (data[(y * workW + x) * 4 + 3] > 20) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX <= minX || maxY <= minY) return work;

  const trimW = maxX - minX + 1;
  const trimH = maxY - minY + 1;
  const out = document.createElement('canvas');
  out.width = trimW;
  out.height = trimH;
  const octx = out.getContext('2d');
  if (!octx) return work;
  octx.imageSmoothingEnabled = false;
  octx.drawImage(work, minX, minY, trimW, trimH, 0, 0, trimW, trimH);
  return out;
}

/**
 * Extracts transparent cutouts from the user-provided Tricycle Clown Fireball Throw
 * sprite (flat #0D0D0D background vs pure-black outlines):
 *  - throwCanvas: full throwing-fireball pose trimmed cleanly to wheels & flame
 *  - fireballCanvas: isolated swirling fireball from the right side for projectiles
 */
function extractClownTrikeThrowCutouts(img: HTMLImageElement): {
  throwCanvas: HTMLCanvasElement;
  fireballCanvas: HTMLCanvasElement | null;
} | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const workW = 256;
  const workH = Math.max(
    1,
    Math.round((img.naturalHeight / img.naturalWidth) * workW)
  );
  const work = document.createElement('canvas');
  work.width = workW;
  work.height = workH;
  const wctx = work.getContext('2d');
  if (!wctx) return null;
  wctx.imageSmoothingEnabled = false;
  wctx.drawImage(img, 0, 0, workW, workH);

  let imageData: ImageData;
  try {
    imageData = wctx.getImageData(0, 0, workW, workH);
  } catch {
    return { throwCanvas: work, fireballCanvas: null };
  }

  const data = imageData.data;
  const bgR = data[0];
  const bgG = data[1];
  const bgB = data[2];
  const total = workW * workH;
  const visited = new Uint8Array(total);
  const removed = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  // Match flat #0D0D0D background without eating pure-black (0..7) pixel outlines
  const isBgPixel = (idx: number) => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const dr = r - bgR;
    const dg = g - bgG;
    const db = b - bgB;
    const maxCh = Math.max(r, g, b);
    const minCh = Math.min(r, g, b);
    return (
      maxCh >= 9 &&
      maxCh <= 24 &&
      maxCh - minCh <= 12 &&
      dr * dr + dg * dg + db * db <= 16 * 16
    );
  };

  const enqueueIfBg = (x: number, y: number) => {
    const idx = y * workW + x;
    if (visited[idx]) return;
    if (isBgPixel(idx)) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < workW; x++) {
    enqueueIfBg(x, 0);
    enqueueIfBg(x, workH - 1);
  }
  for (let y = 0; y < workH; y++) {
    enqueueIfBg(0, y);
    enqueueIfBg(workW - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    removed[idx] = 1;
    data[idx * 4 + 3] = 0;
    const x = idx % workW;
    const y = (idx - x) / workW;
    if (x > 0) enqueueIfBg(x - 1, y);
    if (x < workW - 1) enqueueIfBg(x + 1, y);
    if (y > 0) enqueueIfBg(x, y - 1);
    if (y < workH - 1) enqueueIfBg(x, y + 1);
  }

  // Clear interior #0D0D0D pockets between the tricycle handlebars/frame/wheels
  for (let y = Math.round(workH * 0.52); y < Math.round(workH * 0.92); y++) {
    for (let x = Math.round(workW * 0.14); x < Math.round(workW * 0.62); x++) {
      const idx = y * workW + x;
      if (removed[idx]) continue;
      const p = idx * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      if (
        r >= 10 &&
        r <= 17 &&
        g >= 10 &&
        g <= 17 &&
        b >= 10 &&
        b <= 18 &&
        Math.abs(r - g) <= 4 &&
        Math.abs(r - b) <= 5
      ) {
        removed[idx] = 1;
        data[p + 3] = 0;
      }
    }
  }

  // Softly strip 1px dark-charcoal anti-alias fringe bordering transparent pixels
  for (let y = 1; y < workH - 1; y++) {
    for (let x = 1; x < workW - 1; x++) {
      const idx = y * workW + x;
      if (removed[idx]) continue;
      if (
        removed[idx - 1] ||
        removed[idx + 1] ||
        removed[idx - workW] ||
        removed[idx + workW]
      ) {
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const maxCh = Math.max(r, g, b);
        const minCh = Math.min(r, g, b);
        if (maxCh >= 10 && maxCh <= 26 && maxCh - minCh <= 10) {
          data[p + 3] = 0;
        }
      }
    }
  }

  wctx.putImageData(imageData, 0, 0);

  const trimRegion = (rx0: number, ry0: number, rx1: number, ry1: number) => {
    let minX = rx1;
    let minY = ry1;
    let maxX = rx0;
    let maxY = ry0;
    for (let y = ry0; y < ry1; y++) {
      for (let x = rx0; x < rx1; x++) {
        if (data[(y * workW + x) * 4 + 3] > 20) {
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
    octx.drawImage(work, minX, minY, tw, th, 0, 0, tw, th);
    return out;
  };

  const throwCanvas = trimRegion(0, 0, workW, workH) ?? work;
  const fireballCanvas = trimRegion(
    Math.round(workW * 0.66),
    Math.round(workH * 0.22),
    workW,
    Math.round(workH * 0.64)
  );
  return { throwCanvas, fireballCanvas };
}

/**
 * Removes the dark teal/charcoal checkerboard backdrop from the Round 6 Clown Boxer
 * sprites via border + interior-pocket flood fill, preserving crisp pure-black outlines.
 */
function stripDarkTealCheckerboard(
  img: HTMLImageElement,
  targetW: number,
  cropLeftFrac = 0,
  cropRightFrac = 0
): {
  canvas: HTMLCanvasElement;
  data: Uint8ClampedArray;
  w: number;
  h: number;
  removed: Uint8Array;
} | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const srcX = Math.round(img.naturalWidth * cropLeftFrac);
  const srcRight = Math.round(img.naturalWidth * (1 - cropRightFrac));
  const srcW = Math.max(1, srcRight - srcX);
  const srcH = img.naturalHeight;

  const w = targetW;
  const h = Math.max(1, Math.round((srcH / srcW) * w));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, srcX, 0, srcW, srcH, 0, 0, w, h);

  let imageData: ImageData;
  try {
    imageData = ctx.getImageData(0, 0, w, h);
  } catch {
    return null;
  }

  const data = imageData.data;
  const total = w * h;
  const visited = new Uint8Array(total);
  const removed = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isBgColor = (idx: number) => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const maxCh = Math.max(r, g, b);
    const minCh = Math.min(r, g, b);
    return (
      r >= 14 &&
      r <= 50 &&
      g >= 22 &&
      g <= 62 &&
      b >= 26 &&
      b <= 70 &&
      b >= r + 3 &&
      g >= r + 2 &&
      maxCh - minCh <= 28
    );
  };

  const enqueueIfBg = (x: number, y: number) => {
    const idx = y * w + x;
    if (visited[idx]) return;
    if (isBgColor(idx)) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    enqueueIfBg(x, 0);
    enqueueIfBg(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    enqueueIfBg(0, y);
    enqueueIfBg(w - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    removed[idx] = 1;
    data[idx * 4 + 3] = 0;
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) enqueueIfBg(x - 1, y);
    if (x < w - 1) enqueueIfBg(x + 1, y);
    if (y > 0) enqueueIfBg(x, y - 1);
    if (y < h - 1) enqueueIfBg(x, y + 1);
  }

  // Also clear enclosed checkerboard pockets (inside tricycle frame, spokes, between arms)
  // Require a solid 3x3 teal-checkerboard seed so narrow dark facial shading never gets pinholed.
  for (let y = 2; y < h - 2; y++) {
    for (let x = 2; x < w - 2; x++) {
      const idx = y * w + x;
      if (visited[idx]) continue;
      if (
        isBgColor(idx) &&
        isBgColor(idx - 1) &&
        isBgColor(idx + 1) &&
        isBgColor(idx - w) &&
        isBgColor(idx + w) &&
        isBgColor(idx - w - 1) &&
        isBgColor(idx - w + 1) &&
        isBgColor(idx + w - 1) &&
        isBgColor(idx + w + 1)
      ) {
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
    if (x > 0) enqueueIfBg(x - 1, y);
    if (x < w - 1) enqueueIfBg(x + 1, y);
    if (y > 0) enqueueIfBg(x, y - 1);
    if (y < h - 1) enqueueIfBg(x, y + 1);
  }

  // Strip 1px dark-teal JPEG anti-alias fringe bordering transparent pixels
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
        if (r >= 14 && r <= 56 && g >= 22 && g <= 68 && b >= 26 && b <= 78 && b >= r + 3) {
          removed[idx] = 1;
          data[p + 3] = 0;
        }
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return { canvas, data, w, h, removed };
}

/**
 * Extracts the 4 tricycle boxing clown poses (roar, stance, punch, guard) from
 * the user-provided horizontal sprite sheet without clipping extended gloves.
 */
function extractClownBoxerSheet(img: HTMLImageElement): {
  roar: HTMLCanvasElement | null;
  stance: HTMLCanvasElement | null;
  punch: HTMLCanvasElement | null;
  guard: HTMLCanvasElement | null;
} | null {
  // Crop thin outer black screenshot borders (3.4% left, 2.5% right)
  const stripped = stripDarkTealCheckerboard(img, 504, 0.034, 0.025);
  if (!stripped) return null;
  const { data, w, h, removed } = stripped;
  const total = w * h;

  // Apply 2px slits ONLY at the exact 2 tiny contact points between poses 0|1 (wheel) & 2|3 (glove/wig)
  const slitPoints: Array<{ u: number; v0: number; v1: number }> = [
    { u: 0.220, v0: 0.81, v1: 0.96 },
    { u: 0.781, v0: 0.35, v1: 0.58 },
  ];
  for (const slit of slitPoints) {
    const sx = Math.round(slit.u * w);
    const y0 = Math.max(0, Math.round(slit.v0 * h));
    const y1 = Math.min(h - 1, Math.round(slit.v1 * h));
    for (let y = y0; y <= y1; y++) {
      for (let dx = 0; dx <= 1; dx++) {
        const x = sx + dx;
        if (x >= 0 && x < w) {
          const idx = y * w + x;
          removed[idx] = 1;
          data[idx * 4 + 3] = 0;
        }
      }
    }
  }

  // Connected-component extraction yields all 4 full poses cleanly with zero glove clipping
  const compIds = new Int32Array(total);
  const compQueue = new Int32Array(total);
  let nextCid = 1;
  const comps: Array<{
    canvas: HTMLCanvasElement;
    pixelCount: number;
    minX: number;
  }> = [];

  for (let start = 0; start < total; start++) {
    if (compIds[start] !== 0 || removed[start] || data[start * 4 + 3] <= 24) {
      continue;
    }
    const cid = nextCid++;
    let qh = 0;
    let qt = 0;
    compIds[start] = cid;
    compQueue[qt++] = start;

    let minX = w;
    let minY = h;
    let maxX = 0;
    let maxY = 0;

    while (qh < qt) {
      const idx = compQueue[qh++];
      const x = idx % w;
      const y = (idx - x) / w;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;

      if (x > 0) {
        const n = idx - 1;
        if (compIds[n] === 0 && !removed[n] && data[n * 4 + 3] > 24) {
          compIds[n] = cid;
          compQueue[qt++] = n;
        }
      }
      if (x < w - 1) {
        const n = idx + 1;
        if (compIds[n] === 0 && !removed[n] && data[n * 4 + 3] > 24) {
          compIds[n] = cid;
          compQueue[qt++] = n;
        }
      }
      if (y > 0) {
        const n = idx - w;
        if (compIds[n] === 0 && !removed[n] && data[n * 4 + 3] > 24) {
          compIds[n] = cid;
          compQueue[qt++] = n;
        }
      }
      if (y < h - 1) {
        const n = idx + w;
        if (compIds[n] === 0 && !removed[n] && data[n * 4 + 3] > 24) {
          compIds[n] = cid;
          compQueue[qt++] = n;
        }
      }
    }

    if (qt < 400) continue;

    const tw = maxX - minX + 1;
    const th = maxY - minY + 1;
    const out = document.createElement('canvas');
    out.width = tw;
    out.height = th;
    const octx = out.getContext('2d');
    if (!octx) continue;
    const outImg = octx.createImageData(tw, th);
    const od = outImg.data;
    for (let k = 0; k < qt; k++) {
      const idx = compQueue[k];
      const x = idx % w;
      const y = (idx - x) / w;
      const sp = idx * 4;
      const dp = ((y - minY) * tw + (x - minX)) * 4;
      od[dp] = data[sp];
      od[dp + 1] = data[sp + 1];
      od[dp + 2] = data[sp + 2];
      od[dp + 3] = data[sp + 3];
    }
    octx.putImageData(outImg, 0, 0);
    comps.push({ canvas: out, pixelCount: qt, minX });
  }

  const ordered = comps
    .sort((a, b) => b.pixelCount - a.pixelCount)
    .slice(0, 4)
    .sort((a, b) => a.minX - b.minX);

  if (ordered.length >= 4) {
    return {
      roar: ordered[0].canvas,
      stance: ordered[1].canvas,
      punch: ordered[2].canvas,
      guard: ordered[3].canvas,
    };
  }

  // Fallback quarter slice if anything unexpected happened
  const sliceQuarter = (qIdx: number): HTMLCanvasElement | null => {
    const qx0 = Math.round((qIdx / 4) * w);
    const qx1 = Math.round(((qIdx + 1) / 4) * w);
    let minX = qx1;
    let minY = h;
    let maxX = qx0;
    let maxY = 0;
    for (let y = 0; y < h; y++) {
      for (let x = qx0; x < qx1; x++) {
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
    octx.drawImage(stripped.canvas, minX, minY, tw, th, 0, 0, tw, th);
    return out;
  };

  return {
    roar: sliceQuarter(0),
    stance: sliceQuarter(1),
    punch: sliceQuarter(2),
    guard: sliceQuarter(3),
  };
}

/**
 * Extracts a single Clown Boxer pose (all-fours stagger or flat face-down KO)
 * from the dark-teal checkerboard background and trims tightly.
 */
function extractClownBoxerSingle(
  img: HTMLImageElement
): HTMLCanvasElement | null {
  const stripped = stripDarkTealCheckerboard(img, 220, 0.006, 0.006);
  if (!stripped) return null;
  const { canvas, data, w, h } = stripped;
  let minX = w;
  let minY = h;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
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

/**
 * Automatically locates the slate-blue artwork card inside a mobile screenshot,
 * removes its slate-blue background via border + uniform-pocket flood-fill, and
 * returns all significant connected sprite components trimmed tightly.
 */
function extractSpritesFromSlateCard(
  img: HTMLImageElement,
  minPixels = 80
): {
  cardW: number;
  cardH: number;
  components: Array<{
    canvas: HTMLCanvasElement;
    pixelCount: number;
    centerX: number;
    minX: number;
    maxX: number;
  }>;
  fullClean: HTMLCanvasElement | null;
} | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;

  // Crop the middle vertical band where the preview card sits (skipping phone status bar & nav bar)
  const srcX = Math.round(img.naturalWidth * 0.02);
  const srcY = Math.round(img.naturalHeight * 0.18);
  const srcW = Math.max(1, Math.round(img.naturalWidth * 0.96));
  const srcH = Math.max(1, Math.round(img.naturalHeight * 0.63));

  const workW = 360;
  const workH = Math.max(1, Math.round((srcH / srcW) * workW));
  const work = document.createElement('canvas');
  work.width = workW;
  work.height = workH;
  const wctx = work.getContext('2d');
  if (!wctx) return null;
  wctx.imageSmoothingEnabled = false;
  wctx.drawImage(img, srcX, srcY, srcW, srcH, 0, 0, workW, workH);

  let fullData: ImageData;
  try {
    fullData = wctx.getImageData(0, 0, workW, workH);
  } catch {
    return null;
  }
  const fd = fullData.data;

  const isSlateCardPixel = (p: number) => {
    const r = fd[p];
    const g = fd[p + 1];
    const b = fd[p + 2];
    return b > 70 && g > 50 && r > 24 && r < 98 && b > r + 16;
  };

  // Detect card vertical bounds (first & last rows with >= 30% slate-blue pixels)
  let cardTop = -1;
  let cardBot = -1;
  for (let y = 0; y < workH; y++) {
    let slateCount = 0;
    for (let x = 0; x < workW; x += 2) {
      if (isSlateCardPixel((y * workW + x) * 4)) slateCount++;
    }
    if (slateCount >= workW * 0.15) {
      if (cardTop === -1) cardTop = y;
      cardBot = y;
    }
  }
  if (cardTop === -1 || cardBot - cardTop < 60) {
    cardTop = Math.round(workH * 0.08);
    cardBot = Math.round(workH * 0.92);
  }

  // Detect card horizontal bounds within [cardTop..cardBot]
  let cardLeft = -1;
  let cardRight = -1;
  const cardSpanH = Math.max(1, cardBot - cardTop);
  for (let x = 0; x < workW; x++) {
    let slateCount = 0;
    for (let y = cardTop; y <= cardBot; y += 2) {
      if (isSlateCardPixel((y * workW + x) * 4)) slateCount++;
    }
    if (slateCount >= cardSpanH * 0.1) {
      if (cardLeft === -1) cardLeft = x;
      cardRight = x;
    }
  }
  if (cardLeft === -1 || cardRight - cardLeft < 60) {
    cardLeft = 6;
    cardRight = workW - 7;
  }

  // Inset cleanly past the card's rounded dark corners with strict bounds clamping
  const pad = 4;
  const cx0 = Math.min(workW - 12, cardLeft + pad);
  const cy0 = Math.min(workH - 12, cardTop + pad);
  const cw = Math.max(10, Math.min(workW - cx0, cardRight - cardLeft - pad * 2));
  const ch = Math.max(10, Math.min(workH - cy0, cardBot - cardTop - pad * 2));

  const card = document.createElement('canvas');
  card.width = cw;
  card.height = ch;
  const cctx = card.getContext('2d');
  if (!cctx) return null;
  cctx.imageSmoothingEnabled = false;
  cctx.drawImage(work, cx0, cy0, cw, ch, 0, 0, cw, ch);

  let cardImgData: ImageData;
  try {
    cardImgData = cctx.getImageData(0, 0, cw, ch);
  } catch {
    return null;
  }
  const data = cardImgData.data;

  // Sample exact slate background from top-center interior (avoids dark rounded corners)
  const sampleY = Math.min(ch - 1, 8);
  const sampleX = Math.min(cw - 1, Math.round(cw * 0.5));
  const sIdx = (sampleY * cw + sampleX) * 4;
  const bgR = data[sIdx];
  const bgG = data[sIdx + 1];
  const bgB = data[sIdx + 2];

  const total = cw * ch;
  const visited = new Uint8Array(total);
  const removed = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  // Clear tiny dark rounded-corner triangles from the phone UI chrome
  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const dx = Math.min(x, cw - 1 - x);
      const dy = Math.min(y, ch - 1 - y);
      if (dx + dy < 16) {
        const idx = y * cw + x;
        const p = idx * 4;
        if (data[p] < 28 && data[p + 1] < 28 && data[p + 2] < 28) {
          visited[idx] = 1;
          removed[idx] = 1;
          data[p + 3] = 0;
        }
      }
    }
  }

  const distSq = (idx: number) => {
    const p = idx * 4;
    const dr = data[p] - bgR;
    const dg = data[p + 1] - bgG;
    const db = data[p + 2] - bgB;
    return dr * dr + dg * dg + db * db;
  };

  const enqueueIfBg = (x: number, y: number, tolSq: number) => {
    const idx = y * cw + x;
    if (visited[idx]) return;
    if (distSq(idx) <= tolSq) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  const floodTolSq = 36 * 36;
  for (let x = 0; x < cw; x++) {
    enqueueIfBg(x, 0, floodTolSq);
    enqueueIfBg(x, ch - 1, floodTolSq);
  }
  for (let y = 0; y < ch; y++) {
    enqueueIfBg(0, y, floodTolSq);
    enqueueIfBg(cw - 1, y, floodTolSq);
  }

  // Also seed enclosed uniform slate background pockets (between legs/arms)
  const pocketTolSq = 15 * 15;
  for (let y = 2; y < ch - 2; y++) {
    for (let x = 2; x < cw - 2; x++) {
      const idx = y * cw + x;
      if (visited[idx]) continue;
      if (
        distSq(idx) <= pocketTolSq &&
        distSq(idx - 1) <= pocketTolSq &&
        distSq(idx + 1) <= pocketTolSq &&
        distSq(idx - cw) <= pocketTolSq &&
        distSq(idx + cw) <= pocketTolSq
      ) {
        visited[idx] = 1;
        queue[tail++] = idx;
      }
    }
  }

  while (head < tail) {
    const idx = queue[head++];
    removed[idx] = 1;
    data[idx * 4 + 3] = 0;
    const x = idx % cw;
    const y = (idx - x) / cw;
    if (x > 0) enqueueIfBg(x - 1, y, floodTolSq);
    if (x < cw - 1) enqueueIfBg(x + 1, y, floodTolSq);
    if (y > 0) enqueueIfBg(x, y - 1, floodTolSq);
    if (y < ch - 1) enqueueIfBg(x, y + 1, floodTolSq);
  }

  // Clean 1px slate JPEG anti-alias fringe touching transparent pixels
  for (let y = 1; y < ch - 1; y++) {
    for (let x = 1; x < cw - 1; x++) {
      const idx = y * cw + x;
      if (removed[idx]) continue;
      if (
        removed[idx - 1] ||
        removed[idx + 1] ||
        removed[idx - cw] ||
        removed[idx + cw]
      ) {
        const p = idx * 4;
        const r = data[p];
        const b = data[p + 2];
        if (distSq(idx) <= 46 * 46 && b > r + 12 && r < 96) {
          data[p + 3] = 0;
        }
      }
    }
  }

  cctx.putImageData(cardImgData, 0, 0);

  // Connected-component extraction to separate characters or floating brick cleanly
  const compIds = new Int32Array(total);
  const compQueue = new Int32Array(total);
  let nextCompId = 1;
  const components: Array<{
    canvas: HTMLCanvasElement;
    pixelCount: number;
    centerX: number;
    minX: number;
    maxX: number;
  }> = [];

  for (let start = 0; start < total; start++) {
    if (compIds[start] !== 0 || data[start * 4 + 3] <= 24) continue;
    const cid = nextCompId++;
    let qh = 0;
    let qt = 0;
    compIds[start] = cid;
    compQueue[qt++] = start;

    let minX = cw;
    let minY = ch;
    let maxX = 0;
    let maxY = 0;
    let sumX = 0;

    while (qh < qt) {
      const idx = compQueue[qh++];
      const x = idx % cw;
      const y = (idx - x) / cw;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      sumX += x;

      if (x > 0) {
        const n = idx - 1;
        if (compIds[n] === 0 && data[n * 4 + 3] > 24) {
          compIds[n] = cid;
          compQueue[qt++] = n;
        }
      }
      if (x < cw - 1) {
        const n = idx + 1;
        if (compIds[n] === 0 && data[n * 4 + 3] > 24) {
          compIds[n] = cid;
          compQueue[qt++] = n;
        }
      }
      if (y > 0) {
        const n = idx - cw;
        if (compIds[n] === 0 && data[n * 4 + 3] > 24) {
          compIds[n] = cid;
          compQueue[qt++] = n;
        }
      }
      if (y < ch - 1) {
        const n = idx + cw;
        if (compIds[n] === 0 && data[n * 4 + 3] > 24) {
          compIds[n] = cid;
          compQueue[qt++] = n;
        }
      }
    }

    if (qt < minPixels) continue;

    const tw = maxX - minX + 1;
    const th = maxY - minY + 1;
    const out = document.createElement('canvas');
    out.width = tw;
    out.height = th;
    const octx = out.getContext('2d');
    if (!octx) continue;
    const outImg = octx.createImageData(tw, th);
    const od = outImg.data;
    for (let k = 0; k < qt; k++) {
      const idx = compQueue[k];
      const x = idx % cw;
      const y = (idx - x) / cw;
      const sp = idx * 4;
      const dp = ((y - minY) * tw + (x - minX)) * 4;
      od[dp] = data[sp];
      od[dp + 1] = data[sp + 1];
      od[dp + 2] = data[sp + 2];
      od[dp + 3] = data[sp + 3];
    }
    octx.putImageData(outImg, 0, 0);
    components.push({
      canvas: out,
      pixelCount: qt,
      centerX: sumX / qt,
      minX,
      maxX,
    });
  }

  return { cardW: cw, cardH: ch, components, fullClean: card };
}

function extractPairedRunnerFrames(
  img: HTMLImageElement
): { frameA: HTMLCanvasElement | null; frameB: HTMLCanvasElement | null } {
  const res = extractSpritesFromSlateCard(img, 180);
  if (!res) return { frameA: null, frameB: null };

  // Prefer the two largest distinct connected components (handles diagonal brick overhang cleanly!)
  if (res.components.length >= 2) {
    const topTwo = [...res.components]
      .sort((a, b) => b.pixelCount - a.pixelCount)
      .slice(0, 2)
      .sort((a, b) => a.centerX - b.centerX);
    if (topTwo[1].pixelCount >= topTwo[0].pixelCount * 0.45) {
      return { frameA: topTwo[0].canvas, frameB: topTwo[1].canvas };
    }
  }

  // Fallback if outlines touch by 1-2px: split fullClean along minimum vertical opacity valley
  if (!res.fullClean) return { frameA: null, frameB: null };
  const fc = res.fullClean;
  const fctx = fc.getContext('2d');
  if (!fctx || fc.width <= 0 || fc.height <= 0) return { frameA: null, frameB: null };
  let fd: Uint8ClampedArray;
  try {
    fd = fctx.getImageData(0, 0, fc.width, fc.height).data;
  } catch {
    return { frameA: null, frameB: null };
  }
  const startX = Math.round(fc.width * 0.43);
  const endX = Math.round(fc.width * 0.57);
  let splitX = Math.round(fc.width * 0.5);
  let minCol = Number.POSITIVE_INFINITY;
  for (let x = startX; x <= endX; x++) {
    let cnt = 0;
    for (let y = 0; y < fc.height; y++) {
      if (fd[(y * fc.width + x) * 4 + 3] > 24) cnt++;
    }
    if (cnt < minCol) {
      minCol = cnt;
      splitX = x;
    }
  }

  const trimHalf = (x0: number, x1: number): HTMLCanvasElement | null => {
    let minX = x1;
    let minY = fc.height;
    let maxX = x0;
    let maxY = 0;
    for (let y = 0; y < fc.height; y++) {
      for (let x = x0; x < x1; x++) {
        if (fd[(y * fc.width + x) * 4 + 3] > 24) {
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
    octx.drawImage(fc, minX, minY, tw, th, 0, 0, tw, th);
    return out;
  };

  return {
    frameA: trimHalf(0, splitX),
    frameB: trimHalf(splitX, fc.width),
  };
}

/**
 * Strips the flat dark-navy (#12315D) backdrop from a Pop-Man sprite cell while
 * preserving his crisp black pixel outlines and bright royal-blue boxing trunks.
 */
function extractPopManNavyCell(
  src: HTMLCanvasElement | HTMLImageElement,
  sx: number,
  sy: number,
  sw: number,
  sh: number,
  workW: number,
  bgSampleX = 4,
  bgSampleY = 4
): HTMLCanvasElement | null {
  if (typeof document === 'undefined' || sw <= 0 || sh <= 0) return null;
  const pad = 2;
  const innerW = Math.max(16, Math.round(workW));
  const innerH = Math.max(16, Math.round((sh / sw) * innerW));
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
  const sampleX = Math.max(pad, Math.min(w - pad - 1, pad + bgSampleX));
  const sampleY = Math.max(pad, Math.min(h - pad - 1, pad + bgSampleY));
  const sp0 = (sampleY * w + sampleX) * 4;
  const bgR = data[sp0];
  const bgG = data[sp0 + 1];
  const bgB = data[sp0 + 2];

  // Fill the 2px outer border with the sampled dark-navy so flood-fill surrounds the sprite cleanly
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

  const isOuterNavy = (idx: number) => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    if (b > 132 || r > 52) return false;
    const dr = r - bgR;
    const dg = g - bgG;
    const db = b - bgB;
    return dr * dr + dg * dg + db * db <= 42 * 42;
  };

  const enqueueIfBg = (x: number, y: number) => {
    const idx = y * w + x;
    if (visited[idx]) return;
    if (isOuterNavy(idx)) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    enqueueIfBg(x, 0);
    enqueueIfBg(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    enqueueIfBg(0, y);
    enqueueIfBg(w - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    removed[idx] = 1;
    data[idx * 4 + 3] = 0;
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) enqueueIfBg(x - 1, y);
    if (x < w - 1) enqueueIfBg(x + 1, y);
    if (y > 0) enqueueIfBg(x, y - 1);
    if (y < h - 1) enqueueIfBg(x, y + 1);
  }

  // Clear enclosed interior dark-navy pockets (between legs, under arms, inside dizzy halo/burst arcs)
  // while keeping Pop-Man's bright royal-blue trunks (high blue & saturation) untouched
  for (let i = 0; i < total; i++) {
    if (removed[i]) continue;
    const p = i * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    if (r <= 40 && g <= 74 && b <= 122 && b > r + 20) {
      const dr = r - bgR;
      const dg = g - bgG;
      const db = b - bgB;
      if (dr * dr + dg * dg + db * db <= 26 * 26) {
        removed[i] = 1;
        data[p + 3] = 0;
      }
    }
  }

  // Softly trim 1px dark-navy anti-alias fringe bordering transparent pixels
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
        if (b > r + 15 && b > g + 6 && r < 48 && b < 128) {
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
      if (data[(y * w + x) * 4 + 3] > 28) {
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

function extractPopManSheet(img: HTMLImageElement): Partial<PopManFrames> | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  const cell = (
    rx0: number,
    ry0: number,
    rx1: number,
    ry1: number,
    workW = 148
  ) =>
    extractPopManNavyCell(
      img,
      Math.round(rx0 * nw),
      Math.round(ry0 * nh),
      Math.round((rx1 - rx0) * nw),
      Math.round((ry1 - ry0) * nh),
      workW
    );

  return {
    idle: cell(0.035, 0.159, 0.325, 0.300, 140),
    dodge: cell(0.375, 0.159, 0.635, 0.300, 130),
    guard: cell(0.715, 0.159, 0.965, 0.300, 130),
    jab: cell(0.035, 0.300, 0.345, 0.437, 152),
    cross: cell(0.365, 0.300, 0.675, 0.437, 154),
    uppercut: cell(0.705, 0.300, 0.965, 0.437, 136),
    hit: cell(0.035, 0.437, 0.325, 0.563, 138),
    stagger: cell(0.355, 0.437, 0.645, 0.563, 138),
    down: cell(0.650, 0.437, 0.996, 0.563, 176),
    kneel: cell(0.355, 0.563, 0.645, 0.669, 138),
  };
}

function extractPopManStraight(img: HTMLImageElement): HTMLCanvasElement | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  // Trim the top ~2.8% (y=0..6) to remove the feet pixels peeking from the row above
  const topTrim = Math.max(6, Math.round(nh * 0.028));
  return extractPopManNavyCell(
    img,
    0,
    topTrim,
    nw,
    nh - topTrim,
    176,
    2,
    8
  );
}

/**
 * Extracts a sprite cell from Pop-Man's Punch-Pop sheet on a dark cool-slate [11,12,16] background,
 * cleanly preserving pure warm-black [0..6] pixel-art outlines and luminous speed-line bursts.
 */
function extractPopManDarkSlateCell(
  src: HTMLImageElement,
  sx: number,
  sy: number,
  sw: number,
  sh: number,
  workW = 192
): HTMLCanvasElement | null {
  if (typeof document === 'undefined' || sw <= 0 || sh <= 0) return null;
  const pad = 2;
  const innerW = Math.max(16, Math.round(workW));
  const innerH = Math.max(16, Math.round((sh / sw) * innerW));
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
  const sp0 = ((pad + 2) * w + (pad + 2)) * 4;
  const bgR = data[sp0];
  const bgG = data[sp0 + 1];
  const bgB = data[sp0 + 2];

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

  // Match cool dark-slate [11,12,16] background while stopping at pure warm-black [0..7] outlines
  const isOuterSlate = (idx: number) => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    // Pure black outline pixels (b <= 8) stay intact
    if (b <= 8 && r <= 8 && g <= 8) return false;
    if (r > 26 || g > 28 || b > 34) return false;
    const dr = r - bgR;
    const dg = g - bgG;
    const db = b - bgB;
    return dr * dr + dg * dg + db * db <= 16 * 16;
  };

  const enqueueIfBg = (x: number, y: number) => {
    const idx = y * w + x;
    if (visited[idx]) return;
    if (isOuterSlate(idx)) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    enqueueIfBg(x, 0);
    enqueueIfBg(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    enqueueIfBg(0, y);
    enqueueIfBg(w - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    removed[idx] = 1;
    data[idx * 4 + 3] = 0;
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) enqueueIfBg(x - 1, y);
    if (x < w - 1) enqueueIfBg(x + 1, y);
    if (y > 0) enqueueIfBg(x, y - 1);
    if (y < h - 1) enqueueIfBg(x, y + 1);
  }

  // Clear interior trapped dark-slate pockets (between trailing fists / under legs)
  for (let i = 0; i < total; i++) {
    if (removed[i]) continue;
    const p = i * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    if (r >= 8 && r <= 20 && g >= 8 && g <= 20 && b >= 12 && b <= 24 && b >= r + 2) {
      const dr = r - bgR;
      const dg = g - bgG;
      const db = b - bgB;
      if (dr * dr + dg * dg + db * db <= 10 * 10) {
        removed[i] = 1;
        data[p + 3] = 0;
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
      if (data[(y * w + x) * 4 + 3] > 28) {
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

function extractMonkeySteelBlueCell(
  src: HTMLImageElement,
  sx: number,
  sy: number,
  sw: number,
  sh: number,
  workW = 160,
  maskCorner?:
    | { rx0: number; ry0: number; rx1: number; ry1: number }
    | Array<{ rx0: number; ry0: number; rx1: number; ry1: number }>
): HTMLCanvasElement | null {
  if (typeof document === 'undefined' || !isDrawableImage(src) || sw <= 2 || sh <= 2) return null;
  const pad = 2;
  const innerW = Math.max(48, Math.round(workW));
  const innerH = Math.max(48, Math.round((sh / sw) * innerW));
  const w = innerW + pad * 2;
  const h = innerH + pad * 2;

  const natW = src.naturalWidth || src.width;
  const natH = src.naturalHeight || src.height;
  const csx = Math.max(0, Math.min(natW - 1, Math.round(sx)));
  const csy = Math.max(0, Math.min(natH - 1, Math.round(sy)));
  const csw = Math.max(1, Math.min(natW - csx, Math.round(sw)));
  const csh = Math.max(1, Math.min(natH - csy, Math.round(sh)));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.imageSmoothingEnabled = false;
  let sampleImg: ImageData;
  try {
    ctx.drawImage(src, csx, csy, csw, csh, pad, pad, innerW, innerH);
    // Sample corners inside the drawn crop to get the sheet's exact steel-blue backdrop
    sampleImg = ctx.getImageData(0, 0, w, h);
  } catch {
    return null;
  }
  const sData = sampleImg.data;
  const cornerCoords: Array<[number, number]> = [
    [pad + 1, pad + 1],
    [w - pad - 2, pad + 1],
    [pad + 1, h - pad - 2],
    [w - pad - 2, h - pad - 2],
  ];
  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  let bgCount = 0;
  for (const [cx, cy] of cornerCoords) {
    const p = (cy * w + cx) * 4;
    const r = sData[p];
    const g = sData[p + 1];
    const b = sData[p + 2];
    if (b >= r + 10 && r >= 90 && r <= 185 && b >= 145) {
      sumR += r;
      sumG += g;
      sumB += b;
      bgCount++;
    }
  }
  const bgR = bgCount > 0 ? Math.round(sumR / bgCount) : 136;
  const bgG = bgCount > 0 ? Math.round(sumG / bgCount) : 167;
  const bgB = bgCount > 0 ? Math.round(sumB / bgCount) : 195;

  // Fill outer 2px border with sampled steel-blue so flood fill flows around all sides
  ctx.fillStyle = `rgb(${bgR}, ${bgG}, ${bgB})`;
  ctx.fillRect(0, 0, w, pad);
  ctx.fillRect(0, h - pad, w, pad);
  ctx.fillRect(0, 0, pad, h);
  ctx.fillRect(w - pad, 0, pad, h);

  // Optionally mask stray neighboring sprite corners with bg color before extraction
  if (maskCorner) {
    const rects = Array.isArray(maskCorner) ? maskCorner : [maskCorner];
    for (const rc of rects) {
      const mx = pad + Math.floor(rc.rx0 * innerW);
      const my = pad + Math.floor(rc.ry0 * innerH);
      const mw = Math.ceil((rc.rx1 - rc.rx0) * innerW);
      const mh = Math.ceil((rc.ry1 - rc.ry0) * innerH);
      ctx.fillRect(mx, my, mw, mh);
    }
  }

  let imgData: ImageData;
  try {
    imgData = ctx.getImageData(0, 0, w, h);
  } catch {
    return null;
  }
  const data = imgData.data;
  const total = w * h;
  const visited = new Uint8Array(total);
  const removed = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isSteelBlueBg = (r: number, g: number, b: number, maxDistSq: number): boolean => {
    if (b < r + 10) return false;
    const dr = r - bgR;
    const dg = g - bgG;
    const db = b - bgB;
    return dr * dr + dg * dg + db * db <= maxDistSq;
  };

  const enqueueIfBg = (x: number, y: number) => {
    const idx = y * w + x;
    if (visited[idx]) return;
    visited[idx] = 1;
    const p = idx * 4;
    if (isSteelBlueBg(data[p], data[p + 1], data[p + 2], 44 * 44)) {
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    enqueueIfBg(x, 0);
    enqueueIfBg(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    enqueueIfBg(0, y);
    enqueueIfBg(w - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    removed[idx] = 1;
    data[idx * 4 + 3] = 0;
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) enqueueIfBg(x - 1, y);
    if (x < w - 1) enqueueIfBg(x + 1, y);
    if (y > 0) enqueueIfBg(x, y - 1);
    if (y < h - 1) enqueueIfBg(x, y + 1);
  }

  // Clear enclosed steel-blue pockets (between tail/legs, fists/torso, rocks/flames)
  for (let i = 0; i < total; i++) {
    if (removed[i]) continue;
    const p = i * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    if (b > r + 14 && b > g + 6 && r >= 92 && r <= 180 && b >= 145) {
      const dr = r - bgR;
      const dg = g - bgG;
      const db = b - bgB;
      if (dr * dr + dg * dg + db * db <= 32 * 32) {
        removed[i] = 1;
        data[p + 3] = 0;
      }
    }
  }

  // Trim 1px steel-blue anti-alias fringe bordering transparent pixels
  const fringe: number[] = [];
  for (let y = pad; y < h - pad; y++) {
    for (let x = pad; x < w - pad; x++) {
      const idx = y * w + x;
      if (removed[idx]) continue;
      const hasTransparentNeighbor =
        removed[idx - 1] || removed[idx + 1] || removed[idx - w] || removed[idx + w];
      if (!hasTransparentNeighbor) continue;
      const p = idx * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      if (b > r + 12 && b > g + 4 && r >= 75 && b >= 125) {
        const dr = r - bgR;
        const dg = g - bgG;
        const db = b - bgB;
        if (dr * dr + dg * dg + db * db <= 64 * 64) {
          fringe.push(idx);
        }
      }
    }
  }
  for (let i = 0; i < fringe.length; i++) {
    const idx = fringe[i];
    removed[idx] = 1;
    data[idx * 4 + 3] = 0;
  }

  ctx.putImageData(imgData, 0, 0);

  let minX = w;
  let minY = h;
  let maxX = 0;
  let maxY = 0;
  for (let y = pad; y < h - pad; y++) {
    for (let x = pad; x < w - pad; x++) {
      if (data[(y * w + x) * 4 + 3] > 28) {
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

function extractDragonWalkSheet(img: HTMLImageElement): Partial<DragonFrames> | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  const cell = (
    rx0: number,
    ry0: number,
    rx1: number,
    ry1: number,
    workW = 148
  ) =>
    extractPopManNavyCell(
      img,
      Math.round(rx0 * nw),
      Math.round(ry0 * nh),
      Math.round((rx1 - rx0) * nw),
      Math.round((ry1 - ry0) * nh),
      workW
    );

  // Row 0 has 3 spacious high-res stride frames + Row 2 Col 0 gives a spotless 4th walk frame
  return {
    walk0: cell(0.012, 0.002, 0.340, 0.360, 144),
    walk1: cell(0.390, 0.002, 0.706, 0.360, 144),
    walk2: cell(0.708, 0.002, 0.992, 0.360, 144),
    walk3: cell(0.008, 0.675, 0.263, 0.985, 144),
  };
}

function extractDragonActionSheet(img: HTMLImageElement): Partial<DragonFrames> | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  const cell = (
    rx0: number,
    ry0: number,
    rx1: number,
    ry1: number,
    workW = 148
  ) =>
    extractPopManNavyCell(
      img,
      Math.round(rx0 * nw),
      Math.round(ry0 * nh),
      Math.round((rx1 - rx0) * nw),
      Math.round((ry1 - ry0) * nh),
      workW
    );

  return {
    // Row 1: idle stance, high guard, alternate idle bob
    idle0: cell(0.030, 0.077, 0.220, 0.249, 138),
    guard: cell(0.236, 0.077, 0.405, 0.249, 130),
    idle1: cell(0.422, 0.077, 0.592, 0.249, 136),
    // Row 2: jab, cross, uppercut, slip/dodge, stung hit
    jab: cell(0.030, 0.255, 0.230, 0.425, 152),
    cross: cell(0.236, 0.255, 0.422, 0.425, 152),
    uppercut: cell(0.426, 0.255, 0.588, 0.425, 138),
    dodge: cell(0.596, 0.255, 0.794, 0.425, 150),
    hit: cell(0.806, 0.255, 0.972, 0.425, 136),
    // Row 3: heavy hook
    hook: cell(0.226, 0.431, 0.412, 0.594, 146),
    // Row 4: signature back-tattoo Straight Right with red/white/gold K.O.! burst + stagger
    straight: cell(0.413, 0.601, 0.6695, 0.794, 198),
    stagger: cell(0.825, 0.601, 0.992, 0.794, 144),
    // Row 5: knocked down flat, pushing up on one knee, standing victory
    down: cell(0.006, 0.801, 0.246, 0.975, 178),
    kneel: cell(0.460, 0.801, 0.638, 0.975, 148),
    victory: cell(0.822, 0.801, 0.990, 0.975, 144),
  };
}

/**
 * Extracts a crisp transparent sprite cell from the Street Boxing Clown sheets
 * by flood-filling the dark teal-slate backdrop and teal ground-shadow ellipses
 * while preserving the clown's thick black ink outlines and icy blue-gray skin shading.
 */
function extractStreetClownCell(
  src: HTMLImageElement,
  sx: number,
  sy: number,
  sw: number,
  sh: number,
  workW = 148,
  shadowFloorFrac = 0.14
): HTMLCanvasElement | null {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return null;
  if (sw < 10 || sh < 10) return null;

  // Work at higher resolution (up to 360px) before BFS so the clown's thick dark ink
  // outlines stay 100% watertight and outer BFS never leaks into his blue-gray skin.
  const pad = 2;
  const bfsMaxW = 360;
  const innerW = Math.max(40, Math.min(bfsMaxW, sw));
  const innerH = Math.max(40, Math.round((sh / sw) * innerW));
  const w = innerW + pad * 2;
  const h = innerH + pad * 2;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.imageSmoothingEnabled = sw > innerW;
  ctx.drawImage(src, sx, sy, sw, sh, pad, pad, innerW, innerH);

  let imgData: ImageData;
  try {
    imgData = ctx.getImageData(0, 0, w, h);
  } catch {
    return null;
  }

  const data = imgData.data;

  // Sample consensus dark teal-slate backdrop color across corners and border midpoints
  const midX = pad + Math.floor(innerW * 0.5);
  const midY = pad + Math.floor(innerH * 0.5);
  const samplePts: Array<[number, number]> = [
    [pad, pad],
    [w - 1 - pad, pad],
    [pad, h - 1 - pad],
    [w - 1 - pad, h - 1 - pad],
    [midX, pad],
    [midX, h - 1 - pad],
    [pad, midY],
    [w - 1 - pad, midY],
  ];
  const candidates: Array<[number, number, number]> = [];
  for (const [cx, cy] of samplePts) {
    const sp = (cy * w + cx) * 4;
    const r = data[sp];
    const g = data[sp + 1];
    const b = data[sp + 2];
    if (r <= 42 && g <= 68 && b <= 86 && b >= r + 8) {
      candidates.push([r, g, b]);
    }
  }
  const sp0 = (pad * w + pad) * 4;
  let bgR = data[sp0];
  let bgG = data[sp0 + 1];
  let bgB = data[sp0 + 2];
  if (candidates.length > 0) {
    let bestIdx = 0;
    let bestScore = Infinity;
    for (let ci = 0; ci < candidates.length; ci++) {
      let score = 0;
      const [cr, cg, cb] = candidates[ci];
      for (let cj = 0; cj < candidates.length; cj++) {
        score += Math.hypot(
          cr - candidates[cj][0],
          cg - candidates[cj][1],
          cb - candidates[cj][2]
        );
      }
      if (score < bestScore) {
        bestScore = score;
        bestIdx = ci;
      }
    }
    [bgR, bgG, bgB] = candidates[bestIdx];
  }
  const bgSum = bgR + bgG + bgB;

  // Fill the 2px outer border with sampled teal-slate so border BFS surrounds the sprite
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
  const floorY = h - pad - Math.round(innerH * shadowFloorFrac);

  const isOuterTealOrShadow = (y: number, idx: number) => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const sum = r + g + b;
    // Never eat warm red/orange/yellow flames, gloves, boots, or bright blue-white skin
    if (r > 38 || b > 82 || r > g + 2) return false;
    const dr = r - bgR;
    const dg = g - bgG;
    const db = b - bgB;
    const distSq = dr * dr + dg * dg + db * db;
    if (distSq <= 14 * 14) return true;
    // Above the floor shadow band, strictly protect dark outlines & blue-gray skin shadows
    if (y < floorY) {
      return distSq <= 18 * 18 && sum >= bgSum - 24 && b - r >= 16;
    }
    // Inside the floor shadow band under boots, remove the dark-teal shadow ellipse without eating dark ink outlines
    if (sum <= 56) return false;
    return r <= 28 && g <= 54 && b <= 68 && b - r >= 12 && g - r >= 7;
  };

  const enqueueIfBg = (x: number, y: number) => {
    const idx = y * w + x;
    if (visited[idx]) return;
    if (isOuterTealOrShadow(y, idx)) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    enqueueIfBg(x, 0);
    enqueueIfBg(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    enqueueIfBg(0, y);
    enqueueIfBg(w - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    removed[idx] = 1;
    data[idx * 4 + 3] = 0;
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) enqueueIfBg(x - 1, y);
    if (x < w - 1) enqueueIfBg(x + 1, y);
    if (y > 0) enqueueIfBg(x, y - 1);
    if (y < h - 1) enqueueIfBg(x, y + 1);
  }

  // Trim 1px outer teal anti-alias fringe bordering outer-BFS removed pixels (never dark ink or interior skin)
  const fringeClear: number[] = [];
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
        if (r + g + b < bgSum - 34) continue;
        const dr = r - bgR;
        const dg = g - bgG;
        const db = b - bgB;
        if (
          r <= 40 &&
          g <= 68 &&
          b <= 82 &&
          b - r >= 14 &&
          dr * dr + dg * dg + db * db <= 24 * 24
        ) {
          fringeClear.push(idx);
        }
      }
    }
  }
  for (let i = 0; i < fringeClear.length; i++) {
    const idx = fringeClear[i];
    removed[idx] = 1;
    data[idx * 4 + 3] = 0;
  }

  // Keep main clown body + nearby flame wisps while discarding tiny edge specks & neighbor fragments
  const compId = new Int32Array(total).fill(-1);
  const comps: Array<{
    cid: number;
    area: number;
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  }> = [];
  for (let y = pad; y < h - pad; y++) {
    for (let x = pad; x < w - pad; x++) {
      const idx = y * w + x;
      if (compId[idx] !== -1 || data[idx * 4 + 3] <= 28) continue;
      const cid = comps.length;
      let qh = 0;
      let qt = 0;
      compId[idx] = cid;
      queue[qt++] = idx;
      let area = 0;
      let cMinX = x;
      let cMaxX = x;
      let cMinY = y;
      let cMaxY = y;
      while (qh < qt) {
        const cur = queue[qh++];
        area++;
        const cx = cur % w;
        const cy = (cur - cx) / w;
        if (cx < cMinX) cMinX = cx;
        if (cx > cMaxX) cMaxX = cx;
        if (cy < cMinY) cMinY = cy;
        if (cy > cMaxY) cMaxY = cy;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            const nx = cx + dx;
            const ny = cy + dy;
            if (nx < pad || nx >= w - pad || ny < pad || ny >= h - pad) continue;
            const nidx = ny * w + nx;
            if (compId[nidx] === -1 && data[nidx * 4 + 3] > 28) {
              compId[nidx] = cid;
              queue[qt++] = nidx;
            }
          }
        }
      }
      comps.push({
        cid,
        area,
        minX: cMinX,
        maxX: cMaxX,
        minY: cMinY,
        maxY: cMaxY,
      });
    }
  }
  if (comps.length > 1) {
    let main = comps[0];
    for (let i = 1; i < comps.length; i++) {
      if (comps[i].area > main.area) main = comps[i];
    }
    const keep = new Uint8Array(comps.length);
    keep[main.cid] = 1;
    for (const c of comps) {
      if (c.cid === main.cid) continue;
      if (c.area < 12) continue;
      const touchesEdge =
        c.minX <= pad + 2 ||
        c.maxX >= w - pad - 3 ||
        c.minY <= pad + 2 ||
        c.maxY >= h - pad - 3;
      if (touchesEdge && c.area < main.area * 0.15) continue;
      const gapX = Math.max(0, main.minX - c.maxX, c.minX - main.maxX);
      const gapY = Math.max(0, main.minY - c.maxY, c.minY - main.maxY);
      if (gapX <= 36 && gapY <= 36) keep[c.cid] = 1;
    }
    for (let i = 0; i < total; i++) {
      if (compId[i] !== -1 && !keep[compId[i]]) {
        data[i * 4 + 3] = 0;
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
      if (data[(y * w + x) * 4 + 3] > 28) {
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
  const outW = Math.max(32, Math.min(workW, tw));
  const outH = Math.max(32, Math.round((th / tw) * outW));
  const out = document.createElement('canvas');
  out.width = outW;
  out.height = outH;
  const octx = out.getContext('2d');
  if (!octx) return null;
  octx.imageSmoothingEnabled = tw > outW;
  octx.drawImage(canvas, minX, minY, tw, th, 0, 0, outW, outH);
  return out;
}

function extractStreetClownSheet1(
  img: HTMLImageElement
): Partial<StreetClownFrames> | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  const cell = (
    rx0: number,
    ry0: number,
    rx1: number,
    ry1: number,
    workW = 148,
    shadowFloorFrac = 0.14
  ) =>
    extractStreetClownCell(
      img,
      Math.round(rx0 * nw),
      Math.round(ry0 * nh),
      Math.round((rx1 - rx0) * nw),
      Math.round((ry1 - ry0) * nh),
      workW,
      shadowFloorFrac
    );

  return {
    jab: cell(0.330, 0.002, 0.654, 0.450, 154, 0.14),
    dodge: cell(0.656, 0.025, 0.925, 0.432, 138, 0.14),
    down: cell(0.020, 0.448, 0.505, 0.665, 178, 0.24),
    kneel: cell(0.050, 0.680, 0.475, 0.975, 152, 0.16),
    victory: cell(0.510, 0.432, 0.930, 0.975, 152, 0.12),
  };
}

function extractStreetClownSheet2(
  img: HTMLImageElement
): Partial<StreetClownFrames> | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  const cell = (
    rx0: number,
    ry0: number,
    rx1: number,
    ry1: number,
    workW = 148,
    shadowFloorFrac = 0.14
  ) =>
    extractStreetClownCell(
      img,
      Math.round(rx0 * nw),
      Math.round(ry0 * nh),
      Math.round((rx1 - rx0) * nw),
      Math.round((ry1 - ry0) * nh),
      workW,
      shadowFloorFrac
    );

  return {
    hit: cell(0.470, 0.002, 0.810, 0.466, 144, 0.12),
    hook: cell(0.055, 0.460, 0.502, 0.975, 162, 0.16),
    guard: cell(0.502, 0.467, 0.910, 0.975, 148, 0.12),
  };
}

function extractStreetClownSheet3(
  img: HTMLImageElement
): Partial<StreetClownFrames> | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  const cell = (
    rx0: number,
    ry0: number,
    rx1: number,
    ry1: number,
    workW = 148,
    shadowFloorFrac = 0.14
  ) =>
    extractStreetClownCell(
      img,
      Math.round(rx0 * nw),
      Math.round(ry0 * nh),
      Math.round((rx1 - rx0) * nw),
      Math.round((ry1 - ry0) * nh),
      workW,
      shadowFloorFrac
    );

  const w0 = cell(0.050, 0.015, 0.315, 0.444, 144, 0.14);
  const w1 = cell(0.325, 0.002, 0.605, 0.444, 144, 0.14);
  const w2 = cell(0.635, 0.010, 0.935, 0.444, 144, 0.14);
  const w3 = cell(0.060, 0.448, 0.415, 0.975, 148, 0.14);
  const w4 = cell(0.495, 0.445, 0.900, 0.975, 148, 0.12);

  return {
    idle0: w0,
    idle1: w1,
    walk0: w0,
    walk1: w2,
    walk2: w3,
    walk3: w4,
  };
}

function extractHitmanKoSheet(
  img: HTMLImageElement
): Partial<HitmanFrames> | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  const cell = (
    rx0: number,
    ry0: number,
    rx1: number,
    ry1: number,
    workW = 148
  ) =>
    extractPopManNavyCell(
      img,
      Math.round(rx0 * nw),
      Math.round(ry0 * nh),
      Math.round((rx1 - rx0) * nw),
      Math.round((ry1 - ry0) * nh),
      workW
    );

  return {
    stagger: cell(0.175, 0.024, 0.316, 0.492, 138),
    hit: cell(0.352, 0.130, 0.565, 0.488, 160),
    down: cell(0.606, 0.305, 0.822, 0.495, 178),
    kneel: cell(0.248, 0.578, 0.398, 0.978, 144),
    victory: cell(0.625, 0.512, 0.752, 0.978, 138),
  };
}

function extractHitmanMainSheet(
  img: HTMLImageElement
): Partial<HitmanFrames> | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  const cell = (
    rx0: number,
    ry0: number,
    rx1: number,
    ry1: number,
    workW = 148
  ) =>
    extractPopManNavyCell(
      img,
      Math.round(rx0 * nw),
      Math.round(ry0 * nh),
      Math.round((rx1 - rx0) * nw),
      Math.round((ry1 - ry0) * nh),
      workW
    );

  const stand = cell(0.008, 0.053, 0.130, 0.350, 136);
  const stepBounce = cell(0.330, 0.053, 0.452, 0.350, 136);

  return {
    idle0: stand,
    idle1: stepBounce,
    walk0: cell(0.176, 0.053, 0.288, 0.350, 134),
    walk1: stepBounce,
    walk2: cell(0.538, 0.053, 0.650, 0.350, 134),
    walk3: cell(0.692, 0.053, 0.805, 0.350, 134),
    dodge: cell(0.312, 0.428, 0.430, 0.675, 134),
    guard: cell(0.552, 0.412, 0.654, 0.675, 130),
    jab: cell(0.008, 0.706, 0.166, 0.998, 152),
    cross: cell(0.212, 0.706, 0.374, 0.998, 152),
  };
}

function extractHitmanPowerSheet(
  img: HTMLImageElement
): Partial<HitmanFrames> | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;

  // Mask out the tiny left-edge glow sliver from the neighboring sheet cell before extracting
  const cleanCanvas = document.createElement('canvas');
  cleanCanvas.width = nw;
  cleanCanvas.height = nh;
  const cctx = cleanCanvas.getContext('2d');
  if (!cctx) return null;
  cctx.imageSmoothingEnabled = false;
  cctx.drawImage(img, 0, 0);
  cctx.fillStyle = '#15355e';
  cctx.fillRect(0, 0, Math.round(nw * 0.028), Math.round(nh * 0.56));
  cctx.fillRect(0, Math.round(nh * 0.968), nw, nh);

  // Use the cleaned canvas as an HTMLImageElement-compatible drawImage source via helper wrapper
  const extractFromCanvas = (
    rx0: number,
    ry0: number,
    rx1: number,
    ry1: number,
    workW: number
  ): HTMLCanvasElement | null => {
    const sx = Math.round(rx0 * nw);
    const sy = Math.round(ry0 * nh);
    const sw = Math.round((rx1 - rx0) * nw);
    const sh = Math.round((ry1 - ry0) * nh);
    if (sw < 10 || sh < 10) return null;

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
    ctx.drawImage(cleanCanvas, sx, sy, sw, sh, pad, pad, innerW, innerH);

    let imgData: ImageData;
    try {
      imgData = ctx.getImageData(0, 0, w, h);
    } catch {
      return null;
    }
    const data = imgData.data;
    const bgR = 21;
    const bgG = 53;
    const bgB = 94;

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

    const isOuterNavy = (idx: number) => {
      const p = idx * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      if (b > 132 || r > 52) return false;
      const dr = r - bgR;
      const dg = g - bgG;
      const db = b - bgB;
      return dr * dr + dg * dg + db * db <= 42 * 42;
    };
    const enqueueIfBg = (x: number, y: number) => {
      const idx = y * w + x;
      if (visited[idx]) return;
      if (isOuterNavy(idx)) {
        visited[idx] = 1;
        queue[tail++] = idx;
      }
    };
    for (let x = 0; x < w; x++) {
      enqueueIfBg(x, 0);
      enqueueIfBg(x, h - 1);
    }
    for (let y = 0; y < h; y++) {
      enqueueIfBg(0, y);
      enqueueIfBg(w - 1, y);
    }
    while (head < tail) {
      const idx = queue[head++];
      removed[idx] = 1;
      data[idx * 4 + 3] = 0;
      const x = idx % w;
      const y = (idx - x) / w;
      if (x > 0) enqueueIfBg(x - 1, y);
      if (x < w - 1) enqueueIfBg(x + 1, y);
      if (y > 0) enqueueIfBg(x, y - 1);
      if (y < h - 1) enqueueIfBg(x, y + 1);
    }

    // Clear enclosed dark-navy pockets inside the fiery swing arcs & legs
    for (let i = 0; i < total; i++) {
      if (removed[i]) continue;
      const p = i * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      if (r <= 40 && g <= 74 && b <= 122 && b > r + 20) {
        const dr = r - bgR;
        const dg = g - bgG;
        const db = b - bgB;
        if (dr * dr + dg * dg + db * db <= 26 * 26) {
          removed[i] = 1;
          data[p + 3] = 0;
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
        if (data[(y * w + x) * 4 + 3] > 28) {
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
  };

  return {
    straight: extractFromCanvas(0.0, 0.015, 0.556, 0.968, 196),
    bodyShot: extractFromCanvas(0.548, 0.015, 0.976, 0.968, 186),
  };
}

/**
 * Extracts a crisp transparent pixel-art sprite from any of Under Dog's
 * 5 dark-slate / dark-navy sprite sheets while preserving his thick black outlines
 * and navy boxing shorts.
 */
function extractUnderDogCell(
  src: HTMLImageElement,
  sx: number,
  sy: number,
  sw: number,
  sh: number,
  workW = 148,
  outerTol = 30,
  interiorTol = 16,
  maskCorner?:
    | { rx0: number; ry0: number; rx1: number; ry1: number }
    | Array<{ rx0: number; ry0: number; rx1: number; ry1: number }>,
  smokyZones?: Array<{ rx0: number; ry0: number; rx1: number; ry1: number }>
): HTMLCanvasElement | null {
  if (typeof document === 'undefined' || !isDrawableImage(src)) return null;
  if (sw < 10 || sh < 10) return null;

  const pad = 2;
  const innerW = Math.max(40, Math.min(workW, sw));
  const innerH = Math.max(40, Math.round((sh / sw) * innerW));
  const w = innerW + pad * 2;
  const h = innerH + pad * 2;

  const natW = src.naturalWidth || src.width;
  const natH = src.naturalHeight || src.height;
  const csx = Math.max(0, Math.min(natW - 1, Math.round(sx)));
  const csy = Math.max(0, Math.min(natH - 1, Math.round(sy)));
  const csw = Math.max(1, Math.min(natW - csx, Math.round(sw)));
  const csh = Math.max(1, Math.min(natH - csy, Math.round(sh)));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.imageSmoothingEnabled = false;

  let imgData: ImageData;
  try {
    ctx.drawImage(src, csx, csy, csw, csh, pad, pad, innerW, innerH);
    imgData = ctx.getImageData(0, 0, w, h);
  } catch {
    return null;
  }

  const data = imgData.data;
  const masks = maskCorner
    ? Array.isArray(maskCorner)
      ? maskCorner
      : [maskCorner]
    : [];
  const isInsideMask = (px: number, py: number) => {
    for (const m of masks) {
      const mx0 = pad + Math.round(m.rx0 * innerW);
      const my0 = pad + Math.round(m.ry0 * innerH);
      const mx1 = pad + Math.round(m.rx1 * innerW);
      const my1 = pad + Math.round(m.ry1 * innerH);
      if (px >= mx0 && px < mx1 && py >= my0 && py < my1) return true;
    }
    return false;
  };

  // Sample consensus backdrop color across unmasked corners & border midpoints so a single
  // stray spark, rounded-corner shadow, or masked adjacent frame never corrupts bgRGB.
  const midX = pad + Math.floor(innerW * 0.5);
  const midY = pad + Math.floor(innerH * 0.5);
  const sampleCoords: Array<[number, number]> = [
    [pad, pad],
    [w - 1 - pad, pad],
    [pad, h - 1 - pad],
    [w - 1 - pad, h - 1 - pad],
    [Math.min(w - 1 - pad, pad + 3), Math.min(h - 1 - pad, pad + 3)],
    [Math.max(pad, w - 4 - pad), Math.min(h - 1 - pad, pad + 3)],
    [Math.min(w - 1 - pad, pad + 3), Math.max(pad, h - 4 - pad)],
    [Math.max(pad, w - 4 - pad), Math.max(pad, h - 4 - pad)],
    [midX, pad],
    [midX, h - 1 - pad],
    [pad, midY],
    [w - 1 - pad, midY],
  ];
  const candidates: Array<[number, number, number]> = [];
  for (const [sx0, sy0] of sampleCoords) {
    if (isInsideMask(sx0, sy0)) continue;
    const sp = (sy0 * w + sx0) * 4;
    const r = data[sp];
    const g = data[sp + 1];
    const b = data[sp + 2];
    if (r <= 16 && g <= 16 && b <= 20) continue;
    candidates.push([r, g, b]);
  }
  const sp0 = (pad * w + pad) * 4;
  let bgR = data[sp0];
  let bgG = data[sp0 + 1];
  let bgB = data[sp0 + 2];
  if (candidates.length > 0) {
    let bestIdx = 0;
    let bestScore = Infinity;
    for (let ci = 0; ci < candidates.length; ci++) {
      let score = 0;
      const [cr, cg, cb] = candidates[ci];
      for (let cj = 0; cj < candidates.length; cj++) {
        const dr = cr - candidates[cj][0];
        const dg = cg - candidates[cj][1];
        const db = cb - candidates[cj][2];
        score += Math.sqrt(dr * dr + dg * dg + db * db);
      }
      if (score < bestScore) {
        bestScore = score;
        bestIdx = ci;
      }
    }
    [bgR, bgG, bgB] = candidates[bestIdx];
  }

  // Optionally paint out tiny corner(s) where an adjacent frame grazes the box
  if (masks.length > 0) {
    for (const m of masks) {
      const mx0 = pad + Math.round(m.rx0 * innerW);
      const my0 = pad + Math.round(m.ry0 * innerH);
      const mx1 = pad + Math.round(m.rx1 * innerW);
      const my1 = pad + Math.round(m.ry1 * innerH);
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
    // Protect solid black pixel ink outlines
    if (r <= 16 && g <= 16 && b <= 20) return false;
    const dr = r - bgR;
    const dg = g - bgG;
    const db = b - bgB;
    return dr * dr + dg * dg + db * db <= outerTolSq;
  };

  const enqueueIfBg = (x: number, y: number) => {
    const idx = y * w + x;
    if (visited[idx]) return;
    if (isOuterBg(idx)) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    enqueueIfBg(x, 0);
    enqueueIfBg(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    enqueueIfBg(0, y);
    enqueueIfBg(w - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    removed[idx] = 1;
    data[idx * 4 + 3] = 0;
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) enqueueIfBg(x - 1, y);
    if (x < w - 1) enqueueIfBg(x + 1, y);
    if (y > 0) enqueueIfBg(x, y - 1);
    if (y < h - 1) enqueueIfBg(x, y + 1);
  }

  // Clear tightly matched enclosed interior pockets (between legs / under arms)
  if (interiorTol > 0) {
    for (let i = 0; i < total; i++) {
      if (removed[i]) continue;
      const p = i * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      if (r <= 16 && g <= 16 && b <= 20) continue;
      const dr = r - bgR;
      const dg = g - bgG;
      const db = b - bgB;
      if (dr * dr + dg * dg + db * db <= interiorTolSq) {
        removed[i] = 1;
        data[p + 3] = 0;
      }
    }
  } else {
    // Safe enclosed-pocket cleanup for sheets where interiorTol === 0 (e.g. Under Dog's blue trunks):
    // Only remove contiguous clusters of >= 8 exact-backdrop pixels (distance <= 7 from bgRGB),
    // then expand each confirmed pocket cleanly to the black ink outline. This wipes trapped
    // background triangles between legs / inside shockwave rings without touching shaded blue trunks.
    const exactTolSq = 49; // Euclidean distance <= 7
    const expandTolSq = Math.max(100, (outerTol - 6) * (outerTol - 6));
    const pocketSeen = new Uint8Array(total);
    const comp = new Int32Array(total);
    const expQueue = new Int32Array(total);

    for (let start = 0; start < total; start++) {
      if (removed[start] || pocketSeen[start]) continue;
      const sp = start * 4;
      const sr = data[sp];
      const sg = data[sp + 1];
      const sb = data[sp + 2];
      if (sr <= 16 && sg <= 16 && sb <= 20) continue;
      const sdr = sr - bgR;
      const sdg = sg - bgG;
      const sdb = sb - bgB;
      if (sdr * sdr + sdg * sdg + sdb * sdb > exactTolSq) continue;

      let cHead = 0;
      let cTail = 0;
      pocketSeen[start] = 1;
      comp[cTail++] = start;
      while (cHead < cTail) {
        const cur = comp[cHead++];
        const cx = cur % w;
        const cy = (cur - cx) / w;
        const tryPush = (nx: number, ny: number) => {
          const ni = ny * w + nx;
          if (removed[ni] || pocketSeen[ni]) return;
          const np = ni * 4;
          const nr = data[np];
          const ng = data[np + 1];
          const nb = data[np + 2];
          if (nr <= 16 && ng <= 16 && nb <= 20) return;
          const dr = nr - bgR;
          const dg = ng - bgG;
          const db = nb - bgB;
          if (dr * dr + dg * dg + db * db <= exactTolSq) {
            pocketSeen[ni] = 1;
            comp[cTail++] = ni;
          }
        };
        if (cx > 0) tryPush(cx - 1, cy);
        if (cx < w - 1) tryPush(cx + 1, cy);
        if (cy > 0) tryPush(cx, cy - 1);
        if (cy < h - 1) tryPush(cx, cy + 1);
      }

      if (cTail >= 8) {
        let eHead = 0;
        let eTail = 0;
        for (let k = 0; k < cTail; k++) {
          const idx = comp[k];
          removed[idx] = 1;
          data[idx * 4 + 3] = 0;
          expQueue[eTail++] = idx;
        }
        while (eHead < eTail) {
          const cur = expQueue[eHead++];
          const cx = cur % w;
          const cy = (cur - cx) / w;
          const tryExpand = (nx: number, ny: number) => {
            const ni = ny * w + nx;
            if (removed[ni]) return;
            const np = ni * 4;
            const nr = data[np];
            const ng = data[np + 1];
            const nb = data[np + 2];
            if (nr <= 24 && ng <= 24 && nb <= 28) return;
            const dr = nr - bgR;
            const dg = ng - bgG;
            const db = nb - bgB;
            if (dr * dr + dg * dg + db * db <= expandTolSq) {
              removed[ni] = 1;
              data[np + 3] = 0;
              expQueue[eTail++] = ni;
            }
          };
          if (cx > 0) tryExpand(cx - 1, cy);
          if (cx < w - 1) tryExpand(cx + 1, cy);
          if (cy > 0) tryExpand(cx, cy - 1);
          if (cy < h - 1) tryExpand(cx, cy + 1);
        }
      }
    }
  }

  // Trim 1px background anti-alias fringe bordering removed pixels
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
        if (r <= 20 && g <= 20 && b <= 24) continue;
        const dr = r - bgR;
        const dg = g - bgG;
        const db = b - bgB;
        if (dr * dr + dg * dg + db * db <= (outerTol - 4) * (outerTol - 4)) {
          data[p + 3] = 0;
        }
      }
    }
  }

  // Convert low-saturation smoky trails/ghost fists inside smokyZones into crisp translucent alpha
  if (smokyZones && smokyZones.length > 0) {
    for (const z of smokyZones) {
      const zx0 = pad + Math.round(z.rx0 * innerW);
      const zy0 = pad + Math.round(z.ry0 * innerH);
      const zx1 = pad + Math.round(z.rx1 * innerW);
      const zy1 = pad + Math.round(z.ry1 * innerH);
      for (let y = Math.max(pad, zy0); y < Math.min(h - pad, zy1); y++) {
        for (let x = Math.max(pad, zx0); x < Math.min(w - pad, zx1); x++) {
          const idx = y * w + x;
          if (removed[idx]) continue;
          const p = idx * 4;
          if (data[p + 3] === 0) continue;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          if (r <= 24 && g <= 24 && b <= 28) continue;
          const sat = Math.max(r, g, b) - Math.min(r, g, b);
          if (sat > 32) continue;
          const dist = Math.hypot(r - bgR, g - bgG, b - bgB);
          if (dist < 225) {
            const alpha = Math.max(
              34,
              Math.min(205, Math.round(((dist - 10) / 160) * 205))
            );
            data[p] = Math.min(245, r + 52);
            data[p + 1] = Math.min(248, g + 55);
            data[p + 2] = Math.min(255, b + 58);
            data[p + 3] = alpha;
          }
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
      if (data[(y * w + x) * 4 + 3] > 28) {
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

function extractUnderDogCrossSheet(
  img: HTMLImageElement
): Partial<UnderDogFrames> | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  const cell = (
    rx0: number,
    ry0: number,
    rx1: number,
    ry1: number,
    workW = 148,
    maskCorner?:
      | { rx0: number; ry0: number; rx1: number; ry1: number }
      | Array<{ rx0: number; ry0: number; rx1: number; ry1: number }>
  ) =>
    extractUnderDogCell(
      img,
      Math.round(rx0 * nw),
      Math.round(ry0 * nh),
      Math.round((rx1 - rx0) * nw),
      Math.round((ry1 - ry0) * nh),
      workW,
      22,
      0,
      maskCorner
    );

  return {
    idle0: cell(0.025, 0.140, 0.216, 0.945, 138),
    guard: cell(0.216, 0.080, 0.388, 0.945, 138, {
      rx0: 0.86,
      ry0: 0.78,
      rx1: 1.0,
      ry1: 1.0,
    }),
    rightCross: cell(0.368, 0.060, 0.730, 0.945, 196, [
      { rx0: 0.0, ry0: 0.30, rx1: 0.07, ry1: 0.96 },
      { rx0: 0.91, ry0: 0.70, rx1: 1.0, ry1: 1.0 },
    ]),
  };
}

function extractUnderDogKoSheet(
  img: HTMLImageElement
): Partial<UnderDogFrames> | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  const cell = (
    rx0: number,
    ry0: number,
    rx1: number,
    ry1: number,
    workW = 148,
    maskCorner?:
      | { rx0: number; ry0: number; rx1: number; ry1: number }
      | Array<{ rx0: number; ry0: number; rx1: number; ry1: number }>
  ) =>
    extractUnderDogCell(
      img,
      Math.round(rx0 * nw),
      Math.round(ry0 * nh),
      Math.round((rx1 - rx0) * nw),
      Math.round((ry1 - ry0) * nh),
      workW,
      28,
      0,
      maskCorner
    );

  return {
    victory: cell(0.100, 0.379, 0.292, 0.541, 138, {
      rx0: 0.76,
      ry0: 0.68,
      rx1: 1.0,
      ry1: 1.0,
    }),
    down: cell(0.250, 0.456, 0.504, 0.541, 170, [
      { rx0: 0.0, ry0: 0.0, rx1: 0.18, ry1: 0.44 },
      { rx0: 0.88, ry0: 0.0, rx1: 1.0, ry1: 0.64 },
    ]),
    kneel: cell(0.486, 0.398, 0.714, 0.541, 146, {
      rx0: 0.0,
      ry0: 0.68,
      rx1: 0.15,
      ry1: 1.0,
    }),
    stagger: cell(0.714, 0.379, 0.899, 0.541, 144),
  };
}

function extractUnderDogDodgeSheet(
  img: HTMLImageElement
): Partial<UnderDogFrames> | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  return {
    // Top-right crouched slip-dash frame with crisp speed lines and zero overlap
    dodge: extractUnderDogCell(
      img,
      Math.round(0.705 * nw),
      Math.round(0.015 * nh),
      Math.round((0.960 - 0.705) * nw),
      Math.round((0.312 - 0.015) * nh),
      158,
      26,
      0
    ),
  };
}

function extractUnderDogWalkSheet(
  img: HTMLImageElement
): Partial<UnderDogFrames> | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  const cell = (rx0: number, ry0: number, rx1: number, ry1: number) =>
    extractUnderDogCell(
      img,
      Math.round(rx0 * nw),
      Math.round(ry0 * nh),
      Math.round((rx1 - rx0) * nw),
      Math.round((ry1 - ry0) * nh),
      142,
      28,
      0
    );

  const w0 = cell(0.033, 0.344, 0.244, 0.513);
  const w1 = cell(0.249, 0.344, 0.482, 0.513);
  const w2 = cell(0.492, 0.344, 0.728, 0.513);
  const w3 = cell(0.736, 0.344, 0.967, 0.513);

  return {
    idle1: w1,
    walk0: w0,
    walk1: w1,
    walk2: w2,
    walk3: w3,
  };
}

function extractUnderDogJabSheet(
  img: HTMLImageElement
): Partial<UnderDogFrames> | null {
  if (typeof document === 'undefined' || !isDrawableImage(img)) return null;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  return {
    jab: extractUnderDogCell(
      img,
      Math.round(0.340 * nw),
      Math.round(0.295 * nh),
      Math.round((0.810 - 0.340) * nw),
      Math.round((0.535 - 0.295) * nh),
      172,
      28,
      0
    ),
  };
}

const loadedFighterGroups = new Set<string>();

const CORE_FIGHTER_SHEET_URLS = new Set<string>([
  // Essential combat, walk, hit, and KO sheets per fighter so every character
  // renders complete sprite animations immediately without popping frames in after being hit.
  UNDERDOG_READY_WALK_URL,
  UNDERDOG_GUARD_WALK_URL,
  UNDERDOG_CROSS_SHEET_URL,
  UNDERDOG_KO_SHEET_URL,
  UNDERDOG_DODGE_SHEET_URL,
  UNDERDOG_WALK_SHEET_URL,
  UNDERDOG_JAB_SHEET_URL,
  UNDERDOG_STRAIGHT_RIGHT_URL,
  UNDERDOG_HOOK_COMBO_URL,
  UNDERDOG_BODY_BLAST_SHEET1_URL,
  UNDERDOG_BODY_BLAST_SHEET2_URL,
  JOE_WALK_URL,
  JOE_GUARD_WALK_URL,
  HITMAN_MAIN_SHEET_URL,
  HITMAN_READY_WALK_URL,
  POP_MAN_SHEET_URL,
  POP_MAN_WALK_URL,
  SWEET_IDLE_URL,
  SWEET_GUARD_WALK_URL,
  GYPSY_WALK_SHEET_URL,
  GYPSY_CORE_SHEET_URL,
  BIG_G_WALK_URL,
  BIG_G_GUARD_WALK_URL,
  BIG_G_COMBAT_URL,
  GREATEST_WALK_URL,
  GREATEST_SHUFFLE_URL,
  GREATEST_CROSS_URL,
  CHAMP_WALK_URL,
  CHAMP_DAMAGE_KO_URL,
  CHAMP_DODGE_URL,
  CHAMP_BLOCK_URL,
  CHAMP_FREQ_PUNCH_URL,
  CHAMP_KO_PUNCH_URL,
  CHAMP_UPPERCUT_LEFT_URL,
  CHAMP_UPPERCUT_RIGHT_URL,
  MASK_UP_POSES_SHEET_URL,
  MASK_UP_WALK_SHEET_URL,
  MASK_UP_GUARD_WALK_URL,
  GHOST_BOXING_SHEET_URL,
  GHOST_3HIT_PUNCH_URL,
  GHOST_POSES_SHEET_URL,
  '/assets/sprites/ghost/walk0.png',
  '/assets/sprites/ghost/down.png',
  DRAGON_WALK_SHEET_URL,
  DRAGON_ACTION_SHEET_URL,
  DRAGON_DIZZY_URL,
  COACH_WALK_URL,
  COACH_GUARD_URL,
  COACH_JABS_URL,
  COACH_DUCK_OVERHAND_URL,
  COACH_KO_URL,
  WHITE_TIGER_WALK_URL,
  WHITE_TIGER_STAND_URL,
  WHITE_TIGER_GUARD_URL,
  WHITE_TIGER_PUNCHES_URL,
  WHITE_TIGER_POUNCE5_URL,
  WHITE_TIGER_CLAW_URL,
  WHITE_TIGER_RECOVERY_URL,
  CLOWN_BOXER_SHEET_URL,
  CLOWN_BOXER_RIDE_URL,
  CLOWN_BOXER_KNEEL_URL,
  CLOWN_BOXER_DOWN_URL,
  CLOWN_BOXER_POWER_RUSH_URL,
  '/assets/sprites/alley_dog/idle0.png',
  '/assets/sprites/alley_dog/idle1.png',
  '/assets/sprites/alley_dog/run0.png',
  '/assets/sprites/alley_dog/run1.png',
  '/assets/sprites/alley_dog/run2.png',
  '/assets/sprites/alley_dog/run3.png',
  '/assets/sprites/alley_dog/charge.png',
  '/assets/sprites/alley_dog/bite0.png',
  '/assets/sprites/alley_dog/bite1.png',
  '/assets/sprites/alley_dog/hit.png',
  '/assets/sprites/alley_dog/stagger.png',
  '/assets/sprites/alley_dog/dizzy.png',
  '/assets/sprites/alley_dog/down.png',
  '/assets/sprites/rottweiler/idle0.png',
  '/assets/sprites/rottweiler/idle1.png',
  '/assets/sprites/rottweiler/run0.png',
  '/assets/sprites/rottweiler/run1.png',
  '/assets/sprites/rottweiler/run2.png',
  '/assets/sprites/rottweiler/run3.png',
  '/assets/sprites/rottweiler/charge.png',
  '/assets/sprites/rottweiler/bite0.png',
  '/assets/sprites/rottweiler/bite1.png',
  '/assets/sprites/rottweiler/hit.png',
  '/assets/sprites/rottweiler/stagger.png',
  '/assets/sprites/rottweiler/dizzy.png',
  '/assets/sprites/rottweiler/down.png',
  CLOWN_TRIKE_SOURCE_URL,
  CLOWN_TRIKE_THROW_SOURCE_URL,
  '/assets/sprites/clown_trike/down.png',
  '/assets/sprites/brawler_alley/idle.png',
  '/assets/sprites/brawler_alley/run0.png',
  '/assets/sprites/brawler_alley/run1.png',
  '/assets/sprites/brawler_alley/run2.png',
  '/assets/sprites/brawler_alley/run3.png',
  '/assets/sprites/brawler_alley/jab.png',
  '/assets/sprites/brawler_alley/cross.png',
  '/assets/sprites/brawler_alley/hook.png',
  '/assets/sprites/brawler_alley/uppercut.png',
  '/assets/sprites/brawler_alley/guard.png',
  '/assets/sprites/brawler_alley/hit.png',
  '/assets/sprites/brawler_alley/stagger.png',
  '/assets/sprites/brawler_alley/kneel.png',
  '/assets/sprites/brawler_alley/down.png',
  '/assets/sprites/brawler_club/idle.png',
  '/assets/sprites/brawler_club/walk0.png',
  '/assets/sprites/brawler_club/walk1.png',
  '/assets/sprites/brawler_club/walk2.png',
  '/assets/sprites/brawler_club/walk3.png',
  '/assets/sprites/brawler_club/jab.png',
  '/assets/sprites/brawler_club/cross.png',
  '/assets/sprites/brawler_club/hook.png',
  '/assets/sprites/brawler_club/uppercut.png',
  '/assets/sprites/brawler_club/guard.png',
  '/assets/sprites/brawler_club/hit.png',
  '/assets/sprites/brawler_club/stagger.png',
  '/assets/sprites/brawler_club/kneel.png',
  '/assets/sprites/brawler_club/down.png',
  MONKEY_CORE_SHEET_URL,
  MONKEY_RUN_SHEET_URL,
  STREET_CLOWN_SHEET1_URL,
  STREET_CLOWN_SHEET2_URL,
  STREET_CLOWN_SHEET3_URL,
  STREET_BLACK_IDLE_URL,
  STREET_BLACK_WALK_URL,
  STREET_BLACK_COMBAT_URL,
  STREET_BLACK_KO_URL,
  STREET_BLACK_GUARD_POWER_URL,
  STREET_YELLOW_WALK_URL,
  STREET_YELLOW_COMBAT_URL,
  STREET_YELLOW_KO_URL,
  STREET_PURPLE_WALK_URL,
  STREET_PURPLE_ACTION_URL,
  SUBURBAN_BRAWLERS_SHEET_URL,
  RD3_BRICK_RUN_EMPTY_URL,
  RD3_BRICK_THROW_URL,
]);

interface ManagedFighterSheetEntry {
  url: string;
  group: string;
  img: HTMLImageElement;
  userOnLoad: ((this: GlobalEventHandlers, ev: Event) => unknown) | null;
  priority: 'core' | 'secondary';
  status: 'queued' | 'loading' | 'loaded' | 'idle';
  retries: number;
  nextRetryAt: number;
}

const fighterSheetRegistry = new Map<string, ManagedFighterSheetEntry>();
const coreSheetQueue: ManagedFighterSheetEntry[] = [];
const secondarySheetQueue: ManagedFighterSheetEntry[] = [];
const MAX_CONCURRENT_CORE_SHEETS = 12;
const MAX_CONCURRENT_SECONDARY_SHEETS = 8;
const MAX_FIGHTER_SHEET_RETRIES = 4;
const FIGHTER_SHEET_STALL_TIMEOUT_MS = 10000;
let inFlightCoreSheets = 0;
let inFlightSecondarySheets = 0;
let batchRegisteringSheets = false;
let secondaryPumpTimer: number | null = null;
let deferredStageFightersTimer: number | null = null;
let lastClownBoxerWarmupAt = 0;
let lastTwinGuardWarmupAt = 0;

// Time-sliced extraction queue prevents bursts of synchronous getImageData calls
// from freezing the loading animation or gameplay frames while draining core sheets rapidly.
interface PendingSpriteExtraction {
  entry: ManagedFighterSheetEntry;
  ev: Event;
}
const pendingCoreExtractions: PendingSpriteExtraction[] = [];
const pendingSecondaryExtractions: PendingSpriteExtraction[] = [];
let extractionRafScheduled = false;

function flushPendingSpriteExtractions(): void {
  extractionRafScheduled = false;
  const startMs = typeof performance !== 'undefined' ? performance.now() : 0;
  // Drain core extractions aggressively (~36ms budget) while loading screen is up,
  // and keep secondary background extractions tight (~7ms) so active gameplay stays locked at 60fps.
  let processed = 0;
  while (
    pendingCoreExtractions.length > 0 ||
    pendingSecondaryExtractions.length > 0
  ) {
    const isCore = pendingCoreExtractions.length > 0;
    const job = isCore
      ? pendingCoreExtractions.shift()!
      : pendingSecondaryExtractions.shift()!;
    try {
      job.entry.userOnLoad?.call(job.entry.img, job.ev);
    } catch {
      // Ignore individual frame extraction errors
    }
    job.entry.status = 'loaded';
    job.entry.nextRetryAt = 0;
    processed += 1;
    const budgetMs = isCore ? 36 : 7;
    const minItems = isCore ? 3 : 1;
    if (
      processed >= minItems &&
      typeof performance !== 'undefined' &&
      performance.now() - startMs >= budgetMs
    ) {
      break;
    }
  }
  if (
    pendingCoreExtractions.length > 0 ||
    pendingSecondaryExtractions.length > 0
  ) {
    scheduleSpriteExtractionFlush();
  }
}

function scheduleSpriteExtractionFlush(): void {
  if (extractionRafScheduled) return;
  extractionRafScheduled = true;
  if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
    window.requestAnimationFrame(flushPendingSpriteExtractions);
  } else {
    flushPendingSpriteExtractions();
  }
}

function enqueueSpriteExtraction(entry: ManagedFighterSheetEntry, ev: Event): void {
  if (!entry.userOnLoad) {
    entry.status = 'loaded';
    entry.nextRetryAt = 0;
    return;
  }
  if (entry.priority === 'core') {
    pendingCoreExtractions.push({ entry, ev });
  } else {
    pendingSecondaryExtractions.push({ entry, ev });
  }
  scheduleSpriteExtractionFlush();
}

function appendSheetRetryParam(url: string, retry: number): string {
  if (retry <= 0) return url;
  return url.includes('?') ? `${url}&r=${retry}` : `${url}?r=${retry}`;
}

function scheduleFighterSheetRetry(entry: ManagedFighterSheetEntry): void {
  entry.status = 'idle';
  entry.retries += 1;
  const delayMs = Math.min(1200, 260 * entry.retries);
  entry.nextRetryAt = Date.now() + delayMs;
  if (entry.retries <= MAX_FIGHTER_SHEET_RETRIES && typeof window !== 'undefined') {
    window.setTimeout(() => {
      if (entry.status !== 'idle') return;
      entry.status = 'queued';
      if (entry.priority === 'core') {
        coreSheetQueue.unshift(entry);
      } else {
        secondarySheetQueue.push(entry);
      }
      pumpFighterSheetQueue();
    }, delayMs + 25);
  }
}

function dispatchFighterSheet(entry: ManagedFighterSheetEntry): void {
  entry.status = 'loading';
  const isCore = entry.priority === 'core';
  if (isCore) {
    inFlightCoreSheets += 1;
  } else {
    inFlightSecondarySheets += 1;
  }

  let settled = false;
  let stallTimer: number | null = null;
  const releaseSlot = () => {
    if (settled) return false;
    settled = true;
    if (stallTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(stallTimer);
      stallTimer = null;
    }
    if (isCore) {
      inFlightCoreSheets = Math.max(0, inFlightCoreSheets - 1);
    } else {
      inFlightSecondarySheets = Math.max(0, inFlightSecondarySheets - 1);
    }
    return true;
  };

  if (typeof window !== 'undefined') {
    stallTimer = window.setTimeout(() => {
      if (!releaseSlot()) return;
      entry.img.onload = null;
      entry.img.onerror = null;
      scheduleFighterSheetRetry(entry);
      pumpFighterSheetQueue();
    }, FIGHTER_SHEET_STALL_TIMEOUT_MS);
  }

  entry.img.decoding = 'async';
  (entry.img as HTMLImageElement & { fetchPriority?: string }).fetchPriority =
    isCore ? 'high' : 'low';

  entry.img.onload = (ev) => {
    if (!releaseSlot()) return;
    if (isDrawableImage(entry.img)) {
      enqueueSpriteExtraction(entry, ev);
    } else {
      scheduleFighterSheetRetry(entry);
    }
    pumpFighterSheetQueue();
  };

  entry.img.onerror = () => {
    if (!releaseSlot()) return;
    scheduleFighterSheetRetry(entry);
    pumpFighterSheetQueue();
  };

  entry.img.src = appendSheetRetryParam(entry.url, entry.retries);
}

function pumpSecondaryFighterSheets(): void {
  secondaryPumpTimer = null;
  if (batchRegisteringSheets) return;
  // Wait only while queued core sheets are still waiting to start
  if (coreSheetQueue.length > 0) return;

  while (
    inFlightSecondarySheets < MAX_CONCURRENT_SECONDARY_SHEETS &&
    secondarySheetQueue.length > 0 &&
    coreSheetQueue.length === 0
  ) {
    const entry = secondarySheetQueue.shift()!;
    if (entry.status !== 'queued') continue;
    dispatchFighterSheet(entry);
  }
}

function pumpFighterSheetQueue(): void {
  if (batchRegisteringSheets) return;

  while (
    inFlightCoreSheets < MAX_CONCURRENT_CORE_SHEETS &&
    coreSheetQueue.length > 0
  ) {
    const entry = coreSheetQueue.shift()!;
    if (entry.status !== 'queued') continue;
    dispatchFighterSheet(entry);
  }

  if (
    coreSheetQueue.length === 0 &&
    secondarySheetQueue.length > 0 &&
    inFlightSecondarySheets < MAX_CONCURRENT_SECONDARY_SHEETS
  ) {
    if (typeof window !== 'undefined') {
      if (secondaryPumpTimer === null) {
        secondaryPumpTimer = window.setTimeout(pumpSecondaryFighterSheets, 8);
      }
    } else {
      pumpSecondaryFighterSheets();
    }
  }
}

function enqueueFighterSheet(
  img: HTMLImageElement,
  url: string,
  group: string,
  forcePriority?: 'core' | 'secondary'
): void {
  const existing = fighterSheetRegistry.get(url);
  if (existing) {
    if (existing.status === 'idle' && existing.nextRetryAt <= Date.now()) {
      existing.status = 'queued';
      if (existing.priority === 'core') {
        coreSheetQueue.unshift(existing);
      } else {
        secondarySheetQueue.push(existing);
      }
      pumpFighterSheetQueue();
    }
    return;
  }

  const priority: 'core' | 'secondary' =
    forcePriority ?? (CORE_FIGHTER_SHEET_URLS.has(url) ? 'core' : 'secondary');

  const entry: ManagedFighterSheetEntry = {
    url,
    group,
    img,
    userOnLoad: img.onload,
    priority,
    status: 'queued',
    retries: 0,
    nextRetryAt: 0,
  };
  fighterSheetRegistry.set(url, entry);

  if (priority === 'core') {
    coreSheetQueue.push(entry);
  } else {
    secondarySheetQueue.push(entry);
  }

  pumpFighterSheetQueue();
}

function prioritizeFighterGroups(groups: string[]): void {
  if (groups.length === 0) return;
  const targetSet = new Set(groups);
  const now = Date.now();

  // Re-queue any previously failed or stalled idle sheets for the active fighters
  for (const entry of fighterSheetRegistry.values()) {
    if (targetSet.has(entry.group) && entry.status === 'idle') {
      if (entry.retries > MAX_FIGHTER_SHEET_RETRIES) {
        entry.retries = 0;
        entry.nextRetryAt = 0;
      }
      if (entry.nextRetryAt <= now) {
        entry.status = 'queued';
        if (entry.priority === 'core') {
          coreSheetQueue.unshift(entry);
        } else {
          secondarySheetQueue.unshift(entry);
        }
      }
    }
  }

  // Move queued sheets for the active fighters to the very front of both queues
  if (coreSheetQueue.length > 1) {
    const front: ManagedFighterSheetEntry[] = [];
    const rest: ManagedFighterSheetEntry[] = [];
    for (const entry of coreSheetQueue) {
      if (targetSet.has(entry.group)) front.push(entry);
      else rest.push(entry);
    }
    coreSheetQueue.length = 0;
    coreSheetQueue.push(...front, ...rest);
  }

  if (secondarySheetQueue.length > 1) {
    const front: ManagedFighterSheetEntry[] = [];
    const rest: ManagedFighterSheetEntry[] = [];
    for (const entry of secondarySheetQueue) {
      if (targetSet.has(entry.group)) front.push(entry);
      else rest.push(entry);
    }
    secondarySheetQueue.length = 0;
    secondarySheetQueue.push(...front, ...rest);
  }

  pumpFighterSheetQueue();
}

const ALL_FIGHTER_GROUPS: readonly string[] = [
  'hero',
  'alley_dog',
  'rottweiler',
  'brawler_alley',
  'brick_thrower',
  'street_black',
  'street_yellow',
  'street_purple',
  'mask_up',
  'champ_joe',
  'monkey',
  'champ_stone',
  'rd3_brick',
  'ghost',
  'champ_hitman',
  'dragon',
  'champ_pacman',
  'brawler_club',
  'twin_guard',
  'champ_sugar',
  'clown_trike',
  'street_clown',
  'clown_boxer',
  'champ_gypsy',
  'suburban',
  'street_red',
  'coach',
  'champ_greatest',
  'white_tiger',
  'champ_champ',
];

function paletteToSpriteGroups(
  paletteId: FighterPaletteId | string,
  vsOnly = false
): string[] {
  if (
    paletteId === 'monkey_red' ||
    paletteId === 'monkey_blue' ||
    paletteId === 'monkey_gold' ||
    paletteId === 'monkey'
  ) {
    return ['monkey'];
  }
  if (
    paletteId === 'suburban_polo' ||
    paletteId === 'suburban_plaid' ||
    paletteId === 'suburban_grill' ||
    paletteId === 'suburban'
  ) {
    return ['suburban'];
  }
  if (paletteId === 'ghost') {
    return vsOnly ? ['ghost'] : ['ghost', 'rd3_brick'];
  }
  if (isProceduralBrawlerPalette(paletteId as FighterPaletteId)) {
    return ['street_clown'];
  }
  return [paletteId];
}

export function ensureFighterSpritesLoaded(
  paletteId: FighterPaletteId | string,
  vsOnly = false
): void {
  if (paletteId === 'champ_stone') {
    ensureStoneHandsSpritesLoaded();
  }
  const groups = paletteToSpriteGroups(paletteId, vsOnly);
  loadFighterGroups(groups);
  prioritizeFighterGroups(groups);
}

export function preloadVsFighters(
  playerPalette: FighterPaletteId,
  opponentPalette: FighterPaletteId
): void {
  ensurePowerWaterSpriteLoaded();
  ensureBoxingTapeSpriteLoaded();
  if (playerPalette === 'champ_stone' || opponentPalette === 'champ_stone') {
    ensureStoneHandsSpritesLoaded();
  }
  const vsGroups = [
    ...paletteToSpriteGroups(playerPalette, true),
    ...paletteToSpriteGroups(opponentPalette, true),
  ];
  loadFighterGroups(vsGroups);
  prioritizeFighterGroups(vsGroups);
}

export function isFighterCoreReady(paletteId: FighterPaletteId): boolean {
  switch (paletteId) {
    case 'hero':
      return Boolean(underDogFrames.readyWalk0 || underDogFrames.idle0);
    case 'champ_joe':
      return Boolean(smokinJoeFrames.walk0 || smokinJoeFrames.guardWalk0);
    case 'champ_stone':
      return Boolean(
        handsOfStoneFrames.walk0 || handsOfStoneFrames.guardWalk0
      );
    case 'champ_hitman':
      return Boolean(hitmanFrames.walk0 || hitmanFrames.idle0);
    case 'champ_pacman':
      return Boolean(popManFrames.idle || popManFrames.guard);
    case 'champ_sugar':
      return Boolean(
        sweetScienceFrames.idle || sweetScienceFrames.guardWalk0
      );
    case 'champ_gypsy':
      return Boolean(gypsyKingFrames.walk0 || gypsyKingFrames.neutral);
    case 'street_red':
      return Boolean(
        (bigGFrames.walk0 || bigGFrames.guardWalk0) &&
          (bigGFrames.jab || bigGFrames.cross || bigGFrames.block)
      );
    case 'champ_greatest':
      return Boolean(greatestFrames.walk0 || greatestFrames.shuf0);
    case 'champ_champ':
      return Boolean(champChampPunchFrames.walk0);
    case 'street_black':
      return Boolean(
        (streetBlackFrames.walk0 || streetBlackFrames.idle0) &&
          streetBlackFrames.jab &&
          streetBlackFrames.hit &&
          streetBlackFrames.down
      );
    case 'street_yellow':
      return Boolean(
        streetYellowFrames.walk0 &&
          streetYellowFrames.jab &&
          streetYellowFrames.hit &&
          streetYellowFrames.down
      );
    case 'street_purple':
      return Boolean(
        streetPurpleFrames.walk0 &&
          streetPurpleFrames.jab &&
          streetPurpleFrames.hit &&
          streetPurpleFrames.down
      );
    case 'alley_dog':
      return Boolean(
        dogManFrames.idle0 &&
          dogManFrames.run0 &&
          dogManFrames.bite1 &&
          dogManFrames.hit &&
          dogManFrames.down
      );
    case 'rottweiler':
      return Boolean(
        rottweilerFrames.idle0 &&
          rottweilerFrames.run0 &&
          rottweilerFrames.bite1 &&
          rottweilerFrames.hit &&
          rottweilerFrames.down
      );
    case 'clown_trike':
      return Boolean(clownTrikeWalkFrames[0] || clownTrikeCutout);
    case 'brawler_alley':
      return Boolean(
        brawlerAlleyFrames.idle &&
          brawlerAlleyFrames.run0 &&
          brawlerAlleyFrames.jab &&
          brawlerAlleyFrames.hit &&
          brawlerAlleyFrames.down
      );
    case 'brawler_dock':
    case 'brawler_carnie':
      return Boolean(streetClownFrames.walk0 || streetClownFrames.idle0);
    case 'brawler_club':
      return Boolean(
        brawlerClubFrames.idle &&
          brawlerClubFrames.walk0 &&
          brawlerClubFrames.jab &&
          brawlerClubFrames.hit &&
          brawlerClubFrames.down
      );
    case 'mask_up':
      return Boolean(maskUpFrames.idle0 && maskUpFrames.walk0);
    case 'ghost':
      return Boolean(ghostFrames.stance0);
    case 'dragon':
      return Boolean(dragonFrames.walk0 && dragonFrames.idle0);
    case 'coach':
      return Boolean(coachFrames.walk0 && coachFrames.guard0);
    case 'white_tiger':
      return Boolean(whiteTigerFrames.stand && whiteTigerFrames.walk0);
    case 'clown_boxer':
      return Boolean(
        (clownBoxerFrames.stance || clownBoxerFrames.roar) &&
          clownBoxerFrames.walk0 &&
          clownBoxerFrames.powerRush0 &&
          clownBoxerFrames.kneel &&
          clownBoxerFrames.down
      );
    case 'twin_guard':
      return Boolean(
        twinGuardFrames.idle &&
          twinGuardFrames.walk0 &&
          twinGuardFrames.rush0 &&
          twinGuardFrames.rush5
      );
    case 'monkey_red':
    case 'monkey_blue':
    case 'monkey_gold':
      return Boolean(monkeyFrames.guard || monkeyFrames.step || monkeyFrames.run0);
    case 'suburban_polo':
    case 'suburban_plaid':
    case 'suburban_grill':
      return Boolean(
        suburbanBrawlerFrames[paletteId].walk0 ||
          suburbanBrawlerFrames[paletteId].punch
      );
    default:
      return true;
  }
}

export function getStageCoreFighterPalettes(
  stageNumber: number
): FighterPaletteId[] {
  switch (stageNumber) {
    case 1:
      return [
        'hero',
        'alley_dog',
        'street_black',
        'street_purple',
        'street_yellow',
        'brawler_alley',
        'mask_up',
      ];
    case 2:
      return [
        'hero',
        'alley_dog',
        'street_black',
        'street_purple',
        'street_yellow',
        'brawler_dock',
      ];
    case 3:
      return [
        'hero',
        'alley_dog',
        'brawler_alley',
        'street_black',
        'street_purple',
        'street_yellow',
        'brawler_club',
        'ghost',
      ];
    case 4:
      return [
        'hero',
        'street_black',
        'street_purple',
        'street_yellow',
        'brawler_alley',
        'brawler_dock',
        'brawler_club',
        'dragon',
      ];
    case 5:
      return [
        'hero',
        'street_black',
        'street_purple',
        'street_yellow',
        'brawler_club',
        'brawler_dock',
        'twin_guard',
      ];
    case 6:
      return [
        'hero',
        'clown_trike',
        'brawler_carnie',
        'monkey_red',
        'street_purple',
        'street_black',
        'clown_boxer',
      ];
    case 7:
      return [
        'hero',
        'rottweiler',
        'street_yellow',
        'monkey_red',
        'street_black',
        'street_purple',
        'suburban_polo',
        'street_red',
      ];
    case 8:
      return [
        'hero',
        'street_black',
        'street_purple',
        'street_yellow',
        'brawler_alley',
        'brawler_dock',
        'coach',
      ];
    case 9:
      return [
        'hero',
        'rottweiler',
        'street_black',
        'street_purple',
        'street_yellow',
        'brawler_club',
        'monkey_red',
        'white_tiger',
      ];
    default:
      return ['hero', 'street_black'];
  }
}

export function getFighterGroupsLoadProgress(
  palettes: FighterPaletteId[],
  vsOnly = false
): { ready: boolean; loaded: number; total: number } {
  const unique = Array.from(new Set(palettes));
  const uniqueGroups = Array.from(
    new Set(unique.flatMap((pal) => paletteToSpriteGroups(pal, vsOnly)))
  );
  const groupSet = new Set(uniqueGroups);

  let total = 0;
  let loaded = 0;

  // Gate fight entry strictly on core startup sheets + isFighterCoreReady so 1v1
  // Champion/Versus fights never block on 60+ Under Dog super-move & secondary sheets.
  // Secondary frames stream right behind at the front of secondarySheetQueue.
  for (const entry of fighterSheetRegistry.values()) {
    if (!groupSet.has(entry.group)) continue;
    if (entry.priority !== 'core') continue;
    total += 1;
    if (
      entry.status === 'loaded' ||
      (entry.status === 'idle' && entry.retries > MAX_FIGHTER_SHEET_RETRIES)
    ) {
      loaded += 1;
    }
  }

  if (unique.includes('champ_stone')) {
    const stoneKeys: Array<keyof typeof stoneHandsSheetStates> = [
      'guardWalk',
      'walk',
      'jab',
      'damageKo',
    ];
    for (const key of stoneKeys) {
      total += 1;
      const st = stoneHandsSheetStates[key];
      if (st.status === 'loaded' || (st.status === 'idle' && st.retries > 4)) {
        loaded += 1;
      }
    }
  }

  // Always include core frame readiness for every requested fighter palette
  for (const pal of unique) {
    total += 1;
    if (isFighterCoreReady(pal)) {
      loaded += 1;
    }
  }

  if (total === 0) {
    return { ready: true, loaded: 1, total: 1 };
  }

  const allPalettesCoreReady = unique.every((pal) => isFighterCoreReady(pal));
  return {
    ready: loaded >= total && allPalettesCoreReady,
    loaded,
    total,
  };
}

export function areFightersReady(
  palettes: FighterPaletteId[],
  vsOnly = false
): boolean {
  const unique = Array.from(new Set(palettes));
  const uniqueGroups = Array.from(
    new Set(unique.flatMap((pal) => paletteToSpriteGroups(pal, vsOnly)))
  );
  // Only consider ready if every requested group has already been queued/loaded
  for (const g of uniqueGroups) {
    if (g === 'champ_stone') continue;
    if (!loadedFighterGroups.has(g)) return false;
  }
  return getFighterGroupsLoadProgress(unique, vsOnly).ready;
}

export function waitForFightersReady(
  palettes: FighterPaletteId[],
  onProgress?: (loaded: number, total: number) => void,
  timeoutMs = 18000,
  vsOnly = false
): Promise<void> {
  const unique = Array.from(new Set(palettes));
  const uniqueGroups = Array.from(
    new Set(unique.flatMap((pal) => paletteToSpriteGroups(pal, vsOnly)))
  );
  if (unique.includes('champ_stone')) {
    ensureStoneHandsSpritesLoaded();
  }
  loadFighterGroups(uniqueGroups);
  prioritizeFighterGroups(uniqueGroups);

  const initial = getFighterGroupsLoadProgress(unique, vsOnly);
  onProgress?.(initial.loaded, initial.total);
  if (initial.ready || typeof window === 'undefined') {
    return Promise.resolve();
  }

  return new Promise<void>((resolve) => {
    const start = Date.now();
    let ticks = 0;
    const timer = window.setInterval(() => {
      ticks += 1;
      if (ticks % 20 === 0) {
        if (unique.includes('champ_stone')) {
          ensureStoneHandsSpritesLoaded();
        }
        prioritizeFighterGroups(uniqueGroups);
      }
      const state = getFighterGroupsLoadProgress(unique, vsOnly);
      onProgress?.(state.loaded, state.total);
      if (state.ready || Date.now() - start >= timeoutMs) {
        window.clearInterval(timer);
        resolve();
      }
    }, 25);
  });
}

export function preloadStageFighters(stageNumber: number): void {
  ensurePowerWaterSpriteLoaded();
  ensureWoodCrateSpritesLoaded();
  ensureBoxingTapeSpriteLoaded();
  // Always prioritize Under Dog + every wave-1/street fighter on the stage; defer later sub-boss/boss slightly so first frame is fast
  const immediate: string[] = ['hero'];
  const deferred: string[] = [];

  switch (stageNumber) {
    case 1:
      immediate.push(
        'alley_dog',
        'brawler_alley',
        'brick_thrower',
        'street_black',
        'street_purple',
        'street_yellow',
        'street_clown',
        'mask_up'
      );
      deferred.push('champ_joe');
      break;
    case 2:
      immediate.push(
        'alley_dog',
        'street_black',
        'street_purple',
        'street_yellow',
        'street_clown',
        'monkey'
      );
      deferred.push('champ_stone');
      break;
    case 3:
      immediate.push(
        'alley_dog',
        'brawler_alley',
        'rd3_brick',
        'street_black',
        'street_purple',
        'street_yellow',
        'street_clown',
        'brawler_club',
        'ghost'
      );
      deferred.push('champ_hitman');
      break;
    case 4:
      immediate.push(
        'brawler_alley',
        'street_black',
        'street_purple',
        'street_yellow',
        'street_clown',
        'brawler_club',
        'dragon'
      );
      deferred.push('champ_pacman');
      break;
    case 5:
      immediate.push(
        'street_black',
        'street_purple',
        'street_yellow',
        'street_clown',
        'brawler_club',
        'twin_guard'
      );
      deferred.push('champ_sugar');
      break;
    case 6:
      immediate.push(
        'clown_trike',
        'street_clown',
        'monkey',
        'street_purple',
        'street_black',
        'clown_boxer'
      );
      deferred.push('champ_gypsy');
      break;
    case 7:
      immediate.push(
        'rottweiler',
        'street_yellow',
        'monkey',
        'street_black',
        'street_purple',
        'suburban',
        'street_red'
      );
      break;
    case 8:
      immediate.push(
        'brawler_alley',
        'street_black',
        'street_purple',
        'street_yellow',
        'street_clown',
        'coach'
      );
      deferred.push('champ_greatest');
      break;
    case 9:
      immediate.push(
        'rottweiler',
        'street_black',
        'street_purple',
        'street_yellow',
        'street_clown',
        'brawler_club',
        'monkey',
        'white_tiger'
      );
      deferred.push('champ_champ');
      break;
    default:
      immediate.push('street_black', 'champ_joe');
      break;
  }

  if (deferredStageFightersTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(deferredStageFightersTimer);
    deferredStageFightersTimer = null;
  }

  loadFighterGroups(immediate);
  prioritizeFighterGroups(immediate);
  if (deferred.length > 0) {
    if (typeof window !== 'undefined') {
      deferredStageFightersTimer = window.setTimeout(() => {
        deferredStageFightersTimer = null;
        loadFighterGroups(deferred);
      }, 600);
    } else {
      loadFighterGroups(deferred);
    }
  }
}

export function preloadFighterImages(): void {
  if (imagesPreloaded || typeof Image === 'undefined') return;
  imagesPreloaded = true;
  // Stagger loading in small batches when a modal requests the full roster so the browser never freezes
  if (typeof window !== 'undefined') {
    const batchSize = 2;
    for (let i = 0; i < ALL_FIGHTER_GROUPS.length; i += batchSize) {
      const batch = ALL_FIGHTER_GROUPS.slice(i, i + batchSize);
      const delayMs = Math.floor(i / batchSize) * 140;
      if (delayMs === 0) {
        loadFighterGroups(batch);
      } else {
        window.setTimeout(() => loadFighterGroups(batch), delayMs);
      }
    }
  } else {
    loadFighterGroups([...ALL_FIGHTER_GROUPS]);
  }
}

type StoneHandsSheetKey =
  | 'walk'
  | 'guardWalk'
  | 'jab'
  | 'slipCombo'
  | 'slideCombo'
  | 'damageKo'
  | 'dizzy'
  | 'victory';

interface StoneHandsSheetState {
  status: 'idle' | 'loading' | 'loaded';
  retries: number;
  nextRetryAt: number;
}

const stoneHandsSheetStates: Record<StoneHandsSheetKey, StoneHandsSheetState> = {
  walk: { status: 'idle', retries: 0, nextRetryAt: 0 },
  guardWalk: { status: 'idle', retries: 0, nextRetryAt: 0 },
  jab: { status: 'idle', retries: 0, nextRetryAt: 0 },
  slipCombo: { status: 'idle', retries: 0, nextRetryAt: 0 },
  slideCombo: { status: 'idle', retries: 0, nextRetryAt: 0 },
  damageKo: { status: 'idle', retries: 0, nextRetryAt: 0 },
  dizzy: { status: 'idle', retries: 0, nextRetryAt: 0 },
  victory: { status: 'idle', retries: 0, nextRetryAt: 0 },
};
let stoneHandsSecondaryScheduled = false;

function loadStoneHandsSheet(
  key: StoneHandsSheetKey,
  url: string,
  onExtract: (img: HTMLImageElement) => boolean
): void {
  if (typeof Image === 'undefined') return;
  const st = stoneHandsSheetStates[key];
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
        loadStoneHandsSheet(key, url, onExtract);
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

function loadStoneHandsJabSheet(): void {
  loadStoneHandsSheet('jab', STONE_JAB_URL, (stoneJabImg) => {
    const nw = stoneJabImg.naturalWidth;
    const nh = stoneJabImg.naturalHeight;
    const cell = (ry0: number, ry1: number) =>
      extractUnderDogCell(
        stoneJabImg,
        Math.round(0.17 * nw),
        Math.round(ry0 * nh),
        Math.round((0.86 - 0.17) * nw),
        Math.round((ry1 - ry0) * nh),
        164,
        28,
        16
      );
    handsOfStoneFrames.jab0 = cell(0.13, 0.48);
    handsOfStoneFrames.jab1 = cell(0.51, 0.88);
    return Boolean(handsOfStoneFrames.jab0 || handsOfStoneFrames.jab1);
  });
}

function loadStoneHandsSlipComboSheet(): void {
  loadStoneHandsSheet('slipCombo', STONE_SLIP_COMBO_URL, (stoneSlipComboImg) => {
    const nw = stoneSlipComboImg.naturalWidth;
    const nh = stoneSlipComboImg.naturalHeight;
    const cell = (
      rx0: number,
      ry0: number,
      rx1: number,
      ry1: number,
      workW = 164
    ) =>
      extractUnderDogCell(
        stoneSlipComboImg,
        Math.round(rx0 * nw),
        Math.round(ry0 * nh),
        Math.round((rx1 - rx0) * nw),
        Math.round((ry1 - ry0) * nh),
        workW,
        28,
        16
      );
    handsOfStoneFrames.slip0 = cell(0.24, 0.11, 0.74, 0.292, 160);
    handsOfStoneFrames.slip1 = cell(0.24, 0.312, 0.74, 0.504, 160);
    handsOfStoneFrames.bodyPunch = cell(0.24, 0.525, 0.78, 0.704, 168);
    handsOfStoneFrames.headPunch = cell(0.24, 0.718, 0.78, 0.908, 168);
    return Boolean(handsOfStoneFrames.bodyPunch || handsOfStoneFrames.headPunch);
  });
}

function loadStoneHandsSlideComboSheet(): void {
  loadStoneHandsSheet('slideCombo', STONE_SLIDE_COMBO_URL, (stoneSlideComboImg) => {
    const nw = stoneSlideComboImg.naturalWidth;
    const nh = stoneSlideComboImg.naturalHeight;
    const cell = (
      rx0: number,
      ry0: number,
      rx1: number,
      ry1: number,
      workW: number,
      maskCorner?: Array<{ rx0: number; ry0: number; rx1: number; ry1: number }>
    ) =>
      extractUnderDogCell(
        stoneSlideComboImg,
        Math.round(rx0 * nw),
        Math.round(ry0 * nh),
        Math.round((rx1 - rx0) * nw),
        Math.round((ry1 - ry0) * nh),
        workW,
        30,
        16,
        maskCorner
      );
    // 4-frame Sliding 2-Hit Go-To Combination (1080x2340 navy strip y=664..1271):
    // Frame 1: Coiled spring-loaded guard stance
    handsOfStoneFrames.slideCombo0 = cell(
      26 / 1080,
      845 / 2340,
      286 / 1080,
      1190 / 2340,
      144
    );
    // Frame 2: Rising fiery uppercut (Hit 1) — mask tiny bottom-right elbow/boot corner of Frame 3
    handsOfStoneFrames.slideCombo1 = cell(
      286 / 1080,
      735 / 2340,
      546 / 1080,
      1190 / 2340,
      168,
      [
        { rx0: 0.954, ry0: 0.42, rx1: 1, ry1: 1 },
        { rx0: 0.985, ry0: 0.332, rx1: 1, ry1: 1 },
      ]
    );
    // Frame 3: Cocked back right-arm transition — mask tiny top-left flame tip of Frame 2
    handsOfStoneFrames.slideCombo2 = cell(
      526 / 1080,
      820 / 2340,
      766 / 1080,
      1190 / 2340,
      148,
      [
        { rx0: 0, ry0: 0, rx1: 0.075, ry1: 0.205 },
        { rx0: 0, ry0: 0, rx1: 0.033, ry1: 0.314 },
      ]
    );
    // Frame 4: Crushing fiery digging body/gut smash with golden starburst (Hit 2)
    handsOfStoneFrames.slideCombo3 = cell(
      765 / 1080,
      840 / 2340,
      1,
      1190 / 2340,
      176
    );
    return Boolean(handsOfStoneFrames.slideCombo1 || handsOfStoneFrames.slideCombo3);
  });
}

function loadStoneHandsDamageKoSheet(): void {
  loadStoneHandsSheet('damageKo', STONE_DAMAGE_KO_URL, (stoneDamageKoImg) => {
    const nw = stoneDamageKoImg.naturalWidth;
    const nh = stoneDamageKoImg.naturalHeight;
    const cell = (
      rx0: number,
      ry0: number,
      rx1: number,
      ry1: number,
      workW = 160
    ) =>
      extractUnderDogCell(
        stoneDamageKoImg,
        Math.round(rx0 * nw),
        Math.round(ry0 * nh),
        Math.round((rx1 - rx0) * nw),
        Math.round((ry1 - ry0) * nh),
        workW,
        28,
        16
      );
    handsOfStoneFrames.down = cell(0.24, 0.125, 0.76, 0.352, 164);
    handsOfStoneFrames.kneel = cell(0.24, 0.37, 0.76, 0.625, 152);
    handsOfStoneFrames.hit = cell(0.24, 0.642, 0.76, 0.896, 160);
    return Boolean(handsOfStoneFrames.hit || handsOfStoneFrames.down);
  });
}

function loadStoneHandsDizzySheet(): void {
  loadStoneHandsSheet('dizzy', STONE_DIZZY_URL, (stoneDizzyImg) => {
    const nw = stoneDizzyImg.naturalWidth;
    const nh = stoneDizzyImg.naturalHeight;
    const cell = (
      rx0: number,
      ry0: number,
      rx1: number,
      ry1: number,
      workW: number
    ) =>
      extractUnderDogCell(
        stoneDizzyImg,
        Math.round(rx0 * nw),
        Math.round(ry0 * nh),
        Math.round((rx1 - rx0) * nw),
        Math.round((ry1 - ry0) * nh),
        workW,
        34,
        16
      );
    handsOfStoneFrames.dizzy0 = cell(0.366, 0.155, 0.634, 0.312, 136);
    handsOfStoneFrames.dizzy1 = cell(0.372, 0.334, 0.628, 0.491, 136);
    handsOfStoneFrames.dizzy2 = cell(0.37, 0.514, 0.63, 0.672, 136);
    handsOfStoneFrames.dizzy3 = cell(0.344, 0.695, 0.656, 0.852, 144);
    return Boolean(handsOfStoneFrames.dizzy0);
  });
}

function loadStoneHandsVictorySheet(): void {
  loadStoneHandsSheet('victory', STONE_VICTORY_URL, (stoneVictoryImg) => {
    const nw = stoneVictoryImg.naturalWidth;
    const nh = stoneVictoryImg.naturalHeight;
    handsOfStoneFrames.victory = extractUnderDogCell(
      stoneVictoryImg,
      Math.round(0.005 * nw),
      Math.round(0.242 * nh),
      Math.round((0.995 - 0.005) * nw),
      Math.round((0.761 - 0.242) * nh),
      160,
      28,
      16
    );
    return Boolean(handsOfStoneFrames.victory);
  });
}

function ensureStoneHandsSpritesLoaded(): void {
  if (typeof Image === 'undefined') return;

  // Priority 1 (Immediate): ONLY the 2 core stance/walk sheets so Stone Hands appears rapidly on mobile
  loadStoneHandsSheet('guardWalk', STONE_GUARD_WALK_URL, (stoneGuardWalkImg) => {
    const nw = stoneGuardWalkImg.naturalWidth;
    const nh = stoneGuardWalkImg.naturalHeight;
    const cell = (ry0: number, ry1: number) =>
      extractUnderDogCell(
        stoneGuardWalkImg,
        Math.round(0.3 * nw),
        Math.round(ry0 * nh),
        Math.round((0.7 - 0.3) * nw),
        Math.round((ry1 - ry0) * nh),
        140,
        28,
        16
      );
    handsOfStoneFrames.guardWalk0 = cell(0.1, 0.298);
    handsOfStoneFrames.guardWalk1 = cell(0.304, 0.504);
    handsOfStoneFrames.guardWalk2 = cell(0.508, 0.708);
    handsOfStoneFrames.guardWalk3 = cell(0.714, 0.91);
    return Boolean(handsOfStoneFrames.guardWalk0 || handsOfStoneFrames.guardWalk1);
  });

  loadStoneHandsSheet('walk', STONE_WALK_URL, (stoneWalkImg) => {
    const nw = stoneWalkImg.naturalWidth;
    const nh = stoneWalkImg.naturalHeight;
    const cell = (ry0: number, ry1: number) =>
      extractUnderDogCell(
        stoneWalkImg,
        Math.round(0.3 * nw),
        Math.round(ry0 * nh),
        Math.round((0.7 - 0.3) * nw),
        Math.round((ry1 - ry0) * nh),
        140,
        28,
        16
      );
    handsOfStoneFrames.walk0 = cell(0.1, 0.298);
    handsOfStoneFrames.walk1 = cell(0.304, 0.504);
    handsOfStoneFrames.walk2 = cell(0.508, 0.708);
    handsOfStoneFrames.walk3 = cell(0.714, 0.91);
    return Boolean(handsOfStoneFrames.walk0 || handsOfStoneFrames.walk1);
  });

  // Load all Stone Hands combat, special combo, hit/KO, dizzy, and victory sheets immediately in parallel
  if (!stoneHandsSecondaryScheduled) {
    stoneHandsSecondaryScheduled = true;
    loadStoneHandsJabSheet();
    loadStoneHandsSlipComboSheet();
    loadStoneHandsSlideComboSheet();
    loadStoneHandsDamageKoSheet();
    loadStoneHandsDizzySheet();
    loadStoneHandsVictorySheet();
  } else {
    // Recover any sheet that previously hit a network error once its cooldown expires
    if (stoneHandsSheetStates.jab.status === 'idle' && stoneHandsSheetStates.jab.retries > 0) {
      loadStoneHandsJabSheet();
    }
    if (stoneHandsSheetStates.slipCombo.status === 'idle' && stoneHandsSheetStates.slipCombo.retries > 0) {
      loadStoneHandsSlipComboSheet();
    }
    if (stoneHandsSheetStates.slideCombo.status === 'idle' && stoneHandsSheetStates.slideCombo.retries > 0) {
      loadStoneHandsSlideComboSheet();
    }
    if (stoneHandsSheetStates.damageKo.status === 'idle' && stoneHandsSheetStates.damageKo.retries > 0) {
      loadStoneHandsDamageKoSheet();
    }
    if (stoneHandsSheetStates.dizzy.status === 'idle' && stoneHandsSheetStates.dizzy.retries > 0) {
      loadStoneHandsDizzySheet();
    }
    if (stoneHandsSheetStates.victory.status === 'idle' && stoneHandsSheetStates.victory.retries > 0) {
      loadStoneHandsVictorySheet();
    }
  }

  // Pre-cut transparent PNGs: Stone Hands 4-frame impact/stagger & 4-frame victory celebration
  if (!stoneHandsNewPngsQueued) {
    stoneHandsNewPngsQueued = true;
    const loadStonePng = (
      url: string,
      assign: (c: HTMLCanvasElement) => void
    ) => {
      const img = new Image();
      img.onload = () => {
        try {
          if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
          const c = document.createElement('canvas');
          c.width = img.naturalWidth;
          c.height = img.naturalHeight;
          const cctx = c.getContext('2d');
          if (!cctx) return;
          cctx.drawImage(img, 0, 0);
          assign(c);
        } catch {
          // Ignore decode errors
        }
      };
      enqueueFighterSheet(img, url, 'champ_stone');
    };
    loadStonePng('/assets/sprites/champ_stone/hit_new.png', (c) => {
      handsOfStoneFrames.hitNew = c;
    });
    loadStonePng('/assets/sprites/champ_stone/stagger_new.png', (c) => {
      handsOfStoneFrames.staggerNew = c;
    });
    loadStonePng('/assets/sprites/champ_stone/dizzy_a.png', (c) => {
      handsOfStoneFrames.dizzyNewA = c;
    });
    loadStonePng('/assets/sprites/champ_stone/dizzy_b.png', (c) => {
      handsOfStoneFrames.dizzyNewB = c;
    });
    loadStonePng('/assets/sprites/champ_stone/victory0.png', (c) => {
      handsOfStoneFrames.victory0 = c;
    });
    loadStonePng('/assets/sprites/champ_stone/victory1.png', (c) => {
      handsOfStoneFrames.victory1 = c;
    });
    loadStonePng('/assets/sprites/champ_stone/victory2.png', (c) => {
      handsOfStoneFrames.victory2 = c;
    });
    loadStonePng('/assets/sprites/champ_stone/victory3.png', (c) => {
      handsOfStoneFrames.victory3 = c;
    });
  }
}
let stoneHandsNewPngsQueued = false;

function loadFighterGroups(groups: string[]): void {
  if (typeof Image === 'undefined') return;
  const toLoad = new Set<string>();
  for (const g of groups) {
    if (!loadedFighterGroups.has(g)) {
      loadedFighterGroups.add(g);
      toLoad.add(g);
    }
  }
  if (toLoad.size === 0) return;
  let activeGroup = '';
  const shouldLoad = (g: string) => {
    if (toLoad.has(g)) {
      activeGroup = g;
      return true;
    }
    return false;
  };
  batchRegisteringSheets = true;
  try {

  // Load Alley Dog (alley_dog) 13-frame green-and-gold trunks black boxer dog sprite set
  if (shouldLoad('alley_dog')) {
    const alleyDogAssetMap: Array<[keyof DogManFrames, string]> = [
      ['idle0', 'idle0'],
      ['idle1', 'idle1'],
      ['run0', 'run0'],
      ['run1', 'run1'],
      ['run2', 'run2'],
      ['run3', 'run3'],
      ['charge', 'charge'],
      ['bite0', 'bite0'],
      ['bite1', 'bite1'],
      ['hit', 'hit'],
      ['stagger', 'stagger'],
      ['dizzy', 'dizzy'],
      ['down', 'down'],
    ];
    for (const [key, file] of alleyDogAssetMap) {
      const img = new Image();
      img.onload = () => {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          dogManFrames[key] = img;
        }
      };
      enqueueFighterSheet(img, `/assets/sprites/alley_dog/${file}.png`, activeGroup);
    }
  }

  // Load Rottweiler Boxer Dog (rottweiler) 17-frame black-and-gold trunks guard dog sprite set
  if (shouldLoad('rottweiler')) {
    const rottweilerAssetMap: Array<[keyof RottweilerFrames, string]> = [
      ['idle0', 'idle0'],
      ['idle1', 'idle1'],
      ['ready', 'ready'],
      ['run0', 'run0'],
      ['run1', 'run1'],
      ['run2', 'run2'],
      ['charge', 'charge'],
      ['bite0', 'bite0'],
      ['bite1', 'bite1'],
      ['hit', 'hit'],
      ['stagger', 'stagger'],
      ['dizzy', 'dizzy'],
      ['fall', 'fall'],
      ['down', 'down'],
      ['getup0', 'getup0'],
      ['kneel', 'kneel'],
      ['stand', 'stand'],
    ];
    for (const [key, file] of rottweilerAssetMap) {
      const img = new Image();
      img.onload = () => {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          rottweilerFrames[key] = img;
        }
      };
      enqueueFighterSheet(img, `/assets/sprites/rottweiler/${file}.png`, activeGroup);
    }
  }

  // Load Stage 1 Brick Thrower sprites (run w/ brick, throw + brick projectile, run empty-handed)
  if (shouldLoad('brick_thrower')) {
  const btRunBrickImg = new Image();
  btRunBrickImg.onload = () => {
    try {
      const pair = extractPairedRunnerFrames(btRunBrickImg);
      if (pair.frameA) brickThrowerFrames.runBrickA = pair.frameA;
      if (pair.frameB) brickThrowerFrames.runBrickB = pair.frameB;
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(btRunBrickImg, BRICK_THROWER_RUN_BRICK_URL, activeGroup);

  const btThrowImg = new Image();
  btThrowImg.onload = () => {
    try {
      const res = extractSpritesFromSlateCard(btThrowImg, 45);
      if (!res) return;
      if (res.components.length >= 2) {
        const bySize = [...res.components].sort((a, b) => b.pixelCount - a.pixelCount);
        brickThrowerFrames.throwBody = bySize[0].canvas;
        const brickComp = bySize
          .slice(1)
          .find((c) => c.centerX > res.cardW * 0.62);
        if (brickComp) {
          brickThrowerFrames.brickSprite = brickComp.canvas;
          return;
        }
      }

      // If the brick's black outline grazes his extended fist, split cleanly along the valley before the red brick
      if (res.fullClean) {
        const fc = res.fullClean;
        const fctx = fc.getContext('2d');
        if (fctx && fc.width > 0 && fc.height > 0) {
          let fd: Uint8ClampedArray;
          try {
            fd = fctx.getImageData(0, 0, fc.width, fc.height).data;
          } catch {
            return;
          }
          const startX = Math.round(fc.width * 0.72);
          const endX = Math.round(fc.width * 0.8);
          let splitX = Math.round(fc.width * 0.77);
          let minCol = Number.POSITIVE_INFINITY;
          for (let x = startX; x <= endX; x++) {
            let cnt = 0;
            for (let y = 0; y < fc.height; y++) {
              if (fd[(y * fc.width + x) * 4 + 3] > 24) cnt++;
            }
            if (cnt < minCol) {
              minCol = cnt;
              splitX = x;
            }
          }

          const trimSub = (x0: number, x1: number): HTMLCanvasElement | null => {
            let minX = x1;
            let minY = fc.height;
            let maxX = x0;
            let maxY = 0;
            for (let y = 0; y < fc.height; y++) {
              for (let x = x0; x < x1; x++) {
                if (fd[(y * fc.width + x) * 4 + 3] > 24) {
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
            octx.drawImage(fc, minX, minY, tw, th, 0, 0, tw, th);
            return out;
          };

          const bodyCanvas = trimSub(0, splitX);
          const brickCanvas = trimSub(splitX, fc.width);
          if (bodyCanvas) brickThrowerFrames.throwBody = bodyCanvas;
          if (brickCanvas) brickThrowerFrames.brickSprite = brickCanvas;
        }
      } else if (res.components.length >= 1) {
        brickThrowerFrames.throwBody = res.components[0].canvas;
      }
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(btThrowImg, BRICK_THROWER_THROW_URL, activeGroup);

  const btRunEmptyImg = new Image();
  btRunEmptyImg.onload = () => {
    try {
      const pair = extractPairedRunnerFrames(btRunEmptyImg);
      if (pair.frameA) brickThrowerFrames.runEmptyA = pair.frameA;
      if (pair.frameB) brickThrowerFrames.runEmptyB = pair.frameB;
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(btRunEmptyImg, BRICK_THROWER_RUN_EMPTY_URL, activeGroup);
  }

  // Load Round 6 Tricycle Fire-Juggling Clown 4-step cycle & fireball throw sprites
  if (shouldLoad('clown_trike')) {
  const clownImg = new Image();
  clownImg.onload = () => {
    try {
      const nw = clownImg.naturalWidth;
      const nh = clownImg.naturalHeight;
      const bands: Array<[number, number]> = [
        [0.100, 0.295],
        [0.305, 0.498],
        [0.508, 0.702],
        [0.712, 0.905],
      ];
      for (let i = 0; i < bands.length; i++) {
        const [ry0, ry1] = bands[i];
        const frame = extractUnderDogCell(
          clownImg,
          Math.round(0.28 * nw),
          Math.round(ry0 * nh),
          Math.round((0.72 - 0.28) * nw),
          Math.round((ry1 - ry0) * nh),
          184,
          34,
          14
        );
        if (frame) {
          clownTrikeWalkFrames[i] = frame;
        }
      }
      if (clownTrikeWalkFrames[0]) {
        clownTrikeCutout = clownTrikeWalkFrames[0];
      }
    } catch {
      // Ignore extraction errors
    }
  };
  clownImg.onerror = () => {
    loadedFighterGroups.delete('clown_trike');
  };
  enqueueFighterSheet(clownImg, CLOWN_TRIKE_SOURCE_URL, activeGroup);

  const clownThrowImg = new Image();
  clownThrowImg.onload = () => {
    try {
      const nw = clownThrowImg.naturalWidth;
      const nh = clownThrowImg.naturalHeight;
      const throwFrame = extractUnderDogCell(
        clownThrowImg,
        Math.round(0.02 * nw),
        Math.round(0.256 * nh),
        Math.round((0.995 - 0.02) * nw),
        Math.round((0.744 - 0.256) * nh),
        220,
        34,
        14
      );
      if (throwFrame) {
        clownTrikeThrowCutout = throwFrame;
      }
      const fireballFrame = extractUnderDogCell(
        clownThrowImg,
        Math.round(0.735 * nw),
        Math.round(0.315 * nh),
        Math.round((0.995 - 0.735) * nw),
        Math.round((0.555 - 0.315) * nh),
        120,
        34,
        14
      );
      if (fireballFrame) {
        clownFireballCutout = fireballFrame;
      }
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(clownThrowImg, CLOWN_TRIKE_THROW_SOURCE_URL, activeGroup);

  const loadClownTrikePng = (
    url: string,
    assign: (canvas: HTMLCanvasElement) => void
  ) => {
    const img = new Image();
    img.onload = () => {
      try {
        if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const cctx = c.getContext('2d');
        if (!cctx) return;
        cctx.drawImage(img, 0, 0);
        assign(c);
      } catch {
        // Ignore decode errors
      }
    };
    enqueueFighterSheet(img, url, activeGroup);
  };
  loadClownTrikePng('/assets/sprites/clown_trike/hit.png', (c) => {
    clownTrikeHitCutout = c;
  });
  loadClownTrikePng('/assets/sprites/clown_trike/stagger.png', (c) => {
    clownTrikeStaggerCutout = c;
  });
  loadClownTrikePng('/assets/sprites/clown_trike/fall.png', (c) => {
    clownTrikeFallCutout = c;
  });
  loadClownTrikePng('/assets/sprites/clown_trike/down.png', (c) => {
    clownTrikeDownCutout = c;
  });
  }

  // Load Southside Scrappy (brawler_alley) 23-frame Bull Terrier boxer sprite set
  if (shouldLoad('brawler_alley')) {
    const scrappyAssetMap: Array<[keyof BrawlerAlleyFrames, string]> = [
      ['idle', 'idle'],
      ['ready', 'ready'],
      ['step', 'step'],
      ['run0', 'run0'],
      ['run1', 'run1'],
      ['run2', 'run2'],
      ['run3', 'run3'],
      ['jab', 'jab'],
      ['punchLeft', 'punch_left'],
      ['punchRight', 'punch_right'],
      ['uppercut', 'uppercut'],
      ['standBite0', 'stand_bite0'],
      ['standBite1', 'stand_bite1'],
      ['lungeStep', 'lunge_step'],
      ['lungeBite0', 'lunge_bite0'],
      ['lungeBite1', 'lunge_bite1'],
      ['guard', 'guard'],
      ['hit', 'hit'],
      ['dizzy', 'dizzy'],
      ['fall', 'fall'],
      ['down', 'down'],
      ['getup0', 'getup0'],
      ['kneel', 'kneel'],
    ];
    for (const [key, file] of scrappyAssetMap) {
      const img = new Image();
      img.onload = () => {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          brawlerAlleyFrames[key] = img;
        }
      };
      enqueueFighterSheet(img, `/assets/sprites/brawler_alley/${file}.png`, activeGroup);
    }
  }

  // Load White Club Street Brawler (brawler_club) 18-frame pixel-art sprite set
  if (shouldLoad('brawler_club')) {
    const clubAssetMap: Array<[keyof BrawlerClubFrames, string]> = [
      ['idle', 'idle'],
      ['ready', 'ready'],
      ['walk0', 'walk0'],
      ['walk1', 'walk1'],
      ['walk2', 'walk2'],
      ['walk3', 'walk3'],
      ['jab', 'jab'],
      ['jabFx', 'jab_fx'],
      ['cross', 'cross'],
      ['hook', 'hook'],
      ['bodyHook', 'body_hook'],
      ['straight', 'straight'],
      ['uppercut', 'uppercut'],
      ['guard', 'guard'],
      ['hit', 'hit'],
      ['down', 'down'],
      ['getup0', 'getup0'],
      ['kneel', 'kneel'],
    ];
    for (const [key, file] of clubAssetMap) {
      const img = new Image();
      img.onload = () => {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          brawlerClubFrames[key] = img;
        }
      };
      enqueueFighterSheet(img, `/assets/sprites/brawler_club/${file}.png`, activeGroup);
    }
  }

  // Load Round 5 Pre-Sweet Science Twin Security Guards sprites (outside Club Sweet Science)
  if (shouldLoad('twin_guard')) {
    const twinAssetMap: Array<[keyof TwinGuardFrames, string]> = [
      ['idle', 'idle'],
      ['step', 'step'],
      ['jab', 'jab'],
      ['cross', 'cross'],
      ['uppercut', 'uppercut'],
      ['guard', 'guard'],
      ['hit', 'hit'],
      ['kneelCombat', 'kneel_combat'],
      ['walk0', 'walk0'],
      ['walk1', 'walk1'],
      ['walk2', 'walk2'],
      ['walk3', 'walk3'],
      ['walk4', 'walk4'],
      ['walk5', 'walk5'],
      ['walk6', 'walk6'],
      ['walk7', 'walk7'],
      ['stagger', 'stagger'],
      ['fall', 'fall'],
      ['downSlam', 'down_slam'],
      ['downFlat', 'down_flat'],
      ['getup0', 'getup0'],
      ['kneel', 'kneel'],
      ['getup2', 'getup2'],
      ['ready', 'ready'],
      ['rush0', 'rush0'],
      ['rush1', 'rush1'],
      ['rush2', 'rush2'],
      ['rush3', 'rush3'],
      ['rush4', 'rush4'],
      ['rush5', 'rush5'],
      ['sprint0', 'sprint0'],
      ['sprint1', 'sprint1'],
      ['sprint2', 'sprint2'],
      ['sprint3', 'sprint3'],
      ['smash0', 'smash0'],
      ['smash1', 'smash1'],
      ['smash2', 'smash2'],
      ['smash3', 'smash3'],
      ['roll0', 'roll0'],
      ['roll1', 'roll1'],
      ['roll2', 'roll2'],
      ['roll3', 'roll3'],
      ['roll4', 'roll4'],
      ['roll5', 'roll5'],
      ['elbow0', 'elbow0'],
      ['elbow1', 'elbow1'],
      ['elbow2', 'elbow2'],
      ['elbow3', 'elbow3'],
      ['headbutt0', 'headbutt0'],
      ['headbutt1', 'headbutt1'],
      ['headbutt2', 'headbutt2'],
      ['headbutt3', 'headbutt3'],
      ['headbutt4', 'headbutt4'],
      ['headbutt5', 'headbutt5'],
      ['spin0', 'spin0'],
      ['spin1', 'spin1'],
      ['spin2', 'spin2'],
      ['spin3', 'spin3'],
    ];
    for (const [key, file] of twinAssetMap) {
      const img = new Image();
      img.onload = () => {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          twinGuardFrames[key] = img;
        }
      };
      enqueueFighterSheet(img, `/assets/sprites/twin_guard/${file}.png`, activeGroup);
    }
  }

  // Load Round 6 Pre-Gypsy King Stick-and-Move Tricycle Boxing Clown sprites
  if (shouldLoad('clown_boxer')) {
  const clownBoxerSheetImg = new Image();
  clownBoxerSheetImg.onload = () => {
    try {
      const extracted = extractClownBoxerSheet(clownBoxerSheetImg);
      if (extracted) {
        clownBoxerFrames.roar = extracted.roar;
        clownBoxerFrames.stance = extracted.stance;
        clownBoxerFrames.punch = extracted.punch;
        clownBoxerFrames.guard = extracted.guard;
      }
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(clownBoxerSheetImg, CLOWN_BOXER_SHEET_URL, activeGroup);

  const clownBoxerRideImg = new Image();
  clownBoxerRideImg.onload = () => {
    try {
      const nw = clownBoxerRideImg.naturalWidth;
      const nh = clownBoxerRideImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          clownBoxerRideImg,
          Math.round(0.31 * nw),
          Math.round(ry0 * nh),
          Math.round((0.69 - 0.31) * nw),
          Math.round((ry1 - ry0) * nh),
          172,
          28,
          14
        );
      clownBoxerFrames.walk0 = cell(0.100, 0.295);
      clownBoxerFrames.walk1 = cell(0.305, 0.498);
      clownBoxerFrames.walk2 = cell(0.508, 0.702);
      clownBoxerFrames.walk3 = cell(0.712, 0.905);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(clownBoxerRideImg, CLOWN_BOXER_RIDE_URL, activeGroup);

  const clownBoxerKneelImg = new Image();
  clownBoxerKneelImg.onload = () => {
    try {
      const extracted = extractClownBoxerSingle(clownBoxerKneelImg);
      if (extracted) clownBoxerFrames.kneel = extracted;
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(clownBoxerKneelImg, CLOWN_BOXER_KNEEL_URL, activeGroup);

  const clownBoxerDownImg = new Image();
  clownBoxerDownImg.onload = () => {
    try {
      const extracted = extractClownBoxerSingle(clownBoxerDownImg);
      if (extracted) clownBoxerFrames.down = extracted;
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(clownBoxerDownImg, CLOWN_BOXER_DOWN_URL, activeGroup);

  const clownBoxerPowerRushImg = new Image();
  clownBoxerPowerRushImg.onload = () => {
    try {
      const nw = clownBoxerPowerRushImg.naturalWidth;
      const nh = clownBoxerPowerRushImg.naturalHeight;
      const card = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number
      ) =>
        extractUnderDogCell(
          clownBoxerPowerRushImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          28,
          14
        );
      clownBoxerFrames.powerRush0 = card(0.348, 0.108, 0.652, 0.283, 180);
      clownBoxerFrames.powerRush1 = card(0.333, 0.314, 0.667, 0.488, 186);
      clownBoxerFrames.powerRush2 = card(0.303, 0.519, 0.697, 0.693, 194);
      clownBoxerFrames.powerRush3 = card(0.273, 0.724, 0.727, 0.898, 204);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(clownBoxerPowerRushImg, CLOWN_BOXER_POWER_RUSH_URL, activeGroup);

  const clownBoxerVictoryImg = new Image();
  clownBoxerVictoryImg.onload = () => {
    try {
      const nw = clownBoxerVictoryImg.naturalWidth;
      const nh = clownBoxerVictoryImg.naturalHeight;
      const card = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number
      ) =>
        extractUnderDogCell(
          clownBoxerVictoryImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          28,
          14
        );
      clownBoxerFrames.victory0 = card(0.358, 0.108, 0.642, 0.283, 160);
      clownBoxerFrames.victory1 = card(0.376, 0.314, 0.624, 0.488, 152);
      clownBoxerFrames.victory2 = card(0.358, 0.519, 0.642, 0.693, 164);
      clownBoxerFrames.victory3 = card(0.368, 0.724, 0.632, 0.898, 152);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(clownBoxerVictoryImg, CLOWN_BOXER_VICTORY_URL, activeGroup);

  const clownBoxerDizzyImg = new Image();
  clownBoxerDizzyImg.onload = () => {
    try {
      const nw = clownBoxerDizzyImg.naturalWidth;
      const nh = clownBoxerDizzyImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number
      ) =>
        extractUnderDogCell(
          clownBoxerDizzyImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          26,
          12
        );
      clownBoxerFrames.dizzy0 = cell(0.338, 0.106, 0.662, 0.288, 162);
      clownBoxerFrames.dizzy1 = cell(0.362, 0.312, 0.638, 0.491, 158);
      clownBoxerFrames.dizzy2 = cell(0.348, 0.515, 0.652, 0.697, 160);
      clownBoxerFrames.dizzy3 = cell(0.334, 0.726, 0.666, 0.896, 170);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(clownBoxerDizzyImg, CLOWN_BOXER_DIZZY_URL, activeGroup);

  const loadClownBoxerPng = (
    url: string,
    assign: (canvas: HTMLCanvasElement) => void
  ) => {
    const img = new Image();
    img.onload = () => {
      try {
        if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const cctx = c.getContext('2d');
        if (!cctx) return;
        cctx.drawImage(img, 0, 0);
        assign(c);
      } catch {
        // Ignore decode errors
      }
    };
    enqueueFighterSheet(img, url, activeGroup);
  };
  loadClownBoxerPng('/assets/sprites/clown_boxer/hit.png', (c) => {
    clownBoxerFrames.hit = c;
  });
  loadClownBoxerPng('/assets/sprites/clown_boxer/stagger.png', (c) => {
    clownBoxerFrames.stagger = c;
  });
  loadClownBoxerPng('/assets/sprites/clown_boxer/dizzy_a.png', (c) => {
    clownBoxerFrames.dizzyA = c;
  });
  loadClownBoxerPng('/assets/sprites/clown_boxer/dizzy_b.png', (c) => {
    clownBoxerFrames.dizzyB = c;
  });
  }

  // Load Round 4 Pop-Man 10-pose sprite sheet + fiery lunging straight punch
  if (shouldLoad('champ_pacman')) {
  const popManSheetImg = new Image();
  popManSheetImg.onload = () => {
    try {
      const extracted = extractPopManSheet(popManSheetImg);
      if (extracted) {
        if (extracted.idle) popManFrames.idle = extracted.idle;
        if (extracted.dodge) popManFrames.dodge = extracted.dodge;
        if (extracted.guard) popManFrames.guard = extracted.guard;
        if (extracted.jab) popManFrames.jab = extracted.jab;
        if (extracted.cross) popManFrames.cross = extracted.cross;
        if (extracted.uppercut) popManFrames.uppercut = extracted.uppercut;
        if (extracted.hit) popManFrames.hit = extracted.hit;
        if (extracted.stagger) popManFrames.stagger = extracted.stagger;
        if (extracted.down) popManFrames.down = extracted.down;
        if (extracted.kneel) popManFrames.kneel = extracted.kneel;
      }
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(popManSheetImg, POP_MAN_SHEET_URL, activeGroup);

  const popManStraightImg = new Image();
  popManStraightImg.onload = () => {
    try {
      const extracted = extractPopManStraight(popManStraightImg);
      if (extracted) popManFrames.straight = extracted;
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(popManStraightImg, POP_MAN_STRAIGHT_URL, activeGroup);

  const popManExtraImg = new Image();
  popManExtraImg.onload = () => {
    try {
      const nw = popManExtraImg.naturalWidth;
      const nh = popManExtraImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 152,
        maskCorner?:
          | { rx0: number; ry0: number; rx1: number; ry1: number }
          | Array<{ rx0: number; ry0: number; rx1: number; ry1: number }>
      ) =>
        extractUnderDogCell(
          popManExtraImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          28,
          14,
          maskCorner
        );
      popManFrames.extraGuard = cell(0.338, 0.095, 0.612, 0.253, 146, {
        rx0: 0.34,
        ry0: 0.94,
        rx1: 0.72,
        ry1: 1.0,
      });
      popManFrames.extraIdle = cell(0.352, 0.25, 0.612, 0.397, 144, [
        { rx0: 0.0, ry0: 0.0, rx1: 0.24, ry1: 0.06 },
        { rx0: 0.78, ry0: 0.0, rx1: 1.0, ry1: 0.06 },
      ]);
      popManFrames.extraHit = cell(0.308, 0.386, 0.722, 0.538, 162, [
        { rx0: 0.0, ry0: 0.0, rx1: 0.42, ry1: 0.13 },
        { rx0: 0.58, ry0: 0.95, rx1: 0.86, ry1: 1.0 },
      ]);
      popManFrames.extraStagger = cell(0.304, 0.531, 0.658, 0.668, 152, [
        { rx0: 0.0, ry0: 0.0, rx1: 0.46, ry1: 0.06 },
      ]);
      popManFrames.extraFall = cell(0.242, 0.664, 0.768, 0.784, 168, {
        rx0: 0.12,
        ry0: 0.0,
        rx1: 0.42,
        ry1: 0.07,
      });
      popManFrames.extraDown = cell(0.198, 0.788, 0.79, 0.904, 176);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(popManExtraImg, POP_MAN_EXTRA_POSES_URL, activeGroup);

  const popManPunchPopImg = new Image();
  popManPunchPopImg.onload = () => {
    try {
      const nw = popManPunchPopImg.naturalWidth;
      const nh = popManPunchPopImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractPopManDarkSlateCell(
          popManPunchPopImg,
          Math.round(0.14 * nw),
          Math.round(ry0 * nh),
          Math.round((0.82 - 0.14) * nw),
          Math.round((ry1 - ry0) * nh),
          204
        );
      popManFrames.punchPop0 = cell(0.102, 0.24);
      popManFrames.punchPop1 = cell(0.24, 0.376);
      popManFrames.punchPop2 = cell(0.376, 0.509);
      popManFrames.punchPop3 = cell(0.509, 0.64);
      popManFrames.punchPop4 = cell(0.64, 0.769);
      popManFrames.punchPop5 = cell(0.769, 0.903);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(popManPunchPopImg, POP_MAN_PUNCH_POP_URL, activeGroup);

  const popManWalkImg = new Image();
  popManWalkImg.onload = () => {
    try {
      const nw = popManWalkImg.naturalWidth;
      const nh = popManWalkImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          popManWalkImg,
          Math.round(0.35 * nw),
          Math.round(ry0 * nh),
          Math.round((0.65 - 0.35) * nw),
          Math.round((ry1 - ry0) * nh),
          164,
          32,
          16
        );
      popManFrames.walk0 = cell(0.104, 0.292);
      popManFrames.walk1 = cell(0.308, 0.496);
      // Frame 2 in the source walk sheet faces left — flip horizontally so all 4 frames march forward consistently
      const rawWalk2 = cell(0.512, 0.702);
      if (rawWalk2) {
        const flipped = document.createElement('canvas');
        flipped.width = rawWalk2.width;
        flipped.height = rawWalk2.height;
        const fctx = flipped.getContext('2d');
        if (fctx) {
          fctx.imageSmoothingEnabled = false;
          fctx.translate(flipped.width, 0);
          fctx.scale(-1, 1);
          fctx.drawImage(rawWalk2, 0, 0);
          popManFrames.walk2 = flipped;
        } else {
          popManFrames.walk2 = rawWalk2;
        }
      }
      popManFrames.walk3 = cell(0.718, 0.906);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(popManWalkImg, POP_MAN_WALK_URL, activeGroup);

  const popManVictoryImg = new Image();
  popManVictoryImg.onload = () => {
    try {
      const nw = popManVictoryImg.naturalWidth;
      const nh = popManVictoryImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          popManVictoryImg,
          Math.round(0.34 * nw),
          Math.round(ry0 * nh),
          Math.round((0.66 - 0.34) * nw),
          Math.round((ry1 - ry0) * nh),
          176,
          38,
          18
        );
      popManFrames.victory0 = cell(0.104, 0.292);
      popManFrames.victory1 = cell(0.306, 0.496);
      popManFrames.victory2 = cell(0.514, 0.702);
      popManFrames.victory3 = cell(0.718, 0.906);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(popManVictoryImg, POP_MAN_VICTORY_URL, activeGroup);

  const popManDizzyImg = new Image();
  popManDizzyImg.onload = () => {
    try {
      const nw = popManDizzyImg.naturalWidth;
      const nh = popManDizzyImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number
      ) =>
        extractUnderDogCell(
          popManDizzyImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          26,
          12
        );
      popManFrames.dizzy0 = cell(0.398, 0.107, 0.602, 0.287, 148);
      popManFrames.dizzy1 = cell(0.376, 0.312, 0.624, 0.492, 154);
      popManFrames.dizzy2 = cell(0.39, 0.517, 0.61, 0.697, 150);
      popManFrames.dizzy3 = cell(0.344, 0.722, 0.656, 0.902, 166);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(popManDizzyImg, POP_MAN_DIZZY_URL, activeGroup);

  // Pre-cut transparent PNGs: Pop-Man 4-frame tight walking block
  const loadPopManPng = (
    url: string,
    assign: (c: HTMLCanvasElement) => void
  ) => {
    const img = new Image();
    img.onload = () => {
      try {
        if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const cctx = c.getContext('2d');
        if (!cctx) return;
        cctx.drawImage(img, 0, 0);
        assign(c);
      } catch {
        // Ignore decode errors
      }
    };
    enqueueFighterSheet(img, url, activeGroup);
  };
  loadPopManPng('/assets/sprites/champ_popman/guard_walk0.png', (c) => {
    popManFrames.guardWalk0 = c;
  });
  loadPopManPng('/assets/sprites/champ_popman/guard_walk1.png', (c) => {
    popManFrames.guardWalk1 = c;
  });
  loadPopManPng('/assets/sprites/champ_popman/guard_walk2.png', (c) => {
    popManFrames.guardWalk2 = c;
  });
  loadPopManPng('/assets/sprites/champ_popman/guard_walk3.png', (c) => {
    popManFrames.guardWalk3 = c;
  });
  }

  // Load Monkey Street Fighter 4 sprite sheets (Aerial Double-Fist Leap Slam, 5-frame Sprint, Core Boxing, Double-Fist Starburst)
  if (shouldLoad('monkey')) {
  const monkeySlamImg = new Image();
  monkeySlamImg.onload = () => {
    try {
      const nw = monkeySlamImg.naturalWidth;
      const nh = monkeySlamImg.naturalHeight;
      const cell = (rx0: number, ry0: number, rx1: number, ry1: number, workW = 164) =>
        extractMonkeySteelBlueCell(
          monkeySlamImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW
        );
      monkeyFrames.jumpLeap = cell(0.24, 0.105, 0.78, 0.358, 160);
      monkeyFrames.jumpDive = cell(0.22, 0.374, 0.75, 0.63, 160);
      monkeyFrames.jumpSlam = cell(0.07, 0.648, 0.96, 0.91, 210);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(monkeySlamImg, MONKEY_SLAM_SHEET_URL, activeGroup);

  const monkeyRunImg = new Image();
  monkeyRunImg.onload = () => {
    try {
      const nw = monkeyRunImg.naturalWidth;
      const nh = monkeyRunImg.naturalHeight;
      const cell = (rx0: number, ry0: number, rx1: number, ry1: number) =>
        extractMonkeySteelBlueCell(
          monkeyRunImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          164
        );
      monkeyFrames.run0 = cell(0.16, 0.1, 0.78, 0.278);
      monkeyFrames.run1 = cell(0.16, 0.279, 0.78, 0.436);
      monkeyFrames.run2 = cell(0.22, 0.437, 0.76, 0.578);
      monkeyFrames.run3 = cell(0.18, 0.579, 0.76, 0.722);
      monkeyFrames.run4 = cell(0.14, 0.724, 0.78, 0.9);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(monkeyRunImg, MONKEY_RUN_SHEET_URL, activeGroup);

  const monkeyCoreImg = new Image();
  monkeyCoreImg.onload = () => {
    try {
      const nw = monkeyCoreImg.naturalWidth;
      const nh = monkeyCoreImg.naturalHeight;
      const cell = (rx0: number, ry0: number, rx1: number, ry1: number) =>
        extractMonkeySteelBlueCell(
          monkeyCoreImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          156
        );
      monkeyFrames.guard = cell(0.28, 0.105, 0.72, 0.355);
      monkeyFrames.step = cell(0.22, 0.378, 0.76, 0.625);
      monkeyFrames.jab = cell(0.22, 0.648, 0.79, 0.895);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(monkeyCoreImg, MONKEY_CORE_SHEET_URL, activeGroup);

  const monkeyPunchImg = new Image();
  monkeyPunchImg.onload = () => {
    try {
      const nw = monkeyPunchImg.naturalWidth;
      const nh = monkeyPunchImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 168,
        maskCorner?: { rx0: number; ry0: number; rx1: number; ry1: number }
      ) =>
        extractMonkeySteelBlueCell(
          monkeyPunchImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          maskCorner
        );
      monkeyFrames.jabExt = cell(0.26, 0.16, 0.78, 0.352, 160);
      monkeyFrames.punchImpact = cell(0.22, 0.368, 0.83, 0.551, 174, {
        rx0: 0.62,
        ry0: 0.94,
        rx1: 1.0,
        ry1: 1.0,
      });
      monkeyFrames.doubleFist = cell(0.2, 0.548, 0.84, 0.782, 184, {
        rx0: 0.0,
        ry0: 0.0,
        rx1: 0.44,
        ry1: 0.08,
      });
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(monkeyPunchImg, MONKEY_PUNCH_SHEET_URL, activeGroup);

  const monkeyKoGetupImg = new Image();
  monkeyKoGetupImg.onload = () => {
    try {
      const nw = monkeyKoGetupImg.naturalWidth;
      const nh = monkeyKoGetupImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 184
      ) =>
        extractMonkeySteelBlueCell(
          monkeyKoGetupImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW
        );
      monkeyFrames.down = cell(0.19, 0.08, 0.81, 0.33, 210);
      monkeyFrames.kneel = cell(0.26, 0.34, 0.74, 0.65, 176);
      monkeyFrames.getup = cell(0.25, 0.66, 0.74, 0.99, 176);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(monkeyKoGetupImg, MONKEY_KO_GETUP_SHEET_URL, activeGroup);
  }

  // Load Round 4 Pre-Pop-Man Gym Heavyweight "The Dragon" walk + action sprite sheets
  if (shouldLoad('dragon')) {
  const dragonWalkImg = new Image();
  dragonWalkImg.onload = () => {
    try {
      const extracted = extractDragonWalkSheet(dragonWalkImg);
      if (extracted) {
        if (extracted.walk0) dragonFrames.walk0 = extracted.walk0;
        if (extracted.walk1) dragonFrames.walk1 = extracted.walk1;
        if (extracted.walk2) dragonFrames.walk2 = extracted.walk2;
        if (extracted.walk3) dragonFrames.walk3 = extracted.walk3;
      }
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(dragonWalkImg, DRAGON_WALK_SHEET_URL, activeGroup);

  const dragonActionImg = new Image();
  dragonActionImg.onload = () => {
    try {
      const extracted = extractDragonActionSheet(dragonActionImg);
      if (extracted) {
        if (extracted.idle0) dragonFrames.idle0 = extracted.idle0;
        if (extracted.idle1) dragonFrames.idle1 = extracted.idle1;
        if (extracted.guard) dragonFrames.guard = extracted.guard;
        if (extracted.dodge) dragonFrames.dodge = extracted.dodge;
        if (extracted.jab) dragonFrames.jab = extracted.jab;
        if (extracted.cross) dragonFrames.cross = extracted.cross;
        if (extracted.hook) dragonFrames.hook = extracted.hook;
        if (extracted.uppercut) dragonFrames.uppercut = extracted.uppercut;
        if (extracted.straight) dragonFrames.straight = extracted.straight;
        if (extracted.hit) dragonFrames.hit = extracted.hit;
        if (extracted.stagger) dragonFrames.stagger = extracted.stagger;
        if (extracted.kneel) dragonFrames.kneel = extracted.kneel;
        if (extracted.down) dragonFrames.down = extracted.down;
        if (extracted.victory) dragonFrames.victory = extracted.victory;
      }
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(dragonActionImg, DRAGON_ACTION_SHEET_URL, activeGroup);

  const dragonDizzyImg = new Image();
  dragonDizzyImg.onload = () => {
    try {
      const nw = dragonDizzyImg.naturalWidth;
      const nh = dragonDizzyImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number
      ) =>
        extractUnderDogCell(
          dragonDizzyImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          36,
          18
        );
      dragonFrames.dizzy0 = cell(0.28, 0.095, 0.72, 0.292, 160);
      const rawDizzy1 = cell(0.26, 0.302, 0.7, 0.498, 160);
      if (rawDizzy1) {
        const flipped = document.createElement('canvas');
        flipped.width = rawDizzy1.width;
        flipped.height = rawDizzy1.height;
        const fctx = flipped.getContext('2d');
        if (fctx) {
          fctx.imageSmoothingEnabled = false;
          fctx.translate(flipped.width, 0);
          fctx.scale(-1, 1);
          fctx.drawImage(rawDizzy1, 0, 0);
          dragonFrames.dizzy1 = flipped;
        } else {
          dragonFrames.dizzy1 = rawDizzy1;
        }
      }
      dragonFrames.dizzy2 = cell(0.28, 0.508, 0.72, 0.704, 160);
      dragonFrames.dizzy3 = cell(0.26, 0.714, 0.74, 0.906, 172);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(dragonDizzyImg, DRAGON_DIZZY_URL, activeGroup);

  const loadDragonPng = (
    url: string,
    assign: (canvas: HTMLCanvasElement) => void
  ) => {
    const img = new Image();
    img.onload = () => {
      try {
        if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const cctx = c.getContext('2d');
        if (!cctx) return;
        cctx.drawImage(img, 0, 0);
        assign(c);
      } catch {
        // Ignore decode errors
      }
    };
    enqueueFighterSheet(img, url, activeGroup);
  };
  loadDragonPng('/assets/sprites/dragon/victory0.png', (c) => {
    dragonFrames.victory0 = c;
  });
  loadDragonPng('/assets/sprites/dragon/victory1.png', (c) => {
    dragonFrames.victory1 = c;
  });
  loadDragonPng('/assets/sprites/dragon/victory2.png', (c) => {
    dragonFrames.victory2 = c;
  });
  loadDragonPng('/assets/sprites/dragon/victory3.png', (c) => {
    dragonFrames.victory3 = c;
  });
  }

  // Load Street Boxing Clown sprite sheets for all procedural street boxer waves
  if (shouldLoad('street_clown')) {
  const streetClownImg1 = new Image();
  streetClownImg1.onload = () => {
    try {
      const extracted = extractStreetClownSheet1(streetClownImg1);
      if (extracted) {
        if (extracted.jab) streetClownFrames.jab = extracted.jab;
        if (extracted.dodge) streetClownFrames.dodge = extracted.dodge;
        if (extracted.down) streetClownFrames.down = extracted.down;
        if (extracted.kneel) streetClownFrames.kneel = extracted.kneel;
        if (extracted.victory) streetClownFrames.victory = extracted.victory;
      }
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(streetClownImg1, STREET_CLOWN_SHEET1_URL, activeGroup);

  const streetClownImg2 = new Image();
  streetClownImg2.onload = () => {
    try {
      const extracted = extractStreetClownSheet2(streetClownImg2);
      if (extracted) {
        if (extracted.hit) streetClownFrames.hit = extracted.hit;
        if (extracted.hook) streetClownFrames.hook = extracted.hook;
        if (extracted.guard) streetClownFrames.guard = extracted.guard;
      }
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(streetClownImg2, STREET_CLOWN_SHEET2_URL, activeGroup);

  const streetClownImg3 = new Image();
  streetClownImg3.onload = () => {
    try {
      const extracted = extractStreetClownSheet3(streetClownImg3);
      if (extracted) {
        if (extracted.idle0) streetClownFrames.idle0 = extracted.idle0;
        if (extracted.idle1) streetClownFrames.idle1 = extracted.idle1;
        if (extracted.walk0) streetClownFrames.walk0 = extracted.walk0;
        if (extracted.walk1) streetClownFrames.walk1 = extracted.walk1;
        if (extracted.walk2) streetClownFrames.walk2 = extracted.walk2;
        if (extracted.walk3) streetClownFrames.walk3 = extracted.walk3;
      }
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(streetClownImg3, STREET_CLOWN_SHEET3_URL, activeGroup);
  }

  // Load Street Brawler Black (street_black) complete 5-sheet custom pixel-art sprite set
  if (shouldLoad('street_black')) {
  const sbIdleImg = new Image();
  sbIdleImg.onload = () => {
    try {
      const nw = sbIdleImg.naturalWidth;
      const nh = sbIdleImg.naturalHeight;
      streetBlackFrames.idle0 = extractUnderDogCell(
        sbIdleImg,
        Math.round(0.065 * nw),
        Math.round(0.237 * nh),
        Math.round((0.955 - 0.065) * nw),
        Math.round((0.778 - 0.237) * nh),
        160,
        32,
        18
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(sbIdleImg, STREET_BLACK_IDLE_URL, activeGroup);

  const sbCombatImg = new Image();
  sbCombatImg.onload = () => {
    try {
      const nw = sbCombatImg.naturalWidth;
      const nh = sbCombatImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 168
      ) =>
        extractUnderDogCell(
          sbCombatImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          32,
          18
        );
      streetBlackFrames.cocked = cell(0.377, 0.109, 0.623, 0.284, 152);
      streetBlackFrames.jab = cell(0.333, 0.314, 0.664, 0.489, 178);
      streetBlackFrames.cross = cell(0.316, 0.521, 0.684, 0.692, 186);
      streetBlackFrames.straight = cell(0.358, 0.724, 0.639, 0.899, 178);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(sbCombatImg, STREET_BLACK_COMBAT_URL, activeGroup);

  const sbKoImg = new Image();
  sbKoImg.onload = () => {
    try {
      const nw = sbKoImg.naturalWidth;
      const nh = sbKoImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 176
      ) =>
        extractUnderDogCell(
          sbKoImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          32,
          18
        );
      streetBlackFrames.hit = cell(0.363, 0.115, 0.642, 0.282, 168);
      streetBlackFrames.stagger = cell(0.299, 0.320, 0.698, 0.486, 196);
      streetBlackFrames.down = cell(0.296, 0.519, 0.700, 0.694, 200);
      streetBlackFrames.kneel = cell(0.369, 0.726, 0.628, 0.897, 158);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(sbKoImg, STREET_BLACK_KO_URL, activeGroup);

  const sbWalkImg = new Image();
  sbWalkImg.onload = () => {
    try {
      const nw = sbWalkImg.naturalWidth;
      const nh = sbWalkImg.naturalHeight;
      const cell = (rx0: number, ry0: number, rx1: number, ry1: number) =>
        extractUnderDogCell(
          sbWalkImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          148,
          32,
          18
        );
      streetBlackFrames.walk0 = cell(0.394, 0.109, 0.603, 0.284);
      streetBlackFrames.walk1 = cell(0.377, 0.314, 0.623, 0.489);
      streetBlackFrames.walk2 = cell(0.380, 0.519, 0.620, 0.694);
      streetBlackFrames.walk3 = cell(0.380, 0.725, 0.617, 0.897);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(sbWalkImg, STREET_BLACK_WALK_URL, activeGroup);

  const sbGuardPowerImg = new Image();
  sbGuardPowerImg.onload = () => {
    try {
      const nw = sbGuardPowerImg.naturalWidth;
      const nh = sbGuardPowerImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 176
      ) =>
        extractUnderDogCell(
          sbGuardPowerImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          32,
          18
        );
      streetBlackFrames.guard = cell(0.397, 0.109, 0.600, 0.284, 148);
      streetBlackFrames.hook = cell(0.313, 0.314, 0.686, 0.489, 188);
      streetBlackFrames.heavyStraight = cell(0.344, 0.519, 0.656, 0.694, 184);
      const upVic = cell(0.411, 0.724, 0.586, 0.899, 152);
      streetBlackFrames.uppercut = upVic;
      streetBlackFrames.victory = upVic;
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(sbGuardPowerImg, STREET_BLACK_GUARD_POWER_URL, activeGroup);
  }

  // Load Street Brawler Yellow / Purple helper
  const loadEliteBrawlerSheets = (
    target: EliteBrawlerFrames,
    walkUrl: string,
    combatUrl: string,
    koUrl: string,
    walkBoxes: Array<[number, number, number, number]>,
    combatBoxes: Array<[number, number, number, number, number]>,
    koBoxes: Array<[number, number, number, number, number]>
  ) => {
    const walkImg = new Image();
    walkImg.onload = () => {
      try {
        const nw = walkImg.naturalWidth;
        const nh = walkImg.naturalHeight;
        const cut = (b: [number, number, number, number]) =>
          extractUnderDogCell(
            walkImg,
            Math.round(b[0] * nw),
            Math.round(b[1] * nh),
            Math.round((b[2] - b[0]) * nw),
            Math.round((b[3] - b[1]) * nh),
            152,
            34,
            18
          );
        target.walk0 = cut(walkBoxes[0]);
        target.walk1 = cut(walkBoxes[1]);
        target.walk2 = cut(walkBoxes[2]);
        target.walk3 = cut(walkBoxes[3]);
      } catch {
        // Ignore extraction errors
      }
    };
    enqueueFighterSheet(walkImg, walkUrl, activeGroup);

    const combatImg = new Image();
    combatImg.onload = () => {
      try {
        const nw = combatImg.naturalWidth;
        const nh = combatImg.naturalHeight;
        const cut = (b: [number, number, number, number, number]) =>
          extractUnderDogCell(
            combatImg,
            Math.round(b[0] * nw),
            Math.round(b[1] * nh),
            Math.round((b[2] - b[0]) * nw),
            Math.round((b[3] - b[1]) * nh),
            b[4],
            34,
            18
          );
        target.guard = cut(combatBoxes[0]);
        target.jab = cut(combatBoxes[1]);
        target.cross = cut(combatBoxes[2]);
        target.uppercut = cut(combatBoxes[3]);
      } catch {
        // Ignore extraction errors
      }
    };
    enqueueFighterSheet(combatImg, combatUrl, activeGroup);

    const koImg = new Image();
    koImg.onload = () => {
      try {
        const nw = koImg.naturalWidth;
        const nh = koImg.naturalHeight;
        const cut = (b: [number, number, number, number, number]) =>
          extractUnderDogCell(
            koImg,
            Math.round(b[0] * nw),
            Math.round(b[1] * nh),
            Math.round((b[2] - b[0]) * nw),
            Math.round((b[3] - b[1]) * nh),
            b[4],
            34,
            18
          );
        target.hit = cut(koBoxes[0]);
        target.stagger = cut(koBoxes[1]);
        target.down = cut(koBoxes[2]);
        target.kneel = cut(koBoxes[3]);
      } catch {
        // Ignore extraction errors
      }
    };
    enqueueFighterSheet(koImg, koUrl, activeGroup);
  };

  if (shouldLoad('street_yellow')) {
  loadEliteBrawlerSheets(
    streetYellowFrames,
    STREET_YELLOW_WALK_URL,
    STREET_YELLOW_COMBAT_URL,
    STREET_YELLOW_KO_URL,
    [
      [0.365, 0.107, 0.631, 0.284],
      [0.359, 0.312, 0.639, 0.490],
      [0.372, 0.517, 0.620, 0.695],
      [0.369, 0.722, 0.628, 0.900],
    ],
    [
      [0.387, 0.107, 0.609, 0.284, 148],
      [0.313, 0.312, 0.687, 0.490, 184],
      [0.339, 0.517, 0.661, 0.695, 182],
      [0.391, 0.722, 0.605, 0.900, 152],
    ],
    [
      [0.358, 0.108, 0.636, 0.284, 168],
      [0.306, 0.314, 0.691, 0.490, 196],
      [0.328, 0.517, 0.668, 0.695, 196],
      [0.354, 0.722, 0.642, 0.900, 158],
    ]
  );
  }

  // Load Street Brawler Purple (street_purple) complete 2-sheet / 12-frame boxing sprite set
  // (Gold-durag tattooed mustache brawler: 6-frame walk sheet + 13-pose action/combat/KO sheet)
  if (shouldLoad('street_purple')) {
    const spWalkImg = new Image();
    spWalkImg.onload = () => {
      try {
        const nw = spWalkImg.naturalWidth;
        const nh = spWalkImg.naturalHeight;
        const cutWalk = (b: [number, number, number, number]) =>
          extractUnderDogCell(
            spWalkImg,
            Math.round(b[0] * nw),
            Math.round(b[1] * nh),
            Math.round((b[2] - b[0]) * nw),
            Math.round((b[3] - b[1]) * nh),
            156,
            32,
            16
          );
        streetPurpleFrames.walk0 = cutWalk([0.01, 0.020, 0.282, 0.496]);
        streetPurpleFrames.walk1 = cutWalk([0.3, 0.020, 0.584, 0.496]);
        streetPurpleFrames.walk2 = cutWalk([0.666, 0.020, 0.94, 0.496]);
        streetPurpleFrames.walk3 = cutWalk([0.342, 0.512, 0.608, 0.988]);
      } catch {
        // Ignore extraction errors
      }
    };
    enqueueFighterSheet(spWalkImg, STREET_PURPLE_WALK_URL, activeGroup);

    const spActionImg = new Image();
    spActionImg.onload = () => {
      try {
        const nw = spActionImg.naturalWidth;
        const nh = spActionImg.naturalHeight;
        const cutAct = (
          x0: number,
          y0: number,
          x1: number,
          y1: number,
          workW: number,
          maskCorner?:
            | { rx0: number; ry0: number; rx1: number; ry1: number }
            | Array<{ rx0: number; ry0: number; rx1: number; ry1: number }>
        ) =>
          extractUnderDogCell(
            spActionImg,
            Math.round(x0 * nw),
            Math.round(y0 * nh),
            Math.round((x1 - x0) * nw),
            Math.round((y1 - y0) * nh),
            workW,
            32,
            16,
            maskCorner
          );
        // Row 0: [2] tight high guard, [3] lead jab (cropped strictly inside right blue backdrop border)
        streetPurpleFrames.guard = cutAct(0.498, 0.013, 0.695, 0.285, 148);
        streetPurpleFrames.jab = cutAct(0.731, 0.013, 0.972, 0.285, 178, {
          rx0: 0.90,
          ry0: 0.0,
          rx1: 1.0,
          ry1: 0.12,
        });
        // Row 1: [0] driving power straight, [1] booming cross with starburst (masked against right neighbor & Row 2 head)
        streetPurpleFrames.uppercut = cutAct(0.061, 0.283, 0.31, 0.556, 178);
        streetPurpleFrames.cross = cutAct(0.365, 0.283, 0.704, 0.555, 212, [
          { rx0: 0.93, ry0: 0.5, rx1: 1.0, ry1: 1.0 },
          { rx0: 0.34, ry0: 0.96, rx1: 0.56, ry1: 1.0 },
        ]);
        // Row 2: [0] crouched stagger/weave, [2] reeling hit recoil
        streetPurpleFrames.stagger = cutAct(0.073, 0.556, 0.303, 0.801, 160);
        streetPurpleFrames.hit = cutAct(0.713, 0.548, 0.91, 0.796, 152);
        // Row 3: [0] knocked down flat, [2] getting up on hands & knees (masked against Row 2 boots)
        streetPurpleFrames.down = cutAct(0.03, 0.865, 0.345, 0.996, 196);
        streetPurpleFrames.kneel = cutAct(0.698, 0.795, 0.94, 0.993, 166, {
          rx0: 0.0,
          ry0: 0.0,
          rx1: 0.62,
          ry1: 0.10,
        });
      } catch {
        // Ignore extraction errors
      }
    };
    enqueueFighterSheet(spActionImg, STREET_PURPLE_ACTION_URL, activeGroup);
  }

  // Load Big G Stage 7 Suburban Street Brawlers (3 rows x 6 poses: Polo, Plaid, Grill Dad)
  if (shouldLoad('suburban')) {
  const suburbanImg = new Image();
  suburbanImg.onload = () => {
    try {
      const nw = suburbanImg.naturalWidth;
      const nh = suburbanImg.naturalHeight;
      const rows: Array<{ key: SuburbanBrawlerKey; ry0: number; ry1: number }> = [
        { key: 'suburban_polo', ry0: 0.27, ry1: 0.365 },
        { key: 'suburban_plaid', ry0: 0.368, ry1: 0.463 },
        { key: 'suburban_grill', ry0: 0.466, ry1: 0.559 },
      ];
      for (const row of rows) {
        const cell = (rx0: number, rx1: number, workW: number) =>
          extractUnderDogCell(
            suburbanImg,
            Math.round(rx0 * nw),
            Math.round(row.ry0 * nh),
            Math.round((rx1 - rx0) * nw),
            Math.round((row.ry1 - row.ry0) * nh),
            workW,
            26,
            0
          );
        const dst = suburbanBrawlerFrames[row.key];
        dst.punch = cell(0.032, 0.208, 166);
        dst.walk0 = cell(0.214, 0.345, 136);
        dst.walk1 = cell(0.354, 0.494, 138);
        dst.walk2 = cell(0.5, 0.635, 136);
        dst.hit = cell(0.646, 0.791, 148);
        dst.down = cell(0.793, 0.994, 186);
      }
    } catch {
      // Ignore extraction errors
    }
  };
  suburbanImg.onerror = () => {
    loadedFighterGroups.delete('suburban');
  };
  enqueueFighterSheet(suburbanImg, SUBURBAN_BRAWLERS_SHEET_URL, activeGroup);
  }

  // Load Round 3 Champion HitMan sprite sheets (KO/Get-up, Footwork/Defense/Punches, Fiery Body Shot + Straight)
  if (shouldLoad('champ_hitman')) {
  const hitmanKoImg = new Image();
  hitmanKoImg.onload = () => {
    try {
      const extracted = extractHitmanKoSheet(hitmanKoImg);
      if (extracted) {
        if (extracted.stagger) hitmanFrames.stagger = extracted.stagger;
        if (extracted.hit) hitmanFrames.hit = extracted.hit;
        if (extracted.down) hitmanFrames.down = extracted.down;
        if (extracted.kneel) hitmanFrames.kneel = extracted.kneel;
        if (extracted.victory) hitmanFrames.victory = extracted.victory;
      }
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(hitmanKoImg, HITMAN_KO_SHEET_URL, activeGroup);

  const hitmanMainImg = new Image();
  hitmanMainImg.onload = () => {
    try {
      const extracted = extractHitmanMainSheet(hitmanMainImg);
      if (extracted) {
        if (extracted.idle0) hitmanFrames.idle0 = extracted.idle0;
        if (extracted.idle1) hitmanFrames.idle1 = extracted.idle1;
        if (extracted.walk0) hitmanFrames.walk0 = extracted.walk0;
        if (extracted.walk1) hitmanFrames.walk1 = extracted.walk1;
        if (extracted.walk2) hitmanFrames.walk2 = extracted.walk2;
        if (extracted.walk3) hitmanFrames.walk3 = extracted.walk3;
        if (extracted.dodge) hitmanFrames.dodge = extracted.dodge;
        if (extracted.guard) hitmanFrames.guard = extracted.guard;
        if (extracted.jab) hitmanFrames.jab = extracted.jab;
        if (extracted.cross) hitmanFrames.cross = extracted.cross;
      }
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(hitmanMainImg, HITMAN_MAIN_SHEET_URL, activeGroup);

  const hitmanPowerImg = new Image();
  hitmanPowerImg.onload = () => {
    try {
      const extracted = extractHitmanPowerSheet(hitmanPowerImg);
      if (extracted) {
        if (extracted.straight) hitmanFrames.straight = extracted.straight;
        if (extracted.bodyShot) hitmanFrames.bodyShot = extracted.bodyShot;
      }
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(hitmanPowerImg, HITMAN_POWER_SHEET_URL, activeGroup);

  const hitmanGuardWalkImg = new Image();
  hitmanGuardWalkImg.onload = () => {
    try {
      const nw = hitmanGuardWalkImg.naturalWidth;
      const nh = hitmanGuardWalkImg.naturalHeight;
      const cell = (rx0: number, ry0: number, rx1: number, ry1: number) =>
        extractUnderDogCell(
          hitmanGuardWalkImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          148,
          28,
          14
        );
      hitmanFrames.guardWalk0 = cell(0.31, 0.1513, 0.6, 0.312);
      hitmanFrames.guardWalk1 = cell(0.38, 0.311, 0.64, 0.474);
      hitmanFrames.guardWalk2 = cell(0.38, 0.474, 0.66, 0.633);
      hitmanFrames.guardWalk3 = cell(0.32, 0.632, 0.62, 0.791);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(hitmanGuardWalkImg, HITMAN_GUARD_WALK_URL, activeGroup);

  const hitmanReadyWalkImg = new Image();
  hitmanReadyWalkImg.onload = () => {
    try {
      const nw = hitmanReadyWalkImg.naturalWidth;
      const nh = hitmanReadyWalkImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          hitmanReadyWalkImg,
          Math.round(0.34 * nw),
          Math.round(ry0 * nh),
          Math.round((0.64 - 0.34) * nw),
          Math.round((ry1 - ry0) * nh),
          148,
          28,
          14
        );
      hitmanFrames.readyWalk0 = cell(0.1513, 0.31);
      hitmanFrames.readyWalk1 = cell(0.311, 0.473);
      hitmanFrames.readyWalk2 = cell(0.474, 0.631);
      hitmanFrames.readyWalk3 = cell(0.632, 0.79);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(hitmanReadyWalkImg, HITMAN_READY_WALK_URL, activeGroup);

  const hitmanDizzyImg = new Image();
  hitmanDizzyImg.onload = () => {
    try {
      const nw = hitmanDizzyImg.naturalWidth;
      const nh = hitmanDizzyImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number
      ) =>
        extractUnderDogCell(
          hitmanDizzyImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          36,
          18
        );
      hitmanFrames.dizzy0 = cell(0.25, 0.09, 0.7, 0.292, 160);
      hitmanFrames.dizzy1 = cell(0.28, 0.298, 0.72, 0.496, 160);
      hitmanFrames.dizzy2 = cell(0.24, 0.502, 0.68, 0.7, 160);
      hitmanFrames.dizzy3 = cell(0.25, 0.706, 0.72, 0.905, 170);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(hitmanDizzyImg, HITMAN_DIZZY_URL, activeGroup);

  // Pre-cut transparent PNGs: 4-frame one-arm push-up victory celebration
  const loadHitmanPng = (
    url: string,
    assign: (c: HTMLCanvasElement) => void
  ) => {
    const img = new Image();
    img.onload = () => {
      try {
        if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const cctx = c.getContext('2d');
        if (!cctx) return;
        cctx.drawImage(img, 0, 0);
        assign(c);
      } catch {
        // Ignore decode errors
      }
    };
    enqueueFighterSheet(img, url, activeGroup);
  };
  loadHitmanPng('/assets/sprites/hitman/victory0.png', (c) => {
    hitmanFrames.victory0 = c;
  });
  loadHitmanPng('/assets/sprites/hitman/victory1.png', (c) => {
    hitmanFrames.victory1 = c;
  });
  loadHitmanPng('/assets/sprites/hitman/victory2.png', (c) => {
    hitmanFrames.victory2 = c;
  });
  loadHitmanPng('/assets/sprites/hitman/victory3.png', (c) => {
    hitmanFrames.victory3 = c;
  });
  loadHitmanPng('/assets/sprites/hitman/slip0.png', (c) => {
    hitmanFrames.slipNew0 = c;
  });
  loadHitmanPng('/assets/sprites/hitman/slip1.png', (c) => {
    hitmanFrames.slipNew1 = c;
  });
  loadHitmanPng('/assets/sprites/hitman/slip2.png', (c) => {
    hitmanFrames.slipNew2 = c;
  });
  loadHitmanPng('/assets/sprites/hitman/slip3.png', (c) => {
    hitmanFrames.slipNew3 = c;
  });
  }

  // Load Under Dog (hero) 5 custom sprite sheets (Right Cross/Guard/Idle, KO/Get-up/Dizzy, Dodge, Walk, New Jab)
  if (shouldLoad('hero')) {
  const udCrossImg = new Image();
  udCrossImg.onload = () => {
    try {
      const extracted = extractUnderDogCrossSheet(udCrossImg);
      if (extracted) {
        if (extracted.idle0) underDogFrames.idle0 = extracted.idle0;
        if (extracted.guard) underDogFrames.guard = extracted.guard;
        if (extracted.rightCross) underDogFrames.rightCross = extracted.rightCross;
      }
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udCrossImg, UNDERDOG_CROSS_SHEET_URL, activeGroup);

  const udKoImg = new Image();
  udKoImg.onload = () => {
    try {
      const extracted = extractUnderDogKoSheet(udKoImg);
      if (extracted) {
        if (extracted.victory) underDogFrames.victory = extracted.victory;
        if (extracted.down) underDogFrames.down = extracted.down;
        if (extracted.kneel) underDogFrames.kneel = extracted.kneel;
        if (extracted.stagger) underDogFrames.stagger = extracted.stagger;
        if (extracted.stagger) underDogFrames.hit = extracted.stagger;
      }
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udKoImg, UNDERDOG_KO_SHEET_URL, activeGroup);

  const udDodgeImg = new Image();
  udDodgeImg.onload = () => {
    try {
      const extracted = extractUnderDogDodgeSheet(udDodgeImg);
      if (extracted?.dodge) underDogFrames.dodge = extracted.dodge;
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udDodgeImg, UNDERDOG_DODGE_SHEET_URL, activeGroup);

  const udWalkImg = new Image();
  udWalkImg.onload = () => {
    try {
      const extracted = extractUnderDogWalkSheet(udWalkImg);
      if (extracted) {
        if (extracted.idle1) underDogFrames.idle1 = extracted.idle1;
        if (extracted.walk0) underDogFrames.walk0 = extracted.walk0;
        if (extracted.walk1) underDogFrames.walk1 = extracted.walk1;
        if (extracted.walk2) underDogFrames.walk2 = extracted.walk2;
        if (extracted.walk3) underDogFrames.walk3 = extracted.walk3;
      }
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udWalkImg, UNDERDOG_WALK_SHEET_URL, activeGroup);

  const udJabImg = new Image();
  udJabImg.onload = () => {
    try {
      const extracted = extractUnderDogJabSheet(udJabImg);
      if (extracted?.jab) {
        underDogFrames.jab = extracted.jab;
        underDogFrames.cross = extracted.jab;
      }
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udJabImg, UNDERDOG_JAB_SHEET_URL, activeGroup);

  // Load Under Dog Body Blast 2-Hit Combo (4 frames across 2 sheets: Sliding Launch -> Front-Arm Hook -> Torso Twist & Load -> Back-Arm Hook)
  const udBodyBlastSheet1Img = new Image();
  udBodyBlastSheet1Img.onload = () => {
    try {
      const nw = udBodyBlastSheet1Img.naturalWidth;
      const nh = udBodyBlastSheet1Img.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number
      ) =>
        extractUnderDogCell(
          udBodyBlastSheet1Img,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          26,
          0
        );
      underDogFrames.bodyBlastLaunch = cell(0.004, 0.08, 0.305, 0.815, 176);
      underDogFrames.bodyBlastJab = cell(0.345, 0.075, 0.695, 0.815, 206);
      underDogFrames.bodyBlastLoad = cell(0.7, 0.075, 0.996, 0.815, 184);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udBodyBlastSheet1Img, UNDERDOG_BODY_BLAST_SHEET1_URL, activeGroup);

  const udBodyBlastSheet2Img = new Image();
  udBodyBlastSheet2Img.onload = () => {
    try {
      const nw = udBodyBlastSheet2Img.naturalWidth;
      const nh = udBodyBlastSheet2Img.naturalHeight;
      underDogFrames.bodyBlastCross = extractUnderDogCell(
        udBodyBlastSheet2Img,
        Math.round(0.015 * nw),
        Math.round(0.225 * nh),
        Math.round((0.998 - 0.015) * nw),
        Math.round((0.652 - 0.225) * nh),
        228,
        26,
        0
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udBodyBlastSheet2Img, UNDERDOG_BODY_BLAST_SHEET2_URL, activeGroup);

  // Defer secondary adapted Champion Super Punch sheets slightly so they never
  // starve the stage background & core Frame-1 combat sprites on initial fight load!
  const loadHeroSecondarySheets = () => {
  // Load Under Dog's 6 adapted Champion Super Punch sprite sheets:
  // 1. Stone Hands' 4-frame Sliding Fiery Uppercut -> Crushing Starburst Gut Smash
  const udStoneComboImg = new Image();
  udStoneComboImg.onload = () => {
    try {
      const nw = udStoneComboImg.naturalWidth;
      const nh = udStoneComboImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number,
        maskCorner?: Array<{ rx0: number; ry0: number; rx1: number; ry1: number }>
      ) =>
        extractUnderDogCell(
          udStoneComboImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          28,
          14,
          maskCorner
        );
      underDogFrames.stoneSlide0 = cell(
        24 / 1077,
        565 / 1378,
        284 / 1077,
        895 / 1378,
        164
      );
      underDogFrames.stoneSlide1 = cell(
        284 / 1077,
        448 / 1378,
        544 / 1077,
        895 / 1378,
        192,
        [
          { rx0: 0.946, ry0: 0.365, rx1: 1, ry1: 1 },
          { rx0: 0.975, ry0: 0.32, rx1: 1, ry1: 1 },
        ]
      );
      underDogFrames.stoneSlide2 = cell(
        522 / 1077,
        550 / 1378,
        762 / 1077,
        895 / 1378,
        168,
        [
          { rx0: 0, ry0: 0, rx1: 0.08, ry1: 0.19 },
          { rx0: 0, ry0: 0, rx1: 0.045, ry1: 0.27 },
        ]
      );
      underDogFrames.stoneSlide3 = cell(
        762 / 1077,
        555 / 1378,
        1.0,
        895 / 1378,
        204
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udStoneComboImg, UNDERDOG_STONE_COMBO_URL, 'hero');

  // 2. Gypsy King's 4-frame Overhand Arc -> High-Speed Lunge Exploding Starburst KO Combo
  const udGypsyComboImg = new Image();
  udGypsyComboImg.onload = () => {
    try {
      const nw = udGypsyComboImg.naturalWidth;
      const nh = udGypsyComboImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number,
        maskCorner?: Array<{ rx0: number; ry0: number; rx1: number; ry1: number }>
      ) =>
        extractUnderDogCell(
          udGypsyComboImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          26,
          14,
          maskCorner
        );
      underDogFrames.gypsyCombo0 = cell(
        20 / 1080,
        835 / 2340,
        228 / 1080,
        1125 / 2340,
        164
      );
      underDogFrames.gypsyCombo1 = cell(
        227 / 1080,
        835 / 2340,
        486 / 1080,
        1125 / 2340,
        186
      );
      underDogFrames.gypsyCombo2 = cell(
        488 / 1080,
        845 / 2340,
        756 / 1080,
        1125 / 2340,
        186,
        [{ rx0: 0.955, ry0: 0, rx1: 1, ry1: 0.38 }]
      );
      underDogFrames.gypsyCombo3 = cell(
        744 / 1080,
        825 / 2340,
        1074 / 1080,
        1125 / 2340,
        224
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udGypsyComboImg, UNDERDOG_GYPSY_COMBO_URL, 'hero');

  // 3. The Greatest's Bee Sting Multi-Fist Starburst Flurry
  const udGreatestStingImg = new Image();
  udGreatestStingImg.onload = () => {
    try {
      const nw = udGreatestStingImg.naturalWidth;
      const nh = udGreatestStingImg.naturalHeight;
      underDogFrames.greatestSting = extractUnderDogCell(
        udGreatestStingImg,
        Math.round((16 / 1080) * nw),
        Math.round((640 / 2340) * nh),
        Math.round(((1034 - 16) / 1080) * nw),
        Math.round(((1360 - 640) / 2340) * nh),
        224,
        22,
        10
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udGreatestStingImg, UNDERDOG_GREATEST_STING_URL, 'hero');

  // 4. Smoke's 3-Hit Untouchable Ducking Hook Combo (pre-extracted crisp transparent frames)
  UNDERDOG_SMOKE_COMBO_URLS.forEach((url, idx) => {
    const frameImg = new Image();
    frameImg.onload = () => {
      try {
        const w = frameImg.naturalWidth || frameImg.width;
        const h = frameImg.naturalHeight || frameImg.height;
        if (w <= 0 || h <= 0) return;
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const cctx = c.getContext('2d');
        if (!cctx) return;
        cctx.imageSmoothingEnabled = false;
        cctx.drawImage(frameImg, 0, 0, w, h);
        if (idx === 0) underDogFrames.smokeDuck0 = c;
        else if (idx === 1) underDogFrames.smokeDuck1 = c;
        else underDogFrames.smokeDuck2 = c;
      } catch {
        // Ignore load errors
      }
    };
    enqueueFighterSheet(frameImg, url, 'hero');
  });

  // 5. The Champ's Gold K.O. Super Punch (2 horizontal panels: sweeping white arc -> golden starburst explosion)
  const udChampGoldImg = new Image();
  udChampGoldImg.onload = () => {
    try {
      const nw = udChampGoldImg.naturalWidth;
      const nh = udChampGoldImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number
      ) =>
        extractUnderDogCell(
          udChampGoldImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          24,
          8
        );
      underDogFrames.champGold0 = cell(0.0333, 0.2, 0.4058, 0.829, 176);
      underDogFrames.champGold1 = cell(0.4989, 0.1826, 1.0, 0.829, 224);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udChampGoldImg, UNDERDOG_CHAMP_GOLD_URL, 'hero');

  // 6. Big G's Slam Super Punch (3 vertical panels: rear wind-up -> sweeping white club arc -> fiery orange starburst smash)
  const udBigGSlamImg = new Image();
  udBigGSlamImg.onload = () => {
    try {
      const nw = udBigGSlamImg.naturalWidth;
      const nh = udBigGSlamImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number
      ) =>
        extractUnderDogCell(
          udBigGSlamImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          24,
          8
        );
      underDogFrames.biggSlam0 = cell(0.325, 0.1278, 0.6722, 0.3038, 176);
      underDogFrames.biggSlam1 = cell(0.287, 0.3274, 0.712, 0.5, 208);
      underDogFrames.biggSlam2 = cell(0.3231, 0.5252, 0.7472, 0.703, 212);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udBigGSlamImg, UNDERDOG_BIGG_SLAM_URL, 'hero');

  // 7. Hitman's 2-Hit Combo Super Punch (Stage 1 fiery vortex jab -> Stage 2 explosive starburst cross)
  const udHitmanCombo1Img = new Image();
  udHitmanCombo1Img.onload = () => {
    try {
      const nw = udHitmanCombo1Img.naturalWidth;
      const nh = udHitmanCombo1Img.naturalHeight;
      underDogFrames.hitmanCombo0 = extractUnderDogCell(
        udHitmanCombo1Img,
        Math.round(0.01 * nw),
        Math.round(0.015 * nh),
        Math.round(0.98 * nw),
        Math.round(0.96 * nh),
        220,
        28,
        14
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udHitmanCombo1Img, UNDERDOG_HITMAN_COMBO1_URL, 'hero');

  const udHitmanCombo2Img = new Image();
  udHitmanCombo2Img.onload = () => {
    try {
      const nw = udHitmanCombo2Img.naturalWidth;
      const nh = udHitmanCombo2Img.naturalHeight;
      underDogFrames.hitmanCombo1 = extractUnderDogCell(
        udHitmanCombo2Img,
        Math.round(0.005 * nw),
        Math.round((796 / 2340) * nh),
        Math.round(0.99 * nw),
        Math.round(((1544 - 796) / 2340) * nh),
        224,
        28,
        14
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udHitmanCombo2Img, UNDERDOG_HITMAN_COMBO2_URL, 'hero');

  // 8. Pop-Man's 6-Frame Fiery Multi-Fist Punch Pop Flurry (vertical 6-row sheet)
  const udPopManFlurryImg = new Image();
  udPopManFlurryImg.onload = () => {
    try {
      const nw = udPopManFlurryImg.naturalWidth;
      const nh = udPopManFlurryImg.naturalHeight;
      const row = (y0: number, y1: number) =>
        extractUnderDogCell(
          udPopManFlurryImg,
          Math.round((200 / 1080) * nw),
          Math.round((y0 / 2340) * nh),
          Math.round(((880 - 200) / 1080) * nw),
          Math.round(((y1 - y0) / 2340) * nh),
          224,
          26,
          12
        );
      underDogFrames.popmanFlurry0 = row(192, 455);
      underDogFrames.popmanFlurry1 = row(462, 722);
      underDogFrames.popmanFlurry2 = row(724, 982);
      underDogFrames.popmanFlurry3 = row(984, 1238);
      underDogFrames.popmanFlurry4 = row(1239, 1490);
      underDogFrames.popmanFlurry5 = row(1491, 1748);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udPopManFlurryImg, UNDERDOG_POPMAN_FLURRY_URL, 'hero');

  // 9. Sweet Science's Fiery 3-Fist Sweet Cross Super Punch
  const udSweetCrossImg = new Image();
  udSweetCrossImg.onload = () => {
    try {
      const nw = udSweetCrossImg.naturalWidth;
      const nh = udSweetCrossImg.naturalHeight;
      underDogFrames.sweetCross = extractUnderDogCell(
        udSweetCrossImg,
        Math.round((30 / 1080) * nw),
        Math.round((360 / 2340) * nh),
        Math.round(((1055 - 30) / 1080) * nw),
        Math.round(((1490 - 360) / 2340) * nh),
        224,
        28,
        12
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udSweetCrossImg, UNDERDOG_SWEET_CROSS_URL, 'hero');

  const udVictoryImg = new Image();
  udVictoryImg.onload = () => {
    try {
      const nw = udVictoryImg.naturalWidth;
      const nh = udVictoryImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          udVictoryImg,
          Math.round(0.29 * nw),
          Math.round(ry0 * nh),
          Math.round((0.71 - 0.29) * nw),
          Math.round((ry1 - ry0) * nh),
          184,
          28,
          0
        );
      underDogFrames.victory0 = cell(0.104, 0.292);
      underDogFrames.victory1 = cell(0.304, 0.496);
      underDogFrames.victory2 = cell(0.512, 0.702);
      underDogFrames.victory3 = cell(0.718, 0.908);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udVictoryImg, UNDERDOG_VICTORY_URL, 'hero');

  const udDizzyImg = new Image();
  udDizzyImg.onload = () => {
    try {
      const nw = udDizzyImg.naturalWidth;
      const nh = udDizzyImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number
      ) =>
        extractUnderDogCell(
          udDizzyImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          24,
          0
        );
      underDogFrames.dizzy0 = cell(0.362, 0.107, 0.638, 0.285, 156);
      underDogFrames.dizzy1 = cell(0.344, 0.313, 0.656, 0.489, 160);
      underDogFrames.dizzy2 = cell(0.356, 0.518, 0.644, 0.694, 158);
      underDogFrames.dizzy3 = cell(0.309, 0.723, 0.691, 0.899, 166);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udDizzyImg, UNDERDOG_DIZZY_URL, 'hero');

  const udKoGroundImg = new Image();
  udKoGroundImg.onload = () => {
    try {
      const nw = udKoGroundImg.naturalWidth;
      const nh = udKoGroundImg.naturalHeight;
      underDogFrames.koGround = extractUnderDogCell(
        udKoGroundImg,
        Math.round(0.11 * nw),
        Math.round(0.144 * nh),
        Math.round((0.89 - 0.11) * nw),
        Math.round((0.915 - 0.144) * nh),
        210,
        24,
        0
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udKoGroundImg, UNDERDOG_KO_GROUND_URL, 'hero');
  };
  if (typeof window !== 'undefined') {
    window.setTimeout(loadHeroSecondarySheets, 700);
  } else {
    loadHeroSecondarySheets();
  }

  // Load Under Dog's clean 4-frame Hands-Up Ready Walk and 4-frame Tight Defense Walk sheets (zero idle/walk flicker!)
  const udReadyWalkImg = new Image();
  udReadyWalkImg.onload = () => {
    try {
      const nw = udReadyWalkImg.naturalWidth;
      const nh = udReadyWalkImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          udReadyWalkImg,
          Math.round(0.34 * nw),
          Math.round(ry0 * nh),
          Math.round(0.32 * nw),
          Math.round((ry1 - ry0) * nh),
          148,
          26,
          0
        );
      underDogFrames.readyWalk0 = cell(0.104, 0.289);
      underDogFrames.readyWalk1 = cell(0.31, 0.492);
      underDogFrames.readyWalk2 = cell(0.515, 0.698);
      underDogFrames.readyWalk3 = cell(0.72, 0.904);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udReadyWalkImg, UNDERDOG_READY_WALK_URL, activeGroup);

  const udGuardWalkImg = new Image();
  udGuardWalkImg.onload = () => {
    try {
      const nw = udGuardWalkImg.naturalWidth;
      const nh = udGuardWalkImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          udGuardWalkImg,
          Math.round(0.34 * nw),
          Math.round(ry0 * nh),
          Math.round(0.32 * nw),
          Math.round((ry1 - ry0) * nh),
          148,
          26,
          0
        );
      underDogFrames.guardWalk0 = cell(0.104, 0.289);
      underDogFrames.guardWalk1 = cell(0.31, 0.492);
      underDogFrames.guardWalk2 = cell(0.515, 0.698);
      underDogFrames.guardWalk3 = cell(0.72, 0.904);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udGuardWalkImg, UNDERDOG_GUARD_WALK_URL, activeGroup);

  const udStraightRightImg = new Image();
  udStraightRightImg.onload = () => {
    try {
      const nw = udStraightRightImg.naturalWidth;
      const nh = udStraightRightImg.naturalHeight;
      underDogFrames.straightRight = extractUnderDogCell(
        udStraightRightImg,
        Math.round(0.05 * nw),
        Math.round(0.04 * nh),
        Math.round((0.96 - 0.05) * nw),
        Math.round((0.858 - 0.04) * nh),
        204,
        26,
        0
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udStraightRightImg, UNDERDOG_STRAIGHT_RIGHT_URL, activeGroup);

  // Load Under Dog's new 2-Hit Hook Combo sheet (Lead Jab Impact -> Uppercut Wind-Up -> Body Uppercut Impact)
  const udHookComboImg = new Image();
  udHookComboImg.onload = () => {
    try {
      const nw = udHookComboImg.naturalWidth;
      const nh = udHookComboImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number
      ) =>
        extractUnderDogCell(
          udHookComboImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          26,
          0
        );
      underDogFrames.hookJab = cell(0.015, 0.235, 0.355, 0.892, 196);
      underDogFrames.hookWindup = cell(0.355, 0.28, 0.625, 0.892, 166);
      underDogFrames.hookUppercut = cell(0.63, 0.09, 0.99, 0.892, 216);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(udHookComboImg, UNDERDOG_HOOK_COMBO_URL, activeGroup);
  }

  // Load The Greatest custom signature moves: 5-frame Foot Shuffle, 5-Hit Rapid Jab Flurry, and 4-Step Slide-In Powerful Single Jab
  if (shouldLoad('champ_greatest')) {
  const greatestShuffleImg = new Image();
  greatestShuffleImg.onload = () => {
    try {
      const nw = greatestShuffleImg.naturalWidth;
      const nh = greatestShuffleImg.naturalHeight;
      const cell = (rx0: number, ry0: number, rx1: number, ry1: number) =>
        extractUnderDogCell(
          greatestShuffleImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          164,
          28,
          16
        );
      greatestFrames.shuf0 = cell(0.28, 0.098, 0.72, 0.257);
      greatestFrames.shuf1 = cell(0.28, 0.258, 0.72, 0.422);
      greatestFrames.shuf2 = cell(0.28, 0.423, 0.72, 0.573);
      greatestFrames.shuf3 = cell(0.28, 0.574, 0.72, 0.73);
      greatestFrames.shuf4 = cell(0.28, 0.731, 0.74, 0.9);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(greatestShuffleImg, GREATEST_SHUFFLE_URL, activeGroup);

  const greatestFlurryImg = new Image();
  greatestFlurryImg.onload = () => {
    try {
      const nw = greatestFlurryImg.naturalWidth;
      const nh = greatestFlurryImg.naturalHeight;
      greatestFrames.flurry5 = extractUnderDogCell(
        greatestFlurryImg,
        Math.round(0.03 * nw),
        Math.round(0.352 * nh),
        Math.round(0.955 * nw),
        Math.round(0.298 * nh),
        214,
        24,
        14
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(greatestFlurryImg, GREATEST_FLURRY5_URL, activeGroup);

  const greatestCrossImg = new Image();
  greatestCrossImg.onload = () => {
    try {
      const nw = greatestCrossImg.naturalWidth;
      const nh = greatestCrossImg.naturalHeight;
      greatestFrames.cross = extractUnderDogCell(
        greatestCrossImg,
        Math.round(0.01 * nw),
        Math.round(0.015 * nh),
        Math.round(0.985 * nw),
        Math.round(0.965 * nh),
        240,
        28,
        16
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(greatestCrossImg, GREATEST_CROSS_URL, activeGroup);

  const greatestSlideJabImg = new Image();
  greatestSlideJabImg.onload = () => {
    try {
      const nw = greatestSlideJabImg.naturalWidth;
      const nh = greatestSlideJabImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 164
      ) =>
        extractUnderDogCell(
          greatestSlideJabImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          28,
          16
        );
      greatestFrames.slide0 = cell(0.26, 0.158, 0.72, 0.31, 152);
      greatestFrames.slide1 = cell(0.26, 0.311, 0.72, 0.465, 152);
      greatestFrames.slide2 = cell(0.24, 0.466, 0.72, 0.619, 162);
      greatestFrames.slide3 = cell(0.2, 0.62, 0.88, 0.784, 204);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(greatestSlideJabImg, GREATEST_SLIDE_JAB_URL, activeGroup);

  const greatestBlockImg = new Image();
  greatestBlockImg.onload = () => {
    try {
      const nw = greatestBlockImg.naturalWidth;
      const nh = greatestBlockImg.naturalHeight;
      greatestFrames.block = extractUnderDogCell(
        greatestBlockImg,
        Math.round(0.16 * nw),
        Math.round(0.248 * nh),
        Math.round((0.84 - 0.16) * nw),
        Math.round((0.682 - 0.248) * nh),
        168,
        28,
        16
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(greatestBlockImg, GREATEST_BLOCK_URL, activeGroup);

  const greatestWalkImg = new Image();
  greatestWalkImg.onload = () => {
    try {
      const nw = greatestWalkImg.naturalWidth;
      const nh = greatestWalkImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          greatestWalkImg,
          Math.round(0.3 * nw),
          Math.round(ry0 * nh),
          Math.round((0.7 - 0.3) * nw),
          Math.round((ry1 - ry0) * nh),
          156,
          28,
          16
        );
      greatestFrames.walk0 = cell(0.1, 0.295);
      greatestFrames.walk1 = cell(0.302, 0.502);
      greatestFrames.walk2 = cell(0.508, 0.706);
      greatestFrames.walk3 = cell(0.712, 0.906);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(greatestWalkImg, GREATEST_WALK_URL, activeGroup);

  const greatestKoGetupImg = new Image();
  greatestKoGetupImg.onload = () => {
    try {
      const nw = greatestKoGetupImg.naturalWidth;
      const nh = greatestKoGetupImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 172
      ) =>
        extractUnderDogCell(
          greatestKoGetupImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          28,
          16
        );
      greatestFrames.down = cell(0.24, 0.125, 0.76, 0.355, 188);
      greatestFrames.standUp = cell(0.26, 0.375, 0.74, 0.625, 164);
      greatestFrames.kneel = cell(0.24, 0.648, 0.76, 0.896, 176);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(greatestKoGetupImg, GREATEST_KO_GETUP_URL, activeGroup);

  const greatestVictoryImg = new Image();
  greatestVictoryImg.onload = () => {
    try {
      const nw = greatestVictoryImg.naturalWidth;
      const nh = greatestVictoryImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          greatestVictoryImg,
          Math.round(0.34 * nw),
          Math.round(ry0 * nh),
          Math.round((0.66 - 0.34) * nw),
          Math.round((ry1 - ry0) * nh),
          168,
          28,
          16
        );
      greatestFrames.victory0 = cell(0.105, 0.28);
      greatestFrames.victory1 = cell(0.31, 0.485);
      greatestFrames.victory2 = cell(0.515, 0.692);
      greatestFrames.victory3 = cell(0.718, 0.894);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(greatestVictoryImg, GREATEST_VICTORY_URL, activeGroup);

  const greatestDamageKoImg = new Image();
  greatestDamageKoImg.onload = () => {
    try {
      const nw = greatestDamageKoImg.naturalWidth;
      const nh = greatestDamageKoImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 184
      ) =>
        extractUnderDogCell(
          greatestDamageKoImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          28,
          16
        );
      greatestFrames.hit = cell(0.29, 0.12, 0.72, 0.348, 184);
      greatestFrames.stagger = cell(0.29, 0.372, 0.72, 0.615, 184);
      greatestFrames.downNew = cell(0.27, 0.648, 0.74, 0.896, 192);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(greatestDamageKoImg, GREATEST_DAMAGE_KO_URL, activeGroup);

  const greatestDizzyImg = new Image();
  greatestDizzyImg.onload = () => {
    try {
      const nw = greatestDizzyImg.naturalWidth;
      const nh = greatestDizzyImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          greatestDizzyImg,
          Math.round(0.32 * nw),
          Math.round(ry0 * nh),
          Math.round((0.68 - 0.32) * nw),
          Math.round((ry1 - ry0) * nh),
          176,
          28,
          16
        );
      greatestFrames.dizzy0 = cell(0.102, 0.285);
      greatestFrames.dizzy1 = cell(0.308, 0.49);
      greatestFrames.dizzy2 = cell(0.514, 0.698);
      greatestFrames.dizzy3 = cell(0.718, 0.906);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(greatestDizzyImg, GREATEST_DIZZY_URL, activeGroup);

  // Pre-cut transparent PNGs: The Greatest 4-frame tight walking block
  const loadGreatestPng = (
    url: string,
    assign: (c: HTMLCanvasElement) => void
  ) => {
    const img = new Image();
    img.onload = () => {
      try {
        if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const cctx = c.getContext('2d');
        if (!cctx) return;
        cctx.drawImage(img, 0, 0);
        assign(c);
      } catch {
        // Ignore decode errors
      }
    };
    enqueueFighterSheet(img, url, activeGroup);
  };
  loadGreatestPng('/assets/sprites/champ_greatest/guard_walk0.png', (c) => {
    greatestFrames.guardWalk0 = c;
  });
  loadGreatestPng('/assets/sprites/champ_greatest/guard_walk1.png', (c) => {
    greatestFrames.guardWalk1 = c;
  });
  loadGreatestPng('/assets/sprites/champ_greatest/guard_walk2.png', (c) => {
    greatestFrames.guardWalk2 = c;
  });
  loadGreatestPng('/assets/sprites/champ_greatest/guard_walk3.png', (c) => {
    greatestFrames.guardWalk3 = c;
  });
  }

  if (shouldLoad('street_red')) {
  const bigGVictoryImg = new Image();
  bigGVictoryImg.onload = () => {
    try {
      const nw = bigGVictoryImg.naturalWidth;
      const nh = bigGVictoryImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          bigGVictoryImg,
          Math.round(0.31 * nw),
          Math.round(ry0 * nh),
          Math.round((0.69 - 0.31) * nw),
          Math.round((ry1 - ry0) * nh),
          176,
          28,
          16
        );
      bigGFrames.victory0 = cell(0.104, 0.292);
      bigGFrames.victory1 = cell(0.308, 0.496);
      bigGFrames.victory2 = cell(0.514, 0.702);
      bigGFrames.victory3 = cell(0.718, 0.904);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(bigGVictoryImg, BIG_G_VICTORY_URL, activeGroup);

  const bigGWalkImg = new Image();
  bigGWalkImg.onload = () => {
    try {
      const nw = bigGWalkImg.naturalWidth;
      const nh = bigGWalkImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          bigGWalkImg,
          Math.round(0.33 * nw),
          Math.round(ry0 * nh),
          Math.round((0.67 - 0.33) * nw),
          Math.round((ry1 - ry0) * nh),
          172,
          28,
          16
        );
      bigGFrames.walk0 = cell(0.104, 0.292);
      bigGFrames.walk1 = cell(0.308, 0.496);
      bigGFrames.walk2 = cell(0.514, 0.702);
      bigGFrames.walk3 = cell(0.718, 0.906);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(bigGWalkImg, BIG_G_WALK_URL, activeGroup);

  const bigGGuardWalkImg = new Image();
  bigGGuardWalkImg.onload = () => {
    try {
      const nw = bigGGuardWalkImg.naturalWidth;
      const nh = bigGGuardWalkImg.naturalHeight;
      const cell = (rx0: number, rx1: number) =>
        extractUnderDogCell(
          bigGGuardWalkImg,
          Math.round(rx0 * nw),
          Math.round(0.12 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((0.88 - 0.12) * nh),
          168,
          28,
          16
        );
      bigGFrames.guardWalk0 = cell(0.005, 0.252);
      bigGFrames.guardWalk1 = cell(0.252, 0.502);
      bigGFrames.guardWalk2 = cell(0.502, 0.752);
      bigGFrames.guardWalk3 = cell(0.752, 0.996);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(bigGGuardWalkImg, BIG_G_GUARD_WALK_URL, activeGroup);

  const bigGPowerRightImg = new Image();
  bigGPowerRightImg.onload = () => {
    try {
      const nw = bigGPowerRightImg.naturalWidth;
      const nh = bigGPowerRightImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 204
      ) =>
        extractUnderDogCell(
          bigGPowerRightImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          28,
          16
        );
      bigGFrames.powerRight0 = cell(0.22, 0.112, 0.78, 0.362, 196);
      bigGFrames.powerRight1 = cell(0.18, 0.376, 0.82, 0.622, 216);
      bigGFrames.powerRight2 = cell(0.22, 0.648, 0.78, 0.896, 204);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(bigGPowerRightImg, BIG_G_POWER_RIGHT_URL, activeGroup);

  const bigGDizzyImg = new Image();
  bigGDizzyImg.onload = () => {
    try {
      const nw = bigGDizzyImg.naturalWidth;
      const nh = bigGDizzyImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number
      ) =>
        extractUnderDogCell(
          bigGDizzyImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          36,
          18
        );
      bigGFrames.dizzy0 = cell(0.362, 0.107, 0.638, 0.287, 158);
      bigGFrames.dizzy1 = cell(0.358, 0.312, 0.642, 0.492, 160);
      bigGFrames.dizzy2 = cell(0.382, 0.517, 0.618, 0.697, 152);
      bigGFrames.dizzy3 = cell(0.322, 0.722, 0.678, 0.902, 170);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(bigGDizzyImg, BIG_G_DIZZY_URL, activeGroup);

  // Load Big G's complete 7-pose combat sheet (Jab, Right Cross, Hook, Blocking, Taking a Hit, Knocked Down, Getting Up)
  const bigGCombatImg = new Image();
  bigGCombatImg.onload = () => {
    try {
      const nw = bigGCombatImg.naturalWidth;
      const nh = bigGCombatImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number,
        maskCorner?: { rx0: number; ry0: number; rx1: number; ry1: number }
      ) =>
        extractUnderDogCell(
          bigGCombatImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          26,
          0,
          maskCorner
        );
      bigGFrames.jab = cell(0.125, 0.05, 0.385, 0.36, 206, {
        rx0: 0,
        ry0: 0,
        rx1: 0.21,
        ry1: 0.22,
      });
      bigGFrames.cross = cell(0.445, 0.05, 0.7, 0.36, 206, {
        rx0: 0,
        ry0: 0,
        rx1: 0.25,
        ry1: 0.22,
      });
      bigGFrames.hook = cell(0.74, 0.05, 0.968, 0.36, 198, {
        rx0: 0,
        ry0: 0,
        rx1: 0.28,
        ry1: 0.22,
      });
      bigGFrames.block = cell(0.295, 0.388, 0.426, 0.692, 152, {
        rx0: 0,
        ry0: 0,
        rx1: 0.3,
        ry1: 0.22,
      });
      bigGFrames.hit = cell(0.583, 0.372, 0.758, 0.694, 174, {
        rx0: 0,
        ry0: 0,
        rx1: 0.05,
        ry1: 0.25,
      });
      bigGFrames.down = cell(0.22, 0.772, 0.492, 0.975, 212);
      bigGFrames.kneel = cell(0.6, 0.705, 0.764, 0.966, 172, {
        rx0: 0,
        ry0: 0,
        rx1: 0.22,
        ry1: 0.24,
      });
    } catch {
      // Ignore extraction errors
    }
  };
  bigGCombatImg.onerror = () => {
    loadedFighterGroups.delete('street_red');
  };
  enqueueFighterSheet(bigGCombatImg, BIG_G_COMBAT_URL, activeGroup);

  // Pre-cut transparent PNGs: Big G 4-frame impact/stagger/dizzy sequence
  const loadBigGPng = (
    url: string,
    assign: (c: HTMLCanvasElement) => void
  ) => {
    const img = new Image();
    img.onload = () => {
      try {
        if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const cctx = c.getContext('2d');
        if (!cctx) return;
        cctx.drawImage(img, 0, 0);
        assign(c);
      } catch {
        // Ignore decode errors
      }
    };
    enqueueFighterSheet(img, url, activeGroup);
  };
  loadBigGPng('/assets/sprites/champ_bigg/hit_new.png', (c) => {
    bigGFrames.hitNew = c;
  });
  loadBigGPng('/assets/sprites/champ_bigg/stagger_new.png', (c) => {
    bigGFrames.staggerNew = c;
  });
  loadBigGPng('/assets/sprites/champ_bigg/dizzy_a.png', (c) => {
    bigGFrames.dizzyNewA = c;
  });
  loadBigGPng('/assets/sprites/champ_bigg/dizzy_b.png', (c) => {
    bigGFrames.dizzyNewB = c;
  });
  }

  if (shouldLoad('champ_joe')) {
  const joeVictoryImg = new Image();
  joeVictoryImg.onload = () => {
    try {
      const nw = joeVictoryImg.naturalWidth;
      const nh = joeVictoryImg.naturalHeight;
      smokinJoeFrames.victory = extractUnderDogCell(
        joeVictoryImg,
        Math.round(0.04 * nw),
        Math.round(0.225 * nh),
        Math.round((0.96 - 0.04) * nw),
        Math.round((0.772 - 0.225) * nh),
        176,
        28,
        16
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(joeVictoryImg, JOE_VICTORY_URL, activeGroup);

  const joeKoGetupImg = new Image();
  joeKoGetupImg.onload = () => {
    try {
      const nw = joeKoGetupImg.naturalWidth;
      const nh = joeKoGetupImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 192
      ) =>
        extractUnderDogCell(
          joeKoGetupImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          28,
          16
        );
      smokinJoeFrames.getupDazed = cell(0.2, 0.235, 0.8, 0.415, 192);
      smokinJoeFrames.down = cell(0.2, 0.495, 0.8, 0.76, 192);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(joeKoGetupImg, JOE_KO_GETUP_URL, activeGroup);

  const joeHitImg = new Image();
  joeHitImg.onload = () => {
    try {
      const nw = joeHitImg.naturalWidth;
      const nh = joeHitImg.naturalHeight;
      smokinJoeFrames.hit = extractUnderDogCell(
        joeHitImg,
        Math.round(0.12 * nw),
        Math.round(0.2 * nh),
        Math.round((0.88 - 0.12) * nw),
        Math.round((0.64 - 0.2) * nh),
        184,
        26,
        0
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(joeHitImg, JOE_HIT_URL, activeGroup);

  const joeDodgeImg = new Image();
  joeDodgeImg.onload = () => {
    try {
      const nw = joeDodgeImg.naturalWidth;
      const nh = joeDodgeImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          joeDodgeImg,
          Math.round(0.28 * nw),
          Math.round(ry0 * nh),
          Math.round((0.72 - 0.28) * nw),
          Math.round((ry1 - ry0) * nh),
          168,
          28,
          16
        );
      smokinJoeFrames.dodge0 = cell(0.112, 0.3);
      smokinJoeFrames.dodge1 = cell(0.33, 0.5);
      smokinJoeFrames.dodge2 = cell(0.52, 0.71);
      smokinJoeFrames.dodge3 = cell(0.722, 0.905);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(joeDodgeImg, JOE_DODGE_URL, activeGroup);

  const joeCombo1Img = new Image();
  joeCombo1Img.onload = () => {
    try {
      const nw = joeCombo1Img.naturalWidth;
      const nh = joeCombo1Img.naturalHeight;
      smokinJoeFrames.combo1 = extractUnderDogCell(
        joeCombo1Img,
        Math.round(0.2 * nw),
        Math.round(0.04 * nh),
        Math.round((0.88 - 0.2) * nw),
        Math.round((0.94 - 0.04) * nh),
        196,
        28,
        16
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(joeCombo1Img, JOE_COMBO1_URL, activeGroup);

  const joeCombo2Img = new Image();
  joeCombo2Img.onload = () => {
    try {
      const nw = joeCombo2Img.naturalWidth;
      const nh = joeCombo2Img.naturalHeight;
      smokinJoeFrames.combo2 = extractUnderDogCell(
        joeCombo2Img,
        Math.round(0.26 * nw),
        Math.round(0.346 * nh),
        Math.round((0.78 - 0.26) * nw),
        Math.round((0.598 - 0.346) * nh),
        196,
        28,
        16
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(joeCombo2Img, JOE_COMBO2_URL, activeGroup);

  const joeCombo3Img = new Image();
  joeCombo3Img.onload = () => {
    try {
      const nw = joeCombo3Img.naturalWidth;
      const nh = joeCombo3Img.naturalHeight;
      smokinJoeFrames.combo3 = extractUnderDogCell(
        joeCombo3Img,
        Math.round(0.26 * nw),
        Math.round(0.346 * nh),
        Math.round((0.78 - 0.26) * nw),
        Math.round((0.598 - 0.346) * nh),
        196,
        28,
        16
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(joeCombo3Img, JOE_COMBO3_URL, activeGroup);

  const joeBlockImg = new Image();
  joeBlockImg.onload = () => {
    try {
      const nw = joeBlockImg.naturalWidth;
      const nh = joeBlockImg.naturalHeight;
      smokinJoeFrames.block = extractUnderDogCell(
        joeBlockImg,
        Math.round(0.04 * nw),
        Math.round(0.225 * nh),
        Math.round((0.96 - 0.04) * nw),
        Math.round((0.772 - 0.225) * nh),
        168,
        28,
        0
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(joeBlockImg, JOE_BLOCK_URL, activeGroup);

  const joeWalkImg = new Image();
  joeWalkImg.onload = () => {
    try {
      const nw = joeWalkImg.naturalWidth;
      const nh = joeWalkImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          joeWalkImg,
          Math.round(0.3 * nw),
          Math.round(ry0 * nh),
          Math.round((0.7 - 0.3) * nw),
          Math.round((ry1 - ry0) * nh),
          168,
          64,
          44
        );
      smokinJoeFrames.walk0 = cell(0.1, 0.295);
      smokinJoeFrames.walk1 = cell(0.302, 0.498);
      smokinJoeFrames.walk2 = cell(0.506, 0.704);
      smokinJoeFrames.walk3 = cell(0.71, 0.906);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(joeWalkImg, JOE_WALK_URL, activeGroup);

  const joeGuardWalkImg = new Image();
  joeGuardWalkImg.onload = () => {
    try {
      const nw = joeGuardWalkImg.naturalWidth;
      const nh = joeGuardWalkImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          joeGuardWalkImg,
          Math.round(0.3 * nw),
          Math.round(ry0 * nh),
          Math.round((0.7 - 0.3) * nw),
          Math.round((ry1 - ry0) * nh),
          168,
          64,
          44
        );
      smokinJoeFrames.guardWalk0 = cell(0.1, 0.295);
      smokinJoeFrames.guardWalk1 = cell(0.302, 0.498);
      smokinJoeFrames.guardWalk2 = cell(0.506, 0.704);
      smokinJoeFrames.guardWalk3 = cell(0.71, 0.906);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(joeGuardWalkImg, JOE_GUARD_WALK_URL, activeGroup);

  const joeDizzyImg = new Image();
  joeDizzyImg.onload = () => {
    try {
      const nw = joeDizzyImg.naturalWidth;
      const nh = joeDizzyImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number
      ) =>
        extractUnderDogCell(
          joeDizzyImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          36,
          18
        );
      smokinJoeFrames.dizzy0 = cell(0.382, 0.105, 0.618, 0.289, 152);
      smokinJoeFrames.dizzy1 = cell(0.394, 0.312, 0.606, 0.492, 152);
      smokinJoeFrames.dizzy2 = cell(0.382, 0.515, 0.618, 0.698, 152);
      smokinJoeFrames.dizzy3 = cell(0.338, 0.72, 0.662, 0.904, 168);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(joeDizzyImg, JOE_DIZZY_URL, activeGroup);

  // Pre-cut transparent PNGs: Smoke 4-frame impact/stagger & 4-frame victory celebration
  const loadSmokePng = (
    url: string,
    assign: (c: HTMLCanvasElement) => void
  ) => {
    const img = new Image();
    img.onload = () => {
      try {
        if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const cctx = c.getContext('2d');
        if (!cctx) return;
        cctx.drawImage(img, 0, 0);
        assign(c);
      } catch {
        // Ignore decode errors
      }
    };
    enqueueFighterSheet(img, url, activeGroup);
  };
  loadSmokePng('/assets/sprites/champ_joe/hit_new.png', (c) => {
    smokinJoeFrames.hitNew = c;
  });
  loadSmokePng('/assets/sprites/champ_joe/stagger_new.png', (c) => {
    smokinJoeFrames.staggerNew = c;
  });
  loadSmokePng('/assets/sprites/champ_joe/dizzy_a.png', (c) => {
    smokinJoeFrames.dizzyNewA = c;
  });
  loadSmokePng('/assets/sprites/champ_joe/dizzy_b.png', (c) => {
    smokinJoeFrames.dizzyNewB = c;
  });
  loadSmokePng('/assets/sprites/champ_joe/victory0.png', (c) => {
    smokinJoeFrames.victory0 = c;
  });
  loadSmokePng('/assets/sprites/champ_joe/victory1.png', (c) => {
    smokinJoeFrames.victory1 = c;
  });
  loadSmokePng('/assets/sprites/champ_joe/victory2.png', (c) => {
    smokinJoeFrames.victory2 = c;
  });
  loadSmokePng('/assets/sprites/champ_joe/victory3.png', (c) => {
    smokinJoeFrames.victory3 = c;
  });
  }

  if (shouldLoad('champ_stone')) {
    ensureStoneHandsSpritesLoaded();
  }

  // Load Round 5 Champion "Sweet Science" (champ_sugar) custom sprite sheets
  if (shouldLoad('champ_sugar')) {
  const sweetIdleImg = new Image();
  sweetIdleImg.onload = () => {
    try {
      const nw = sweetIdleImg.naturalWidth;
      const nh = sweetIdleImg.naturalHeight;
      sweetScienceFrames.idle = extractUnderDogCell(
        sweetIdleImg,
        Math.round(0.05 * nw),
        Math.round(0.01 * nh),
        Math.round(0.91 * nw),
        Math.round(0.98 * nh),
        168,
        28,
        16
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(sweetIdleImg, SWEET_IDLE_URL, activeGroup);

  const sweetGuardWalkImg = new Image();
  sweetGuardWalkImg.onload = () => {
    try {
      const nw = sweetGuardWalkImg.naturalWidth;
      const nh = sweetGuardWalkImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          sweetGuardWalkImg,
          Math.round(0.34 * nw),
          Math.round(ry0 * nh),
          Math.round((0.66 - 0.34) * nw),
          Math.round((ry1 - ry0) * nh),
          156,
          28,
          16
        );
      sweetScienceFrames.guardWalk0 = cell(0.1, 0.296);
      sweetScienceFrames.guardWalk1 = cell(0.305, 0.502);
      sweetScienceFrames.guardWalk2 = cell(0.51, 0.706);
      sweetScienceFrames.guardWalk3 = cell(0.715, 0.908);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(sweetGuardWalkImg, SWEET_GUARD_WALK_URL, activeGroup);

  const sweetWalkImg = new Image();
  sweetWalkImg.onload = () => {
    try {
      const nw = sweetWalkImg.naturalWidth;
      const nh = sweetWalkImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          sweetWalkImg,
          Math.round(0.32 * nw),
          Math.round(ry0 * nh),
          Math.round((0.68 - 0.32) * nw),
          Math.round((ry1 - ry0) * nh),
          156,
          28,
          16
        );
      sweetScienceFrames.walk0 = cell(0.1, 0.296);
      sweetScienceFrames.walk1 = cell(0.305, 0.502);
      sweetScienceFrames.walk2 = cell(0.51, 0.706);
      sweetScienceFrames.walk3 = cell(0.715, 0.908);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(sweetWalkImg, SWEET_WALK_URL, activeGroup);

  const sweetFastComboImg = new Image();
  sweetFastComboImg.onload = () => {
    try {
      const nw = sweetFastComboImg.naturalWidth;
      const nh = sweetFastComboImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          sweetFastComboImg,
          Math.round(0.31 * nw),
          Math.round(ry0 * nh),
          Math.round((0.68 - 0.31) * nw),
          Math.round((ry1 - ry0) * nh),
          192,
          28,
          16
        );
      sweetScienceFrames.fastJab = cell(0.02, 0.48);
      sweetScienceFrames.fastCross = cell(0.51, 0.98);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(sweetFastComboImg, SWEET_FAST_COMBO_URL, activeGroup);

  const sweetDamageKoImg = new Image();
  sweetDamageKoImg.onload = () => {
    try {
      const nw = sweetDamageKoImg.naturalWidth;
      const nh = sweetDamageKoImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 184
      ) =>
        extractUnderDogCell(
          sweetDamageKoImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          28,
          16
        );
      sweetScienceFrames.hit = cell(0.3, 0.1, 0.7, 0.296, 184);
      sweetScienceFrames.fall = cell(0.3, 0.315, 0.72, 0.495, 192);
      sweetScienceFrames.down = cell(0.3, 0.52, 0.7, 0.7, 192);
      sweetScienceFrames.kneel = cell(0.31, 0.715, 0.69, 0.908, 176);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(sweetDamageKoImg, SWEET_DAMAGE_KO_URL, activeGroup);

  const sweetFinisherImg = new Image();
  sweetFinisherImg.onload = () => {
    try {
      const nw = sweetFinisherImg.naturalWidth;
      const nh = sweetFinisherImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          sweetFinisherImg,
          Math.round(0.32 * nw),
          Math.round(ry0 * nh),
          Math.round((0.7 - 0.32) * nw),
          Math.round((ry1 - ry0) * nh),
          196,
          28,
          16
        );
      sweetScienceFrames.finisherJab = cell(0.02, 0.46);
      sweetScienceFrames.finisherCross = cell(0.52, 0.96);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(sweetFinisherImg, SWEET_FINISHER_URL, activeGroup);

  const sweetVictoryImg = new Image();
  sweetVictoryImg.onload = () => {
    try {
      const nw = sweetVictoryImg.naturalWidth;
      const nh = sweetVictoryImg.naturalHeight;
      sweetScienceFrames.victory = extractUnderDogCell(
        sweetVictoryImg,
        Math.round(0.05 * nw),
        Math.round(0.236 * nh),
        Math.round((0.95 - 0.05) * nw),
        Math.round((0.768 - 0.236) * nh),
        184,
        28,
        16
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(sweetVictoryImg, SWEET_VICTORY_URL, activeGroup);

  const sweetSolidComboImg = new Image();
  sweetSolidComboImg.onload = () => {
    try {
      const nw = sweetSolidComboImg.naturalWidth;
      const nh = sweetSolidComboImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 192
      ) =>
        extractUnderDogCell(
          sweetSolidComboImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          28,
          16
        );
      sweetScienceFrames.solidJab = cell(0.32, 0.1, 0.72, 0.296, 192);
      sweetScienceFrames.solidCross = cell(0.32, 0.305, 0.72, 0.502, 196);
      sweetScienceFrames.guardIdle = cell(0.34, 0.51, 0.66, 0.706, 168);
      sweetScienceFrames.solidHook = cell(0.31, 0.715, 0.72, 0.908, 196);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(sweetSolidComboImg, SWEET_SOLID_COMBO_URL, activeGroup);

  const sweetDizzyImg = new Image();
  sweetDizzyImg.onload = () => {
    try {
      const nw = sweetDizzyImg.naturalWidth;
      const nh = sweetDizzyImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number
      ) =>
        extractUnderDogCell(
          sweetDizzyImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          32,
          15
        );
      sweetScienceFrames.dizzy0 = cell(0.366, 0.107, 0.634, 0.288, 156);
      sweetScienceFrames.dizzy1 = cell(0.364, 0.312, 0.636, 0.493, 158);
      sweetScienceFrames.dizzy2 = cell(0.362, 0.517, 0.638, 0.698, 158);
      sweetScienceFrames.dizzy3 = cell(0.334, 0.722, 0.666, 0.903, 168);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(sweetDizzyImg, SWEET_DIZZY_URL, activeGroup);

  const sweetSlipImg = new Image();
  sweetSlipImg.onload = () => {
    try {
      const nw = sweetSlipImg.naturalWidth;
      const nh = sweetSlipImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number,
        maskCorner?: { rx0: number; ry0: number; rx1: number; ry1: number }
      ) =>
        extractUnderDogCell(
          sweetSlipImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          30,
          16,
          maskCorner
        );
      // 4-step slip/weave strip (upright -> lean-back slip -> low crouch weave -> spring forward)
      sweetScienceFrames.slip0 = cell(0.02, 0.324, 0.244, 0.506, 168);
      sweetScienceFrames.slip1 = cell(0.244, 0.324, 0.484, 0.506, 176);
      sweetScienceFrames.slip2 = cell(0.484, 0.324, 0.73, 0.506, 184, {
        rx0: 0.935,
        ry0: 0.72,
        rx1: 1.0,
        ry1: 1.0,
      });
      sweetScienceFrames.slip3 = cell(0.716, 0.324, 0.982, 0.506, 184, {
        rx0: 0.0,
        ry0: 0.36,
        rx1: 0.058,
        ry1: 0.66,
      });
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(sweetSlipImg, SWEET_SLIP_URL, activeGroup);

  // Pre-cut transparent PNGs: Sweet Science 4-frame impact/stagger & 4-frame victory celebration
  const loadSweetPng = (
    url: string,
    assign: (c: HTMLCanvasElement) => void
  ) => {
    const img = new Image();
    img.onload = () => {
      try {
        if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const cctx = c.getContext('2d');
        if (!cctx) return;
        cctx.drawImage(img, 0, 0);
        assign(c);
      } catch {
        // Ignore decode errors
      }
    };
    enqueueFighterSheet(img, url, activeGroup);
  };
  loadSweetPng('/assets/sprites/champ_sugar/hit_new.png', (c) => {
    sweetScienceFrames.hitNew = c;
  });
  loadSweetPng('/assets/sprites/champ_sugar/stagger_new.png', (c) => {
    sweetScienceFrames.staggerNew = c;
  });
  loadSweetPng('/assets/sprites/champ_sugar/dizzy_a.png', (c) => {
    sweetScienceFrames.dizzyNewA = c;
  });
  loadSweetPng('/assets/sprites/champ_sugar/dizzy_b.png', (c) => {
    sweetScienceFrames.dizzyNewB = c;
  });
  loadSweetPng('/assets/sprites/champ_sugar/victory0.png', (c) => {
    sweetScienceFrames.victory0 = c;
  });
  loadSweetPng('/assets/sprites/champ_sugar/victory1.png', (c) => {
    sweetScienceFrames.victory1 = c;
  });
  loadSweetPng('/assets/sprites/champ_sugar/victory2.png', (c) => {
    sweetScienceFrames.victory2 = c;
  });
  loadSweetPng('/assets/sprites/champ_sugar/victory3.png', (c) => {
    sweetScienceFrames.victory3 = c;
  });
  }

  // Load Round 3 HitMan-level untouchable Brick Runner sprites (run w/ brick, wait, 3-stage throw + brick, grin sprint empty)
  if (shouldLoad('rd3_brick')) {
  const rd3EmptyImg = new Image();
  rd3EmptyImg.onload = () => {
    try {
      const nw = rd3EmptyImg.naturalWidth;
      const nh = rd3EmptyImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        maskCorner?: { rx0: number; ry0: number; rx1: number; ry1: number }
      ) =>
        extractUnderDogCell(
          rd3EmptyImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          148,
          28,
          14,
          maskCorner
        );
      rd3BrickRunnerFrames.runEmpty0 = cell(0.012, 0.255, 0.316, 0.700);
      rd3BrickRunnerFrames.runEmpty1 = cell(0.320, 0.255, 0.654, 0.700, {
        rx0: 0.90,
        ry0: 0.45,
        rx1: 1.0,
        ry1: 1.0,
      });
      rd3BrickRunnerFrames.runEmpty2 = cell(0.614, 0.255, 0.968, 0.700, {
        rx0: 0.0,
        ry0: 0.0,
        rx1: 0.08,
        ry1: 0.56,
      });
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(rd3EmptyImg, RD3_BRICK_RUN_EMPTY_URL, activeGroup);

  const rd3WaitImg = new Image();
  rd3WaitImg.onload = () => {
    try {
      const nw = rd3WaitImg.naturalWidth;
      const nh = rd3WaitImg.naturalHeight;
      rd3BrickRunnerFrames.wait = extractUnderDogCell(
        rd3WaitImg,
        Math.round(0.080 * nw),
        Math.round(0.032 * nh),
        Math.round((0.980 - 0.080) * nw),
        Math.round((0.890 - 0.032) * nh),
        148,
        28,
        14
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(rd3WaitImg, RD3_BRICK_WAIT_URL, activeGroup);

  const rd3ThrowImg = new Image();
  rd3ThrowImg.onload = () => {
    try {
      const nw = rd3ThrowImg.naturalWidth;
      const nh = rd3ThrowImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 152,
        maskCorner?:
          | { rx0: number; ry0: number; rx1: number; ry1: number }
          | Array<{ rx0: number; ry0: number; rx1: number; ry1: number }>
      ) =>
        extractUnderDogCell(
          rd3ThrowImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          28,
          14,
          maskCorner
        );
      rd3BrickRunnerFrames.throwWindup = cell(0.015, 0.275, 0.280, 0.672, 146);
      rd3BrickRunnerFrames.throwAim = cell(0.278, 0.270, 0.594, 0.678, 154, {
        rx0: 0.86,
        ry0: 0.48,
        rx1: 1.0,
        ry1: 1.0,
      });
      rd3BrickRunnerFrames.throwRelease = cell(0.562, 0.244, 0.982, 0.670, 162, [
        { rx0: 0.55, ry0: 0.0, rx1: 1.0, ry1: 0.10 },
        { rx0: 0.0, ry0: 0.24, rx1: 0.045, ry1: 0.50 },
      ]);
      rd3BrickRunnerFrames.brickSprite = cell(0.795, 0.170, 0.945, 0.265, 64);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(rd3ThrowImg, RD3_BRICK_THROW_URL, activeGroup);

  const rd3RunBrickImg = new Image();
  rd3RunBrickImg.onload = () => {
    try {
      const nw = rd3RunBrickImg.naturalWidth;
      const nh = rd3RunBrickImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        maskCorner?:
          | { rx0: number; ry0: number; rx1: number; ry1: number }
          | Array<{ rx0: number; ry0: number; rx1: number; ry1: number }>
      ) =>
        extractUnderDogCell(
          rd3RunBrickImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          148,
          28,
          14,
          maskCorner
        );
      rd3BrickRunnerFrames.runBrick0 = cell(0.042, 0.305, 0.366, 0.585, {
        rx0: 0.87,
        ry0: 0.48,
        rx1: 1.0,
        ry1: 1.0,
      });
      rd3BrickRunnerFrames.runBrick1 = cell(0.312, 0.305, 0.668, 0.585, [
        { rx0: 0.0, ry0: 0.0, rx1: 0.105, ry1: 0.48 },
        { rx0: 0.94, ry0: 0.44, rx1: 1.0, ry1: 0.72 },
      ]);
      rd3BrickRunnerFrames.runBrick2 = cell(0.620, 0.305, 0.960, 0.585, {
        rx0: 0.0,
        ry0: 0.0,
        rx1: 0.105,
        ry1: 0.48,
      });
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(rd3RunBrickImg, RD3_BRICK_RUN_BRICK_URL, activeGroup);
  }

  if (shouldLoad('ghost')) {
  const ghostBoxingImg = new Image();
  ghostBoxingImg.onload = () => {
    try {
      const nw = ghostBoxingImg.naturalWidth;
      const nh = ghostBoxingImg.naturalHeight;
      const cell = (rx0: number, rx1: number) =>
        extractUnderDogCell(
          ghostBoxingImg,
          Math.round(rx0 * nw),
          Math.round(0.215 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((0.71 - 0.215) * nh),
          148,
          28,
          14
        );
      ghostFrames.stance0 = cell(0.002, 0.198);
      ghostFrames.stance1 = cell(0.202, 0.398);
      ghostFrames.stance2 = cell(0.402, 0.598);
      ghostFrames.stance3 = cell(0.602, 0.798);
      ghostFrames.stance4 = cell(0.802, 0.998);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(ghostBoxingImg, GHOST_BOXING_SHEET_URL, activeGroup);

  const ghost3HitImg = new Image();
  ghost3HitImg.onload = () => {
    try {
      const nw = ghost3HitImg.naturalWidth;
      const nh = ghost3HitImg.naturalHeight;
      ghostFrames.threeHitPunch = extractUnderDogCell(
        ghost3HitImg,
        Math.round(0.06 * nw),
        Math.round(0.04 * nh),
        Math.round((0.96 - 0.06) * nw),
        Math.round((0.885 - 0.04) * nh),
        172,
        18,
        12,
        undefined,
        [
          { rx0: 0.44, ry0: 0.04, rx1: 1.0, ry1: 0.36 },
          { rx0: 0.46, ry0: 0.49, rx1: 1.0, ry1: 0.78 },
        ]
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(ghost3HitImg, GHOST_3HIT_PUNCH_URL, activeGroup);

  const ghostPosesImg = new Image();
  ghostPosesImg.onload = () => {
    try {
      const nw = ghostPosesImg.naturalWidth;
      const nh = ghostPosesImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 152,
        outerTol = 26,
        maskCorner?:
          | { rx0: number; ry0: number; rx1: number; ry1: number }
          | Array<{ rx0: number; ry0: number; rx1: number; ry1: number }>,
        smokyZones?: Array<{ rx0: number; ry0: number; rx1: number; ry1: number }>
      ) =>
        extractUnderDogCell(
          ghostPosesImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          outerTol,
          14,
          maskCorner,
          smokyZones
        );
      ghostFrames.standIdle = cell(0.055, 0.180, 0.275, 0.344, 148, 28);
      ghostFrames.hit = cell(0.355, 0.178, 0.61, 0.344, 152, 24);
      ghostFrames.dodge = cell(0.64, 0.178, 0.935, 0.344, 154, 28);
      ghostFrames.down = cell(0.038, 0.415, 0.33, 0.531, 162, 28);
      ghostFrames.slideJab = cell(
        0.35,
        0.37,
        0.722,
        0.531,
        172,
        18,
        [
          { rx0: 0.92, ry0: 0.44, rx1: 1.0, ry1: 1.0 },
          { rx0: 0.94, ry0: 0.0, rx1: 1.0, ry1: 0.3 },
        ],
        [{ rx0: 0.56, ry0: 0.08, rx1: 1.0, ry1: 0.76 }]
      );
      ghostFrames.stagger = cell(0.06, 0.566, 0.285, 0.716, 148, 28);
      ghostFrames.dodgeCrouch = cell(0.36, 0.566, 0.615, 0.716, 150, 28);
      ghostFrames.guard = cell(0.675, 0.562, 0.935, 0.716, 150, 28);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(ghostPosesImg, GHOST_POSES_SHEET_URL, activeGroup);

  const ghostDizzyImg = new Image();
  ghostDizzyImg.onload = () => {
    try {
      const nw = ghostDizzyImg.naturalWidth;
      const nh = ghostDizzyImg.naturalHeight;
      const card = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          ghostDizzyImg,
          Math.round(0.356 * nw),
          Math.round(ry0 * nh),
          Math.round((0.644 - 0.356) * nw),
          Math.round((ry1 - ry0) * nh),
          156,
          34,
          20
        );
      ghostFrames.dizzy0 = card(0.11, 0.283);
      ghostFrames.dizzy1 = card(0.315, 0.489);
      ghostFrames.dizzy2 = card(0.521, 0.694);
      ghostFrames.dizzy3 = card(0.726, 0.899);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(ghostDizzyImg, GHOST_DIZZY_URL, activeGroup);

  const ghostVictoryImg = new Image();
  ghostVictoryImg.onload = () => {
    try {
      const nw = ghostVictoryImg.naturalWidth;
      const nh = ghostVictoryImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 148
      ) =>
        extractUnderDogCell(
          ghostVictoryImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          36,
          22
        );
      ghostFrames.victory0 = cell(0.292, 0.128, 0.708, 0.358, 160);
      ghostFrames.victory1 = cell(0.202, 0.695, 0.396, 0.85, 148);
      ghostFrames.victory2 = cell(0.402, 0.695, 0.596, 0.85, 148);
      ghostFrames.victory3 = cell(0.602, 0.695, 0.796, 0.85, 148);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(ghostVictoryImg, GHOST_VICTORY_URL, activeGroup);

  const loadGhostPng = (
    url: string,
    assign: (canvas: HTMLCanvasElement) => void
  ) => {
    const img = new Image();
    img.onload = () => {
      try {
        if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const cctx = c.getContext('2d');
        if (!cctx) return;
        cctx.drawImage(img, 0, 0);
        assign(c);
      } catch {
        // Ignore decode errors
      }
    };
    enqueueFighterSheet(img, url, activeGroup);
  };
  loadGhostPng('/assets/sprites/ghost/walk0.png', (c) => {
    ghostFrames.walk0 = c;
  });
  loadGhostPng('/assets/sprites/ghost/walk1.png', (c) => {
    ghostFrames.walk1 = c;
  });
  loadGhostPng('/assets/sprites/ghost/walk2.png', (c) => {
    ghostFrames.walk2 = c;
  });
  loadGhostPng('/assets/sprites/ghost/walk3.png', (c) => {
    ghostFrames.walk3 = c;
  });
  loadGhostPng('/assets/sprites/ghost/walk4.png', (c) => {
    ghostFrames.walk4 = c;
  });
  loadGhostPng('/assets/sprites/ghost/stagger.png', (c) => {
    ghostFrames.kdStagger = c;
  });
  loadGhostPng('/assets/sprites/ghost/fall.png', (c) => {
    ghostFrames.fall = c;
  });
  loadGhostPng('/assets/sprites/ghost/down.png', (c) => {
    ghostFrames.kdDown = c;
  });
  loadGhostPng('/assets/sprites/ghost/kneel.png', (c) => {
    ghostFrames.kneel = c;
  });
  loadGhostPng('/assets/sprites/ghost/stand.png', (c) => {
    ghostFrames.stand = c;
  });
  }

  if (shouldLoad('coach')) {
  const coachDuckOverhandImg = new Image();
  coachDuckOverhandImg.onload = () => {
    try {
      const nw = coachDuckOverhandImg.naturalWidth;
      const nh = coachDuckOverhandImg.naturalHeight;
      coachFrames.duckOverhand = extractUnderDogCell(
        coachDuckOverhandImg,
        0,
        0,
        nw,
        nh,
        164,
        26,
        14,
        [
          { rx0: 0, ry0: 0.33, rx1: 0.16, ry1: 0.72 },
          { rx0: 0.86, ry0: 0.34, rx1: 1.0, ry1: 0.98 },
        ]
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(coachDuckOverhandImg, COACH_DUCK_OVERHAND_URL, activeGroup);

  const coachKoImg = new Image();
  coachKoImg.onload = () => {
    try {
      const nw = coachKoImg.naturalWidth;
      const nh = coachKoImg.naturalHeight;
      coachFrames.down = extractUnderDogCell(
        coachKoImg,
        Math.round(0.166 * nw),
        Math.round(0.093 * nh),
        Math.round((0.877 - 0.166) * nw),
        Math.round((0.914 - 0.093) * nh),
        190,
        26,
        12
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(coachKoImg, COACH_KO_URL, activeGroup);

  const coachDizzyImg = new Image();
  coachDizzyImg.onload = () => {
    try {
      const nw = coachDizzyImg.naturalWidth;
      const nh = coachDizzyImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number
      ) =>
        extractUnderDogCell(
          coachDizzyImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          26,
          12
        );
      coachFrames.dizzy0 = cell(0.354, 0.105, 0.646, 0.289, 160);
      coachFrames.dizzy1 = cell(0.352, 0.31, 0.648, 0.494, 160);
      coachFrames.dizzy2 = cell(0.348, 0.515, 0.652, 0.699, 162);
      coachFrames.dizzy3 = cell(0.326, 0.72, 0.674, 0.904, 168);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(coachDizzyImg, COACH_DIZZY_URL, activeGroup);

  const loadCoach4RowSheet = (
    url: string,
    boxes: Array<[number, number, number, number, number]>,
    assign: (frames: Array<HTMLCanvasElement | null>) => void
  ) => {
    const img = new Image();
    img.onload = () => {
      try {
        const nw = img.naturalWidth;
        const nh = img.naturalHeight;
        const extracted = boxes.map((b) =>
          extractUnderDogCell(
            img,
            Math.round(b[0] * nw),
            Math.round(b[1] * nh),
            Math.round((b[2] - b[0]) * nw),
            Math.round((b[3] - b[1]) * nh),
            b[4],
            26,
            12
          )
        );
        assign(extracted);
      } catch {
        // Ignore extraction errors
      }
    };
    enqueueFighterSheet(img, url, activeGroup);
  };

  loadCoach4RowSheet(
    COACH_WALK_URL,
    [
      [0.358, 0.107, 0.639, 0.284, 152],
      [0.376, 0.312, 0.62, 0.49, 152],
      [0.358, 0.517, 0.635, 0.695, 152],
      [0.372, 0.722, 0.624, 0.9, 152],
    ],
    ([f0, f1, f2, f3]) => {
      coachFrames.walk0 = f0;
      coachFrames.walk1 = f1;
      coachFrames.walk2 = f2;
      coachFrames.walk3 = f3;
    }
  );

  loadCoach4RowSheet(
    COACH_GUARD_URL,
    [
      [0.387, 0.107, 0.609, 0.284, 148],
      [0.383, 0.312, 0.613, 0.49, 148],
      [0.383, 0.517, 0.613, 0.695, 148],
      [0.387, 0.722, 0.609, 0.9, 148],
    ],
    ([f0, f1, f2, f3]) => {
      coachFrames.guard0 = f0;
      coachFrames.guard1 = f1;
      coachFrames.guard2 = f2;
      coachFrames.guard3 = f3;
    }
  );

  loadCoach4RowSheet(
    COACH_SWIRL_DODGE_URL,
    [
      [0.343, 0.107, 0.654, 0.284, 164],
      [0.343, 0.312, 0.654, 0.49, 164],
      [0.343, 0.517, 0.65, 0.695, 164],
      [0.343, 0.722, 0.654, 0.9, 164],
    ],
    ([f0, f1, f2, f3]) => {
      coachFrames.dodge0 = f0;
      coachFrames.dodge1 = f1;
      coachFrames.dodge2 = f2;
      coachFrames.dodge3 = f3;
    }
  );

  loadCoach4RowSheet(
    COACH_JABS_URL,
    [
      [0.35, 0.107, 0.646, 0.284, 174],
      [0.35, 0.314, 0.646, 0.488, 174],
      [0.332, 0.519, 0.665, 0.693, 174],
      [0.324, 0.724, 0.672, 0.898, 174],
    ],
    ([f0, f1, f2, f3]) => {
      coachFrames.cross0 = f0;
      coachFrames.cross1 = f1;
      coachFrames.jab0 = f2;
      coachFrames.jab1 = f3;
    }
  );

  loadCoach4RowSheet(
    COACH_KNEEL_COMBO_URL,
    [
      [0.354, 0.107, 0.642, 0.284, 158],
      [0.354, 0.312, 0.642, 0.49, 174],
      [0.346, 0.517, 0.65, 0.695, 178],
      [0.346, 0.722, 0.65, 0.9, 182],
    ],
    ([f0, f1, f2, f3]) => {
      coachFrames.kneel = f0;
      coachFrames.power0 = f1;
      coachFrames.power1 = f2;
      coachFrames.power2 = f3;
    }
  );

  const coachVictoryImg = new Image();
  coachVictoryImg.onload = () => {
    try {
      const nw = coachVictoryImg.naturalWidth;
      const nh = coachVictoryImg.naturalHeight;
      coachFrames.victory = extractUnderDogCell(
        coachVictoryImg,
        Math.round(0.304 * nw),
        Math.round(0.078 * nh),
        Math.round((0.746 - 0.304) * nw),
        Math.round((0.896 - 0.078) * nh),
        168,
        26,
        12
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(coachVictoryImg, COACH_VICTORY_URL, activeGroup);

  const loadCoachPng = (
    url: string,
    assign: (canvas: HTMLCanvasElement) => void
  ) => {
    const img = new Image();
    img.onload = () => {
      try {
        if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const cctx = c.getContext('2d');
        if (!cctx) return;
        cctx.drawImage(img, 0, 0);
        assign(c);
      } catch {
        // Ignore decode errors
      }
    };
    enqueueFighterSheet(img, url, activeGroup);
  };
  loadCoachPng('/assets/sprites/coach/victory0.png', (c) => {
    coachFrames.victory0 = c;
  });
  loadCoachPng('/assets/sprites/coach/victory1.png', (c) => {
    coachFrames.victory1 = c;
  });
  loadCoachPng('/assets/sprites/coach/victory2.png', (c) => {
    coachFrames.victory2 = c;
  });
  loadCoachPng('/assets/sprites/coach/victory3.png', (c) => {
    coachFrames.victory3 = c;
  });
  }

  // Round 9 Hallway Sub-Boss "White Tiger" custom sprite sheets
  if (shouldLoad('white_tiger')) {
  const wtWalkImg = new Image();
  wtWalkImg.onload = () => {
    try {
      const nw = wtWalkImg.naturalWidth;
      const nh = wtWalkImg.naturalHeight;
      const cell = (rx0: number, ry0: number, rx1: number, ry1: number) =>
        extractUnderDogCell(
          wtWalkImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          156,
          46,
          24
        );
      whiteTigerFrames.walk0 = cell(0.394, 0.106, 0.605, 0.287);
      whiteTigerFrames.walk1 = cell(0.398, 0.312, 0.6, 0.492);
      whiteTigerFrames.walk2 = cell(0.37, 0.517, 0.628, 0.696);
      whiteTigerFrames.walk3 = cell(0.398, 0.722, 0.6, 0.902);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(wtWalkImg, WHITE_TIGER_WALK_URL, activeGroup);

  const wtStandImg = new Image();
  wtStandImg.onload = () => {
    try {
      const nw = wtStandImg.naturalWidth;
      const nh = wtStandImg.naturalHeight;
      whiteTigerFrames.stand = extractUnderDogCell(
        wtStandImg,
        Math.round(0.14 * nw),
        Math.round(0.15 * nh),
        Math.round(0.73 * nw),
        Math.round(0.55 * nh),
        160,
        46,
        24
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(wtStandImg, WHITE_TIGER_STAND_URL, activeGroup);

  const wtGuardImg = new Image();
  wtGuardImg.onload = () => {
    try {
      const nw = wtGuardImg.naturalWidth;
      const nh = wtGuardImg.naturalHeight;
      whiteTigerFrames.guard = extractUnderDogCell(
        wtGuardImg,
        Math.round(0.14 * nw),
        Math.round(0.15 * nh),
        Math.round(0.73 * nw),
        Math.round(0.55 * nh),
        160,
        46,
        24
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(wtGuardImg, WHITE_TIGER_GUARD_URL, activeGroup);

  const wtPunchImg = new Image();
  wtPunchImg.onload = () => {
    try {
      const nw = wtPunchImg.naturalWidth;
      const nh = wtPunchImg.naturalHeight;
      const cell = (rx0: number, ry0: number, rx1: number, ry1: number) =>
        extractUnderDogCell(
          wtPunchImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          176,
          48,
          26
        );
      whiteTigerFrames.jab = cell(0.032, 0.328, 0.356, 0.502);
      whiteTigerFrames.hook = cell(0.362, 0.328, 0.648, 0.502);
      whiteTigerFrames.cross = cell(0.65, 0.328, 0.972, 0.502);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(wtPunchImg, WHITE_TIGER_PUNCHES_URL, activeGroup);

  const wtPounce5Img = new Image();
  wtPounce5Img.onload = () => {
    try {
      const nw = wtPounce5Img.naturalWidth;
      const nh = wtPounce5Img.naturalHeight;
      whiteTigerFrames.pounce0 = extractUnderDogCell(
        wtPounce5Img,
        Math.round(0.012 * nw),
        Math.round(0.372 * nh),
        Math.round((0.19 - 0.012) * nw),
        Math.round((0.48 - 0.372) * nh),
        162,
        48,
        24
      );
      whiteTigerFrames.pounce1 = extractUnderDogCell(
        wtPounce5Img,
        Math.round(0.184 * nw),
        Math.round(0.36 * nh),
        Math.round((0.394 - 0.184) * nw),
        Math.round((0.48 - 0.36) * nh),
        168,
        48,
        24,
        { rx0: 0.86, ry0: 0.64, rx1: 1.0, ry1: 1.0 }
      );
      whiteTigerFrames.pounce2 = extractUnderDogCell(
        wtPounce5Img,
        Math.round(0.38 * nw),
        Math.round(0.358 * nh),
        Math.round((0.62 - 0.38) * nw),
        Math.round((0.48 - 0.358) * nh),
        176,
        48,
        24,
        [
          { rx0: 0.0, ry0: 0.3, rx1: 0.08, ry1: 0.6 },
          { rx0: 0.9, ry0: 0.7, rx1: 1.0, ry1: 1.0 },
        ]
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(wtPounce5Img, WHITE_TIGER_POUNCE5_URL, activeGroup);

  const wtImpact2Img = new Image();
  wtImpact2Img.onload = () => {
    try {
      const nw = wtImpact2Img.naturalWidth;
      const nh = wtImpact2Img.naturalHeight;
      whiteTigerFrames.pounceHit = extractUnderDogCell(
        wtImpact2Img,
        Math.round(0.045 * nw),
        Math.round(0.316 * nh),
        Math.round((0.598 - 0.045) * nw),
        Math.round((0.51 - 0.316) * nh),
        196,
        38,
        12,
        { rx0: 0.84, ry0: 0.8, rx1: 1.0, ry1: 1.0 }
      );
      whiteTigerFrames.idle0 = extractUnderDogCell(
        wtImpact2Img,
        Math.round(0.525 * nw),
        Math.round(0.335 * nh),
        Math.round((0.915 - 0.525) * nw),
        Math.round((0.525 - 0.335) * nh),
        168,
        38,
        12,
        { rx0: 0.0, ry0: 0.0, rx1: 0.22, ry1: 0.52 }
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(wtImpact2Img, WHITE_TIGER_IMPACT2_URL, activeGroup);

  const wtClawImg = new Image();
  wtClawImg.onload = () => {
    try {
      const nw = wtClawImg.naturalWidth;
      const nh = wtClawImg.naturalHeight;
      whiteTigerFrames.tigerClaw = extractUnderDogCell(
        wtClawImg,
        Math.round(0.172 * nw),
        Math.round(0.058 * nh),
        Math.round((0.834 - 0.172) * nw),
        Math.round((0.925 - 0.058) * nh),
        210,
        50,
        26
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(wtClawImg, WHITE_TIGER_CLAW_URL, activeGroup);

  const wtRoarImg = new Image();
  wtRoarImg.onload = () => {
    try {
      const nw = wtRoarImg.naturalWidth;
      const nh = wtRoarImg.naturalHeight;
      const cell = (rx0: number, ry0: number, rx1: number, ry1: number) =>
        extractUnderDogCell(
          wtRoarImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          176,
          46,
          22
        );
      whiteTigerFrames.roar0 = cell(0.295, 0.102, 0.705, 0.29);
      whiteTigerFrames.roar1 = cell(0.275, 0.31, 0.725, 0.496);
      whiteTigerFrames.roar2 = cell(0.285, 0.514, 0.715, 0.701);
      whiteTigerFrames.roar3 = cell(0.28, 0.718, 0.72, 0.906);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(wtRoarImg, WHITE_TIGER_ROAR_URL, activeGroup);

  const wtRecoveryImg = new Image();
  wtRecoveryImg.onload = () => {
    try {
      const nw = wtRecoveryImg.naturalWidth;
      const nh = wtRecoveryImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 164,
        maskCorner?: { rx0: number; ry0: number; rx1: number; ry1: number }
      ) =>
        extractUnderDogCell(
          wtRecoveryImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          42,
          18,
          maskCorner
        );
      // Row 1: Dizzy / Dazed Walk (4 frames)
      whiteTigerFrames.dizzy0 = cell(0.118, 0.264, 0.285, 0.36, 158, {
        rx0: 0.0,
        ry0: 0.0,
        rx1: 0.22,
        ry1: 0.14,
      });
      whiteTigerFrames.dizzy1 = cell(0.318, 0.264, 0.495, 0.36, 158);
      whiteTigerFrames.dizzy2 = cell(0.522, 0.264, 0.684, 0.36, 158);
      whiteTigerFrames.dizzy3 = cell(0.718, 0.264, 0.88, 0.36, 158);
      // Row 2: Knocked Down (2 falling frames + 2 flat KO frames)
      whiteTigerFrames.fall0 = cell(0.08, 0.369, 0.282, 0.432, 174);
      whiteTigerFrames.fall1 = cell(0.288, 0.369, 0.498, 0.432, 178);
      whiteTigerFrames.down0 = cell(0.506, 0.369, 0.702, 0.432, 178);
      whiteTigerFrames.down1 = cell(0.708, 0.369, 0.916, 0.432, 180);
      // Row 3: Getting Up / Recovery (4 frames)
      whiteTigerFrames.getup0 = cell(0.082, 0.455, 0.296, 0.517, 176);
      whiteTigerFrames.getup1 = cell(0.306, 0.445, 0.492, 0.517, 168);
      whiteTigerFrames.kneel = cell(0.528, 0.435, 0.682, 0.517, 156);
      whiteTigerFrames.ready = cell(0.736, 0.431, 0.876, 0.517, 152);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(wtRecoveryImg, WHITE_TIGER_RECOVERY_URL, activeGroup);

  // Pre-cut transparent PNGs: crisp stance + 4-frame hit/dark-aura rage/stagger/rage_ready
  const loadWhiteTigerPng = (
    url: string,
    assign: (c: HTMLCanvasElement) => void
  ) => {
    const img = new Image();
    img.onload = () => {
      try {
        if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const cctx = c.getContext('2d');
        if (!cctx) return;
        cctx.drawImage(img, 0, 0);
        assign(c);
      } catch {
        // Ignore decode errors
      }
    };
    enqueueFighterSheet(img, url, activeGroup);
  };
  loadWhiteTigerPng('/assets/sprites/white_tiger/stance.png', (c) => {
    whiteTigerFrames.stanceNew = c;
  });
  loadWhiteTigerPng('/assets/sprites/white_tiger/hit.png', (c) => {
    whiteTigerFrames.hit = c;
  });
  loadWhiteTigerPng('/assets/sprites/white_tiger/rage.png', (c) => {
    whiteTigerFrames.rage = c;
  });
  loadWhiteTigerPng('/assets/sprites/white_tiger/stagger.png', (c) => {
    whiteTigerFrames.stagger = c;
  });
  loadWhiteTigerPng('/assets/sprites/white_tiger/rage_ready.png', (c) => {
    whiteTigerFrames.rageReady = c;
  });
  }

  if (shouldLoad('champ_champ')) {
  // The Champ's signature Sliding 1-2 Uppercut sprites (Hit 1 = Left Uppercut, Hit 2 = Right Uppercut)
  // Both share identical 1080x2340 registration (minX=165..992, minY=403..1617, footCenterRatio=0.387)
  const champUpper1Img = new Image();
  champUpper1Img.onload = () => {
    try {
      const nw = champUpper1Img.naturalWidth;
      const nh = champUpper1Img.naturalHeight;
      champChampPunchFrames.uppercut1 = extractUnderDogCell(
        champUpper1Img,
        Math.round(0.1417 * nw),
        Math.round(0.1671 * nh),
        Math.round((0.9287 - 0.1417) * nw),
        Math.round((0.6962 - 0.1671) * nh),
        166,
        28,
        12
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(champUpper1Img, CHAMP_UPPERCUT_LEFT_URL, activeGroup);

  const champUpper2Img = new Image();
  champUpper2Img.onload = () => {
    try {
      const nw = champUpper2Img.naturalWidth;
      const nh = champUpper2Img.naturalHeight;
      champChampPunchFrames.uppercut2 = extractUnderDogCell(
        champUpper2Img,
        Math.round(0.1417 * nw),
        Math.round(0.1671 * nh),
        Math.round((0.9296 - 0.1417) * nw),
        Math.round((0.6962 - 0.1671) * nh),
        166,
        28,
        12
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(champUpper2Img, CHAMP_UPPERCUT_RIGHT_URL, activeGroup);

  const champFreqPunchImg = new Image();
  champFreqPunchImg.onload = () => {
    try {
      const nw = champFreqPunchImg.naturalWidth;
      const nh = champFreqPunchImg.naturalHeight;
      const cell = (
        rx0: number,
        rx1: number,
        workW = 152,
        maskCorner?:
          | { rx0: number; ry0: number; rx1: number; ry1: number }
          | Array<{ rx0: number; ry0: number; rx1: number; ry1: number }>
      ) =>
        extractUnderDogCell(
          champFreqPunchImg,
          Math.round(rx0 * nw),
          Math.round(0.436 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((0.506 - 0.436) * nh),
          workW,
          28,
          14,
          maskCorner
        );
      champChampPunchFrames.freq1 = cell(0.246, 0.388, 150);
      champChampPunchFrames.freq2 = cell(0.408, 0.558, 154);
      champChampPunchFrames.freq3 = cell(0.568, 0.706, 154);
      champChampPunchFrames.freq4 = cell(0.722, 0.888, 170, [
        { rx0: 0.9, ry0: 0.78, rx1: 1.0, ry1: 1.0 },
        { rx0: 0.95, ry0: 0.0, rx1: 1.0, ry1: 0.12 },
      ]);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(champFreqPunchImg, CHAMP_FREQ_PUNCH_URL, activeGroup);

  const champKoPunchImg = new Image();
  champKoPunchImg.onload = () => {
    try {
      const nw = champKoPunchImg.naturalWidth;
      const nh = champKoPunchImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 168,
        maskCorner?:
          | { rx0: number; ry0: number; rx1: number; ry1: number }
          | Array<{ rx0: number; ry0: number; rx1: number; ry1: number }>
      ) =>
        extractUnderDogCell(
          champKoPunchImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          30,
          14,
          maskCorner
        );
      champChampPunchFrames.ko0 = cell(0.2, 0.092, 0.68, 0.3137, 158);
      champChampPunchFrames.ko1 = cell(0.2, 0.3137, 0.68, 0.4996, 162);
      champChampPunchFrames.ko2 = cell(0.14, 0.4996, 0.84, 0.685, 184, {
        rx0: 0.64,
        ry0: 0.86,
        rx1: 0.86,
        ry1: 1.0,
      });
      champChampPunchFrames.ko3 = cell(0.08, 0.652, 0.995, 0.908, 224, {
        rx0: 0.0,
        ry0: 0.0,
        rx1: 0.6,
        ry1: 0.14,
      });
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(champKoPunchImg, CHAMP_KO_PUNCH_URL, activeGroup);

  // Load The Champ's custom 4-frame golden-sparkle boxing walk sheet
  const champWalkImg = new Image();
  champWalkImg.onload = () => {
    try {
      const nw = champWalkImg.naturalWidth;
      const nh = champWalkImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          champWalkImg,
          Math.round(0.34 * nw),
          Math.round(ry0 * nh),
          Math.round(0.318 * nw),
          Math.round((ry1 - ry0) * nh),
          154,
          28,
          14
        );
      champChampPunchFrames.walk0 = cell(0.109, 0.287);
      champChampPunchFrames.walk1 = cell(0.314, 0.492);
      champChampPunchFrames.walk2 = cell(0.52, 0.697);
      champChampPunchFrames.walk3 = cell(0.725, 0.9);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(champWalkImg, CHAMP_WALK_URL, activeGroup);

  const champDamageKoImg = new Image();
  champDamageKoImg.onload = () => {
    try {
      const nw = champDamageKoImg.naturalWidth;
      const nh = champDamageKoImg.naturalHeight;
      const cell = (ry0: number, ry1: number, workW = 184) =>
        extractUnderDogCell(
          champDamageKoImg,
          Math.round(0.3 * nw),
          Math.round(ry0 * nh),
          Math.round((0.7 - 0.3) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          28,
          16
        );
      champChampPunchFrames.hit = cell(0.1, 0.296, 184);
      champChampPunchFrames.stagger = cell(0.305, 0.502, 176);
      champChampPunchFrames.down = cell(0.515, 0.702, 192);
      champChampPunchFrames.kneel = cell(0.715, 0.908, 176);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(champDamageKoImg, CHAMP_DAMAGE_KO_URL, activeGroup);

  const champVictoryImg = new Image();
  champVictoryImg.onload = () => {
    try {
      const nw = champVictoryImg.naturalWidth;
      const nh = champVictoryImg.naturalHeight;
      champChampPunchFrames.victory = extractUnderDogCell(
        champVictoryImg,
        Math.round(0.05 * nw),
        Math.round(0.224 * nh),
        Math.round((0.92 - 0.05) * nw),
        Math.round((0.785 - 0.224) * nh),
        184,
        28,
        16
      );
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(champVictoryImg, CHAMP_VICTORY_URL, activeGroup);

  const champDodgeImg = new Image();
  champDodgeImg.onload = () => {
    try {
      const nw = champDodgeImg.naturalWidth;
      const nh = champDodgeImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          champDodgeImg,
          Math.round(0.31 * nw),
          Math.round(ry0 * nh),
          Math.round((0.69 - 0.31) * nw),
          Math.round((ry1 - ry0) * nh),
          184,
          28,
          16
        );
      champChampPunchFrames.dodge0 = cell(0.098, 0.295);
      champChampPunchFrames.dodge1 = cell(0.308, 0.502);
      champChampPunchFrames.dodge2 = cell(0.508, 0.702);
      champChampPunchFrames.dodge3 = cell(0.718, 0.908);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(champDodgeImg, CHAMP_DODGE_URL, activeGroup);

  const champDizzyImg = new Image();
  champDizzyImg.onload = () => {
    try {
      const nw = champDizzyImg.naturalWidth;
      const nh = champDizzyImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number
      ) =>
        extractUnderDogCell(
          champDizzyImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          34,
          16
        );
      champChampPunchFrames.dizzy0 = cell(0.28, 0.095, 0.7, 0.292, 160);
      champChampPunchFrames.dizzy1 = cell(0.28, 0.298, 0.7, 0.496, 160);
      champChampPunchFrames.dizzy2 = cell(0.28, 0.502, 0.7, 0.7, 160);
      champChampPunchFrames.dizzy3 = cell(0.28, 0.706, 0.72, 0.905, 170);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(champDizzyImg, CHAMP_DIZZY_URL, activeGroup);

  // Load The Champ's custom 5-frame high-guard / block-walk sheet
  const champBlockImg = new Image();
  champBlockImg.onload = () => {
    try {
      const nw = champBlockImg.naturalWidth;
      const nh = champBlockImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          champBlockImg,
          Math.round(0.39 * nw),
          Math.round(ry0 * nh),
          Math.round(0.22 * nw),
          Math.round((ry1 - ry0) * nh),
          164,
          24,
          15
        );
      champChampPunchFrames.guard0 = cell(0.008, 0.203);
      champChampPunchFrames.guard1 = cell(0.208, 0.403);
      champChampPunchFrames.guard2 = cell(0.408, 0.603);
      champChampPunchFrames.guard3 = cell(0.608, 0.803);
      champChampPunchFrames.guard4 = cell(0.808, 0.999);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(champBlockImg, CHAMP_BLOCK_URL, activeGroup);

  // Pre-cut transparent PNGs: The Champ 4-frame gold-sparkle arms-crossed victory pose
  const loadChampPng = (
    url: string,
    assign: (c: HTMLCanvasElement) => void
  ) => {
    const img = new Image();
    img.onload = () => {
      try {
        if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const cctx = c.getContext('2d');
        if (!cctx) return;
        cctx.drawImage(img, 0, 0);
        assign(c);
      } catch {
        // Ignore decode errors
      }
    };
    enqueueFighterSheet(img, url, activeGroup);
  };
  loadChampPng('/assets/sprites/champ_champ/victory0.png', (c) => {
    champChampPunchFrames.victory0 = c;
  });
  loadChampPng('/assets/sprites/champ_champ/victory1.png', (c) => {
    champChampPunchFrames.victory1 = c;
  });
  loadChampPng('/assets/sprites/champ_champ/victory2.png', (c) => {
    champChampPunchFrames.victory2 = c;
  });
  loadChampPng('/assets/sprites/champ_champ/victory3.png', (c) => {
    champChampPunchFrames.victory3 = c;
  });
  }

  if (shouldLoad('champ_gypsy')) {
  const gypsySlideImg = new Image();
  gypsySlideImg.onload = () => {
    try {
      const nw = gypsySlideImg.naturalWidth;
      const nh = gypsySlideImg.naturalHeight;
      const cell = (rx0: number, ry0: number, rx1: number, ry1: number, workW = 196) =>
        extractUnderDogCell(
          gypsySlideImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          30,
          14
        );
      gypsyKingFrames.slide0 = cell(0.25, 0.104, 0.85, 0.296, 186);
      gypsyKingFrames.slide1 = cell(0.23, 0.306, 0.94, 0.492, 198);
      gypsyKingFrames.slide2 = cell(0.21, 0.5, 0.96, 0.694, 204);
      gypsyKingFrames.slide3 = cell(0.22, 0.699, 0.96, 0.896, 202);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(gypsySlideImg, GYPSY_SLIDE_SHEET_URL, activeGroup);

  const gypsyWalkImg = new Image();
  gypsyWalkImg.onload = () => {
    try {
      const nw = gypsyWalkImg.naturalWidth;
      const nh = gypsyWalkImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          gypsyWalkImg,
          Math.round(0.34 * nw),
          Math.round(ry0 * nh),
          Math.round((0.64 - 0.34) * nw),
          Math.round((ry1 - ry0) * nh),
          148,
          30,
          14
        );
      gypsyKingFrames.walk0 = cell(0.095, 0.258);
      gypsyKingFrames.walk1 = cell(0.259, 0.42);
      gypsyKingFrames.walk2 = cell(0.422, 0.584);
      gypsyKingFrames.walk3 = cell(0.586, 0.744);
      gypsyKingFrames.walk4 = cell(0.746, 0.908);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(gypsyWalkImg, GYPSY_WALK_SHEET_URL, activeGroup);

  const gypsyStagedImg = new Image();
  gypsyStagedImg.onload = () => {
    try {
      const nw = gypsyStagedImg.naturalWidth;
      const nh = gypsyStagedImg.naturalHeight;
      const cell = (rx0: number, ry0: number, rx1: number, ry1: number, workW = 176) =>
        extractUnderDogCell(
          gypsyStagedImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          30,
          14
        );
      gypsyKingFrames.overhandWindup = cell(0.26, 0.104, 0.66, 0.296, 162);
      gypsyKingFrames.overhandSwing = cell(0.22, 0.302, 0.71, 0.496, 176);
      gypsyKingFrames.explodeLunge = cell(0.18, 0.506, 0.7, 0.6846, 176);
      gypsyKingFrames.explodeImpact = cell(0.11, 0.6846, 0.96, 0.904, 224);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(gypsyStagedImg, GYPSY_STAGED_PUNCH_URL, activeGroup);

  const gypsyCoreImg = new Image();
  gypsyCoreImg.onload = () => {
    try {
      const nw = gypsyCoreImg.naturalWidth;
      const nh = gypsyCoreImg.naturalHeight;
      const cell = (rx0: number, ry0: number, rx1: number, ry1: number, workW = 158) =>
        extractUnderDogCell(
          gypsyCoreImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          30,
          14
        );
      gypsyKingFrames.neutral = cell(0.004, 0.128, 0.285, 0.292, 152);
      gypsyKingFrames.crouch = cell(0.29, 0.128, 0.498, 0.292, 148);
      gypsyKingFrames.guard = cell(0.506, 0.128, 0.722, 0.292, 150);
      gypsyKingFrames.jab = cell(0.724, 0.128, 0.998, 0.292, 162);
      gypsyKingFrames.counterCross = cell(0.025, 0.32, 0.412, 0.492, 182);
      gypsyKingFrames.uppercut = cell(0.416, 0.32, 0.692, 0.492, 158);
      gypsyKingFrames.hit = cell(0.706, 0.32, 0.972, 0.492, 162);
      gypsyKingFrames.stagger = cell(0.072, 0.516, 0.362, 0.68, 154);
      gypsyKingFrames.down = cell(0.39, 0.516, 0.835, 0.68, 182);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(gypsyCoreImg, GYPSY_CORE_SHEET_URL, activeGroup);

  const gypsyVictoryImg = new Image();
  gypsyVictoryImg.onload = () => {
    try {
      const nw = gypsyVictoryImg.naturalWidth;
      const nh = gypsyVictoryImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          gypsyVictoryImg,
          Math.round(0.32 * nw),
          Math.round(ry0 * nh),
          Math.round((0.68 - 0.32) * nw),
          Math.round((ry1 - ry0) * nh),
          176,
          28,
          16
        );
      gypsyKingFrames.victory0 = cell(0.102, 0.292);
      gypsyKingFrames.victory1 = cell(0.308, 0.498);
      gypsyKingFrames.victory2 = cell(0.512, 0.702);
      gypsyKingFrames.victory3 = cell(0.718, 0.908);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(gypsyVictoryImg, GYPSY_VICTORY_SHEET_URL, activeGroup);

  const gypsyDizzyImg = new Image();
  gypsyDizzyImg.onload = () => {
    try {
      const nw = gypsyDizzyImg.naturalWidth;
      const nh = gypsyDizzyImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW: number
      ) =>
        extractUnderDogCell(
          gypsyDizzyImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          36,
          18
        );
      gypsyKingFrames.dizzy0 = cell(0.356, 0.105, 0.644, 0.289, 160);
      gypsyKingFrames.dizzy1 = cell(0.352, 0.31, 0.648, 0.494, 160);
      gypsyKingFrames.dizzy2 = cell(0.354, 0.515, 0.646, 0.699, 160);
      gypsyKingFrames.dizzy3 = cell(0.318, 0.72, 0.682, 0.904, 172);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(gypsyDizzyImg, GYPSY_DIZZY_URL, activeGroup);

  // Pre-cut transparent PNGs: Gypsy King 3-frame kneel/getup & 4-frame tight walking block
  const loadGypsyPng = (
    url: string,
    assign: (c: HTMLCanvasElement) => void
  ) => {
    const img = new Image();
    img.onload = () => {
      try {
        if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const cctx = c.getContext('2d');
        if (!cctx) return;
        cctx.drawImage(img, 0, 0);
        assign(c);
      } catch {
        // Ignore decode errors
      }
    };
    enqueueFighterSheet(img, url, activeGroup);
  };
  loadGypsyPng('/assets/sprites/champ_gypsy/kneel0.png', (c) => {
    gypsyKingFrames.kneel0 = c;
  });
  loadGypsyPng('/assets/sprites/champ_gypsy/kneel1.png', (c) => {
    gypsyKingFrames.kneel1 = c;
  });
  loadGypsyPng('/assets/sprites/champ_gypsy/kneel2.png', (c) => {
    gypsyKingFrames.kneel2 = c;
  });
  loadGypsyPng('/assets/sprites/champ_gypsy/guard_walk0.png', (c) => {
    gypsyKingFrames.guardWalk0 = c;
  });
  loadGypsyPng('/assets/sprites/champ_gypsy/guard_walk1.png', (c) => {
    gypsyKingFrames.guardWalk1 = c;
  });
  loadGypsyPng('/assets/sprites/champ_gypsy/guard_walk2.png', (c) => {
    gypsyKingFrames.guardWalk2 = c;
  });
  loadGypsyPng('/assets/sprites/champ_gypsy/guard_walk3.png', (c) => {
    gypsyKingFrames.guardWalk3 = c;
  });
  }

  if (shouldLoad('mask_up')) {
  const maskUpPosesImg = new Image();
  maskUpPosesImg.onload = () => {
    try {
      const nw = maskUpPosesImg.naturalWidth;
      const nh = maskUpPosesImg.naturalHeight;
      const cell = (
        rx0: number,
        ry0: number,
        rx1: number,
        ry1: number,
        workW = 152,
        maskCorner?:
          | { rx0: number; ry0: number; rx1: number; ry1: number }
          | Array<{ rx0: number; ry0: number; rx1: number; ry1: number }>
      ) =>
        extractUnderDogCell(
          maskUpPosesImg,
          Math.round(rx0 * nw),
          Math.round(ry0 * nh),
          Math.round((rx1 - rx0) * nw),
          Math.round((ry1 - ry0) * nh),
          workW,
          28,
          14,
          maskCorner
        );
      maskUpFrames.idle0 = cell(0.0, 0.0, 0.242, 0.286, 148);
      maskUpFrames.idle1 = cell(0.262, 0.0, 0.484, 0.286, 144);
      maskUpFrames.guardStatic = cell(0.495, 0.002, 0.708, 0.286, 144);
      maskUpFrames.jab = cell(0.735, 0.012, 0.996, 0.286, 158);
      maskUpFrames.cross = cell(0.025, 0.290, 0.322, 0.553, 162);
      maskUpFrames.hook = cell(0.37, 0.290, 0.662, 0.542, 162);
      maskUpFrames.straight = cell(0.706, 0.290, 0.985, 0.553, 164);
      maskUpFrames.dodge = cell(0.04, 0.55, 0.3, 0.798, 152);
      maskUpFrames.uppercut = cell(0.386, 0.532, 0.61, 0.8, 150, [
        { rx0: 0.0, ry0: 0.0, rx1: 0.26, ry1: 0.12 },
        { rx0: 0.74, ry0: 0.0, rx1: 1.0, ry1: 0.12 },
      ]);
      maskUpFrames.hit = cell(0.71, 0.55, 0.94, 0.790, 152, {
        rx0: 0.78,
        ry0: 0.9,
        rx1: 1.0,
        ry1: 1.0,
      });
      maskUpFrames.down = cell(0.006, 0.865, 0.338, 0.998, 168);
      maskUpFrames.kneel = cell(0.7, 0.794, 0.96, 0.998, 158);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(maskUpPosesImg, MASK_UP_POSES_SHEET_URL, activeGroup);

  const maskUpGuardWalkImg = new Image();
  maskUpGuardWalkImg.onload = () => {
    try {
      const nw = maskUpGuardWalkImg.naturalWidth;
      const nh = maskUpGuardWalkImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          maskUpGuardWalkImg,
          Math.round(0.32 * nw),
          Math.round(ry0 * nh),
          Math.round((0.64 - 0.32) * nw),
          Math.round((ry1 - ry0) * nh),
          148,
          28,
          14
        );
      maskUpFrames.guardWalk0 = cell(0.092, 0.294);
      maskUpFrames.guardWalk1 = cell(0.298, 0.502);
      maskUpFrames.guardWalk2 = cell(0.506, 0.708);
      maskUpFrames.guardWalk3 = cell(0.711, 0.909);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(maskUpGuardWalkImg, MASK_UP_GUARD_WALK_URL, activeGroup);

  const maskUpWalkImg = new Image();
  maskUpWalkImg.onload = () => {
    try {
      const nw = maskUpWalkImg.naturalWidth;
      const nh = maskUpWalkImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          maskUpWalkImg,
          Math.round(0.34 * nw),
          Math.round(ry0 * nh),
          Math.round((0.66 - 0.34) * nw),
          Math.round((ry1 - ry0) * nh),
          148,
          28,
          14
        );
      maskUpFrames.walk0 = cell(0.153, 0.312);
      maskUpFrames.walk1 = cell(0.314, 0.472);
      maskUpFrames.walk2 = cell(0.475, 0.635);
      maskUpFrames.walk3 = cell(0.636, 0.79);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(maskUpWalkImg, MASK_UP_WALK_SHEET_URL, activeGroup);

  const maskUpVictoryImg = new Image();
  maskUpVictoryImg.onload = () => {
    try {
      const nw = maskUpVictoryImg.naturalWidth;
      const nh = maskUpVictoryImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          maskUpVictoryImg,
          Math.round(0.3 * nw),
          Math.round(ry0 * nh),
          Math.round((0.7 - 0.3) * nw),
          Math.round((ry1 - ry0) * nh),
          160,
          54,
          34
        );
      maskUpFrames.victory0 = cell(0.1, 0.295);
      maskUpFrames.victory1 = cell(0.302, 0.498);
      maskUpFrames.victory2 = cell(0.506, 0.704);
      maskUpFrames.victory3 = cell(0.71, 0.906);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(maskUpVictoryImg, MASK_UP_VICTORY_URL, activeGroup);

  const maskUpDizzyImg = new Image();
  maskUpDizzyImg.onload = () => {
    try {
      const nw = maskUpDizzyImg.naturalWidth;
      const nh = maskUpDizzyImg.naturalHeight;
      const cell = (ry0: number, ry1: number) =>
        extractUnderDogCell(
          maskUpDizzyImg,
          Math.round(0.28 * nw),
          Math.round(ry0 * nh),
          Math.round((0.72 - 0.28) * nw),
          Math.round((ry1 - ry0) * nh),
          160,
          36,
          18
        );
      maskUpFrames.dizzy0 = cell(0.11, 0.264);
      maskUpFrames.dizzy1 = cell(0.266, 0.417);
      maskUpFrames.dizzy2 = cell(0.419, 0.571);
      maskUpFrames.dizzy3 = cell(0.573, 0.722);
    } catch {
      // Ignore extraction errors
    }
  };
  enqueueFighterSheet(maskUpDizzyImg, MASK_UP_DIZZY_URL, activeGroup);

  const loadMaskUpTransparentPng = (
    url: string,
    assign: (canvas: HTMLCanvasElement) => void
  ) => {
    const img = new Image();
    img.onload = () => {
      try {
        if (img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const cctx = c.getContext('2d');
        if (!cctx) return;
        cctx.drawImage(img, 0, 0);
        assign(c);
      } catch {
        // Ignore decode errors
      }
    };
    enqueueFighterSheet(img, url, activeGroup);
  };

  loadMaskUpTransparentPng(MASK_UP_SLIP_URLS[0], (c) => {
    maskUpFrames.slip0 = c;
  });
  loadMaskUpTransparentPng(MASK_UP_SLIP_URLS[1], (c) => {
    maskUpFrames.slip1 = c;
  });
  loadMaskUpTransparentPng(MASK_UP_SLIP_URLS[2], (c) => {
    maskUpFrames.slip2 = c;
  });
  loadMaskUpTransparentPng(MASK_UP_SLIP_URLS[3], (c) => {
    maskUpFrames.slip3 = c;
  });

  loadMaskUpTransparentPng(MASK_UP_POWER_URLS[0], (c) => {
    maskUpFrames.power0 = c;
  });
  loadMaskUpTransparentPng(MASK_UP_POWER_URLS[1], (c) => {
    maskUpFrames.power1 = c;
  });
  loadMaskUpTransparentPng(MASK_UP_POWER_URLS[2], (c) => {
    maskUpFrames.power2 = c;
  });
  loadMaskUpTransparentPng(MASK_UP_POWER_URLS[3], (c) => {
    maskUpFrames.power3 = c;
  });

  loadMaskUpTransparentPng('/assets/sprites/mask_up/hit.png', (c) => {
    maskUpFrames.hitNew = c;
  });
  loadMaskUpTransparentPng('/assets/sprites/mask_up/stagger.png', (c) => {
    maskUpFrames.stagger = c;
  });
  loadMaskUpTransparentPng('/assets/sprites/mask_up/brace.png', (c) => {
    maskUpFrames.brace = c;
  });
  loadMaskUpTransparentPng('/assets/sprites/mask_up/ready.png', (c) => {
    maskUpFrames.ready = c;
  });
  }

  for (const id of ALL_PALETTE_IDS) {
    if (!shouldLoad(id)) continue;
    if (
      isMonkeyPalette(id) ||
      isProceduralBrawlerPalette(id) ||
      id === 'clown_trike' ||
      id === 'clown_boxer' ||
      id === 'dragon' ||
      id === 'ghost' ||
      id === 'mask_up' ||
      id === 'coach' ||
      id === 'white_tiger' ||
      id === 'brawler_alley' ||
      id === 'brawler_club' ||
      id === 'twin_guard' ||
      id === 'alley_dog' ||
      id === 'rottweiler'
    ) {
      continue;
    }

    // Load Big Head cutout from user's image
    const headImg = new Image();
    headImg.onload = () => {
      try {
        if (!isDrawableImage(headImg)) return;
        headImages.set(id, headImg);
        for (const key of Array.from(spriteCache.keys())) {
          if (key.startsWith(`${id}:`)) {
            spriteCache.delete(key);
          }
        }
      } catch {
        // Ignore head image caching errors
      }
    };
    const cacheBust = id === 'champ_pacman' ? '?v=2' : '';
    enqueueFighterSheet(headImg, `/assets/sprites/heads/${id}.png${cacheBust}`, activeGroup, 'secondary');

    // Load clean full-body stance sprite
    if (id !== 'champ_sugar' && id !== 'champ_gypsy' && id !== 'champ_stone') {
      const bodyImg = new Image();
      bodyImg.onload = () => {
        try {
          if (!isDrawableImage(bodyImg)) return;
          fullBodyImages.set(id, bodyImg);
        } catch {
          // Ignore body image caching errors
        }
      };
      enqueueFighterSheet(bodyImg, `/assets/sprites/${id}.png${cacheBust}`, activeGroup, 'secondary');
    }

    // Load verified action-sheet poses (jab, hook, straight, down, plus Sugar Ray idle)
    const actions = id === 'champ_stone' ? undefined : ACTION_SPRITE_MANIFEST[id];
    if (actions) {
      for (const act of actions) {
        const actImg = new Image();
        actImg.onload = () => {
          try {
            if (!isDrawableImage(actImg)) return;
            actionImages.set(`${id}:${act}`, actImg);
          } catch {
            // Ignore action image caching errors
          }
        };
        enqueueFighterSheet(actImg, `/assets/sprites/actions/${id}_${act}.png`, activeGroup, 'secondary');
      }
    }
  }
  } finally {
    batchRegisteringSheets = false;
    pumpFighterSheetQueue();
  }
}

function px(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function drawLinePixels(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  thickness: number,
  color: string
) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const steps = Math.max(Math.abs(dx), Math.abs(dy), 1);
  ctx.fillStyle = color;
  for (let i = 0; i <= steps; i++) {
    const cx = Math.round(x0 + (dx * i) / steps);
    const cy = Math.round(y0 + (dy * i) / steps);
    ctx.fillRect(
      cx - Math.floor(thickness / 2),
      cy - Math.floor(thickness / 2),
      thickness,
      thickness
    );
  }
}

function drawTapedFist(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  pal: FighterPalette
) {
  px(ctx, x, y, w, h, pal.tapeBase);
  px(ctx, x, y + h - 2, w, 2, pal.tapeShadow);
  px(ctx, x + 1, y + 1, 1, h - 2, pal.tapeShadow);
  px(ctx, x + w - 1, y + 1, 1, 2, pal.skinBase);
  if (pal.goldSparkle) {
    px(ctx, x - 1, y - 1, 1, 1, '#fef9c3');
    px(ctx, x + w, y - 1, 1, 1, '#fef9c3');
    px(ctx, x + 2, y + h, 1, 1, '#fef08a');
  }
}

function applyPixelOutline(
  srcCanvas: HTMLCanvasElement,
  outlineColor: string
): HTMLCanvasElement {
  const w = srcCanvas.width;
  const h = srcCanvas.height;
  if (w <= 0 || h <= 0) return srcCanvas;
  const out = document.createElement('canvas');
  out.width = w;
  out.height = h;
  const sCtx = srcCanvas.getContext('2d');
  const oCtx = out.getContext('2d');
  if (!sCtx || !oCtx) return srcCanvas;
  let img: ImageData;
  try {
    img = sCtx.getImageData(0, 0, w, h);
  } catch {
    return srcCanvas;
  }
  const d = img.data;

  oCtx.fillStyle = outlineColor;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      if (d[idx + 3] > 20) continue;
      const up = y > 0 && d[((y - 1) * w + x) * 4 + 3] > 20;
      const dn = y < h - 1 && d[((y + 1) * w + x) * 4 + 3] > 20;
      const lf = x > 0 && d[(y * w + (x - 1)) * 4 + 3] > 20;
      const rt = x < w - 1 && d[(y * w + (x + 1)) * 4 + 3] > 20;
      if (up || dn || lf || rt) {
        oCtx.fillRect(x, y, 1, 1);
      }
    }
  }
  try {
    oCtx.drawImage(srcCanvas, 0, 0);
  } catch {
    return srcCanvas;
  }
  return out;
}

function drawBigFallbackHead(
  ctx: CanvasRenderingContext2D,
  headX: number,
  headY: number,
  pal: FighterPalette,
  isHit: boolean
) {
  // Chunky Ring King 16-bit Big Head
  px(ctx, headX, headY, 16, 16, pal.skinBase);
  px(ctx, headX + 5, headY + 3, 9, 6, pal.skinHighlight);
  px(ctx, headX, headY + 11, 5, 5, pal.skinShadow);

  // Hair / headgear styles
  if (pal.hairStyle === 'flattop') {
    px(ctx, headX - 1, headY - 5, 17, 7, pal.hair);
  } else if (pal.hairStyle === 'curly') {
    px(ctx, headX - 2, headY - 4, 18, 6, pal.hair);
    px(ctx, headX - 2, headY + 1, 4, 7, pal.hair);
  } else if (pal.hairStyle === 'short_round') {
    // Knit dock beanie cap
    px(ctx, headX - 1, headY - 5, 18, 7, pal.trunksBase);
    px(ctx, headX - 1, headY, 18, 3, pal.trunksHighlight);
  } else if (pal.hairStyle !== 'bald') {
    px(ctx, headX - 1, headY - 3, 17, 6, pal.hair);
  }

  // Red street headband for alley fighter
  if (pal.trunksBase === '#4d7c0f') {
    px(ctx, headX - 1, headY + 1, 17, 3, '#ef4444');
    px(ctx, headX - 4, headY + 2, 3, 4, '#dc2626');
  }

  // Eyes / shades / evil carnie paint
  if (pal.facialHair === 'champ_scar_grin') {
    // Evil carnival brawler facepaint & red nose
    px(ctx, headX + 7, headY + 3, 4, 3, '#4c1d95');
    px(ctx, headX + 12, headY + 3, 4, 3, '#4c1d95');
    px(ctx, headX + 12, headY + 8, 4, 3, '#ef4444');
    px(ctx, headX + 6, headY + 12, 9, 3, '#dc2626');
    px(ctx, headX + 7, headY + 12, 7, 2, '#ffffff');
  }

  if (isHit) {
    px(ctx, headX + 9, headY + 5, 4, 3, '#ffffff');
  } else if (pal.goldSparkle && pal.hairStyle === 'flattop') {
    // VIP Bouncer dark shades
    px(ctx, headX + 6, headY + 4, 10, 4, '#09090b');
    px(ctx, headX + 8, headY + 5, 3, 1, '#94a3b8');
    px(ctx, headX + 13, headY + 5, 2, 1, '#94a3b8');
  } else {
    px(ctx, headX + 8, headY + 5, 6, 2, pal.outline);
    px(ctx, headX + 10, headY + 7, 3, 2, '#ffffff');
    px(ctx, headX + 12, headY + 7, 1, 2, '#09090b');
  }

  if (pal.facialHair === 'grey_beard') {
    px(ctx, headX + 2, headY + 10, 14, 6, '#cbd5e1');
  } else if (pal.facialHair === 'full_brown_beard') {
    px(ctx, headX + 2, headY + 10, 14, 7, '#5c3a21');
  } else if (pal.facialHair === 'full_dark_beard') {
    px(ctx, headX + 2, headY + 10, 14, 6, '#18181b');
  } else if (pal.facialHair === 'mustache') {
    px(ctx, headX + 6, headY + 10, 9, 3, pal.hair);
  } else if (pal.facialHair === 'goatee') {
    px(ctx, headX + 9, headY + 11, 6, 5, pal.hair);
  }
}

function drawBoxerMonkeyHead(
  ctx: CanvasRenderingContext2D,
  hx: number,
  hy: number,
  pal: FighterPalette,
  isHit: boolean
): void {
  const muzzle =
    pal.skinBase === '#7c4521' || pal.skinBase === '#9a5d1f' ? '#e7c39c' : '#d6b496';
  const earPink = '#d49a89';

  // Big round side monkey ears
  px(ctx, hx - 4, hy + 4, 5, 6, pal.skinBase);
  px(ctx, hx - 3, hy + 5, 3, 4, earPink);
  px(ctx, hx + 15, hy + 4, 5, 6, pal.skinBase);
  px(ctx, hx + 16, hy + 5, 3, 4, earPink);

  // Fur cranium
  px(ctx, hx, hy, 16, 15, pal.skinBase);
  px(ctx, hx + 3, hy - 2, 10, 3, pal.skinHighlight);
  px(ctx, hx + 6, hy - 4, 4, 3, pal.hair); // cheeky hair tuft

  // Cream/tan monkey face mask & protruding snout
  px(ctx, hx + 2, hy + 3, 12, 6, muzzle);
  px(ctx, hx + 3, hy + 8, 13, 8, muzzle);
  px(ctx, hx + 11, hy + 9, 4, 2, pal.skinShadow); // nostrils

  // Fierce brow & eyes
  px(ctx, hx + 2, hy + 2, 12, 2, pal.hair);
  if (isHit) {
    px(ctx, hx + 4, hy + 5, 3, 2, '#ffffff');
    px(ctx, hx + 10, hy + 5, 3, 2, '#ffffff');
  } else {
    px(ctx, hx + 4, hy + 4, 3, 3, '#ffffff');
    px(ctx, hx + 5, hy + 5, 2, 2, '#09090b');
    px(ctx, hx + 10, hy + 4, 3, 3, '#ffffff');
    px(ctx, hx + 11, hy + 5, 2, 2, '#09090b');
  }

  // Snarling boxing teeth / grin
  px(ctx, hx + 6, hy + 12, 8, 3, '#09090b');
  px(ctx, hx + 7, hy + 12, 6, 2, '#f8fafc');
}

function renderBoxerMonkeySprite(
  paletteId: FighterPaletteId,
  pose: FighterPose
): HTMLCanvasElement {
  const pal = FIGHTER_PALETTES[paletteId];
  const raw = document.createElement('canvas');
  raw.width = SPRITE_W;
  raw.height = SPRITE_H;
  const ctx = raw.getContext('2d');
  if (!ctx) return raw;
  ctx.imageSmoothingEnabled = false;

  if (pose === 'down') {
    const baseY = 53;
    // Curled tail
    drawLinePixels(ctx, 16, baseY - 2, 6, baseY - 8, 2, pal.skinShadow);
    px(ctx, 6, baseY - 2, 5, 5, pal.bootsBase);
    px(ctx, 11, baseY - 1, 6, 4, pal.skinBase);
    px(ctx, 17, baseY - 2, 8, 6, pal.trunksBase);
    px(ctx, 25, baseY - 2, 11, 6, pal.skinBase);
    drawTapedFist(ctx, 32, baseY + 1, 6, 5, pal);
    drawBoxerMonkeyHead(ctx, 35, baseY - 12, pal, true);
    return applyPixelOutline(raw, pal.outline);
  }

  let bob = 0;
  let leanX = 0;
  let legSpread = 0;
  let stride = 0;
  let tailWag = 0;

  switch (pose) {
    case 'idle1':
      bob = 1;
      tailWag = 2;
      break;
    case 'walk0':
      stride = -3;
      tailWag = -2;
      break;
    case 'walk1':
      bob = -1;
      tailWag = 1;
      break;
    case 'walk2':
      stride = 3;
      tailWag = 2;
      break;
    case 'walk3':
      bob = -1;
      tailWag = -1;
      break;
    case 'jab':
      leanX = 2;
      legSpread = 1;
      tailWag = 3;
      break;
    case 'cross':
      leanX = 3;
      legSpread = 2;
      break;
    case 'hook':
      leanX = 3;
      bob = 1;
      legSpread = 3;
      tailWag = -3;
      break;
    case 'straight':
      leanX = 5;
      bob = 1;
      legSpread = 4;
      break;
    case 'guard':
      bob = 2;
      leanX = -1;
      break;
    case 'dodge':
      bob = 5;
      leanX = -3;
      legSpread = 3;
      break;
    case 'hit':
      leanX = -3;
      bob = 1;
      break;
    case 'victory':
      bob = -2;
      tailWag = 3;
      break;
  }

  const cx = SPRITE_ANCHOR_X + leanX;
  const footY = SPRITE_ANCHOR_Y;

  // Curled monkey tail behind trunks
  const trunkTop = footY - 22 + bob;
  drawLinePixels(ctx, cx - 7, trunkTop + 4, cx - 15, trunkTop - 2 + tailWag, 3, pal.skinShadow);
  drawLinePixels(ctx, cx - 15, trunkTop - 2 + tailWag, cx - 13, trunkTop - 8 + tailWag, 2, pal.skinBase);

  // Nimble monkey legs & boxing boots
  const backFootX = cx - 6 - legSpread - Math.round(stride * 0.7);
  const frontFootX = cx + 2 + legSpread + Math.round(stride * 0.7);

  px(ctx, backFootX + 1, footY - 12 + bob, 4, 7 - bob, pal.skinShadow);
  px(ctx, backFootX, footY - 5, 6, 5, pal.bootsBase);
  px(ctx, backFootX + 1, footY - 4, 2, 2, pal.bootsHighlight);

  px(ctx, frontFootX, footY - 12 + bob, 5, 7 - bob, pal.skinBase);
  px(ctx, frontFootX, footY - 5, 7, 5, pal.bootsBase);
  px(ctx, frontFootX + 2, footY - 4, 3, 2, pal.bootsHighlight);

  // Boxing trunks
  px(ctx, cx - 7, trunkTop, 14, 10, pal.trunksBase);
  px(ctx, cx - 7, trunkTop + 3, 4, 7, pal.trunksShadow);
  px(ctx, cx + 3, trunkTop + 3, 3, 6, pal.trunksHighlight);
  px(ctx, cx - 2, trunkTop + 4, 2, 6, pal.trunksStripe ?? '#facc15');
  px(ctx, cx - 7, trunkTop, 14, 3, pal.waistbandColor);

  // Furry ape torso & tan chest patch
  const torsoTop = trunkTop - 11;
  px(ctx, cx - 8, torsoTop, 16, 11, pal.skinBase);
  px(ctx, cx - 4, torsoTop + 2, 9, 7, pal.skinHighlight);

  // Rear boxing glove arm
  if (pose === 'straight' || pose === 'cross') {
    const reach = pose === 'straight' ? 26 : 21;
    drawLinePixels(ctx, cx + 2, torsoTop + 3, cx + reach, torsoTop + 2, 4, pal.skinBase);
    drawTapedFist(ctx, cx + reach - 2, torsoTop - 1, 9, 7, pal);
  } else if (pose === 'hook') {
    drawLinePixels(ctx, cx + 2, torsoTop + 4, cx + 13, torsoTop + 5, 4, pal.skinBase);
    drawLinePixels(ctx, cx + 13, torsoTop + 5, cx + 22, torsoTop + 1, 4, pal.skinHighlight);
    drawTapedFist(ctx, cx + 20, torsoTop - 2, 8, 7, pal);
  } else if (pose === 'victory') {
    drawLinePixels(ctx, cx + 5, torsoTop + 2, cx + 10, torsoTop - 12, 4, pal.skinHighlight);
    drawTapedFist(ctx, cx + 8, torsoTop - 16, 7, 6, pal);
  } else {
    px(ctx, cx + 5, torsoTop + 2, 4, 5, pal.skinBase);
    drawTapedFist(ctx, cx + 6, torsoTop - 1, 7, 6, pal);
  }

  // Expressive monkey head
  drawBoxerMonkeyHead(
    ctx,
    cx - 6 + (pose === 'hit' ? -2 : 0),
    torsoTop - 14 + (pose === 'dodge' ? 2 : 0),
    pal,
    pose === 'hit'
  );

  // Foreground lead glove arm
  if (pose === 'jab') {
    drawLinePixels(ctx, cx - 2, torsoTop + 3, cx + 20, torsoTop + 1, 4, pal.skinHighlight);
    drawTapedFist(ctx, cx + 18, torsoTop - 2, 8, 6, pal);
  } else if (pose === 'guard' || pose === 'dodge') {
    px(ctx, cx - 1, torsoTop + 1, 4, 7, pal.skinHighlight);
    drawTapedFist(ctx, cx + 2, torsoTop - 6, 7, 7, pal);
  } else if (pose === 'hit') {
    drawTapedFist(ctx, cx - 12, torsoTop + 4, 6, 5, pal);
  } else {
    const bobArm = pose === 'idle1' ? 1 : 0;
    px(ctx, cx - 6, torsoTop + 3 + bobArm, 5, 4, pal.skinHighlight);
    drawTapedFist(ctx, cx + 1, torsoTop + 1 + bobArm, 7, 6, pal);
  }

  return applyPixelOutline(raw, pal.outline);
}

function renderFighterSprite(
  paletteId: FighterPaletteId,
  pose: FighterPose
): HTMLCanvasElement {
  if (isMonkeyPalette(paletteId)) {
    return renderBoxerMonkeySprite(paletteId, pose);
  }
  const pal = FIGHTER_PALETTES[paletteId];
  const raw = document.createElement('canvas');
  raw.width = SPRITE_W;
  raw.height = SPRITE_H;
  const ctx = raw.getContext('2d');
  if (!ctx) return raw;
  ctx.imageSmoothingEnabled = false;

  const bulk = pal.bulk;
  const rawHeadImg = headImages.get(paletteId);
  const headImg = isDrawableImage(rawHeadImg) ? rawHeadImg : undefined;

  if (pose === 'down') {
    const baseY = 53;
    px(ctx, 5, baseY - 2, 5, 6, pal.bootsBase);
    px(ctx, 6, baseY - 1, 2, 2, pal.bootsHighlight);
    px(ctx, 10, baseY - 1, 7, 4, pal.skinBase);
    px(ctx, 17, baseY - 2, 8, 6, pal.trunksBase);
    px(ctx, 25, baseY - 2, 11 + bulk * 2, 6, pal.skinBase);
    px(ctx, 28, baseY + 1, 7, 3, pal.skinShadow);
    drawTapedFist(ctx, 34, baseY + 1, 5, 4, pal);

    const outlinedDown = applyPixelOutline(raw, pal.outline);
    const oCtx = outlinedDown.getContext('2d');
    if (!oCtx) return outlinedDown;
    oCtx.imageSmoothingEnabled = false;
    if (headImg) {
      oCtx.save();
      oCtx.translate(45, baseY - 2);
      oCtx.rotate(Math.PI / 2.2);
      oCtx.drawImage(headImg, -11, -11, 22, 22);
      oCtx.restore();
    } else {
      px(oCtx, 36, baseY - 7, 13, 12, pal.skinBase);
    }
    return outlinedDown;
  }

  let bob = 0;
  let leanX = 0;
  let legSpread = 0;
  let stride = 0;

  switch (pose) {
    case 'idle1':
      bob = 1;
      break;
    case 'walk0':
      stride = -3;
      break;
    case 'walk1':
      bob = -1;
      break;
    case 'walk2':
      stride = 3;
      break;
    case 'walk3':
      bob = -1;
      break;
    case 'jab':
      leanX = 2;
      legSpread = 1;
      break;
    case 'cross':
      leanX = 3;
      legSpread = 2;
      break;
    case 'hook':
      leanX = 3;
      bob = 1;
      legSpread = 3;
      break;
    case 'straight':
      leanX = 5;
      bob = 1;
      legSpread = 4;
      break;
    case 'uppercut':
    case 'uppercut_left':
    case 'uppercut_right':
      leanX = 2;
      bob = -2;
      legSpread = 2;
      break;
    case 'guard':
      bob = 2;
      leanX = -1;
      break;
    case 'dodge':
      bob = 5;
      leanX = -3;
      legSpread = 3;
      break;
    case 'hit':
      leanX = -3;
      bob = 1;
      break;
    case 'victory':
      bob = -1;
      break;
  }

  const cx = SPRITE_ANCHOR_X + leanX;
  const footY = SPRITE_ANCHOR_Y;

  // Back leg & boot
  const backFootX = cx - 6 - legSpread - Math.round(stride * 0.7);
  const frontFootX = cx + 2 + legSpread + Math.round(stride * 0.7);

  px(ctx, backFootX + 1, footY - 14 + bob, 4 + bulk, 8 - bob, pal.skinShadow);
  px(ctx, backFootX + 1, footY - 7, 4 + bulk, 2, '#e2e8f0');
  px(ctx, backFootX, footY - 5, 6 + bulk, 5, pal.bootsBase);
  px(ctx, backFootX + 1, footY - 4, 2, 2, pal.bootsHighlight);

  // Front leg & boot
  px(ctx, frontFootX, footY - 14 + bob, 5 + bulk, 8 - bob, pal.skinBase);
  px(ctx, frontFootX + 3, footY - 14 + bob, 2, 6, pal.skinHighlight);
  px(ctx, frontFootX, footY - 7, 5 + bulk, 2, '#f8fafc');
  px(ctx, frontFootX, footY - 5, 7 + bulk, 5, pal.bootsBase);
  px(ctx, frontFootX + 2, footY - 4, 3, 2, pal.bootsHighlight);
  px(ctx, frontFootX, footY - 1, 7 + bulk, 1, '#475569');

  // Boxing Trunks
  const trunkTop = footY - 24 + bob;
  const trunkW = 14 + bulk * 2;
  const trunkX = cx - 7 - bulk;
  px(ctx, trunkX, trunkTop, trunkW, 11, pal.trunksBase);
  px(ctx, trunkX, trunkTop + 3, 4, 8, pal.trunksShadow);
  px(ctx, trunkX + trunkW - 4, trunkTop + 3, 3, 7, pal.trunksHighlight);

  if (pal.trunksPattern === 'union_jack') {
    px(ctx, trunkX + 1, trunkTop + 5, trunkW - 2, 4, '#ffffff');
    px(ctx, trunkX + 1, trunkTop + 6, trunkW - 2, 2, '#dc2626');
    px(ctx, trunkX + 6, trunkTop + 4, 3, 7, '#ffffff');
    px(ctx, trunkX + 7, trunkTop + 4, 1, 7, '#dc2626');
  } else if (pal.trunksPattern === 'stripe' && pal.trunksStripe) {
    px(ctx, trunkX + 5, trunkTop + 4, 2, 7, pal.trunksStripe);
  }

  px(ctx, trunkX, trunkTop, trunkW, 4, pal.waistbandColor);
  for (let rx = trunkX + 1; rx < trunkX + trunkW - 1; rx += 2) {
    px(ctx, rx, trunkTop + 1, 1, 2, 'rgba(0,0,0,0.28)');
  }

  // Muscular Torso
  const torsoTop = trunkTop - 12;
  const torsoW = 15 + bulk * 3;
  const torsoX = cx - 7 - bulk;

  px(ctx, torsoX - 1, torsoTop + 1, torsoW + 2, 11, pal.skinShadow);
  px(ctx, torsoX, torsoTop, torsoW, 12, pal.skinBase);
  px(ctx, torsoX + 2, torsoTop + 2, torsoW - 4, 4, pal.skinHighlight);
  px(ctx, torsoX + 7, torsoTop + 2, 1, 4, pal.skinShadow);
  px(ctx, torsoX + 4, torsoTop + 7, 6, 1, pal.skinShadow);
  px(ctx, torsoX + 4, torsoTop + 9, 6, 1, pal.skinShadow);

  // Rear / Right Arm
  if (pose === 'straight') {
    drawLinePixels(
      ctx,
      cx + 2,
      torsoTop + 3,
      cx + 28,
      torsoTop + 2,
      5,
      pal.skinBase
    );
    px(ctx, cx + 4, torsoTop + 1, 22, 2, pal.skinHighlight);
    drawTapedFist(ctx, cx + 26, torsoTop - 1, 9, 7, pal);
  } else if (pose === 'cross') {
    drawLinePixels(
      ctx,
      cx + 3,
      torsoTop + 3,
      cx + 23,
      torsoTop + 2,
      4,
      pal.skinBase
    );
    px(ctx, cx + 6, torsoTop + 1, 14, 2, pal.skinHighlight);
    drawTapedFist(ctx, cx + 22, torsoTop - 1, 8, 6, pal);
  } else if (pose === 'hook') {
    drawLinePixels(
      ctx,
      cx + 2,
      torsoTop + 3,
      cx + 14,
      torsoTop + 5,
      4,
      pal.skinBase
    );
    drawLinePixels(
      ctx,
      cx + 14,
      torsoTop + 5,
      cx + 23,
      torsoTop + 1,
      4,
      pal.skinHighlight
    );
    drawTapedFist(ctx, cx + 21, torsoTop - 2, 8, 6, pal);
  } else if (pose === 'uppercut' || pose === 'uppercut_left' || pose === 'uppercut_right') {
    drawLinePixels(
      ctx,
      cx + 2,
      torsoTop + 5,
      cx + 15,
      torsoTop - 7,
      4,
      pal.skinBase
    );
    drawTapedFist(ctx, cx + 13, torsoTop - 11, 7, 7, pal);
  } else if (pose === 'victory') {
    drawLinePixels(
      ctx,
      cx + 5,
      torsoTop + 2,
      cx + 11,
      torsoTop - 14,
      4,
      pal.skinHighlight
    );
    drawTapedFist(ctx, cx + 9, torsoTop - 18, 7, 6, pal);
  } else {
    const guardShift = pose === 'guard' || pose === 'dodge' ? 2 : 0;
    px(ctx, cx + 6 - guardShift, torsoTop + 2, 4, 5, pal.skinBase);
    drawTapedFist(ctx, cx + 7 - guardShift, torsoTop - 1, 6, 5, pal);
  }

  // Fallback head if head image hasn't loaded yet
  if (!headImg) {
    drawBigFallbackHead(
      ctx,
      cx - 6 + (pose === 'hit' ? -2 : 0),
      torsoTop - 15 + (pose === 'dodge' ? 2 : 0),
      pal,
      pose === 'hit'
    );
  }

  // Outline the muscular body & punching arms
  const bodyOutlined = applyPixelOutline(raw, pal.outline);
  const bCtx = bodyOutlined.getContext('2d');
  if (!bCtx) return bodyOutlined;
  bCtx.imageSmoothingEnabled = false;

  // Wrap the BIG HEAD cutout from the user's attached image onto the neck/shoulders!
  if (headImg) {
    const headDrawH = 24;
    const headDrawW = Math.max(
      18,
      Math.round(headDrawH * (headImg.width / Math.max(1, headImg.height)))
    );
    const hx =
      cx -
      Math.round(headDrawW * 0.44) +
      (pose === 'hit' ? -3 : pose === 'dodge' ? -2 : pose === 'straight' ? 2 : 0);
    const hy =
      torsoTop -
      headDrawH +
      4 +
      (pose === 'hit' ? -1 : pose === 'dodge' ? 3 : 0);
    bCtx.drawImage(headImg, hx, hy, headDrawW, headDrawH);
  }

  // Draw foreground lead arm AFTER the big head so guard & jab overlap the chin naturally!
  const fg = document.createElement('canvas');
  fg.width = SPRITE_W;
  fg.height = SPRITE_H;
  const fCtx = fg.getContext('2d');
  if (!fCtx) return bodyOutlined;
  fCtx.imageSmoothingEnabled = false;

  if (pose === 'jab') {
    drawLinePixels(
      fCtx,
      cx - 3,
      torsoTop + 3,
      cx + 21,
      torsoTop + 1,
      4,
      pal.skinHighlight
    );
    drawTapedFist(fCtx, cx + 20, torsoTop - 2, 8, 6, pal);
  } else if (pose === 'straight') {
    px(fCtx, cx - 8, torsoTop + 2, 4, 7, pal.skinShadow);
    drawTapedFist(fCtx, cx - 4, torsoTop - 3, 6, 5, pal);
  } else if (pose === 'guard' || pose === 'dodge') {
    px(fCtx, cx - 2, torsoTop + 1, 5, 8, pal.skinHighlight);
    drawTapedFist(fCtx, cx + 2, torsoTop - 7, 7, 8, pal);
  } else if (pose === 'hit') {
    px(fCtx, cx - 10, torsoTop + 2, 5, 4, pal.skinBase);
    drawTapedFist(fCtx, cx - 13, torsoTop + 4, 6, 5, pal);
  } else if (pose === 'victory') {
    px(fCtx, cx - 9, torsoTop + 3, 4, 6, pal.skinBase);
    drawTapedFist(fCtx, cx - 10, torsoTop + 8, 6, 5, pal);
  } else {
    const bobArm = pose === 'idle1' ? 1 : 0;
    px(fCtx, cx - 7, torsoTop + 2 + bobArm, 4, 6, pal.skinBase);
    px(fCtx, cx - 4, torsoTop + 4 + bobArm, 6, 3, pal.skinHighlight);
    drawTapedFist(fCtx, cx + 2, torsoTop + 2 + bobArm, 7, 6, pal);
  }

  const fgOutlined = applyPixelOutline(fg, pal.outline);
  bCtx.drawImage(fgOutlined, 0, 0);

  return bodyOutlined;
}

function mapPoseToActionKey(pose: FighterPose): ActionSheetKey | null {
  if (
    pose === 'idle0' ||
    pose === 'idle1' ||
    pose === 'walk0' ||
    pose === 'walk1' ||
    pose === 'walk2' ||
    pose === 'walk3'
  ) {
    return 'idle';
  }
  if (pose === 'jab' || pose === 'uppercut_right') return 'jab';
  if (pose === 'cross' || pose === 'uppercut_left') return 'cross';
  if (pose === 'hook') return 'hook';
  if (pose === 'straight') return 'straight';
  if (pose === 'guard') return 'guard';
  if (pose === 'dodge') return 'dodge';
  if (pose === 'hit') return 'hit';
  if (pose === 'stagger' || pose === 'dizzy') return 'stagger';
  if (pose === 'kneel') return 'dodge';
  if (pose === 'getup') return 'idle';
  if (pose === 'down') return 'down';
  return null;
}

// Universal standard height matching Under Dog's Body Blast two-hit power body shot combo (74px)
const STANDARD_FIGHTER_H = 74;

// Fit knocked-down / falling / flat-on-mat sprites inside proportional maxW x maxH bounds
// so wide horizontal or diagonal KO frames never blow up larger than a standing fighter.
function fitKnockedDownBox(
  img: { width: number; height: number },
  maxW: number,
  maxH: number
): { w: number; h: number } {
  const iw = Math.max(1, img.width);
  const ih = Math.max(1, img.height);
  const scale = Math.min(maxW / iw, maxH / ih);
  return {
    w: Math.max(1, Math.round(iw * scale)),
    h: Math.max(1, Math.round(ih * scale)),
  };
}

export function drawFighterToCanvas(
  ctx: CanvasRenderingContext2D,
  paletteId: FighterPaletteId,
  pose: FighterPose,
  animTimer: number,
  isBoss: boolean
): void {
  ensureFighterSpritesLoaded(paletteId);
  // 0m) All Monkey Street Fighters (monkey_red, monkey_blue, monkey_gold) — 4 custom sprite sheets!
  if (isMonkeyPalette(paletteId)) {
    const mf = monkeyFrames;
    if (!mf.guard && !mf.run0 && !mf.jumpLeap && !mf.doubleFist) {
      ensureFighterSpritesLoaded('monkey');
    } else {
      const baseH = STANDARD_FIGHTER_H;

      if (pose === 'down') {
        if (mf.down && mf.down.width > 0 && mf.down.height > 0) {
          const { w: downW, h: downH } = fitKnockedDownBox(
            mf.down,
            Math.round(baseH * 1.0),
            Math.round(baseH * 0.56)
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            mf.down,
            -Math.round(downW * 0.5),
            -downH + 4,
            downW,
            downH
          );
          ctx.restore();
          return;
        }
        const downImg = mf.jumpDive ?? mf.guard ?? mf.run0;
        if (downImg && downImg.width > 0 && downImg.height > 0) {
          const { w: downW, h: downH } = fitKnockedDownBox(
            downImg,
            Math.round(baseH * 0.68),
            Math.round(baseH * 0.88)
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.translate(0, -11);
          ctx.rotate(-1.46);
          ctx.drawImage(
            downImg,
            -Math.round(downW * 0.5),
            -Math.round(downH * 0.5),
            downW,
            downH
          );
          ctx.restore();
          return;
        }
      }

      const isWalkPose =
        pose === 'walk0' || pose === 'walk1' || pose === 'walk2' || pose === 'walk3';
      let img: HTMLCanvasElement | null = mf.guard ?? mf.step ?? mf.run0;
      let targetH = baseH;
      let anchorRatio = 0.48;
      let lungeX = 0;
      let bobY = pose === 'idle1' ? 1 : 0;
      let tilt = 0;

      if (pose === 'straight') {
        // 3-Stage Aerial Double-Fisted Leap Slam:
        // 0.00..0.21s = Leap high into the air, 0.21..0.42s = Dive down fists-first, >=0.42s = Massive fiery ground-shattering slam!
        if (animTimer < 0.21) {
          img = mf.jumpLeap ?? mf.doubleFist ?? mf.guard;
          targetH = Math.round(baseH * 1.04);
          anchorRatio = 0.5;
          bobY = -2;
        } else if (animTimer < 0.42) {
          img = mf.jumpDive ?? mf.jumpLeap ?? mf.doubleFist;
          targetH = Math.round(baseH * 1.04);
          anchorRatio = 0.5;
          bobY = 2;
        } else {
          img = mf.jumpSlam ?? mf.doubleFist ?? mf.jumpDive;
          targetH = Math.round(baseH * 1.14);
          anchorRatio = 0.5;
          bobY = 5;
        }
      } else if (
        pose === 'hook' ||
        pose === 'uppercut' ||
        pose === 'uppercut_left' ||
        pose === 'uppercut_right'
      ) {
        // Close-range roaring Double-Fisted Punch with dual fiery starburst explosions!
        img = mf.doubleFist ?? mf.punchImpact ?? mf.jab;
        targetH = Math.round(baseH * 1.06);
        anchorRatio = 0.42;
        lungeX = 6;
      } else if (pose === 'cross') {
        img = mf.punchImpact ?? mf.jabExt ?? mf.jab;
        targetH = baseH;
        anchorRatio = 0.38;
        lungeX = 5;
      } else if (pose === 'jab') {
        img = mf.jab ?? mf.jabExt ?? mf.guard;
        targetH = baseH;
        anchorRatio = 0.4;
        lungeX = 4;
      } else if (isWalkPose) {
        const runFrames = [mf.run0, mf.run1, mf.run2, mf.run3, mf.run4].filter(
          (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
        );
        if (runFrames.length > 0) {
          const rIdx = Math.floor(animTimer * 17.5) % runFrames.length;
          img = runFrames[rIdx];
        } else {
          img = mf.step ?? mf.guard;
        }
        targetH = baseH;
        anchorRatio = 0.54;
        bobY = Math.round(Math.sin(animTimer * 22) * 1.5);
      } else if (pose === 'hit' || pose === 'stagger') {
        img = mf.jumpLeap ?? mf.guard;
        targetH = baseH;
        anchorRatio = 0.52;
        lungeX = -4;
        tilt = -0.14;
      } else if (pose === 'kneel') {
        img = mf.kneel ?? mf.getup ?? mf.guard;
        targetH = img
          ? fitKnockedDownBox(
              img,
              Math.round(baseH * 0.92),
              Math.round(baseH * 0.72)
            ).h
          : Math.round(baseH * 0.72);
        anchorRatio = 0.5;
        bobY = 3;
      } else if (pose === 'getup') {
        img = mf.getup ?? mf.kneel ?? mf.guard;
        targetH = img
          ? fitKnockedDownBox(
              img,
              Math.round(baseH * 0.9),
              Math.round(baseH * 0.92)
            ).h
          : Math.round(baseH * 0.92);
        anchorRatio = 0.48;
        bobY = 1;
      } else if (pose === 'dodge') {
        img = mf.run2 ?? mf.guard;
        targetH = Math.round(baseH * 0.92);
        anchorRatio = 0.5;
        bobY = 3;
      } else if (pose === 'victory') {
        img = mf.jumpLeap ?? mf.doubleFist ?? mf.guard;
        targetH = baseH;
        anchorRatio = 0.5;
        bobY = -Math.round(Math.abs(Math.sin(animTimer * 9)) * 4);
      }

      if (img && img.width > 0 && img.height > 0) {
        const targetW = Math.round(
          targetH * (img.width / Math.max(1, img.height))
        );
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        if (tilt !== 0) {
          ctx.rotate(tilt);
        }
        ctx.drawImage(
          img,
          -Math.round(targetW * anchorRatio) + lungeX,
          -targetH + bobY,
          targetW,
          targetH
        );
        ctx.restore();
        return;
      }
    }
  }

  // 0) Round 6 Tricycle Fire-Juggling Clown sprite (4-step juggling cycle + fireball-throwing pose — image-only, never procedural fallback)
  if (paletteId === 'clown_trike') {
    const validJuggleFrames = clownTrikeWalkFrames.filter(
      (f): f is HTMLCanvasElement => Boolean(f)
    );
    const baseJuggleImg = validJuggleFrames[0] ?? clownTrikeCutout;
    if (!baseJuggleImg && !clownTrikeThrowCutout) {
      ensureFighterSpritesLoaded(paletteId);
      return;
    }
    const isMoving =
      pose === 'walk0' ||
      pose === 'walk1' ||
      pose === 'walk2' ||
      pose === 'walk3';
    const isAttacking =
      pose === 'jab' ||
      pose === 'cross' ||
      pose === 'hook' ||
      pose === 'straight' ||
      pose === 'uppercut';
    const isHit = pose === 'hit' || pose === 'stagger';
    const useThrowSprite = Boolean(isAttacking && clownTrikeThrowCutout);

    let juggleFrame = baseJuggleImg;
    if (validJuggleFrames.length > 0) {
      const frameIdx =
        pose === 'walk0'
          ? 0
          : pose === 'walk1'
          ? 1
          : pose === 'walk2'
          ? 2
          : pose === 'walk3'
          ? 3
          : Math.floor(animTimer * 6.5) % validJuggleFrames.length;
      juggleFrame =
        clownTrikeWalkFrames[frameIdx] ??
        validJuggleFrames[frameIdx % validJuggleFrames.length] ??
        baseJuggleImg;
    }

    const img =
      (useThrowSprite ? clownTrikeThrowCutout : juggleFrame) ??
      clownTrikeThrowCutout!;
    const targetH = useThrowSprite
      ? STANDARD_FIGHTER_H - 2
      : STANDARD_FIGHTER_H + 3;
    const targetW = Math.round(targetH * (img.width / Math.max(1, img.height)));

    if (pose === 'down') {
      if (clownTrikeDownCutout) {
        const downImg = clownTrikeDownCutout;
        const { w: downW, h: downH } = fitKnockedDownBox(
          downImg,
          Math.round(STANDARD_FIGHTER_H * 1.48),
          Math.round(STANDARD_FIGHTER_H * 0.88)
        );
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(
          downImg,
          -Math.round(downW * 0.5),
          -downH + 3,
          downW,
          downH
        );
        ctx.restore();
        return;
      }
      const downImg = baseJuggleImg ?? img;
      const { w: downW, h: downH } = fitKnockedDownBox(
        downImg,
        Math.round(STANDARD_FIGHTER_H * 0.72),
        Math.round(STANDARD_FIGHTER_H * 0.96)
      );
      ctx.save();
      ctx.translate(0, -14);
      ctx.rotate(-1.42);
      ctx.drawImage(
        downImg,
        -Math.round(downW * 0.5),
        -Math.round(downH * 0.5),
        downW,
        downH
      );
      ctx.restore();
      return;
    }

    if (pose === 'fall' && clownTrikeFallCutout) {
      const fallImg = clownTrikeFallCutout;
      const { w: fallW, h: fallH } = fitKnockedDownBox(
        fallImg,
        Math.round(STANDARD_FIGHTER_H * 1.46),
        Math.round(STANDARD_FIGHTER_H * 0.92)
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        fallImg,
        -Math.round(fallW * 0.5),
        -fallH + 2,
        fallW,
        fallH
      );
      ctx.restore();
      return;
    }

    if (pose === 'stagger' && clownTrikeStaggerCutout) {
      const stagImg = clownTrikeStaggerCutout;
      const stagH = Math.round(STANDARD_FIGHTER_H * 1.12);
      const stagW = Math.round(stagH * (stagImg.width / Math.max(1, stagImg.height)));
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        stagImg,
        -Math.round(stagW * 0.52) - 4,
        -stagH + 1,
        stagW,
        stagH
      );
      ctx.restore();
      return;
    }

    if (pose === 'hit' && clownTrikeHitCutout) {
      const hitImg = clownTrikeHitCutout;
      const hitH = Math.round(STANDARD_FIGHTER_H * 1.12);
      const hitW = Math.round(hitH * (hitImg.width / Math.max(1, hitImg.height)));
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        hitImg,
        -Math.round(hitW * 0.48) - 3,
        -hitH + 1,
        hitW,
        hitH
      );
      ctx.restore();
      return;
    }

    let bobY = Math.round(Math.sin(animTimer * 6.5) * 0.8);
    let tilt = 0;
    let lungeX = 0;
    if (isMoving) {
      bobY = Math.round(Math.sin(animTimer * 14) * 1.2);
      tilt = Math.sin(animTimer * 7) * 0.04;
    } else if (isAttacking) {
      tilt = useThrowSprite ? 0.04 : 0.14;
      lungeX = useThrowSprite ? 2 : 5;
      bobY = -1;
    } else if (pose === 'guard') {
      tilt = -0.06;
      lungeX = -2;
    } else if (isHit) {
      tilt = -0.18;
      lungeX = -4;
      bobY = 1;
    }

    const anchorRatio = useThrowSprite ? 0.36 : 0.5;

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (tilt !== 0) {
      ctx.rotate(tilt);
    }
    ctx.drawImage(
      img,
      -Math.round(targetW * anchorRatio) + lungeX,
      -targetH + bobY,
      targetW,
      targetH
    );

    // Subtle rising ember sparkles off the juggled fireballs
    if (!useThrowSprite) {
      const flicker = Math.floor(animTimer * 14);
      const emberOffsets = [
        { x: -14 + lungeX, y: -44 + bobY },
        { x: 10 + lungeX, y: -58 + bobY },
        { x: 16 + lungeX, y: -40 + bobY },
      ];
      for (let i = 0; i < emberOffsets.length; i++) {
        const eo = emberOffsets[i];
        const rise = ((flicker + i * 3) % 5) * 1.2;
        const sway = ((flicker + i) % 2 === 0 ? -1 : 1) * 1;
        px(
          ctx,
          eo.x + sway,
          eo.y - rise,
          2,
          2,
          (flicker + i) % 2 === 0 ? '#fef08a' : '#fb923c'
        );
      }
    }

    ctx.restore();
    return;
  }

  // 0a0) Round 5 Pre-Sweet Science Twin Security Guards (outside Club Sweet Science)
  if (paletteId === 'twin_guard') {
    const missingAnyTwin =
      !twinGuardFrames.idle ||
      !twinGuardFrames.walk0 ||
      !twinGuardFrames.rush0 ||
      !twinGuardFrames.rush5 ||
      !twinGuardFrames.downFlat;
    if (missingAnyTwin) {
      const now = Date.now();
      if (now - lastTwinGuardWarmupAt > 800) {
        lastTwinGuardWarmupAt = now;
        ensureFighterSpritesLoaded(paletteId);
      }
    }

    const baseStand = twinGuardFrames.idle ?? twinGuardFrames.ready ?? twinGuardFrames.walk0;
    if (!baseStand) return;

    const guardH = Math.round(STANDARD_FIGHTER_H * 1.07);

    if (pose === 'down') {
      const downImg =
        (animTimer < 0.22 && twinGuardFrames.downSlam) ||
        twinGuardFrames.downFlat ||
        twinGuardFrames.downSlam ||
        baseStand;
      const maxW =
        downImg === twinGuardFrames.downFlat
          ? Math.round(guardH * 1.18)
          : Math.round(guardH * 1.06);
      const maxH =
        downImg === twinGuardFrames.downFlat
          ? Math.round(guardH * 0.44)
          : Math.round(guardH * 0.54);
      const { w: downW, h: downH } = fitKnockedDownBox(downImg, maxW, maxH);
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        downImg,
        -Math.round(downW * 0.5),
        -downH + 2,
        downW,
        downH
      );
      ctx.restore();
      return;
    }

    if (pose === 'fall') {
      const fallImg = twinGuardFrames.fall ?? twinGuardFrames.stagger ?? baseStand;
      const { w: fallW, h: fallH } = fitKnockedDownBox(
        fallImg,
        Math.round(guardH * 0.96),
        Math.round(guardH * 0.92)
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        fallImg,
        -Math.round(fallW * 0.5),
        -fallH + 2,
        fallW,
        fallH
      );
      ctx.restore();
      return;
    }

    if (pose === 'kneel' || pose === 'getup') {
      const recoveryImg =
        pose === 'getup'
          ? (animTimer % 0.32 < 0.16
              ? twinGuardFrames.getup0 ?? twinGuardFrames.kneel
              : twinGuardFrames.getup2 ?? twinGuardFrames.ready) ?? baseStand
          : twinGuardFrames.kneel ?? twinGuardFrames.kneelCombat ?? baseStand;
      const targetRecH =
        recoveryImg === twinGuardFrames.getup0
          ? Math.round(guardH * 0.66)
          : recoveryImg === twinGuardFrames.kneel || recoveryImg === twinGuardFrames.kneelCombat
          ? Math.round(guardH * 0.78)
          : Math.round(guardH * 0.92);
      const recW = Math.round(
        targetRecH * (recoveryImg.naturalWidth / Math.max(1, recoveryImg.naturalHeight))
      );
      const wobble = Math.round(Math.sin(animTimer * 16) * 0.8);
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        recoveryImg,
        -Math.round(recW * 0.5) + wobble,
        -targetRecH + 2,
        recW,
        targetRecH
      );
      ctx.restore();
      return;
    }

    const isMoving =
      pose === 'walk0' ||
      pose === 'walk1' ||
      pose === 'walk2' ||
      pose === 'walk3';
    const isShoulderRush = pose === 'straight';
    const isDoubleSmash = pose === 'body_blast_jab';
    const isTuckRoll = pose === 'body_blast_cross';
    const isFlyingElbow = pose === 'uppercut_right';
    const isFlyingHeadbutt = pose === 'hook';
    const isSpinBackfist = pose === 'twin_spin';
    const isJab = pose === 'jab';
    const isCross = pose === 'cross';
    const isUpper = pose === 'uppercut' || pose === 'uppercut_left';
    const isGuard = pose === 'guard';
    const isDodge = pose === 'dodge';
    const isHit = pose === 'hit';
    const isStagger = pose === 'stagger';
    const isDizzy = pose === 'dizzy';
    const isVictory = pose === 'victory';

    const sprintCycle = [
      twinGuardFrames.sprint0,
      twinGuardFrames.sprint1,
      twinGuardFrames.sprint2,
      twinGuardFrames.sprint3,
    ].filter((f): f is HTMLImageElement => Boolean(f));

    let img: HTMLImageElement = baseStand;
    let targetH = guardH;
    let anchorRatio = 0.5;
    let bobY = Math.round(Math.sin(animTimer * 6.5) * 0.8);
    let tilt = 0;
    let lungeX = 0;

    if (isDoubleSmash) {
      // Rush forward -> raise both fists overhead -> hammer down into an exploding double-fisted smash!
      if (animTimer < 0.24 && sprintCycle.length > 0) {
        img = sprintCycle[Math.floor(animTimer * 16) % sprintCycle.length];
        targetH = Math.round(guardH * 1.0);
        anchorRatio = 0.5;
        bobY = -Math.round(Math.abs(Math.sin(animTimer * 18)) * 2);
        lungeX = 4;
      } else if (animTimer < 0.34 && twinGuardFrames.smash0) {
        img = twinGuardFrames.smash0;
        targetH = Math.round(guardH * 1.15);
        anchorRatio = 0.5;
        bobY = -2;
        lungeX = 3;
      } else if (animTimer < 0.43 && twinGuardFrames.smash1) {
        img = twinGuardFrames.smash1;
        targetH = Math.round(guardH * 1.08);
        anchorRatio = 0.48;
        bobY = -1;
        lungeX = 6;
      } else if (animTimer < 0.58 && twinGuardFrames.smash2) {
        img = twinGuardFrames.smash2;
        targetH = Math.round(guardH * 0.98);
        anchorRatio = 0.44;
        bobY = 2;
        lungeX = 10;
      } else {
        img = twinGuardFrames.smash3 ?? twinGuardFrames.smash2 ?? baseStand;
        targetH = Math.round(guardH * 0.94);
        anchorRatio = 0.46;
        bobY = 2;
        lungeX = 7;
      }
    } else if (isTuckRoll) {
      // Low diving tuck-and-roll ball attack (primary blindside knockdown from behind, rare from front)!
      const rollSpin = [
        twinGuardFrames.roll1,
        twinGuardFrames.roll2,
        twinGuardFrames.roll3,
        twinGuardFrames.roll4,
      ].filter((f): f is HTMLImageElement => Boolean(f));
      if (animTimer < 0.09 && twinGuardFrames.roll0) {
        img = twinGuardFrames.roll0;
        targetH = Math.round(guardH * 0.78);
        anchorRatio = 0.5;
        bobY = 2;
        lungeX = 4;
      } else if (animTimer < 0.48 && rollSpin.length > 0) {
        img = rollSpin[Math.floor((animTimer - 0.09) * 18) % rollSpin.length];
        targetH = Math.round(guardH * 0.48);
        anchorRatio = 0.5;
        bobY = 2;
        lungeX = 6;
      } else {
        img = twinGuardFrames.roll5 ?? twinGuardFrames.kneel ?? baseStand;
        targetH = Math.round(guardH * 0.84);
        anchorRatio = 0.5;
        bobY = 2;
        lungeX = 2;
      }
    } else if (isFlyingElbow) {
      // Rushing Flying Elbow: fast sprint -> leap -> airborne flying elbow -> exploding impact -> crouched landing!
      if (animTimer < 0.19 && sprintCycle.length > 0) {
        img = sprintCycle[Math.floor(animTimer * 16) % sprintCycle.length];
        targetH = Math.round(guardH * 1.0);
        anchorRatio = 0.5;
        bobY = -Math.round(Math.abs(Math.sin(animTimer * 18)) * 2);
        lungeX = 4;
      } else if (animTimer < 0.28 && twinGuardFrames.elbow0) {
        img = twinGuardFrames.elbow0;
        targetH = Math.round(guardH * 1.02);
        anchorRatio = 0.48;
        bobY = -5;
        lungeX = 6;
      } else if (animTimer < 0.4 && twinGuardFrames.elbow1) {
        img = twinGuardFrames.elbow1;
        targetH = Math.round(guardH * 1.02);
        anchorRatio = 0.46;
        bobY = -9;
        lungeX = 9;
      } else if (animTimer < 0.54 && twinGuardFrames.elbow2) {
        img = twinGuardFrames.elbow2;
        targetH = Math.round(guardH * 1.18);
        anchorRatio = 0.42;
        bobY = -7;
        lungeX = 11;
      } else {
        img = twinGuardFrames.elbow3 ?? twinGuardFrames.ready ?? baseStand;
        targetH = Math.round(guardH * 0.92);
        anchorRatio = 0.5;
        bobY = 2;
        lungeX = 4;
      }
    } else if (isFlyingHeadbutt) {
      // Flying Headbutt: crouch launch -> torpedo airborne dive -> exploding headbutt -> stumble & hands/knees catch!
      if (animTimer < 0.11 && twinGuardFrames.headbutt0) {
        img = twinGuardFrames.headbutt0;
        targetH = Math.round(guardH * 0.92);
        anchorRatio = 0.5;
        bobY = 2;
        lungeX = 3;
      } else if (animTimer < 0.26 && twinGuardFrames.headbutt1) {
        img = twinGuardFrames.headbutt1;
        targetH = Math.round(guardH * 0.98);
        anchorRatio = 0.46;
        bobY = -10;
        lungeX = 9;
      } else if (animTimer < 0.41 && twinGuardFrames.headbutt2) {
        img = twinGuardFrames.headbutt2;
        targetH = Math.round(guardH * 1.12);
        anchorRatio = 0.42;
        bobY = -8;
        lungeX = 12;
      } else if (animTimer < 0.51 && twinGuardFrames.headbutt3) {
        img = twinGuardFrames.headbutt3;
        targetH = Math.round(guardH * 0.98);
        anchorRatio = 0.5;
        bobY = -1;
        lungeX = 6;
      } else if (animTimer < 0.61 && twinGuardFrames.headbutt4) {
        img = twinGuardFrames.headbutt4;
        targetH = Math.round(guardH * 0.72);
        anchorRatio = 0.5;
        bobY = 2;
        lungeX = 3;
      } else {
        img = twinGuardFrames.headbutt5 ?? twinGuardFrames.kneel ?? baseStand;
        targetH = Math.round(guardH * 0.84);
        anchorRatio = 0.5;
        bobY = 2;
        lungeX = 2;
      }
    } else if (isSpinBackfist) {
      // Rushing Spinning Backfist / Haymaker: sprint -> windup -> whipping spin -> exploding punch -> follow-through!
      if (animTimer < 0.18 && sprintCycle.length > 0) {
        img = sprintCycle[Math.floor(animTimer * 16) % sprintCycle.length];
        targetH = Math.round(guardH * 1.0);
        anchorRatio = 0.5;
        bobY = -Math.round(Math.abs(Math.sin(animTimer * 18)) * 2);
        lungeX = 4;
      } else if (animTimer < 0.27 && twinGuardFrames.spin0) {
        img = twinGuardFrames.spin0;
        targetH = Math.round(guardH * 1.0);
        anchorRatio = 0.5;
        bobY = 0;
        lungeX = 3;
      } else if (animTimer < 0.35 && twinGuardFrames.spin1) {
        img = twinGuardFrames.spin1;
        targetH = Math.round(guardH * 1.02);
        anchorRatio = 0.48;
        bobY = 0;
        lungeX = 6;
      } else if (animTimer < 0.5 && twinGuardFrames.spin2) {
        img = twinGuardFrames.spin2;
        targetH = Math.round(guardH * 1.15);
        anchorRatio = 0.4;
        bobY = 0;
        lungeX = 11;
      } else {
        img = twinGuardFrames.spin3 ?? twinGuardFrames.cross ?? baseStand;
        targetH = Math.round(guardH * 1.0);
        anchorRatio = 0.42;
        bobY = 0;
        lungeX = 8;
      }
    } else if (isShoulderRush) {
      // Fast sliding shoulder block: sprints/slides low with speed lines -> golden impact burst on slam!
      if (animTimer >= 0.42 && twinGuardFrames.rush5) {
        img = twinGuardFrames.rush5;
        targetH = Math.round(guardH * 1.24);
        anchorRatio = 0.44;
        bobY = 1;
        tilt = 0.04;
        lungeX = 9;
      } else {
        const rushCycle = [
          twinGuardFrames.rush0,
          twinGuardFrames.rush1,
          twinGuardFrames.rush2,
          twinGuardFrames.rush3,
          twinGuardFrames.rush4,
        ].filter((f): f is HTMLImageElement => Boolean(f));
        if (rushCycle.length > 0) {
          const rIdx = Math.floor(animTimer * 18) % rushCycle.length;
          img = rushCycle[rIdx];
          targetH = Math.round(guardH * 0.96);
          anchorRatio = 0.54;
          bobY = 1;
          tilt = 0.03;
          lungeX = 7;
        }
      }
    } else if (isJab) {
      img = twinGuardFrames.jab ?? baseStand;
      anchorRatio = 0.38;
      bobY = 0;
      lungeX = 5;
    } else if (isCross) {
      img = twinGuardFrames.cross ?? twinGuardFrames.jab ?? baseStand;
      anchorRatio = 0.36;
      bobY = 0;
      lungeX = 7;
    } else if (isUpper) {
      img = twinGuardFrames.uppercut ?? twinGuardFrames.cross ?? baseStand;
      targetH = Math.round(guardH * 1.12);
      anchorRatio = 0.46;
      bobY = -1;
      lungeX = 5;
    } else if (isGuard) {
      img = twinGuardFrames.guard ?? baseStand;
      anchorRatio = 0.5;
      bobY = 1;
      lungeX = -2;
    } else if (isDodge) {
      img = twinGuardFrames.kneelCombat ?? twinGuardFrames.guard ?? baseStand;
      targetH = Math.round(guardH * 0.8);
      anchorRatio = 0.5;
      bobY = 2;
      lungeX = -4;
    } else if (isDizzy) {
      const dizzyCycle = [twinGuardFrames.stagger, twinGuardFrames.hit].filter(
        (f): f is HTMLImageElement => Boolean(f)
      );
      img =
        dizzyCycle.length > 0
          ? dizzyCycle[Math.floor(animTimer * 5.2) % dizzyCycle.length]
          : baseStand;
      anchorRatio = 0.52;
      bobY = 1;
      tilt = Math.sin(animTimer * 11) * 0.08;
      lungeX = Math.round(Math.sin(animTimer * 9) * 2);
    } else if (isStagger) {
      img = twinGuardFrames.stagger ?? twinGuardFrames.hit ?? baseStand;
      anchorRatio = 0.54;
      bobY = 1;
      tilt = -0.06;
      lungeX = -4;
    } else if (isHit) {
      img = twinGuardFrames.hit ?? twinGuardFrames.stagger ?? baseStand;
      anchorRatio = 0.54;
      bobY = 1;
      tilt = -0.08;
      lungeX = -3;
    } else if (isVictory) {
      img =
        Math.floor(animTimer * 2.8) % 2 === 0
          ? twinGuardFrames.uppercut ?? baseStand
          : twinGuardFrames.ready ?? baseStand;
      targetH = img === twinGuardFrames.uppercut ? Math.round(guardH * 1.12) : guardH;
      anchorRatio = 0.5;
      bobY = img === twinGuardFrames.uppercut ? -2 : 0;
    } else if (isMoving) {
      const walkCycle = [
        twinGuardFrames.walk0,
        twinGuardFrames.walk1,
        twinGuardFrames.walk2,
        twinGuardFrames.walk3,
        twinGuardFrames.walk4,
        twinGuardFrames.walk5,
        twinGuardFrames.walk6,
        twinGuardFrames.walk7,
      ].filter((f): f is HTMLImageElement => Boolean(f));
      if (walkCycle.length > 0) {
        const wIdx = Math.floor(animTimer * 7.2) % walkCycle.length;
        img = walkCycle[wIdx];
      } else {
        img = twinGuardFrames.step ?? baseStand;
      }
      anchorRatio = 0.5;
      bobY = -Math.round(Math.abs(Math.sin(animTimer * 7.2)) * 1);
    } else if (pose === 'idle1' && twinGuardFrames.ready) {
      img = twinGuardFrames.ready;
    }

    const targetW = Math.round(
      targetH * (img.naturalWidth / Math.max(1, img.naturalHeight))
    );

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.translate(lungeX, bobY);
    if (tilt !== 0) ctx.rotate(tilt);
    ctx.drawImage(
      img,
      -Math.round(targetW * anchorRatio),
      -targetH + 2,
      targetW,
      targetH
    );
    ctx.restore();
    return;
  }

  // 0a) Round 6 Pre-Gypsy King Stick-and-Move Tricycle Boxing Clown (image-only from user attachments)
  if (paletteId === 'clown_boxer') {
    const missingAnyClownSheet =
      !clownBoxerFrames.stance ||
      !clownBoxerFrames.walk0 ||
      !clownBoxerFrames.powerRush0 ||
      !clownBoxerFrames.kneel ||
      !clownBoxerFrames.down ||
      !clownBoxerFrames.dizzy0 ||
      !clownBoxerFrames.victory0;
    if (missingAnyClownSheet) {
      const now = Date.now();
      if (now - lastClownBoxerWarmupAt > 800) {
        lastClownBoxerWarmupAt = now;
        ensureFighterSpritesLoaded(paletteId);
      }
    }

    if (
      !clownBoxerFrames.stance &&
      !clownBoxerFrames.punch &&
      !clownBoxerFrames.guard &&
      !clownBoxerFrames.roar &&
      !clownBoxerFrames.walk0
    ) {
      return;
    }

    // Calibrated upright heights so Clown Boxer's rainbow afro & tricycle stay identically sized across every pose
    const roarH = Math.round(STANDARD_FIGHTER_H * 1.15);
    const guardFlameH = Math.round(STANDARD_FIGHTER_H * 1.18);

    if (pose === 'down') {
      if (clownBoxerFrames.down) {
        const downImg = clownBoxerFrames.down;
        const { w: downW, h: downH } = fitKnockedDownBox(
          downImg,
          Math.round(STANDARD_FIGHTER_H * 1.02),
          Math.round(STANDARD_FIGHTER_H * 0.54)
        );
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(
          downImg,
          -Math.round(downW * 0.5),
          -downH + 2,
          downW,
          downH
        );
        ctx.restore();
        return;
      }
      if (clownBoxerFrames.kneel) {
        const kneelImg = clownBoxerFrames.kneel;
        const { w: kneelW, h: kneelH } = fitKnockedDownBox(
          kneelImg,
          Math.round(STANDARD_FIGHTER_H * 0.9),
          Math.round(STANDARD_FIGHTER_H * 0.72)
        );
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(
          kneelImg,
          -Math.round(kneelW * 0.48),
          -kneelH + 2,
          kneelW,
          kneelH
        );
        ctx.restore();
        return;
      }
      const fallbackDown = clownBoxerFrames.stance ?? clownBoxerFrames.walk0 ?? clownBoxerFrames.roar;
      if (!fallbackDown) return;
      const { w: downW, h: downH } = fitKnockedDownBox(
        fallbackDown,
        Math.round(STANDARD_FIGHTER_H * 0.74),
        Math.round(STANDARD_FIGHTER_H * 0.96)
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.translate(0, -14);
      ctx.rotate(-1.42);
      ctx.drawImage(
        fallbackDown,
        -Math.round(downW * 0.5),
        -Math.round(downH * 0.5),
        downW,
        downH
      );
      ctx.restore();
      return;
    }

    if (pose === 'kneel' || pose === 'getup') {
      if (clownBoxerFrames.kneel) {
        const kneelImg = clownBoxerFrames.kneel;
        const { w: kneelW, h: kneelH } = fitKnockedDownBox(
          kneelImg,
          Math.round(STANDARD_FIGHTER_H * 0.9),
          Math.round(STANDARD_FIGHTER_H * 0.72)
        );
        const wobble = Math.round(Math.sin(animTimer * 18) * 1);
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(
          kneelImg,
          -Math.round(kneelW * 0.48) + wobble,
          -kneelH + 2,
          kneelW,
          kneelH
        );
        ctx.restore();
        return;
      }
      // If kneel sheet is still decoding, stay upright at full height instead of shrinking inside fitKnockedDownBox
      const fallbackImg = clownBoxerFrames.stance ?? clownBoxerFrames.roar ?? clownBoxerFrames.walk0;
      if (!fallbackImg) return;
      const fbH = fallbackImg === clownBoxerFrames.roar ? roarH : STANDARD_FIGHTER_H;
      const fbW = Math.round(fbH * (fallbackImg.width / Math.max(1, fallbackImg.height)));
      const wobble = Math.round(Math.sin(animTimer * 18) * 1);
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(fallbackImg, -Math.round(fbW * 0.5) + wobble, -fbH + 2, fbW, fbH);
      ctx.restore();
      return;
    }

    const isMoving =
      pose === 'walk0' ||
      pose === 'walk1' ||
      pose === 'walk2' ||
      pose === 'walk3';
    const isPowerRush = pose === 'straight';
    const isStraightPunch = pose === 'jab' || pose === 'cross';
    const isHookPunch =
      pose === 'hook' ||
      pose === 'uppercut' ||
      pose === 'uppercut_left' ||
      pose === 'uppercut_right';
    const isGuard = pose === 'guard';
    const isDodge = pose === 'dodge';
    const isHit = pose === 'hit';
    const isStagger = pose === 'stagger';
    const isVictory = pose === 'victory';

    let img: HTMLCanvasElement | null =
      clownBoxerFrames.stance ?? clownBoxerFrames.walk0 ?? clownBoxerFrames.roar;
    let targetH = STANDARD_FIGHTER_H;
    let anchorRatio = 0.48;
    let bobY = Math.round(Math.sin(animTimer * 8) * 1);
    let tilt = 0;
    let lungeX = 0;

    if (isPowerRush) {
      // 4-frame Rushing Power Punch: fiery charge -> giant glowing fist -> impact burst -> blasting follow-through!
      const stageIdx =
        animTimer < 0.11
          ? 0
          : animTimer < 0.22
          ? 1
          : animTimer < 0.36
          ? 2
          : 3;
      const prImg =
        stageIdx === 0
          ? clownBoxerFrames.powerRush0
          : stageIdx === 1
          ? clownBoxerFrames.powerRush1 ?? clownBoxerFrames.powerRush0
          : stageIdx === 2
          ? clownBoxerFrames.powerRush2 ?? clownBoxerFrames.powerRush1
          : clownBoxerFrames.powerRush3 ?? clownBoxerFrames.powerRush2;
      if (prImg) {
        img = prImg;
        // Per-frame overhead fireball compensation keeps Clown Boxer's body size steady across all 4 frames
        const prMult =
          prImg === clownBoxerFrames.powerRush0
            ? 1.22
            : prImg === clownBoxerFrames.powerRush3
            ? 1.1
            : 1.06;
        targetH = Math.round(STANDARD_FIGHTER_H * prMult);
      } else {
        img = clownBoxerFrames.punch ?? clownBoxerFrames.stance ?? clownBoxerFrames.walk0;
        targetH = STANDARD_FIGHTER_H;
      }
      anchorRatio =
        stageIdx === 0 ? 0.52 : stageIdx === 1 ? 0.44 : stageIdx === 2 ? 0.4 : 0.36;
      bobY = stageIdx === 0 ? 0 : -1;
      tilt = stageIdx === 0 ? -0.04 : 0.05;
      lungeX = stageIdx === 0 ? -3 : stageIdx === 1 ? 5 : stageIdx === 2 ? 9 : 11;
    } else if (isStraightPunch) {
      img = clownBoxerFrames.punch ?? clownBoxerFrames.stance ?? clownBoxerFrames.walk0;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.36;
      bobY = -1;
      tilt = 0.05;
      lungeX = 5;
    } else if (isHookPunch) {
      img = clownBoxerFrames.guard ?? clownBoxerFrames.punch ?? clownBoxerFrames.stance;
      targetH = img === clownBoxerFrames.guard ? guardFlameH : STANDARD_FIGHTER_H;
      anchorRatio = 0.46;
      bobY = -2;
      tilt = 0.09;
      lungeX = 4;
    } else if (isGuard) {
      img = clownBoxerFrames.guard ?? clownBoxerFrames.stance;
      targetH = img === clownBoxerFrames.guard ? guardFlameH : STANDARD_FIGHTER_H;
      anchorRatio = 0.5;
      bobY = 1;
      tilt = -0.05;
      lungeX = -2;
    } else if (pose === 'dizzy') {
      const dizEntries: Array<{ frame: HTMLCanvasElement; mult: number }> = [];
      if (clownBoxerFrames.dizzyA) dizEntries.push({ frame: clownBoxerFrames.dizzyA, mult: 1.15 });
      if (clownBoxerFrames.dizzyB) dizEntries.push({ frame: clownBoxerFrames.dizzyB, mult: 1.08 });
      if (dizEntries.length === 0) {
        if (clownBoxerFrames.dizzy0) dizEntries.push({ frame: clownBoxerFrames.dizzy0, mult: 1.12 });
        if (clownBoxerFrames.dizzy1) dizEntries.push({ frame: clownBoxerFrames.dizzy1, mult: 1.17 });
        if (clownBoxerFrames.dizzy2) dizEntries.push({ frame: clownBoxerFrames.dizzy2, mult: 1.1 });
        if (clownBoxerFrames.dizzy3) dizEntries.push({ frame: clownBoxerFrames.dizzy3, mult: 1.13 });
      }
      if (dizEntries.length > 0) {
        const idx = Math.floor(animTimer * 5.8) % dizEntries.length;
        img = dizEntries[idx].frame;
        targetH = Math.round(STANDARD_FIGHTER_H * dizEntries[idx].mult);
        anchorRatio = 0.5;
        bobY = idx % 2 === 1 ? -1 : 0;
        tilt = Math.sin(animTimer * 9) * 0.04;
        lungeX = 0;
      } else {
        img = clownBoxerFrames.roar ?? clownBoxerFrames.stance;
        targetH = img === clownBoxerFrames.roar ? roarH : STANDARD_FIGHTER_H;
      }
    } else if (isStagger) {
      // Dedicated heavy stagger recoil on tricycle with flying stars!
      const stagImg =
        clownBoxerFrames.stagger ??
        clownBoxerFrames.dizzy0 ??
        clownBoxerFrames.roar ??
        clownBoxerFrames.stance;
      img = stagImg;
      targetH =
        stagImg === clownBoxerFrames.stagger
          ? Math.round(STANDARD_FIGHTER_H * 1.16)
          : stagImg === clownBoxerFrames.dizzy0
          ? Math.round(STANDARD_FIGHTER_H * 1.12)
          : stagImg === clownBoxerFrames.roar
          ? roarH
          : STANDARD_FIGHTER_H;
      anchorRatio = 0.52;
      bobY = 0;
      tilt = stagImg === clownBoxerFrames.stagger ? Math.sin(animTimer * 16) * 0.03 : -0.1 + Math.sin(animTimer * 18) * 0.04;
      lungeX = -4 + Math.round(Math.sin(animTimer * 20) * 1.5);
    } else if (isHit) {
      // Dedicated tricycle hit recoil sprite with red/white impact lines!
      const hitImg = clownBoxerFrames.hit ?? clownBoxerFrames.roar ?? clownBoxerFrames.stance;
      img = hitImg;
      targetH =
        hitImg === clownBoxerFrames.hit
          ? Math.round(STANDARD_FIGHTER_H * 1.14)
          : hitImg === clownBoxerFrames.roar
          ? roarH
          : STANDARD_FIGHTER_H;
      anchorRatio = 0.52;
      bobY = 0;
      tilt = hitImg === clownBoxerFrames.hit ? -0.04 : -0.14;
      lungeX = -4;
    } else if (isVictory) {
      const victoryCycle = [
        clownBoxerFrames.victory0,
        clownBoxerFrames.victory1,
        clownBoxerFrames.victory2,
        clownBoxerFrames.victory3,
      ].filter((f): f is HTMLCanvasElement => Boolean(f));
      if (victoryCycle.length > 0) {
        const idx = Math.floor(animTimer * 5.2) % victoryCycle.length;
        img = victoryCycle[idx];
        const heightMult = img === clownBoxerFrames.victory2 ? 1.15 : 1.02;
        targetH = Math.round(STANDARD_FIGHTER_H * heightMult);
        anchorRatio = 0.5;
        bobY = img === clownBoxerFrames.victory2 ? -2 : 0;
      } else {
        img = clownBoxerFrames.roar ?? clownBoxerFrames.stance;
        targetH = img === clownBoxerFrames.roar ? roarH : STANDARD_FIGHTER_H;
        anchorRatio = 0.5;
        bobY = -Math.round(Math.abs(Math.sin(animTimer * 9)) * 3);
      }
    } else if (isDodge) {
      img = clownBoxerFrames.stance ?? clownBoxerFrames.walk0 ?? clownBoxerFrames.guard;
      targetH = img === clownBoxerFrames.guard ? Math.round(guardFlameH * 0.96) : Math.round(STANDARD_FIGHTER_H * 0.96);
      anchorRatio = 0.52;
      bobY = 2;
      tilt = -0.14;
      lungeX = -4;
    } else if (isMoving) {
      const rideFrame =
        pose === 'walk0'
          ? clownBoxerFrames.walk0
          : pose === 'walk1'
          ? clownBoxerFrames.walk1
          : pose === 'walk2'
          ? clownBoxerFrames.walk2
          : clownBoxerFrames.walk3;
      img = rideFrame ?? clownBoxerFrames.stance ?? clownBoxerFrames.punch;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.48;
      bobY = -Math.round(Math.abs(Math.sin(animTimer * 16)) * 1.5);
      tilt = Math.sin(animTimer * 10) * 0.04;
    } else if (img === clownBoxerFrames.roar) {
      targetH = roarH;
    }

    if (!img) return;
    const targetW = Math.round(targetH * (img.width / Math.max(1, img.height)));

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (tilt !== 0) {
      ctx.rotate(tilt);
    }
    ctx.drawImage(
      img,
      -Math.round(targetW * anchorRatio) + lungeX,
      -targetH + bobY,
      targetW,
      targetH
    );

    // Subtle crisp block glint when holding high boxing guard
    if (isGuard) {
      const pulse = Math.floor(animTimer * 12) % 2;
      px(ctx, 12 + lungeX, -42 + bobY + pulse, 2, 5, '#e0f2fe');
      px(ctx, 10 + lungeX, -40 + bobY + pulse, 6, 2, '#bae6fd');
    } else if (isHookPunch) {
      // Bright ember sparkle off raised flaming glove
      const f = Math.floor(animTimer * 18) % 3;
      px(ctx, 11 + lungeX + f, -66 + bobY - f, 2, 2, '#fef08a');
      px(ctx, 15 + lungeX - f, -61 + bobY, 2, 2, '#fb923c');
    }

    ctx.restore();
    return;
  }

  // 0a2) Round 4 Pop-Man custom sprite sheets + 6-frame "Punch-Pop" 5-hit flurry special
  if (paletteId === 'champ_pacman') {
    if (
      popManFrames.extraIdle ||
      popManFrames.idle ||
      popManFrames.jab ||
      popManFrames.cross ||
      popManFrames.straight ||
      popManFrames.punchPop0
    ) {
      const baseH = STANDARD_FIGHTER_H;

      if (pose === 'fall') {
        const fallImg = popManFrames.extraFall ?? popManFrames.extraHit ?? popManFrames.hit;
        if (fallImg) {
          const { w: fallW, h: fallH } = fitKnockedDownBox(
            fallImg,
            Math.round(baseH * 1.0),
            Math.round(baseH * 0.7)
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            fallImg,
            -Math.round(fallW * 0.5),
            -fallH + 2,
            fallW,
            fallH
          );
          ctx.restore();
          return;
        }
      }

      if (pose === 'down') {
        const downImg =
          popManFrames.extraDown ??
          popManFrames.down ??
          popManFrames.kneel ??
          popManFrames.hit;
        if (downImg) {
          const { w: downW, h: downH } = fitKnockedDownBox(
            downImg,
            Math.round(baseH * 1.04),
            Math.round(baseH * 0.56)
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            downImg,
            -Math.round(downW * 0.5),
            -downH + 3,
            downW,
            downH
          );
          ctx.restore();
          return;
        }
      }

      if (pose === 'kneel') {
        const kneelImg =
          popManFrames.kneel ??
          popManFrames.extraGuard ??
          popManFrames.dodge ??
          popManFrames.idle;
        if (kneelImg) {
          const { w: kneelW, h: kneelH } = fitKnockedDownBox(
            kneelImg,
            Math.round(baseH * 0.88),
            Math.round(baseH * 0.76)
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            kneelImg,
            -Math.round(kneelW * 0.48),
            -kneelH + 2,
            kneelW,
            kneelH
          );
          ctx.restore();
          return;
        }
      }

      const isMoving =
        pose === 'walk0' ||
        pose === 'walk1' ||
        pose === 'walk2' ||
        pose === 'walk3';

      const baseIdle = popManFrames.extraIdle ?? popManFrames.idle;
      let img: HTMLCanvasElement | null = baseIdle;
      let targetH = baseH;
      let anchorRatio = 0.46;
      let bobY = Math.round(Math.sin(animTimer * 7.5) * 1);
      let tilt = 0;
      let lungeX = 0;

      if (pose === 'straight') {
        // Special Move: "Punch-Pop" — 6-frame rapid multi-fist flurry animation!
        const ppFrames = [
          popManFrames.punchPop0,
          popManFrames.punchPop1,
          popManFrames.punchPop2,
          popManFrames.punchPop3,
          popManFrames.punchPop4,
          popManFrames.punchPop5,
        ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
        if (ppFrames.length > 0) {
          const ppIdx = Math.min(
            ppFrames.length - 1,
            Math.floor(animTimer * 18) % ppFrames.length
          );
          img = ppFrames[ppIdx];
          targetH = Math.round(baseH * 1.04);
          anchorRatio = 0.25;
          bobY = 1;
          lungeX = 8;
        } else {
          img = popManFrames.straight ?? popManFrames.cross ?? baseIdle;
          targetH = Math.round(baseH * 0.96);
          anchorRatio = 0.3;
          bobY = 1;
          lungeX = 7;
        }
      } else if (pose === 'jab') {
        img = popManFrames.jab ?? baseIdle;
        targetH = baseH;
        anchorRatio = 0.35;
        bobY = 0;
        lungeX = 4;
      } else if (pose === 'cross') {
        img = popManFrames.cross ?? popManFrames.jab ?? baseIdle;
        targetH = baseH;
        anchorRatio = 0.35;
        bobY = 0;
        lungeX = 5;
      } else if (
        pose === 'hook' ||
        pose === 'uppercut' ||
        pose === 'uppercut_left' ||
        pose === 'uppercut_right'
      ) {
        img = popManFrames.uppercut ?? popManFrames.cross ?? baseIdle;
        targetH = Math.round(baseH * 1.03);
        anchorRatio = 0.44;
        bobY = -1;
        lungeX = 4;
      } else if (pose === 'guard') {
        const gwFrames = [
          popManFrames.guardWalk0,
          popManFrames.guardWalk1,
          popManFrames.guardWalk2,
          popManFrames.guardWalk3,
        ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
        if (gwFrames.length > 0) {
          const gwIdx = Math.floor(animTimer * 7.8) % gwFrames.length;
          img = gwFrames[gwIdx];
          targetH = Math.round(baseH * 1.0);
          anchorRatio = 0.48;
          bobY = 0;
          lungeX = 0;
        } else {
          img = popManFrames.extraGuard ?? popManFrames.guard ?? baseIdle;
          targetH = Math.round(baseH * 0.94);
          anchorRatio = 0.48;
          bobY = 2;
          lungeX = -1;
        }
      } else if (pose === 'dodge') {
        img = popManFrames.extraGuard ?? popManFrames.dodge ?? baseIdle;
        targetH = Math.round(baseH * 0.87);
        anchorRatio = 0.48;
        bobY = 2;
        lungeX = -2;
      } else if (pose === 'hit') {
        img = popManFrames.extraHit ?? popManFrames.hit ?? baseIdle;
        targetH = Math.round(baseH * 0.98);
        anchorRatio = 0.44;
        bobY = 0;
        lungeX = -3;
      } else if (pose === 'dizzy') {
        const dizFrames = [
          popManFrames.dizzy0,
          popManFrames.dizzy1,
          popManFrames.dizzy2,
          popManFrames.dizzy3,
        ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
        if (dizFrames.length > 0) {
          const idx = Math.floor(animTimer * 6.5) % dizFrames.length;
          img = dizFrames[idx];
          targetH = Math.round(baseH * 1.06);
          anchorRatio = 0.5;
          bobY = idx === 3 ? -1 : 0;
        } else {
          img = popManFrames.extraStagger ?? popManFrames.stagger ?? baseIdle;
          targetH = Math.round(baseH * 0.98);
          anchorRatio = 0.48;
        }
      } else if (pose === 'stagger') {
        img = popManFrames.extraStagger ?? popManFrames.stagger ?? popManFrames.extraHit ?? popManFrames.hit ?? baseIdle;
        targetH = Math.round(baseH * 0.98);
        anchorRatio = 0.48;
        bobY = 1;
        lungeX = Math.round(Math.sin(animTimer * 18) * 1.5);
      } else if (pose === 'victory') {
        const vicFrames = [
          popManFrames.victory0,
          popManFrames.victory1,
          popManFrames.victory2,
          popManFrames.victory3,
        ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
        if (vicFrames.length > 0) {
          const idx = Math.floor(animTimer * 4.8) % vicFrames.length;
          img = vicFrames[idx];
          targetH = idx <= 1 ? Math.round(baseH * 1.1) : Math.round(baseH * 1.08);
          anchorRatio = 0.48;
          bobY = idx % 2 === 1 ? -1 : 0;
        } else {
          img = popManFrames.uppercut ?? baseIdle;
          targetH = Math.round(baseH * 1.04);
          anchorRatio = 0.46;
          bobY = -Math.round(Math.abs(Math.sin(animTimer * 8)) * 3);
        }
      } else if (isMoving) {
        const walkFrames = [
          popManFrames.walk0,
          popManFrames.walk1,
          popManFrames.walk2,
          popManFrames.walk3,
        ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
        if (walkFrames.length > 0) {
          const idx = Math.floor(animTimer * 9.0) % walkFrames.length;
          img = walkFrames[idx];
          targetH = baseH;
          anchorRatio = 0.48;
          bobY = 0;
          tilt = 0;
        } else {
          img = baseIdle;
          targetH = baseH;
          anchorRatio = 0.46;
          bobY = -Math.round(Math.abs(Math.sin(animTimer * 17)) * 2.2);
          tilt = Math.sin(animTimer * 11) * 0.055;
        }
      }

      if (img) {
        const targetW = Math.round(targetH * (img.width / Math.max(1, img.height)));
        const drawX = -Math.round(targetW * anchorRatio) + lungeX;
        const drawY = -targetH + bobY;
        const isOverdriveFlurry = pose === 'straight';

        ctx.save();
        ctx.imageSmoothingEnabled = false;
        if (tilt !== 0) {
          ctx.rotate(tilt);
        }

        // Crisp cyan speed afterimage on Pop-Man's close defensive dodge
        if (pose === 'dodge') {
          ctx.save();
          ctx.globalAlpha = 0.34;
          ctx.drawImage(img, drawX - 7, drawY - 1, targetW, targetH);
          ctx.restore();
        }

        ctx.drawImage(img, drawX, drawY, targetW, targetH);

        if (isOverdriveFlurry) {
          // Punch-Pop Overdrive kinetic streak glow on leading flurry edge
          const fx = drawX + Math.round(targetW * 0.84);
          const fy = drawY + Math.round(targetH * 0.42);
          const pulse = 0.85 + Math.sin(animTimer * 52) * 0.15;
          const odGlow = ctx.createRadialGradient(fx, fy, 2, fx, fy, 16 * pulse);
          odGlow.addColorStop(0, 'rgba(254, 240, 138, 0.55)');
          odGlow.addColorStop(0.55, 'rgba(249, 115, 22, 0.34)');
          odGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = odGlow;
          ctx.beginPath();
          ctx.arc(fx, fy, 16 * pulse, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
        return;
      }
    }
  }

  // 0a2c) Round 1 Pre-Smoking Joe Gym Sub-Boss "Mask Up" sprite sheets (user attachments)
  if (paletteId === 'mask_up') {
    const mf = maskUpFrames;
    if (!mf.idle0 && !mf.walk0 && !mf.guardWalk0) {
      ensureFighterSpritesLoaded(paletteId);
      return;
    }

    if (pose === 'down') {
      const downImg = mf.down;
      if (downImg && downImg.width > 0 && downImg.height > 0) {
        const { w: targetW, h: downH } = fitKnockedDownBox(
          downImg,
          Math.round(STANDARD_FIGHTER_H * 1.04),
          Math.round(STANDARD_FIGHTER_H * 0.54)
        );
        ctx.drawImage(
          downImg,
          -Math.round(targetW * 0.5),
          -downH + 2,
          targetW,
          downH
        );
        return;
      }
    }

    const isWalkPose =
      pose === 'walk0' || pose === 'walk1' || pose === 'walk2' || pose === 'walk3';
    let img: HTMLCanvasElement | null = null;
    let targetH = STANDARD_FIGHTER_H;
    let anchorRatio = 0.46;
    let lungeX = 0;
    let bobY = 0;

    if (pose === 'victory') {
      const vicFrames = [
        mf.victory0,
        mf.victory1,
        mf.victory2,
        mf.victory3,
      ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
      if (vicFrames.length > 0) {
        const idx = Math.floor(animTimer * 6.5) % vicFrames.length;
        img = vicFrames[idx];
        targetH = STANDARD_FIGHTER_H + 1;
        anchorRatio = 0.5;
        bobY = idx % 2 === 1 ? -1 : 0;
      } else {
        img = mf.idle0;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
      }
    } else if (pose === 'kneel') {
      img = mf.kneel ?? mf.dodge ?? mf.idle0;
      targetH = img
        ? fitKnockedDownBox(
            img,
            Math.round(STANDARD_FIGHTER_H * 0.9),
            Math.round(STANDARD_FIGHTER_H * 0.74)
          ).h
        : Math.round(STANDARD_FIGHTER_H * 0.74);
      anchorRatio = 0.48;
    } else if (pose === 'guard') {
      // Uses his 4-frame tight high-guard walk cycle while defending & advancing!
      const gwFrames = [
        mf.guardWalk0,
        mf.guardWalk1,
        mf.guardWalk2,
        mf.guardWalk3,
      ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
      if (gwFrames.length > 0) {
        const idx = Math.floor(animTimer * 8.5) % gwFrames.length;
        img = gwFrames[idx];
      } else {
        img = mf.guardStatic ?? mf.idle0;
      }
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.48;
      lungeX = 1;
    } else if (pose === 'dodge') {
      // Mask Up's 4-frame Slip-Punch: ducks under incoming punch with speed lines while firing a simultaneous counter punch!
      const slipSeq = [mf.slip0, mf.slip1, mf.slip2, mf.slip3];
      const hasSlipFrames = Boolean(mf.slip1 || mf.slip2);
      if (hasSlipFrames) {
        const slipIdx =
          animTimer < 0.05
            ? 0
            : animTimer < 0.13
            ? 1
            : animTimer < 0.27
            ? 2
            : 3;
        img =
          slipSeq[slipIdx] ??
          mf.slip2 ??
          mf.slip1 ??
          mf.dodge ??
          mf.guardStatic ??
          mf.idle0;
        if (slipIdx === 2) {
          // Includes whistling ghost fist above Mask Up's head — slightly taller draw height keeps his body identical scale!
          targetH = Math.round(STANDARD_FIGHTER_H * 1.12);
          anchorRatio = 0.56;
          lungeX = 6;
          bobY = 1;
        } else if (slipIdx === 1) {
          targetH = Math.round(STANDARD_FIGHTER_H * 1.03);
          anchorRatio = 0.54;
          lungeX = 3;
          bobY = 1;
        } else {
          targetH = STANDARD_FIGHTER_H;
          anchorRatio = 0.48;
          lungeX = 1;
        }
      } else {
        img = mf.dodge ?? mf.guardStatic ?? mf.idle0;
        targetH = Math.round(STANDARD_FIGHTER_H * 0.9);
        anchorRatio = 0.46;
        lungeX = -3;
        bobY = 2;
      }
    } else if (pose === 'jab') {
      img = mf.jab ?? mf.cross ?? mf.idle0;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.36;
      lungeX = 5;
    } else if (pose === 'cross') {
      img = mf.cross ?? mf.jab ?? mf.idle0;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.35;
      lungeX = 6;
    } else if (pose === 'hook') {
      // Mask Up 2-Punch Combo Shot 1: Low driving Body Shot (guard windup -> crouched body rip with burst!)
      if (mf.power1) {
        const showBodyHit = animTimer >= 0.045 || !mf.power0;
        img = showBodyHit ? mf.power1 : mf.power0 ?? mf.power1;
        targetH = showBodyHit ? Math.round(STANDARD_FIGHTER_H * 1.03) : STANDARD_FIGHTER_H;
        anchorRatio = showBodyHit ? 0.34 : 0.46;
        lungeX = showBodyHit ? 7 : 2;
        bobY = showBodyHit ? 1 : 0;
      } else {
        img = mf.hook ?? mf.cross ?? mf.idle0;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.35;
        lungeX = 6;
      }
    } else if (pose === 'straight') {
      // Mask Up 2-Punch Combo Shot 2: Ducking Head Power Shot (coil/duck -> blazing starburst head shot!)
      if (mf.power3) {
        const showHeadBlast = animTimer >= 0.055 || !mf.power2;
        img = showHeadBlast ? mf.power3 : mf.power2 ?? mf.power3;
        targetH = showHeadBlast ? Math.round(STANDARD_FIGHTER_H * 1.08) : STANDARD_FIGHTER_H;
        anchorRatio = showHeadBlast ? 0.33 : 0.42;
        lungeX = showHeadBlast ? 9 : 4;
        bobY = showHeadBlast ? 1 : 0;
      } else {
        img = mf.straight ?? mf.hook ?? mf.idle0;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.34;
        lungeX = 6;
      }
    } else if (
      pose === 'uppercut' ||
      pose === 'uppercut_left' ||
      pose === 'uppercut_right'
    ) {
      img = mf.uppercut ?? mf.hook ?? mf.idle0;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.44;
      lungeX = 4;
    } else if (pose === 'dizzy') {
      const dizFrames = [
        mf.dizzy0,
        mf.dizzy1,
        mf.dizzy2,
        mf.dizzy3,
      ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
      if (dizFrames.length > 0) {
        const idx = Math.floor(animTimer * 6.5) % dizFrames.length;
        img = dizFrames[idx];
        targetH = Math.round(STANDARD_FIGHTER_H * 1.05);
        anchorRatio = 0.5;
        bobY = idx % 2 === 1 ? -1 : 0;
      } else {
        img = mf.hit ?? mf.dodge ?? mf.idle0;
      }
    } else if (pose === 'stagger') {
      // Heavy stagger: knocked back off front boot -> crouched angry brace recovery
      const useBrace = animTimer >= 0.2 && Boolean(mf.brace);
      img = useBrace
        ? mf.brace
        : mf.stagger ?? mf.hitNew ?? mf.hit ?? mf.dodge ?? mf.idle0;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = useBrace ? 0.48 : 0.52;
      lungeX = useBrace ? -2 : -5;
    } else if (pose === 'hit') {
      img = mf.hitNew ?? mf.hit ?? mf.dodge ?? mf.idle0;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.46;
      lungeX = -3;
    } else if (isWalkPose) {
      const walkFrames = [mf.walk0, mf.walk1, mf.walk2, mf.walk3].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (walkFrames.length > 0) {
        const idx = Math.floor(animTimer * 11.5) % walkFrames.length;
        img = walkFrames[idx];
      } else {
        img = mf.idle0;
      }
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.48;
    } else {
      img = pose === 'idle1' ? mf.idle0 ?? mf.idle1 : mf.idle0 ?? mf.idle1;
      bobY = pose === 'idle1' ? 1 : 0;
    }

    if (img && img.width > 0 && img.height > 0) {
      const targetW = Math.round(
        targetH * (img.width / Math.max(1, img.height))
      );
      ctx.drawImage(
        img,
        -Math.round(targetW * anchorRatio) + lungeX,
        -targetH + bobY,
        targetW,
        targetH
      );
    }
    return;
  }

  // 0a2b) Round 3 Pre-HitMan Gym Sub-Boss "Ghost" sprite sheets (user attachments)
  if (paletteId === 'ghost') {
    if (
      !ghostFrames.stance0 &&
      !ghostFrames.threeHitPunch &&
      !ghostFrames.slideJab &&
      !rd3BrickRunnerFrames.runEmpty0
    ) {
      ensureFighterSpritesLoaded(paletteId);
      return;
    }

    const baseH = STANDARD_FIGHTER_H;
    const runEmpty = [
      rd3BrickRunnerFrames.runEmpty0,
      rd3BrickRunnerFrames.runEmpty1,
      rd3BrickRunnerFrames.runEmpty2,
    ].filter((f): f is HTMLCanvasElement => Boolean(f));

    if (pose === 'fall' && ghostFrames.fall) {
      const { w: fallW, h: fallH } = fitKnockedDownBox(
        ghostFrames.fall,
        Math.round(baseH * 1.12),
        Math.round(baseH * 0.72)
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        ghostFrames.fall,
        -Math.round(fallW * 0.5),
        -fallH + 2,
        fallW,
        fallH
      );
      ctx.restore();
      return;
    }

    if (pose === 'down') {
      const downSprite = ghostFrames.kdDown ?? ghostFrames.down;
      if (downSprite) {
        const { w: downW, h: downH } = fitKnockedDownBox(
          downSprite,
          Math.round(baseH * 1.12),
          Math.round(baseH * 0.56)
        );
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(
          downSprite,
          -Math.round(downW * 0.5),
          -downH + 2,
          downW,
          downH
        );
        ctx.restore();
        return;
      }
      const fallbackImg = ghostFrames.stance1 ?? ghostFrames.stance0 ?? runEmpty[0];
      if (!fallbackImg) return;
      const { w: drawW, h: drawH } = fitKnockedDownBox(
        fallbackImg,
        Math.round(baseH * 0.68),
        Math.round(baseH * 0.9)
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.translate(0, -10);
      ctx.rotate(-Math.PI * 0.48);
      ctx.drawImage(fallbackImg, -Math.round(drawW * 0.5), -Math.round(drawH * 0.5), drawW, drawH);
      ctx.restore();
      return;
    }

    if (pose === 'kneel' || pose === 'getup') {
      const kneelImg =
        ghostFrames.kneel ??
        ghostFrames.dodgeCrouch ??
        ghostFrames.kdDown ??
        ghostFrames.down ??
        ghostFrames.stance2 ??
        ghostFrames.stance0;
      if (!kneelImg) return;
      const { w: kneelW, h: kneelH } = fitKnockedDownBox(
        kneelImg,
        Math.round(baseH * 0.9),
        Math.round(baseH * 0.78)
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(kneelImg, -Math.round(kneelW * 0.48), -kneelH + 2, kneelW, kneelH);
      ctx.restore();
      return;
    }

    const ghostWalkSeq = [
      ghostFrames.walk0,
      ghostFrames.walk1,
      ghostFrames.walk2,
      ghostFrames.walk3,
      ghostFrames.walk4,
    ].filter((f): f is HTMLCanvasElement => Boolean(f));

    let img: HTMLCanvasElement | null =
      pose === 'idle1'
        ? ghostFrames.stand ?? ghostFrames.walk0 ?? ghostFrames.stance4 ?? ghostFrames.stance0
        : ghostFrames.stand ?? ghostFrames.walk0 ?? ghostFrames.stance0 ?? ghostFrames.stance1;
    let targetH = baseH;
    let anchorRatio = 0.48;
    let bobY = pose === 'idle1' ? 1 : 0;
    let tilt = 0;
    let lungeX = 0;
    let offsetY = 0;
    let showGhostTrail = false;

    if (
      pose === 'walk0' ||
      pose === 'walk1' ||
      pose === 'walk2' ||
      pose === 'walk3'
    ) {
      if (ghostWalkSeq.length > 0) {
        const wIdx = Math.floor(animTimer * 12) % ghostWalkSeq.length;
        img = ghostWalkSeq[wIdx];
        bobY = wIdx % 2 === 0 ? -1 : 0;
        tilt = 0.02;
      } else if (pose === 'walk0') {
        img = ghostFrames.stance1 ?? ghostFrames.stance0;
        bobY = -1;
        tilt = 0.04;
      } else if (pose === 'walk1') {
        img = ghostFrames.stance2 ?? ghostFrames.stance1 ?? ghostFrames.stance0;
        bobY = 0;
        tilt = 0.05;
      } else if (pose === 'walk2') {
        img = ghostFrames.stance3 ?? ghostFrames.stance2 ?? ghostFrames.stance0;
        bobY = -1;
        tilt = 0.04;
      } else {
        img = ghostFrames.stance4 ?? ghostFrames.stance0;
        bobY = 0;
        tilt = 0.05;
      }
    } else if (pose === 'dodge') {
      // Smooth 2-stage slip (initial lean -> low crouch) without rapid strobe flickering
      const useCrouch = animTimer >= 0.13;
      img = useCrouch
        ? ghostFrames.dodgeCrouch ?? ghostFrames.dodge ?? runEmpty[0] ?? ghostFrames.stance0
        : ghostFrames.dodge ?? ghostFrames.dodgeCrouch ?? runEmpty[0] ?? ghostFrames.stance0;
      targetH = Math.round(baseH * 0.96);
      bobY = 1;
      tilt = 0.03;
      showGhostTrail = true;
    } else if (pose === 'jab') {
      // Slide-in jab with smoky impact image on his fist!
      img =
        ghostFrames.slideJab ??
        ghostFrames.threeHitPunch ??
        rd3BrickRunnerFrames.throwRelease ??
        ghostFrames.stance2;
      targetH = baseH;
      anchorRatio = 0.34;
      lungeX = 7;
      showGhostTrail = true;
    } else if (
      pose === 'cross' ||
      pose === 'hook' ||
      pose === 'straight' ||
      pose === 'uppercut_left' ||
      pose === 'uppercut_right'
    ) {
      // Automatic 3-hit punch with transparent ghost fists above and below!
      img =
        ghostFrames.threeHitPunch ??
        ghostFrames.slideJab ??
        rd3BrickRunnerFrames.throwRelease ??
        ghostFrames.stance2;
      targetH = baseH;
      anchorRatio = 0.36;
      lungeX = 7;
    } else if (pose === 'guard') {
      img = ghostFrames.guard ?? ghostFrames.stand ?? ghostFrames.stance0 ?? ghostFrames.stance4;
      targetH = baseH;
      bobY = 1;
    } else if (pose === 'hit') {
      img = ghostFrames.hit ?? ghostFrames.kdStagger ?? ghostFrames.stagger ?? ghostFrames.stance1;
      targetH = baseH;
      lungeX = -3;
    } else if (pose === 'stagger') {
      img = ghostFrames.kdStagger ?? ghostFrames.stagger ?? ghostFrames.hit ?? ghostFrames.stance1;
      targetH = baseH;
      lungeX = -4;
    } else if (pose === 'dizzy') {
      const dizzyCycle = [
        ghostFrames.dizzy0,
        ghostFrames.dizzy1,
        ghostFrames.dizzy2,
        ghostFrames.dizzy3,
      ].filter((f): f is HTMLCanvasElement => Boolean(f));
      if (dizzyCycle.length > 0) {
        const idx = Math.floor(animTimer * 6.5) % dizzyCycle.length;
        img = dizzyCycle[idx];
        targetH = Math.round(baseH * 1.06);
        anchorRatio = 0.5;
        bobY = idx === 3 ? -1 : 0;
      } else {
        img = ghostFrames.stagger ?? ghostFrames.hit ?? ghostFrames.stance1;
      }
    } else if (pose === 'victory') {
      const victoryCycle = [
        ghostFrames.victory0,
        ghostFrames.victory1,
        ghostFrames.victory2,
        ghostFrames.victory3,
      ].filter((f): f is HTMLCanvasElement => Boolean(f));
      if (victoryCycle.length > 0) {
        const idx = Math.floor(animTimer * 6.5) % victoryCycle.length;
        img = victoryCycle[idx];
        targetH = Math.round(baseH * 1.04);
        anchorRatio = 0.5;
        bobY = img === ghostFrames.victory2 ? -4 : img === ghostFrames.victory1 ? 1 : 0;
      } else {
        img = ghostFrames.standIdle ?? rd3BrickRunnerFrames.runEmpty1 ?? ghostFrames.stance0;
        bobY = -Math.round(Math.abs(Math.sin(animTimer * 8)) * 2);
      }
    }

    if (!img) return;
    const drawW = Math.round(targetH * (img.width / Math.max(1, img.height)));
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (showGhostTrail) {
      // Subtle translucent speed afterimage during slide-in jab & high-speed slips
      ctx.save();
      ctx.globalAlpha = 0.28;
      ctx.translate(-9, bobY + offsetY);
      ctx.rotate(tilt);
      ctx.drawImage(img, -Math.round(drawW * anchorRatio), -targetH + 2, drawW, targetH);
      ctx.restore();
    }
    ctx.translate(lungeX, bobY + offsetY);
    if (tilt !== 0) ctx.rotate(tilt);
    ctx.drawImage(img, -Math.round(drawW * anchorRatio), -targetH + 2, drawW, targetH);
    ctx.restore();
    return;
  }

  // 0a2c) Veteran Coach Sub-Boss complete custom pixel-art sprite set
  if (paletteId === 'coach') {
    const hasCoachArt = Boolean(
      coachFrames.walk0 ||
        coachFrames.guard0 ||
        coachFrames.duckOverhand ||
        coachFrames.down ||
        coachFrames.dizzy0
    );
    if (!hasCoachArt) {
      ensureFighterSpritesLoaded(paletteId);
    } else {
      const baseH = STANDARD_FIGHTER_H;
      const steadyIdle = coachFrames.walk0 ?? coachFrames.walk2 ?? coachFrames.guard0;

      if (pose === 'down' && coachFrames.down) {
        const img = coachFrames.down;
        const { w: downW, h: downH } = fitKnockedDownBox(
          img,
          Math.round(baseH * 0.96),
          Math.round(baseH * 0.84)
        );
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, -Math.round(downW * 0.5), -downH + 4, downW, downH);
        ctx.restore();
        return;
      }

      if (pose === 'kneel' && coachFrames.kneel) {
        const img = coachFrames.kneel;
        const { w: kneelW, h: kneelH } = fitKnockedDownBox(
          img,
          Math.round(baseH * 0.84),
          Math.round(baseH * 0.82)
        );
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, -Math.round(kneelW * 0.48), -kneelH + 2, kneelW, kneelH);
        ctx.restore();
        return;
      }

      if (pose === 'hook' && coachFrames.duckOverhand) {
        const img = coachFrames.duckOverhand;
        const targetH = Math.round(baseH * 0.94);
        const drawW = Math.round(targetH * (img.width / Math.max(1, img.height)));
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.translate(9, 2);
        ctx.drawImage(img, -Math.round(drawW * 0.44), -targetH + 2, drawW, targetH);
        ctx.restore();
        return;
      }

      if (pose === 'dizzy') {
        const dizFrames = [
          coachFrames.dizzy0,
          coachFrames.dizzy1,
          coachFrames.dizzy2,
          coachFrames.dizzy3,
        ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
        if (dizFrames.length > 0) {
          const idx = Math.floor(animTimer * 6.5) % dizFrames.length;
          const img = dizFrames[idx];
          const targetH = Math.round(baseH * 1.06);
          const drawW = Math.round(targetH * (img.width / Math.max(1, img.height)));
          const bobY = idx === 3 ? -1 : 0;
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(img, -Math.round(drawW * 0.5), -targetH + bobY, drawW, targetH);
          ctx.restore();
          return;
        }
      }

      let img: HTMLCanvasElement | null = steadyIdle;
      let targetH = baseH;
      let anchorRatio = 0.48;
      let bobY = pose === 'idle1' ? 1 : 0;
      let tilt = 0;
      let lungeX = 0;

      if (pose === 'idle0') {
        img = coachFrames.walk0 ?? steadyIdle;
        bobY = 0;
      } else if (pose === 'idle1') {
        img = coachFrames.walk2 ?? coachFrames.walk0 ?? steadyIdle;
        bobY = 1;
      } else if (pose === 'walk0') {
        img = coachFrames.walk0 ?? steadyIdle;
        bobY = 0;
      } else if (pose === 'walk1') {
        img = coachFrames.walk1 ?? coachFrames.walk0 ?? steadyIdle;
        bobY = -1;
      } else if (pose === 'walk2') {
        img = coachFrames.walk2 ?? coachFrames.walk0 ?? steadyIdle;
        bobY = 0;
      } else if (pose === 'walk3') {
        img = coachFrames.walk3 ?? coachFrames.walk1 ?? steadyIdle;
        bobY = -1;
      } else if (pose === 'guard') {
        const guardSeq = [
          coachFrames.guard0,
          coachFrames.guard1,
          coachFrames.guard2,
          coachFrames.guard3,
        ].filter((f): f is HTMLCanvasElement => Boolean(f));
        img =
          guardSeq.length > 0
            ? guardSeq[Math.floor(animTimer * 8) % guardSeq.length]
            : steadyIdle;
        targetH = baseH;
        anchorRatio = 0.5;
        bobY = 1;
      } else if (pose === 'dodge') {
        const dodgeSeq = [
          coachFrames.dodge0,
          coachFrames.dodge1,
          coachFrames.dodge2,
          coachFrames.dodge3,
        ].filter((f): f is HTMLCanvasElement => Boolean(f));
        img =
          dodgeSeq.length > 0
            ? dodgeSeq[Math.floor(animTimer * 14) % dodgeSeq.length]
            : coachFrames.guard0 ?? steadyIdle;
        targetH = Math.round(baseH * 1.04);
        anchorRatio = 0.5;
      } else if (pose === 'jab' || pose === 'body_blast_jab') {
        img =
          animTimer < 0.08
            ? coachFrames.jab0 ?? coachFrames.jab1 ?? steadyIdle
            : coachFrames.jab1 ?? coachFrames.jab0 ?? steadyIdle;
        targetH = baseH;
        anchorRatio = 0.36;
        lungeX = 5;
      } else if (pose === 'cross' || pose === 'body_blast_cross') {
        img =
          animTimer < 0.08
            ? coachFrames.cross0 ?? coachFrames.cross1 ?? steadyIdle
            : coachFrames.cross1 ?? coachFrames.cross0 ?? steadyIdle;
        targetH = baseH;
        anchorRatio = 0.36;
        lungeX = 6;
      } else if (pose === 'straight') {
        // 3-step Power Straight Punch: wind-up -> extension -> blazing fiery fist impact!
        img =
          animTimer < 0.07
            ? coachFrames.power0 ?? coachFrames.power1 ?? coachFrames.power2 ?? steadyIdle
            : animTimer < 0.14
            ? coachFrames.power1 ?? coachFrames.power2 ?? steadyIdle
            : coachFrames.power2 ?? coachFrames.power1 ?? steadyIdle;
        targetH = Math.round(baseH * 1.04);
        anchorRatio = 0.36;
        lungeX = 8;
      } else if (pose === 'victory') {
        const vicSeq = [
          coachFrames.victory0,
          coachFrames.victory1,
          coachFrames.victory2,
          coachFrames.victory3,
        ].filter((f): f is HTMLCanvasElement => Boolean(f));
        if (vicSeq.length > 0) {
          const idx = Math.floor(animTimer * 4.5) % vicSeq.length;
          img = vicSeq[idx];
          const isRaised = img !== coachFrames.victory0;
          targetH = Math.round(baseH * (isRaised ? 1.12 : 1.0));
          anchorRatio = 0.5;
          bobY = idx % 2 === 1 ? -1 : 0;
          lungeX = 0;
        } else {
          img = coachFrames.victory ?? coachFrames.power2 ?? steadyIdle;
          targetH = Math.round(baseH * 1.14);
          anchorRatio = 0.46;
          bobY = -Math.round(Math.abs(Math.sin(animTimer * 7)) * 2);
          lungeX = 0;
        }
      } else if (
        pose === 'uppercut' ||
        pose === 'uppercut_left' ||
        pose === 'uppercut_right'
      ) {
        img = coachFrames.victory ?? coachFrames.power2 ?? steadyIdle;
        targetH = Math.round(baseH * 1.14);
        anchorRatio = 0.46;
        bobY = 0;
        lungeX = 4;
      } else if (pose === 'hit' || pose === 'stagger') {
        img =
          pose === 'stagger'
            ? coachFrames.dizzy3 ?? coachFrames.dizzy1 ?? coachFrames.kneel ?? steadyIdle
            : coachFrames.dizzy1 ?? coachFrames.dizzy0 ?? steadyIdle;
        targetH = Math.round(baseH * 1.04);
        anchorRatio = 0.52;
        tilt = pose === 'stagger' ? -0.14 : -0.08;
        lungeX = pose === 'stagger' ? -5 : -3;
      }

      if (img) {
        const targetW = Math.round(
          targetH * (img.width / Math.max(1, img.height))
        );
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        if (tilt !== 0) {
          ctx.rotate(tilt);
        }
        ctx.drawImage(
          img,
          -Math.round(targetW * anchorRatio) + lungeX,
          -targetH + bobY,
          targetW,
          targetH
        );
        ctx.restore();
        return;
      }
    }
  }

  // 0a2d) Round 9 Hallway Sub-Boss "White Tiger" complete custom pixel-art sprite set
  if (paletteId === 'white_tiger') {
    const hasWhiteTigerArt = Boolean(
      whiteTigerFrames.stand ||
        whiteTigerFrames.guard ||
        whiteTigerFrames.walk0 ||
        whiteTigerFrames.idle0 ||
        whiteTigerFrames.jab ||
        whiteTigerFrames.tigerClaw
    );
    if (!hasWhiteTigerArt) {
      ensureFighterSpritesLoaded(paletteId);
    } else {
      const baseH = STANDARD_FIGHTER_H;
      const steadyIdle =
        whiteTigerFrames.stand ??
        whiteTigerFrames.idle0 ??
        whiteTigerFrames.walk0 ??
        whiteTigerFrames.pounce0;

      if (pose === 'down') {
        const downImg =
          animTimer < 0.45
            ? whiteTigerFrames.down0 ?? whiteTigerFrames.down1
            : whiteTigerFrames.down1 ?? whiteTigerFrames.down0;
        if (downImg) {
          const { w: drawW, h: drawH } = fitKnockedDownBox(
            downImg,
            Math.round(baseH * 1.04),
            Math.round(baseH * (downImg === whiteTigerFrames.down0 ? 0.56 : 0.46))
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            downImg,
            -Math.round(drawW * 0.5),
            -drawH + 3,
            drawW,
            drawH
          );
          ctx.restore();
          return;
        }
        const fallbackImg = whiteTigerFrames.pounce0 ?? steadyIdle;
        if (fallbackImg) {
          const { w: drawW, h: drawH } = fitKnockedDownBox(
            fallbackImg,
            Math.round(baseH * 0.68),
            Math.round(baseH * 0.9)
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.translate(0, -10);
          ctx.rotate(-1.42);
          ctx.drawImage(
            fallbackImg,
            -Math.round(drawW * 0.5),
            -Math.round(drawH * 0.5),
            drawW,
            drawH
          );
          ctx.restore();
          return;
        }
      }

      if (pose === 'fall') {
        const fallImg =
          animTimer < 0.16
            ? whiteTigerFrames.fall0 ?? whiteTigerFrames.fall1
            : whiteTigerFrames.fall1 ?? whiteTigerFrames.fall0;
        if (fallImg) {
          const { w: drawW, h: drawH } = fitKnockedDownBox(
            fallImg,
            Math.round(baseH * 1.02),
            Math.round(baseH * (fallImg === whiteTigerFrames.fall0 ? 0.68 : 0.6))
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            fallImg,
            -Math.round(drawW * 0.52) - 4,
            -drawH + 2,
            drawW,
            drawH
          );
          ctx.restore();
          return;
        }
        const fallbackImg = whiteTigerFrames.pounce2 ?? whiteTigerFrames.pounce0 ?? steadyIdle;
        if (fallbackImg) {
          const { w: drawW, h: drawH } = fitKnockedDownBox(
            fallbackImg,
            Math.round(baseH * 0.84),
            Math.round(baseH * 0.86)
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.translate(-4, -Math.round(drawH * 0.42));
          ctx.rotate(-0.78);
          ctx.drawImage(
            fallbackImg,
            -Math.round(drawW * 0.5),
            -Math.round(drawH * 0.5),
            drawW,
            drawH
          );
          ctx.restore();
          return;
        }
      }

      let img: HTMLCanvasElement | null = steadyIdle;
      let targetH = baseH;
      let anchorRatio = 0.48;
      let bobY = 0;
      let tilt = 0;
      let lungeX = 0;

      if (pose === 'idle0') {
        img =
          whiteTigerFrames.stanceNew ??
          whiteTigerFrames.stand ??
          whiteTigerFrames.idle0 ??
          whiteTigerFrames.ready ??
          whiteTigerFrames.walk0 ??
          steadyIdle;
        targetH = Math.round(baseH * 1.02);
        bobY = 0;
      } else if (pose === 'idle1') {
        img =
          whiteTigerFrames.stanceNew ??
          whiteTigerFrames.stand ??
          whiteTigerFrames.ready ??
          whiteTigerFrames.pounce0 ??
          whiteTigerFrames.idle0 ??
          steadyIdle;
        targetH = Math.round(baseH * 1.02);
        bobY = 1;
      } else if (pose === 'walk0') {
        img = whiteTigerFrames.walk0 ?? steadyIdle;
        bobY = 0;
      } else if (pose === 'walk1') {
        img = whiteTigerFrames.walk1 ?? whiteTigerFrames.walk0 ?? steadyIdle;
        bobY = -1;
      } else if (pose === 'walk2') {
        img = whiteTigerFrames.walk2 ?? whiteTigerFrames.walk0 ?? steadyIdle;
        bobY = 0;
      } else if (pose === 'walk3') {
        img = whiteTigerFrames.walk3 ?? whiteTigerFrames.walk1 ?? steadyIdle;
        bobY = -1;
      } else if (pose === 'guard') {
        img =
          whiteTigerFrames.guard ??
          whiteTigerFrames.stand ??
          whiteTigerFrames.ready ??
          steadyIdle;
        targetH = Math.round(baseH * 1.01);
        anchorRatio = 0.5;
        bobY = 1;
      } else if (pose === 'dodge') {
        img = whiteTigerFrames.pounce0 ?? whiteTigerFrames.walk1 ?? steadyIdle;
        targetH = Math.round(baseH * 0.92);
        anchorRatio = 0.5;
        tilt = 0.14;
        bobY = 3;
      } else if (pose === 'jab' || pose === 'body_blast_jab') {
        img = whiteTigerFrames.jab ?? steadyIdle;
        targetH = Math.round(baseH * 1.02);
        anchorRatio = 0.34;
        lungeX = 6;
      } else if (pose === 'hook') {
        img = whiteTigerFrames.hook ?? whiteTigerFrames.jab ?? steadyIdle;
        targetH = Math.round(baseH * 1.02);
        anchorRatio = 0.4;
        lungeX = 7;
      } else if (pose === 'cross' || pose === 'body_blast_cross') {
        img = whiteTigerFrames.cross ?? whiteTigerFrames.jab ?? steadyIdle;
        targetH = Math.round(baseH * 1.04);
        anchorRatio = 0.34;
        lungeX = 8;
      } else if (pose === 'straight') {
        // Aggressive Leaping Tiger Pounce -> Explosive Starburst Headbutt!
        if (animTimer < 0.06) {
          img = whiteTigerFrames.pounce0 ?? steadyIdle;
          targetH = Math.round(baseH * 0.95);
          anchorRatio = 0.48;
          bobY = 2;
        } else if (animTimer < 0.12) {
          img = whiteTigerFrames.pounce1 ?? whiteTigerFrames.pounce0 ?? steadyIdle;
          targetH = Math.round(baseH * 1.02);
          anchorRatio = 0.42;
          lungeX = 5;
          bobY = -3;
        } else if (animTimer < 0.19) {
          img = whiteTigerFrames.pounce2 ?? whiteTigerFrames.pounce1 ?? steadyIdle;
          targetH = Math.round(baseH * 1.06);
          anchorRatio = 0.38;
          lungeX = 9;
          bobY = -7;
        } else {
          img = whiteTigerFrames.pounceHit ?? whiteTigerFrames.pounce2 ?? steadyIdle;
          targetH = Math.round(baseH * 1.12);
          anchorRatio = 0.38;
          lungeX = 12;
          bobY = -5;
        }
      } else if (
        pose === 'uppercut' ||
        pose === 'uppercut_left' ||
        pose === 'uppercut_right'
      ) {
        // Signature Finishing Attack — TIGER CLAW (Image 5)!
        img = whiteTigerFrames.tigerClaw ?? whiteTigerFrames.cross ?? steadyIdle;
        targetH = Math.round(baseH * 1.24);
        anchorRatio = 0.4;
        lungeX = 11;
        bobY = 2;
      } else if (pose === 'victory') {
        // 4-frame Feral Victory Roar animation!
        const roarFrames = [
          whiteTigerFrames.roar0,
          whiteTigerFrames.roar1,
          whiteTigerFrames.roar2,
          whiteTigerFrames.roar3,
        ].filter((f): f is HTMLCanvasElement => Boolean(f));
        if (roarFrames.length > 0) {
          const rIdx = Math.floor(animTimer * 5.2) % roarFrames.length;
          img = roarFrames[rIdx];
          targetH = Math.round(baseH * (rIdx === 1 || rIdx === 3 ? 1.14 : 1.08));
          anchorRatio = 0.5;
          bobY = rIdx === 1 || rIdx === 3 ? -1 : 0;
        } else {
          img = whiteTigerFrames.tigerClaw ?? whiteTigerFrames.idle0 ?? steadyIdle;
          targetH = Math.round(baseH * 1.18);
          anchorRatio = 0.44;
          bobY = -Math.round(Math.abs(Math.sin(animTimer * 8)) * 3);
        }
      } else if (pose === 'getup') {
        // Getting up Stage 1 & 2: propping on elbows -> pushing up on all fours!
        const getupFrames = [
          whiteTigerFrames.getup0,
          whiteTigerFrames.getup1,
        ].filter((f): f is HTMLCanvasElement => Boolean(f));
        if (getupFrames.length > 0) {
          const gIdx = Math.min(getupFrames.length - 1, Math.floor(animTimer * 4.5) % getupFrames.length);
          img = getupFrames[gIdx];
          const isFlatElbows = img === whiteTigerFrames.getup0;
          targetH = fitKnockedDownBox(
            img,
            Math.round(baseH * (isFlatElbows ? 1.02 : 0.92)),
            Math.round(baseH * (isFlatElbows ? 0.52 : 0.68))
          ).h;
          anchorRatio = 0.5;
          bobY = 2;
        } else {
          img = whiteTigerFrames.kneel ?? whiteTigerFrames.pounce0 ?? steadyIdle;
          targetH = img
            ? fitKnockedDownBox(
                img,
                Math.round(baseH * 0.84),
                Math.round(baseH * 0.82)
              ).h
            : Math.round(baseH * 0.82);
          anchorRatio = 0.5;
          bobY = 2;
        }
      } else if (pose === 'kneel') {
        // Getting up Stage 3 & 4: rising on one knee -> back in fighting stance!
        img = whiteTigerFrames.kneel ?? whiteTigerFrames.getup1 ?? whiteTigerFrames.pounce0 ?? steadyIdle;
        targetH = img
          ? fitKnockedDownBox(
              img,
              Math.round(baseH * 0.84),
              Math.round(baseH * 0.82)
            ).h
          : Math.round(baseH * 0.82);
        anchorRatio = 0.5;
        bobY = 2;
      } else if (pose === 'dizzy') {
        // 4-frame Dizzy / Dazed Walk animation!
        const dizzyFrames = [
          whiteTigerFrames.dizzy0,
          whiteTigerFrames.dizzy1,
          whiteTigerFrames.dizzy2,
          whiteTigerFrames.dizzy3,
        ].filter((f): f is HTMLCanvasElement => Boolean(f));
        if (dizzyFrames.length > 0) {
          const dIdx = Math.floor(animTimer * 6.2) % dizzyFrames.length;
          img = dizzyFrames[dIdx];
          targetH = Math.round(baseH * 1.08);
          anchorRatio = 0.5;
          bobY = dIdx % 2 === 0 ? 0 : 1;
        } else {
          img =
            Math.floor(animTimer * 6) % 2 === 0
              ? whiteTigerFrames.pounce0 ?? steadyIdle
              : whiteTigerFrames.idle0 ?? steadyIdle;
          targetH = Math.round(baseH * 0.98);
          tilt = Math.sin(animTimer * 7) * 0.1;
        }
      } else if (pose === 'hit') {
        if (whiteTigerFrames.hit) {
          img = whiteTigerFrames.hit;
          targetH = Math.round(baseH * 1.09);
          anchorRatio = 0.54;
          tilt = -0.04;
          lungeX = -4;
        } else {
          img =
            whiteTigerFrames.dizzy1 ??
            whiteTigerFrames.dizzy0 ??
            whiteTigerFrames.pounce0 ??
            steadyIdle;
          targetH = Math.round(baseH * 1.04);
          anchorRatio = 0.52;
          tilt = -0.07;
          lungeX = -3;
        }
      } else if (pose === 'stagger') {
        const staggerSeq = [
          { frame: whiteTigerFrames.stagger, hScale: 1.14, ar: 0.52, lx: -5 },
          { frame: whiteTigerFrames.rage, hScale: 1.16, ar: 0.5, lx: -2 },
          { frame: whiteTigerFrames.rageReady, hScale: 1.08, ar: 0.52, lx: 0 },
        ].filter(
          (
            s
          ): s is {
            frame: HTMLCanvasElement;
            hScale: number;
            ar: number;
            lx: number;
          } => Boolean(s.frame && s.frame.width > 0 && s.frame.height > 0)
        );
        if (staggerSeq.length > 0) {
          const sIdx = Math.floor(animTimer * 5.2) % staggerSeq.length;
          const chosen = staggerSeq[sIdx];
          img = chosen.frame;
          targetH = Math.round(baseH * chosen.hScale);
          anchorRatio = chosen.ar;
          lungeX = chosen.lx;
          tilt = sIdx === 0 ? -0.06 : 0;
        } else {
          img =
            whiteTigerFrames.dizzy2 ??
            whiteTigerFrames.dizzy1 ??
            whiteTigerFrames.pounce0 ??
            steadyIdle;
          targetH = Math.round(baseH * 1.04);
          anchorRatio = 0.52;
          tilt = -0.14;
          lungeX = -5;
        }
      }

      if (img) {
        const targetW = Math.round(
          targetH * (img.width / Math.max(1, img.height))
        );
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        if (tilt !== 0) {
          ctx.rotate(tilt);
        }
        ctx.drawImage(
          img,
          -Math.round(targetW * anchorRatio) + lungeX,
          -targetH + bobY,
          targetW,
          targetH
        );
        ctx.restore();
        return;
      }
    }
  }

  // 0a3) Round 4 Pre-Pop-Man Gym Heavyweight "The Dragon" sprite sheets (image-only from user attachments)
  if (paletteId === 'dragon') {
    if (!dragonFrames.idle0 && !dragonFrames.walk0 && !dragonFrames.straight && !dragonFrames.jab) {
      ensureFighterSpritesLoaded(paletteId);
      return;
    }

    const baseH = STANDARD_FIGHTER_H;

    if (pose === 'down') {
      const downImg =
        dragonFrames.down ??
        dragonFrames.kneel ??
        dragonFrames.hit ??
        dragonFrames.idle0 ??
        dragonFrames.walk0;
      if (!downImg) return;
      const { w: downW, h: downH } = fitKnockedDownBox(
        downImg,
        Math.round(baseH * 1.04),
        Math.round(baseH * 0.52)
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        downImg,
        -Math.round(downW * 0.5),
        -downH + 2,
        downW,
        downH
      );
      ctx.restore();
      return;
    }

    if (pose === 'kneel') {
      const kneelImg =
        dragonFrames.kneel ??
        dragonFrames.dodge ??
        dragonFrames.idle0 ??
        dragonFrames.walk0;
      if (!kneelImg) return;
      const { w: kneelW, h: kneelH } = fitKnockedDownBox(
        kneelImg,
        Math.round(baseH * 0.9),
        Math.round(baseH * 0.74)
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        kneelImg,
        -Math.round(kneelW * 0.48),
        -kneelH + 2,
        kneelW,
        kneelH
      );
      ctx.restore();
      return;
    }

    let img: HTMLCanvasElement | null =
      pose === 'idle1'
        ? dragonFrames.idle1 ?? dragonFrames.idle0
        : dragonFrames.idle0 ?? dragonFrames.walk0;
    let targetH = baseH;
    let anchorRatio = 0.48;
    let bobY = pose === 'idle1' ? 1 : 0;
    let tilt = 0;
    let lungeX = 0;
    let offsetY = 0;

    if (pose === 'walk0') {
      img = dragonFrames.walk0 ?? dragonFrames.idle0;
      targetH = baseH;
      anchorRatio = 0.48;
      bobY = 0;
    } else if (pose === 'walk1') {
      img = dragonFrames.walk1 ?? dragonFrames.walk0 ?? dragonFrames.idle0;
      targetH = baseH;
      anchorRatio = 0.48;
      bobY = -1;
    } else if (pose === 'walk2') {
      img = dragonFrames.walk2 ?? dragonFrames.walk0 ?? dragonFrames.idle0;
      targetH = baseH;
      anchorRatio = 0.48;
      bobY = 0;
    } else if (pose === 'walk3') {
      img = dragonFrames.walk3 ?? dragonFrames.walk1 ?? dragonFrames.idle0;
      targetH = baseH;
      anchorRatio = 0.48;
      bobY = -1;
    } else if (pose === 'straight') {
      // Signature Straight Right with red/white/gold K.O.! impact burst (keep Dragon's body exact 66px tall!)
      img = dragonFrames.straight ?? dragonFrames.cross ?? dragonFrames.idle0;
      targetH = Math.round(baseH * 1.18);
      anchorRatio = 0.34;
      bobY = 0;
      offsetY = 3;
      lungeX = 9;
    } else if (pose === 'jab') {
      img = dragonFrames.jab ?? dragonFrames.idle0;
      targetH = baseH;
      anchorRatio = 0.34;
      lungeX = 4;
    } else if (pose === 'cross') {
      img = dragonFrames.cross ?? dragonFrames.jab ?? dragonFrames.idle0;
      targetH = baseH;
      anchorRatio = 0.35;
      lungeX = 5;
    } else if (pose === 'hook') {
      img = dragonFrames.hook ?? dragonFrames.cross ?? dragonFrames.idle0;
      targetH = baseH;
      anchorRatio = 0.44;
      lungeX = 3;
    } else if (
      pose === 'uppercut' ||
      pose === 'uppercut_left' ||
      pose === 'uppercut_right'
    ) {
      img = dragonFrames.uppercut ?? dragonFrames.cross ?? dragonFrames.idle0;
      targetH = Math.round(baseH * 1.03);
      anchorRatio = 0.46;
      bobY = -1;
      lungeX = 3;
    } else if (pose === 'guard') {
      img = dragonFrames.guard ?? dragonFrames.idle0;
      targetH = Math.round(baseH * 0.99);
      anchorRatio = 0.5;
      bobY = 1;
      lungeX = -1;
    } else if (pose === 'dodge') {
      img = dragonFrames.dodge ?? dragonFrames.idle0;
      targetH = Math.round(baseH * 0.88);
      anchorRatio = 0.46;
      bobY = 1;
      lungeX = -3;
    } else if (pose === 'hit') {
      img = dragonFrames.hit ?? dragonFrames.idle0;
      targetH = Math.round(baseH * 0.99);
      anchorRatio = 0.52;
      lungeX = -3;
    } else if (pose === 'dizzy') {
      const dizFrames = [
        dragonFrames.dizzy0,
        dragonFrames.dizzy1,
        dragonFrames.dizzy2,
        dragonFrames.dizzy3,
      ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
      if (dizFrames.length > 0) {
        const idx = Math.floor(animTimer * 6.5) % dizFrames.length;
        img = dizFrames[idx];
        targetH = Math.round(baseH * 1.06);
        anchorRatio = 0.5;
        bobY = idx === 3 ? -1 : 0;
      } else {
        img = dragonFrames.stagger ?? dragonFrames.hit ?? dragonFrames.idle0;
      }
    } else if (pose === 'stagger') {
      img = dragonFrames.stagger ?? dragonFrames.hit ?? dragonFrames.idle0;
      targetH = Math.round(baseH * 0.98);
      anchorRatio = 0.52;
      lungeX = -4 + Math.round(Math.sin(animTimer * 16) * 1);
    } else if (pose === 'victory') {
      const vicSeq = [
        dragonFrames.victory0,
        dragonFrames.victory1,
        dragonFrames.victory2,
        dragonFrames.victory3,
      ].filter((f): f is HTMLCanvasElement => Boolean(f));
      if (vicSeq.length > 0) {
        const idx = Math.floor(animTimer * 4.2) % vicSeq.length;
        img = vicSeq[idx];
        // Compensate for overhead golden starburst halo on victory3 so Dragon's body stays locked to identical height
        const heightMult = img === dragonFrames.victory3 ? 1.18 : 1.02;
        targetH = Math.round(baseH * heightMult);
        anchorRatio = 0.48;
        bobY = idx === 2 || idx === 3 ? -1 : 0;
      } else {
        img = dragonFrames.victory ?? dragonFrames.uppercut ?? dragonFrames.idle0;
        targetH = Math.round(baseH * 1.02);
        anchorRatio = 0.48;
        bobY = -Math.round(Math.abs(Math.sin(animTimer * 7)) * 2);
      }
    }

    if (!img) return;
    const targetW = Math.round(targetH * (img.width / Math.max(1, img.height)));
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (tilt !== 0) {
      ctx.rotate(tilt);
    }
    ctx.drawImage(
      img,
      -Math.round(targetW * anchorRatio) + lungeX,
      -targetH + bobY + offsetY,
      targetW,
      targetH
    );

    // Subtle crisp steel-gold defense glint when Dragon locks up his tight peek-a-boo guard
    if (pose === 'guard') {
      const pulse = Math.floor(animTimer * 10) % 2;
      px(ctx, 11 + lungeX, -42 + bobY + pulse, 2, 5, '#fef08a');
      px(ctx, 9 + lungeX, -40 + bobY + pulse, 6, 2, '#fde047');
    }

    ctx.restore();
    return;
  }

  // 0a3b) White Club Street Brawler (brawler_club) dedicated 18-frame pixel-art sprite set
  if (paletteId === 'brawler_club') {
    const missingClubCore =
      !brawlerClubFrames.idle ||
      !brawlerClubFrames.walk0 ||
      !brawlerClubFrames.jab ||
      !brawlerClubFrames.down;
    if (missingClubCore) {
      const now = Date.now();
      if (now - lastBrawlerClubWarmupAt > 800) {
        lastBrawlerClubWarmupAt = now;
        ensureFighterSpritesLoaded(paletteId);
      }
    }

    const baseStand =
      brawlerClubFrames.idle ?? brawlerClubFrames.ready ?? brawlerClubFrames.walk0;
    if (baseStand) {
      const baseH = STANDARD_FIGHTER_H;

      if (pose === 'down') {
        const downImg =
          brawlerClubFrames.down ?? brawlerClubFrames.getup0 ?? brawlerClubFrames.hit ?? baseStand;
        const { w: downW, h: downH } = fitKnockedDownBox(
          downImg,
          Math.round(baseH * 1.12),
          Math.round(baseH * 0.42)
        );
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(
          downImg,
          -Math.round(downW * 0.5),
          -downH + 2,
          downW,
          downH
        );
        ctx.restore();
        return;
      }

      if (pose === 'kneel' || pose === 'getup') {
        const recoveryImg =
          pose === 'getup'
            ? (animTimer % 0.36 < 0.14
                ? brawlerClubFrames.getup0 ?? brawlerClubFrames.kneel
                : animTimer % 0.36 < 0.27
                ? brawlerClubFrames.kneel ?? brawlerClubFrames.ready
                : brawlerClubFrames.ready ?? brawlerClubFrames.idle) ?? baseStand
            : brawlerClubFrames.kneel ?? brawlerClubFrames.getup0 ?? baseStand;
        const targetRecH =
          recoveryImg === brawlerClubFrames.getup0
            ? Math.round(baseH * 0.72)
            : recoveryImg === brawlerClubFrames.kneel
            ? Math.round(baseH * 0.84)
            : Math.round(baseH * 0.98);
        const recW = Math.round(
          targetRecH * (recoveryImg.naturalWidth / Math.max(1, recoveryImg.naturalHeight))
        );
        const wobble = Math.round(Math.sin(animTimer * 16) * 0.8);
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(
          recoveryImg,
          -Math.round(recW * 0.48) + wobble,
          -targetRecH + 2,
          recW,
          targetRecH
        );
        ctx.restore();
        return;
      }

      let img: HTMLImageElement =
        pose === 'idle1'
          ? brawlerClubFrames.ready ?? baseStand
          : baseStand;
      let targetH = baseH;
      let anchorRatio = 0.46;
      let bobY = pose === 'idle1' ? 1 : 0;
      let tilt = 0;
      let lungeX = 0;

      if (pose === 'walk0') {
        img = brawlerClubFrames.walk0 ?? baseStand;
      } else if (pose === 'walk1') {
        img = brawlerClubFrames.walk1 ?? brawlerClubFrames.walk0 ?? baseStand;
        bobY = -1;
      } else if (pose === 'walk2') {
        img = brawlerClubFrames.walk2 ?? brawlerClubFrames.walk0 ?? baseStand;
      } else if (pose === 'walk3') {
        img = brawlerClubFrames.walk3 ?? brawlerClubFrames.walk1 ?? baseStand;
        bobY = -1;
      } else if (pose === 'jab') {
        img =
          animTimer < 0.08
            ? brawlerClubFrames.jab ?? brawlerClubFrames.jabFx ?? baseStand
            : brawlerClubFrames.jabFx ?? brawlerClubFrames.jab ?? baseStand;
        targetH = Math.round(baseH * 0.99);
        anchorRatio = img === brawlerClubFrames.jabFx ? 0.30 : 0.36;
        lungeX = 5;
      } else if (pose === 'cross') {
        img = brawlerClubFrames.cross ?? brawlerClubFrames.straight ?? baseStand;
        targetH = Math.round(baseH * 1.0);
        anchorRatio = 0.34;
        lungeX = 6;
      } else if (pose === 'hook') {
        img =
          animTimer % 0.24 < 0.12
            ? brawlerClubFrames.hook ?? brawlerClubFrames.bodyHook ?? baseStand
            : brawlerClubFrames.bodyHook ?? brawlerClubFrames.hook ?? baseStand;
        targetH = Math.round(baseH * 1.0);
        anchorRatio = 0.40;
        lungeX = 5;
      } else if (pose === 'straight') {
        img = brawlerClubFrames.straight ?? brawlerClubFrames.cross ?? baseStand;
        targetH = Math.round(baseH * 1.01);
        anchorRatio = 0.29;
        lungeX = 7;
      } else if (
        pose === 'uppercut' ||
        pose === 'uppercut_left' ||
        pose === 'uppercut_right'
      ) {
        img = brawlerClubFrames.uppercut ?? brawlerClubFrames.hook ?? baseStand;
        targetH = Math.round(baseH * 1.05);
        anchorRatio = 0.44;
        lungeX = 5;
      } else if (pose === 'guard') {
        img = brawlerClubFrames.guard ?? baseStand;
        targetH = Math.round(baseH * 0.94);
        anchorRatio = 0.48;
        bobY = 1;
      } else if (pose === 'dodge') {
        img = brawlerClubFrames.guard ?? brawlerClubFrames.ready ?? baseStand;
        targetH = Math.round(baseH * 0.92);
        anchorRatio = 0.5;
        bobY = 2;
        lungeX = -4;
      } else if (pose === 'hit' || pose === 'fall') {
        img = brawlerClubFrames.hit ?? baseStand;
        targetH = Math.round(baseH * 0.98);
        anchorRatio = 0.52;
        tilt = pose === 'fall' ? -0.18 : -0.06;
        lungeX = -4;
      } else if (pose === 'stagger' || pose === 'dizzy') {
        img = brawlerClubFrames.hit ?? brawlerClubFrames.guard ?? baseStand;
        targetH = Math.round(baseH * 0.96);
        anchorRatio = 0.5;
        tilt = Math.sin(animTimer * 15) * 0.05;
        lungeX = -2 + Math.round(Math.sin(animTimer * 16) * 1.5);
      } else if (pose === 'victory') {
        img =
          Math.floor(animTimer * 3.5) % 2 === 0
            ? brawlerClubFrames.ready ?? baseStand
            : brawlerClubFrames.uppercut ?? baseStand;
        targetH = Math.round(baseH * 1.02);
        anchorRatio = 0.46;
        bobY = -Math.round(Math.abs(Math.sin(animTimer * 6.5)) * 2);
      }

      const targetW = Math.round(
        targetH * (img.naturalWidth / Math.max(1, img.naturalHeight))
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      if (tilt !== 0) {
        ctx.rotate(tilt);
      }
      ctx.drawImage(
        img,
        -Math.round(targetW * anchorRatio) + lungeX,
        -targetH + bobY,
        targetW,
        targetH
      );
      ctx.restore();
      return;
    }
    return;
  }

  // 0a3c) Southside Scrappy (brawler_alley) dedicated 23-frame Bull Terrier boxer sprite set
  if (paletteId === 'brawler_alley') {
    const missingScrappyCore =
      !brawlerAlleyFrames.idle ||
      !brawlerAlleyFrames.run0 ||
      !brawlerAlleyFrames.standBite1 ||
      !brawlerAlleyFrames.down;
    if (missingScrappyCore) {
      const now = Date.now();
      if (now - lastBrawlerAlleyWarmupAt > 800) {
        lastBrawlerAlleyWarmupAt = now;
        ensureFighterSpritesLoaded(paletteId);
      }
    }

    const baseStand =
      brawlerAlleyFrames.idle ?? brawlerAlleyFrames.ready ?? brawlerAlleyFrames.run0;
    if (baseStand) {
      // Compact, muscular Bull Terrier build
      const baseH = Math.round(STANDARD_FIGHTER_H * 0.96);

      if (pose === 'down') {
        const downImg =
          brawlerAlleyFrames.down ?? brawlerAlleyFrames.getup0 ?? brawlerAlleyFrames.hit ?? baseStand;
        const { w: downW, h: downH } = fitKnockedDownBox(
          downImg,
          Math.round(baseH * 1.12),
          Math.round(baseH * 0.42)
        );
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(
          downImg,
          -Math.round(downW * 0.5),
          -downH + 2,
          downW,
          downH
        );
        ctx.restore();
        return;
      }

      if (pose === 'kneel' || pose === 'getup') {
        const recoveryImg =
          pose === 'getup'
            ? (animTimer % 0.36 < 0.14
                ? brawlerAlleyFrames.getup0 ?? brawlerAlleyFrames.kneel
                : animTimer % 0.36 < 0.27
                ? brawlerAlleyFrames.kneel ?? brawlerAlleyFrames.ready
                : brawlerAlleyFrames.ready ?? brawlerAlleyFrames.idle) ?? baseStand
            : brawlerAlleyFrames.kneel ?? brawlerAlleyFrames.getup0 ?? baseStand;
        const targetRecH =
          recoveryImg === brawlerAlleyFrames.getup0
            ? Math.round(baseH * 0.66)
            : recoveryImg === brawlerAlleyFrames.kneel
            ? Math.round(baseH * 0.84)
            : Math.round(baseH * 0.98);
        const recW = Math.round(
          targetRecH * (recoveryImg.naturalWidth / Math.max(1, recoveryImg.naturalHeight))
        );
        const wobble = Math.round(Math.sin(animTimer * 16) * 0.8);
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(
          recoveryImg,
          -Math.round(recW * 0.48) + wobble,
          -targetRecH + 2,
          recW,
          targetRecH
        );
        ctx.restore();
        return;
      }

      let img: HTMLImageElement =
        pose === 'idle1'
          ? brawlerAlleyFrames.ready ?? baseStand
          : baseStand;
      let targetH = baseH;
      let anchorRatio = 0.46;
      let bobY = pose === 'idle1' ? 1 : 0;
      let tilt = 0;
      let lungeX = 0;

      if (pose === 'walk0') {
        img = brawlerAlleyFrames.run0 ?? baseStand;
      } else if (pose === 'walk1') {
        img = brawlerAlleyFrames.run1 ?? brawlerAlleyFrames.run0 ?? baseStand;
        bobY = -1;
      } else if (pose === 'walk2') {
        img = brawlerAlleyFrames.run2 ?? brawlerAlleyFrames.run0 ?? baseStand;
      } else if (pose === 'walk3') {
        img = brawlerAlleyFrames.run3 ?? brawlerAlleyFrames.run1 ?? baseStand;
        bobY = -1;
      } else if (pose === 'jab') {
        img =
          animTimer < 0.07
            ? brawlerAlleyFrames.jab ?? brawlerAlleyFrames.punchLeft ?? baseStand
            : brawlerAlleyFrames.punchLeft ?? brawlerAlleyFrames.jab ?? baseStand;
        targetH = Math.round(baseH * 1.0);
        anchorRatio = 0.34;
        lungeX = 5;
      } else if (pose === 'cross') {
        img = brawlerAlleyFrames.punchRight ?? brawlerAlleyFrames.jab ?? baseStand;
        targetH = Math.round(baseH * 1.0);
        anchorRatio = 0.34;
        lungeX = 6;
      } else if (pose === 'hook') {
        // Heavy Standing Bite: wide-open snapping jaws -> starburst CHOMP impact!
        const chompActive = animTimer >= 0.12;
        img = chompActive
          ? brawlerAlleyFrames.standBite1 ?? brawlerAlleyFrames.standBite0 ?? baseStand
          : brawlerAlleyFrames.standBite0 ?? brawlerAlleyFrames.standBite1 ?? baseStand;
        targetH = Math.round(baseH * (chompActive ? 1.06 : 1.02));
        anchorRatio = chompActive ? 0.35 : 0.40;
        lungeX = chompActive ? 7 : 4;
      } else if (pose === 'straight') {
        // Heavy Lunging Bite: coiled step -> leaping jaws -> explosive starburst CHOMP!
        const stage = animTimer < 0.08 ? 0 : animTimer < 0.2 ? 1 : 2;
        img =
          stage === 0
            ? brawlerAlleyFrames.lungeStep ?? brawlerAlleyFrames.lungeBite0 ?? baseStand
            : stage === 1
            ? brawlerAlleyFrames.lungeBite0 ?? brawlerAlleyFrames.lungeBite1 ?? baseStand
            : brawlerAlleyFrames.lungeBite1 ?? brawlerAlleyFrames.lungeBite0 ?? baseStand;
        targetH = Math.round(baseH * (stage === 2 ? 1.07 : stage === 1 ? 1.05 : 0.98));
        anchorRatio = stage === 2 ? 0.34 : stage === 1 ? 0.38 : 0.44;
        lungeX = stage === 2 ? 10 : stage === 1 ? 6 : 2;
      } else if (
        pose === 'uppercut' ||
        pose === 'uppercut_left' ||
        pose === 'uppercut_right'
      ) {
        img = brawlerAlleyFrames.uppercut ?? brawlerAlleyFrames.punchRight ?? baseStand;
        targetH = Math.round(baseH * 1.06);
        anchorRatio = 0.43;
        lungeX = 5;
      } else if (pose === 'guard') {
        img = brawlerAlleyFrames.guard ?? baseStand;
        targetH = Math.round(baseH * 0.96);
        anchorRatio = 0.47;
        bobY = 1;
      } else if (pose === 'dodge') {
        img = brawlerAlleyFrames.step ?? brawlerAlleyFrames.guard ?? baseStand;
        targetH = Math.round(baseH * 0.95);
        anchorRatio = 0.49;
        bobY = 1;
        lungeX = -4;
      } else if (pose === 'fall') {
        img = brawlerAlleyFrames.fall ?? brawlerAlleyFrames.hit ?? baseStand;
        targetH = Math.round(baseH * 0.92);
        anchorRatio = 0.5;
        lungeX = -5;
      } else if (pose === 'hit') {
        img = brawlerAlleyFrames.hit ?? baseStand;
        targetH = Math.round(baseH * 0.99);
        anchorRatio = 0.52;
        lungeX = -4;
      } else if (pose === 'stagger' || pose === 'dizzy') {
        img = brawlerAlleyFrames.dizzy ?? brawlerAlleyFrames.hit ?? baseStand;
        targetH = Math.round(baseH * 0.97);
        anchorRatio = 0.48;
        tilt = Math.sin(animTimer * 14) * 0.04;
        lungeX = -2 + Math.round(Math.sin(animTimer * 15) * 1.5);
      } else if (pose === 'victory') {
        img =
          Math.floor(animTimer * 3.5) % 2 === 0
            ? brawlerAlleyFrames.ready ?? baseStand
            : brawlerAlleyFrames.uppercut ?? baseStand;
        targetH = Math.round(baseH * 1.02);
        anchorRatio = 0.45;
        bobY = -Math.round(Math.abs(Math.sin(animTimer * 6.5)) * 2);
      }

      const targetW = Math.round(
        targetH * (img.naturalWidth / Math.max(1, img.naturalHeight))
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      if (tilt !== 0) {
        ctx.rotate(tilt);
      }
      ctx.drawImage(
        img,
        -Math.round(targetW * anchorRatio) + lungeX,
        -targetH + bobY,
        targetW,
        targetH
      );
      ctx.restore();
      return;
    }
    return;
  }

  // 0a4) Street Boxing Clown sprite sheets for all street boxers not yet using dedicated art
  // (brawler_dock, brawler_carnie — never bosses or sub-bosses)
  if (isProceduralBrawlerPalette(paletteId)) {
    const hasStreetClown = Boolean(
      streetClownFrames.idle0 ||
        streetClownFrames.walk0 ||
        streetClownFrames.jab ||
        streetClownFrames.hook
    );
    if (!hasStreetClown) {
      ensureFighterSpritesLoaded(paletteId);
    } else {
      const baseH = STANDARD_FIGHTER_H;

      if (pose === 'down') {
        const downImg =
          streetClownFrames.down ?? streetClownFrames.kneel ?? streetClownFrames.hit;
        if (downImg) {
          const { w: downW, h: downH } = fitKnockedDownBox(
            downImg,
            Math.round(baseH * 1.02),
            Math.round(baseH * 0.52)
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            downImg,
            -Math.round(downW * 0.5),
            -downH + 2,
            downW,
            downH
          );
          ctx.restore();
          return;
        }
      }

      if (pose === 'kneel') {
        const kneelImg =
          streetClownFrames.kneel ?? streetClownFrames.down ?? streetClownFrames.idle0;
        if (kneelImg) {
          const { w: kneelW, h: kneelH } = fitKnockedDownBox(
            kneelImg,
            Math.round(baseH * 0.9),
            Math.round(baseH * 0.72)
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            kneelImg,
            -Math.round(kneelW * 0.48),
            -kneelH + 2,
            kneelW,
            kneelH
          );
          ctx.restore();
          return;
        }
      }

      let img: HTMLCanvasElement | null =
        pose === 'idle1'
          ? streetClownFrames.idle1 ?? streetClownFrames.idle0
          : streetClownFrames.idle0 ?? streetClownFrames.walk0;
      let targetH = baseH;
      let anchorRatio = 0.46;
      let bobY = pose === 'idle1' ? 1 : 0;
      let tilt = 0;
      let lungeX = 0;

      if (pose === 'walk0') {
        img = streetClownFrames.walk0 ?? streetClownFrames.idle0;
        bobY = 0;
      } else if (pose === 'walk1') {
        img = streetClownFrames.walk1 ?? streetClownFrames.walk0 ?? streetClownFrames.idle0;
        bobY = -1;
      } else if (pose === 'walk2') {
        img = streetClownFrames.walk2 ?? streetClownFrames.walk0 ?? streetClownFrames.idle0;
        bobY = 0;
      } else if (pose === 'walk3') {
        img = streetClownFrames.walk3 ?? streetClownFrames.walk1 ?? streetClownFrames.idle0;
        bobY = -1;
      } else if (pose === 'jab') {
        img = streetClownFrames.jab ?? streetClownFrames.hook ?? streetClownFrames.idle0;
        anchorRatio = 0.34;
        lungeX = 4;
      } else if (
        pose === 'cross' ||
        pose === 'hook' ||
        pose === 'straight' ||
        pose === 'uppercut' ||
        pose === 'uppercut_left' ||
        pose === 'uppercut_right'
      ) {
        img = streetClownFrames.hook ?? streetClownFrames.jab ?? streetClownFrames.idle0;
        targetH = Math.round(baseH * 1.03);
        anchorRatio = 0.36;
        lungeX = 6;
      } else if (pose === 'guard') {
        img = streetClownFrames.guard ?? streetClownFrames.idle0;
        targetH = Math.round(baseH * 0.99);
        anchorRatio = 0.5;
        bobY = 1;
        lungeX = -1;
      } else if (pose === 'dodge') {
        img = streetClownFrames.dodge ?? streetClownFrames.idle0;
        targetH = Math.round(baseH * 0.97);
        anchorRatio = 0.5;
        bobY = 1;
        lungeX = -3;
      } else if (pose === 'hit') {
        img = streetClownFrames.hit ?? streetClownFrames.idle0;
        targetH = Math.round(baseH * 0.98);
        anchorRatio = 0.5;
        tilt = -0.09;
        lungeX = -3;
      } else if (pose === 'stagger') {
        img = streetClownFrames.kneel ?? streetClownFrames.hit ?? streetClownFrames.idle0;
        targetH = Math.round(baseH * 0.72);
        anchorRatio = 0.5;
        lungeX = -3 + Math.round(Math.sin(animTimer * 16) * 1);
      } else if (pose === 'victory') {
        img = streetClownFrames.victory ?? streetClownFrames.idle0;
        targetH = Math.round(baseH * 1.04);
        anchorRatio = 0.5;
        bobY = -Math.round(Math.abs(Math.sin(animTimer * 7)) * 2);
      }

      if (img) {
        const targetW = Math.round(
          targetH * (img.width / Math.max(1, img.height))
        );
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        if (tilt !== 0) {
          ctx.rotate(tilt);
        }
        ctx.drawImage(
          img,
          -Math.round(targetW * anchorRatio) + lungeX,
          -targetH + bobY,
          targetW,
          targetH
        );
        ctx.restore();
        return;
      }
    }
  }

  // 0a4b) Street Brawler Black (street_black) complete 5-sheet pixel-art sprite set
  if (paletteId === 'street_black') {
    const hasStreetBlack = Boolean(
      streetBlackFrames.idle0 ||
        streetBlackFrames.walk0 ||
        streetBlackFrames.jab ||
        streetBlackFrames.cross ||
        streetBlackFrames.straight
    );
    if (!hasStreetBlack) {
      ensureFighterSpritesLoaded(paletteId);
      return;
    } else {
      const baseH = STANDARD_FIGHTER_H;
      const steadyIdle =
        streetBlackFrames.idle0 ??
        streetBlackFrames.cocked ??
        streetBlackFrames.walk0 ??
        streetBlackFrames.jab ??
        streetBlackFrames.cross ??
        streetBlackFrames.straight;

      if (pose === 'down') {
        const downImg =
          streetBlackFrames.down ??
          streetBlackFrames.stagger ??
          streetBlackFrames.hit ??
          steadyIdle;
        if (downImg) {
          const { w: downW, h: downH } = fitKnockedDownBox(
            downImg,
            Math.round(baseH * 0.96),
            Math.round(baseH * 0.82)
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            downImg,
            -Math.round(downW * 0.5),
            -downH + 4,
            downW,
            downH
          );
          ctx.restore();
          return;
        }
      }

      if (pose === 'kneel' || pose === 'getup') {
        const kneelImg =
          streetBlackFrames.kneel ?? streetBlackFrames.down ?? steadyIdle;
        if (kneelImg) {
          const { w: kneelW, h: kneelH } = fitKnockedDownBox(
            kneelImg,
            Math.round(baseH * 0.84),
            Math.round(baseH * 0.8)
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            kneelImg,
            -Math.round(kneelW * 0.48),
            -kneelH + 2,
            kneelW,
            kneelH
          );
          ctx.restore();
          return;
        }
      }

      let img: HTMLCanvasElement | null = steadyIdle;
      let targetH = baseH;
      let anchorRatio = 0.48;
      let bobY = pose === 'idle1' ? 1 : 0;
      let tilt = 0;
      let lungeX = 0;

      if (pose === 'walk0') {
        img = streetBlackFrames.walk0 ?? steadyIdle;
        bobY = 0;
      } else if (pose === 'walk1') {
        img = streetBlackFrames.walk1 ?? streetBlackFrames.walk0 ?? steadyIdle;
        bobY = -1;
      } else if (pose === 'walk2') {
        img = streetBlackFrames.walk2 ?? streetBlackFrames.walk0 ?? steadyIdle;
        bobY = 0;
      } else if (pose === 'walk3') {
        img = streetBlackFrames.walk3 ?? streetBlackFrames.walk1 ?? steadyIdle;
        bobY = -1;
      } else if (pose === 'jab') {
        img =
          streetBlackFrames.jab ??
          streetBlackFrames.cross ??
          steadyIdle;
        targetH = baseH;
        anchorRatio = 0.34;
        lungeX = 4;
      } else if (pose === 'cross') {
        img =
          streetBlackFrames.cross ??
          streetBlackFrames.hook ??
          streetBlackFrames.jab ??
          steadyIdle;
        targetH = baseH;
        anchorRatio = 0.34;
        lungeX = 6;
      } else if (pose === 'hook') {
        img =
          streetBlackFrames.hook ??
          streetBlackFrames.cross ??
          streetBlackFrames.jab ??
          steadyIdle;
        targetH = baseH;
        anchorRatio = 0.34;
        lungeX = 6;
      } else if (pose === 'straight') {
        // Alternate smoothly between his two blazing golden-starburst straight power punches!
        img =
          animTimer < 0.1
            ? streetBlackFrames.heavyStraight ??
              streetBlackFrames.straight ??
              streetBlackFrames.cross ??
              steadyIdle
            : streetBlackFrames.straight ??
              streetBlackFrames.heavyStraight ??
              streetBlackFrames.cross ??
              steadyIdle;
        targetH = Math.round(baseH * 1.1);
        anchorRatio = 0.35;
        lungeX = 8;
      } else if (
        pose === 'uppercut' ||
        pose === 'uppercut_left' ||
        pose === 'uppercut_right'
      ) {
        img =
          streetBlackFrames.uppercut ??
          streetBlackFrames.straight ??
          steadyIdle;
        targetH = Math.round(baseH * 1.18);
        anchorRatio = 0.5;
        lungeX = 3;
      } else if (pose === 'guard') {
        img = streetBlackFrames.guard ?? steadyIdle;
        targetH = baseH;
        anchorRatio = 0.5;
        bobY = 1;
        lungeX = -1;
      } else if (pose === 'dodge') {
        img = streetBlackFrames.cocked ?? streetBlackFrames.guard ?? steadyIdle;
        targetH = Math.round(baseH * 0.98);
        anchorRatio = 0.5;
        bobY = 1;
        lungeX = -3;
      } else if (pose === 'hit') {
        img = streetBlackFrames.hit ?? steadyIdle;
        targetH = Math.round(baseH * 1.02);
        anchorRatio = 0.52;
        lungeX = -3;
      } else if (pose === 'stagger' || pose === 'fall') {
        img = streetBlackFrames.stagger ?? streetBlackFrames.hit ?? steadyIdle;
        targetH = img
          ? fitKnockedDownBox(
              img,
              Math.round(baseH * 0.92),
              Math.round(baseH * 0.84)
            ).h
          : Math.round(baseH * 0.84);
        anchorRatio = 0.54;
        lungeX = -5;
      } else if (pose === 'dizzy') {
        img = streetBlackFrames.hit ?? streetBlackFrames.cocked ?? steadyIdle;
        targetH = baseH;
        anchorRatio = 0.5;
        tilt = Math.sin(animTimer * 7) * 0.08;
        lungeX = Math.round(Math.sin(animTimer * 6) * 2);
      } else if (pose === 'victory') {
        img = streetBlackFrames.victory ?? steadyIdle;
        targetH = Math.round(baseH * 1.18);
        anchorRatio = 0.5;
        bobY = -Math.round(Math.abs(Math.sin(animTimer * 7)) * 2);
      }

      if (img) {
        const targetW = Math.round(
          targetH * (img.width / Math.max(1, img.height))
        );
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        if (tilt !== 0) {
          ctx.rotate(tilt);
        }
        ctx.drawImage(
          img,
          -Math.round(targetW * anchorRatio) + lungeX,
          -targetH + bobY,
          targetW,
          targetH
        );
        ctx.restore();
        return;
      }
      return;
    }
  }

  // 0a4b2) Elite Street Boxers: Yellow (street_yellow) & Purple (street_purple) 12-frame boxing sprite sets
  if (paletteId === 'street_yellow' || paletteId === 'street_purple') {
    const bf =
      paletteId === 'street_yellow' ? streetYellowFrames : streetPurpleFrames;
    const hasEliteBrawler = Boolean(
      bf.walk1 || bf.walk0 || bf.guard || bf.jab || bf.cross
    );
    if (!hasEliteBrawler) {
      ensureFighterSpritesLoaded(paletteId);
      return;
    } else {
      const baseH = STANDARD_FIGHTER_H;
      const steadyIdle =
        bf.walk1 ?? bf.walk2 ?? bf.walk0 ?? bf.guard ?? bf.jab ?? bf.cross;

      if (pose === 'down') {
        const downImg = bf.down ?? bf.stagger ?? bf.hit ?? steadyIdle;
        if (downImg) {
          const isYellowDown = paletteId === 'street_yellow' && downImg === bf.down;
          const { w: downW, h: downH } = fitKnockedDownBox(
            downImg,
            Math.round(baseH * (isYellowDown ? 1.08 : 1.04)),
            Math.round(baseH * (isYellowDown ? 0.56 : 0.54))
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            downImg,
            -Math.round(downW * 0.5),
            -downH + (isYellowDown ? 6 : 4),
            downW,
            downH
          );
          ctx.restore();
          return;
        }
      }

      if (pose === 'kneel' || pose === 'getup') {
        const kneelImg = bf.kneel ?? bf.down ?? steadyIdle;
        if (kneelImg) {
          const isYellowOneKnee = paletteId === 'street_yellow' && kneelImg === bf.kneel;
          const { w: kneelW, h: kneelH } = fitKnockedDownBox(
            kneelImg,
            Math.round(baseH * (isYellowOneKnee ? 0.84 : 0.9)),
            Math.round(baseH * (isYellowOneKnee ? 0.82 : 0.74))
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            kneelImg,
            -Math.round(kneelW * 0.48),
            -kneelH + 2,
            kneelW,
            kneelH
          );
          ctx.restore();
          return;
        }
      }

      let img: HTMLCanvasElement | null = steadyIdle;
      let targetH = baseH;
      let anchorRatio = 0.48;
      let bobY = pose === 'idle1' ? 1 : 0;
      let tilt = 0;
      let lungeX = 0;

      if (pose === 'idle0') {
        img = bf.walk1 ?? steadyIdle;
        bobY = 0;
      } else if (pose === 'idle1') {
        img = bf.walk2 ?? bf.walk1 ?? steadyIdle;
        bobY = 1;
      } else if (pose === 'walk0') {
        img = bf.walk0 ?? steadyIdle;
        bobY = 0;
      } else if (pose === 'walk1') {
        img = bf.walk1 ?? bf.walk0 ?? steadyIdle;
        bobY = -1;
      } else if (pose === 'walk2') {
        img = bf.walk2 ?? bf.walk0 ?? steadyIdle;
        bobY = 0;
      } else if (pose === 'walk3') {
        img = bf.walk3 ?? bf.walk1 ?? steadyIdle;
        bobY = -1;
      } else if (pose === 'guard') {
        img = bf.guard ?? steadyIdle;
        targetH = baseH;
        anchorRatio = 0.5;
        bobY = 1;
        lungeX = -1;
      } else if (pose === 'dodge') {
        img = bf.guard ?? bf.walk2 ?? steadyIdle;
        targetH = Math.round(baseH * 0.96);
        anchorRatio = 0.5;
        bobY = 2;
        tilt = -0.1;
        lungeX = -3;
      } else if (pose === 'jab' || pose === 'body_blast_jab') {
        img = bf.jab ?? bf.cross ?? steadyIdle;
        targetH = baseH;
        anchorRatio = 0.34;
        lungeX = 5;
      } else if (
        pose === 'cross' ||
        pose === 'hook' ||
        pose === 'straight' ||
        pose === 'body_blast_cross'
      ) {
        img = bf.cross ?? bf.jab ?? steadyIdle;
        targetH = Math.round(baseH * 1.03);
        anchorRatio = 0.35;
        lungeX = 7;
      } else if (
        pose === 'uppercut' ||
        pose === 'uppercut_left' ||
        pose === 'uppercut_right'
      ) {
        img = bf.uppercut ?? bf.cross ?? steadyIdle;
        targetH =
          paletteId === 'street_purple'
            ? Math.round(baseH * 1.02)
            : Math.round(baseH * 1.16);
        anchorRatio = paletteId === 'street_purple' ? 0.36 : 0.5;
        lungeX = paletteId === 'street_purple' ? 6 : 4;
      } else if (pose === 'hit') {
        img = bf.hit ?? steadyIdle;
        targetH = Math.round(baseH * 1.02);
        anchorRatio = 0.52;
        lungeX = -3;
      } else if (pose === 'stagger' || pose === 'fall') {
        img = bf.stagger ?? bf.hit ?? steadyIdle;
        targetH = img
          ? fitKnockedDownBox(
              img,
              Math.round(baseH * 0.92),
              Math.round(baseH * 0.84)
            ).h
          : Math.round(baseH * 0.84);
        anchorRatio = 0.54;
        lungeX = -5;
      } else if (pose === 'dizzy') {
        img = bf.hit ?? bf.walk2 ?? steadyIdle;
        targetH = baseH;
        anchorRatio = 0.5;
        tilt = Math.sin(animTimer * 7) * 0.08;
        lungeX = Math.round(Math.sin(animTimer * 6) * 2);
      } else if (pose === 'victory') {
        img = bf.uppercut ?? steadyIdle;
        targetH =
          paletteId === 'street_purple'
            ? Math.round(baseH * 1.02)
            : Math.round(baseH * 1.16);
        anchorRatio = 0.5;
        bobY = -Math.round(Math.abs(Math.sin(animTimer * 7)) * 2);
      }

      if (img) {
        const targetW = Math.round(
          targetH * (img.width / Math.max(1, img.height))
        );
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        if (tilt !== 0) {
          ctx.rotate(tilt);
        }
        ctx.drawImage(
          img,
          -Math.round(targetW * anchorRatio) + lungeX,
          -targetH + bobY,
          targetW,
          targetH
        );
        ctx.restore();
        return;
      }
      return;
    }
  }

  // 0a4c) Stage 7 Big G's Suburban Street Brawlers (Polo Dad, Plaid Dad, Grill Dad — 1-punch KO mobs!)
  if (
    paletteId === 'suburban_polo' ||
    paletteId === 'suburban_plaid' ||
    paletteId === 'suburban_grill'
  ) {
    const sf = suburbanBrawlerFrames[paletteId];
    const hasSuburban = Boolean(sf.walk0 || sf.punch || sf.down);
    if (!hasSuburban) {
      ensureFighterSpritesLoaded(paletteId);
    } else {
      const baseH = Math.round(STANDARD_FIGHTER_H * 0.96);
      const steadyIdle = sf.walk0 ?? sf.walk1 ?? sf.punch;

      if (pose === 'down' || pose === 'kneel') {
        const downImg = sf.down ?? sf.hit ?? steadyIdle;
        if (downImg) {
          const { w: downW, h: downH } = fitKnockedDownBox(
            downImg,
            Math.round(baseH * 1.02),
            Math.round(baseH * 0.58)
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            downImg,
            -Math.round(downW * 0.5),
            -downH + 3,
            downW,
            downH
          );
          ctx.restore();
          return;
        }
      }

      let img: HTMLCanvasElement | null = steadyIdle;
      let targetH = baseH;
      let anchorRatio = 0.48;
      let bobY = pose === 'idle1' ? 1 : 0;
      let lungeX = 0;

      if (pose === 'walk0') {
        img = sf.walk0 ?? steadyIdle;
        bobY = 0;
      } else if (pose === 'walk1') {
        img = sf.walk1 ?? sf.walk0 ?? steadyIdle;
        bobY = -1;
      } else if (pose === 'walk2') {
        img = sf.walk2 ?? sf.walk0 ?? steadyIdle;
        bobY = 0;
      } else if (pose === 'walk3') {
        img = sf.walk1 ?? sf.walk2 ?? steadyIdle;
        bobY = -1;
      } else if (
        pose === 'jab' ||
        pose === 'cross' ||
        pose === 'hook' ||
        pose === 'straight' ||
        pose === 'uppercut' ||
        pose === 'uppercut_left' ||
        pose === 'uppercut_right'
      ) {
        img = sf.punch ?? steadyIdle;
        anchorRatio = 0.34;
        lungeX = 6;
      } else if (pose === 'hit' || pose === 'stagger' || pose === 'dizzy') {
        img = sf.hit ?? steadyIdle;
        anchorRatio = 0.52;
        lungeX = -4;
      } else if (pose === 'victory') {
        img = sf.punch ?? steadyIdle;
        bobY = -Math.round(Math.abs(Math.sin(animTimer * 7)) * 2);
      }

      if (img) {
        const targetW = Math.round(
          targetH * (img.width / Math.max(1, img.height))
        );
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(
          img,
          -Math.round(targetW * anchorRatio) + lungeX,
          -targetH + bobY,
          targetW,
          targetH
        );
        ctx.restore();
        return;
      }
    }
  }

  // 0a5) Round 3 Champion "THE HITMAN" sprite sheets (Footwork, Defense, Fiery Body Shot, Blazing Straight, KOs)
  if (paletteId === 'champ_hitman') {
    const hasHitman = Boolean(
      hitmanFrames.idle0 ||
        hitmanFrames.readyWalk0 ||
        hitmanFrames.guardWalk0 ||
        hitmanFrames.walk0 ||
        hitmanFrames.bodyShot ||
        hitmanFrames.straight
    );
    if (!hasHitman) {
      ensureFighterSpritesLoaded(paletteId);
    } else {
      const baseH = STANDARD_FIGHTER_H;

      if (pose === 'down') {
        const downImg =
          hitmanFrames.down ?? hitmanFrames.hit ?? hitmanFrames.stagger;
        if (downImg) {
          const { w: downW, h: downH } = fitKnockedDownBox(
            downImg,
            Math.round(baseH * 1.04),
            Math.round(baseH * 0.5)
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            downImg,
            -Math.round(downW * 0.5),
            -downH + 2,
            downW,
            downH
          );
          ctx.restore();
          return;
        }
      }

      if (pose === 'kneel') {
        const kneelImg =
          hitmanFrames.kneel ?? hitmanFrames.dodge ?? hitmanFrames.idle0;
        if (kneelImg) {
          const { w: kneelW, h: kneelH } = fitKnockedDownBox(
            kneelImg,
            Math.round(baseH * 0.88),
            Math.round(baseH * 0.76)
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            kneelImg,
            -Math.round(kneelW * 0.48),
            -kneelH + 2,
            kneelW,
            kneelH
          );
          ctx.restore();
          return;
        }
      }

      let img: HTMLCanvasElement | null =
        pose === 'idle1'
          ? hitmanFrames.readyWalk0 ?? hitmanFrames.idle1 ?? hitmanFrames.idle0
          : hitmanFrames.readyWalk0 ?? hitmanFrames.idle0 ?? hitmanFrames.walk0;
      let targetH = baseH;
      let anchorRatio = 0.48;
      let bobY = pose === 'idle1' ? 1 : 0;
      let tilt = 0;
      let lungeX = 0;

      if (pose === 'walk0') {
        img = hitmanFrames.readyWalk0 ?? hitmanFrames.walk0 ?? hitmanFrames.idle0;
      } else if (pose === 'walk1') {
        img =
          hitmanFrames.readyWalk1 ??
          hitmanFrames.walk1 ??
          hitmanFrames.idle1 ??
          hitmanFrames.idle0;
        bobY = -1;
      } else if (pose === 'walk2') {
        img =
          hitmanFrames.readyWalk2 ??
          hitmanFrames.walk2 ??
          hitmanFrames.walk0 ??
          hitmanFrames.idle0;
      } else if (pose === 'walk3') {
        img =
          hitmanFrames.readyWalk3 ??
          hitmanFrames.walk3 ??
          hitmanFrames.walk1 ??
          hitmanFrames.idle0;
        bobY = -1;
      } else if (
        pose === 'hook' ||
        pose === 'uppercut' ||
        pose === 'uppercut_left' ||
        pose === 'uppercut_right'
      ) {
        // Signature fiery Body Shot — HitMan's most devastating power punch!
        img = hitmanFrames.bodyShot ?? hitmanFrames.cross ?? hitmanFrames.idle0;
        targetH = Math.round(baseH * 1.08);
        anchorRatio = 0.44;
        lungeX = 7;
      } else if (pose === 'straight') {
        // Explosive blazing Straight Right with fiery starburst
        img = hitmanFrames.straight ?? hitmanFrames.cross ?? hitmanFrames.idle0;
        targetH = Math.round(baseH * 1.08);
        anchorRatio = 0.34;
        lungeX = 8;
      } else if (pose === 'jab') {
        img = hitmanFrames.jab ?? hitmanFrames.idle0;
        anchorRatio = 0.34;
        lungeX = 4;
      } else if (pose === 'cross') {
        img = hitmanFrames.cross ?? hitmanFrames.jab ?? hitmanFrames.idle0;
        anchorRatio = 0.35;
        lungeX = 5;
      } else if (pose === 'guard') {
        const gwFrames = [
          hitmanFrames.guardWalk0,
          hitmanFrames.guardWalk1,
          hitmanFrames.guardWalk2,
          hitmanFrames.guardWalk3,
        ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
        if (gwFrames.length > 0) {
          const gwIdx = Math.floor(animTimer * 8.5) % gwFrames.length;
          img = gwFrames[gwIdx];
          targetH = Math.round(baseH * 0.98);
          anchorRatio = 0.48;
          bobY = 0;
        } else {
          img = hitmanFrames.guard ?? hitmanFrames.idle0;
          targetH = Math.round(baseH * 0.92);
          anchorRatio = 0.5;
          bobY = 1;
        }
      } else if (pose === 'dodge') {
        const slipSlots = [
          { frame: hitmanFrames.slipNew0, hScale: 1.0, ar: 0.48, lx: 0, by: 0 },
          { frame: hitmanFrames.slipNew1, hScale: 0.94, ar: 0.68, lx: 2, by: 1 },
          { frame: hitmanFrames.slipNew2, hScale: 0.88, ar: 0.66, lx: 3, by: 2 },
          { frame: hitmanFrames.slipNew3, hScale: 1.0, ar: 0.48, lx: 2, by: 0 },
        ].filter(
          (
            s
          ): s is {
            frame: HTMLCanvasElement;
            hScale: number;
            ar: number;
            lx: number;
            by: number;
          } => Boolean(s.frame && s.frame.width > 0 && s.frame.height > 0)
        );
        if (slipSlots.length > 0) {
          const idx = Math.floor(animTimer * 12.5) % slipSlots.length;
          const chosen = slipSlots[idx];
          img = chosen.frame;
          targetH = Math.round(baseH * chosen.hScale);
          anchorRatio = chosen.ar;
          lungeX = chosen.lx;
          bobY = chosen.by;
        } else {
          img = hitmanFrames.dodge ?? hitmanFrames.guard ?? hitmanFrames.idle0;
          targetH = Math.round(baseH * 0.88);
          anchorRatio = 0.48;
          bobY = 2;
          lungeX = -4;
        }
      } else if (pose === 'hit') {
        img = hitmanFrames.stagger ?? hitmanFrames.hit ?? hitmanFrames.idle0;
        targetH = Math.round(baseH * 0.98);
        anchorRatio = 0.52;
        lungeX = -3;
      } else if (pose === 'dizzy') {
        const dizFrames = [
          hitmanFrames.dizzy0,
          hitmanFrames.dizzy1,
          hitmanFrames.dizzy2,
          hitmanFrames.dizzy3,
        ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
        if (dizFrames.length > 0) {
          const idx = Math.floor(animTimer * 6.5) % dizFrames.length;
          img = dizFrames[idx];
          targetH = Math.round(baseH * 1.06);
          anchorRatio = 0.5;
          bobY = idx === 3 ? -1 : 0;
        } else {
          img = hitmanFrames.stagger ?? hitmanFrames.hit ?? hitmanFrames.idle0;
        }
      } else if (pose === 'stagger') {
        img = hitmanFrames.stagger ?? hitmanFrames.hit ?? hitmanFrames.idle0;
        targetH = Math.round(baseH * 0.98);
        anchorRatio = 0.52;
        lungeX = -4 + Math.round(Math.sin(animTimer * 16) * 1);
      } else if (pose === 'victory') {
        const vicSlots = [
          { frame: hitmanFrames.victory0, wMul: 1.24, hMul: 0.92, by: 3 },
          { frame: hitmanFrames.victory1, wMul: 1.32, hMul: 0.67, by: 4 },
          { frame: hitmanFrames.victory2, wMul: 1.3, hMul: 0.97, by: 3 },
          { frame: hitmanFrames.victory3, wMul: 1.32, hMul: 1.07, by: 3 },
          { frame: hitmanFrames.victory3, wMul: 1.32, hMul: 1.07, by: 3 },
        ].filter(
          (
            s
          ): s is {
            frame: HTMLCanvasElement;
            wMul: number;
            hMul: number;
            by: number;
          } => Boolean(s.frame && s.frame.width > 0 && s.frame.height > 0)
        );
        if (vicSlots.length > 0) {
          const vIdx = Math.floor(animTimer * 3.6) % vicSlots.length;
          const chosen = vicSlots[vIdx];
          img = chosen.frame;
          targetH = fitKnockedDownBox(
            chosen.frame,
            Math.round(baseH * chosen.wMul),
            Math.round(baseH * chosen.hMul)
          ).h;
          anchorRatio = 0.5;
          bobY = chosen.by;
        } else {
          img = hitmanFrames.victory ?? hitmanFrames.idle0;
          targetH = Math.round(baseH * 1.02);
          anchorRatio = 0.48;
          bobY = -Math.round(Math.abs(Math.sin(animTimer * 7)) * 2);
        }
      }

      if (img) {
        const targetW = Math.round(
          targetH * (img.width / Math.max(1, img.height))
        );
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        if (tilt !== 0) {
          ctx.rotate(tilt);
        }
        ctx.drawImage(
          img,
          -Math.round(targetW * anchorRatio) + lungeX,
          -targetH + bobY,
          targetW,
          targetH
        );

        // Crisp golden defense shimmer when HitMan locks up his 0-damage airtight block
        if (pose === 'guard') {
          const pulse = Math.floor(animTimer * 12) % 2;
          px(ctx, 10 + lungeX, -38 + bobY + pulse, 2, 5, '#fef08a');
          px(ctx, 8 + lungeX, -36 + bobY + pulse, 6, 2, '#facc15');
        }

        ctx.restore();
        return;
      }
    }
  }

  // 0a6) Under Dog (hero) custom pixel-art sprite sheets (Hands-Up Walk, Defense Walk, Slip-Dodge, Jab, Right Cross, Body Blast, KO/Dizzy)
  if (paletteId === 'hero') {
    const hasUnderDog = Boolean(
      underDogFrames.readyWalk0 ||
        underDogFrames.guardWalk0 ||
        underDogFrames.idle0 ||
        underDogFrames.walk0 ||
        underDogFrames.jab ||
        underDogFrames.straightRight ||
        underDogFrames.rightCross
    );
    if (!hasUnderDog) {
      ensureFighterSpritesLoaded(paletteId);
    } else {
      const baseH = STANDARD_FIGHTER_H;
      const steadyIdleImg =
        underDogFrames.readyWalk0 ??
        underDogFrames.idle0 ??
        underDogFrames.walk0;

      if (pose === 'down') {
        const downImg =
          underDogFrames.koGround ?? underDogFrames.down ?? underDogFrames.kneel;
        if (downImg) {
          const isNewKoGround = downImg === underDogFrames.koGround;
          const { w: downW, h: downH } = fitKnockedDownBox(
            downImg,
            Math.round(baseH * (isNewKoGround ? 1.06 : 1.04)),
            Math.round(baseH * (isNewKoGround ? 0.72 : 0.54))
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            downImg,
            -Math.round(downW * 0.5),
            -downH + (isNewKoGround ? 4 : 2),
            downW,
            downH
          );
          ctx.restore();
          return;
        }
      }

      if (pose === 'kneel') {
        const kneelImg = underDogFrames.kneel ?? underDogFrames.down ?? steadyIdleImg;
        if (kneelImg) {
          const { w: kneelW, h: kneelH } = fitKnockedDownBox(
            kneelImg,
            Math.round(baseH * 0.92),
            Math.round(baseH * 0.74)
          );
          ctx.save();
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(
            kneelImg,
            -Math.round(kneelW * 0.48),
            -kneelH + 2,
            kneelW,
            kneelH
          );
          ctx.restore();
          return;
        }
      }

      // Steady rock-solid idle using one consistent fighting stance (no cross-sheet flickering!)
      let img: HTMLCanvasElement | null = steadyIdleImg;
      let targetH = baseH;
      let anchorRatio = 0.5;
      let bobY = pose === 'idle1' ? 1 : 0;
      let lungeX = 0;

      if (pose === 'walk0') {
        img = underDogFrames.readyWalk0 ?? underDogFrames.walk0 ?? steadyIdleImg;
        bobY = 0;
      } else if (pose === 'walk1') {
        img =
          underDogFrames.readyWalk1 ??
          underDogFrames.readyWalk0 ??
          underDogFrames.walk1 ??
          steadyIdleImg;
        bobY = 0;
      } else if (pose === 'walk2') {
        img =
          underDogFrames.readyWalk2 ??
          underDogFrames.readyWalk0 ??
          underDogFrames.walk2 ??
          steadyIdleImg;
        bobY = 0;
      } else if (pose === 'walk3') {
        img =
          underDogFrames.readyWalk3 ??
          underDogFrames.readyWalk1 ??
          underDogFrames.walk3 ??
          steadyIdleImg;
        bobY = 0;
      } else if (pose === 'jab') {
        // Brand-new Jab image with crisp white impact burst!
        img = underDogFrames.jab ?? steadyIdleImg;
        targetH = baseH;
        anchorRatio = 0.34;
        lungeX = 4;
      } else if (pose === 'cross') {
        // 1-2 combo cross snaps crisp & fast
        img =
          underDogFrames.straightRight ??
          underDogFrames.rightCross ??
          underDogFrames.jab ??
          steadyIdleImg;
        targetH = Math.round(baseH * 1.04);
        anchorRatio = 0.36;
        lungeX = 6;
      } else if (pose === 'body_blast_jab') {
        // Unlocked Body Blast 2-Hit Combo Stage 1: Sliding Launch (0.00-0.10s) -> Sweeping Front-Arm Hook!
        const inLaunch = animTimer < 0.1 && Boolean(underDogFrames.bodyBlastLaunch);
        if (inLaunch) {
          img = underDogFrames.bodyBlastLaunch!;
          targetH = baseH;
          anchorRatio = 0.52;
          lungeX = 6;
          bobY = 1;
        } else {
          img = underDogFrames.bodyBlastJab ?? underDogFrames.jab ?? steadyIdleImg;
          targetH = baseH;
          anchorRatio = 0.44;
          lungeX = 9;
          bobY = 1;
        }
      } else if (pose === 'body_blast_cross') {
        // Unlocked Body Blast 2-Hit Combo Stage 2: Torso Twist & Load (0.00-0.12s) -> Explosive Back-Arm Hook!
        const inLoad = animTimer < 0.12 && Boolean(underDogFrames.bodyBlastLoad);
        if (inLoad) {
          img = underDogFrames.bodyBlastLoad!;
          targetH = baseH;
          anchorRatio = 0.48;
          lungeX = 6;
          bobY = 1;
        } else {
          img =
            underDogFrames.bodyBlastCross ??
            underDogFrames.straightRight ??
            underDogFrames.rightCross ??
            steadyIdleImg;
          targetH = Math.round(baseH * 1.14);
          anchorRatio = 0.44;
          lungeX = 11;
          bobY = 1;
        }
      } else if (pose === 'hook') {
        // Under Dog Hook Button Combo Hit 1: Lead Jab Impact with glowing cyan burst
        img =
          underDogFrames.hookJab ??
          underDogFrames.jab ??
          steadyIdleImg;
        targetH = baseH;
        anchorRatio = 0.36;
        lungeX = 6;
      } else if (pose === 'uppercut_left') {
        // Under Dog Hook Button Combo Transition: Coiled Uppercut Wind-Up
        img =
          underDogFrames.hookWindup ??
          underDogFrames.hookJab ??
          steadyIdleImg;
        targetH = Math.round(baseH * 0.91);
        anchorRatio = 0.48;
        lungeX = 4;
        bobY = 1;
      } else if (pose === 'uppercut_right' || pose === 'uppercut') {
        // Under Dog Hook Button Combo Hit 2: Brief Coiled Wind-Up -> Explosive Body Uppercut Impact!
        const inWindup = animTimer < 0.13 && Boolean(underDogFrames.hookWindup);
        if (inWindup) {
          img = underDogFrames.hookWindup!;
          targetH = Math.round(baseH * 0.91);
          anchorRatio = 0.48;
          lungeX = 4;
          bobY = 1;
        } else {
          img =
            underDogFrames.hookUppercut ??
            underDogFrames.straightRight ??
            steadyIdleImg;
          targetH = Math.round(baseH * 1.24);
          anchorRatio = 0.46;
          lungeX = 9;
        }
      } else if (pose === 'hero_stone_1') {
        // Adapted Stone Hands Combo Stage 1: Coiled Crouch -> Rising Fiery Uppercut!
        const inCoil = animTimer < 0.085 && Boolean(underDogFrames.stoneSlide0);
        if (inCoil) {
          img = underDogFrames.stoneSlide0!;
          targetH = Math.round(baseH * 0.96);
          anchorRatio = 0.48;
          lungeX = 5;
          bobY = 1;
        } else {
          img =
            underDogFrames.stoneSlide1 ??
            underDogFrames.hookUppercut ??
            underDogFrames.straightRight ??
            steadyIdleImg;
          targetH = Math.round(baseH * 1.32);
          anchorRatio = 0.44;
          lungeX = 11;
        }
      } else if (pose === 'hero_stone_2') {
        // Adapted Stone Hands Combo Stage 2: Cocked Wind-Up -> Crushing Fiery Starburst Gut Smash!
        const inCock = animTimer < 0.09 && Boolean(underDogFrames.stoneSlide2);
        if (inCock) {
          img = underDogFrames.stoneSlide2!;
          targetH = Math.round(baseH * 1.0);
          anchorRatio = 0.48;
          lungeX = 6;
        } else {
          img =
            underDogFrames.stoneSlide3 ??
            underDogFrames.straightRight ??
            steadyIdleImg;
          targetH = Math.round(baseH * 1.04);
          anchorRatio = 0.36;
          lungeX = 12;
        }
      } else if (pose === 'hero_gypsy_1') {
        // Adapted Gypsy King Combo Stage 1: Coiled Overhand Wind-Up -> Sweeping White-Crescent Overhand!
        const inWind = animTimer < 0.09 && Boolean(underDogFrames.gypsyCombo0);
        if (inWind) {
          img = underDogFrames.gypsyCombo0!;
          targetH = Math.round(baseH * 1.0);
          anchorRatio = 0.5;
          lungeX = 4;
        } else {
          img =
            underDogFrames.gypsyCombo1 ??
            underDogFrames.straightRight ??
            steadyIdleImg;
          targetH = Math.round(baseH * 1.04);
          anchorRatio = 0.42;
          lungeX = 10;
        }
      } else if (pose === 'hero_gypsy_2') {
        // Adapted Gypsy King Combo Stage 2: High-Speed Lunge -> Full-Extension Exploding Starburst KO Blast!
        const inDash = animTimer < 0.1 && Boolean(underDogFrames.gypsyCombo2);
        if (inDash) {
          img = underDogFrames.gypsyCombo2!;
          targetH = Math.round(baseH * 1.02);
          anchorRatio = 0.44;
          lungeX = 10;
        } else {
          img =
            underDogFrames.gypsyCombo3 ??
            underDogFrames.straightRight ??
            steadyIdleImg;
          targetH = Math.round(baseH * 1.2);
          anchorRatio = 0.4;
          lungeX = 13;
        }
      } else if (pose === 'hero_hitman_1') {
        // Adapted Hitman 2-Hit Combo Stage 1: Blazing Fiery Vortex Lead Jab!
        img =
          underDogFrames.hitmanCombo0 ??
          underDogFrames.bodyBlastJab ??
          underDogFrames.straightRight ??
          steadyIdleImg;
        targetH = Math.round(baseH * 1.04);
        anchorRatio = 0.45;
        lungeX = 11;
      } else if (pose === 'hero_hitman_2') {
        // Adapted Hitman 2-Hit Combo Stage 2: Explosive Starburst Right Cross Finisher!
        img =
          underDogFrames.hitmanCombo1 ??
          underDogFrames.bodyBlastCross ??
          underDogFrames.straightRight ??
          steadyIdleImg;
        targetH = Math.round(baseH * 1.12);
        anchorRatio = 0.4;
        lungeX = 14;
      } else if (pose === 'hero_popman_flurry') {
        // Adapted Pop-Man Fiery Punch Pop: 6-frame blazing multi-fist starburst flurry!
        const popFrames = [
          underDogFrames.popmanFlurry0,
          underDogFrames.popmanFlurry1,
          underDogFrames.popmanFlurry2,
          underDogFrames.popmanFlurry3,
          underDogFrames.popmanFlurry4,
          underDogFrames.popmanFlurry5,
        ].filter((f): f is HTMLCanvasElement => Boolean(f));
        if (popFrames.length > 0) {
          const fIdx = Math.min(
            popFrames.length - 1,
            Math.floor(animTimer / 0.055)
          );
          img = popFrames[fIdx];
        } else {
          img = underDogFrames.straightRight ?? steadyIdleImg;
        }
        targetH = Math.round(baseH * 1.04);
        anchorRatio = 0.28;
        lungeX = 12;
      } else if (pose === 'hero_sweet_cross') {
        // Adapted Sweet Science Fiery 3-Fist Sweet Cross: Blazing Triple-Fist Starburst Blast!
        img =
          underDogFrames.sweetCross ??
          underDogFrames.straightRight ??
          steadyIdleImg;
        targetH = Math.round(baseH * 1.18);
        anchorRatio = 0.34;
        lungeX = 13;
      } else if (pose === 'hero_greatest_sting') {
        // Adapted The Greatest Bee Sting: Blazing 5-Fist Starburst Lunge Flurry!
        img =
          underDogFrames.greatestSting ??
          underDogFrames.straightRight ??
          steadyIdleImg;
        targetH = Math.round(baseH * 1.06);
        anchorRatio = 0.33;
        lungeX = 13;
      } else if (
        pose === 'hero_smoke_1' ||
        pose === 'hero_smoke_2' ||
        pose === 'hero_smoke_3'
      ) {
        // Under Dog's 3-Hit Untouchable Ducking Hook Combo (Smoke's 3-hit combo frames)
        if (pose === 'hero_smoke_1') {
          img =
            underDogFrames.smokeDuck0 ??
            underDogFrames.bodyBlastJab ??
            underDogFrames.hookJab ??
            steadyIdleImg;
          targetH = Math.round(baseH * 1.18);
          anchorRatio = 0.38;
          lungeX = 10;
          bobY = 2;
        } else if (pose === 'hero_smoke_2') {
          img =
            underDogFrames.smokeDuck1 ??
            underDogFrames.bodyBlastCross ??
            underDogFrames.straightRight ??
            steadyIdleImg;
          targetH = Math.round(baseH * 1.2);
          anchorRatio = 0.38;
          lungeX = 12;
          bobY = 2;
        } else {
          img =
            underDogFrames.smokeDuck2 ??
            underDogFrames.hookUppercut ??
            underDogFrames.bodyBlastCross ??
            steadyIdleImg;
          targetH = Math.round(baseH * 1.22);
          anchorRatio = 0.38;
          lungeX = 14;
          bobY = 2;
        }
      } else if (pose === 'hero_champ_gold') {
        // Adapted Champ Gold K.O. Super Punch: Sweeping White Energy Arc -> Exploding Golden Starburst!
        const inArc = animTimer < 0.13 && Boolean(underDogFrames.champGold0);
        if (inArc) {
          img = underDogFrames.champGold0!;
          targetH = Math.round(baseH * 1.03);
          anchorRatio = 0.44;
          lungeX = 5;
        } else {
          img =
            underDogFrames.champGold1 ??
            underDogFrames.hookUppercut ??
            underDogFrames.straightRight ??
            steadyIdleImg;
          targetH = Math.round(baseH * 1.08);
          anchorRatio = 0.37;
          lungeX = 12;
        }
      } else if (pose === 'hero_bigg_slam') {
        // Adapted Big G Slam Super Punch: Rear Wind-Up -> Sweeping White Club Arc -> Fiery Starburst Smash!
        if (animTimer < 0.1 && underDogFrames.biggSlam0) {
          img = underDogFrames.biggSlam0;
          targetH = baseH;
          anchorRatio = 0.47;
          lungeX = -2;
        } else if (animTimer < 0.2 && underDogFrames.biggSlam1) {
          img = underDogFrames.biggSlam1;
          targetH = Math.round(baseH * 1.02);
          anchorRatio = 0.33;
          lungeX = 6;
        } else {
          img =
            underDogFrames.biggSlam2 ??
            underDogFrames.straightRight ??
            steadyIdleImg;
          targetH = Math.round(baseH * 1.06);
          anchorRatio = 0.27;
          lungeX = 12;
        }
      } else if (pose === 'straight') {
        // New custom Straight Right Overhand Impact punch with glowing cyan ring starburst!
        img =
          underDogFrames.straightRight ??
          underDogFrames.rightCross ??
          underDogFrames.jab ??
          steadyIdleImg;
        targetH = Math.round(baseH * 1.04);
        anchorRatio = 0.36;
        lungeX = 9;
      } else if (pose === 'guard') {
        const gwFrames = [
          underDogFrames.guardWalk0,
          underDogFrames.guardWalk1,
          underDogFrames.guardWalk2,
          underDogFrames.guardWalk3,
        ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
        if (gwFrames.length > 0) {
          // Steady tight defense when standing still (animTimer === 0), smooth 4-frame defense walk when moving!
          const gwIdx = animTimer > 0.001 ? Math.floor(animTimer * 8.5) % gwFrames.length : 0;
          img = gwFrames[gwIdx];
          targetH = baseH;
          anchorRatio = 0.5;
          bobY = 0;
        } else {
          img = underDogFrames.guard ?? steadyIdleImg;
          targetH = baseH;
          anchorRatio = 0.5;
          bobY = 1;
        }
      } else if (pose === 'dodge') {
        // Crouched slip-dash with crisp white speed streaks!
        img = underDogFrames.dodge ?? underDogFrames.guardWalk0 ?? underDogFrames.guard ?? steadyIdleImg;
        targetH = Math.round(baseH * 0.9);
        anchorRatio = 0.56;
        bobY = 2;
        lungeX = 3;
      } else if (pose === 'dizzy') {
        const dizFrames = [
          underDogFrames.dizzy0,
          underDogFrames.dizzy1,
          underDogFrames.dizzy2,
          underDogFrames.dizzy3,
        ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
        if (dizFrames.length > 0) {
          const idx = Math.floor(animTimer * 6.5) % dizFrames.length;
          img = dizFrames[idx];
          targetH = Math.round(baseH * 1.06);
          anchorRatio = 0.5;
          bobY = idx === 3 ? -1 : 0;
        } else {
          img = underDogFrames.stagger ?? underDogFrames.hit ?? steadyIdleImg;
          targetH = baseH;
          anchorRatio = 0.5;
        }
      } else if (pose === 'hit' || pose === 'stagger') {
        // Dizzy stars orbiting head!
        img = underDogFrames.stagger ?? underDogFrames.hit ?? steadyIdleImg;
        targetH = baseH;
        anchorRatio = 0.5;
        lungeX = -3 + (pose === 'stagger' ? Math.round(Math.sin(animTimer * 16) * 1) : 0);
      } else if (pose === 'victory') {
        const vicFrames = [
          underDogFrames.victory0,
          underDogFrames.victory1,
          underDogFrames.victory2,
          underDogFrames.victory3,
        ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
        if (vicFrames.length === 4) {
          const t = animTimer % 1.85;
          const idx = t < 0.28 ? 0 : t < 0.72 ? 1 : t < 1.18 ? 2 : 3;
          img = vicFrames[idx];
          targetH =
            idx === 0
              ? Math.round(baseH * 1.04)
              : idx === 1
              ? Math.round(baseH * 1.14)
              : Math.round(baseH * 1.11);
          anchorRatio = 0.5;
          bobY = idx === 1 ? -1 : 0;
        } else if (vicFrames.length > 0) {
          const idx = Math.floor(animTimer * 4.5) % vicFrames.length;
          img = vicFrames[idx];
          targetH = Math.round(baseH * 1.1);
          anchorRatio = 0.5;
        } else {
          img = underDogFrames.victory ?? steadyIdleImg;
          targetH = baseH;
          anchorRatio = 0.48;
          bobY = -Math.round(Math.abs(Math.sin(animTimer * 7)) * 2);
        }
      }

      if (img) {
        const targetW = Math.round(
          targetH * (img.width / Math.max(1, img.height))
        );
        const drawX = -Math.round(targetW * anchorRatio) + lungeX;
        const drawY = -targetH + bobY;
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, drawX, drawY, targetW, targetH);
        ctx.restore();
        return;
      }
    }
  }

  // 0b) Alley Dog (alley_dog) 13-frame green-and-gold trunks black boxer dog sprite set
  if (paletteId === 'alley_dog') {
    const missingAlleyDogCore =
      !dogManFrames.idle0 ||
      !dogManFrames.run0 ||
      !dogManFrames.bite1 ||
      !dogManFrames.down;
    if (missingAlleyDogCore) {
      const now = Date.now();
      if (now - lastAlleyDogWarmupAt > 800) {
        lastAlleyDogWarmupAt = now;
        ensureFighterSpritesLoaded(paletteId);
      }
    }
    const baseStand =
      dogManFrames.idle0 ?? dogManFrames.idle1 ?? dogManFrames.run0;
    if (!baseStand) {
      return;
    }

    const baseH = Math.round(STANDARD_FIGHTER_H * 0.96);
    const isMoving =
      pose === 'walk0' ||
      pose === 'walk1' ||
      pose === 'walk2' ||
      pose === 'walk3';
    const isAttacking =
      pose === 'jab' ||
      pose === 'cross' ||
      pose === 'hook' ||
      pose === 'straight' ||
      pose === 'uppercut';

    if (pose === 'down' || pose === 'fall') {
      const downImg = dogManFrames.down ?? dogManFrames.stagger ?? baseStand;
      const { w: downW, h: downH } = fitKnockedDownBox(
        downImg,
        Math.round(baseH * 1.06),
        Math.round(baseH * 0.72)
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        downImg,
        -Math.round(downW * 0.5),
        -downH + 3,
        downW,
        downH
      );
      ctx.restore();
      return;
    }

    let img: HTMLImageElement =
      pose === 'idle1'
        ? dogManFrames.idle1 ?? baseStand
        : dogManFrames.idle0 ?? baseStand;
    let targetH = baseH;
    let anchorRatio = 0.5;
    let bobY = pose === 'idle1' ? 1 : 0;
    let tilt = 0;
    let lungeX = 0;

    if (isAttacking) {
      // 2-stage lunging bite: wide-jaw bite lunge -> explosive fiery-starburst chomp!
      const inWindup = animTimer < 0.085 && Boolean(dogManFrames.bite0);
      if (inWindup) {
        img = dogManFrames.bite0!;
        targetH = Math.round(baseH * 1.02);
        anchorRatio = 0.44;
        bobY = -1;
        lungeX = 6;
      } else {
        img = dogManFrames.bite1 ?? dogManFrames.bite0 ?? dogManFrames.charge ?? baseStand;
        targetH = Math.round(baseH * 1.06);
        anchorRatio = 0.4;
        bobY = -1;
        lungeX = 9;
      }
    } else if (pose === 'dizzy') {
      img = dogManFrames.dizzy ?? dogManFrames.hit ?? baseStand;
      targetH = Math.round(baseH * 0.96);
      bobY = Math.round(Math.sin(animTimer * 10) * 1);
      lungeX = Math.round(Math.sin(animTimer * 8) * 1.2);
    } else if (pose === 'stagger') {
      img = dogManFrames.stagger ?? dogManFrames.hit ?? baseStand;
      targetH = Math.round(baseH * 0.98);
      lungeX = -5;
      bobY = 0;
    } else if (pose === 'hit') {
      img = dogManFrames.hit ?? dogManFrames.stagger ?? baseStand;
      targetH = Math.round(baseH * 0.98);
      lungeX = -3;
      bobY = 1;
    } else if (isMoving) {
      const runFrames = [
        dogManFrames.run0,
        dogManFrames.run1,
        dogManFrames.run2,
        dogManFrames.run3,
      ].filter((f): f is HTMLImageElement => Boolean(f && f.naturalWidth > 0));
      if (runFrames.length > 0) {
        const idx = Math.floor(animTimer * 12) % runFrames.length;
        img = runFrames[idx];
      } else {
        img = dogManFrames.charge ?? baseStand;
      }
      targetH = baseH;
      bobY = -Math.round(Math.abs(Math.sin(animTimer * 14)) * 1.5);
      tilt = 0.03;
    }

    const targetW = Math.round(
      targetH * (img.naturalWidth / Math.max(1, img.naturalHeight))
    );

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (tilt !== 0) {
      ctx.rotate(tilt);
    }
    ctx.drawImage(
      img,
      -Math.round(targetW * anchorRatio) + lungeX,
      -targetH + bobY,
      targetW,
      targetH
    );
    ctx.restore();
    return;
  }

  // 0c) Rottweiler Boxer Dog (rottweiler) 17-frame black-and-gold trunks Penthouse & Neighborhood guard dog
  if (paletteId === 'rottweiler') {
    const missingRottweilerCore =
      !rottweilerFrames.idle0 ||
      !rottweilerFrames.run0 ||
      !rottweilerFrames.bite1 ||
      !rottweilerFrames.down;
    if (missingRottweilerCore) {
      const now = Date.now();
      if (now - lastRottweilerWarmupAt > 800) {
        lastRottweilerWarmupAt = now;
        ensureFighterSpritesLoaded(paletteId);
      }
    }
    const baseStand =
      rottweilerFrames.idle0 ??
      rottweilerFrames.ready ??
      rottweilerFrames.stand ??
      rottweilerFrames.run0;
    if (!baseStand) {
      return;
    }

    const baseH = Math.round(STANDARD_FIGHTER_H * 1.03);
    const isMoving =
      pose === 'walk0' ||
      pose === 'walk1' ||
      pose === 'walk2' ||
      pose === 'walk3';
    const isAttacking =
      pose === 'jab' ||
      pose === 'cross' ||
      pose === 'hook' ||
      pose === 'straight' ||
      pose === 'uppercut';

    if (pose === 'fall') {
      const fallImg = rottweilerFrames.fall ?? rottweilerFrames.stagger ?? baseStand;
      const targetH = Math.round(baseH * 1.04);
      const targetW = Math.round(
        targetH * (fallImg.naturalWidth / Math.max(1, fallImg.naturalHeight))
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(fallImg, -Math.round(targetW * 0.5), -targetH + 4, targetW, targetH);
      ctx.restore();
      return;
    }

    if (pose === 'down') {
      const downImg = rottweilerFrames.down ?? rottweilerFrames.fall ?? baseStand;
      const { w: downW, h: downH } = fitKnockedDownBox(
        downImg,
        Math.round(baseH * 1.18),
        Math.round(baseH * 0.56)
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        downImg,
        -Math.round(downW * 0.5),
        -downH + 3,
        downW,
        downH
      );
      ctx.restore();
      return;
    }

    if (pose === 'getup') {
      const getupImg = rottweilerFrames.getup0 ?? rottweilerFrames.down ?? baseStand;
      const { w: getupW, h: getupH } = fitKnockedDownBox(
        getupImg,
        Math.round(baseH * 1.12),
        Math.round(baseH * 0.72)
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        getupImg,
        -Math.round(getupW * 0.5),
        -getupH + 2,
        getupW,
        getupH
      );
      ctx.restore();
      return;
    }

    if (pose === 'kneel') {
      const kneelImg = rottweilerFrames.kneel ?? rottweilerFrames.getup0 ?? baseStand;
      const targetH = Math.round(baseH * 0.9);
      const targetW = Math.round(
        targetH * (kneelImg.naturalWidth / Math.max(1, kneelImg.naturalHeight))
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        kneelImg,
        -Math.round(targetW * 0.5),
        -targetH + 2,
        targetW,
        targetH
      );
      ctx.restore();
      return;
    }

    let img: HTMLImageElement =
      pose === 'idle1'
        ? rottweilerFrames.idle1 ?? rottweilerFrames.stand ?? baseStand
        : rottweilerFrames.idle0 ?? baseStand;
    let targetH = baseH;
    let anchorRatio = 0.5;
    let bobY = pose === 'idle1' ? 1 : 0;
    let tilt = 0;
    let lungeX = 0;

    if (isAttacking) {
      // 2-stage lunging bite: wide-jaw chomp charge -> explosive starburst bite!
      const inWindup = animTimer < 0.085 && Boolean(rottweilerFrames.bite0);
      if (inWindup) {
        img = rottweilerFrames.bite0!;
        targetH = Math.round(baseH * 1.04);
        anchorRatio = 0.43;
        bobY = -1;
        lungeX = 7;
      } else {
        img =
          rottweilerFrames.bite1 ??
          rottweilerFrames.bite0 ??
          rottweilerFrames.charge ??
          baseStand;
        targetH = Math.round(baseH * 1.08);
        anchorRatio = 0.39;
        bobY = -1;
        lungeX = 10;
      }
    } else if (pose === 'dizzy') {
      img = rottweilerFrames.dizzy ?? rottweilerFrames.hit ?? baseStand;
      targetH = Math.round(baseH * 0.98);
      bobY = Math.round(Math.sin(animTimer * 10) * 1);
      lungeX = Math.round(Math.sin(animTimer * 8) * 1.2);
    } else if (pose === 'stagger') {
      img = rottweilerFrames.stagger ?? rottweilerFrames.hit ?? baseStand;
      targetH = Math.round(baseH * 1.0);
      lungeX = -5;
      bobY = 0;
    } else if (pose === 'hit') {
      img = rottweilerFrames.hit ?? rottweilerFrames.stagger ?? baseStand;
      targetH = Math.round(baseH * 1.0);
      lungeX = -3;
      bobY = 1;
    } else if (pose === 'guard') {
      img = rottweilerFrames.ready ?? rottweilerFrames.stand ?? baseStand;
      targetH = baseH;
    } else if (isMoving) {
      const runFrames = [
        rottweilerFrames.run0,
        rottweilerFrames.run1,
        rottweilerFrames.run2,
        rottweilerFrames.charge,
      ].filter((f): f is HTMLImageElement => Boolean(f && f.naturalWidth > 0));
      if (runFrames.length > 0) {
        const idx = Math.floor(animTimer * 12) % runFrames.length;
        img = runFrames[idx];
      } else {
        img = rottweilerFrames.ready ?? baseStand;
      }
      targetH = baseH;
      bobY = -Math.round(Math.abs(Math.sin(animTimer * 14)) * 1.5);
      tilt = 0.03;
    }

    const targetW = Math.round(
      targetH * (img.naturalWidth / Math.max(1, img.naturalHeight))
    );

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (tilt !== 0) {
      ctx.rotate(tilt);
    }
    ctx.drawImage(
      img,
      -Math.round(targetW * anchorRatio) + lungeX,
      -targetH + bobY,
      targetW,
      targetH
    );
    ctx.restore();
    return;
  }

  // The Champ's custom 4-frame golden-sparkle walk & steady idle animation (prevents snapping to older base sheet on idle)
  if (
    paletteId === 'champ_champ' &&
    (pose === 'walk0' ||
      pose === 'walk1' ||
      pose === 'walk2' ||
      pose === 'walk3' ||
      pose === 'idle0' ||
      pose === 'idle1')
  ) {
    const isIdle = pose === 'idle0' || pose === 'idle1';
    const walkImg =
      isIdle || pose === 'walk0'
        ? champChampPunchFrames.walk0
        : pose === 'walk1'
          ? champChampPunchFrames.walk1 ?? champChampPunchFrames.walk0
          : pose === 'walk2'
            ? champChampPunchFrames.walk2 ?? champChampPunchFrames.walk0
            : champChampPunchFrames.walk3 ?? champChampPunchFrames.walk1;
    if (walkImg && walkImg.width > 0 && walkImg.height > 0) {
      const targetH = STANDARD_FIGHTER_H;
      const targetW = Math.round(
        targetH * (walkImg.width / Math.max(1, walkImg.height))
      );
      const bobY = pose === 'idle1' ? 1 : 0;
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        walkImg,
        -Math.round(targetW * 0.48),
        -targetH + bobY,
        targetW,
        targetH
      );
      ctx.restore();
      return;
    }
  }

  // The Champ's custom 5-frame block/guard, 4-frame slip/dodge, hit/stagger/down/kneel, dizzy, and victory sprites
  if (
    paletteId === 'champ_champ' &&
    (pose === 'guard' ||
      pose === 'dodge' ||
      pose === 'hit' ||
      pose === 'stagger' ||
      pose === 'dizzy' ||
      pose === 'down' ||
      pose === 'kneel' ||
      pose === 'victory')
  ) {
    const cf = champChampPunchFrames;
    let img: HTMLCanvasElement | null = null;
    let targetH = STANDARD_FIGHTER_H;
    let anchorRatio = 0.48;
    let lungeX = 0;
    let bobY = 0;

    if (pose === 'guard') {
      const guardFrames = [
        cf.guard0,
        cf.guard1,
        cf.guard2,
        cf.guard3,
        cf.guard4,
      ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
      if (guardFrames.length > 0) {
        const idx = Math.floor(animTimer * 7.5) % guardFrames.length;
        img = guardFrames[idx];
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
      }
    } else if (pose === 'dodge') {
      const dodgeFrames = [cf.dodge0, cf.dodge1, cf.dodge2, cf.dodge3].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (dodgeFrames.length > 0) {
        const idx = Math.min(
          dodgeFrames.length - 1,
          Math.floor(animTimer * 14.5) % dodgeFrames.length
        );
        img = dodgeFrames[idx];
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.46;
        lungeX = 3;
        bobY = 1;
      }
    } else if (pose === 'dizzy') {
      const dizFrames = [cf.dizzy0, cf.dizzy1, cf.dizzy2, cf.dizzy3].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (dizFrames.length > 0) {
        const idx = Math.floor(animTimer * 6.5) % dizFrames.length;
        img = dizFrames[idx];
        targetH = Math.round(STANDARD_FIGHTER_H * 1.06);
        anchorRatio = 0.5;
        bobY = idx === 3 ? -1 : 0;
      }
    } else if (pose === 'hit') {
      if (cf.hit && cf.hit.width > 0 && cf.hit.height > 0) {
        img = cf.hit;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.46;
        lungeX = -3;
      }
    } else if (pose === 'stagger') {
      if (cf.stagger && cf.stagger.width > 0 && cf.stagger.height > 0) {
        img = cf.stagger;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
        lungeX = -2;
      }
    } else if (pose === 'down') {
      if (cf.down && cf.down.width > 0 && cf.down.height > 0) {
        img = cf.down;
        targetH = fitKnockedDownBox(
          cf.down,
          Math.round(STANDARD_FIGHTER_H * 0.96),
          Math.round(STANDARD_FIGHTER_H * 0.84)
        ).h;
        anchorRatio = 0.5;
        bobY = 4;
      }
    } else if (pose === 'kneel') {
      if (cf.kneel && cf.kneel.width > 0 && cf.kneel.height > 0) {
        img = cf.kneel;
        targetH = fitKnockedDownBox(
          cf.kneel,
          Math.round(STANDARD_FIGHTER_H * 0.84),
          Math.round(STANDARD_FIGHTER_H * 0.82)
        ).h;
        anchorRatio = 0.48;
        bobY = 2;
      }
    } else if (pose === 'victory') {
      const vicSlots = [
        { frame: cf.victory0, hScale: 1.02, by: 0 },
        { frame: cf.victory1, hScale: 1.05, by: -1 },
        { frame: cf.victory2, hScale: 0.98, by: 1 },
        { frame: cf.victory3, hScale: 1.02, by: 0 },
      ].filter(
        (
          s
        ): s is {
          frame: HTMLCanvasElement;
          hScale: number;
          by: number;
        } => Boolean(s.frame && s.frame.width > 0 && s.frame.height > 0)
      );
      if (vicSlots.length > 0) {
        const vIdx = Math.floor(animTimer * 5.2) % vicSlots.length;
        const chosen = vicSlots[vIdx];
        img = chosen.frame;
        targetH = Math.round(STANDARD_FIGHTER_H * chosen.hScale);
        anchorRatio = 0.5;
        bobY = chosen.by;
      } else if (cf.victory && cf.victory.width > 0 && cf.victory.height > 0) {
        img = cf.victory;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.5;
        bobY = Math.round(Math.sin(animTimer * 6) * 1.5);
      }
    }

    if (img && img.width > 0 && img.height > 0) {
      const targetW = Math.round(
        targetH * (img.width / Math.max(1, img.height))
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        img,
        -Math.round(targetW * anchorRatio) + lungeX,
        -targetH + bobY,
        targetW,
        targetH
      );
      ctx.restore();
      return;
    }
  }

  // The Champ's signature Sliding 1-2 Uppercut sprites:
  // - jab: Hit 1 (Left-Handed Uppercut, chest open with left gold fist exploding upward)
  // - cross / uppercut: Hit 2 (Right-Handed Uppercut, shoulder driving through with right gold fist exploding upward)
  if (
    paletteId === 'champ_champ' &&
    (pose === 'jab' || pose === 'cross' || pose === 'uppercut')
  ) {
    const upImg =
      pose === 'jab'
        ? champChampPunchFrames.uppercut1 ?? champChampPunchFrames.uppercut2
        : champChampPunchFrames.uppercut2 ?? champChampPunchFrames.uppercut1;
    if (upImg && upImg.width > 0 && upImg.height > 0) {
      const targetH = STANDARD_FIGHTER_H + 2;
      const targetW = Math.round(
        targetH * (upImg.width / Math.max(1, upImg.height))
      );
      const anchorRatio = 0.39;
      const lungeX = pose === 'jab' ? 4 : 7;
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        upImg,
        -Math.round(targetW * anchorRatio) + lungeX,
        -targetH + 1,
        targetW,
        targetH
      );
      ctx.restore();
      return;
    }
  }

  // The Champ's close-range Body Shots (crouched body hook & heavy digging body rip)
  if (
    paletteId === 'champ_champ' &&
    (pose === 'body_blast_jab' || pose === 'body_blast_cross')
  ) {
    const bodyImg =
      pose === 'body_blast_jab'
        ? actionImages.get('champ_champ:hook') ?? actionImages.get('champ_champ:straight')
        : actionImages.get('champ_champ:straight') ?? actionImages.get('champ_champ:hook');
    if (isDrawableImage(bodyImg)) {
      const targetH = Math.round(STANDARD_FIGHTER_H * 0.94);
      const targetW = Math.round(
        targetH * (bodyImg.width / Math.max(1, bodyImg.height))
      );
      const anchorRatio = pose === 'body_blast_cross' ? 0.4 : 0.43;
      const lungeX = pose === 'body_blast_cross' ? 7 : 5;
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        bodyImg,
        -Math.round(targetW * anchorRatio) + lungeX,
        -targetH + 1,
        targetW,
        targetH
      );
      ctx.restore();
      return;
    }
  }

  // The Champ's custom 2-punch golden specials + crisp hook (keeps newer art consistent until dedicated hook art is added):
  // - uppercut_left / hook: Golden-burst arc punch (1st sheet, 4-stage swing -> starburst impact)
  // - uppercut_right: Devastating KO finisher (2nd sheet, sparkle charge -> windup -> speed dash -> HUGE golden explosion)
  if (
    paletteId === 'champ_champ' &&
    (pose === 'uppercut_left' || pose === 'uppercut_right' || pose === 'hook')
  ) {
    if (pose === 'uppercut_left' || pose === 'hook') {
      const f1 = champChampPunchFrames.freq1;
      const f2 = champChampPunchFrames.freq2;
      const f3 = champChampPunchFrames.freq3;
      const f4 = champChampPunchFrames.freq4;
      const stageImg =
        animTimer < 0.075
          ? f1 ?? f4
          : animTimer < 0.145
            ? f2 ?? f4
            : animTimer < 0.21
              ? f3 ?? f4
              : f4 ?? f3;
      if (stageImg && stageImg.width > 0 && stageImg.height > 0) {
        const isBurst = stageImg === f4;
        const targetH = isBurst ? STANDARD_FIGHTER_H + 2 : STANDARD_FIGHTER_H;
        const targetW = Math.round(
          targetH * (stageImg.width / Math.max(1, stageImg.height))
        );
        const anchorRatio = isBurst ? 0.31 : 0.42;
        const lungeX = animTimer < 0.075 ? 1 : animTimer < 0.21 ? 4 : 7;
        ctx.drawImage(
          stageImg,
          -Math.round(targetW * anchorRatio) + lungeX,
          -targetH + (isBurst ? 2 : 0),
          targetW,
          targetH
        );
        return;
      }
    } else {
      const k0 = champChampPunchFrames.ko0;
      const k1 = champChampPunchFrames.ko1;
      const k2 = champChampPunchFrames.ko2;
      const k3 = champChampPunchFrames.ko3;
      const stageImg =
        animTimer < 0.13
          ? k0 ?? k3
          : animTimer < 0.25
            ? k1 ?? k3
            : animTimer < 0.34
              ? k2 ?? k3
              : k3 ?? k2;
      if (stageImg && stageImg.width > 0 && stageImg.height > 0) {
        const isExplosion = stageImg === k3;
        const isDash = stageImg === k2;
        const targetH = isExplosion
          ? Math.round(STANDARD_FIGHTER_H * 1.26)
          : STANDARD_FIGHTER_H;
        const targetW = Math.round(
          targetH * (stageImg.width / Math.max(1, stageImg.height))
        );
        const anchorRatio = isExplosion ? 0.27 : isDash ? 0.39 : 0.48;
        const lungeX = isExplosion ? 10 : isDash ? 8 : animTimer < 0.13 ? -2 : 0;
        const drawY = isExplosion ? -targetH + 8 : -targetH + 1;
        ctx.drawImage(
          stageImg,
          -Math.round(targetW * anchorRatio) + lungeX,
          drawY,
          targetW,
          targetH
        );
        return;
      }
    }
  }

  // Round 6 Boss — Gypsy King (champ_gypsy): full custom 4-sheet sprite animations
  if (paletteId === 'champ_gypsy') {
    const gf = gypsyKingFrames;
    const isWalkPose =
      pose === 'walk0' || pose === 'walk1' || pose === 'walk2' || pose === 'walk3';

    let img: HTMLCanvasElement | null = null;
    let targetH = STANDARD_FIGHTER_H;
    let anchorRatio = 0.46;
    let lungeX = 0;
    let bobY = 0;
    let drawYOffset = 0;

    if (pose === 'down') {
      const downImg = gf.down ?? gf.stagger ?? gf.neutral;
      if (downImg && downImg.width > 0 && downImg.height > 0) {
        const { w: targetW, h: downH } = fitKnockedDownBox(
          downImg,
          Math.round(STANDARD_FIGHTER_H * 1.06),
          Math.round(STANDARD_FIGHTER_H * 0.54)
        );
        ctx.drawImage(
          downImg,
          -Math.round(targetW * 0.5),
          -downH + 3,
          targetW,
          downH
        );
        return;
      }
      ensureFighterSpritesLoaded(paletteId);
      return;
    } else if (pose === 'kneel' || pose === 'getup') {
      const kneelFrames = [gf.kneel0, gf.kneel1, gf.kneel2].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (kneelFrames.length > 0) {
        const kIdx = Math.floor(animTimer * 4.5) % kneelFrames.length;
        img = kneelFrames[kIdx];
        targetH = fitKnockedDownBox(
          img,
          Math.round(STANDARD_FIGHTER_H * 0.88),
          Math.round(STANDARD_FIGHTER_H * (pose === 'kneel' ? 0.82 : 0.9))
        ).h;
        anchorRatio = 0.48;
        bobY = 2;
      } else {
        img = gf.crouch ?? gf.stagger ?? gf.neutral;
        targetH = img
          ? fitKnockedDownBox(
              img,
              Math.round(STANDARD_FIGHTER_H * 0.88),
              Math.round(STANDARD_FIGHTER_H * (pose === 'kneel' ? 0.82 : 0.94))
            ).h
          : Math.round(STANDARD_FIGHTER_H * (pose === 'kneel' ? 0.82 : 0.94));
        anchorRatio = 0.48;
        bobY = pose === 'kneel' ? 2 : 0;
      }
    } else if (pose === 'dodge') {
      // 4-frame Quick Slide Backward Dodge animation
      img =
        animTimer < 0.06
          ? gf.slide0 ?? gf.crouch
          : animTimer < 0.125
            ? gf.slide1 ?? gf.slide0
            : animTimer < 0.19
              ? gf.slide2 ?? gf.slide1
              : gf.slide3 ?? gf.slide2;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.26;
      lungeX = -4;
      drawYOffset = 2;
    } else if (pose === 'hook') {
      // Stage 1 of 2-Hit KO Finishing Combo: Overhand Windup -> Sweeping Overhand Punch Arc
      const isWindup = animTimer < 0.12;
      img = isWindup
        ? gf.overhandWindup ?? gf.overhandSwing
        : gf.overhandSwing ?? gf.overhandWindup;
      targetH = isWindup ? STANDARD_FIGHTER_H : STANDARD_FIGHTER_H + 3;
      anchorRatio = isWindup ? 0.48 : 0.45;
      lungeX = isWindup ? -1 : 6;
      drawYOffset = isWindup ? 0 : 2;
    } else if (pose === 'straight') {
      // Stage 2 of 2-Hit KO Finishing Combo: Speed-Line Forward Lunge -> Exploding Impact Finisher
      const isLunge = animTimer < 0.14;
      img = isLunge
        ? gf.explodeLunge ?? gf.explodeImpact
        : gf.explodeImpact ?? gf.explodeLunge;
      targetH = isLunge ? STANDARD_FIGHTER_H : Math.round(STANDARD_FIGHTER_H * 1.24);
      anchorRatio = isLunge ? 0.56 : 0.43;
      lungeX = isLunge ? 7 : 9;
      drawYOffset = isLunge ? 1 : 8;
    } else if (pose === 'cross') {
      // Power Sliding Forward Overhand Right Counter Punch (white crescent arc)
      img = gf.counterCross ?? gf.jab;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.34;
      lungeX = 9;
      drawYOffset = 1;
    } else if (pose === 'jab') {
      img = gf.jab ?? gf.neutral;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.36;
      lungeX = 5;
    } else if (
      pose === 'uppercut' ||
      pose === 'uppercut_left' ||
      pose === 'uppercut_right'
    ) {
      img = gf.uppercut ?? gf.counterCross;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.42;
      lungeX = 5;
    } else if (pose === 'guard') {
      const gwFrames = [
        gf.guardWalk0,
        gf.guardWalk1,
        gf.guardWalk2,
        gf.guardWalk3,
      ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
      if (gwFrames.length > 0) {
        const gwIdx = Math.floor(animTimer * 7.8) % gwFrames.length;
        img = gwFrames[gwIdx];
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
        lungeX = 0;
        bobY = 0;
      } else {
        img = gf.guard ?? gf.crouch ?? gf.neutral;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
        lungeX = -1;
        bobY = 1;
      }
    } else if (pose === 'hit') {
      img = gf.hit ?? gf.stagger;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.45;
      lungeX = -3;
    } else if (pose === 'dizzy') {
      const dizFrames = [
        gf.dizzy0,
        gf.dizzy1,
        gf.dizzy2,
        gf.dizzy3,
      ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
      if (dizFrames.length > 0) {
        const idx = Math.floor(animTimer * 6.5) % dizFrames.length;
        img = dizFrames[idx];
        targetH = Math.round(STANDARD_FIGHTER_H * 1.06);
        anchorRatio = 0.5;
        bobY = idx === 3 ? -1 : 0;
      } else {
        img = gf.stagger ?? gf.hit;
      }
    } else if (pose === 'stagger') {
      img = gf.stagger ?? gf.hit;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.48;
      lungeX = -4;
    } else if (isWalkPose) {
      // 5-frame Walk Cycle where Gypsy King raises his arm in celebration as he walks!
      const walkFrames = [gf.walk0, gf.walk1, gf.walk2, gf.walk3, gf.walk4].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (walkFrames.length > 0) {
        const idx = Math.floor(animTimer * 7.5) % walkFrames.length;
        img = walkFrames[idx];
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
      } else {
        img = gf.neutral;
      }
    } else if (pose === 'victory') {
      // 4-frame Victory Pose: cocked grin -> fist toward camera -> starburst impact -> follow-through smile!
      const victoryFrames = [
        gf.victory0,
        gf.victory1,
        gf.victory2,
        gf.victory3,
      ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
      if (victoryFrames.length > 0) {
        const idx = Math.floor(animTimer * 5.2) % victoryFrames.length;
        img = victoryFrames[idx];
        targetH = idx === 2 ? STANDARD_FIGHTER_H + 2 : STANDARD_FIGHTER_H;
        anchorRatio = 0.5;
        bobY = idx === 2 ? -1 : 0;
      } else {
        const celebrateFrames = [gf.walk1, gf.walk2, gf.walk3].filter(
          (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
        );
        img =
          celebrateFrames.length > 0
            ? celebrateFrames[Math.floor(animTimer * 6.8) % celebrateFrames.length]
            : gf.walk1 ?? gf.uppercut ?? gf.neutral;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
      }
    } else {
      img = gf.neutral;
      bobY = pose === 'idle1' ? 1 : 0;
    }

    if (!img) {
      img = gf.neutral ?? gf.walk0 ?? gf.counterCross ?? null;
    }

    if (img && img.width > 0 && img.height > 0) {
      const targetW = Math.round(
        targetH * (img.width / Math.max(1, img.height))
      );
      ctx.drawImage(
        img,
        -Math.round(targetW * anchorRatio) + lungeX,
        -targetH + bobY + drawYOffset,
        targetW,
        targetH
      );
      return;
    }
    ensureFighterSpritesLoaded(paletteId);
    return;
  }

  // 0n) Round 8 Champion "The Greatest" custom sprites & moves:
  // Block (guard), 4-frame Walk Cycle (walk0..walk3), 3-stage Knocked Down & Get Up (down/kneel/getup),
  // 5-frame Foot Shuffle (dodge), 5-Hit Rapid Jab Flurry (hook/cross), and 4-Step Slide-In Power Jab (straight)
  if (paletteId === 'champ_greatest') {
    const gf = greatestFrames;
    const isWalkPose =
      pose === 'walk0' || pose === 'walk1' || pose === 'walk2' || pose === 'walk3';
    let img: HTMLCanvasElement | null = null;
    let targetH = STANDARD_FIGHTER_H;
    let anchorRatio = 0.48;
    let lungeX = 0;
    let bobY = 0;

    if (pose === 'guard') {
      const gwFrames = [
        gf.guardWalk0,
        gf.guardWalk1,
        gf.guardWalk2,
        gf.guardWalk3,
      ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
      if (gwFrames.length > 0) {
        const gwIdx = Math.floor(animTimer * 8.2) % gwFrames.length;
        img = gwFrames[gwIdx];
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
        lungeX = 0;
        bobY = 0;
      } else if (gf.block && gf.block.width > 0 && gf.block.height > 0) {
        img = gf.block;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
        lungeX = -1;
        bobY = 1;
      }
    } else if (isWalkPose) {
      const walkFrames = [gf.walk0, gf.walk1, gf.walk2, gf.walk3].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (walkFrames.length > 0) {
        const idx = Math.floor(animTimer * 11.5) % walkFrames.length;
        img = walkFrames[idx];
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
      }
    } else if (pose === 'victory') {
      const vicFrames = [
        gf.victory0,
        gf.victory1,
        gf.victory2,
        gf.victory3,
      ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
      if (vicFrames.length > 0) {
        const idx = Math.floor(animTimer * 8.5) % vicFrames.length;
        img = vicFrames[idx];
        targetH = STANDARD_FIGHTER_H + 2;
        anchorRatio = 0.5;
        bobY = idx % 2 === 1 ? -1 : 1;
      }
    } else if (pose === 'dizzy') {
      const dizzyFrames = [
        gf.dizzy0,
        gf.dizzy1,
        gf.dizzy2,
        gf.dizzy3,
      ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
      if (dizzyFrames.length > 0) {
        const idx = Math.floor(animTimer * 7.2) % dizzyFrames.length;
        img = dizzyFrames[idx];
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
        lungeX = Math.round(Math.sin(animTimer * 9) * 2);
      }
    } else if (pose === 'hit') {
      if (gf.hit && gf.hit.width > 0 && gf.hit.height > 0) {
        img = gf.hit;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.46;
        lungeX = -3;
      }
    } else if (pose === 'stagger') {
      if (gf.stagger && gf.stagger.width > 0 && gf.stagger.height > 0) {
        img = gf.stagger;
        targetH = Math.round(STANDARD_FIGHTER_H * 1.06);
        anchorRatio = 0.48;
        lungeX = -2;
      }
    } else if (pose === 'down') {
      const downImg = gf.downNew ?? gf.down;
      if (downImg && downImg.width > 0 && downImg.height > 0) {
        img = downImg;
        targetH = fitKnockedDownBox(
          downImg,
          Math.round(STANDARD_FIGHTER_H * 0.96),
          Math.round(STANDARD_FIGHTER_H * 0.86)
        ).h;
        anchorRatio = 0.5;
        bobY = 4;
      }
    } else if (pose === 'kneel') {
      if (gf.kneel && gf.kneel.width > 0 && gf.kneel.height > 0) {
        img = gf.kneel;
        targetH = fitKnockedDownBox(
          gf.kneel,
          Math.round(STANDARD_FIGHTER_H * 0.84),
          Math.round(STANDARD_FIGHTER_H * 0.82)
        ).h;
        anchorRatio = 0.48;
        bobY = 2;
      }
    } else if (pose === 'getup') {
      if (gf.standUp && gf.standUp.width > 0 && gf.standUp.height > 0) {
        img = gf.standUp;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
        bobY = 0;
      }
    } else if (pose === 'dodge') {
      const shufFrames = [
        gf.shuf0,
        gf.shuf1,
        gf.shuf2,
        gf.shuf3,
        gf.shuf4,
      ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
      if (shufFrames.length > 0) {
        const idx = Math.floor(animTimer * 16.5) % shufFrames.length;
        img = shufFrames[idx];
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.5;
        bobY = idx % 2 === 1 ? -1 : 1;
      }
    } else if (pose === 'jab') {
      const jabImg =
        animTimer < 0.055
          ? gf.slide2 ?? gf.slide3 ?? gf.flurry5
          : gf.slide3 ?? gf.slide2 ?? gf.flurry5;
      if (jabImg && jabImg.width > 0 && jabImg.height > 0) {
        img = jabImg;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = animTimer < 0.055 ? 0.44 : 0.37;
        lungeX = animTimer < 0.055 ? 4 : 9;
        bobY = 0;
      }
    } else if (pose === 'hook') {
      if (gf.flurry5 && gf.flurry5.width > 0 && gf.flurry5.height > 0) {
        img = gf.flurry5;
        targetH = STANDARD_FIGHTER_H + 2;
        anchorRatio = 0.36;
        lungeX = 7 + Math.round(Math.sin(animTimer * 68) * 2);
        bobY = 1;
      }
    } else if (pose === 'cross') {
      const crossImg = gf.cross ?? gf.flurry5;
      if (crossImg && crossImg.width > 0 && crossImg.height > 0) {
        img = crossImg;
        targetH = STANDARD_FIGHTER_H + 2;
        anchorRatio = 0.33;
        lungeX = 9;
        bobY = 1;
      }
    } else if (pose === 'idle0' || pose === 'idle1') {
      // Keep The Greatest in his newer sprite art when standing idle instead of snapping back to his older base sprite
      const idleImg = gf.walk0 ?? gf.block ?? gf.shuf0;
      if (idleImg && idleImg.width > 0 && idleImg.height > 0) {
        img = idleImg;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
        bobY = pose === 'idle1' ? 1 : 0;
      }
    } else if (pose === 'uppercut' || pose === 'uppercut_left' || pose === 'uppercut_right') {
      const upImg = gf.slide3 ?? gf.flurry5 ?? gf.slide2;
      if (upImg && upImg.width > 0 && upImg.height > 0) {
        img = upImg;
        targetH = STANDARD_FIGHTER_H + 1;
        anchorRatio = 0.37;
        lungeX = 8;
        bobY = -1;
      }
    } else if (pose === 'straight') {
      // 4-step Slide-In Powerful Single Jab motion: coil -> forward slide -> lunge wind-up -> extended starburst jab!
      const stepImg =
        animTimer < 0.09
          ? gf.slide0 ?? gf.slide1 ?? gf.slide3
          : animTimer < 0.19
          ? gf.slide1 ?? gf.slide2 ?? gf.slide3
          : animTimer < 0.28
          ? gf.slide2 ?? gf.slide3
          : gf.slide3 ?? gf.slide2;
      if (stepImg && stepImg.width > 0 && stepImg.height > 0) {
        img = stepImg;
        const isFinalJab = animTimer >= 0.28;
        targetH = isFinalJab ? STANDARD_FIGHTER_H + 2 : STANDARD_FIGHTER_H;
        anchorRatio = isFinalJab ? 0.35 : 0.48;
        lungeX = isFinalJab ? 10 : animTimer >= 0.19 ? 5 : 2;
        bobY = isFinalJab ? 1 : 0;
      }
    }

    if (img && img.width > 0 && img.height > 0) {
      const targetW = Math.round(
        targetH * (img.width / Math.max(1, img.height))
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        img,
        -Math.round(targetW * anchorRatio) + lungeX,
        -targetH + bobY,
        targetW,
        targetH
      );
      ctx.restore();
      return;
    }
  }

  // 0o) Round 1 Champion "Smoke" custom sprites:
  // Blocking pose, Victory celebration, Knocked Down + Dazed Get-Up, 4-frame Bob-and-Weave Dodge, and 3-Punch Combo
  if (paletteId === 'champ_joe') {
    const jf = smokinJoeFrames;
    let img: HTMLCanvasElement | null = null;
    let targetH = STANDARD_FIGHTER_H;
    let anchorRatio = 0.48;
    let lungeX = 0;
    let bobY = 0;

    const isWalkPose =
      pose === 'walk0' || pose === 'walk1' || pose === 'walk2' || pose === 'walk3';

    if (pose === 'guard') {
      const gwFrames = [
        jf.guardWalk0,
        jf.guardWalk1,
        jf.guardWalk2,
        jf.guardWalk3,
      ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
      const useStandingBlock =
        Boolean(jf.block && jf.block.width > 0 && jf.block.height > 0) &&
        (animTimer <= 0.04 || gwFrames.length === 0);
      if (useStandingBlock && jf.block) {
        img = jf.block;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
        lungeX = -1;
        bobY = 1;
      } else if (gwFrames.length > 0) {
        const idx = Math.floor(animTimer * 8.5) % gwFrames.length;
        img = gwFrames[idx];
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
        lungeX = 1;
        bobY = 1;
      }
    } else if (pose === 'idle0' || pose === 'idle1') {
      img = jf.walk0 ?? jf.block ?? jf.guardWalk0;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.48;
      bobY = pose === 'idle1' ? 1 : 0;
    } else if (isWalkPose) {
      const walkFrames = [jf.walk0, jf.walk1, jf.walk2, jf.walk3].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (walkFrames.length > 0) {
        const idx = Math.floor(animTimer * 9.0) % walkFrames.length;
        img = walkFrames[idx];
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
      }
    } else if (pose === 'dizzy') {
      const dizFrames = [jf.dizzy0, jf.dizzy1, jf.dizzy2, jf.dizzy3].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (dizFrames.length > 0) {
        const idx = Math.floor(animTimer * 6.5) % dizFrames.length;
        img = dizFrames[idx];
        targetH = Math.round(STANDARD_FIGHTER_H * 1.06);
        anchorRatio = 0.5;
        bobY = idx === 3 ? -1 : 0;
      }
    } else if (pose === 'hit') {
      if (jf.hitNew && jf.hitNew.width > 0 && jf.hitNew.height > 0) {
        img = jf.hitNew;
        targetH = Math.round(STANDARD_FIGHTER_H * 1.05);
        anchorRatio = 0.5;
        lungeX = -4;
        bobY = 0;
      } else {
        img = jf.hit ?? jf.dizzy0 ?? jf.block ?? jf.walk0;
        targetH = img
          ? fitKnockedDownBox(
              img,
              Math.round(STANDARD_FIGHTER_H * 0.94),
              STANDARD_FIGHTER_H
            ).h
          : STANDARD_FIGHTER_H;
        anchorRatio = 0.5;
        lungeX = -4;
        bobY = 0;
      }
    } else if (pose === 'stagger') {
      const stagFrames = [jf.staggerNew, jf.dizzyNewA, jf.dizzyNewB].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (stagFrames.length > 0) {
        const sIdx = Math.floor(animTimer * 5.8) % stagFrames.length;
        img = stagFrames[sIdx];
        targetH = Math.round(STANDARD_FIGHTER_H * (sIdx === 0 ? 1.08 : 1.05));
        anchorRatio = 0.5;
        lungeX = -5;
        bobY = 0;
      } else {
        img = jf.hit ?? jf.dizzy0 ?? jf.block ?? jf.walk0;
        targetH = img
          ? fitKnockedDownBox(
              img,
              Math.round(STANDARD_FIGHTER_H * 0.94),
              STANDARD_FIGHTER_H
            ).h
          : STANDARD_FIGHTER_H;
        anchorRatio = 0.5;
        lungeX = -4;
        bobY = 0;
      }
    } else if (pose === 'victory') {
      const vicSlots = [
        { frame: jf.victory0, hScale: 1.04, by: 0 },
        { frame: jf.victory1, hScale: 1.08, by: -3 },
        { frame: jf.victory2, hScale: 1.06, by: 0 },
        { frame: jf.victory3, hScale: 1.12, by: 0 },
        { frame: jf.victory3, hScale: 1.12, by: 0 },
      ].filter(
        (
          s
        ): s is {
          frame: HTMLCanvasElement;
          hScale: number;
          by: number;
        } => Boolean(s.frame && s.frame.width > 0 && s.frame.height > 0)
      );
      if (vicSlots.length > 0) {
        const vIdx = Math.floor(animTimer * 4.2) % vicSlots.length;
        const chosen = vicSlots[vIdx];
        img = chosen.frame;
        targetH = Math.round(STANDARD_FIGHTER_H * chosen.hScale);
        anchorRatio = 0.48;
        bobY = chosen.by;
      } else if (jf.victory && jf.victory.width > 0 && jf.victory.height > 0) {
        img = jf.victory;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
        bobY = Math.round(Math.sin(animTimer * 6) * 1.5);
      }
    } else if (pose === 'down' || pose === 'fall') {
      if (jf.down && jf.down.width > 0 && jf.down.height > 0) {
        img = jf.down;
        targetH = fitKnockedDownBox(
          jf.down,
          Math.round(STANDARD_FIGHTER_H * 0.96),
          Math.round(STANDARD_FIGHTER_H * 0.84)
        ).h;
        anchorRatio = 0.5;
        bobY = 4;
      } else if (jf.getupDazed && jf.getupDazed.width > 0 && jf.getupDazed.height > 0) {
        img = jf.getupDazed;
        targetH = fitKnockedDownBox(
          jf.getupDazed,
          Math.round(STANDARD_FIGHTER_H * 1.04),
          Math.round(STANDARD_FIGHTER_H * 0.56)
        ).h;
        anchorRatio = 0.5;
        bobY = 3;
      }
    } else if (pose === 'kneel' || pose === 'getup') {
      if (jf.getupDazed && jf.getupDazed.width > 0 && jf.getupDazed.height > 0) {
        img = jf.getupDazed;
        targetH = fitKnockedDownBox(
          jf.getupDazed,
          Math.round(STANDARD_FIGHTER_H * 1.04),
          Math.round(STANDARD_FIGHTER_H * 0.56)
        ).h;
        anchorRatio = 0.5;
        bobY = 3;
      }
    } else if (pose === 'dodge') {
      const dodgeFrames = [jf.dodge0, jf.dodge1, jf.dodge2, jf.dodge3].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (dodgeFrames.length > 0) {
        const idx = Math.floor(animTimer * 12) % dodgeFrames.length;
        img = dodgeFrames[idx];
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
        lungeX = 2;
      }
    } else if (pose === 'jab') {
      // Upright crisp lead jab (visually higher and tighter than his deep-ducking special!)
      if (jf.combo1 && jf.combo1.width > 0 && jf.combo1.height > 0) {
        img = jf.combo1;
        targetH = STANDARD_FIGHTER_H + 1;
        anchorRatio = 0.42;
        lungeX = 8;
        bobY = -1;
      }
    } else if (pose === 'hook' || pose === 'uppercut' || pose === 'uppercut_left') {
      // Ducking Punch 1: Low-crouching sweeping starburst left hook
      if (jf.combo1 && jf.combo1.width > 0 && jf.combo1.height > 0) {
        img = jf.combo1;
        targetH = STANDARD_FIGHTER_H - 2;
        anchorRatio = 0.4;
        lungeX = 10;
        bobY = 3;
      }
    } else if (pose === 'cross' || pose === 'uppercut_right') {
      // Ducking Punch 2: Low-ducking twisting starburst right power hook
      if (jf.combo2 && jf.combo2.width > 0 && jf.combo2.height > 0) {
        img = jf.combo2;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.42;
        lungeX = 10;
        bobY = 2;
      }
    } else if (pose === 'straight') {
      // Ducking Punch 3: Deep-ducking lunging starburst finishing haymaker!
      if (jf.combo3 && jf.combo3.width > 0 && jf.combo3.height > 0) {
        img = jf.combo3;
        targetH = STANDARD_FIGHTER_H + 1;
        anchorRatio = 0.4;
        lungeX = 12;
        bobY = 2;
      }
    }

    if (img && img.width > 0 && img.height > 0) {
      const targetW = Math.round(
        targetH * (img.width / Math.max(1, img.height))
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        img,
        -Math.round(targetW * anchorRatio) + lungeX,
        -targetH + bobY,
        targetW,
        targetH
      );
      ctx.restore();
      return;
    }
  }

  // 0p) Round 2 Champion "Stone Hands" custom sprites:
  // Idle, Blocking & Walking, 4-frame Walking, 2-frame Light Quick Jab, 4-frame Slip -> Body Punch -> Head Punch combo,
  // 4-frame Sliding 2-Hit Go-To Combo, Knocked Down / Kneeling Get-Up / Taking a Hit, Dizzy, and Victory Pose
  if (paletteId === 'champ_stone') {
    const sf = handsOfStoneFrames;
    if (!sf.walk0 || !sf.guardWalk0 || !sf.jab0 || !sf.bodyPunch) {
      ensureStoneHandsSpritesLoaded();
    }
    const isWalkPose =
      pose === 'walk0' || pose === 'walk1' || pose === 'walk2' || pose === 'walk3';
    let img: HTMLCanvasElement | null = null;
    let targetH = STANDARD_FIGHTER_H;
    let anchorRatio = 0.48;
    let lungeX = 0;
    let bobY = 0;

    if (pose === 'idle0' || pose === 'idle1') {
      const idleImg =
        sf.guardWalk0 ?? sf.walk0 ?? sf.guardWalk1 ?? sf.walk1 ?? null;
      if (idleImg && idleImg.width > 0 && idleImg.height > 0) {
        img = idleImg;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
        bobY = pose === 'idle1' ? 1 : 0;
      }
    } else if (pose === 'guard') {
      const guardFrames = [
        sf.guardWalk0,
        sf.guardWalk1,
        sf.guardWalk2,
        sf.guardWalk3,
      ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
      if (guardFrames.length > 0) {
        const idx = Math.floor(animTimer * 7.2) % guardFrames.length;
        img = guardFrames[idx];
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
      }
    } else if (isWalkPose) {
      const walkFrames = [sf.walk0, sf.walk1, sf.walk2, sf.walk3].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (walkFrames.length > 0) {
        const idx = Math.floor(animTimer * 8.2) % walkFrames.length;
        img = walkFrames[idx];
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
      }
    } else if (pose === 'dodge') {
      const slipImg =
        animTimer < 0.125 ? sf.slip0 ?? sf.slip1 : sf.slip1 ?? sf.slip0;
      if (slipImg && slipImg.width > 0 && slipImg.height > 0) {
        img = slipImg;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.46;
        lungeX = 3;
        bobY = 1;
      }
    } else if (pose === 'jab') {
      const jabImg =
        animTimer < 0.08 ? sf.jab0 ?? sf.jab1 : sf.jab1 ?? sf.jab0;
      if (jabImg && jabImg.width > 0 && jabImg.height > 0) {
        img = jabImg;
        targetH = STANDARD_FIGHTER_H + 1;
        anchorRatio = 0.38;
        lungeX = animTimer < 0.08 ? 4 : 7;
        bobY = 0;
      }
    } else if (pose === 'body_blast_jab') {
      // Go-To Sliding 2-Hit Combo — Hit 1: Coiled crouch -> Rising Fiery Uppercut arc!
      const isCoil = animTimer < 0.075;
      const slideImg = isCoil
        ? sf.slideCombo0 ?? sf.slideCombo1 ?? sf.bodyPunch
        : sf.slideCombo1 ?? sf.slideCombo0 ?? sf.bodyPunch;
      if (slideImg && slideImg.width > 0 && slideImg.height > 0) {
        img = slideImg;
        // Frame 2 extends ~35% taller because of the raised arm & fiery uppercut arc above his head
        targetH = isCoil
          ? Math.round(STANDARD_FIGHTER_H * 0.96)
          : Math.round(STANDARD_FIGHTER_H * 1.32);
        anchorRatio = isCoil ? 0.46 : 0.43;
        lungeX = isCoil ? 3 : 11;
        bobY = isCoil ? 1 : 0;
      }
    } else if (pose === 'body_blast_cross') {
      // Go-To Sliding 2-Hit Combo — Hit 2: Cocked back right arm -> Crushing Fiery Body Smash!
      const isWindup = animTimer < 0.08;
      const slideImg = isWindup
        ? sf.slideCombo2 ?? sf.slideCombo3 ?? sf.headPunch
        : sf.slideCombo3 ?? sf.slideCombo2 ?? sf.headPunch;
      if (slideImg && slideImg.width > 0 && slideImg.height > 0) {
        img = slideImg;
        targetH = isWindup
          ? STANDARD_FIGHTER_H
          : Math.round(STANDARD_FIGHTER_H * 1.02);
        anchorRatio = isWindup ? 0.48 : 0.36;
        lungeX = isWindup ? 4 : 12;
        bobY = isWindup ? 0 : 1;
      }
    } else if (pose === 'hook' || pose === 'uppercut_left') {
      if (sf.bodyPunch && sf.bodyPunch.width > 0 && sf.bodyPunch.height > 0) {
        img = sf.bodyPunch;
        targetH = STANDARD_FIGHTER_H + 3;
        anchorRatio = 0.38;
        lungeX = 8;
        bobY = 1;
      }
    } else if (
      pose === 'cross' ||
      pose === 'straight' ||
      pose === 'uppercut' ||
      pose === 'uppercut_right'
    ) {
      if (sf.headPunch && sf.headPunch.width > 0 && sf.headPunch.height > 0) {
        img = sf.headPunch;
        targetH = STANDARD_FIGHTER_H + 5;
        anchorRatio = 0.38;
        lungeX = 10;
        bobY = 1;
      }
    } else if (pose === 'down') {
      if (sf.down && sf.down.width > 0 && sf.down.height > 0) {
        img = sf.down;
        targetH = fitKnockedDownBox(
          sf.down,
          Math.round(STANDARD_FIGHTER_H * 0.96),
          Math.round(STANDARD_FIGHTER_H * 0.84)
        ).h;
        anchorRatio = 0.5;
        bobY = 4;
      }
    } else if (pose === 'kneel') {
      if (sf.kneel && sf.kneel.width > 0 && sf.kneel.height > 0) {
        img = sf.kneel;
        targetH = fitKnockedDownBox(
          sf.kneel,
          Math.round(STANDARD_FIGHTER_H * 0.84),
          Math.round(STANDARD_FIGHTER_H * 0.82)
        ).h;
        anchorRatio = 0.48;
        bobY = 2;
      }
    } else if (pose === 'hit') {
      if (sf.hitNew && sf.hitNew.width > 0 && sf.hitNew.height > 0) {
        img = sf.hitNew;
        targetH = Math.round(STANDARD_FIGHTER_H * 1.04);
        anchorRatio = 0.48;
        lungeX = -4;
      } else if (sf.hit && sf.hit.width > 0 && sf.hit.height > 0) {
        img = sf.hit;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.46;
        lungeX = -3;
      }
    } else if (pose === 'stagger') {
      const stagFrames = [sf.staggerNew, sf.dizzyNewA, sf.dizzyNewB].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (stagFrames.length > 0) {
        const sIdx = Math.floor(animTimer * 5.8) % stagFrames.length;
        img = stagFrames[sIdx];
        targetH = Math.round(STANDARD_FIGHTER_H * (sIdx === 0 ? 1.08 : 1.05));
        anchorRatio = 0.5;
        lungeX = -5;
      } else if (sf.hit && sf.hit.width > 0 && sf.hit.height > 0) {
        img = sf.hit;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.46;
        lungeX = -3;
      }
    } else if (pose === 'dizzy') {
      const dizFrames = [sf.dizzy0, sf.dizzy1, sf.dizzy2, sf.dizzy3].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (dizFrames.length > 0) {
        const idx = Math.floor(animTimer * 6.5) % dizFrames.length;
        img = dizFrames[idx];
        targetH = Math.round(STANDARD_FIGHTER_H * 1.06);
        anchorRatio = 0.5;
        bobY = idx === 3 ? -1 : 0;
      } else if (sf.hitNew && sf.hitNew.width > 0 && sf.hitNew.height > 0) {
        img = sf.hitNew;
      } else if (sf.hit && sf.hit.width > 0 && sf.hit.height > 0) {
        img = sf.hit;
      }
    } else if (pose === 'victory') {
      const vicSlots = [
        { frame: sf.victory0, hScale: 1.08, by: 0 },
        { frame: sf.victory1, hScale: 1.04, by: 0 },
        { frame: sf.victory2, hScale: 1.08, by: 0 },
        { frame: sf.victory3, hScale: 1.06, by: 0 },
        { frame: sf.victory3, hScale: 1.06, by: 0 },
      ].filter(
        (
          s
        ): s is {
          frame: HTMLCanvasElement;
          hScale: number;
          by: number;
        } => Boolean(s.frame && s.frame.width > 0 && s.frame.height > 0)
      );
      if (vicSlots.length > 0) {
        const vIdx = Math.floor(animTimer * 4.0) % vicSlots.length;
        const chosen = vicSlots[vIdx];
        img = chosen.frame;
        targetH = Math.round(STANDARD_FIGHTER_H * chosen.hScale);
        anchorRatio = 0.5;
        bobY = chosen.by;
      } else if (sf.victory && sf.victory.width > 0 && sf.victory.height > 0) {
        img = sf.victory;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.5;
        bobY = Math.round(Math.sin(animTimer * 6) * 1.5);
      }
    }

    // While staggered secondary sheets finish decoding, fall back cleanly to Stone Hands' loaded core sprite
    if (!img) {
      const fallbackImg =
        sf.guardWalk0 ?? sf.walk0 ?? sf.jab0 ?? sf.bodyPunch ?? sf.headPunch ?? null;
      if (fallbackImg && fallbackImg.width > 0 && fallbackImg.height > 0) {
        img = fallbackImg;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
      }
    }

    if (img && img.width > 0 && img.height > 0) {
      const targetW = Math.round(
        targetH * (img.width / Math.max(1, img.height))
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        img,
        -Math.round(targetW * anchorRatio) + lungeX,
        -targetH + bobY,
        targetW,
        targetH
      );
      ctx.restore();
      return;
    }
  }

  // 0q) Round 5 Champion "Sweet Science" (champ_sugar) custom sprites:
  // Standing, 4-frame Guard Walk, 4-frame Walk, Fast 3-hit 1-2 Combo, Solid Mid-Power 1-2 Combo,
  // 4-hit Heavy KO Finisher 1-2 Combo, Hit/Fall/Down/Kneel Get-Up, and Victory Pose
  if (paletteId === 'champ_sugar') {
    const sf = sweetScienceFrames;
    const isWalkPose =
      pose === 'walk0' || pose === 'walk1' || pose === 'walk2' || pose === 'walk3';
    let img: HTMLCanvasElement | null = null;
    let targetH = STANDARD_FIGHTER_H;
    let anchorRatio = 0.48;
    let lungeX = 0;
    let bobY = 0;

    if (pose === 'guard') {
      const guardFrames = [
        sf.guardWalk0,
        sf.guardWalk1,
        sf.guardWalk2,
        sf.guardWalk3,
      ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
      if (guardFrames.length > 0) {
        const idx = Math.floor(animTimer * 7.5) % guardFrames.length;
        img = guardFrames[idx];
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
      } else if (sf.guardIdle && sf.guardIdle.width > 0 && sf.guardIdle.height > 0) {
        img = sf.guardIdle;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
      }
    } else if (isWalkPose) {
      const walkFrames = [sf.walk0, sf.walk1, sf.walk2, sf.walk3].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (walkFrames.length > 0) {
        const idx = Math.floor(animTimer * 9.2) % walkFrames.length;
        img = walkFrames[idx];
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
      }
    } else if (pose === 'body_blast_jab') {
      // Fast 1-2 Combo — Punch 1 (3 rapid jab hits!)
      if (sf.fastJab && sf.fastJab.width > 0 && sf.fastJab.height > 0) {
        img = sf.fastJab;
        targetH = STANDARD_FIGHTER_H + 3;
        anchorRatio = 0.36;
        lungeX = 7 + Math.round(Math.sin(animTimer * 78) * 2);
        bobY = 1;
      }
    } else if (pose === 'body_blast_cross') {
      // Fast 1-2 Combo — Punch 2 (3 rapid right cross hits!)
      if (sf.fastCross && sf.fastCross.width > 0 && sf.fastCross.height > 0) {
        img = sf.fastCross;
        targetH = STANDARD_FIGHTER_H + 3;
        anchorRatio = 0.36;
        lungeX = 9 + Math.round(Math.sin(animTimer * 78) * 2);
        bobY = 1;
      }
    } else if (pose === 'uppercut_left') {
      // KO Finisher Hard 1-2 Combo — Punch 1 (4 heavy fiery jab hits!)
      if (sf.finisherJab && sf.finisherJab.width > 0 && sf.finisherJab.height > 0) {
        img = sf.finisherJab;
        targetH = STANDARD_FIGHTER_H + 6;
        anchorRatio = 0.35;
        lungeX = 9 + Math.round(Math.sin(animTimer * 72) * 2);
        bobY = 1;
      }
    } else if (pose === 'uppercut_right' || pose === 'straight') {
      // KO Finisher Hard 1-2 Combo — Punch 2 (4 heavy fiery right cross hits!)
      if (sf.finisherCross && sf.finisherCross.width > 0 && sf.finisherCross.height > 0) {
        img = sf.finisherCross;
        targetH = STANDARD_FIGHTER_H + 7;
        anchorRatio = 0.35;
        lungeX = 11 + Math.round(Math.sin(animTimer * 72) * 2);
        bobY = 1;
      }
    } else if (pose === 'jab') {
      // Solid Mid-Power Combo — Punch 1 (Crisp Jab)
      if (sf.solidJab && sf.solidJab.width > 0 && sf.solidJab.height > 0) {
        img = sf.solidJab;
        targetH = STANDARD_FIGHTER_H + 2;
        anchorRatio = 0.38;
        lungeX = 6;
        bobY = 0;
      }
    } else if (pose === 'cross') {
      // Solid Mid-Power Combo — Punch 2 (Grinning Right Cross)
      if (sf.solidCross && sf.solidCross.width > 0 && sf.solidCross.height > 0) {
        img = sf.solidCross;
        targetH = STANDARD_FIGHTER_H + 3;
        anchorRatio = 0.38;
        lungeX = 8;
        bobY = 0;
      }
    } else if (pose === 'hook' || pose === 'uppercut') {
      // Grinning Sweeping Power Hook
      if (sf.solidHook && sf.solidHook.width > 0 && sf.solidHook.height > 0) {
        img = sf.solidHook;
        targetH = STANDARD_FIGHTER_H + 4;
        anchorRatio = 0.38;
        lungeX = 9;
        bobY = 1;
      }
    } else if (pose === 'dodge') {
      const slipSlots = [
        { frame: sf.slip0, hScale: 1.0, lx: 0, by: 0 },
        { frame: sf.slip1, hScale: 1.0, lx: -4, by: 0 },
        { frame: sf.slip2, hScale: 0.83, lx: 1, by: 1 },
        { frame: sf.slip3, hScale: 0.95, lx: 5, by: 0 },
      ].filter(
        (s): s is { frame: HTMLCanvasElement; hScale: number; lx: number; by: number } =>
          Boolean(s.frame && s.frame.width > 0 && s.frame.height > 0)
      );
      if (slipSlots.length > 0) {
        const idx = Math.floor(animTimer * 14.5) % slipSlots.length;
        const chosen = slipSlots[idx];
        img = chosen.frame;
        targetH = Math.round(STANDARD_FIGHTER_H * chosen.hScale);
        anchorRatio = 0.48;
        lungeX = chosen.lx;
        bobY = chosen.by;
      } else {
        const dodgeImg = sf.guardIdle ?? sf.guardWalk0 ?? sf.idle;
        if (dodgeImg && dodgeImg.width > 0 && dodgeImg.height > 0) {
          img = dodgeImg;
          targetH = Math.round(STANDARD_FIGHTER_H * 0.94);
          anchorRatio = 0.48;
          lungeX = -2;
          bobY = 2;
        }
      }
    } else if (pose === 'dizzy') {
      const dizFrames = [sf.dizzy0, sf.dizzy1, sf.dizzy2, sf.dizzy3].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (dizFrames.length > 0) {
        const idx = Math.floor(animTimer * 6.5) % dizFrames.length;
        img = dizFrames[idx];
        targetH = Math.round(STANDARD_FIGHTER_H * 1.06);
        anchorRatio = 0.5;
        bobY = idx === 3 ? -1 : 0;
      } else if (sf.hitNew && sf.hitNew.width > 0 && sf.hitNew.height > 0) {
        img = sf.hitNew;
      } else if (sf.hit && sf.hit.width > 0 && sf.hit.height > 0) {
        img = sf.hit;
      }
    } else if (pose === 'hit') {
      if (sf.hitNew && sf.hitNew.width > 0 && sf.hitNew.height > 0) {
        img = sf.hitNew;
        targetH = Math.round(STANDARD_FIGHTER_H * 1.04);
        anchorRatio = 0.48;
        lungeX = -4;
      } else if (sf.hit && sf.hit.width > 0 && sf.hit.height > 0) {
        img = sf.hit;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.46;
        lungeX = -3;
      }
    } else if (pose === 'stagger') {
      const stagFrames = [sf.staggerNew, sf.dizzyNewA, sf.dizzyNewB].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (stagFrames.length > 0) {
        const sIdx = Math.floor(animTimer * 5.8) % stagFrames.length;
        img = stagFrames[sIdx];
        targetH = Math.round(STANDARD_FIGHTER_H * (sIdx === 0 ? 1.08 : 1.05));
        anchorRatio = 0.5;
        lungeX = -5;
      } else if (sf.hit && sf.hit.width > 0 && sf.hit.height > 0) {
        img = sf.hit;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.46;
        lungeX = -3;
      }
    } else if (pose === 'fall') {
      if (sf.fall && sf.fall.width > 0 && sf.fall.height > 0) {
        img = sf.fall;
        targetH = fitKnockedDownBox(
          sf.fall,
          Math.round(STANDARD_FIGHTER_H * 0.98),
          Math.round(STANDARD_FIGHTER_H * 0.78)
        ).h;
        anchorRatio = 0.5;
        bobY = 2;
      }
    } else if (pose === 'down') {
      if (sf.down && sf.down.width > 0 && sf.down.height > 0) {
        img = sf.down;
        targetH = fitKnockedDownBox(
          sf.down,
          Math.round(STANDARD_FIGHTER_H * 0.96),
          Math.round(STANDARD_FIGHTER_H * 0.84)
        ).h;
        anchorRatio = 0.5;
        bobY = 4;
      }
    } else if (pose === 'kneel') {
      if (sf.kneel && sf.kneel.width > 0 && sf.kneel.height > 0) {
        img = sf.kneel;
        targetH = fitKnockedDownBox(
          sf.kneel,
          Math.round(STANDARD_FIGHTER_H * 0.84),
          Math.round(STANDARD_FIGHTER_H * 0.82)
        ).h;
        anchorRatio = 0.48;
        bobY = 2;
      }
    } else if (pose === 'victory') {
      const vicSlots = [
        { frame: sf.victory0, hScale: 1.08, by: 0 },
        { frame: sf.victory1, hScale: 1.08, by: -3 },
        { frame: sf.victory2, hScale: 1.02, by: 0 },
        { frame: sf.victory3, hScale: 1.06, by: 0 },
        { frame: sf.victory3, hScale: 1.06, by: 0 },
      ].filter(
        (
          s
        ): s is {
          frame: HTMLCanvasElement;
          hScale: number;
          by: number;
        } => Boolean(s.frame && s.frame.width > 0 && s.frame.height > 0)
      );
      if (vicSlots.length > 0) {
        const vIdx = Math.floor(animTimer * 4.2) % vicSlots.length;
        const chosen = vicSlots[vIdx];
        img = chosen.frame;
        targetH = Math.round(STANDARD_FIGHTER_H * chosen.hScale);
        anchorRatio = 0.5;
        bobY = chosen.by;
      } else if (sf.victory && sf.victory.width > 0 && sf.victory.height > 0) {
        img = sf.victory;
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.5;
        bobY = Math.round(Math.sin(animTimer * 6) * 1.5);
      }
    } else if (sf.idle && sf.idle.width > 0 && sf.idle.height > 0) {
      img = sf.idle;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.48;
      bobY = pose === 'idle1' ? 1 : 0;
    }

    if (img && img.width > 0 && img.height > 0) {
      const targetW = Math.round(
        targetH * (img.width / Math.max(1, img.height))
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        img,
        -Math.round(targetW * anchorRatio) + lungeX,
        -targetH + bobY,
        targetW,
        targetH
      );
      ctx.restore();
      return;
    }
  }

  // 0r) Round 7 Champion "Big G" custom 4-step Victory, 4-frame Walking, and 3-frame Power Right
  if (paletteId === 'street_red') {
    const bg = bigGFrames;
    const isWalkPose =
      pose === 'walk0' || pose === 'walk1' || pose === 'walk2' || pose === 'walk3';
    let img: HTMLCanvasElement | null = null;
    let targetH = STANDARD_FIGHTER_H;
    let anchorRatio = 0.48;
    let lungeX = 0;
    let bobY = 0;

    if (pose === 'victory') {
      const vicFrames = [
        bg.victory0,
        bg.victory1,
        bg.victory2,
        bg.victory3,
      ].filter((f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0));
      if (vicFrames.length > 0) {
        const idx = Math.floor(animTimer * 4.5) % vicFrames.length;
        img = vicFrames[idx];
        // Overhead fist-raise frames (1 & 3) include the raised arm above the head, so scale taller to match body height
        const isArmRaised = idx % 2 === 1;
        targetH = isArmRaised ? Math.round(STANDARD_FIGHTER_H * 1.15) : STANDARD_FIGHTER_H;
        anchorRatio = 0.5;
        bobY = isArmRaised ? -1 : 0;
      }
    } else if (pose === 'dizzy') {
      const dizFrames = [bg.dizzy0, bg.dizzy1, bg.dizzy2, bg.dizzy3].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (dizFrames.length > 0) {
        const idx = Math.floor(animTimer * 6.5) % dizFrames.length;
        img = dizFrames[idx];
        targetH = Math.round(STANDARD_FIGHTER_H * 1.06);
        anchorRatio = 0.5;
        bobY = idx === 3 ? -1 : 0;
      }
    } else if (isWalkPose) {
      const walkFrames = [bg.walk0, bg.walk1, bg.walk2, bg.walk3].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (walkFrames.length > 0) {
        const idx = Math.floor(animTimer * 8.5) % walkFrames.length;
        img = walkFrames[idx];
        targetH = STANDARD_FIGHTER_H;
        anchorRatio = 0.48;
      }
    } else if (pose === 'idle0' || pose === 'idle1') {
      img = bg.walk0 ?? bg.block;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.48;
      bobY = pose === 'idle1' ? 1 : 0;
    } else if (pose === 'guard') {
      const guardWalkFrames = [
        bg.guardWalk0,
        bg.guardWalk1,
        bg.guardWalk2,
        bg.guardWalk3,
      ].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (guardWalkFrames.length > 0) {
        const idx = Math.floor(animTimer * 7.8) % guardWalkFrames.length;
        img = guardWalkFrames[idx];
      } else {
        img = bg.block ?? bg.walk0;
      }
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.48;
      lungeX = 0;
      bobY = 0;
    } else if (pose === 'dodge') {
      img = bg.guardWalk0 ?? bg.block ?? bg.walk0;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.48;
      lungeX = -4;
      bobY = 1;
    } else if (pose === 'jab') {
      img = bg.jab ?? bg.cross ?? bg.walk0;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.34;
      lungeX = 6;
    } else if (pose === 'cross') {
      img = bg.cross ?? bg.powerRight2 ?? bg.jab ?? bg.walk0;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.34;
      lungeX = 8;
    } else if (
      pose === 'hook' ||
      pose === 'uppercut' ||
      pose === 'uppercut_left' ||
      pose === 'uppercut_right'
    ) {
      img = bg.hook ?? bg.cross ?? bg.walk0;
      targetH = STANDARD_FIGHTER_H;
      anchorRatio = 0.36;
      lungeX = 7;
    } else if (pose === 'hit') {
      if (bg.hitNew && bg.hitNew.width > 0 && bg.hitNew.height > 0) {
        img = bg.hitNew;
        targetH = Math.round(STANDARD_FIGHTER_H * 1.04);
        anchorRatio = 0.5;
        lungeX = -4;
        bobY = 0;
      } else {
        img = bg.hit ?? bg.dizzy0 ?? bg.block ?? bg.walk0;
        targetH = img
          ? fitKnockedDownBox(
              img,
              Math.round(STANDARD_FIGHTER_H * 0.9),
              Math.round(STANDARD_FIGHTER_H * 0.96)
            ).h
          : STANDARD_FIGHTER_H;
        anchorRatio = 0.5;
        lungeX = -4;
        bobY = 0;
      }
    } else if (pose === 'stagger') {
      const stagFrames = [bg.staggerNew, bg.dizzyNewA, bg.dizzyNewB].filter(
        (f): f is HTMLCanvasElement => Boolean(f && f.width > 0 && f.height > 0)
      );
      if (stagFrames.length > 0) {
        const sIdx = Math.floor(animTimer * 5.8) % stagFrames.length;
        img = stagFrames[sIdx];
        targetH = Math.round(STANDARD_FIGHTER_H * (sIdx === 0 ? 1.08 : 1.04));
        anchorRatio = 0.5;
        lungeX = -5;
        bobY = 0;
      } else {
        img = bg.hit ?? bg.dizzy0 ?? bg.block ?? bg.walk0;
        targetH = img
          ? fitKnockedDownBox(
              img,
              Math.round(STANDARD_FIGHTER_H * 0.9),
              Math.round(STANDARD_FIGHTER_H * 0.96)
            ).h
          : STANDARD_FIGHTER_H;
        anchorRatio = 0.5;
        lungeX = -4;
        bobY = 0;
      }
    } else if (pose === 'down' || pose === 'fall') {
      img = bg.down ?? bg.kneel ?? bg.hit;
      targetH = img
        ? fitKnockedDownBox(
            img,
            Math.round(STANDARD_FIGHTER_H * 1.04),
            Math.round(STANDARD_FIGHTER_H * 0.56)
          ).h
        : Math.round(STANDARD_FIGHTER_H * 0.56);
      anchorRatio = 0.5;
      bobY = 4;
    } else if (pose === 'kneel' || pose === 'getup') {
      img = bg.kneel ?? bg.down ?? bg.block;
      targetH = img
        ? fitKnockedDownBox(
            img,
            Math.round(STANDARD_FIGHTER_H * 0.9),
            Math.round(STANDARD_FIGHTER_H * 0.74)
          ).h
        : Math.round(STANDARD_FIGHTER_H * 0.74);
      anchorRatio = 0.5;
      bobY = 2;
    } else if (pose === 'straight') {
      // 3-frame Power Right: Frame 0 wind-up -> Frame 1 sweeping white arc -> Frame 2 exploding burst!
      const stepImg =
        animTimer < 0.11
          ? bg.powerRight0 ?? bg.cross ?? bg.powerRight1
          : animTimer < 0.22
          ? bg.powerRight1 ?? bg.cross ?? bg.powerRight2
          : bg.powerRight2 ?? bg.cross ?? bg.powerRight1;
      if (stepImg && stepImg.width > 0 && stepImg.height > 0) {
        img = stepImg;
        const isWindup = animTimer < 0.11;
        const isImpact = animTimer >= 0.22;
        targetH = isImpact
          ? STANDARD_FIGHTER_H + 4
          : isWindup
          ? STANDARD_FIGHTER_H
          : STANDARD_FIGHTER_H + 2;
        anchorRatio = isImpact ? 0.34 : isWindup ? 0.5 : 0.42;
        lungeX = isImpact ? 9 : isWindup ? -2 : 5;
        bobY = isImpact ? 1 : 0;
      }
    }

    if (img && img.width > 0 && img.height > 0) {
      const targetW = Math.round(
        targetH * (img.width / Math.max(1, img.height))
      );
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        img,
        -Math.round(targetW * anchorRatio) + lungeX,
        -targetH + bobY,
        targetW,
        targetH
      );
      ctx.restore();
      return;
    }
  }

  const actionKey =
    pose === 'uppercut' && isDrawableImage(actionImages.get(`${paletteId}:cross`))
      ? 'cross'
      : pose === 'uppercut' && paletteId === 'street_red'
        ? 'hook'
        : pose === 'cross' &&
            paletteId === 'street_red' &&
            isDrawableImage(actionImages.get('street_red:straight'))
          ? 'straight'
          : mapPoseToActionKey(pose);

  // 1) Render extracted Action Sheet poses when available
  if (actionKey) {
    const rawActionImg =
      actionImages.get(`${paletteId}:${actionKey}`) ??
      (actionKey === 'dodge' ? actionImages.get(`${paletteId}:guard`) : undefined) ??
      (actionKey === 'stagger' ? actionImages.get(`${paletteId}:hit`) : undefined) ??
      (actionKey === 'cross' ? actionImages.get(`${paletteId}:jab`) : undefined) ??
      (actionKey === 'idle' ? fullBodyImages.get(paletteId) : undefined);
    const actionImg = isDrawableImage(rawActionImg) ? rawActionImg : undefined;

    if (actionImg) {
      if (actionKey === 'down') {
        const { w: targetW, h: targetH } = fitKnockedDownBox(
          actionImg,
          Math.round(STANDARD_FIGHTER_H * 1.04),
          Math.round(STANDARD_FIGHTER_H * 0.62)
        );
        ctx.drawImage(
          actionImg,
          -Math.round(targetW * 0.5),
          -targetH + 2,
          targetW,
          targetH
        );
        return;
      }

      const targetH = STANDARD_FIGHTER_H;
      const needsAddedBoots = false;
      const isDeepCrouch = actionKey === 'dodge' && actionImages.has(`${paletteId}:dodge`);
      const isCrouchGuard = actionKey === 'guard' && paletteId === 'champ_champ';
      const drawH = needsAddedBoots
        ? targetH - 5
        : isDeepCrouch
          ? Math.round(targetH * 0.85)
          : isCrouchGuard || actionKey === 'dodge'
            ? Math.round(targetH * 0.9)
            : targetH;
      const targetW = Math.round(
        drawH * (actionImg.width / Math.max(1, actionImg.height))
      );

      let bobY = 0;
      let tilt = 0;
      let lungeX = 0;
      if (pose === 'idle1') bobY = 1;
      else if (pose === 'walk0') {
        tilt = -0.05;
        bobY = -1;
      } else if (pose === 'walk2') {
        tilt = 0.05;
        bobY = -1;
      } else if (pose === 'walk1' || pose === 'walk3') {
        bobY = 1;
      } else if (pose === 'jab' || pose === 'cross' || pose === 'uppercut') {
        lungeX = 3;
      } else if (pose === 'uppercut_left') {
        lungeX = 5;
      } else if (pose === 'uppercut_right') {
        lungeX = 7;
      } else if (pose === 'hook') {
        lungeX = 4;
      } else if (pose === 'straight') {
        lungeX = 7;
      } else if (pose === 'dodge') {
        bobY = isDeepCrouch ? 1 : 3;
        lungeX = -2;
      } else if (pose === 'guard') {
        // Deliberate marching bob when Big G walks forward slowly with his palm up
        bobY = paletteId === 'street_red' ? Math.round(Math.sin(animTimer * 7) * 1) : 1;
        lungeX = paletteId === 'street_red' ? 2 : -1;
      } else if (pose === 'hit' || pose === 'stagger') {
        lungeX = -3;
        bobY = 1;
      }

      const anchorRatio =
        actionKey === 'straight' || actionKey === 'hook'
          ? 0.33
          : actionKey === 'jab' || actionKey === 'cross'
            ? 0.37
            : actionKey === 'guard' && paletteId === 'street_red'
              ? 0.41
              : 0.46;

      ctx.save();
      if (tilt !== 0) {
        ctx.rotate(tilt);
      }

      // Ground boots cleanly under Sugar Ray idle / Hands of Stone straight
      if (needsAddedBoots) {
        const pal = FIGHTER_PALETTES[paletteId];
        px(ctx, -12 + lungeX, -6 + bobY, 8, 6, pal.bootsBase);
        px(ctx, 4 + lungeX, -6 + bobY, 8, 6, pal.bootsBase);
        px(ctx, -10 + lungeX, -5 + bobY, 3, 2, pal.bootsHighlight);
        px(ctx, 6 + lungeX, -5 + bobY, 3, 2, pal.bootsHighlight);
      }

      const drawY = needsAddedBoots ? -targetH + bobY : -drawH + bobY;

      ctx.drawImage(
        actionImg,
        -Math.round(targetW * anchorRatio) + lungeX,
        drawY,
        targetW,
        drawH
      );
      ctx.restore();
      return;
    }
  }

  // 2) Fallback / Guard / Dodge / Hit / Victory poses wrapped with the fighter's extracted Big Head cutout
  const key = `${paletteId}:${pose}`;
  let cached = spriteCache.get(key);
  if (!cached) {
    cached = renderFighterSprite(paletteId, pose);
    spriteCache.set(key, cached);
  }
  const scale = STANDARD_FIGHTER_H / 56;
  ctx.save();
  if (scale !== 1) ctx.scale(scale, scale);
  ctx.drawImage(cached, -SPRITE_ANCHOR_X, -SPRITE_ANCHOR_Y);
  ctx.restore();
  void animTimer;
  void isBoss;
}

const POWER_WATER_BOTTLE_URL =
  '/assets/aistudio/Screenshot_20261215_203600_Google_449a059b.jpg';
let powerWaterCutout: HTMLCanvasElement | null = null;
let powerWaterLoading = false;

function extractPowerWaterCutout(
  src: HTMLImageElement
): HTMLCanvasElement | null {
  if (typeof document === 'undefined' || !src.complete || src.naturalWidth === 0) {
    return null;
  }
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;
  // Tight crop around bottle inside the pure white card area (verified bbox: x=0.285..0.711, y=0.229..0.598)
  const sx = Math.round(0.24 * nw);
  const sy = Math.round(0.205 * nh);
  const sw = Math.max(16, Math.round(0.52 * nw));
  const sh = Math.max(16, Math.round(0.415 * nh));

  const w = 116;
  const h = Math.max(48, Math.round((sh / sw) * w));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(src, sx, sy, sw, sh, 0, 0, w, h);

  let imgData: ImageData;
  try {
    imgData = ctx.getImageData(0, 0, w, h);
  } catch {
    return null;
  }
  const d = imgData.data;
  const total = w * h;
  const bgMask = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  // Border flood-fill on pure/near white background so bright white water reflections inside the bottle stay 100% solid
  const isWhiteBg = (idx: number) => {
    const p = idx * 4;
    const r = d[p];
    const g = d[p + 1];
    const b = d[p + 2];
    const maxC = r > g ? (r > b ? r : b) : (g > b ? g : b);
    const minC = r < g ? (r < b ? r : b) : (g < b ? g : b);
    return minC >= 236 && maxC - minC <= 20;
  };

  const trySeed = (idx: number) => {
    if (bgMask[idx]) return;
    if (isWhiteBg(idx)) {
      bgMask[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    trySeed(x);
    trySeed((h - 1) * w + x);
  }
  for (let y = 1; y < h - 1; y++) {
    trySeed(y * w);
    trySeed(y * w + (w - 1));
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) trySeed(idx - 1);
    if (x + 1 < w) trySeed(idx + 1);
    if (y > 0) trySeed(idx - w);
    if (y + 1 < h) trySeed(idx + w);
  }

  let minX = w;
  let maxX = 0;
  let minY = h;
  let maxY = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      const p = idx * 4;
      if (bgMask[idx]) {
        d[p + 3] = 0;
        continue;
      }
      const nearBg =
        (x > 0 && bgMask[idx - 1]) ||
        (x + 1 < w && bgMask[idx + 1]) ||
        (y > 0 && bgMask[idx - w]) ||
        (y + 1 < h && bgMask[idx + w]);
      if (nearBg) {
        const minC = Math.min(d[p], d[p + 1], d[p + 2]);
        const maxC = Math.max(d[p], d[p + 1], d[p + 2]);
        if (minC >= 215 && maxC - minC <= 26) {
          d[p + 3] = Math.round(((245 - minC) / 30) * 190);
        }
      }
      if (d[p + 3] > 28) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX <= minX || maxY <= minY) return null;
  ctx.putImageData(imgData, 0, 0);

  const pad = 1;
  const cx0 = Math.max(0, minX - pad);
  const cy0 = Math.max(0, minY - pad);
  const tw = Math.min(w - cx0, maxX - minX + 1 + pad * 2);
  const th = Math.min(h - cy0, maxY - minY + 1 + pad * 2);
  const out = document.createElement('canvas');
  out.width = tw;
  out.height = th;
  const octx = out.getContext('2d');
  if (!octx) return null;
  octx.drawImage(canvas, cx0, cy0, tw, th, 0, 0, tw, th);
  return out;
}

function ensurePowerWaterSpriteLoaded(): void {
  if (powerWaterCutout || powerWaterLoading || typeof Image === 'undefined') {
    return;
  }
  powerWaterLoading = true;
  const img = new Image();
  img.onload = () => {
    try {
      const cutout = extractPowerWaterCutout(img);
      if (cutout) {
        powerWaterCutout = cutout;
      } else {
        powerWaterLoading = false;
      }
    } catch {
      powerWaterLoading = false;
    }
  };
  img.onerror = () => {
    powerWaterLoading = false;
  };
  img.src = POWER_WATER_BOTTLE_URL;
}

const WOOD_CRATE_SHEET_URL =
  '/assets/aistudio/Screenshot_20261216_170447_Google_53ba18b0.jpg';
const BOXING_TAPE_URL = '/assets/sprites/boxing_tape.png?v=1';

const woodCrateFrames: Array<HTMLCanvasElement | null> = [
  null,
  null,
  null,
  null,
];
let woodCrateLoading = false;
let boxingTapeImg: HTMLImageElement | null = null;
let boxingTapeReady = false;
let boxingTapeLoading = false;

function extractWhiteCardCutout(
  src: HTMLImageElement,
  rx0: number,
  ry0: number,
  rx1: number,
  ry1: number,
  workW: number,
  clearInteriorWhite = false,
  whiteMin = 236,
  whiteSpread = 20
): HTMLCanvasElement | null {
  if (typeof document === 'undefined' || !src.complete || src.naturalWidth === 0) {
    return null;
  }
  const nw = src.naturalWidth;
  const nh = src.naturalHeight;
  const sx = Math.max(0, Math.round(rx0 * nw));
  const sy = Math.max(0, Math.round(ry0 * nh));
  const sw = Math.max(12, Math.min(nw - sx, Math.round((rx1 - rx0) * nw)));
  const sh = Math.max(12, Math.min(nh - sy, Math.round((ry1 - ry0) * nh)));

  const w = Math.max(40, workW);
  const h = Math.max(32, Math.round((sh / sw) * w));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(src, sx, sy, sw, sh, 0, 0, w, h);

  let imgData: ImageData;
  try {
    imgData = ctx.getImageData(0, 0, w, h);
  } catch {
    return null;
  }
  const d = imgData.data;
  const total = w * h;
  const bgMask = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isWhiteBg = (idx: number) => {
    const p = idx * 4;
    const r = d[p];
    const g = d[p + 1];
    const b = d[p + 2];
    const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
    const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
    return minC >= whiteMin && maxC - minC <= whiteSpread;
  };

  const trySeed = (idx: number) => {
    if (bgMask[idx]) return;
    if (isWhiteBg(idx)) {
      bgMask[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    trySeed(x);
    trySeed((h - 1) * w + x);
  }
  for (let y = 1; y < h - 1; y++) {
    trySeed(y * w);
    trySeed(y * w + (w - 1));
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) trySeed(idx - 1);
    if (x + 1 < w) trySeed(idx + 1);
    if (y > 0) trySeed(idx - w);
    if (y + 1 < h) trySeed(idx + w);
  }

  if (clearInteriorWhite) {
    for (let i = 0; i < total; i++) {
      if (bgMask[i]) continue;
      const p = i * 4;
      const r = d[p];
      const g = d[p + 1];
      const b = d[p + 2];
      const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
      const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
      if (minC >= 244 && maxC - minC <= 14) {
        bgMask[i] = 1;
      }
    }
  }

  let minX = w;
  let maxX = 0;
  let minY = h;
  let maxY = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      const p = idx * 4;
      if (bgMask[idx]) {
        d[p + 3] = 0;
        continue;
      }
      const nearBg =
        (x > 0 && bgMask[idx - 1]) ||
        (x + 1 < w && bgMask[idx + 1]) ||
        (y > 0 && bgMask[idx - w]) ||
        (y + 1 < h && bgMask[idx + w]);
      if (nearBg) {
        const minC = Math.min(d[p], d[p + 1], d[p + 2]);
        const maxC = Math.max(d[p], d[p + 1], d[p + 2]);
        if (minC >= whiteMin - 18 && maxC - minC <= whiteSpread + 6) {
          d[p + 3] = Math.max(
            0,
            Math.min(255, Math.round(((250 - minC) / 34) * 195))
          );
        }
      }
      if (d[p + 3] > 28) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX <= minX || maxY <= minY) return null;
  ctx.putImageData(imgData, 0, 0);

  const pad = 1;
  const cx0 = Math.max(0, minX - pad);
  const cy0 = Math.max(0, minY - pad);
  const tw = Math.min(w - cx0, maxX - minX + 1 + pad * 2);
  const th = Math.min(h - cy0, maxY - minY + 1 + pad * 2);
  const out = document.createElement('canvas');
  out.width = tw;
  out.height = th;
  const octx = out.getContext('2d');
  if (!octx) return null;
  octx.drawImage(canvas, cx0, cy0, tw, th, 0, 0, tw, th);
  return out;
}

function ensureWoodCrateSpritesLoaded(): void {
  if (woodCrateFrames[0] || woodCrateLoading || typeof Image === 'undefined') {
    return;
  }
  woodCrateLoading = true;
  const img = new Image();
  img.onload = () => {
    try {
      const y0 = 845 / 2340;
      const y1 = 1120 / 2340;
      const f0 = extractWhiteCardCutout(img, 40 / 1080, y0, 272 / 1080, y1, 128, false);
      const f1 = extractWhiteCardCutout(img, 278 / 1080, y0, 534 / 1080, y1, 140, true);
      const f2 = extractWhiteCardCutout(img, 538 / 1080, y0, 804 / 1080, y1, 148, true);
      const f3 = extractWhiteCardCutout(img, 804 / 1080, y0, 1050 / 1080, y1, 140, true);
      if (f0) woodCrateFrames[0] = f0;
      if (f1) woodCrateFrames[1] = f1;
      if (f2) woodCrateFrames[2] = f2;
      if (f3) woodCrateFrames[3] = f3;
      if (!f0) woodCrateLoading = false;
    } catch {
      woodCrateLoading = false;
    }
  };
  img.onerror = () => {
    woodCrateLoading = false;
  };
  img.src = WOOD_CRATE_SHEET_URL;
}

function ensureBoxingTapeSpriteLoaded(): void {
  if (boxingTapeReady || boxingTapeLoading || typeof Image === 'undefined') {
    return;
  }
  boxingTapeLoading = true;
  const img = new Image();
  img.decoding = 'async';
  img.onload = () => {
    if (img.naturalWidth > 0 && img.naturalHeight > 0) {
      boxingTapeImg = img;
      boxingTapeReady = true;
    }
    boxingTapeLoading = false;
  };
  img.onerror = () => {
    boxingTapeLoading = false;
  };
  img.src = BOXING_TAPE_URL;
  if (img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
    boxingTapeImg = img;
    boxingTapeReady = true;
    boxingTapeLoading = false;
  }
}

if (typeof window !== 'undefined') {
  ensureBoxingTapeSpriteLoaded();
}

export interface PropDrawState {
  crateStage?: 0 | 1 | 2 | 3;
  alpha?: number;
  shakeX?: number;
}

export function drawPropSprite(
  ctx: CanvasRenderingContext2D,
  kind: 'crate' | 'powerbar' | 'water' | 'tape',
  x: number,
  y: number,
  bob = 0,
  state?: PropDrawState
): void {
  const rx = Math.round(x + (state?.shakeX ?? 0));
  const ry = Math.round(y);
  if (kind === 'crate') {
    ensureWoodCrateSpritesLoaded();
    const stage = state?.crateStage ?? 0;
    const frame = woodCrateFrames[stage] ?? woodCrateFrames[0];
    if (frame) {
      const targetH =
        stage === 2 ? 36 : stage === 3 ? 17 : stage === 1 ? 30 : 28;
      const drawW = Math.max(
        18,
        Math.round(targetH * (frame.width / Math.max(1, frame.height)))
      );
      ctx.save();
      if (state?.alpha !== undefined && state.alpha < 1) {
        ctx.globalAlpha = Math.max(0, state.alpha);
      }
      // Grounded shadow beneath crate / rubble
      ctx.fillStyle = stage === 2 ? 'rgba(0, 0, 0, 0.22)' : 'rgba(0, 0, 0, 0.36)';
      ctx.beginPath();
      ctx.ellipse(
        rx,
        ry + 1,
        Math.round(drawW * 0.44),
        stage === 3 ? 3.5 : 4.5,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      const yLift = stage === 2 ? 3 : 0;
      ctx.drawImage(
        frame,
        Math.round(rx - drawW * 0.5),
        Math.round(ry - targetH - yLift + 2),
        drawW,
        targetH
      );
      ctx.restore();
    } else {
      px(ctx, rx - 11, ry - 18, 22, 18, '#3f2212');
      px(ctx, rx - 10, ry - 17, 20, 16, '#925427');
      px(ctx, rx - 8, ry - 15, 16, 12, '#b86f37');
      px(ctx, rx - 10, ry - 12, 20, 1, '#5e3418');
      px(ctx, rx - 10, ry - 7, 20, 1, '#5e3418');
      drawLinePixels(ctx, rx - 8, ry - 15, rx + 7, ry - 4, 2, '#7c451e');
      px(ctx, rx - 9, ry - 16, 18, 1, '#d98c4a');
    }
  } else if (kind === 'powerbar' || kind === 'water') {
    ensurePowerWaterSpriteLoaded();
    const by = ry + Math.round(bob);
    if (powerWaterCutout) {
      const targetH = 26;
      const drawW = Math.max(
        10,
        Math.round(
          targetH *
            (powerWaterCutout.width / Math.max(1, powerWaterCutout.height))
        )
      );
      ctx.save();
      // Subtle grounded shadow & pulsing cyan energy aura beneath the Power Water bottle
      ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
      ctx.beginPath();
      ctx.ellipse(rx, ry, 8, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
      const aura = ctx.createRadialGradient(
        rx,
        by - targetH * 0.45,
        2,
        rx,
        by - targetH * 0.45,
        targetH * 0.58
      );
      aura.addColorStop(0, 'rgba(56, 189, 248, 0.32)');
      aura.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(rx, by - targetH * 0.45, targetH * 0.58, 0, Math.PI * 2);
      ctx.fill();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(
        powerWaterCutout,
        Math.round(rx - drawW * 0.5),
        Math.round(by - targetH),
        drawW,
        targetH
      );
      ctx.restore();
    } else {
      // Fallback pixel water bottle while sprite decodes
      px(ctx, rx - 5, by - 14, 10, 14, '#0f172a');
      px(ctx, rx - 4, by - 13, 8, 12, '#38bdf8');
      px(ctx, rx - 3, by - 12, 3, 9, '#bae6fd');
      px(ctx, rx - 2, by - 16, 4, 3, '#2563eb');
      px(ctx, rx - 4, by - 8, 8, 3, '#0284c7');
    }
  } else if (kind === 'tape') {
    ensureBoxingTapeSpriteLoaded();
    const by = ry + Math.round(bob);
    if (
      boxingTapeReady &&
      boxingTapeImg &&
      boxingTapeImg.naturalWidth > 0 &&
      boxingTapeImg.naturalHeight > 0
    ) {
      const targetH = 22;
      const drawW = Math.max(
        14,
        Math.round(
          targetH *
            (boxingTapeImg.naturalWidth / Math.max(1, boxingTapeImg.naturalHeight))
        )
      );
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
      ctx.beginPath();
      ctx.ellipse(rx, ry, 9, 2.8, 0, 0, Math.PI * 2);
      ctx.fill();
      const aura = ctx.createRadialGradient(
        rx,
        by - targetH * 0.48,
        2,
        rx,
        by - targetH * 0.48,
        targetH * 0.65
      );
      aura.addColorStop(0, 'rgba(250, 204, 21, 0.30)');
      aura.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(rx, by - targetH * 0.48, targetH * 0.65, 0, Math.PI * 2);
      ctx.fill();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(
        boxingTapeImg,
        Math.round(rx - drawW * 0.5),
        Math.round(by - targetH),
        drawW,
        targetH
      );
      ctx.restore();
    } else {
      px(ctx, rx - 6, by - 11, 12, 10, '#1e293b');
      px(ctx, rx - 5, by - 10, 10, 8, '#f8fafc');
      px(ctx, rx - 2, by - 8, 4, 4, '#64748b');
      px(ctx, rx - 5, by - 4, 10, 2, '#cbd5e1');
    }
  }
}

export function drawFireballSprite(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  animTimer: number,
  vx: number
): void {
  const rx = Math.round(x);
  const ry = Math.round(y);
  const dir = vx >= 0 ? 1 : -1;
  const pulse = Math.sin(animTimer * 26) > 0 ? 1 : 0;

  if (clownFireballCutout) {
    const img = clownFireballCutout;
    const drawH = 22 + pulse * 2;
    const drawW = Math.round(drawH * (img.width / Math.max(1, img.height)));
    ctx.save();
    ctx.translate(rx, ry);
    if (dir === -1) {
      ctx.scale(-1, 1);
    }
    ctx.drawImage(
      img,
      -Math.round(drawW * 0.55),
      -Math.round(drawH * 0.5),
      drawW,
      drawH
    );
    ctx.restore();
    return;
  }

  // Fallback pixel fireball while sprite finishes decoding
  px(ctx, rx - dir * 10, ry - 3, 6, 5, '#b91c1c');
  px(ctx, rx - dir * 7, ry - 4, 5, 7, '#ea580c');
  px(ctx, rx - dir * (12 + pulse * 2), ry - 2 + (pulse ? 1 : -1), 3, 3, '#f97316');
  px(ctx, rx - 6, ry - 6 - pulse, 12, 12 + pulse, '#991b1b');
  px(ctx, rx - 5, ry - 5, 10, 10, '#ea580c');
  px(ctx, rx - 4, ry - 4, 8, 8, '#f97316');
  px(ctx, rx - 2, ry - 2, 5, 5, '#fde047');
  px(ctx, rx - 1 + dir, ry - 1, 2, 2, '#fef9c3');
}

/**
 * Draws the Stage 1 Brick Thrower using only the user's attached sprite frames
 * (running with brick, throwing brick follow-through, and fleeing empty-handed).
 */
export function drawBrickThrowerSprite(
  ctx: CanvasRenderingContext2D,
  state: BrickThrower['state'],
  hasThrown: boolean,
  animTimer: number,
  variant: BrickThrower['variant'] = 'stage1',
  stateTimer = 0,
  isMoving = false
): void {
  if (variant === 'rd3_runner') {
    const runFramesEmpty = [
      rd3BrickRunnerFrames.runEmpty0,
      rd3BrickRunnerFrames.runEmpty1,
      rd3BrickRunnerFrames.runEmpty2,
    ].filter((f): f is HTMLCanvasElement => Boolean(f));
    const runFramesBrick = [
      rd3BrickRunnerFrames.runBrick0,
      rd3BrickRunnerFrames.runBrick1,
      rd3BrickRunnerFrames.runBrick2,
    ].filter((f): f is HTMLCanvasElement => Boolean(f));

    let img: HTMLCanvasElement | null = null;
    let targetH = STANDARD_FIGHTER_H;
    let bobY = 0;
    let tilt = 0;
    let lungeX = 0;

    if (state === 'throw') {
      // Rapid 3-stage throw: quick windup -> aim extension -> full release
      if (stateTimer > 0.2) {
        img = rd3BrickRunnerFrames.throwWindup ?? rd3BrickRunnerFrames.wait;
      } else if (stateTimer > 0.12) {
        img = rd3BrickRunnerFrames.throwAim ?? rd3BrickRunnerFrames.throwRelease;
        lungeX = 3;
      } else {
        img = rd3BrickRunnerFrames.throwRelease ?? rd3BrickRunnerFrames.throwAim;
        lungeX = 6;
      }
      targetH = STANDARD_FIGHTER_H;
    } else if (state === 'flee' || hasThrown) {
      const idx =
        runFramesEmpty.length > 0
          ? Math.floor(animTimer * 15) % runFramesEmpty.length
          : 0;
      img = runFramesEmpty[idx] ?? rd3BrickRunnerFrames.wait;
      bobY = -Math.round(Math.abs(Math.sin(animTimer * 18)) * 3.0);
      tilt = 0.09;
    } else if (state === 'wait' && !isMoving) {
      img = rd3BrickRunnerFrames.wait ?? runFramesBrick[0] ?? null;
      bobY = Math.round(Math.sin(animTimer * 6) * 0.8);
    } else {
      const idx =
        runFramesBrick.length > 0
          ? Math.floor(animTimer * 13) % runFramesBrick.length
          : 0;
      img = runFramesBrick[idx] ?? rd3BrickRunnerFrames.wait;
      bobY = -Math.round(Math.abs(Math.sin(animTimer * 16)) * 2.5);
      tilt = 0.05;
    }

    if (!img) {
      ensureFighterSpritesLoaded('rd3_brick');
      return;
    }

    const targetW = Math.round(targetH * (img.width / Math.max(1, img.height)));
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (tilt !== 0) {
      ctx.rotate(tilt);
    }
    ctx.drawImage(
      img,
      -Math.round(targetW * 0.5) + lungeX,
      -targetH + bobY,
      targetW,
      targetH
    );
    ctx.restore();
    return;
  }

  const step = Math.floor(animTimer * 7) % 2;
  let img: HTMLCanvasElement | null = null;
  let targetH = STANDARD_FIGHTER_H;
  let bobY = 0;
  let tilt = 0;
  let lungeX = 0;

  if (state === 'throw') {
    img = brickThrowerFrames.throwBody ?? brickThrowerFrames.runBrickA;
    targetH = STANDARD_FIGHTER_H;
    bobY = -1;
    tilt = 0.04;
    lungeX = 4;
  } else if (state === 'flee' || hasThrown) {
    img =
      step === 0
        ? brickThrowerFrames.runEmptyA ?? brickThrowerFrames.runEmptyB
        : brickThrowerFrames.runEmptyB ?? brickThrowerFrames.runEmptyA;
    bobY = -Math.round(Math.abs(Math.sin(animTimer * 12)) * 2.2);
    tilt = 0.04;
  } else if (state === 'hit') {
    img = brickThrowerFrames.runBrickA ?? brickThrowerFrames.runEmptyA;
    bobY = 1;
    tilt = -0.2;
    lungeX = -5;
  } else if (state === 'wait') {
    img = brickThrowerFrames.runBrickA ?? brickThrowerFrames.runBrickB;
    bobY = Math.round(Math.sin(animTimer * 6) * 0.9);
  } else {
    // Entering frame clutching the red brick
    img =
      step === 0
        ? brickThrowerFrames.runBrickA ?? brickThrowerFrames.runBrickB
        : brickThrowerFrames.runBrickB ?? brickThrowerFrames.runBrickA;
    bobY = -Math.round(Math.abs(Math.sin(animTimer * 10)) * 2.0);
    tilt = 0.03;
  }

  if (!img) {
    ensureFighterSpritesLoaded('brick_thrower');
    return;
  }

  const targetW = Math.round(targetH * (img.width / Math.max(1, img.height)));
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  if (tilt !== 0) {
    ctx.rotate(tilt);
  }
  ctx.drawImage(
    img,
    -Math.round(targetW * 0.5) + lungeX,
    -targetH + bobY,
    targetW,
    targetH
  );
  ctx.restore();
}

/**
 * Draws the spinning red brick projectile extracted from Brick Thrower's throw sprite.
 */
export function drawBrickProjectileSprite(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  animTimer: number,
  vx: number,
  variant: BrickThrower['variant'] = 'stage1'
): void {
  const rx = Math.round(x);
  const ry = Math.round(y);
  const spinDir = vx >= 0 ? 1 : -1;
  const img =
    variant === 'rd3_runner'
      ? rd3BrickRunnerFrames.brickSprite ?? brickThrowerFrames.brickSprite
      : brickThrowerFrames.brickSprite;

  if (img) {
    const drawH = variant === 'rd3_runner' ? 14 : 15;
    const drawW = Math.round(drawH * (img.width / Math.max(1, img.height)));
    ctx.save();
    ctx.translate(rx, ry);
    ctx.rotate(animTimer * (variant === 'rd3_runner' ? 16 : 13) * spinDir);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(
      img,
      -Math.round(drawW * 0.5),
      -Math.round(drawH * 0.5),
      drawW,
      drawH
    );
    ctx.restore();
    return;
  }

  // Tiny pixel red brick fallback only while sprite decodes
  ctx.save();
  ctx.translate(rx, ry);
  ctx.rotate(animTimer * 13 * spinDir);
  px(ctx, -6, -4, 12, 8, '#09090b');
  px(ctx, -5, -3, 10, 6, '#b91c1c');
  px(ctx, -4, -2, 8, 2, '#ef4444');
  ctx.restore();
}

