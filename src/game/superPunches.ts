import { ChampionPaletteId, FighterPose, SuperPunchId } from './types';

export interface SuperPunchSpec {
  id: SuperPunchId;
  name: string;
  btnTop: string;
  btnBottom: string;
  unlockChampion: ChampionPaletteId | null;
  championName: string;
  roundNumber: number;
  summary: string;
  pose: FighterPose;
  accentHex: string;
  secondaryHex: string;
  buttonIdleClass: string;
  buttonReadyClass: string;
  staminaCost: number;
  maxUsesPerRound: number;
  unlimitedUses?: boolean;
  duration: number;
  superDuration: number;
  lungeVx: number;
  superLungeVx: number;
  extraInvuln: number;
  reachBonus: number;
  depthBonus: number;
  dmgMult: number;
  superDmgMult: number;
  launchVz: number;
  launchVx: number;
  shakeMag: number;
  guardBreakFullDmg?: boolean;
  goldSpray?: boolean;
  impactZ: number;
  burstStyle:
    | 'classic'
    | 'smoke'
    | 'stone'
    | 'body'
    | 'pop'
    | 'fire'
    | 'boom'
    | 'club'
    | 'starburst'
    | 'gold';
}

export const SUPER_PUNCHES: SuperPunchSpec[] = [
  {
    id: 'underdog_cross',
    name: 'RIGHT CROSS',
    btnTop: 'RIGHT',
    btnBottom: 'CROSS',
    unlockChampion: null,
    championName: 'UNDER DOG',
    roundNumber: 0,
    summary: 'Classic lunging knockdown straight right.',
    pose: 'straight',
    accentHex: '#facc15',
    secondaryHex: '#fb923c',
    buttonIdleClass: 'bg-amber-600/90 border-amber-300 text-slate-950',
    buttonReadyClass:
      'bg-yellow-400 border-white text-slate-950 shadow-yellow-400/50',
    staminaCost: 24,
    maxUsesPerRound: 7,
    unlimitedUses: true,
    duration: 0.34,
    superDuration: 0.38,
    lungeVx: 82,
    superLungeVx: 120,
    extraInvuln: 0.1,
    reachBonus: 10,
    depthBonus: 8,
    dmgMult: 2.25,
    superDmgMult: 3.15,
    launchVz: 142,
    launchVx: 158,
    shakeMag: 3.8,
    impactZ: 38,
    burstStyle: 'classic',
  },
  {
    id: 'smoke_hook',
    name: 'SMOKE 3-HIT',
    btnTop: 'SMOKE',
    btnBottom: '3-HIT',
    unlockChampion: 'champ_joe',
    championName: 'SMOKE',
    roundNumber: 1,
    summary:
      'Untouchable 3-hit ducking hook combo — cannot be hit while throwing!',
    pose: 'hero_smoke_1',
    accentHex: '#4ade80',
    secondaryHex: '#fde047',
    buttonIdleClass: 'bg-emerald-700/90 border-emerald-300 text-white',
    buttonReadyClass:
      'bg-emerald-400 border-white text-slate-950 shadow-emerald-400/50',
    staminaCost: 25,
    maxUsesPerRound: 4,
    duration: 0.22,
    superDuration: 0.24,
    lungeVx: 116,
    superLungeVx: 146,
    extraInvuln: 0.34,
    reachBonus: 10,
    depthBonus: 6,
    dmgMult: 0.78,
    superDmgMult: 1.02,
    launchVz: 162,
    launchVx: 182,
    shakeMag: 4.8,
    impactZ: 36,
    burstStyle: 'smoke',
  },
  {
    id: 'stone_breaker',
    name: 'STONE COMBO',
    btnTop: 'STONE',
    btnBottom: 'COMBO',
    unlockChampion: 'champ_stone',
    championName: 'STONE HANDS',
    roundNumber: 2,
    summary:
      'Sliding fiery uppercut into starburst gut smash — heavy close-range crusher!',
    pose: 'hero_stone_1',
    accentHex: '#f97316',
    secondaryHex: '#facc15',
    buttonIdleClass: 'bg-rose-800/95 border-amber-300 text-white',
    buttonReadyClass:
      'bg-orange-400 border-white text-slate-950 shadow-orange-400/50',
    staminaCost: 44,
    maxUsesPerRound: 4,
    duration: 0.28,
    superDuration: 0.31,
    lungeVx: 188,
    superLungeVx: 225,
    extraInvuln: 0.22,
    reachBonus: 12,
    depthBonus: 6,
    dmgMult: 1.15,
    superDmgMult: 1.5,
    launchVz: 168,
    launchVx: 192,
    shakeMag: 5.2,
    guardBreakFullDmg: true,
    impactZ: 36,
    burstStyle: 'stone',
  },
  {
    id: 'hitman_body',
    name: 'HITMAN RIP',
    btnTop: 'HITMAN',
    btnBottom: 'RIP',
    unlockChampion: 'champ_hitman',
    championName: 'HIT-MAN',
    roundNumber: 3,
    summary:
      'Blazing 2-hit combo — fiery vortex jab into explosive starburst right cross!',
    pose: 'hero_hitman_1',
    accentHex: '#fb923c',
    secondaryHex: '#fde047',
    buttonIdleClass: 'bg-orange-700/95 border-amber-300 text-white',
    buttonReadyClass:
      'bg-orange-400 border-white text-slate-950 shadow-orange-400/50',
    staminaCost: 38,
    maxUsesPerRound: 4,
    duration: 0.27,
    superDuration: 0.3,
    lungeVx: 136,
    superLungeVx: 172,
    extraInvuln: 0.24,
    reachBonus: 14,
    depthBonus: 8,
    dmgMult: 1.12,
    superDmgMult: 1.45,
    launchVz: 166,
    launchVx: 186,
    shakeMag: 5.0,
    impactZ: 34,
    burstStyle: 'body',
  },
  {
    id: 'popman_pop',
    name: 'PUNCH POP',
    btnTop: 'PUNCH',
    btnBottom: 'POP',
    unlockChampion: 'champ_pacman',
    championName: 'POP-MAN',
    roundNumber: 4,
    summary:
      'Blazing 6-frame fiery multi-fist flurry with explosive starburst KO blast!',
    pose: 'hero_popman_flurry',
    accentHex: '#38bdf8',
    secondaryHex: '#fb923c',
    buttonIdleClass: 'bg-sky-700/95 border-sky-300 text-white',
    buttonReadyClass:
      'bg-sky-400 border-white text-slate-950 shadow-sky-400/50',
    staminaCost: 38,
    maxUsesPerRound: 10,
    duration: 0.36,
    superDuration: 0.4,
    lungeVx: 122,
    superLungeVx: 158,
    extraInvuln: 0.22,
    reachBonus: 16,
    depthBonus: 8,
    dmgMult: 2.15,
    superDmgMult: 2.85,
    launchVz: 166,
    launchVx: 184,
    shakeMag: 4.9,
    impactZ: 36,
    burstStyle: 'pop',
  },
  {
    id: 'sweet_flurry',
    name: 'SWEET CROSS',
    btnTop: 'SWEET',
    btnBottom: 'CROSS',
    unlockChampion: 'champ_sugar',
    championName: 'SWEET SCIENCE',
    roundNumber: 5,
    summary:
      'Blazing 3-fist fiery starburst flurry with lightning speed and explosive KO blast!',
    pose: 'hero_sweet_cross',
    accentHex: '#c084fc',
    secondaryHex: '#facc15',
    buttonIdleClass: 'bg-purple-700/95 border-purple-300 text-white',
    buttonReadyClass:
      'bg-fuchsia-400 border-white text-slate-950 shadow-fuchsia-400/50',
    staminaCost: 36,
    maxUsesPerRound: 5,
    duration: 0.31,
    superDuration: 0.35,
    lungeVx: 120,
    superLungeVx: 154,
    extraInvuln: 0.22,
    reachBonus: 14,
    depthBonus: 8,
    dmgMult: 2.2,
    superDmgMult: 2.9,
    launchVz: 174,
    launchVx: 180,
    shakeMag: 4.8,
    impactZ: 36,
    burstStyle: 'fire',
  },
  {
    id: 'gypsy_boom',
    name: 'GYPSY COMBO',
    btnTop: 'GYPSY',
    btnBottom: 'COMBO',
    unlockChampion: 'champ_gypsy',
    championName: 'GYPSY KING',
    roundNumber: 6,
    summary:
      'Sweeping overhand into high-speed exploding starburst KO blast!',
    pose: 'hero_gypsy_1',
    accentHex: '#ef4444',
    secondaryHex: '#facc15',
    buttonIdleClass: 'bg-red-700/95 border-amber-300 text-white',
    buttonReadyClass:
      'bg-red-400 border-white text-slate-950 shadow-red-400/50',
    staminaCost: 25,
    maxUsesPerRound: 4,
    duration: 0.28,
    superDuration: 0.31,
    lungeVx: 148,
    superLungeVx: 184,
    extraInvuln: 0.24,
    reachBonus: 14,
    depthBonus: 10,
    dmgMult: 1.15,
    superDmgMult: 1.5,
    launchVz: 188,
    launchVx: 214,
    shakeMag: 5.8,
    impactZ: 36,
    burstStyle: 'boom',
  },
  {
    id: 'bigg_club',
    name: 'BIG G SLAM',
    btnTop: 'BIG G',
    btnBottom: 'SLAM',
    unlockChampion: 'street_red',
    championName: 'BIG G',
    roundNumber: 7,
    summary:
      '3-stage wind-up, sweeping club arc & fiery starburst smash — maximum raw damage & guard crush.',
    pose: 'hero_bigg_slam',
    accentHex: '#dc2626',
    secondaryHex: '#fb923c',
    buttonIdleClass: 'bg-red-900/95 border-red-300 text-white',
    buttonReadyClass:
      'bg-rose-400 border-white text-slate-950 shadow-rose-400/50',
    staminaCost: 46,
    maxUsesPerRound: 4,
    duration: 0.37,
    superDuration: 0.4,
    lungeVx: 96,
    superLungeVx: 130,
    extraInvuln: 0.16,
    reachBonus: 8,
    depthBonus: 6,
    dmgMult: 2.55,
    superDmgMult: 3.35,
    launchVz: 174,
    launchVx: 194,
    shakeMag: 5.5,
    guardBreakFullDmg: true,
    impactZ: 36,
    burstStyle: 'club',
  },
  {
    id: 'greatest_sting',
    name: 'BEE STING',
    btnTop: 'BEE',
    btnBottom: 'STING',
    unlockChampion: 'champ_greatest',
    championName: 'THE GREATEST',
    roundNumber: 8,
    summary:
      'Lightning 5-hit multi-fist starburst flurry with slip invulnerability!',
    pose: 'hero_greatest_sting',
    accentHex: '#fb923c',
    secondaryHex: '#fde047',
    buttonIdleClass: 'bg-yellow-600/95 border-yellow-200 text-slate-950',
    buttonReadyClass:
      'bg-yellow-300 border-white text-slate-950 shadow-yellow-300/60',
    staminaCost: 44,
    maxUsesPerRound: 4,
    duration: 0.3,
    superDuration: 0.34,
    lungeVx: 152,
    superLungeVx: 192,
    extraInvuln: 0.34,
    reachBonus: 18,
    depthBonus: 8,
    dmgMult: 2.65,
    superDmgMult: 3.45,
    launchVz: 174,
    launchVx: 190,
    shakeMag: 5.1,
    impactZ: 38,
    burstStyle: 'starburst',
  },
  {
    id: 'champ_gold',
    name: 'GOLD K.O.',
    btnTop: 'GOLD',
    btnBottom: 'K.O.',
    unlockChampion: 'champ_champ',
    championName: 'THE CHAMP',
    roundNumber: 9,
    summary:
      'Devastating 1-on-1 golden knockout bomb — tighter aim, massive impact power with Gold spray.',
    pose: 'hero_champ_gold',
    accentHex: '#facc15',
    secondaryHex: '#fef9c3',
    buttonIdleClass:
      'bg-gradient-to-b from-amber-500 to-yellow-700 border-yellow-200 text-slate-950',
    buttonReadyClass:
      'bg-gradient-to-b from-yellow-300 to-amber-400 border-white text-slate-950 shadow-yellow-300/70',
    staminaCost: 48,
    maxUsesPerRound: 4,
    duration: 0.34,
    superDuration: 0.38,
    lungeVx: 112,
    superLungeVx: 148,
    extraInvuln: 0.24,
    reachBonus: 8,
    depthBonus: -4,
    dmgMult: 4.1,
    superDmgMult: 5.2,
    launchVz: 212,
    launchVx: 232,
    shakeMag: 7.2,
    guardBreakFullDmg: true,
    goldSpray: true,
    impactZ: 38,
    burstStyle: 'gold',
  },
];

const SUPER_PUNCH_MAP = new Map<SuperPunchId, SuperPunchSpec>(
  SUPER_PUNCHES.map((sp) => [sp.id, sp])
);

export function getSuperPunchSpec(id: SuperPunchId): SuperPunchSpec {
  return SUPER_PUNCH_MAP.get(id) ?? SUPER_PUNCHES[0];
}

export function getSuperPunchByChampion(
  championPalette: ChampionPaletteId
): SuperPunchSpec | null {
  return (
    SUPER_PUNCHES.find((sp) => sp.unlockChampion === championPalette) ?? null
  );
}

// Unlocked for testing: give Under Dog all 10 Super Punches immediately so every
// fighter weakness and special punch can be tested after resetting progress.
export const UNLOCK_ALL_SUPER_PUNCHES_FOR_TESTING = true;

export function getUnlockedSuperPunches(
  unlockedChampions: ChampionPaletteId[]
): SuperPunchSpec[] {
  if (UNLOCK_ALL_SUPER_PUNCHES_FOR_TESTING) {
    return [...SUPER_PUNCHES];
  }
  return SUPER_PUNCHES.filter(
    (sp) =>
      sp.unlockChampion === null ||
      unlockedChampions.includes(sp.unlockChampion)
  );
}

export function getNextUnlockedSuperPunch(
  currentId: SuperPunchId,
  unlockedChampions: ChampionPaletteId[]
): SuperPunchSpec {
  const unlocked = getUnlockedSuperPunches(unlockedChampions);
  if (unlocked.length <= 1) return unlocked[0] ?? SUPER_PUNCHES[0];
  const idx = unlocked.findIndex((sp) => sp.id === currentId);
  return unlocked[(idx + 1) % unlocked.length];
}

export function createInitialSuperPunchUses(): Record<SuperPunchId, number> {
  const uses = {} as Record<SuperPunchId, number>;
  for (const sp of SUPER_PUNCHES) {
    uses[sp.id] = sp.maxUsesPerRound;
  }
  return uses;
}

/**
 * Mega Man-style Boss Weakness Chain:
 * - Open Champions (Levels 1–7):
 *   Big G (NO Super Punch weakness — break his Iron Guard with 2 Uppercuts!)
 *   -> Big G Slam beats Stone Hands -> Stone Combo beats Smoke
 *   -> Smoke 3-Hit beats Hitman -> Hitman Rip beats Pop-Man
 *   -> Punch Pop beats Sweet Science -> Sweet Cross beats Gypsy King
 * - Locked Endgame Legends (Levels 8–9):
 *   The Greatest is weak to Smoke's 3-Hit (Frazier vs. Ali homage)
 *   The Champ is weak to The Greatest's Bee Sting
 */
export const CHAMPION_WEAKNESS_MAP: Record<
  ChampionPaletteId,
  SuperPunchId | null
> = {
  street_red: null, // Big G has NO Super Punch weakness — break his Iron Guard with 2 Uppercuts!
  champ_stone: 'bigg_club', // Stone Hands weak to Big G Slam (heavy overhead club smashes straight through his stone shell)
  champ_joe: 'stone_breaker', // Smoke weak to Stone Combo (sliding rising fiery uppercut catches his low bob-and-weave)
  champ_hitman: 'smoke_hook', // Hitman weak to Smoke 3-Hit (ducks under sniper jabs)
  champ_pacman: 'hitman_body', // Pop-Man weak to Hitman Rip (snipes him out of his outside rush)
  champ_sugar: 'popman_pop', // Sweet Science weak to Punch Pop (flurry overwhelms single-slip timing)
  champ_gypsy: 'sweet_flurry', // Gypsy King weak to Sweet Cross (lightning burst catches his slide-back)
  champ_greatest: 'smoke_hook', // The Greatest weak to Smoke 3-Hit (shuts down Foot Shuffle)
  champ_champ: 'greatest_sting', // The Champ weak to Bee Sting (5-hit speed cracks his iron chin)
};

export function getChampionWeaknessPunchId(
  palette: string
): SuperPunchId | null {
  return (
    (CHAMPION_WEAKNESS_MAP as Record<string, SuperPunchId | null | undefined>)[
      palette
    ] ?? null
  );
}

export function isSuperPunchWeaknessFor(
  superPunchId: SuperPunchId | null | undefined,
  targetPalette: string
): boolean {
  if (!superPunchId) return false;
  return getChampionWeaknessPunchId(targetPalette) === superPunchId;
}

