import { ChampionPaletteId, FighterPaletteId } from './types';

export type VsFighterRole = 'HERO' | 'CHAMPION' | 'SUB_BOSS';

export interface VsFighterSpec {
  round: number; // 0 for Under Dog, 1..9 for Champions & Sub-Bosses
  palette: FighterPaletteId;
  name: string;
  arenaTitle: string;
  tagline: string;
  role?: VsFighterRole;
  powerMult: number;
  speedMult: number;
  hpMult: number;
}

export const HERO_VS_FIGHTER: VsFighterSpec = {
  round: 0,
  palette: 'hero',
  name: 'UNDER DOG',
  arenaTitle: 'SOUTHSIDE ALLEY',
  tagline: 'Iron chin & relentless heart',
  role: 'HERO',
  powerMult: 1.0,
  speedMult: 1.0,
  hpMult: 1.58,
};

export const CHAMPION_ROSTER: Array<VsFighterSpec & { palette: ChampionPaletteId }> = [
  {
    round: 1,
    palette: 'champ_joe',
    name: 'SMOKE',
    arenaTitle: 'SOUTHSIDE ALLEY',
    tagline: 'Heavy bob & left hook',
    role: 'CHAMPION',
    powerMult: 1.08,
    speedMult: 0.96,
    hpMult: 1.04,
  },
  {
    round: 2,
    palette: 'champ_stone',
    name: 'STONE HANDS',
    arenaTitle: 'DOCKSIDE BLOCK',
    tagline: 'Elite close slips & 2-hit counter combos',
    role: 'CHAMPION',
    powerMult: 1.14,
    speedMult: 0.94,
    hpMult: 1.05,
  },
  {
    round: 3,
    palette: 'champ_hitman',
    name: 'HITMAN',
    arenaTitle: 'HITMAN GYM',
    tagline: 'Long flicker & sniper right',
    role: 'CHAMPION',
    powerMult: 1.16,
    speedMult: 1.0,
    hpMult: 0.96,
  },
  {
    round: 4,
    palette: 'champ_pacman',
    name: 'POP-MAN',
    arenaTitle: 'POP-MAN GYM',
    tagline: 'Outside Punch-Pop Overdrive & close dodge counters',
    role: 'CHAMPION',
    powerMult: 1.04,
    speedMult: 1.34,
    hpMult: 0.98,
  },
  {
    round: 5,
    palette: 'champ_sugar',
    name: 'SWEET SCIENCE',
    arenaTitle: 'SWEET SCIENCE GYM',
    tagline: 'Fast in-and-out 3-hit 1-2 master',
    role: 'CHAMPION',
    powerMult: 1.06,
    speedMult: 1.28,
    hpMult: 1.32,
  },
  {
    round: 6,
    palette: 'champ_gypsy',
    name: 'GYPSY KING',
    arenaTitle: 'MIDWAY CARNIVAL',
    tagline: 'Quick slide-dodge & counter right',
    role: 'CHAMPION',
    powerMult: 1.08,
    speedMult: 1.1,
    hpMult: 1.14,
  },
  {
    round: 7,
    palette: 'street_red',
    name: 'BIG G',
    arenaTitle: "BIG G'S BACKYARD",
    tagline: 'Iron guard walk & 3-stage clubbing right',
    role: 'CHAMPION',
    powerMult: 1.2,
    speedMult: 0.9,
    hpMult: 1.35,
  },
  {
    round: 8,
    palette: 'champ_greatest',
    name: 'THE GREATEST',
    arenaTitle: 'LOUISVILLE SQUARE',
    tagline: 'Float & sting ring legend',
    role: 'CHAMPION',
    powerMult: 1.06,
    speedMult: 1.34,
    hpMult: 1.08,
  },
  {
    round: 9,
    palette: 'champ_champ',
    name: 'THE CHAMP',
    arenaTitle: 'CHAMP PENTHOUSE',
    tagline: 'Iron chin & uppercuts',
    role: 'CHAMPION',
    powerMult: 1.3,
    speedMult: 1.1,
    hpMult: 1.18,
  },
];

// Extensible Sub-Boss roster for VS Mode — append new sub-bosses here as they are added.
export const SUB_BOSS_ROSTER: VsFighterSpec[] = [
  {
    round: 1,
    palette: 'mask_up',
    name: 'MASK UP',
    arenaTitle: 'SOUTHSIDE ALLEY',
    tagline: 'Fast defense & high volume',
    role: 'SUB_BOSS',
    powerMult: 1.0,
    speedMult: 1.12,
    hpMult: 1.02,
  },
  {
    round: 8,
    palette: 'coach',
    name: 'COACH',
    arenaTitle: 'LOUISVILLE SQUARE',
    tagline: 'Slick swirl-shuffle, ducking overhand & 3-hit combos',
    role: 'SUB_BOSS',
    powerMult: 1.16,
    speedMult: 1.24,
    hpMult: 1.22,
  },
  {
    round: 3,
    palette: 'ghost',
    name: 'GHOST',
    arenaTitle: 'MIDTOWN CORRIDOR',
    tagline: 'Ultra-fast 3-hit flurries',
    role: 'SUB_BOSS',
    powerMult: 0.94,
    speedMult: 1.24,
    hpMult: 0.96,
  },
  {
    round: 4,
    palette: 'dragon',
    name: 'DRAGON',
    arenaTitle: 'ASIAN MARKET STREET',
    tagline: 'Slick defensive heavyweight — heavy straights & uppercuts',
    role: 'SUB_BOSS',
    powerMult: 1.18,
    speedMult: 1.08,
    hpMult: 1.24,
  },
  {
    round: 6,
    palette: 'clown_boxer',
    name: 'CLOWN BOXER',
    arenaTitle: 'MIDWAY CARNIVAL STREET',
    tagline: 'Tricky carnival stick-and-move',
    role: 'SUB_BOSS',
    powerMult: 0.98,
    speedMult: 1.18,
    hpMult: 1.04,
  },
  {
    round: 5,
    palette: 'twin_guard',
    name: 'RUSH TWINS',
    arenaTitle: 'CLUB SWEET SCIENCE',
    tagline: 'Double Smash, Tuck & Roll blindside, Flying Elbow & Headbutt',
    role: 'SUB_BOSS',
    powerMult: 1.06,
    speedMult: 0.72,
    hpMult: 1.02,
  },
  {
    round: 9,
    palette: 'white_tiger',
    name: 'WHITE TIGER',
    arenaTitle: 'CHAMP PENTHOUSE',
    tagline: 'Fierce speed, pounce & Tiger Claw finisher',
    role: 'SUB_BOSS',
    powerMult: 1.14,
    speedMult: 1.28,
    hpMult: 1.14,
  },
];

export const ALL_VS_FIGHTERS: VsFighterSpec[] = [
  HERO_VS_FIGHTER,
  ...CHAMPION_ROSTER,
  ...SUB_BOSS_ROSTER,
];

const CHAMPION_PALETTE_SET = new Set<string>(
  CHAMPION_ROSTER.map((c) => c.palette)
);

const SUB_BOSS_PALETTE_SET = new Set<string>(
  SUB_BOSS_ROSTER.map((s) => s.palette)
);

export function isChampionPaletteId(val: string): val is ChampionPaletteId {
  return CHAMPION_PALETTE_SET.has(val);
}

export function isSubBossPaletteId(val: string): val is FighterPaletteId {
  return SUB_BOSS_PALETTE_SET.has(val);
}

export function getSubBossesForStoryChampions(
  storyUnlockedChampions: ChampionPaletteId[]
): FighterPaletteId[] {
  const champSet = new Set<string>(storyUnlockedChampions);
  return SUB_BOSS_ROSTER.filter((sub) => {
    const champ = CHAMPION_ROSTER.find((c) => c.round === sub.round);
    return Boolean(champ && champSet.has(champ.palette));
  }).map((sub) => sub.palette);
}

export function isOutdoorStreetSubBoss(palette: FighterPaletteId): boolean {
  return (
    palette === 'mask_up' ||
    palette === 'ghost' ||
    palette === 'dragon' ||
    palette === 'twin_guard' ||
    palette === 'clown_boxer' ||
    palette === 'coach'
  );
}

export function isVsStreetSubBossMatch(
  vsConfig: {
    playerPalette: FighterPaletteId;
    opponentPalette: FighterPaletteId;
    arenaRound: number;
  } | null
): boolean {
  if (!vsConfig) return false;
  const hasOutdoorStreetStage =
    vsConfig.arenaRound === 1 ||
    vsConfig.arenaRound === 2 ||
    vsConfig.arenaRound === 3 ||
    vsConfig.arenaRound === 4 ||
    vsConfig.arenaRound === 5 ||
    vsConfig.arenaRound === 6 ||
    vsConfig.arenaRound === 8;
  if (!hasOutdoorStreetStage) return false;
  if (isOutdoorStreetSubBoss(vsConfig.opponentPalette)) return true;
  return (
    vsConfig.opponentPalette === 'hero' &&
    isOutdoorStreetSubBoss(vsConfig.playerPalette)
  );
}

export function getChampionByRound(
  round: number
): (VsFighterSpec & { palette: ChampionPaletteId }) | undefined {
  return CHAMPION_ROSTER.find((c) => c.round === round);
}

export function getVsFighterSpec(palette: FighterPaletteId): VsFighterSpec {
  return (
    ALL_VS_FIGHTERS.find((f) => f.palette === palette) ?? HERO_VS_FIGHTER
  );
}

// The 7 open Champions (Rounds 1–7) can be challenged in any order (Mega Man style).
export const OPEN_CHAMPION_ROSTER = CHAMPION_ROSTER.filter(
  (c) => c.round >= 1 && c.round <= 7
);

export const PRE_CHAMP_ROSTER = CHAMPION_ROSTER.filter(
  (c) => c.round >= 1 && c.round <= 8
);

export function getDefeatedOpenChampionCount(
  defeatedChampions: ChampionPaletteId[]
): number {
  const defeated = new Set<string>(defeatedChampions);
  return OPEN_CHAMPION_ROSTER.filter((c) => defeated.has(c.palette)).length;
}

export function getRemainingOpenChampionRounds(
  defeatedChampions: ChampionPaletteId[]
): number[] {
  const defeated = new Set<string>(defeatedChampions);
  return OPEN_CHAMPION_ROSTER.filter((c) => !defeated.has(c.palette)).map(
    (c) => c.round
  );
}

export function getDefeatedPreChampCount(
  defeatedChampions: ChampionPaletteId[]
): number {
  const defeated = new Set<string>(defeatedChampions);
  return PRE_CHAMP_ROSTER.filter((c) => defeated.has(c.palette)).length;
}

export function getRemainingPreChampRounds(
  defeatedChampions: ChampionPaletteId[]
): number[] {
  const defeated = new Set<string>(defeatedChampions);
  return PRE_CHAMP_ROSTER.filter((c) => !defeated.has(c.palette)).map(
    (c) => c.round
  );
}

// Production launch mode: the 7 open Champions are unlocked immediately in Story & VS Mode,
// while Level 8 (The Greatest) and Level 9 (The Champ / White Tiger) stay locked until earned.
export const LOCK_ENDGAME_CHAMPIONS = true;
export const LOCK_ROUND_9_UNTIL_ALL_8_CLEARED = LOCK_ENDGAME_CHAMPIONS;

export function isRound8Unlocked(
  defeatedChampions: ChampionPaletteId[]
): boolean {
  if (!LOCK_ENDGAME_CHAMPIONS) return true;
  return getRemainingOpenChampionRounds(defeatedChampions).length === 0;
}

export function isRound9Unlocked(
  defeatedChampions: ChampionPaletteId[]
): boolean {
  if (!LOCK_ENDGAME_CHAMPIONS) return true;
  return getRemainingPreChampRounds(defeatedChampions).length === 0;
}

export function isStoryRoundLocked(
  round: number,
  defeatedChampions: ChampionPaletteId[]
): boolean {
  if (round === 8) return !isRound8Unlocked(defeatedChampions);
  if (round === 9) return !isRound9Unlocked(defeatedChampions);
  return false;
}

export function isFinalBossFighterLocked(
  palette: FighterPaletteId,
  defeatedChampions: ChampionPaletteId[],
  unlockedSubBosses: FighterPaletteId[] = []
): boolean {
  if (palette === 'champ_greatest') {
    return !isRound8Unlocked(defeatedChampions);
  }
  if (palette === 'champ_champ') {
    return !isRound9Unlocked(defeatedChampions);
  }
  if (isSubBossPaletteId(palette)) {
    if (!LOCK_ENDGAME_CHAMPIONS) return false;
    return !unlockedSubBosses.includes(palette);
  }
  return false;
}


