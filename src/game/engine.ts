import { arcadeAudio, getBgmTrackForRound } from './audio';
import {
  getStage1SmokesRingBounds,
  getStage5SweetScienceRingBounds,
  getStage6GypsyRingBounds,
  getStage7BackyardRingBounds,
  getStage8ColiseumRingBounds,
  getStage8LaneBounds,
  getStage8StairElevation,
  getStage8Zone,
  PenthouseCheerMood,
  preloadStageBackground,
  renderStage1SmokesGymForeground,
  renderStage2StoneHandsGymForeground,
  renderStage3HitmanGymForeground,
  renderStage4GymForeground,
  renderStage5SweetScienceGymForeground,
  renderStage6CarnivalForeground,
  renderStage7BackyardForeground,
  renderStage7RingForeground,
  getStage9RooftopRingBounds,
  renderStage8NycForeground,
  renderStreetBackground,
  STAGE1_GYM_CAMERA_THRESHOLD,
  STAGE1_RING_CENTER,
  STAGE1_RING_LEFT,
  STAGE1_RING_RIGHT,
  STAGE2_GYM_CAMERA_THRESHOLD,
  STAGE2_RING_CENTER,
  STAGE2_RING_LEFT,
  STAGE2_RING_RIGHT,
  STAGE3_GYM_CAMERA_THRESHOLD,
  STAGE3_RING_CENTER,
  STAGE3_RING_LEFT,
  STAGE3_RING_RIGHT,
  STAGE4_GYM_CAMERA_THRESHOLD,
  STAGE4_RING_CENTER,
  STAGE4_RING_LEFT,
  STAGE4_RING_RIGHT,
  STAGE5_GYM_CAMERA_THRESHOLD,
  STAGE5_RING_CENTER,
  STAGE5_RING_LEFT,
  STAGE5_RING_RIGHT,
  STAGE6_RING_CENTER,
  STAGE6_RING_LEFT,
  STAGE6_RING_RIGHT,
  STAGE6_TENT_CAMERA_THRESHOLD,
  STAGE7_BACKYARD_CAMERA_THRESHOLD,
  STAGE7_BACKYARD_RING_CENTER,
  STAGE7_BACKYARD_RING_LEFT,
  STAGE7_BACKYARD_RING_RIGHT,
  STAGE7_RING_CENTER,
  STAGE7_RING_LEFT,
  STAGE7_RING_RIGHT,
  STAGE8_COLISEUM_CAMERA_THRESHOLD,
  STAGE8_PENTHOUSE_RING_CENTER,
  STAGE8_PENTHOUSE_RING_LEFT,
  STAGE8_PENTHOUSE_RING_RIGHT,
  STAGE8_ROOFTOP_CAMERA_THRESHOLD,
  STAGE8_SKYSCRAPER_CAMERA_THRESHOLD,
  STAGE8_STAIRS_CAMERA_THRESHOLD,
  STAGE8_STATION_CAMERA_THRESHOLD,
  ViewportMetrics,
} from './background';
import {
  drawBrickProjectileSprite,
  drawBrickThrowerSprite,
  drawFighterToCanvas,
  drawFireballSprite,
  drawPropSprite,
  ensureFighterSpritesLoaded,
  preloadVsFighters,
} from './sprites';
import {
  drawImpactSpray,
  ensureImpactSpraySpritesLoaded,
} from './impactSprays';
import {
  createInitialSuperPunchUses,
  getChampionWeaknessPunchId,
  getNextUnlockedSuperPunch,
  getSuperPunchSpec,
  getUnlockedSuperPunches,
  isSuperPunchWeaknessFor,
  SuperPunchSpec,
} from './superPunches';
import {
  AttackKind,
  BrickProjectile,
  BrickThrower,
  ChampionPaletteId,
  CutsceneSnapshot,
  Difficulty,
  Fighter,
  FighterPaletteId,
  FighterPose,
  FireballProjectile,
  FloatingText,
  GameMode,
  HudSnapshot,
  ImpactSpray,
  ImpactSprayKind,
  InputState,
  Particle,
  PropItem,
  RideThroughClown,
  StageDefinition,
  StoryRematchKind,
  SuperPunchId,
  UpgradeChoice,
  VsMatchConfig,
  WaveDefinition,
} from './types';
import {
  getVsFighterSpec,
  isChampionPaletteId,
  isVsStreetSubBossMatch,
} from './champions';

interface StreetFighterSpec {
  palette: FighterPaletteId;
  name: string;
}

const STREET_CREW: StreetFighterSpec[] = [
  { palette: 'street_black', name: 'CHOP' },
  { palette: 'street_purple', name: 'FLATTOP' },
  { palette: 'street_yellow', name: 'STACHE' },
];

const NINE_ROUND_CONFIG: Array<{
  title: string;
  championName: string;
  championPalette: FighterPaletteId;
  skyTop: string;
  skyMid: string;
  skyTint: string;
}> = [
  {
    title: 'SOUTHSIDE ALLEY',
    championName: 'SMOKE',
    championPalette: 'champ_joe',
    skyTop: '#0f172a',
    skyMid: '#1e3a5f',
    skyTint: '#d97757',
  },
  {
    title: 'DOCKSIDE BLOCK',
    championName: 'STONE HANDS',
    championPalette: 'champ_stone',
    skyTop: '#161124',
    skyMid: '#43203b',
    skyTint: '#c2410c',
  },
  {
    title: 'MIDTOWN CORRIDOR',
    championName: 'HITMAN',
    championPalette: 'champ_hitman',
    skyTop: '#111827',
    skyMid: '#312e81',
    skyTint: '#b45309',
  },
  {
    title: 'ASIAN MARKET',
    championName: 'POP-MAN',
    championPalette: 'champ_pacman',
    skyTop: '#0c192c',
    skyMid: '#1d4ed8',
    skyTint: '#e11d48',
  },
  {
    title: 'VELVET AVENUE',
    championName: 'SWEET SCIENCE',
    championPalette: 'champ_sugar',
    skyTop: '#1a0b2e',
    skyMid: '#581c87',
    skyTint: '#db2777',
  },
  {
    title: 'MIDWAY CARNIVAL',
    championName: 'GYPSY KING',
    championPalette: 'champ_gypsy',
    skyTop: '#0b1426',
    skyMid: '#1e2952',
    skyTint: '#f59e0b',
  },
  {
    title: "BIG G'S BACKYARD",
    championName: 'BIG G',
    championPalette: 'street_red',
    skyTop: '#3b1d2a',
    skyMid: '#c2410c',
    skyTint: '#fbbf24',
  },
  {
    title: 'LOUISVILLE SQUARE',
    championName: 'THE GREATEST',
    championPalette: 'champ_greatest',
    skyTop: '#090d16',
    skyMid: '#1f2937',
    skyTint: '#d97706',
  },
  {
    title: 'NYC SUBWAY',
    championName: 'THE CHAMP',
    championPalette: 'champ_champ',
    skyTop: '#060a14',
    skyMid: '#13213c',
    skyTint: '#38bdf8',
  },
];

const ROUND_ADDED_FIGHTERS: StreetFighterSpec[][] = [
  // Round 1: Southside Alley
  [
    { palette: 'brawler_alley', name: 'SCRAPPY' },
    { palette: 'brawler_alley', name: 'SOUTHPAW' },
  ],
  // Round 2: Dockside Block
  [
    { palette: 'brawler_dock', name: 'BARNACLE' },
    { palette: 'brawler_dock', name: 'ANCHOR' },
  ],
  // Round 3: Midtown Corridor
  [
    { palette: 'brawler_club', name: 'VIPER' },
    { palette: 'brawler_alley', name: 'SCRAPPY' },
  ],
  // Round 4: Asian Market street fighters leading to Pop-Man Gym
  [
    { palette: 'brawler_alley', name: 'TYPHOON' },
    { palette: 'brawler_dock', name: 'JADE' },
    { palette: 'brawler_club', name: 'SHEN' },
  ],
  // Round 5: Velvet Avenue
  [
    { palette: 'brawler_club', name: 'VELVET' },
    { palette: 'brawler_dock', name: 'DUKE' },
  ],
  // Round 6: Midway Carnival (1 Fire-Throwing Clown + Street Boxing Clown + Boxer Monkeys + Street Brawlers)
  [
    { palette: 'clown_trike', name: 'PYRO BOZO' },
    { palette: 'brawler_carnie', name: 'BOZO BRAWLER' },
    { palette: 'monkey_red', name: 'RINGO' },
    { palette: 'street_purple', name: 'SHADE' },
    { palette: 'monkey_blue', name: 'BONGO' },
    { palette: 'street_black', name: 'KNUCKLES' },
    { palette: 'monkey_gold', name: 'KONG JR' },
  ],
  // Round 7: Big G's Backyard street approach — street boxers, boxer monkeys, and brawlers
  [
    { palette: 'street_yellow', name: 'HIGHROLLER' },
    { palette: 'monkey_red', name: 'RINGO' },
    { palette: 'street_black', name: 'KNUCKLES' },
    { palette: 'monkey_blue', name: 'BONGO' },
    { palette: 'street_purple', name: 'SHADE' },
    { palette: 'monkey_gold', name: 'KONG JR' },
  ],
  // Round 8: Louisville Square
  [
    { palette: 'brawler_alley', name: 'DERBY' },
    { palette: 'brawler_dock', name: 'SLUGGER' },
  ],
  // Round 9: NYC Subway -> Station -> Skyscraper -> Rooftop
  [
    { palette: 'brawler_club', name: 'BOUNCER' },
    { palette: 'street_yellow', name: 'HIGHROLLER' },
    { palette: 'monkey_red', name: 'RINGO' },
  ],
];

const SUBURBAN_RUSH_POOL: StreetFighterSpec[] = [
  { palette: 'suburban_polo', name: 'CHAD' },
  { palette: 'suburban_plaid', name: 'DARIUS' },
  { palette: 'suburban_grill', name: 'DALE' },
  { palette: 'suburban_polo', name: 'KEVIN' },
  { palette: 'suburban_plaid', name: 'MARCUS' },
  { palette: 'suburban_grill', name: 'HANK' },
];

const SUBURBAN_PACK_LAYOUT: Array<{ offsetX: number; y: number }> = [
  { offsetX: 252, y: 18 },
  { offsetX: -24, y: 34 },
  { offsetX: 274, y: 54 },
  { offsetX: -32, y: 68 },
];

const WAVE_SPAWN_LAYOUT: Array<{ offsetX: number; y: number }> = [
  { offsetX: 245, y: 18 },
  { offsetX: -24, y: 34 },
  { offsetX: 278, y: 54 },
  { offsetX: -32, y: 68 },
  { offsetX: 302, y: 26 },
  { offsetX: 318, y: 74 },
  { offsetX: -40, y: 20 },
  { offsetX: 334, y: 46 },
  { offsetX: -44, y: 58 },
];

const STAGE1_DOG_SLOTS: Array<{ name: string; offsetX: number; y: number }> = [
  { name: 'DOG MAN', offsetX: 292, y: 58 },
  { name: 'PIT DOG', offsetX: -28, y: 44 },
  { name: 'MAD DOG', offsetX: 312, y: 24 },
  { name: 'HOUND', offsetX: -38, y: 66 },
];

function buildStage1DogFighters(
  waveIndex: number,
  difficulty: Difficulty
): Array<{
  palette: FighterPaletteId;
  name: string;
  offsetX: number;
  y: number;
}> {
  const isChamp = difficulty === 'CHAMPION';
  const isContender = difficulty === 'CONTENDER';
  // Scale Stage 1 Dog Fighters cleanly with difficulty:
  // Rookie: 1 per wave (Waves 1-4)
  // Contender: 1 in Wave 1, 2 in Waves 2-4, 1 in Pre-Boss
  // Champion: 2 in Waves 1-2, 3 in Waves 3-4, 2 in Pre-Boss, 1 in Boss support
  let count = 0;
  if (waveIndex === 0) {
    count = isChamp ? 2 : 1;
  } else if (waveIndex === 1) {
    count = isChamp ? 2 : isContender ? 2 : 1;
  } else if (waveIndex === 2 || waveIndex === 3) {
    count = isChamp ? 3 : isContender ? 2 : 1;
  } else if (waveIndex === 4) {
    // Pre-boss mob
    count = isChamp ? 2 : isContender ? 1 : 0;
  } else if (waveIndex === 5) {
    // Boss support wave
    count = isChamp ? 1 : 0;
  }

  const dogs: Array<{
    palette: FighterPaletteId;
    name: string;
    offsetX: number;
    y: number;
  }> = [];
  for (let i = 0; i < count; i++) {
    const slot = STAGE1_DOG_SLOTS[(waveIndex + i) % STAGE1_DOG_SLOTS.length];
    dogs.push({
      palette: 'alley_dog',
      name: slot.name,
      offsetX: slot.offsetX + i * (slot.offsetX >= 0 ? 14 : -12),
      y: slot.y,
    });
  }
  return dogs;
}

const ROTTWEILER_SLOTS: Array<{ name: string; offsetX: number; y: number }> = [
  { name: 'ROTTWEILER', offsetX: 304, y: 36 },
  { name: 'PENTHOUSE ROTT', offsetX: -32, y: 52 },
  { name: 'GUARD ROTT', offsetX: 318, y: 62 },
  { name: 'BULL ROTT', offsetX: -38, y: 28 },
  { name: 'CHOMP ROTT', offsetX: 296, y: 48 },
  { name: 'ALPHA ROTT', offsetX: -26, y: 64 },
];

function buildRottweilerPack(
  waveIndex: number,
  difficulty: Difficulty
): Array<{
  palette: FighterPaletteId;
  name: string;
  offsetX: number;
  y: number;
}> {
  const isChamp = difficulty === 'CHAMPION';
  const isContender = difficulty === 'CONTENDER';
  // Round 9 NYC & Penthouse guard Rottweilers — ramping up into a heavy pack in the Penthouse Lobby!
  let count = 0;
  if (waveIndex === 0) {
    count = isChamp ? 2 : isContender ? 2 : 1;
  } else if (waveIndex === 1) {
    count = isChamp ? 3 : isContender ? 2 : 1;
  } else if (waveIndex === 2) {
    count = isChamp ? 3 : isContender ? 2 : 2;
  } else if (waveIndex === 3) {
    count = isChamp ? 3 : isContender ? 3 : 2;
  } else {
    // Wave 5: Skyscraper / Penthouse Lobby — packed with aggressive chasing Rottweilers!
    count = isChamp ? 6 : isContender ? 5 : 4;
  }

  const pack: Array<{
    palette: FighterPaletteId;
    name: string;
    offsetX: number;
    y: number;
  }> = [];
  for (let i = 0; i < count; i++) {
    const slot = ROTTWEILER_SLOTS[(waveIndex + i) % ROTTWEILER_SLOTS.length];
    pack.push({
      palette: 'rottweiler',
      name: slot.name,
      offsetX: slot.offsetX + i * (slot.offsetX >= 0 ? 16 : -14),
      y: slot.y,
    });
  }
  return pack;
}

function buildWaveRoster(
  pool: StreetFighterSpec[],
  count: number,
  shift = 0
): Array<{
  palette: FighterPaletteId;
  name: string;
  offsetX: number;
  y: number;
  isBoss?: boolean;
}> {
  const totalCount = Math.max(1, count);
  const result: Array<{
    palette: FighterPaletteId;
    name: string;
    offsetX: number;
    y: number;
    isBoss?: boolean;
  }> = [];

  for (let i = 0; i < totalCount; i++) {
    const spec = pool[(i + shift) % pool.length];
    const slot = WAVE_SPAWN_LAYOUT[i % WAVE_SPAWN_LAYOUT.length];
    result.push({
      palette: spec.palette,
      name: spec.name,
      offsetX: slot.offsetX,
      y: slot.y,
    });
  }
  return result;
}

function interleaveWaveExtras<T>(main: T[], extras: T[]): T[] {
  if (extras.length === 0) return main;
  const out = [...main];
  let insertAt = Math.min(2, out.length);
  for (const ex of extras) {
    out.splice(insertAt, 0, ex);
    insertAt = Math.min(insertAt + 3, out.length);
  }
  return out;
}

function createStageDefinitions(difficulty: Difficulty): StageDefinition[] {
  const isChamp = difficulty === 'CHAMPION';
  const isRookie = difficulty === 'ROOKIE';

  return NINE_ROUND_CONFIG.map((cfg, idx) => {
    const crewLen = STREET_CREW.length;
    const f0 = STREET_CREW[idx % crewLen];
    const f1 = STREET_CREW[(idx + 1) % crewLen];
    const f2 = STREET_CREW[(idx + 2) % crewLen];
    const added = ROUND_ADDED_FIGHTERS[idx] ?? ROUND_ADDED_FIGHTERS[0];
    const a0 = added[0];
    const a1 = added[1 % added.length];
    const a2 = added[2 % added.length];
    const a3 = added[3 % added.length];

    const a4 = added[4 % added.length];
    const a5 = added[5 % added.length];

    // Round-specific pool blends added characters & street crew
    // (Stage 6 highlights Carnival crew; Stage 7 street waves blend boxers, monkeys & street crew before the Suburban Rush!)
    const roundPool: StreetFighterSpec[] =
      idx === 5
        ? [a0, a1, a2, a3, a4, a5]
        : idx === 6
        ? [a0, a1, f0, a2, a3, a4, f1, a5]
        : [a0, f0, a1, f1, a2, f2];

    const isPopManGymStage = idx === 3;
    const isBackyardRing = idx === 6;
    const isLouisville = idx === 7;
    const isNycFinale = idx === 8;

    const stairsCrewPool: StreetFighterSpec[] = [a0, f0, f1, f2, a1, a2];
    const suburbanRushCount = isChamp ? 28 : isRookie ? 20 : 24;
    const suburbanRushEnemies = Array.from({ length: suburbanRushCount }, (_, i) => {
      const spec = SUBURBAN_RUSH_POOL[i % SUBURBAN_RUSH_POOL.length];
      const slot = SUBURBAN_PACK_LAYOUT[i % SUBURBAN_PACK_LAYOUT.length];
      return {
        palette: spec.palette,
        name: spec.name,
        offsetX: slot.offsetX,
        y: slot.y,
      };
    });
    const waves: StageDefinition['waves'] = isBackyardRing
      ? [
          // Wave 1: Street boxers, monkeys, brawlers & a neighborhood guard Rottweiler on the approach to Big G's block
          {
            triggerX: 85,
            lockCameraX: 0,
            spawned: false,
            cleared: false,
            enemies: interleaveWaveExtras(
              buildWaveRoster(roundPool, isChamp ? 7 : isRookie ? 4 : 5, 0),
              [{ palette: 'rottweiler', name: 'ROTTWEILER', offsetX: 306, y: 42 }]
            ),
          },
          // Wave 2: Street boxers & monkeys ambush mid-block
          {
            triggerX: 380,
            lockCameraX: 280,
            spawned: false,
            cleared: false,
            enemies: buildWaveRoster(roundPool, isChamp ? 8 : isRookie ? 5 : 6, 1),
          },
          // Wave 3: Heavy street & monkey brawl + second neighborhood Rottweiler heading toward Big G's backyard gate
          {
            triggerX: 660,
            lockCameraX: 560,
            spawned: false,
            cleared: false,
            enemies: interleaveWaveExtras(
              buildWaveRoster(roundPool, isChamp ? 8 : isRookie ? 5 : 7, 2),
              [{ palette: 'rottweiler', name: 'GUARD ROTT', offsetX: -32, y: 48 }]
            ),
          },
          // Wave 4: Finale Suburban Rush right before Big G — fast 4-at-a-time one-punch KOs!
          {
            triggerX: 880,
            lockCameraX: 780,
            spawned: false,
            cleared: false,
            enemies: suburbanRushEnemies,
          },
        ]
      : isNycFinale
      ? [
          // Wave 1: Inside Subway Car 1 + chasing Rottweiler guard dogs
          {
            triggerX: 80,
            lockCameraX: 0,
            spawned: false,
            cleared: false,
            enemies: interleaveWaveExtras(
              buildWaveRoster(roundPool, isChamp ? 7 : isRookie ? 4 : 5, 0),
              buildRottweilerPack(0, difficulty)
            ),
          },
          // Wave 2: Inside Subway Car 2 + chasing Rottweiler guard dogs
          {
            triggerX: 330,
            lockCameraX: 200,
            spawned: false,
            cleared: false,
            enemies: interleaveWaveExtras(
              buildWaveRoster(roundPool, isChamp ? 8 : isRookie ? 5 : 6, 1),
              buildRottweilerPack(1, difficulty)
            ),
          },
          // Wave 3: NYC Subway Station platform + chasing Rottweiler guard dogs
          {
            triggerX: 600,
            lockCameraX: 480,
            spawned: false,
            cleared: false,
            enemies: interleaveWaveExtras(
              buildWaveRoster(roundPool, isChamp ? 8 : isRookie ? 5 : 7, 2),
              buildRottweilerPack(2, difficulty)
            ),
          },
          // Wave 4: Subway Exit Steps Going Up — street/subway men & Rottweilers blocking the stairs
          {
            triggerX: 960,
            lockCameraX: 840,
            spawned: false,
            cleared: false,
            enemies: interleaveWaveExtras(
              buildWaveRoster(stairsCrewPool, isChamp ? 8 : isRookie ? 5 : 7, 0),
              buildRottweilerPack(3, difficulty)
            ),
          },
          // Wave 5: Penthouse / Skyscraper Building Lobby — heavy guard pack of chasing & biting Rottweilers!
          {
            triggerX: 1380,
            lockCameraX: 1260,
            spawned: false,
            cleared: false,
            enemies: interleaveWaveExtras(
              buildWaveRoster(roundPool, isChamp ? 9 : isRookie ? 6 : 7, 3),
              buildRottweilerPack(4, difficulty)
            ),
          },
        ]
      : [
          // Wave 1: Opening crew + round-added fighters (scaled by difficulty)
          {
            triggerX: 85,
            lockCameraX: 0,
            spawned: false,
            cleared: false,
            enemies: interleaveWaveExtras(
              buildWaveRoster(roundPool, isChamp ? 7 : isRookie ? 4 : 5, 0),
              idx === 0 || idx === 1 || idx === 2
                ? buildStage1DogFighters(0, difficulty)
                : []
            ),
          },
          // Wave 2: Two-sided ambush with added round fighters (scaled by difficulty)
          {
            triggerX: 360,
            lockCameraX: 260,
            spawned: false,
            cleared: false,
            enemies: interleaveWaveExtras(
              buildWaveRoster(roundPool, isChamp ? 8 : isRookie ? 5 : 6, 1),
              idx === 0 || idx === 1 || idx === 2
                ? buildStage1DogFighters(1, difficulty)
                : []
            ),
          },
          // Wave 3: Heavy street/carnival brawl (scaled by difficulty)
          {
            triggerX: 660,
            lockCameraX: 560,
            spawned: false,
            cleared: false,
            enemies: interleaveWaveExtras(
              buildWaveRoster(roundPool, isChamp ? 8 : isRookie ? 5 : 7, 2),
              idx === 0 || idx === 1 || idx === 2
                ? buildStage1DogFighters(2, difficulty)
                : []
            ),
          },
          // Wave 4: Heavy surge right up to the tent / final block (scaled by difficulty)
          {
            triggerX: isPopManGymStage ? 880 : idx === 5 ? 860 : 960,
            lockCameraX: isPopManGymStage ? 780 : idx === 5 ? 760 : 860,
            spawned: false,
            cleared: false,
            enemies: interleaveWaveExtras(
              buildWaveRoster(roundPool, isChamp ? 9 : isRookie ? 6 : 7, 3),
              idx === 0 || idx === 1 || idx === 2
                ? buildStage1DogFighters(3, difficulty)
                : []
            ),
          },
        ];

    // Pre-boss wave:
    // - Round 4: dedicated 1-on-1 showdown vs Dragon right outside Pop-Man Gym before entering the gym!
    // - Round 6: dedicated 1-on-1 mini-boss showdown vs Clown Boxer on a tricycle right before The Gypsy King!
    // - Other rounds: pre-boss mob (Upper Skyscraper Hall on Round 9, etc.)
    if (isPopManGymStage) {
      waves.push({
        triggerX: 1055,
        lockCameraX: 950,
        spawned: false,
        cleared: false,
        enemies: [
          {
            palette: 'dragon',
            name: 'DRAGON',
            offsetX: 295,
            y: 44,
          },
        ],
      });
    } else if (idx === 2) {
      waves.push({
        triggerX: 1120,
        lockCameraX: 1020,
        spawned: false,
        cleared: false,
        enemies: [
          {
            palette: 'ghost',
            name: 'GHOST',
            offsetX: 295,
            y: 44,
          },
        ],
      });
    } else if (idx === 0) {
      waves.push({
        triggerX: 1120,
        lockCameraX: 1020,
        spawned: false,
        cleared: false,
        enemies: [
          {
            palette: 'mask_up',
            name: 'MASK UP',
            offsetX: 295,
            y: 44,
          },
        ],
      });
    } else if (idx === 4) {
      // Dedicated 2-on-1 Rush Twins sub-boss showdown right outside Club Sweet Science!
      waves.push({
        triggerX: 1110,
        lockCameraX: 1020,
        spawned: false,
        cleared: false,
        enemies: [
          {
            palette: 'twin_guard',
            name: 'RUSH TWIN I',
            offsetX: 282,
            y: 28,
          },
          {
            palette: 'twin_guard',
            name: 'RUSH TWIN II',
            offsetX: 312,
            y: 64,
          },
        ],
      });
    } else if (idx === 5) {
      // Dedicated 1-on-1 showdown vs Clown Boxer outside the Big-Top Tent in the carnival street before Gypsy King!
      waves.push({
        triggerX: 1015,
        lockCameraX: 915,
        spawned: false,
        cleared: false,
        enemies: [
          {
            palette: 'clown_boxer',
            name: 'CLOWN BOXER',
            offsetX: 295,
            y: 44,
          },
        ],
      });
    } else if (isLouisville) {
      waves.push({
        triggerX: 1120,
        lockCameraX: 980,
        spawned: false,
        cleared: false,
        enemies: [
          {
            palette: 'coach',
            name: 'COACH',
            offsetX: 295,
            y: 44,
          },
        ],
      });
    } else if (isNycFinale) {
      // Round 9 Hallway Sub-Boss right before stepping out to fight The Champ in the ring!
      waves.push({
        triggerX: 1540,
        lockCameraX: 1420,
        spawned: false,
        cleared: false,
        enemies: [
          {
            palette: 'white_tiger',
            name: 'WHITE TIGER',
            offsetX: 295,
            y: 44,
          },
        ],
      });
    } else if (!isBackyardRing && !isPopManGymStage && !isRookie) {
      waves.push({
        triggerX: isNycFinale ? 1580 : 1140,
        lockCameraX: isNycFinale ? 1460 : 1040,
        spawned: false,
        cleared: false,
        enemies: interleaveWaveExtras(
          buildWaveRoster(
            [a1, f2, a0, a2, f0, f1],
            isChamp ? 8 : isRookie ? 5 : 7,
            0
          ),
          idx === 0 || idx === 1 ? buildStage1DogFighters(4, difficulty) : []
        ),
      });
    }

    // Final Wave: Pure 1-on-1 Champion Boss Bout (nobody else in the scene!)
    const isSmokesGymStage = idx === 0;
    const isStoneHandsGymStage = idx === 1;
    const isHitmanGymStage = idx === 2;
    const isSweetScienceGymStage = idx === 4;
    waves.push({
      triggerX: isSmokesGymStage
        ? 1245
        : isStoneHandsGymStage
        ? 1245
        : isHitmanGymStage
        ? 1235
        : isPopManGymStage
        ? 1215
        : isSweetScienceGymStage
        ? 1225
        : idx === 5
        ? STAGE6_RING_LEFT
        : isBackyardRing
        ? 1020
        : isNycFinale
        ? 1735
        : isLouisville
        ? 1245
        : 1290,
      lockCameraX: isSmokesGymStage
        ? STAGE1_GYM_CAMERA_THRESHOLD + 20
        : isStoneHandsGymStage
        ? STAGE2_GYM_CAMERA_THRESHOLD + 20
        : isHitmanGymStage
        ? STAGE3_GYM_CAMERA_THRESHOLD + 30
        : isPopManGymStage
        ? STAGE4_GYM_CAMERA_THRESHOLD + 90
        : isSweetScienceGymStage
        ? STAGE5_GYM_CAMERA_THRESHOLD + 60
        : idx === 5
        ? STAGE6_RING_CENTER - 190
        : isBackyardRing
        ? 1000
        : isNycFinale
        ? STAGE8_PENTHOUSE_RING_CENTER - 190
        : isLouisville
        ? STAGE8_COLISEUM_CAMERA_THRESHOLD + 40
        : 1190,
      spawned: false,
      cleared: false,
      enemies: [
        {
          palette: cfg.championPalette,
          name: cfg.championName,
          offsetX: 295,
          y: 44,
          isBoss: true,
        },
      ],
    });

    return {
      stageNumber: idx + 1,
      title: cfg.title,
      championName: cfg.championName,
      championPalette: cfg.championPalette,
      length: isNycFinale
        ? 2340
        : isLouisville
        ? 1720
        : isSmokesGymStage ||
          isStoneHandsGymStage ||
          isHitmanGymStage ||
          isPopManGymStage ||
          isSweetScienceGymStage
        ? 1660
        : isBackyardRing
        ? 1480
        : 1580,
      skyTop: cfg.skyTop,
      skyMid: cfg.skyMid,
      skyTint: cfg.skyTint,
      waves,
    };
  });
}

export const MAX_UPGRADE_LEVEL = 3;

export const UPGRADE_CHOICES: UpgradeChoice[] = [
  {
    id: 'power',
    title: 'HEAVY TAPE WRAP',
    detail: '+10% Right Cross & Hook Power',
  },
  {
    id: 'stamina',
    title: 'ROADWORK CARDIO',
    detail: '+15 Max Stamina & Faster Dodge',
  },
  {
    id: 'health',
    title: 'IRON CHIN & POWER WATER',
    detail: '+45 Max HP & Full Recovery',
  },
];

export class BoxingGameEngine {
  public player: Fighter;
  public enemies: Fighter[] = [];
  public props: PropItem[] = [];
  public fireballs: FireballProjectile[] = [];
  public rideThroughClowns: RideThroughClown[] = [];
  public brickThrowers: BrickThrower[] = [];
  public bricks: BrickProjectile[] = [];
  public particles: Particle[] = [];
  public impactSprays: ImpactSpray[] = [];
  public floatingTexts: FloatingText[] = [];
  public stages: StageDefinition[] = [];
  public stageIndex = 0;
  public difficulty: Difficulty = 'CONTENDER';

  public cameraX = 0;
  public lockedCameraX: number | null = null;
  public time = 0;
  public hitstopTimer = 0;
  public shakeTimer = 0;
  public shakeMagnitude = 0;

  public score = 0;
  public comboCount = 0;
  public comboResetTimer = 0;
  public announcement: string | null = null;
  public announcementTimer = 0;
  public guardStartTime = -10;
  public lastActiveEnemy: Fighter | null = null;

  private nextId = 1;
  private lastLaneHeight = 132;
  private mode: GameMode = 'STORY';
  private vsConfig: VsMatchConfig | null = null;
  private upgradeLevels: Record<UpgradeChoice['id'], number> = {
    power: 0,
    stamina: 0,
    health: 0,
  };
  private baseStoryPower = 17;
  private onStageClear: () => void;
  private onVictory: () => void;
  private onGameOver: () => void;
  private onChampionDefeated?: (
    roundNumber: number,
    championPalette: ChampionPaletteId
  ) => void;
  private onSubBossDefeated?: (
    roundNumber: number,
    subBossPalette: FighterPaletteId
  ) => void;
  private onBoardPassed?: (stageNumber: number) => void;
  private bodyBlastUnlocked = true;
  private unlockedChampions: ChampionPaletteId[] = [];
  private equippedSuperPunch: SuperPunchId = 'underdog_cross';
  private superPunchUses: Record<SuperPunchId, number> =
    createInitialSuperPunchUses();
  private weaknessDamageByEnemyId: Map<string, number> = new Map();
  private heroSuperActiveId: SuperPunchId | null = null;
  private heroSuperStage = 0;
  private heroMultiHits: Array<{
    targetId: string;
    delay: number;
    facing: 1 | -1;
    damage: number;
    isFinalHit: boolean;
    totalDamage: number;
    label: string;
    knockdownOnFinal: boolean;
    launchVz: number;
    launchVx: number;
    shakeMag: number;
    sparkColor: string;
    secondaryColor: string;
    impactZ: number;
    isWeakness?: boolean;
    nonLethalFloorHp?: number;
  }> = [];
  private stageTransitionQueued = false;
  private stageTransitionTimer: number | null = null;
  private postFightAction:
    | 'stage_clear'
    | 'victory'
    | 'game_over'
    | 'sub_boss_next'
    | null = null;
  private postFightElapsed = 0;
  private readonly postFightDuration = 3.0;
  private activePostFightDuration = 3.0;
  private activePostFightFadeDuration = 1.15;
  private screenFadeAlpha = 0;
  private screenFadeHoldBlack = false;
  private screenFadeInTimer = 0;
  private readonly screenFadeInDuration = 0.65;
  private gameOverTriggered = false;
  private enteredSmokesGym = false;
  private enteredStoneHandsGym = false;
  private enteredHitmanGym = false;
  private enteredPopManGym = false;
  private enteredSweetScienceGym = false;
  private enteredCarnivalTent = false;
  private enteredPenthouseRing = false;
  private enteredChampRooftop = false;

  private isStage9ChampRooftopActive(): boolean {
    const stage = this.stages[this.stageIndex];
    if (!stage || stage.stageNumber !== 9) return false;
    if (this.mode === 'VS') {
      const pPal = this.player.palette;
      const oPal = this.vsConfig?.opponentPalette;
      const isWhiteTigerOnlyVs =
        (pPal === 'white_tiger' || oPal === 'white_tiger') &&
        pPal !== 'champ_champ' &&
        oPal !== 'champ_champ';
      return this.enteredPenthouseRing && !isWhiteTigerOnlyVs;
    }
    return this.enteredPenthouseRing && this.enteredChampRooftop;
  }
  private tapeDropsThisRound = 0;
  private waterDropsThisStage = 0;
  private ringTapeTossCheckedRound = 0;
  private ringTapeTossTimer = 0;
  private ringTapeTossPending = false;
  private rookieWeaknessTapeTimer = 0;
  private rideThroughSpawnTimer = 2.6;
  private brickThrowerSpawnTimer = 3.2;
  private ghostMultiHits: Array<{
    delay: number;
    facing: 1 | -1;
    damage: number;
    blocked: boolean;
    isFinalHit: boolean;
    totalDamage: number;
    label?: string;
    knockdownOnFinal?: boolean;
    heavySound?: boolean;
    sparkColor?: string;
  }> = [];
  private stage8ZoneReached = 0;
  private cutscene: CutsceneSnapshot | null = null;
  private cutsceneTimer = 0;
  private enteredLouisvilleRing = false;
  private stage7RingCutscenePlayed = false;
  private bigGBackyardCutscenePlayed = false;
  private ghostCutscenePlayed = false;
  private dragonCutscenePlayed = false;
  private ghostOpeningBrickPending = false;
  private ghostOpeningBrickTimer = 0;
  private rushTwinsCutscenePlayed = false;
  private clownBoxerCutscenePlayed = false;
  private gypsyKingCutscenePlayed = false;
  private subwayStationCutscenePlayed = false;
  private subwayStairsCutscenePlayed = false;
  private champTowerEntranceCutscenePlayed = false;
  private whiteTigerCutscenePlayed = false;
  private champPenthouseCutscenePlayed = false;
  private bigGSteppedIn = false;
  private duelOrbitDir: 1 | -1 = 1;
  private duelOrbitTimer = 0;
  private duelOrbitSwitchTimer = 2.4;
  private playerConsecutiveHookCount = 0;
  private playerHookSpamDecayTimer = 0;
  private inputBuffer = {
    light: 0,
    hook: 0,
    straight: 0,
    bodyBlast: 0,
    dodge: 0,
  };
  private clearInputBuffer(): void {
    this.inputBuffer.light = 0;
    this.inputBuffer.hook = 0;
    this.inputBuffer.straight = 0;
    this.inputBuffer.bodyBlast = 0;
    this.inputBuffer.dodge = 0;
  }
  // Best 2-of-3 Knockout bout state for all Sub-Boss and Champion fights (Story + VS)
  private twinAirJuggleTimer = 0;
  private twinSoloEnragedAnnounced = false;
  private boutActive = false;
  private boutRound = 1;
  private playerBoutWins = 0;
  private enemyBoutWins = 0;
  private boutReset: {
    loser: 'player' | 'enemy';
    phase:
      | 'winner_to_corner'
      | 'loser_to_corner'
      | 'refill_health'
      | 'round_announce';
    timer: number;
    winnerCornerX: number;
    loserCornerX: number;
    cornerY: number;
    refillStartPlayerHp: number;
    refillStartEnemyHp: number;
    refillChimed: boolean;
  } | null = null;
  // Smooth fade-out to black before entering a Sub-Boss, Champion Boss, or Zone Cutscene
  private preSubBossFade: {
    kind: 'sub_boss' | 'boss_wave' | 'cutscene';
    waveIndex?: number;
    cutscene?: CutsceneSnapshot;
    timer: number;
    duration: number;
    holdDuration: number;
  } | null = null;
  private readyFadeWaveIndex: number | null = null;
  // Cinematic Slow-Motion Final Knock Out (power punch KO on the deciding 2nd knockdown in Sub-Boss & Champion bouts)
  private finalKoSlowMo: {
    loser: 'player' | 'enemy';
    dir: number;
    elapsed: number;
    slideDuration: number;
    settled: boolean;
    postDropTimer: number;
    dustTimer: number;
    trailTimer: number;
    trail: Array<{ x: number; y: number; facing: 1 | -1; pose: FighterPose; alpha: number }>;
  } | null = null;
  // Continuous wave reinforcement queue: strictly caps on-screen enemies to 3-4 at once
  // while streaming the rest of each wave in until the level's full enemy count is defeated.
  private pendingWaveSpawns: Array<{
    waveIndex: number;
    def: WaveDefinition['enemies'][number];
    isPopManRingBossWave: boolean;
    isCarnivalRingWave: boolean;
    isBackyardBossWave: boolean;
    isPenthouseBossWave: boolean;
    spawnMinY: number;
    spawnMaxY: number;
  }> = [];
  private waveReinforceTimer = 0;
  private currentWaveOnScreenCap = 4;

  private resetSuperPunchUses(): void {
    this.superPunchUses = createInitialSuperPunchUses();
    this.weaknessDamageByEnemyId.clear();
  }

  private resetBoutState(active = false): void {
    this.boutActive = active;
    this.boutRound = 1;
    this.playerBoutWins = 0;
    this.enemyBoutWins = 0;
    this.boutReset = null;
    this.finalKoSlowMo = null;
    this.resetSuperPunchUses();
  }

  private clearStageTransitionTimer(): void {
    if (this.stageTransitionTimer !== null) {
      clearTimeout(this.stageTransitionTimer);
      this.stageTransitionTimer = null;
    }
  }

  private resetPostFightFade(fadeIn = false): void {
    this.clearStageTransitionTimer();
    this.postFightAction = null;
    this.postFightElapsed = 0;
    this.activePostFightDuration = this.postFightDuration;
    this.activePostFightFadeDuration = 1.15;
    this.screenFadeHoldBlack = false;
    if (fadeIn) {
      this.screenFadeAlpha = 1;
      this.screenFadeInTimer = this.screenFadeInDuration;
    } else {
      this.screenFadeAlpha = 0;
      this.screenFadeInTimer = 0;
    }
  }

  private beginPostFightTransition(
    action: 'stage_clear' | 'victory' | 'game_over' | 'sub_boss_next',
    duration = this.postFightDuration,
    fadeDuration = 1.15
  ): void {
    this.clearStageTransitionTimer();
    this.hitstopTimer = 0;
    this.postFightAction = action;
    this.postFightElapsed = 0;
    this.activePostFightDuration = Math.max(fadeDuration, duration);
    this.activePostFightFadeDuration = Math.max(0.4, fadeDuration);
    this.screenFadeAlpha = 0;
    this.screenFadeHoldBlack = false;
    this.screenFadeInTimer = 0;
  }

  private updatePostFightFade(dt: number): void {
    if (this.postFightAction !== null) {
      this.postFightElapsed += dt;
      const fadeLen = this.activePostFightFadeDuration;
      const fadeStart = Math.max(0, this.activePostFightDuration - fadeLen);
      if (this.postFightElapsed > fadeStart) {
        const raw = Math.min(1, (this.postFightElapsed - fadeStart) / fadeLen);
        // Smoothstep ease so every fight fades out gently to black
        this.screenFadeAlpha = raw * raw * (3 - 2 * raw);
      } else {
        this.screenFadeAlpha = 0;
      }
      if (this.postFightElapsed >= this.activePostFightDuration) {
        const action = this.postFightAction;
        this.postFightAction = null;
        this.postFightElapsed = 0;
        if (action === 'stage_clear') {
          this.screenFadeAlpha = 1;
          this.screenFadeHoldBlack = true;
          this.onStageClear();
        } else if (action === 'victory') {
          this.screenFadeAlpha = 1;
          this.screenFadeHoldBlack = true;
          arcadeAudio.stopMusic();
          this.onVictory();
        } else if (action === 'game_over') {
          this.screenFadeAlpha = 1;
          this.screenFadeHoldBlack = true;
          arcadeAudio.stopMusic();
          this.onGameOver();
        } else if (action === 'sub_boss_next') {
          this.enemies = [];
          this.lastActiveEnemy = null;
          this.resetBoutState(false);
          this.player.hp = this.player.maxHp;
          this.player.stamina = this.player.maxStamina;
          this.player.dizzyTimer = 0;
          this.player.dizzyCooldown = 0;
          const stage = this.stages[this.stageIndex];
          if (stage?.stageNumber === 6 && this.enteredCarnivalTent) {
            // Stay right inside the same Carnival Tent Boxing Ring for Gypsy King!
            this.player.x = STAGE6_RING_LEFT + 56;
            this.player.y = Math.round(this.lastLaneHeight * 0.54);
            this.player.facing = 1;
            this.player.state = 'idle';
            this.player.vx = 0;
            this.player.vy = 0;
            this.screenFadeAlpha = 1;
            this.screenFadeInTimer = this.screenFadeInDuration;
            this.showAnnouncement('NEXT UP · GYPSY KING!', 2.2);
          } else if (stage?.stageNumber === 3 && !this.enteredHitmanGym) {
            // Ghost defeated outside — advance right into Hitman's Gym to face Hitman!
            this.lockedCameraX = null;
            this.player.x = Math.min(this.player.x, 1170);
            this.player.facing = 1;
            this.player.state = 'idle';
            this.player.vx = 0;
            this.player.vy = 0;
            this.screenFadeAlpha = 1;
            this.screenFadeInTimer = this.screenFadeInDuration;
            this.showAnnouncement(
              "ENTER HITMAN'S GYM · HITMAN AWAITS!",
              2.5
            );
          } else if (stage?.stageNumber === 4 && !this.enteredPopManGym) {
            // Dragon defeated outside — advance right into Pop-Man Gym to face Pop-Man!
            this.lockedCameraX = null;
            this.player.x = Math.min(this.player.x, 1140);
            this.player.facing = 1;
            this.player.state = 'idle';
            this.player.vx = 0;
            this.player.vy = 0;
            this.screenFadeAlpha = 1;
            this.screenFadeInTimer = this.screenFadeInDuration;
            this.showAnnouncement(
              'ENTER POP-MAN GYM · POP-MAN AWAITS!',
              2.5
            );
          } else if (stage?.stageNumber === 5 && !this.enteredSweetScienceGym) {
            // Twin Security Guards defeated outside — advance right into Club Sweet Science to face Sweet Science!
            this.lockedCameraX = null;
            this.player.x = Math.min(this.player.x, 1140);
            this.player.facing = 1;
            this.player.state = 'idle';
            this.player.vx = 0;
            this.player.vy = 0;
            this.screenFadeAlpha = 1;
            this.screenFadeInTimer = this.screenFadeInDuration;
            this.showAnnouncement(
              'ENTER CLUB SWEET SCIENCE · SWEET SCIENCE AWAITS!',
              2.5
            );
          } else if (stage?.stageNumber === 6 && !this.enteredCarnivalTent) {
            // Clown Boxer defeated outside — advance right into the Carnival Big-Top Tent to face Gypsy King!
            this.lockedCameraX = null;
            this.player.x = Math.min(this.player.x, 1020);
            this.player.facing = 1;
            this.player.state = 'idle';
            this.player.vx = 0;
            this.player.vy = 0;
            this.screenFadeAlpha = 1;
            this.screenFadeInTimer = this.screenFadeInDuration;
            this.showAnnouncement(
              'ENTER THE BIG TOP · GYPSY KING AWAITS!',
              2.5
            );
          } else if (stage?.stageNumber === 8 && !this.enteredLouisvilleRing) {
            // Coach defeated outside — advance right into the Open-Top Coliseum to face The Greatest!
            this.lockedCameraX = null;
            this.player.x = Math.min(this.player.x, 1140);
            this.player.facing = 1;
            this.player.state = 'idle';
            this.player.vx = 0;
            this.player.vy = 0;
            this.screenFadeAlpha = 1;
            this.screenFadeInTimer = this.screenFadeInDuration;
            this.showAnnouncement(
              'ENTER THE COLISEUM · THE GREATEST AWAITS!',
              2.5
            );
          } else if (
            stage?.stageNumber === 9 &&
            this.enteredPenthouseRing &&
            !this.enteredChampRooftop
          ) {
            // White Tiger defeated inside the penthouse ring — head up to the Rooftop to face The Champ!
            preloadStageBackground(9, 'arena');
            this.enteredChampRooftop = true;
            this.player.x = STAGE8_PENTHOUSE_RING_LEFT + 48;
            this.player.y = Math.round(this.lastLaneHeight * 0.52);
            this.player.facing = 1;
            this.player.state = 'idle';
            this.player.vx = 0;
            this.player.vy = 0;
            this.screenFadeAlpha = 1;
            this.screenFadeInTimer = this.screenFadeInDuration;
            this.showAnnouncement('HEADING TO THE ROOFTOP · THE CHAMP AWAITS!', 2.4);
          } else {
            this.lockedCameraX = null;
            this.player.state = 'idle';
            this.player.vx = 0;
            this.player.vy = 0;
            this.screenFadeAlpha = 1;
            this.screenFadeInTimer = this.screenFadeInDuration;
            this.showAnnouncement('ADVANCE TO THE CHAMPION!', 2.2);
          }
        }
      }
      return;
    }
    if (this.screenFadeHoldBlack || this.cutscene !== null) {
      this.screenFadeAlpha = 1;
      return;
    }
    if (this.screenFadeInTimer > 0) {
      this.screenFadeInTimer = Math.max(0, this.screenFadeInTimer - dt);
      const raw =
        this.screenFadeInDuration > 0
          ? this.screenFadeInTimer / this.screenFadeInDuration
          : 0;
      this.screenFadeAlpha = raw * raw * (3 - 2 * raw);
    } else if (this.screenFadeAlpha !== 0) {
      this.screenFadeAlpha = 0;
    }
  }

  public dispose(): void {
    this.clearStageTransitionTimer();
  }

  constructor(callbacks: {
    onStageClear: () => void;
    onVictory: () => void;
    onGameOver: () => void;
    onChampionDefeated?: (
      roundNumber: number,
      championPalette: ChampionPaletteId
    ) => void;
    onSubBossDefeated?: (
      roundNumber: number,
      subBossPalette: FighterPaletteId
    ) => void;
    onBoardPassed?: (stageNumber: number) => void;
  }) {
    this.onStageClear = callbacks.onStageClear;
    this.onVictory = callbacks.onVictory;
    this.onGameOver = callbacks.onGameOver;
    this.onChampionDefeated = callbacks.onChampionDefeated;
    this.onSubBossDefeated = callbacks.onSubBossDefeated;
    this.onBoardPassed = callbacks.onBoardPassed;
    ensureImpactSpraySpritesLoaded();
    this.player = this.createPlayer();
    this.resetRun('CONTENDER');
  }

  private createPlayer(): Fighter {
    return {
      id: 'hero',
      name: 'UNDER DOG',
      isPlayer: true,
      isBoss: false,
      palette: 'hero',
      x: 68,
      y: 40,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      facing: 1,
      hp: 195,
      maxHp: 195,
      stamina: 100,
      maxStamina: 100,
      powerMeter: 40,
      power: 17,
      speed: 94,
      state: 'idle',
      attackKind: null,
      comboStep: 0,
      comboWindowTimer: 0,
      stateTimer: 0,
      animTimer: 0,
      hasHitThisSwing: false,
      invulnTimer: 0,
      flashTimer: 0,
      aiCooldown: 0,
      aiActionTimer: 0,
      aiStrafeDir: 1,
      aiRetreatTimer: 0,
      knockdownsLeft: 0,
    };
  }

  public setBodyBlastUnlocked(unlocked: boolean): void {
    this.bodyBlastUnlocked = unlocked;
  }

  public setUnlockedChampions(champions: ChampionPaletteId[]): void {
    this.unlockedChampions = [...champions];
    const unlockedIds = getUnlockedSuperPunches(this.unlockedChampions).map(
      (sp) => sp.id
    );
    if (!unlockedIds.includes(this.equippedSuperPunch)) {
      this.equippedSuperPunch = 'underdog_cross';
    }
  }

  public setEquippedSuperPunch(id: SuperPunchId, announce = false): void {
    const unlocked = getUnlockedSuperPunches(this.unlockedChampions);
    const match = unlocked.find((sp) => sp.id === id);
    if (!match) return;
    this.equippedSuperPunch = match.id;
    if (announce) {
      const idx = unlocked.findIndex((sp) => sp.id === match.id);
      this.showAnnouncement(
        `SUPER: ${match.name} (${idx + 1}/${unlocked.length})`,
        1.4
      );
    }
  }

  public cycleSuperPunch(): SuperPunchId {
    if (this.player.palette !== 'hero') return this.equippedSuperPunch;
    const unlocked = getUnlockedSuperPunches(this.unlockedChampions);
    if (unlocked.length <= 1) {
      arcadeAudio.playPickup();
      this.showAnnouncement('BEAT CHAMPIONS TO UNLOCK MORE SUPERS!', 1.8);
      return this.equippedSuperPunch;
    }
    const next = getNextUnlockedSuperPunch(
      this.equippedSuperPunch,
      this.unlockedChampions
    );
    this.equippedSuperPunch = next.id;
    const nextIdx = unlocked.findIndex((sp) => sp.id === next.id);
    const usesLeft = this.superPunchUses[next.id] ?? next.maxUsesPerRound;
    const usesLabel = next.unlimitedUses
      ? '∞'
      : `${usesLeft}/${next.maxUsesPerRound}`;
    arcadeAudio.playPickup();
    this.showAnnouncement(
      `SUPER: ${next.name} (${usesLabel}) · ${
        nextIdx + 1
      }/${unlocked.length}`,
      1.35
    );
    return next.id;
  }

  private getActiveHeroSuperSpec(): SuperPunchSpec | null {
    if (this.player.palette !== 'hero') return null;
    return getSuperPunchSpec(this.equippedSuperPunch);
  }

  private isHeroSmokeDucking(): boolean {
    const p = this.player;
    return (
      p.palette === 'hero' &&
      p.state === 'attack' &&
      (p.attackKind === 'straight' || p.attackKind === 'super_straight') &&
      this.heroSuperActiveId === 'smoke_hook'
    );
  }

  public resetRun(
    difficulty: Difficulty,
    laneHeight?: number,
    startRound = 1,
    vsConfig: VsMatchConfig | null = null,
    bodyBlastUnlocked?: boolean,
    initialUpgradeLevels?: Partial<Record<UpgradeChoice['id'], number>>
  ): void {
    if (typeof bodyBlastUnlocked === 'boolean') {
      this.bodyBlastUnlocked = bodyBlastUnlocked;
    }
    if (laneHeight && laneHeight > 40) {
      this.lastLaneHeight = laneHeight;
    }
    this.difficulty = difficulty;
    this.stages = createStageDefinitions(difficulty);
    this.mode = vsConfig ? 'VS' : 'STORY';
    this.vsConfig = vsConfig;
    const requestedRound = vsConfig ? vsConfig.arenaRound : startRound;
    const startIdx = Math.max(
      0,
      Math.min(this.stages.length - 1, Math.floor(requestedRound) - 1)
    );
    this.stageIndex = startIdx;
    this.score = 0;
    this.comboCount = 0;
    this.comboResetTimer = 0;
    this.playerConsecutiveHookCount = 0;
    this.playerHookSpamDecayTimer = 0;
    this.player = this.createPlayer();
    const clampUpgrade = (val: unknown): number =>
      typeof val === 'number' && Number.isFinite(val)
        ? Math.max(0, Math.min(MAX_UPGRADE_LEVEL, Math.floor(val)))
        : 0;
    this.upgradeLevels = vsConfig
      ? { power: 0, stamina: 0, health: 0 }
      : {
          power: clampUpgrade(initialUpgradeLevels?.power),
          stamina: clampUpgrade(initialUpgradeLevels?.stamina),
          health: clampUpgrade(initialUpgradeLevels?.health),
        };
    const basePlayerMaxHp =
      difficulty === 'ROOKIE' ? 160 : difficulty === 'CONTENDER' ? 120 : 105;
    if (difficulty === 'ROOKIE') {
      this.player.power = 20;
    } else if (difficulty === 'CONTENDER') {
      this.player.power = 17;
    } else if (difficulty === 'CHAMPION') {
      this.player.power = 16;
    }

    if (vsConfig) {
      const pSpec = getVsFighterSpec(vsConfig.playerPalette);
      this.player.palette = vsConfig.playerPalette;
      this.player.name = vsConfig.playerName;
      // +100% durability boost for longer 1-on-1 Versus prizefights
      this.player.maxHp = Math.round(basePlayerMaxHp * 3.5 * pSpec.hpMult);
      this.player.hp = this.player.maxHp;
      this.player.power = Math.round(this.player.power * 1.08 * pSpec.powerMult);
      this.player.speed = Math.round(this.player.speed * pSpec.speedMult);
      this.setupVsArena(startIdx, vsConfig);
      return;
    }

    // +100% durability boost for Under Dog in Story Mode for longer prizefight rounds
    this.player.maxHp = Math.round(basePlayerMaxHp * 4.3);
    this.player.hp = this.player.maxHp;
    this.baseStoryPower = this.player.power;

    // Apply Under Dog's persisted Story Mode upgrades (Heavy Tape Wrap, Roadwork Cardio, Iron Chin)
    if (this.upgradeLevels.power > 0) {
      this.player.power = Math.round(
        this.baseStoryPower * (1 + this.upgradeLevels.power * 0.1)
      );
    }
    if (this.upgradeLevels.stamina > 0) {
      this.player.maxStamina += this.upgradeLevels.stamina * 15;
      this.player.stamina = this.player.maxStamina;
      this.player.speed += this.upgradeLevels.stamina * 4;
    }
    if (this.upgradeLevels.health > 0) {
      this.player.maxHp += this.upgradeLevels.health * 45;
      this.player.hp = this.player.maxHp;
    }

    this.setupStage(startIdx);
  }

  private setupVsArena(idx: number, vsConfig: VsMatchConfig): void {
    this.stageIndex = idx;
    const stage = this.stages[idx];
    const stageNum = stage.stageNumber;
    const isStreetSubBoss = isVsStreetSubBossMatch(vsConfig);
    const arenaCamX = isStreetSubBoss
      ? stageNum === 1
        ? 1020
        : stageNum === 2
        ? 960
        : stageNum === 3
        ? 1020
        : stageNum === 4
        ? 950
        : stageNum === 5
        ? 1020
        : stageNum === 6
        ? 915
        : stageNum === 8
        ? 980
        : 260
      : stageNum === 1
      ? STAGE1_RING_CENTER - 190
      : stageNum === 2
      ? STAGE2_RING_CENTER - 190
      : stageNum === 3
      ? STAGE3_RING_CENTER - 190
      : stageNum === 4
      ? STAGE4_GYM_CAMERA_THRESHOLD + 90
      : stageNum === 5
      ? STAGE5_RING_CENTER - 190
      : stageNum === 6
      ? STAGE6_RING_CENTER - 190
      : stageNum === 7
      ? STAGE7_BACKYARD_CAMERA_THRESHOLD + 60
      : stageNum === 8
      ? Math.max(STAGE8_COLISEUM_CAMERA_THRESHOLD, STAGE7_RING_CENTER - 190)
      : stageNum === 9
      ? STAGE8_PENTHOUSE_RING_CENTER - 190
      : 260;

    this.cameraX = arenaCamX;
    this.lockedCameraX = isStreetSubBoss
      ? arenaCamX
      : stageNum === 1 ||
        stageNum === 2 ||
        stageNum === 3 ||
        stageNum === 4 ||
        stageNum === 5 ||
        stageNum === 6 ||
        stageNum === 7 ||
        stageNum === 8 ||
        stageNum === 9
      ? null
      : arenaCamX;
    this.enemies = [];
    this.pendingWaveSpawns = [];
    this.waveReinforceTimer = 0;
    this.props = [];
    this.fireballs = [];
    this.rideThroughClowns = [];
    this.rideThroughSpawnTimer = 99;
    this.brickThrowers = [];
    this.bricks = [];
    this.brickThrowerSpawnTimer = 99;
    this.particles = [];
    this.impactSprays = [];
    this.floatingTexts = [];
    this.lastActiveEnemy = null;
    this.twinAirJuggleTimer = 0;
    this.twinSoloEnragedAnnounced = false;
    this.resetPostFightFade(true);
    const isVsTwinGuardOpp = vsConfig.opponentPalette === 'twin_guard';
    this.resetBoutState(!isVsTwinGuardOpp);
    this.preSubBossFade = null;
    this.readyFadeWaveIndex = null;
    this.stageTransitionQueued = false;
    this.gameOverTriggered = false;
    this.enteredSmokesGym = !isStreetSubBoss && stageNum === 1;
    this.enteredStoneHandsGym = !isStreetSubBoss && stageNum === 2;
    preloadStageBackground(stageNum, isStreetSubBoss ? 'street' : 'arena');
    preloadVsFighters(vsConfig.playerPalette, vsConfig.opponentPalette);
    this.enteredHitmanGym = !isStreetSubBoss && stageNum === 3;
    this.enteredPopManGym = !isStreetSubBoss && stageNum === 4;
    this.enteredSweetScienceGym = !isStreetSubBoss && stageNum === 5;
    this.enteredCarnivalTent = !isStreetSubBoss && stageNum === 6;
    this.enteredPenthouseRing = !isStreetSubBoss && stageNum === 9;
    const isWhiteTigerOnlyVs =
      (vsConfig.playerPalette === 'white_tiger' ||
        vsConfig.opponentPalette === 'white_tiger') &&
      vsConfig.playerPalette !== 'champ_champ' &&
      vsConfig.opponentPalette !== 'champ_champ';
    this.enteredChampRooftop =
      this.enteredPenthouseRing && !isWhiteTigerOnlyVs;
    this.stage8ZoneReached = !isStreetSubBoss && stageNum === 9 ? 4 : 0;
    this.cutscene = null;
    this.cutsceneTimer = 0;
    this.enteredLouisvilleRing = !isStreetSubBoss && stageNum === 8;
    // Story Mode pre-fight cutscenes are never played in Versus Mode
    this.stage7RingCutscenePlayed = true;
    this.bigGBackyardCutscenePlayed = true;
    this.ghostCutscenePlayed = true;
    this.dragonCutscenePlayed = true;
    this.ghostOpeningBrickPending = false;
    this.ghostOpeningBrickTimer = 0;
    this.rushTwinsCutscenePlayed = true;
    this.clownBoxerCutscenePlayed = true;
    this.gypsyKingCutscenePlayed = true;
    this.subwayStationCutscenePlayed = true;
    this.subwayStairsCutscenePlayed = true;
    this.champTowerEntranceCutscenePlayed = true;
    this.whiteTigerCutscenePlayed = true;
    this.champPenthouseCutscenePlayed = true;
    this.bigGSteppedIn = true;

    for (const wave of stage.waves) {
      wave.spawned = true;
      wave.cleared = true;
    }

    const laneY = Math.round(this.lastLaneHeight * 0.54);
    this.player.x = isStreetSubBoss
      ? arenaCamX + 56
      : stageNum === 1
      ? STAGE1_RING_LEFT + 38
      : stageNum === 2
      ? STAGE2_RING_LEFT + 44
      : stageNum === 3
      ? STAGE3_RING_LEFT + 48
      : stageNum === 4
      ? STAGE4_RING_LEFT + 52
      : stageNum === 5
      ? STAGE5_RING_LEFT + 56
      : stageNum === 6
      ? STAGE6_RING_LEFT + 56
      : stageNum === 7
      ? STAGE7_BACKYARD_RING_LEFT + 54
      : stageNum === 8
      ? STAGE7_RING_LEFT + 66
      : stageNum === 9
      ? STAGE8_PENTHOUSE_RING_LEFT + 52
      : arenaCamX + 86;
    this.player.y =
      !isStreetSubBoss && stageNum === 5
        ? Math.round(this.lastLaneHeight * 0.48)
        : laneY;
    this.player.z = 0;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.vz = 0;
    this.player.facing = 1;
    this.player.state = 'idle';
    this.player.stamina = this.player.maxStamina;
    this.player.powerMeter = 40;
    this.resetSuperPunchUses();

    const oppX = isStreetSubBoss
      ? arenaCamX + 252
      : stageNum === 1
      ? STAGE1_RING_RIGHT - 38
      : stageNum === 2
      ? STAGE2_RING_RIGHT - 44
      : stageNum === 3
      ? STAGE3_RING_RIGHT - 48
      : stageNum === 4
      ? STAGE4_RING_RIGHT - 52
      : stageNum === 5
      ? STAGE5_RING_RIGHT - 56
      : stageNum === 6
      ? STAGE6_RING_RIGHT - 56
      : stageNum === 7
      ? STAGE7_BACKYARD_RING_RIGHT - 54
      : stageNum === 8
      ? STAGE7_RING_RIGHT - 66
      : stageNum === 9
      ? STAGE8_PENTHOUSE_RING_RIGHT - 52
      : arenaCamX + 210;
    const oppSpec = getVsFighterSpec(vsConfig.opponentPalette);
    const diffHpScale =
      this.difficulty === 'CHAMPION'
        ? 1.25
        : this.difficulty === 'CONTENDER'
        ? 1.08
        : 0.9;
    if (vsConfig.opponentPalette === 'twin_guard') {
      // Spawn BOTH Rush Twins outside Club Sweet Science (+25% durability each: 0.55 -> 0.6875)
      const twinDefs = [
        { name: 'RUSH TWIN I', x: oppX - 18, y: Math.max(14, this.player.y - 18), cd: 0.55 },
        { name: 'RUSH TWIN II', x: oppX + 10, y: Math.min(this.lastLaneHeight - 10, this.player.y + 20), cd: 0.72 },
      ];
      for (const td of twinDefs) {
        const twinOpp = this.spawnEnemy('twin_guard', td.name, td.x, td.y, false);
        twinOpp.maxHp = Math.round(430 * diffHpScale * oppSpec.hpMult * 0.6875);
        twinOpp.hp = twinOpp.maxHp;
        twinOpp.knockdownsLeft = 0;
        twinOpp.aiCooldown = td.cd;
        twinOpp.facing = -1;
        this.enemies.push(twinOpp);
        this.lastActiveEnemy = twinOpp;
      }
    } else {
      const opp = this.spawnEnemy(
        vsConfig.opponentPalette,
        vsConfig.opponentName,
        oppX,
        this.player.y,
        true
      );
      // +100% durability boost for Champions & Sub-Bosses in Versus Mode
      opp.maxHp = Math.round(430 * diffHpScale * oppSpec.hpMult);
      opp.hp = opp.maxHp;
      opp.knockdownsLeft = 0;
      opp.aiCooldown = 0.72;
      this.enemies.push(opp);
      this.lastActiveEnemy = opp;
    }
    this.duelOrbitDir = Math.random() < 0.5 ? 1 : -1;
    this.duelOrbitTimer = 1.15;
    this.duelOrbitSwitchTimer = 2.2 + Math.random() * 1.4;

    this.showAnnouncement(
      vsConfig.opponentPalette === 'twin_guard'
        ? `${vsConfig.playerName} VS THE RUSH TWINS!`
        : `ROUND 1 · ${vsConfig.playerName} VS ${vsConfig.opponentName}!`,
      2.4
    );
    arcadeAudio.playBell();
  }

  public setupStage(idx: number): void {
    this.stageIndex = idx;
    this.cameraX = 0;
    this.lockedCameraX = null;
    this.enemies = [];
    this.pendingWaveSpawns = [];
    this.waveReinforceTimer = 0;
    this.fireballs = [];
    this.rideThroughClowns = [];
    this.rideThroughSpawnTimer = idx === 5 ? 0.5 : 99;
    this.brickThrowers = [];
    this.bricks = [];
    this.ghostMultiHits = [];
    this.heroMultiHits = [];
    this.clearInputBuffer();
    this.heroSuperActiveId = null;
    this.heroSuperStage = 0;
    this.brickThrowerSpawnTimer = idx === 0 ? 3.2 : idx === 2 ? 0.65 : 99;
    this.particles = [];
    this.impactSprays = [];
    this.floatingTexts = [];
    this.lastActiveEnemy = null;
    this.twinAirJuggleTimer = 0;
    this.twinSoloEnragedAnnounced = false;
    this.resetPostFightFade(true);
    this.resetBoutState(false);
    this.preSubBossFade = null;
    this.readyFadeWaveIndex = null;
    this.stageTransitionQueued = false;
    this.gameOverTriggered = false;
    this.enteredSmokesGym = false;
    this.enteredStoneHandsGym = false;
    this.enteredHitmanGym = false;
    this.enteredPopManGym = false;
    this.enteredSweetScienceGym = false;
    this.enteredCarnivalTent = false;
    this.enteredPenthouseRing = false;
    this.enteredChampRooftop = false;
    this.stage8ZoneReached = 0;
    this.cutscene = null;
    this.cutsceneTimer = 0;
    this.enteredLouisvilleRing = false;
    this.stage7RingCutscenePlayed = false;
    this.bigGBackyardCutscenePlayed = false;
    this.ghostCutscenePlayed = false;
    this.dragonCutscenePlayed = false;
    this.ghostOpeningBrickPending = false;
    this.ghostOpeningBrickTimer = 0;
    this.rushTwinsCutscenePlayed = false;
    this.clownBoxerCutscenePlayed = false;
    this.gypsyKingCutscenePlayed = false;
    this.subwayStationCutscenePlayed = false;
    this.subwayStairsCutscenePlayed = false;
    this.champTowerEntranceCutscenePlayed = false;
    this.whiteTigerCutscenePlayed = false;
    this.champPenthouseCutscenePlayed = false;
    this.bigGSteppedIn = false;

    const isBackyardStage = idx === 6;
    const isNycStage = idx === 8;

    this.player.x = 68;
    this.player.y = Math.round(this.lastLaneHeight * 0.52);
    this.player.z = 0;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.vz = 0;
    this.player.facing = 1;
    this.player.state = 'idle';
    this.player.stamina = this.player.maxStamina;
    const healAmount =
      this.difficulty === 'CHAMPION'
        ? 48
        : this.difficulty === 'CONTENDER'
        ? 56
        : 70;
    this.player.hp = Math.min(this.player.maxHp, this.player.hp + healAmount);
    this.tapeDropsThisRound = 0;
    this.waterDropsThisStage = 0;
    this.ringTapeTossCheckedRound = 0;
    this.ringTapeTossTimer = 0;
    this.ringTapeTossPending = false;
    this.rookieWeaknessTapeTimer = 0;

    const allStageCrates: PropItem[] = isNycStage
      ? [
          {
            id: `p${this.nextId++}`,
            kind: 'crate',
            x: 245,
            y: Math.round(this.lastLaneHeight * 0.46),
            hp: 20,
            maxHp: 20,
            bobOffset: 0,
          },
          {
            id: `p${this.nextId++}`,
            kind: 'crate',
            x: 510,
            y: Math.round(this.lastLaneHeight * 0.68),
            hp: 20,
            maxHp: 20,
            bobOffset: 0.4,
          },
          {
            id: `p${this.nextId++}`,
            kind: 'crate',
            x: 740,
            y: Math.round(this.lastLaneHeight * 0.76),
            hp: 20,
            maxHp: 20,
            bobOffset: 0.8,
          },
          {
            id: `p${this.nextId++}`,
            kind: 'crate',
            x: 1080,
            y: Math.round(this.lastLaneHeight * 0.54),
            hp: 20,
            maxHp: 20,
            bobOffset: 1.2,
          },
          {
            id: `p${this.nextId++}`,
            kind: 'crate',
            x: 1400,
            y: Math.round(this.lastLaneHeight * 0.36),
            hp: 20,
            maxHp: 20,
            bobOffset: 1.6,
          },
        ]
      : [
          {
            id: `p${this.nextId++}`,
            kind: 'crate',
            x: 245,
            y: Math.round(this.lastLaneHeight * 0.24),
            hp: 20,
            maxHp: 20,
            bobOffset: 0,
          },
          {
            id: `p${this.nextId++}`,
            kind: 'crate',
            x: 680,
            y: Math.round(this.lastLaneHeight * 0.78),
            hp: 20,
            maxHp: 20,
            bobOffset: 0,
          },
          {
            id: `p${this.nextId++}`,
            kind: 'crate',
            x: isBackyardStage ? STAGE7_BACKYARD_RING_LEFT + 60 : 1050,
            y: Math.round(this.lastLaneHeight * 0.34),
            hp: 20,
            maxHp: 20,
            bobOffset: 0,
          },
        ];
    this.props = [...allStageCrates];
    // Extra water bottles and stamina tape in the tight NYC Subway Station & Cars on Contender & Champion
    if (
      isNycStage &&
      (this.difficulty === 'CONTENDER' || this.difficulty === 'CHAMPION')
    ) {
      this.props.push(
        {
          id: `p${this.nextId++}`,
          kind: 'tape',
          x: 410,
          y: Math.round(this.lastLaneHeight * 0.56),
          hp: 1,
          bobOffset: 0.5,
        },
        {
          id: `p${this.nextId++}`,
          kind: 'powerbar',
          x: 640,
          y: Math.round(this.lastLaneHeight * 0.62),
          hp: 1,
          bobOffset: 1.1,
        },
        {
          id: `p${this.nextId++}`,
          kind: 'powerbar',
          x: 1015,
          y: Math.round(this.lastLaneHeight * 0.48),
          hp: 1,
          bobOffset: 1.8,
        },
        {
          id: `p${this.nextId++}`,
          kind: 'tape',
          x: 1320,
          y: Math.round(this.lastLaneHeight * 0.66),
          hp: 1,
          bobOffset: 2.3,
        }
      );
    }

    const stage = this.stages[idx];
    for (const w of stage.waves) {
      w.spawned = false;
      w.cleared = false;
    }
    this.showAnnouncement(
      isBackyardStage
        ? `LEVEL ${stage.stageNumber}/${this.stages.length}: SUBURBAN BLOCK`
        : `LEVEL ${stage.stageNumber}/${this.stages.length}: VS ${stage.championName}`,
      2.5
    );
    arcadeAudio.playBell();
  }

  public canRetryChampion(): boolean {
    if (this.mode !== 'STORY') return false;
    const stage = this.stages[this.stageIndex];
    if (!stage) return false;
    const bossWave = stage.waves.find((w) => w.enemies.some((e) => e.isBoss));
    if (!bossWave) return false;
    return (
      this.enemies.some((e) => e.isBoss) ||
      Boolean(this.lastActiveEnemy?.isBoss) ||
      (bossWave.spawned && !bossWave.cleared)
    );
  }

  public getStoryRematchTarget(): {
    kind: StoryRematchKind;
    label: string;
    waveIndex: number;
  } | null {
    if (this.mode !== 'STORY') return null;
    const stage = this.stages[this.stageIndex];
    if (!stage || stage.waves.length === 0) return null;

    const bossWaveIdx = stage.waves.findIndex((w) =>
      w.enemies.some((e) => e.isBoss)
    );
    if (bossWaveIdx >= 0 && this.canRetryChampion()) {
      return {
        kind: 'champion',
        label: stage.championName,
        waveIndex: bossWaveIdx,
      };
    }

    const subBossWaveIdx = stage.waves.findIndex((w) =>
      w.enemies.some((e) => !e.isBoss && this.isSubBossPalette(e.palette))
    );
    if (subBossWaveIdx >= 0) {
      const sbWave = stage.waves[subBossWaveIdx];
      const activeSubBoss =
        this.enemies.some((e) => !e.isBoss && this.isSubBossPalette(e.palette)) ||
        Boolean(
          this.lastActiveEnemy &&
            !this.lastActiveEnemy.isBoss &&
            this.isSubBossPalette(this.lastActiveEnemy.palette)
        ) ||
        (sbWave.spawned && !sbWave.cleared);
      if (activeSubBoss) {
        const isTwinGuard = sbWave.enemies.some(
          (e) => e.palette === 'twin_guard'
        );
        const label = isTwinGuard
          ? 'THE RUSH TWINS'
          : sbWave.enemies[0]?.name ?? 'SUB-BOSS';
        return {
          kind: 'sub_boss',
          label,
          waveIndex: subBossWaveIdx,
        };
      }
    }

    // Any regular street wave in Story Mode
    let targetWaveIdx = stage.waves.findIndex(
      (w) =>
        w.spawned &&
        !w.cleared &&
        !w.enemies.some((e) => e.isBoss || this.isSubBossPalette(e.palette))
    );
    if (targetWaveIdx < 0) {
      // Fallback: last spawned non-boss wave or first uncleared non-boss wave
      for (let i = stage.waves.length - 1; i >= 0; i--) {
        const w = stage.waves[i];
        if (
          w.spawned &&
          !w.enemies.some((e) => e.isBoss || this.isSubBossPalette(e.palette))
        ) {
          targetWaveIdx = i;
          break;
        }
      }
    }
    if (targetWaveIdx < 0) {
      targetWaveIdx = stage.waves.findIndex(
        (w) =>
          !w.cleared &&
          !w.enemies.some((e) => e.isBoss || this.isSubBossPalette(e.palette))
      );
    }
    if (targetWaveIdx < 0) {
      targetWaveIdx = 0;
    }

    return {
      kind: 'wave',
      label: 'STREET FIGHT',
      waveIndex: targetWaveIdx,
    };
  }

  public startAtChampionFight(metrics: ViewportMetrics): boolean {
    if (this.mode !== 'STORY') return false;
    return this.enterChampionArena(metrics, false);
  }

  public retryChampionFight(metrics: ViewportMetrics): boolean {
    if (!this.canRetryChampion()) return false;
    return this.enterChampionArena(metrics, true);
  }

  public retryCurrentStoryFight(metrics: ViewportMetrics): {
    ok: boolean;
    kind: StoryRematchKind | null;
  } {
    const target = this.getStoryRematchTarget();
    if (!target) return { ok: false, kind: null };
    if (target.kind === 'champion') {
      return {
        ok: this.enterChampionArena(metrics, true),
        kind: 'champion',
      };
    }
    if (target.kind === 'sub_boss') {
      return {
        ok: this.retrySubBossFight(target.waveIndex, metrics),
        kind: 'sub_boss',
      };
    }
    return {
      ok: this.retryStreetWaveFight(target.waveIndex, metrics),
      kind: 'wave',
    };
  }

  private resetPlayerForRematch(x: number, y: number): void {
    // Restore Under Dog to full fighting condition while keeping all Story Mode upgrades & score intact
    this.player.hp = this.player.maxHp;
    this.player.stamina = this.player.maxStamina;
    this.player.powerMeter = 40;
    this.player.x = x;
    this.player.y = y;
    this.player.z = 0;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.vz = 0;
    this.player.facing = 1;
    this.player.state = 'idle';
    this.player.attackKind = null;
    this.player.comboStep = 0;
    this.player.comboWindowTimer = 0;
    this.player.stateTimer = 0;
    this.player.animTimer = 0;
    this.player.invulnTimer = 0;
    this.player.flashTimer = 0;
    this.player.dizzyTimer = 0;
    this.player.dizzyCooldown = 0;
    this.player.ironChinCooldown = 0;
    this.player.lightHitComboCount = 0;
    this.player.lightHitComboDecayTimer = 0;
    this.resetSuperPunchUses();
  }

  private clearTransientCombatState(): void {
    this.enemies = [];
    this.pendingWaveSpawns = [];
    this.waveReinforceTimer = 0;
    this.props = [];
    this.fireballs = [];
    this.rideThroughClowns = [];
    this.rideThroughSpawnTimer = 99;
    this.brickThrowers = [];
    this.bricks = [];
    this.brickThrowerSpawnTimer = 99;
    this.ghostMultiHits = [];
    this.heroMultiHits = [];
    this.clearInputBuffer();
    this.heroSuperActiveId = null;
    this.heroSuperStage = 0;
    this.particles = [];
    this.impactSprays = [];
    this.floatingTexts = [];
    this.lastActiveEnemy = null;
    this.twinAirJuggleTimer = 0;
    this.twinSoloEnragedAnnounced = false;
    this.comboCount = 0;
    this.comboResetTimer = 0;
    this.playerConsecutiveHookCount = 0;
    this.playerHookSpamDecayTimer = 0;
    this.hitstopTimer = 0;
    this.shakeTimer = 0;
    this.resetPostFightFade(true);
    this.preSubBossFade = null;
    this.readyFadeWaveIndex = null;
    this.stageTransitionQueued = false;
    this.gameOverTriggered = false;
    this.cutscene = null;
    this.cutsceneTimer = 0;
    this.ringTapeTossCheckedRound = 0;
    this.ringTapeTossTimer = 0;
    this.ringTapeTossPending = false;
    this.rookieWeaknessTapeTimer = 0;
  }

  private enterChampionArena(
    metrics: ViewportMetrics,
    isRematch: boolean
  ): boolean {
    const stage = this.stages[this.stageIndex];
    if (!stage) return false;
    const bossWaveIdx = stage.waves.findIndex((w) =>
      w.enemies.some((e) => e.isBoss)
    );
    if (bossWaveIdx < 0) return false;
    const bossWave = stage.waves[bossWaveIdx];
    const bossDef = bossWave.enemies.find((e) => e.isBoss);
    if (!bossDef) return false;

    if (metrics.laneHeight > 40) {
      this.lastLaneHeight = metrics.laneHeight;
    }

    const stageNum = stage.stageNumber;
    const lockedCam =
      stageNum === 1
        ? Math.max(
            STAGE1_GYM_CAMERA_THRESHOLD,
            Math.min(
              stage.length - metrics.viewW,
              STAGE1_RING_CENTER - Math.round(metrics.viewW / 2)
            )
          )
        : stageNum === 2
        ? Math.max(
            STAGE2_GYM_CAMERA_THRESHOLD,
            Math.min(
              stage.length - metrics.viewW,
              STAGE2_RING_CENTER - Math.round(metrics.viewW / 2)
            )
          )
        : stageNum === 3
        ? Math.max(
            STAGE3_GYM_CAMERA_THRESHOLD,
            Math.min(
              stage.length - metrics.viewW,
              STAGE3_RING_CENTER - Math.round(metrics.viewW / 2)
            )
          )
        : stageNum === 4
        ? Math.max(
            STAGE4_GYM_CAMERA_THRESHOLD,
            Math.min(
              stage.length - metrics.viewW,
              STAGE4_RING_CENTER - Math.round(metrics.viewW / 2)
            )
          )
        : stageNum === 5
        ? Math.max(
            STAGE5_GYM_CAMERA_THRESHOLD,
            Math.min(
              stage.length - metrics.viewW,
              STAGE5_RING_CENTER - Math.round(metrics.viewW / 2)
            )
          )
        : stageNum === 6
        ? Math.max(
            STAGE6_TENT_CAMERA_THRESHOLD,
            Math.min(
              stage.length - metrics.viewW,
              STAGE6_RING_CENTER - Math.round(metrics.viewW / 2)
            )
          )
        : stageNum === 7
        ? Math.max(
            STAGE7_BACKYARD_CAMERA_THRESHOLD,
            Math.min(
              stage.length - metrics.viewW,
              STAGE7_BACKYARD_RING_CENTER - Math.round(metrics.viewW / 2)
            )
          )
        : stageNum === 8
        ? Math.max(
            STAGE8_COLISEUM_CAMERA_THRESHOLD,
            Math.min(
              stage.length - metrics.viewW,
              STAGE7_RING_CENTER - Math.round(metrics.viewW / 2)
            )
          )
        : stageNum === 9
        ? Math.max(
            STAGE8_ROOFTOP_CAMERA_THRESHOLD,
            Math.min(
              stage.length - metrics.viewW,
              STAGE8_PENTHOUSE_RING_CENTER - Math.round(metrics.viewW / 2)
            )
          )
        : Math.max(
            0,
            Math.min(stage.length - metrics.viewW, bossWave.lockCameraX)
          );

    for (let i = 0; i < stage.waves.length; i++) {
      stage.waves[i].spawned = i <= bossWaveIdx;
      stage.waves[i].cleared = i < bossWaveIdx;
    }

    this.lockedCameraX = lockedCam;
    this.cameraX = lockedCam;
    this.clearTransientCombatState();
    this.resetBoutState(true);

    this.enteredSmokesGym = stageNum === 1;
    this.enteredStoneHandsGym = stageNum === 2;
    this.enteredHitmanGym = stageNum === 3;
    this.ghostCutscenePlayed = stageNum === 3;
    this.enteredPopManGym = stageNum === 4;
    this.dragonCutscenePlayed = stageNum === 4;
    this.ghostOpeningBrickPending = false;
    this.ghostOpeningBrickTimer = 0;
    this.enteredSweetScienceGym = stageNum === 5;
    this.rushTwinsCutscenePlayed = stageNum === 5;
    this.enteredCarnivalTent = stageNum === 6;
    this.clownBoxerCutscenePlayed = stageNum === 6;
    this.gypsyKingCutscenePlayed = stageNum === 6;
    this.bigGBackyardCutscenePlayed = stageNum === 7;
    this.bigGSteppedIn = stageNum === 7;
    this.enteredLouisvilleRing = stageNum === 8;
    this.stage7RingCutscenePlayed = stageNum === 8;
    this.enteredPenthouseRing = stageNum === 9;
    this.enteredChampRooftop = stageNum === 9;
    this.stage8ZoneReached = stageNum === 9 ? 4 : 0;
    this.subwayStationCutscenePlayed = stageNum === 9;
    this.subwayStairsCutscenePlayed = stageNum === 9;
    this.champTowerEntranceCutscenePlayed = stageNum === 9;
    this.whiteTigerCutscenePlayed = stageNum === 9;
    this.champPenthouseCutscenePlayed = stageNum === 9;

    preloadStageBackground(stageNum, 'arena');
    ensureFighterSpritesLoaded(bossDef.palette);
    this.onBoardPassed?.(stageNum);

    const ringY =
      stageNum === 5
        ? Math.round(this.lastLaneHeight * 0.48)
        : stageNum === 8 || stageNum === 9
        ? Math.round(this.lastLaneHeight * 0.52)
        : Math.round(this.lastLaneHeight * 0.54);
    const playerX =
      stageNum === 1
        ? STAGE1_RING_LEFT + 38
        : stageNum === 2
        ? STAGE2_RING_LEFT + 44
        : stageNum === 3
        ? STAGE3_RING_LEFT + 48
        : stageNum === 4
        ? STAGE4_RING_LEFT + 48
        : stageNum === 5
        ? STAGE5_RING_LEFT + 56
        : stageNum === 6
        ? STAGE6_RING_LEFT + 56
        : stageNum === 7
        ? STAGE7_BACKYARD_RING_LEFT + 54
        : stageNum === 8
        ? STAGE7_RING_LEFT + 66
        : stageNum === 9
        ? STAGE8_PENTHOUSE_RING_LEFT + 48
        : lockedCam + 86;
    const oppX =
      stageNum === 1
        ? STAGE1_RING_RIGHT - 38
        : stageNum === 2
        ? STAGE2_RING_RIGHT - 44
        : stageNum === 3
        ? STAGE3_RING_RIGHT - 48
        : stageNum === 4
        ? STAGE4_RING_RIGHT - 48
        : stageNum === 5
        ? STAGE5_RING_RIGHT - 56
        : stageNum === 6
        ? STAGE6_RING_RIGHT - 56
        : stageNum === 7
        ? STAGE7_BACKYARD_RING_RIGHT - 54
        : stageNum === 8
        ? STAGE7_RING_RIGHT - 66
        : stageNum === 9
        ? STAGE8_PENTHOUSE_RING_RIGHT - 48
        : lockedCam + 210;

    this.resetPlayerForRematch(playerX, ringY);

    const boss = this.spawnEnemy(
      bossDef.palette,
      bossDef.name,
      oppX,
      ringY,
      true
    );
    boss.facing = -1;
    boss.state = 'idle';
    boss.aiCooldown = Math.max(boss.aiCooldown, 0.72);
    this.enemies.push(boss);
    this.lastActiveEnemy = boss;

    this.duelOrbitDir = Math.random() < 0.5 ? 1 : -1;
    this.duelOrbitTimer = 1.15;
    this.duelOrbitSwitchTimer = 2.2 + Math.random() * 1.4;

    this.showAnnouncement(
      isRematch
        ? `REMATCH · ROUND 1 VS ${boss.name}!`
        : `CHAMPIONSHIP BOUT · ROUND 1 VS ${boss.name}!`,
      2.5
    );
    arcadeAudio.playBell();
    return true;
  }

  private retrySubBossFight(
    waveIndex: number,
    metrics: ViewportMetrics
  ): boolean {
    const stage = this.stages[this.stageIndex];
    const wave = stage?.waves[waveIndex];
    if (!stage || !wave) return false;

    if (metrics.laneHeight > 40) {
      this.lastLaneHeight = metrics.laneHeight;
    }

    const stageNum = stage.stageNumber;
    const isWhiteTigerPenthouseWave =
      stageNum === 9 && wave.enemies.some((e) => e.palette === 'white_tiger');
    const isTwinGuardWave = wave.enemies.some(
      (e) => e.palette === 'twin_guard'
    );

    for (let i = 0; i < stage.waves.length; i++) {
      stage.waves[i].spawned = i <= waveIndex;
      stage.waves[i].cleared = i < waveIndex;
    }

    this.clearTransientCombatState();

    // Outdoor sub-bosses fight in the street right outside the gym/tent/coliseum;
    // White Tiger fights inside Champ's Penthouse Ring (before stepping up to the Rooftop for The Champ).
    this.enteredSmokesGym = false;
    this.enteredStoneHandsGym = false;
    this.enteredHitmanGym = false;
    this.enteredPopManGym = false;
    this.enteredSweetScienceGym = false;
    this.enteredCarnivalTent = false;
    this.enteredLouisvilleRing = false;
    this.stage7RingCutscenePlayed = false;
    this.bigGBackyardCutscenePlayed = false;
    this.bigGSteppedIn = false;
    this.enteredPenthouseRing = isWhiteTigerPenthouseWave;
    this.enteredChampRooftop = false;
    this.stage8ZoneReached = isWhiteTigerPenthouseWave ? 4 : 0;

    // Skip intro cutscenes on sub-boss rematch so the fight begins immediately
    this.ghostCutscenePlayed = stageNum === 3;
    this.ghostOpeningBrickPending = false;
    this.ghostOpeningBrickTimer = 0;
    this.dragonCutscenePlayed = stageNum === 4;
    this.rushTwinsCutscenePlayed = stageNum === 5;
    this.clownBoxerCutscenePlayed = stageNum === 6;
    this.gypsyKingCutscenePlayed = false;
    this.subwayStationCutscenePlayed = stageNum === 9;
    this.subwayStairsCutscenePlayed = stageNum === 9;
    this.champTowerEntranceCutscenePlayed = stageNum === 9;
    this.whiteTigerCutscenePlayed = stageNum === 9;
    this.champPenthouseCutscenePlayed = false;

    if (isWhiteTigerPenthouseWave) {
      preloadStageBackground(9, 'arena');
      this.lockedCameraX = Math.max(
        STAGE8_ROOFTOP_CAMERA_THRESHOLD,
        Math.min(
          stage.length - metrics.viewW,
          STAGE8_PENTHOUSE_RING_CENTER - Math.round(metrics.viewW / 2)
        )
      );
    } else {
      preloadStageBackground(stageNum, 'street');
      this.lockedCameraX = Math.max(
        0,
        Math.min(stage.length - metrics.viewW, wave.lockCameraX)
      );
    }
    this.cameraX = this.lockedCameraX;

    const bounds = this.getArenaBounds(metrics);
    const laneY = Math.round((bounds.minY + bounds.maxY) * 0.52);
    const leftX = isWhiteTigerPenthouseWave
      ? STAGE8_PENTHOUSE_RING_LEFT + 48
      : bounds.minX + 26;
    const rightX = isWhiteTigerPenthouseWave
      ? STAGE8_PENTHOUSE_RING_RIGHT - 48
      : bounds.maxX - 26;

    this.resetPlayerForRematch(leftX, laneY);

    for (let eIdx = 0; eIdx < wave.enemies.length; eIdx++) {
      const def = wave.enemies[eIdx];
      ensureFighterSpritesLoaded(def.palette);
      const spawnX =
        wave.enemies.length > 1
          ? Math.min(bounds.maxX - 10, rightX + (eIdx === 0 ? -20 : 6))
          : rightX;
      const spawnY =
        wave.enemies.length > 1
          ? Math.max(
              bounds.minY + 6,
              Math.min(bounds.maxY - 6, laneY + (eIdx === 0 ? -18 : 20))
            )
          : laneY;
      const subBoss = this.spawnEnemy(
        def.palette,
        def.name,
        spawnX,
        spawnY,
        !!def.isBoss
      );
      subBoss.facing = -1;
      subBoss.state = 'idle';
      subBoss.aiCooldown = Math.max(
        subBoss.aiCooldown,
        eIdx === 0 ? 0.68 : 1.05
      );
      this.enemies.push(subBoss);
      this.lastActiveEnemy = subBoss;
    }

    this.resetBoutState(!isTwinGuardWave);
    this.duelOrbitDir = Math.random() < 0.5 ? 1 : -1;
    this.duelOrbitTimer = 1.15;
    this.duelOrbitSwitchTimer = 2.2 + Math.random() * 1.4;

    const label = isTwinGuardWave
      ? 'THE RUSH TWINS'
      : wave.enemies[0]?.name ?? 'SUB-BOSS';
    this.showAnnouncement(
      isTwinGuardWave
        ? `REMATCH · VS ${label}!`
        : `REMATCH · ROUND 1 VS ${label}!`,
      2.5
    );
    arcadeAudio.playBell();
    return true;
  }

  private retryStreetWaveFight(
    waveIndex: number,
    metrics: ViewportMetrics
  ): boolean {
    const stage = this.stages[this.stageIndex];
    const wave = stage?.waves[waveIndex];
    if (!stage || !wave) return false;

    if (metrics.laneHeight > 40) {
      this.lastLaneHeight = metrics.laneHeight;
    }

    const stageNum = stage.stageNumber;
    for (let i = 0; i < stage.waves.length; i++) {
      stage.waves[i].spawned = i < waveIndex;
      stage.waves[i].cleared = i < waveIndex;
    }

    this.clearTransientCombatState();
    this.resetBoutState(false);

    this.enteredSmokesGym = false;
    this.enteredStoneHandsGym = false;
    this.enteredHitmanGym = false;
    this.enteredPopManGym = false;
    this.enteredSweetScienceGym = false;
    this.enteredCarnivalTent = false;
    this.enteredLouisvilleRing = false;
    this.stage7RingCutscenePlayed = false;
    this.bigGBackyardCutscenePlayed = false;
    this.bigGSteppedIn = false;
    this.enteredPenthouseRing = false;
    this.enteredChampRooftop = false;
    this.ghostOpeningBrickPending = false;
    this.ghostOpeningBrickTimer = 0;

    const camX = Math.max(
      0,
      Math.min(stage.length - metrics.viewW, wave.lockCameraX)
    );
    this.cameraX = camX;
    this.lockedCameraX = null;

    if (stageNum === 9) {
      const zone = getStage8Zone(camX);
      const zoneIdx =
        zone === 'skyscraper_hall'
          ? 3
          : zone === 'subway_stairs'
          ? 2
          : zone === 'subway_station'
          ? 1
          : 0;
      this.stage8ZoneReached = zoneIdx;
      this.subwayStationCutscenePlayed = zoneIdx >= 1;
      this.subwayStairsCutscenePlayed = zoneIdx >= 2;
      this.champTowerEntranceCutscenePlayed = zoneIdx >= 3;
      this.whiteTigerCutscenePlayed = false;
      this.champPenthouseCutscenePlayed = false;
    } else {
      this.stage8ZoneReached = 0;
    }

    // Restore street hazard timers for stages that have them
    this.rideThroughSpawnTimer = stageNum === 6 ? 1.8 : 99;
    this.brickThrowerSpawnTimer =
      stageNum === 1 ? 3.5 : stageNum === 3 ? 1.6 : 99;

    const bounds = this.getArenaBounds(metrics);
    const laneY = Math.round((bounds.minY + bounds.maxY) * 0.52);
    const startX = Math.max(
      camX + 44,
      Math.min(camX + metrics.viewW - 110, wave.triggerX + 4)
    );

    this.resetPlayerForRematch(startX, laneY);
    this.updateWaves(0, metrics);

    this.showAnnouncement('REMATCH · BACK IN THE FIGHT!', 2.2);
    arcadeAudio.playBell();
    return true;
  }

  public applyUpgrade(
    choice: UpgradeChoice['id'],
    targetStageIndex?: number
  ): void {
    const currentLv = this.upgradeLevels[choice] ?? 0;
    if (currentLv < MAX_UPGRADE_LEVEL) {
      const nextLv = currentLv + 1;
      this.upgradeLevels[choice] = nextLv;
      if (choice === 'power') {
        this.player.power = Math.round(
          this.baseStoryPower * (1 + nextLv * 0.1)
        );
        this.player.hp = Math.min(this.player.maxHp, this.player.hp + 110);
      } else if (choice === 'stamina') {
        this.player.maxStamina += 15;
        this.player.stamina = this.player.maxStamina;
        this.player.speed += 4;
        this.player.hp = Math.min(this.player.maxHp, this.player.hp + 110);
      } else if (choice === 'health') {
        this.player.maxHp += 45;
        this.player.hp = this.player.maxHp;
      }
    } else {
      // Already maxed at Level 3/3 — still restore Under Dog before the next fight
      this.player.hp = this.player.maxHp;
      this.player.stamina = this.player.maxStamina;
    }
    const nextIdx =
      targetStageIndex !== undefined
        ? Math.max(0, Math.min(this.stages.length - 1, targetStageIndex))
        : this.stageIndex + 1;
    this.setupStage(nextIdx);
  }

  public setupPromoScene(
    stageNumber: number,
    customEnemies: Array<{
      palette: FighterPaletteId;
      name: string;
      offsetX: number;
      y: number;
      hp?: number;
      isBoss?: boolean;
    }>,
    playerPowerMeter = 40,
    options?: {
      arenaMode?: boolean;
      metrics?: ViewportMetrics;
      cameraX?: number;
      lockCamera?: boolean;
      centerPlayer?: boolean;
    }
  ): void {
    const idx = Math.max(0, Math.min(this.stages.length - 1, stageNumber - 1));
    const stage = this.stages[idx];
    const arenaMode = Boolean(options?.arenaMode);
    const metrics = options?.metrics;
    if (metrics && metrics.laneHeight > 40) {
      this.lastLaneHeight = metrics.laneHeight;
    }

    this.stageIndex = idx;
    this.cameraX = 0;
    this.lockedCameraX = null;
    this.enemies = [];
    this.pendingWaveSpawns = [];
    this.waveReinforceTimer = 0;
    this.fireballs = [];
    this.rideThroughClowns = [];
    this.rideThroughSpawnTimer = 99;
    this.brickThrowers = [];
    this.bricks = [];
    this.brickThrowerSpawnTimer = 99;
    this.ghostMultiHits = [];
    this.heroMultiHits = [];
    this.heroSuperActiveId = null;
    this.heroSuperStage = 0;
    this.particles = [];
    this.impactSprays = [];
    this.floatingTexts = [];
    this.lastActiveEnemy = null;
    this.resetPostFightFade(true);
    this.resetBoutState(false);
    this.preSubBossFade = null;
    this.readyFadeWaveIndex = null;
    this.stageTransitionQueued = false;
    this.gameOverTriggered = false;
    this.enteredSmokesGym = arenaMode && stageNumber === 1;
    this.enteredStoneHandsGym = arenaMode && stageNumber === 2;
    this.enteredHitmanGym = arenaMode && stageNumber === 3;
    this.enteredPopManGym = arenaMode && stageNumber === 4;
    this.enteredSweetScienceGym = arenaMode && stageNumber === 5;
    this.enteredCarnivalTent = arenaMode && stageNumber === 6;
    this.enteredLouisvilleRing = arenaMode && stageNumber === 8;
    this.enteredPenthouseRing = arenaMode && stageNumber === 9;
    this.enteredChampRooftop = arenaMode && stageNumber === 9;
    this.tapeDropsThisRound = 0;
    this.waterDropsThisStage = 0;
    this.ringTapeTossCheckedRound = 0;
    this.ringTapeTossTimer = 0;
    this.ringTapeTossPending = false;
    this.rookieWeaknessTapeTimer = 0;
    this.stage8ZoneReached = arenaMode && stageNumber === 9 ? 4 : 0;
    this.hitstopTimer = 0;
    this.shakeTimer = 0;
    this.cutscene = null;
    this.cutsceneTimer = 0;
    this.stage7RingCutscenePlayed = true;
    this.bigGBackyardCutscenePlayed = true;
    this.ghostCutscenePlayed = true;
    this.dragonCutscenePlayed = true;
    this.ghostOpeningBrickPending = false;
    this.ghostOpeningBrickTimer = 0;
    this.rushTwinsCutscenePlayed = true;
    this.clownBoxerCutscenePlayed = true;
    this.gypsyKingCutscenePlayed = true;
    this.subwayStationCutscenePlayed = true;
    this.subwayStairsCutscenePlayed = true;
    this.champTowerEntranceCutscenePlayed = true;
    this.whiteTigerCutscenePlayed = true;
    this.champPenthouseCutscenePlayed = true;
    this.bigGSteppedIn = true;

    preloadStageBackground(stageNumber, arenaMode ? 'arena' : 'street');

    // Mark waves cleared so normal scripted wave spawns don't interfere with promo choreography
    for (const w of stage.waves) {
      w.spawned = true;
      w.cleared = true;
    }

    const viewW = metrics?.viewW ?? 320;
    let basePlayerX = 120;
    let basePlayerY = Math.round(this.lastLaneHeight * 0.54);
    let arenaOppX = 205;

    if (arenaMode) {
      const lockedCam =
        stageNumber === 1
          ? Math.max(
              STAGE1_GYM_CAMERA_THRESHOLD,
              Math.min(
                stage.length - viewW,
                STAGE1_RING_CENTER - Math.round(viewW / 2)
              )
            )
          : stageNumber === 2
          ? Math.max(
              STAGE2_GYM_CAMERA_THRESHOLD,
              Math.min(
                stage.length - viewW,
                STAGE2_RING_CENTER - Math.round(viewW / 2)
              )
            )
          : stageNumber === 3
          ? Math.max(
              STAGE3_GYM_CAMERA_THRESHOLD,
              Math.min(
                stage.length - viewW,
                STAGE3_RING_CENTER - Math.round(viewW / 2)
              )
            )
          : stageNumber === 4
          ? Math.max(
              STAGE4_GYM_CAMERA_THRESHOLD,
              Math.min(
                stage.length - viewW,
                STAGE4_RING_CENTER - Math.round(viewW / 2)
              )
            )
          : stageNumber === 5
          ? Math.max(
              STAGE5_GYM_CAMERA_THRESHOLD,
              Math.min(
                stage.length - viewW,
                STAGE5_RING_CENTER - Math.round(viewW / 2)
              )
            )
          : stageNumber === 6
          ? Math.max(
              STAGE6_TENT_CAMERA_THRESHOLD,
              Math.min(
                stage.length - viewW,
                STAGE6_RING_CENTER - Math.round(viewW / 2)
              )
            )
          : stageNumber === 7
          ? Math.max(
              STAGE7_BACKYARD_CAMERA_THRESHOLD,
              Math.min(
                stage.length - viewW,
                STAGE7_BACKYARD_RING_CENTER - Math.round(viewW / 2)
              )
            )
          : stageNumber === 8
          ? Math.max(
              STAGE8_COLISEUM_CAMERA_THRESHOLD,
              Math.min(
                stage.length - viewW,
                STAGE7_RING_CENTER - Math.round(viewW / 2)
              )
            )
          : stageNumber === 9
          ? Math.max(
              STAGE8_ROOFTOP_CAMERA_THRESHOLD,
              Math.min(
                stage.length - viewW,
                STAGE8_PENTHOUSE_RING_CENTER - Math.round(viewW / 2)
              )
            )
          : 0;
      this.lockedCameraX = lockedCam;
      this.cameraX = lockedCam;

      const ringCenter =
        stageNumber === 1
          ? STAGE1_RING_CENTER
          : stageNumber === 2
          ? STAGE2_RING_CENTER
          : stageNumber === 3
          ? STAGE3_RING_CENTER
          : stageNumber === 4
          ? STAGE4_RING_CENTER
          : stageNumber === 5
          ? STAGE5_RING_CENTER
          : stageNumber === 6
          ? STAGE6_RING_CENTER
          : stageNumber === 7
          ? STAGE7_BACKYARD_RING_CENTER
          : stageNumber === 8
          ? STAGE7_RING_CENTER
          : STAGE8_PENTHOUSE_RING_CENTER;

      basePlayerX = ringCenter - 38;
      arenaOppX = ringCenter + 38;
      basePlayerY = Math.round(
        this.lastLaneHeight * (stageNumber === 5 ? 0.49 : 0.53)
      );
      this.props = [];
    } else {
      if (typeof options?.cameraX === 'number') {
        const clampedCam = Math.max(0, Math.min(stage.length - viewW, options.cameraX));
        this.cameraX = clampedCam;
        this.lockedCameraX = options.lockCamera ? clampedCam : null;
        basePlayerX =
          clampedCam + Math.round(viewW * (options.centerPlayer ? 0.5 : 0.3));
      } else if (options?.centerPlayer) {
        const camX = Math.max(0, Math.min(stage.length - viewW, 180));
        this.cameraX = camX;
        this.lockedCameraX = options.lockCamera ? camX : null;
        basePlayerX = camX + Math.round(viewW * 0.5);
      }
      this.props = [];
    }

    this.player.x = basePlayerX;
    this.player.y = basePlayerY;
    this.player.z = 0;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.vz = 0;
    this.player.facing = 1;
    this.player.state = 'idle';
    this.player.attackKind = null;
    this.player.stateTimer = 0;
    this.player.animTimer = 0;
    this.player.hp = this.player.maxHp;
    this.player.stamina = this.player.maxStamina;
    this.player.powerMeter = playerPowerMeter;
    this.player.invulnTimer = 0;
    this.player.dizzyTimer = 0;
    this.player.dizzyCooldown = 0;
    this.player.ironChinCooldown = 0;

    for (const spec of customEnemies) {
      ensureFighterSpritesLoaded(spec.palette);
      const ex = arenaMode ? arenaOppX : basePlayerX + spec.offsetX;
      const ey = arenaMode
        ? basePlayerY
        : Math.round(this.lastLaneHeight * spec.y);
      const e = this.spawnEnemy(
        spec.palette,
        spec.name,
        ex,
        ey,
        Boolean(spec.isBoss)
      );
      e.facing = ex >= basePlayerX ? -1 : 1;
      if (spec.hp !== undefined) {
        e.hp = spec.hp;
        e.maxHp = spec.hp;
      }
      if (e.isBoss) {
        e.knockdownsLeft = 0;
        this.lastActiveEnemy = e;
      }
      this.enemies.push(e);
    }

    this.duelOrbitDir = 1;
    this.duelOrbitTimer = 1.0;
    this.duelOrbitSwitchTimer = 2.0;
    this.announcement = null;
    this.announcementTimer = 0;
  }

  public setPromoSuperPunch(id: SuperPunchId): void {
    const allChamps: ChampionPaletteId[] = [
      'champ_joe',
      'champ_stone',
      'champ_hitman',
      'champ_pacman',
      'champ_sugar',
      'champ_gypsy',
      'street_red',
      'champ_greatest',
      'champ_champ',
    ];
    this.setUnlockedChampions(allChamps);
    this.setEquippedSuperPunch(id, false);
    this.resetSuperPunchUses();
    this.player.powerMeter = 100;
    this.player.stamina = this.player.maxStamina;
  }

  public triggerPromoChampionSignature(
    kind:
      | 'pop_punch'
      | 'pop_circle'
      | 'clown_pedal_out'
      | 'clown_fire_rush'
      | 'champ_slip'
      | 'champ_arch_gold_ko'
      | 'champ_ko_victory'
      | 'greatest_shuffle'
      | 'greatest_bee_sting'
      | 'champ_power'
  ): void {
    const boss =
      this.enemies.find((e) => e.isBoss && e.hp > 0) ??
      this.enemies.find((e) => e.hp > 0);
    if (!boss) return;

    const p = this.player;
    boss.facing = p.x >= boss.x ? 1 : -1;
    p.facing = boss.x >= p.x ? 1 : -1;

    if (kind === 'pop_circle') {
      // Pop-Man bounces out & circles laterally around Under Dog, keeping him at Pop Punch distance!
      const nextDir: -1 | 1 =
        boss.y > this.lastLaneHeight * 0.56
          ? -1
          : boss.y < this.lastLaneHeight * 0.4
          ? 1
          : boss.aiStrafeDir === 1
          ? -1
          : 1;
      boss.aiStrafeDir = nextDir;
      boss.aiRetreatTimer = 1.65;
      boss.aiCooldown = 0.7;
      boss.state = 'dodge';
      boss.animTimer = 0;
      boss.stateTimer = 0.2;
      boss.invulnTimer = 0.28;
      boss.comboStep = 5;
      boss.vx = -boss.facing * 102;
      boss.vy = nextDir * 56;
      arcadeAudio.playWhoosh();
      this.spawnImpactParticles(boss.x, boss.y, 12, '#38bdf8', 6, 'dust');
      return;
    }

    if (kind === 'clown_pedal_out') {
      // Clown Boxer quickly pedals back out across the carnival street to wind up his rushing fire punch!
      const nextDir: -1 | 1 =
        boss.y > this.lastLaneHeight * 0.56
          ? -1
          : boss.y < this.lastLaneHeight * 0.4
          ? 1
          : boss.aiStrafeDir === 1
          ? -1
          : 1;
      boss.aiStrafeDir = nextDir;
      boss.aiRetreatTimer = 1.05;
      boss.aiCooldown = 0.65;
      boss.state = 'dodge';
      boss.animTimer = 0;
      boss.stateTimer = 0.22;
      boss.invulnTimer = 0.26;
      boss.vx = -boss.facing * 135;
      boss.vy = nextDir * 42;
      arcadeAudio.playWhoosh();
      this.spawnImpactParticles(boss.x, boss.y, 8, '#fb923c', 6, 'dust');
      return;
    }

    if (kind === 'clown_fire_rush') {
      // Clown Boxer launches his blazing Rushing Power Punch straight across the carnival lane!
      const dx = p.x - boss.x;
      if (Math.abs(dx) < 76) {
        const camLeft = this.lockedCameraX ?? this.cameraX;
        const desiredSide = boss.x >= p.x ? 1 : -1;
        const targetX = p.x + desiredSide * 96;
        boss.x = Math.max(camLeft + 26, Math.min(camLeft + 258, targetX));
        boss.facing = p.x >= boss.x ? 1 : -1;
      }
      boss.y = p.y;
      boss.aiRetreatTimer = 0;
      boss.state = 'attack';
      boss.attackKind = 'straight';
      boss.comboStep = 0;
      boss.animTimer = 0;
      boss.stateTimer = 0.68;
      boss.hasHitThisSwing = false;
      boss.vx = boss.facing * 48;
      boss.vy = 0;
      arcadeAudio.playWhoosh();
      this.spawnImpactParticles(boss.x - boss.facing * 10, boss.y, 28, '#f97316', 9, 'spark');
      this.spawnFloatingText(boss.x, boss.y, 54, 'POWER RUSH!', '#facc15');
      return;
    }

    if (kind === 'champ_slip') {
      // Promo-only: The Champ slickly slips Under Dog's swing in close!
      boss.state = 'dodge';
      boss.attackKind = null;
      boss.animTimer = 0;
      boss.stateTimer = 0.34;
      boss.invulnTimer = 0.45;
      boss.vx = -boss.facing * 48;
      boss.vy = boss.y > this.lastLaneHeight * 0.55 ? -32 : 32;
      arcadeAudio.playWhoosh();
      this.spawnImpactParticles(boss.x + boss.facing * 6, boss.y, 14, '#facc15', 7, 'dust');
      this.spawnFloatingText(boss.x, boss.y, 54, 'SLIP!', '#facc15');
      return;
    }

    if (kind === 'champ_arch_gold_ko') {
      // Promo-only: The Champ counters out of his slip with his Arching Gold Punch for a clean KO!
      const dx = p.x - boss.x;
      if (Math.abs(dx) > 48 || Math.abs(dx) < 28) {
        boss.x = p.x - boss.facing * 40;
      }
      boss.y = p.y;
      boss.facing = p.x >= boss.x ? 1 : -1;
      p.facing = boss.x >= p.x ? 1 : -1;
      p.hp = 8;
      p.invulnTimer = 0;
      p.state = 'idle';
      p.stateTimer = 0;
      boss.aiRetreatTimer = 0;
      boss.state = 'attack';
      boss.attackKind = 'uppercut_left'; // Authentic 4-stage Golden-Burst Arching Punch!
      boss.comboStep = 0;
      boss.animTimer = 0;
      boss.stateTimer = 0.42;
      boss.hasHitThisSwing = false;
      boss.vx = boss.facing * 145;
      boss.vy = 0;
      arcadeAudio.playWhoosh();
      this.spawnImpactParticles(boss.x + boss.facing * 12, boss.y, 32, '#facc15', 10, 'spark');
      this.spawnImpactParticles(boss.x + boss.facing * 16, boss.y, 34, '#fde047', 8, 'spark');
      return;
    }

    if (kind === 'champ_ko_victory') {
      // Promo-only: Lock Under Dog knocked out on the rooftop canvas while The Champ stops and laughs in his victory pose!
      this.gameOverTriggered = true;
      this.resetPostFightFade(true);
      this.announcement = null;
      this.announcementTimer = 0;

      p.hp = 0;
      p.state = 'knockdown';
      p.stateTimer = 99;
      p.vx = 0;
      p.vy = 0;
      p.z = 0;
      p.vz = 0;
      p.dizzyTimer = 0;

      boss.facing = p.x >= boss.x ? 1 : -1;
      boss.state = 'victory';
      boss.attackKind = null;
      boss.comboStep = 0;
      boss.animTimer = 0;
      boss.vx = 0;
      boss.vy = 0;
      boss.aiRetreatTimer = 0;
      arcadeAudio.playBell();
      return;
    }

    p.invulnTimer = 0;
    if (p.state === 'guard' || p.state === 'dodge') {
      p.state = 'idle';
      p.stateTimer = 0;
    }

    if (kind === 'pop_punch') {
      // Position Pop-Man at his signature outside Pop Punch sweet spot (~68px) and fire his real multi-fist Pop Punch!
      const dx = p.x - boss.x;
      if (Math.abs(dx) > 74 || Math.abs(dx) < 52) {
        boss.x = p.x - boss.facing * 66;
      }
      boss.y = p.y;
      boss.aiRetreatTimer = 0;
      boss.state = 'attack';
      boss.attackKind = 'straight';
      boss.comboStep = 10; // Authentic 2x rapid-fire Pop Punch overdrive barrage!
      boss.animTimer = 0.22;
      boss.stateTimer = 0.3;
      boss.hasHitThisSwing = false;
      boss.vx = boss.facing * 32;
      boss.vy = 0;
      arcadeAudio.playWhoosh();
      this.spawnImpactParticles(boss.x + boss.facing * 14, boss.y, 30, '#facc15', 8, 'spark');
      this.spawnImpactParticles(boss.x + boss.facing * 18, boss.y, 30, '#38bdf8', 6, 'spark');
      this.spawnFloatingText(boss.x, boss.y, 54, 'POP PUNCH!', '#38bdf8');
    } else if (kind === 'greatest_shuffle') {
      // The Greatest circles & pops his signature Ali Foot Shuffle around Under Dog!
      boss.state = 'dodge';
      boss.greatestPhase = 'close_shuffle';
      boss.animTimer = 0;
      boss.stateTimer = 0.72;
      boss.comboStep = 1;
      boss.aiStrafeDir = boss.y > this.lastLaneHeight * 0.5 ? -1 : 1;
      boss.vx = -boss.facing * 24;
      boss.vy = boss.aiStrafeDir * 82;
      arcadeAudio.playWhoosh();
      this.spawnImpactParticles(boss.x, boss.y, 4, '#f8fafc', 8, 'dust');
      this.spawnFloatingText(boss.x, boss.y, 54, 'FOOT SHUFFLE!', '#facc15');
    } else if (kind === 'greatest_bee_sting') {
      // The Greatest snaps forward with his signature BEE STING chaining straight into his new Power Cross!
      const dx = p.x - boss.x;
      if (Math.abs(dx) > 54) {
        boss.x = p.x - boss.facing * 44;
      }
      boss.y = p.y;
      boss.state = 'attack';
      boss.attackKind = 'hook';
      boss.comboStep = 8;
      boss.greatestStingChainLeft = 1;
      boss.greatestFinisherQueued = true;
      boss.animTimer = 0;
      boss.stateTimer = 0.26;
      boss.hasHitThisSwing = false;
      boss.vx = boss.facing * 165;
      boss.vy = 0;
      arcadeAudio.playWhoosh();
      this.spawnImpactParticles(boss.x + boss.facing * 12, boss.y, 30, '#fb923c', 9, 'spark');
      this.spawnImpactParticles(boss.x + boss.facing * 14, boss.y, 30, '#facc15', 7, 'spark');
      this.spawnFloatingText(boss.x, boss.y, 54, 'BEE STING!', '#facc15');
    } else if (kind === 'champ_power') {
      // Champion fires a dramatic power cross so the battle feels fiercely back-and-forth!
      const dx = p.x - boss.x;
      if (Math.abs(dx) > 50) {
        boss.x = p.x - boss.facing * 42;
      }
      boss.y = p.y;
      boss.state = 'attack';
      boss.attackKind = 'cross';
      boss.comboStep = 8;
      boss.animTimer = 0;
      boss.stateTimer = 0.34;
      boss.hasHitThisSwing = false;
      boss.vx = boss.facing * 155;
      boss.vy = 0;
      arcadeAudio.playWhoosh();
      this.spawnImpactParticles(boss.x + boss.facing * 12, boss.y, 32, '#facc15', 9, 'spark');
      this.spawnImpactParticles(boss.x + boss.facing * 14, boss.y, 32, '#ef4444', 7, 'spark');
    }
  }

  public setPromoVictoryPose(): void {
    this.player.state = 'victory';
    this.player.vx = 0;
    this.player.vy = 0;
  }

  public getPromoState(): { player: Fighter; enemies: Fighter[]; cameraX: number } {
    return { player: this.player, enemies: this.enemies, cameraX: this.cameraX };
  }

  private showAnnouncement(text: string, duration = 1.8): void {
    this.announcement = text;
    this.announcementTimer = duration;
  }

  private spawnEnemy(
    palette: FighterPaletteId,
    name: string,
    x: number,
    y: number,
    isBoss: boolean
  ): Fighter {
    const isChamp = this.difficulty === 'CHAMPION';
    const isContender = this.difficulty === 'CONTENDER';
    const hpMult =
      this.difficulty === 'ROOKIE'
        ? 0.8
        : isChamp
        ? 1.55
        : 1.28;
    const pwrMult =
      this.difficulty === 'ROOKIE'
        ? 0.78
        : isChamp
        ? 1.48
        : 1.25;
    const speedMult = isChamp
      ? 1.22
      : isContender
      ? 1.12
      : 0.92;
    const stageScale = 1 + this.stageIndex * 0.14;
    const isClownBoxer = palette === 'clown_boxer';
    const isDragon = palette === 'dragon';
    const isGhost = palette === 'ghost';
    const isMaskUp = palette === 'mask_up';
    const isCoach = palette === 'coach';
    const isWhiteTiger = palette === 'white_tiger';
    const isTwinGuard = palette === 'twin_guard';
    const baseHp = isDragon
      ? 114
      : isWhiteTiger
      ? 124
      : isCoach
      ? 118
      : isMaskUp
      ? 114
      : isGhost
      ? 108
      : isClownBoxer
      ? 104
      : isTwinGuard
      ? 95 // +25% durability each (76 -> 95) for a tougher 2-on-1 Rush Twins showdown!
      : isBoss
      ? 124
      : 50;
    const isMonkey =
      palette === 'monkey_red' ||
      palette === 'monkey_blue' ||
      palette === 'monkey_gold';
    const isTheChamp = palette === 'champ_champ';
    const isHitman = palette === 'champ_hitman';
    const isBigG = palette === 'street_red';
    const isEliteStreetBoxer =
      palette === 'street_yellow' || palette === 'street_purple';
    const isTrikeClown = palette === 'clown_trike';
    const isAlleyDog = palette === 'alley_dog';
    const isRottweiler = palette === 'rottweiler';
    const isAlleyScrappy = palette === 'brawler_alley';
    const isSuburbanBrawler =
      palette === 'suburban_polo' ||
      palette === 'suburban_plaid' ||
      palette === 'suburban_grill';
    const suburbanSpeedBonus = isSuburbanBrawler
      ? isChamp
        ? 1.92
        : isContender
        ? 1.78
        : 1.64
      : 1;
    const eliteBoxerHpBonus = isEliteStreetBoxer ? 1.4 : 1;
    const eliteBoxerSpeedBonus = isEliteStreetBoxer ? 1.16 : 1;
    const eliteBoxerPowerBonus = isEliteStreetBoxer ? 1.15 : 1;
    const champHpBonus = isTheChamp ? 1.35 : 1;
    const champSpeedBonus = isTheChamp ? 1.38 : 1;
    // The Champ hits harder than every other fighter Under Dog faces in Box City
    const champPowerBonus = isTheChamp ? 1.38 : 1;
    // RD 3 HitMan: tough durability + fast in-and-out footwork + ring regen
    const hitmanHpBonus = isHitman ? 1.28 : 1;
    const hitmanSpeedBonus = isHitman
      ? isChamp
        ? 1.86
        : isContender
        ? 1.72
        : 1.56
      : 1;
    const hitmanPowerBonus = isHitman ? 1.16 : 1;
    const bigGHpBonus = isBigG ? 1.35 : 1;
    const bigGSpeedBonus = isBigG ? 0.86 : 1;
    const bigGPowerBonus = isBigG ? 1.24 : 1;
    const monkeySpeedBonus = isMonkey
      ? isChamp
        ? 2.45
        : isContender
        ? 2.25
        : 2.02
      : 1;
    const monkeyPowerBonus = isMonkey ? 1.32 : 1;
    const clownSpeedBonus = isTrikeClown ? 1.12 : 1;
    // RD 3 Pre-HitMan Gym Mini-Boss "Ghost": blazing fast runner, hard to hit, rapid 3-hit combinations
    const ghostHpBonus = isGhost ? 1.15 : 1;
    const ghostSpeedBonus = isGhost
      ? isChamp
        ? 2.15
        : isContender
        ? 1.98
        : 1.82
      : 1;
    const ghostPowerBonus = isGhost ? 0.45 : 1;
    // RD 1 Pre-Smoking Joe's Gym Sub-Boss "Mask Up": solid fighter, quick movement, high-volume mid-level punches, strong defense & 5/10 evade
    const maskUpHpBonus = isMaskUp ? 1.24 : 1;
    const maskUpSpeedBonus = isMaskUp
      ? isChamp
        ? 1.54
        : isContender
        ? 1.42
        : 1.3
      : 1;
    const maskUpPowerBonus = isMaskUp ? 0.88 : 1;
    // RD 4 Pre-Gym Mini-Boss "Dragon": tough, slick defensive heavyweight with heavy Straight Rights & rising Uppercuts
    const dragonHpBonus = isDragon ? 1.3 : 1;
    const dragonSpeedBonus = isDragon
      ? isChamp
        ? 1.32
        : isContender
        ? 1.22
        : 1.1
      : 1;
    const dragonPowerBonus = isDragon ? 1.38 : 1;
    // RD 8 The Greatest's Mentor "Coach": slick, elusive veteran technician with rapid swirl-shuffle footwork, ducking overhands & sharp counters
    const coachHpBonus = isCoach ? 1.24 : 1;
    const coachSpeedBonus = isCoach
      ? isChamp
        ? 1.54
        : isContender
        ? 1.44
        : 1.26
      : 1;
    const coachPowerBonus = isCoach ? 1.24 : 1;
    // RD 6 Clown Boxer on tricycle: +35% durability, moves very quickly, mid-power punches
    const clownBoxerHpBonus = isClownBoxer ? 1.35 : 1;
    const clownBoxerSpeedBonus = isClownBoxer
      ? isChamp
        ? 1.92
        : isContender
        ? 1.76
        : 1.56
      : 1;
    const clownBoxerPowerBonus = isClownBoxer ? 1.28 : 1;
    const isSweetScience = palette === 'champ_sugar';
    // RD 5 Sweet Science: durable (+30% HP) and fast on his feet (+38% speed)
    const sweetHpBonus = isSweetScience ? 1.3 : 1;
    const sweetSpeedBonus = isSweetScience ? 1.38 : 1;
    const isPopMan = palette === 'champ_pacman';
    // RD 4 Pop-Man: very quick outside mover who darts around at the end of his jab reach & unloads power shots inside!
    const popManSpeedBonus = isPopMan
      ? isChamp
        ? 1.88
        : isContender
        ? 1.72
        : 1.58
      : 1;
    const isGypsy = palette === 'champ_gypsy';
    // RD 6 Gypsy King: durable (+35% HP), quick strategic in-and-out footwork with tight close guard & lightning slide-back 2-punch rushes
    const gypsyHpBonus = isGypsy ? 1.35 : 1;
    const gypsySpeedBonus = isGypsy ? 1.22 : 1;
    const isGreatest = palette === 'champ_greatest';
    // RD 8 The Greatest: elite durability (+42% HP) and lightning-fast float-like-a-butterfly footwork
    const greatestHpBonus = isGreatest ? 1.42 : 1;
    const greatestSpeedBonus = isGreatest ? 1.56 : 1;
    const dogHpMult = isAlleyDog ? 0.95 : isRottweiler ? 1.16 : 1;
    const dogSpeedBonus = isRottweiler
      ? isChamp
        ? 2.1
        : isContender
        ? 1.82
        : 1.52
      : isAlleyDog
      ? isChamp
        ? 2.05
        : isContender
        ? 1.74
        : 1.42
      : 1;
    const dogPowerMult = isRottweiler ? 1.12 : isAlleyDog ? 1.0 : 1;
    // Southside Scrappy (Bull Terrier boxer): tougher than regular alley dogs, faster runner/striker, heavy bite finisher & takes 2 knockdowns to defeat!
    const scrappyHpBonus = isAlleyScrappy ? 1.24 : 1;
    const scrappySpeedBonus = isAlleyScrappy
      ? isChamp
        ? 2.12
        : isContender
        ? 1.88
        : 1.62
      : 1;
    const scrappyPowerBonus = isAlleyScrappy ? 1.06 : 1;
    // RD 9 Champ's Hallway Sub-Boss "White Tiger": blazingly quick, ferocious & relentless with Tiger Pounce and Tiger Claw finisher!
    const whiteTigerHpBonus = isWhiteTiger ? 1.24 : 1;
    const whiteTigerSpeedBonus = isWhiteTiger
      ? isChamp
        ? 1.98
        : isContender
        ? 1.82
        : 1.66
      : 1;
    const whiteTigerPowerBonus = isWhiteTiger ? 1.18 : 1;
    // RD 5 Twin Security Guards outside Club Sweet Science: agile flanking & circling speed, heightened 2-on-1 pressure!
    const twinGuardSpeedBonus = isTwinGuard
      ? isChamp
        ? 1.24
        : isContender
        ? 1.18
        : 1.12
      : 1;
    const twinGuardPowerBonus = isTwinGuard ? 0.98 : 1;
    const isSubBoss =
      isDragon ||
      isMaskUp ||
      isGhost ||
      isClownBoxer ||
      isCoach ||
      isWhiteTiger ||
      isTwinGuard;
    const isChampionBoss = isBoss && isChampionPaletteId(palette);
    const isStoryChampion = isChampionBoss && this.mode === 'STORY';
    // +100% durability boost (2x from 1.45 -> 2.90) for all Champions (Bosses) and Sub-Bosses so rounds last much longer,
    // plus an extra Story Mode boss edge so Story Mode Champions are tougher than Versus Mode bouts
    const marqueeDurabilityBoost = isBoss || isSubBoss ? 2.9 : 1;
    const storyChampHpBoost = isStoryChampion ? 1.12 : 1;
    const vsBaselineDiffScale = isChamp ? 1.25 : isContender ? 1.08 : 0.9;
    const storyChampHpFloor = isStoryChampion
      ? Math.round(
          430 * vsBaselineDiffScale * getVsFighterSpec(palette).hpMult * 1.18
        )
      : 0;
    // Suburban street brawlers on Big G's stage get knocked out from a single punch (1 HP!)
    const maxHp = isSuburbanBrawler
      ? 1
      : Math.max(
          16,
          storyChampHpFloor,
          Math.round(
            baseHp *
              hpMult *
              stageScale *
              marqueeDurabilityBoost *
              storyChampHpBoost *
              champHpBonus *
              hitmanHpBonus *
              bigGHpBonus *
              ghostHpBonus *
              maskUpHpBonus *
              dragonHpBonus *
              coachHpBonus *
              clownBoxerHpBonus *
              whiteTigerHpBonus *
              sweetHpBonus *
              gypsyHpBonus *
              greatestHpBonus *
              dogHpMult *
              scrappyHpBonus *
              eliteBoxerHpBonus
          )
        );

    // Champions hit significantly harder across the board (accounting for Under Dog's Iron Chin rating & upgrades),
    // and pack extra championship punch power & tempo in Story Mode compared to Versus Mode!
    const baseEnemyPower = isChampionBoss
      ? isStoryChampion
        ? 25
        : 21
      : isBoss
      ? 15
      : 9;
    const powerStageScale = isChampionBoss
      ? isStoryChampion
        ? 1 + this.stageIndex * 0.055
        : 1 + Math.max(0, getVsFighterSpec(palette).round - 1) * 0.03
      : 1 + this.stageIndex * 0.08;
    const storyChampSpeedBoost = isStoryChampion ? 1.05 : 1;

    return {
      id: `e${this.nextId++}`,
      name,
      isPlayer: false,
      isBoss,
      palette,
      x,
      y,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      facing: x > this.player.x ? -1 : 1,
      hp: maxHp,
      maxHp,
      stamina: isEliteStreetBoxer || isWhiteTiger ? 135 : 100,
      maxStamina: isEliteStreetBoxer || isWhiteTiger ? 135 : 100,
      powerMeter: 0,
      power: Math.round(
        baseEnemyPower *
          pwrMult *
          monkeyPowerBonus *
          champPowerBonus *
          hitmanPowerBonus *
          bigGPowerBonus *
          ghostPowerBonus *
          maskUpPowerBonus *
          dragonPowerBonus *
          coachPowerBonus *
          clownBoxerPowerBonus *
          whiteTigerPowerBonus *
          twinGuardPowerBonus *
          dogPowerMult *
          scrappyPowerBonus *
          eliteBoxerPowerBonus *
          powerStageScale
      ),
      speed:
        (isBoss ||
        isClownBoxer ||
        isDragon ||
        isGhost ||
        isMaskUp ||
        isCoach ||
        isWhiteTiger ||
        isTwinGuard
          ? 58 + this.stageIndex * 2.2
          : 50 + Math.random() * 14) *
        speedMult *
        storyChampSpeedBoost *
        monkeySpeedBonus *
        greatestSpeedBonus *
        champSpeedBonus *
        hitmanSpeedBonus *
        bigGSpeedBonus *
        ghostSpeedBonus *
        maskUpSpeedBonus *
        dragonSpeedBonus *
        coachSpeedBonus *
        clownSpeedBonus *
        clownBoxerSpeedBonus *
        whiteTigerSpeedBonus *
        twinGuardSpeedBonus *
        sweetSpeedBonus *
        popManSpeedBonus *
        gypsySpeedBonus *
        dogSpeedBonus *
        scrappySpeedBonus *
        eliteBoxerSpeedBonus *
        suburbanSpeedBonus,
      state: 'idle',
      attackKind: null,
      comboStep: 0,
      comboWindowTimer: 0,
      stateTimer: 0,
      animTimer: Math.random() * 2,
      hasHitThisSwing: false,
      invulnTimer: 0,
      flashTimer: 0,
      aiCooldown:
        (isChamp
          ? 0.2 + Math.random() * 0.32
          : isContender
          ? 0.28 + Math.random() * 0.42
          : 0.42 + Math.random() * 0.55) *
        (isWhiteTiger
          ? 0.44
          : isGhost
          ? 0.48
          : isHitman
          ? 0.54
          : isMaskUp
          ? 0.62
          : isCoach
          ? 0.46
          : isTwinGuard
          ? 0.72
          : isDragon
          ? 0.88
          : isClownBoxer
          ? 0.65
          : isAlleyScrappy
          ? isChamp
            ? 0.52
            : isContender
            ? 0.62
            : 0.74
          : isRottweiler
          ? isChamp
            ? 0.62
            : isContender
            ? 0.74
            : 0.88
          : isAlleyDog
          ? isChamp
            ? 0.68
            : isContender
            ? 0.8
            : 0.95
          : isMonkey
          ? 0.6
          : isTheChamp
          ? 0.65
          : 1),
      aiActionTimer: isWhiteTiger || isCoach ? 0.14 : isHitman || isAlleyScrappy ? 0.16 : isMaskUp ? 0.18 : isChamp ? 0.18 : isContender ? 0.24 : 0.32,
      aiStrafeDir: Math.random() > 0.5 ? 1 : -1,
      aiRetreatTimer: 0,
      hitmanNoHitTimer: 0,
      hitmanRegenRemaining: isHitman ? Math.round(maxHp * 0.15) : 0,
      hitmanRegenCarry: 0,
      hitmanPostBlockAction: null,
      greatestPhase: isGreatest ? 'roam_flurry' : undefined,
      greatestRoamTimer: isGreatest ? 0.42 : 0,
      knockdownsLeft:
        isBoss || isSubBoss || isSuburbanBrawler
          ? 0
          : isAlleyScrappy
          ? 1
          : isChamp && this.stageIndex >= 4
          ? 1
          : 0,
    };
  }

  public update(dt: number, input: InputState, metrics: ViewportMetrics): void {
    this.lastLaneHeight = metrics.laneHeight;
    const clampedDt = Math.max(0, Math.min(dt, 0.05));
    this.time += clampedDt;

    if (this.announcementTimer > 0) {
      this.announcementTimer -= clampedDt;
      if (this.announcementTimer <= 0) {
        this.announcement = null;
      }
    }

    if (this.shakeTimer > 0) {
      this.shakeTimer -= clampedDt;
    }

    if (this.comboResetTimer > 0) {
      this.comboResetTimer -= clampedDt;
      if (this.comboResetTimer <= 0) {
        this.comboCount = 0;
      }
    }

    this.syncRoundBgm();

    if (this.cutscene) {
      this.cutsceneTimer += clampedDt;
      this.player.animTimer += clampedDt * 0.7;
      for (const e of this.enemies) {
        e.animTimer += clampedDt * 0.7;
      }
      this.updateCamera(clampedDt, metrics);

      // Comic splash cutscenes wait for the START FIGHT button
      if (
        this.cutscene.id === 'smokes_gym_intro' ||
        this.cutscene.id === 'stone_hands_gym_intro' ||
        this.cutscene.id === 'ghost_intro' ||
        this.cutscene.id === 'hitman_gym_intro' ||
        this.cutscene.id === 'dragon_intro' ||
        this.cutscene.id === 'big_g_backyard_intro' ||
        this.cutscene.id === 'gypsy_king_intro' ||
        this.cutscene.id === 'clown_boxer_intro' ||
        this.cutscene.id === 'pop_man_gym_intro' ||
        this.cutscene.id === 'rush_twins_intro' ||
        this.cutscene.id === 'sweet_science_gym_intro' ||
        this.cutscene.id === 'greatest_ring_intro' ||
        this.cutscene.id === 'subway_station_exit' ||
        this.cutscene.id === 'subway_stairs_ambush' ||
        this.cutscene.id === 'champ_tower_entrance' ||
        this.cutscene.id === 'white_tiger_intro' ||
        this.cutscene.id === 'champ_penthouse_intro'
      ) {
        return;
      }

      const actionPressed =
        input.lightPressed ||
        input.hookPressed ||
        input.straightPressed ||
        input.dodgePressed;
      if (actionPressed && this.cutsceneTimer >= 0.35) {
        this.advanceCutscene();
      } else if (this.cutscene.step === 1 && this.cutsceneTimer >= 3.4) {
        this.advanceCutscene();
      } else if (this.cutscene.step === 2 && this.cutsceneTimer >= 5.5) {
        this.skipCutscene();
      }
      return;
    }

    if (this.preSubBossFade) {
      this.preSubBossFade.timer += clampedDt;
      this.player.animTimer += clampedDt * 0.5;
      const rawFade = Math.min(
        1,
        this.preSubBossFade.timer / Math.max(0.05, this.preSubBossFade.duration)
      );
      this.screenFadeAlpha = rawFade * rawFade * (3 - 2 * rawFade);
      if (
        this.preSubBossFade.timer >=
        this.preSubBossFade.duration + this.preSubBossFade.holdDuration
      ) {
        const fade = this.preSubBossFade;
        this.preSubBossFade = null;
        if (fade.kind === 'sub_boss' && fade.waveIndex !== undefined) {
          this.spawnSubBossWaveAfterFade(fade.waveIndex, metrics);
        } else if (fade.kind === 'boss_wave' && fade.waveIndex !== undefined) {
          this.readyFadeWaveIndex = fade.waveIndex;
          this.updateWaves(0, metrics);
          this.readyFadeWaveIndex = null;
        } else if (fade.kind === 'cutscene' && fade.cutscene) {
          if (fade.cutscene.id === 'subway_station_exit') {
            this.stage8ZoneReached = Math.max(this.stage8ZoneReached, 1);
            this.cameraX = STAGE8_STATION_CAMERA_THRESHOLD + 4;
            this.player.x = STAGE8_STATION_CAMERA_THRESHOLD + 46;
            const laneBounds = getStage8LaneBounds(metrics.laneHeight, this.cameraX);
            this.player.y = Math.max(
              laneBounds.minY,
              Math.min(laneBounds.maxY, Math.round(metrics.laneHeight * 0.46))
            );
            this.player.facing = 1;
            this.player.vx = 0;
            this.player.vy = 0;
            this.player.state = 'idle';
          } else if (fade.cutscene.id === 'subway_stairs_ambush') {
            this.stage8ZoneReached = Math.max(this.stage8ZoneReached, 2);
            this.cameraX = STAGE8_STAIRS_CAMERA_THRESHOLD + 4;
            this.player.x = STAGE8_STAIRS_CAMERA_THRESHOLD + 46;
            const laneBounds = getStage8LaneBounds(metrics.laneHeight, this.cameraX);
            this.player.y = Math.round((laneBounds.minY + laneBounds.maxY) * 0.5);
            this.player.facing = 1;
            this.player.vx = 0;
            this.player.vy = 0;
            this.player.state = 'idle';
          } else if (fade.cutscene.id === 'champ_tower_entrance') {
            this.stage8ZoneReached = Math.max(this.stage8ZoneReached, 3);
            this.cameraX = STAGE8_SKYSCRAPER_CAMERA_THRESHOLD + 4;
            this.player.x = STAGE8_SKYSCRAPER_CAMERA_THRESHOLD + 46;
            const laneBounds = getStage8LaneBounds(metrics.laneHeight, this.cameraX);
            this.player.y = Math.max(
              laneBounds.minY,
              Math.min(laneBounds.maxY, Math.round(metrics.laneHeight * 0.52))
            );
            this.player.facing = 1;
            this.player.vx = 0;
            this.player.vy = 0;
            this.player.state = 'idle';
          }
          this.cutscene = fade.cutscene;
          this.cutsceneTimer = 0;
          this.screenFadeAlpha = 1;
          this.screenFadeInTimer = 0;
          arcadeAudio.playBell();
        }
      }
      this.updateParticles(clampedDt);
      this.updateFloatingTexts(clampedDt);
      return;
    }

    if (this.boutReset) {
      this.updateBoutReset(clampedDt, metrics);
      this.updateParticles(clampedDt);
      this.updateFloatingTexts(clampedDt);
      this.updateCamera(clampedDt, metrics);
      this.updatePostFightFade(clampedDt);
      return;
    }

    if (this.hitstopTimer > 0) {
      this.hitstopTimer -= clampedDt;
      this.updateParticles(clampedDt * 0.35);
      if (this.postFightAction !== null) {
        this.updatePostFightFade(clampedDt);
      }
      return;
    }

    if (this.finalKoSlowMo) {
      this.updateFinalKoSlowMo(clampedDt, metrics);
      this.updatePostFightFade(clampedDt);
      return;
    }

    this.updatePlayer(clampedDt, input, metrics);
    if (this.mode === 'VS') {
      this.updateVsMatch();
    } else {
      this.updateWaves(clampedDt, metrics);
    }
    this.updateEnemies(clampedDt, metrics);
    this.updateRideThroughClowns(clampedDt, metrics);
    this.updateFireballs(clampedDt, metrics);
    this.updateGhostOpeningBrick(clampedDt);
    this.updateBrickThrowers(clampedDt, metrics);
    this.updateBricks(clampedDt, metrics);
    this.updateGhostMultiHits(clampedDt);
    this.updateHeroMultiHits(clampedDt);
    // Guarantee neither fighter can ever be pushed or knocked outside Smoke's, Sweet Science's, or Big G's ring on any frame
    const activeStage = this.stages[this.stageIndex];
    if (
      (activeStage?.stageNumber === 1 && this.enteredSmokesGym) ||
      (activeStage?.stageNumber === 5 && this.enteredSweetScienceGym) ||
      (activeStage?.stageNumber === 7 && this.bigGBackyardCutscenePlayed) ||
      (activeStage?.stageNumber === 8 && this.enteredLouisvilleRing)
    ) {
      this.clampFighterBounds(this.player, metrics);
      for (const e of this.enemies) {
        this.clampEnemyBounds(e, metrics);
      }
    }
    this.updatePickups(clampedDt, metrics);
    this.updateParticles(clampedDt);
    this.updateFloatingTexts(clampedDt);
    this.updateCamera(clampedDt, metrics);
    this.updatePostFightFade(clampedDt);
  }

  private updateVsMatch(): void {
    if (this.enemies.length === 0 && !this.stageTransitionQueued) {
      this.stageTransitionQueued = true;
      this.player.state = 'victory';
      this.player.animTimer = 0;
      this.player.vx = 0;
      this.player.vy = 0;
      arcadeAudio.playBell();
      this.score += 1500;
      this.showAnnouncement(`${this.player.name} WINS!`, 2.9);
      this.beginPostFightTransition('victory');
    }
  }

  public hasActiveCutscene(): boolean {
    return this.cutscene !== null;
  }

  public advanceCutscene(): void {
    if (!this.cutscene) return;
    if (
      this.cutscene.id === 'smokes_gym_intro' ||
      this.cutscene.id === 'stone_hands_gym_intro' ||
      this.cutscene.id === 'ghost_intro' ||
      this.cutscene.id === 'hitman_gym_intro' ||
      this.cutscene.id === 'dragon_intro' ||
      this.cutscene.id === 'big_g_backyard_intro' ||
      this.cutscene.id === 'gypsy_king_intro' ||
      this.cutscene.id === 'clown_boxer_intro' ||
      this.cutscene.id === 'pop_man_gym_intro' ||
      this.cutscene.id === 'rush_twins_intro' ||
      this.cutscene.id === 'sweet_science_gym_intro' ||
      this.cutscene.id === 'greatest_ring_intro' ||
      this.cutscene.id === 'subway_station_exit' ||
      this.cutscene.id === 'subway_stairs_ambush' ||
      this.cutscene.id === 'champ_tower_entrance' ||
      this.cutscene.id === 'white_tiger_intro' ||
      this.cutscene.id === 'champ_penthouse_intro'
    ) {
      this.skipCutscene();
      return;
    }
    this.skipCutscene();
  }

  public skipCutscene(): void {
    if (!this.cutscene) return;
    const id = this.cutscene.id;
    this.cutscene = null;
    this.cutsceneTimer = 0;
    // Always fade cleanly from black into the ring/arena AFTER the cutscene closes (never before!)
    this.screenFadeAlpha = 1;
    this.screenFadeInTimer = this.screenFadeInDuration;
    this.showAnnouncement(
      id === 'smokes_gym_intro'
        ? "ROUND 1 · SMOKE'S BOXING GYM!"
        : id === 'stone_hands_gym_intro'
        ? 'ROUND 1 · STONE HANDS GYM!'
        : id === 'ghost_intro'
        ? "ROUND 1 · GHOST · OUTSIDE HITMAN'S GYM!"
        : id === 'hitman_gym_intro'
        ? "ROUND 1 · HITMAN'S BOXING GYM!"
        : id === 'dragon_intro'
        ? 'ROUND 1 · DRAGON · GUARDING POP-MAN GYM!'
        : id === 'pop_man_gym_intro'
        ? 'ROUND 1 · POP-MAN GYM BOUT!'
        : id === 'rush_twins_intro'
        ? 'THE RUSH TWINS · OUTSIDE CLUB SWEET SCIENCE!'
        : id === 'sweet_science_gym_intro'
        ? 'ROUND 1 · SWEET SCIENCE GYM!'
        : id === 'big_g_backyard_intro'
        ? "ROUND 1 · BIG G'S BACKYARD RING!"
        : id === 'clown_boxer_intro'
        ? 'ROUND 1 · CLOWN BOXER · OUTSIDE THE BIG-TOP TENT!'
        : id === 'gypsy_king_intro'
        ? 'ROUND 1 · GYPSY KING'
        : id === 'subway_station_exit'
        ? 'SUBWAY STATION!'
        : id === 'subway_stairs_ambush'
        ? 'SUBWAY STEPS GOING UP!'
        : id === 'champ_tower_entrance'
        ? 'SKYSCRAPER BUILDING!'
        : id === 'white_tiger_intro'
        ? "ROUND 1 · WHITE TIGER · CHAMP'S HALLWAY!"
        : id === 'champ_penthouse_intro'
        ? 'ROUND 1 · THE CHAMP · ROOFTOP RING!'
        : 'ROUND 1 · THE GREATEST',
      2.2
    );
    if (id === 'ghost_intro') {
      // As soon as Ghost's pre-fight cutscene ends, Ghost immediately hurls a red brick straight at Under Dog!
      this.ghostOpeningBrickPending = true;
      this.ghostOpeningBrickTimer = 0.36;
      const ghost = this.enemies.find((e) => e.palette === 'ghost' && e.hp > 0);
      if (ghost) {
        ghost.aiCooldown = Math.max(ghost.aiCooldown, 0.72);
        ghost.vx = 0;
        ghost.vy = 0;
      }
    }
    arcadeAudio.playBell();
  }

  private isBoutFight(): boolean {
    if (!this.boutActive) return false;
    const opp = this.enemies[0];
    return Boolean(
      opp &&
        (this.mode === 'VS' || opp.isBoss || this.isSubBossPalette(opp.palette))
    );
  }

  private isBoxingMatchPhase(): boolean {
    const stage = this.stages[this.stageIndex];
    if (!stage) return this.mode === 'VS';
    return (
      this.mode === 'VS' ||
      this.isBoutFight() ||
      (this.cutscene !== null &&
        this.cutscene.id !== 'subway_station_exit' &&
        this.cutscene.id !== 'subway_stairs_ambush' &&
        this.cutscene.id !== 'champ_tower_entrance') ||
      (this.preSubBossFade !== null && this.preSubBossFade.kind !== 'cutscene') ||
      (stage.stageNumber === 1 && this.enteredSmokesGym) ||
      (stage.stageNumber === 2 && this.enteredStoneHandsGym) ||
      (stage.stageNumber === 3 && this.enteredHitmanGym) ||
      (stage.stageNumber === 4 && this.enteredPopManGym) ||
      (stage.stageNumber === 6 && this.enteredCarnivalTent) ||
      (stage.stageNumber === 7 && this.bigGBackyardCutscenePlayed) ||
      (stage.stageNumber === 8 && this.enteredLouisvilleRing) ||
      (stage.stageNumber === 9 && this.enteredPenthouseRing)
    );
  }

  private isChampionFightPhase(): boolean {
    const stage = this.stages[this.stageIndex];
    if (this.mode === 'VS') {
      return Boolean(
        this.vsConfig &&
          !isVsStreetSubBossMatch(this.vsConfig) &&
          this.vsConfig.opponentPalette !== 'white_tiger'
      );
    }
    if (!stage) return false;
    const opp = this.enemies[0];
    if (opp?.isBoss) return true;
    if (
      this.cutscene !== null &&
      this.cutscene.id !== 'subway_station_exit' &&
      this.cutscene.id !== 'subway_stairs_ambush' &&
      this.cutscene.id !== 'champ_tower_entrance' &&
      this.cutscene.id !== 'ghost_intro' &&
      this.cutscene.id !== 'dragon_intro' &&
      this.cutscene.id !== 'rush_twins_intro' &&
      this.cutscene.id !== 'clown_boxer_intro' &&
      this.cutscene.id !== 'white_tiger_intro'
    ) {
      return true;
    }
    return (
      (stage.stageNumber === 1 && this.enteredSmokesGym) ||
      (stage.stageNumber === 2 && this.enteredStoneHandsGym) ||
      (stage.stageNumber === 3 && this.enteredHitmanGym) ||
      (stage.stageNumber === 4 && this.enteredPopManGym) ||
      (stage.stageNumber === 5 && this.enteredSweetScienceGym) ||
      (stage.stageNumber === 6 && this.enteredCarnivalTent) ||
      (stage.stageNumber === 7 && this.bigGBackyardCutscenePlayed) ||
      (stage.stageNumber === 8 && this.enteredLouisvilleRing) ||
      (stage.stageNumber === 9 &&
        this.enteredPenthouseRing &&
        this.enteredChampRooftop)
    );
  }

  private syncRoundBgm(): void {
    if (!arcadeAudio.isMusicPlaying() || arcadeAudio.isMuted()) return;
    const stage = this.stages[this.stageIndex];
    if (!stage) return;
    const desired = getBgmTrackForRound(
      stage.stageNumber,
      this.isChampionFightPhase()
    );
    if (arcadeAudio.getCurrentTrackId() !== desired) {
      arcadeAudio.switchToNextTrack(desired);
    }
  }

  private startFinalKoSlowMo(loser: 'player' | 'enemy', dir: number): boolean {
    if (
      !this.isBoutFight() ||
      this.finalKoSlowMo !== null ||
      this.boutReset !== null ||
      this.postFightAction !== null ||
      this.stageTransitionQueued ||
      this.gameOverTriggered
    ) {
      return false;
    }
    const opp = this.enemies[0];
    if (!opp) return false;
    const isFinalKnockout =
      loser === 'enemy' ? this.playerBoutWins >= 1 : this.enemyBoutWins >= 1;
    if (!isFinalKnockout) return false;

    const loserFighter = loser === 'player' ? this.player : opp;
    const safeDir = dir >= 0 ? 1 : -1;

    this.ghostMultiHits = [];
    this.heroMultiHits = [];
    this.fireballs = [];
    this.bricks = [];

    loserFighter.hp = 0;
    loserFighter.dizzyTimer = 0;
    loserFighter.attackKind = null;
    loserFighter.comboStep = 0;
    loserFighter.state = 'hit';
    loserFighter.stateTimer = 2.0;
    loserFighter.z = 0;
    loserFighter.vz = 0;
    loserFighter.vx = 0;
    loserFighter.vy = 0;
    loserFighter.facing = safeDir > 0 ? -1 : 1;
    loserFighter.flashTimer = 0.28;

    this.finalKoSlowMo = {
      loser,
      dir: safeDir,
      elapsed: 0,
      slideDuration: 1.12,
      settled: false,
      postDropTimer: 0,
      dustTimer: 0,
      trailTimer: 0,
      trail: [],
    };

    arcadeAudio.playHit(true);
    arcadeAudio.playKnockdown();
    this.hitstopTimer = 0.095;
    this.shakeTimer = 0.34;
    this.shakeMagnitude = 5.4;
    this.spawnImpactParticles(loserFighter.x, loserFighter.y, 36, '#facc15', 18, 'spark');
    this.spawnImpactParticles(loserFighter.x, loserFighter.y, 34, '#f97316', 14, 'spark');
    this.spawnImpactParticles(loserFighter.x, loserFighter.y, 32, '#ffffff', 10, 'spark');
    this.spawnImpactParticles(loserFighter.x, loserFighter.y, 34, '#e0f2fe', 12, 'sweat');
    this.spawnFloatingText(loserFighter.x, loserFighter.y, 58, 'FINAL K.O.!', '#facc15');
    this.showAnnouncement('FINAL K.O.!', 1.85);
    return true;
  }

  private updateFinalKoSlowMo(clampedDt: number, metrics: ViewportMetrics): void {
    const s = this.finalKoSlowMo;
    if (!s) return;
    const opp = this.enemies[0];
    if (!opp) {
      this.finalKoSlowMo = null;
      return;
    }
    const loserFighter = s.loser === 'player' ? this.player : opp;
    const winnerFighter = s.loser === 'player' ? opp : this.player;

    if (!s.settled) {
      s.elapsed += clampedDt;
      const progress = Math.min(1, s.elapsed / s.slideDuration);
      const slowDt = clampedDt * 0.22;

      // Smooth decelerating backward slide in slow motion across the ring
      const slideSpeed = 162 * Math.pow(1 - progress, 1.3) + 16;
      loserFighter.x += s.dir * slideSpeed * clampedDt;
      loserFighter.z = 0;
      loserFighter.vz = 0;
      if (loserFighter.isPlayer) {
        this.clampFighterBounds(loserFighter, metrics);
      } else {
        this.clampEnemyBounds(loserFighter, metrics);
      }

      // Hold the winner's power punch follow-through in crisp slow motion
      winnerFighter.animTimer += slowDt * 0.55;
      loserFighter.animTimer += slowDt;
      loserFighter.flashTimer = Math.max(0, loserFighter.flashTimer - clampedDt);

      // Motion-trail afterimages behind the sliding knocked-out fighter
      s.trailTimer += clampedDt;
      if (s.trailTimer >= 0.085) {
        s.trailTimer = 0;
        const impactPose = this.getFinalKoImpactPose(loserFighter, progress);
        s.trail.push({
          x: loserFighter.x,
          y: loserFighter.y,
          facing: loserFighter.facing,
          pose: impactPose,
          alpha: 0.42,
        });
        if (s.trail.length > 4) {
          s.trail.shift();
        }
      }
      for (const t of s.trail) {
        t.alpha = Math.max(0, t.alpha - clampedDt * 0.72);
      }

      // Heel skid dust sparks in slow motion
      s.dustTimer += clampedDt;
      if (s.dustTimer >= 0.11) {
        s.dustTimer = 0;
        this.spawnImpactParticles(
          loserFighter.x - s.dir * 8,
          loserFighter.y,
          3,
          '#e2e8f0',
          4,
          'dust'
        );
      }

      this.updateParticles(slowDt);
      this.updateFloatingTexts(slowDt);
      this.updateCamera(clampedDt, metrics);

      if (s.elapsed >= s.slideDuration) {
        // Exit slow motion -> slam flat into Knocked Out sprite frame at full speed!
        s.settled = true;
        s.postDropTimer = 0;
        s.trail = [];
        loserFighter.state = 'knockdown';
        loserFighter.hp = 0;
        loserFighter.stateTimer = 99;
        loserFighter.vx = 0;
        loserFighter.vy = 0;
        loserFighter.z = 0;
        loserFighter.vz = 0;
        loserFighter.flashTimer = 0;
        arcadeAudio.playKnockdown();
        this.shakeTimer = 0.22;
        this.shakeMagnitude = 3.8;
        this.spawnImpactParticles(loserFighter.x, loserFighter.y, 4, '#cbd5e1', 12, 'dust');
        this.spawnImpactParticles(loserFighter.x, loserFighter.y, 18, '#facc15', 8, 'spark');
      }
      return;
    }

    // Out of slow motion: hold the Knocked Out sprite frame at normal speed briefly before victory pose
    s.postDropTimer += clampedDt;
    winnerFighter.animTimer += clampedDt;
    loserFighter.animTimer += clampedDt;
    this.updateParticles(clampedDt);
    this.updateFloatingTexts(clampedDt);
    this.updateCamera(clampedDt, metrics);

    if (s.postDropTimer >= 0.48) {
      const loser = s.loser;
      this.finalKoSlowMo = null;
      this.handleBoutKnockout(loser, metrics);
    }
  }

  private getFinalKoImpactPose(f: Fighter, progress: number): FighterPose {
    if (progress < 0.5) {
      return 'hit';
    }
    if (
      f.palette === 'champ_pacman' ||
      f.palette === 'champ_sugar' ||
      f.palette === 'white_tiger'
    ) {
      return 'fall';
    }
    return 'stagger';
  }

  private handleBoutKnockout(
    loser: 'player' | 'enemy',
    metrics: ViewportMetrics
  ): void {
    if (
      !this.isBoutFight() ||
      this.boutReset !== null ||
      this.finalKoSlowMo !== null ||
      this.postFightAction !== null ||
      this.stageTransitionQueued ||
      this.gameOverTriggered
    ) {
      return;
    }
    const opp = this.enemies[0];
    if (!opp) return;

    this.ghostMultiHits = [];
    this.heroMultiHits = [];
    this.heroSuperActiveId = null;
    this.heroSuperStage = 0;
    this.fireballs = [];
    this.bricks = [];

    if (loser === 'enemy') {
      this.playerBoutWins++;
    } else {
      this.enemyBoutWins++;
    }

    // Best 2 out of 3 knockouts: first fighter to 2 KOs wins the bout!
    if (this.playerBoutWins >= 2) {
      opp.state = 'knockdown';
      opp.hp = 0;
      opp.stateTimer = 99;
      opp.vx = 0;
      opp.vy = 0;
      opp.z = 0;
      opp.vz = 0;
      opp.dizzyTimer = 0;

      this.player.state = 'victory';
      this.player.attackKind = null;
      this.player.comboStep = 0;
      this.player.animTimer = 0;
      this.player.vx = 0;
      this.player.vy = 0;
      this.player.dizzyTimer = 0;

      arcadeAudio.playBell();

      if (this.mode === 'VS') {
        this.stageTransitionQueued = true;
        this.score += 1500;
        this.showAnnouncement(`${this.player.name} WINS!`, 2.9);
        this.beginPostFightTransition('victory');
        return;
      }

      const stage = this.stages[this.stageIndex];
      const activeWave = stage.waves.find((w) => w.spawned && !w.cleared);
      if (activeWave) {
        activeWave.cleared = true;
      }

      if (!opp.isBoss && this.isSubBossPalette(opp.palette)) {
        this.score += 750;
        this.onSubBossDefeated?.(stage.stageNumber, opp.palette);
        this.showAnnouncement('SUB-BOSS DEFEATED!', 2.9);
        this.beginPostFightTransition('sub_boss_next');
        return;
      }

      this.stageTransitionQueued = true;
      this.score += 1500 + 1000 * stage.stageNumber;
      let unlockedBodyBlastNow = false;
      if (isChampionPaletteId(stage.championPalette)) {
        if (stage.championPalette === 'champ_hitman' && !this.bodyBlastUnlocked) {
          this.bodyBlastUnlocked = true;
          unlockedBodyBlastNow = true;
          this.showAnnouncement('HOOK COMBO UNLOCKED!', 3.6);
          this.spawnFloatingText(
            this.player.x,
            this.player.y,
            56,
            'HOOK COMBO UNLOCKED!',
            '#fb923c'
          );
          arcadeAudio.playSpecial();
        }
        this.onChampionDefeated?.(stage.stageNumber, stage.championPalette);
      }
      if (!unlockedBodyBlastNow) {
        this.showAnnouncement(`${this.player.name} WINS!`, 2.9);
      }
      this.beginPostFightTransition(
        this.stageIndex >= this.stages.length - 1 ? 'victory' : 'stage_clear'
      );
      return;
    }

    if (this.enemyBoutWins >= 2) {
      this.gameOverTriggered = true;
      this.player.state = 'knockdown';
      this.player.hp = 0;
      this.player.stateTimer = 99;
      this.player.vx = 0;
      this.player.vy = 0;
      this.player.z = 0;
      this.player.vz = 0;
      this.player.dizzyTimer = 0;

      opp.state = 'victory';
      opp.attackKind = null;
      opp.comboStep = 0;
      opp.animTimer = 0;
      opp.vx = 0;
      opp.vy = 0;
      opp.dizzyTimer = 0;

      arcadeAudio.playBell();
      this.showAnnouncement(`${opp.name} WINS!`, 2.9);
      this.beginPostFightTransition('game_over');
      return;
    }

    // Round KO (score is now 1-0 or 1-1): begin corner reset choreography for Round 2 or Round 3!
    const bounds = this.getArenaBounds(metrics);
    const leftCornerX = bounds.minX + 20;
    const rightCornerX = bounds.maxX - 20;
    const cornerY = Math.round((bounds.minY + bounds.maxY) * 0.52);

    const loserFighter = loser === 'player' ? this.player : opp;
    const winnerFighter = loser === 'player' ? opp : this.player;

    const distLeft = Math.abs(loserFighter.x - leftCornerX);
    const distRight = Math.abs(loserFighter.x - rightCornerX);
    const winnerCornerX = distLeft >= distRight ? leftCornerX : rightCornerX;
    const loserCornerX =
      winnerCornerX === leftCornerX ? rightCornerX : leftCornerX;

    loserFighter.state = 'knockdown';
    loserFighter.attackKind = null;
    loserFighter.comboStep = 0;
    loserFighter.stateTimer = 99;
    loserFighter.vx = 0;
    loserFighter.vy = 0;
    loserFighter.z = 0;
    loserFighter.vz = 0;
    loserFighter.dizzyTimer = 0;

    winnerFighter.state = 'walk';
    winnerFighter.attackKind = null;
    winnerFighter.comboStep = 0;
    winnerFighter.vx = 0;
    winnerFighter.vy = 0;
    winnerFighter.z = 0;
    winnerFighter.vz = 0;
    winnerFighter.dizzyTimer = 0;

    arcadeAudio.playBell();
    this.showAnnouncement(
      `KO! ${winnerFighter.name} TAKES RD ${this.boutRound}!`,
      1.7
    );

    this.boutReset = {
      loser,
      phase: 'winner_to_corner',
      timer: 0,
      winnerCornerX,
      loserCornerX,
      cornerY,
      refillStartPlayerHp: Math.max(0, this.player.hp),
      refillStartEnemyHp: Math.max(0, opp.hp),
      refillChimed: false,
    };
  }

  private updateBoutReset(dt: number, metrics: ViewportMetrics): void {
    const r = this.boutReset;
    const opp = this.enemies[0];
    if (!r || !opp) {
      this.boutReset = null;
      return;
    }

    const loserFighter = r.loser === 'player' ? this.player : opp;
    const winnerFighter = r.loser === 'player' ? opp : this.player;
    r.timer += dt;

    if (r.phase === 'winner_to_corner') {
      // Knocked-out fighter stays in getting-up pose right where they fell
      loserFighter.state = 'knockdown';
      loserFighter.vx = 0;
      loserFighter.vy = 0;
      loserFighter.z = 0;
      loserFighter.animTimer += dt;

      // Standing fighter walks to the furthest corner to wait
      const dx = r.winnerCornerX - winnerFighter.x;
      const dy = r.cornerY - winnerFighter.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 3.5) {
        const step = Math.min(dist, 92 * dt);
        winnerFighter.x += (dx / dist) * step;
        winnerFighter.y += (dy / dist) * step;
        winnerFighter.facing = dx >= 0 ? 1 : -1;
        winnerFighter.state = 'walk';
        winnerFighter.animTimer += dt;
      } else {
        winnerFighter.x = r.winnerCornerX;
        winnerFighter.y = r.cornerY;
        winnerFighter.state = 'idle';
        winnerFighter.facing = loserFighter.x >= winnerFighter.x ? 1 : -1;
        winnerFighter.animTimer += dt;
        if (r.timer >= 0.95) {
          r.phase = 'loser_to_corner';
          r.timer = 0;
        }
      }
      this.clampFighterBounds(this.player, metrics);
      this.clampEnemyBounds(opp, metrics);
      return;
    }

    if (r.phase === 'loser_to_corner') {
      // Winner waits in their corner facing across the ring
      winnerFighter.x = r.winnerCornerX;
      winnerFighter.y = r.cornerY;
      winnerFighter.state = 'idle';
      winnerFighter.facing = r.loserCornerX >= r.winnerCornerX ? 1 : -1;
      winnerFighter.animTimer += dt;

      // Knocked-out fighter finishes getting up, then walks to the opposite corner
      if (r.timer < 0.35) {
        loserFighter.state = 'knockdown';
        loserFighter.animTimer += dt;
      } else {
        const dx = r.loserCornerX - loserFighter.x;
        const dy = r.cornerY - loserFighter.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 3.5) {
          const step = Math.min(dist, 78 * dt);
          loserFighter.x += (dx / dist) * step;
          loserFighter.y += (dy / dist) * step;
          loserFighter.facing = dx >= 0 ? 1 : -1;
          loserFighter.state = 'walk';
          loserFighter.animTimer += dt;
        } else {
          loserFighter.x = r.loserCornerX;
          loserFighter.y = r.cornerY;
          loserFighter.state = 'idle';
          loserFighter.facing = r.winnerCornerX >= r.loserCornerX ? 1 : -1;
          loserFighter.animTimer += dt;
          r.phase = 'refill_health';
          r.timer = 0;
          r.refillStartPlayerHp = Math.max(0, this.player.hp);
          r.refillStartEnemyHp = Math.max(0, opp.hp);
          r.refillChimed = false;
        }
      }
      this.clampFighterBounds(this.player, metrics);
      this.clampEnemyBounds(opp, metrics);
      return;
    }

    if (r.phase === 'refill_health') {
      this.player.state = 'idle';
      opp.state = 'idle';
      this.player.facing = opp.x >= this.player.x ? 1 : -1;
      opp.facing = this.player.x >= opp.x ? 1 : -1;
      this.player.animTimer += dt;
      opp.animTimer += dt;

      const t = Math.min(1, r.timer / 0.75);
      this.player.hp = Math.round(
        r.refillStartPlayerHp + (this.player.maxHp - r.refillStartPlayerHp) * t
      );
      opp.hp = Math.round(
        r.refillStartEnemyHp + (opp.maxHp - r.refillStartEnemyHp) * t
      );
      this.player.stamina = this.player.maxStamina;
      opp.stamina = opp.maxStamina;

      if (t >= 1) {
        this.player.hp = this.player.maxHp;
        opp.hp = opp.maxHp;
        this.player.dizzyTimer = 0;
        this.player.dizzyCooldown = 0;
        this.player.ironChinCooldown = 0;
        this.player.heroHookComboCount = 0;
        this.player.lightHitComboCount = 0;
        this.player.lightHitComboDecayTimer = 0;
        opp.dizzyTimer = 0;
        opp.dizzyCooldown = 0;
        opp.ironChinCooldown = 0;
        opp.heroHookComboCount = 0;
        opp.lightHitComboCount = 0;
        opp.lightHitComboDecayTimer = 0;
        if (!r.refillChimed) {
          r.refillChimed = true;
          arcadeAudio.playPickup();
          this.spawnImpactParticles(
            this.player.x,
            this.player.y,
            34,
            '#38bdf8',
            10,
            'spark'
          );
          this.spawnImpactParticles(opp.x, opp.y, 34, '#facc15', 10, 'spark');
        }
        this.boutRound = Math.min(3, this.boutRound + 1);
        this.props = this.props.filter((pr) => pr.kind !== 'tape');
        this.ringTapeTossPending = false;
        this.ringTapeTossTimer = 0;
        this.rookieWeaknessTapeTimer = 0;
        this.resetSuperPunchUses();
        this.showAnnouncement(`ROUND ${this.boutRound} · SUPERS RESET!`, 1.45);
        r.phase = 'round_announce';
        r.timer = 0;
      }
      return;
    }

    // phase === 'round_announce': show ROUND 2 / ROUND 3, then ring bell and resume!
    this.player.state = 'idle';
    opp.state = 'idle';
    this.player.facing = opp.x >= this.player.x ? 1 : -1;
    opp.facing = this.player.x >= opp.x ? 1 : -1;
    this.player.animTimer += dt;
    opp.animTimer += dt;
    if (r.timer >= 1.15) {
      arcadeAudio.playBell();
      this.showAnnouncement('FIGHT!', 0.9);
      this.player.invulnTimer = 0;
      opp.invulnTimer = 0;
      opp.aiCooldown = 0.48;
      this.duelOrbitTimer = 0.9;
      this.boutReset = null;
    }
  }

  private spawnSubBossWaveAfterFade(
    waveIndex: number,
    metrics: ViewportMetrics
  ): void {
    const stage = this.stages[this.stageIndex];
    const wave = stage?.waves[waveIndex];
    if (!wave || wave.spawned) {
      this.screenFadeAlpha = 1;
      this.screenFadeInTimer = this.screenFadeInDuration;
      return;
    }

    wave.spawned = true;
    const isWhiteTigerPenthouseWave =
      stage.stageNumber === 9 &&
      wave.enemies.some((e) => e.palette === 'white_tiger');
    if (isWhiteTigerPenthouseWave) {
      // White Tiger fights in the boxing ring INSIDE the Penthouse!
      preloadStageBackground(9, 'arena');
      this.enteredPenthouseRing = true;
      this.enteredChampRooftop = false;
      this.lockedCameraX = Math.max(
        STAGE8_ROOFTOP_CAMERA_THRESHOLD,
        Math.min(
          stage.length - metrics.viewW,
          STAGE8_PENTHOUSE_RING_CENTER - Math.round(metrics.viewW / 2)
        )
      );
    } else {
      // All outdoor sub-bosses (Mask Up, Ghost, Dragon, Clown Boxer, Coach) fight outside in the street before entering the gym/tent/coliseum!
      this.lockedCameraX = Math.max(
        0,
        Math.min(stage.length - metrics.viewW, wave.lockCameraX)
      );
    }
    this.cameraX = this.lockedCameraX;

    this.pendingWaveSpawns = [];
    this.waveReinforceTimer = 0;
    this.rideThroughClowns = [];
    this.brickThrowers = [];
    this.bricks = [];
    this.ghostOpeningBrickPending = false;
    this.ghostOpeningBrickTimer = 0;
    this.fireballs = [];
    this.props = this.props.filter((pr) => pr.kind !== 'crate');

    const bounds = this.getArenaBounds(metrics);
    const laneY = Math.round((bounds.minY + bounds.maxY) * 0.52);
    const leftX = isWhiteTigerPenthouseWave
      ? STAGE8_PENTHOUSE_RING_LEFT + 48
      : bounds.minX + 26;
    const rightX = isWhiteTigerPenthouseWave
      ? STAGE8_PENTHOUSE_RING_RIGHT - 48
      : bounds.maxX - 26;

    this.player.x = leftX;
    this.player.y = laneY;
    this.player.z = 0;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.vz = 0;
    this.player.facing = 1;
    this.player.state = 'idle';
    this.player.stamina = this.player.maxStamina;
    this.player.dizzyTimer = 0;
    this.player.dizzyCooldown = 0;
    this.player.ironChinCooldown = 0;
    this.resetSuperPunchUses();

    const isTwinGuardWave = wave.enemies.some((e) => e.palette === 'twin_guard');
    for (let eIdx = 0; eIdx < wave.enemies.length; eIdx++) {
      const def = wave.enemies[eIdx];
      const spawnX =
        wave.enemies.length > 1
          ? Math.min(bounds.maxX - 10, rightX + (eIdx === 0 ? -20 : 6))
          : rightX;
      const spawnY =
        wave.enemies.length > 1
          ? Math.max(
              bounds.minY + 6,
              Math.min(bounds.maxY - 6, laneY + (eIdx === 0 ? -18 : 20))
            )
          : laneY;
      const subBoss = this.spawnEnemy(
        def.palette,
        def.name,
        spawnX,
        spawnY,
        !!def.isBoss
      );
      subBoss.facing = -1;
      subBoss.state = 'idle';
      subBoss.aiCooldown = Math.max(
        subBoss.aiCooldown,
        eIdx === 0 ? 0.68 : 1.05
      );
      this.enemies.push(subBoss);
      this.lastActiveEnemy = subBoss;
    }

    // Twin Security Guards fight as a continuous 2-on-1 street fight so each twin can be KO'd individually or together!
    this.resetBoutState(!isTwinGuardWave);
    this.duelOrbitDir = Math.random() < 0.5 ? 1 : -1;
    this.duelOrbitTimer = 1.15;
    this.duelOrbitSwitchTimer = 2.2 + Math.random() * 1.4;
    this.screenFadeAlpha = 1;
    this.screenFadeInTimer = this.screenFadeInDuration;

    if (wave.enemies.some((e) => e.palette === 'mask_up')) {
      this.showAnnouncement("ROUND 1 · MASK UP · OUTSIDE SMOKE'S GYM!", 2.5);
    } else if (wave.enemies.some((e) => e.palette === 'ghost')) {
      ensureFighterSpritesLoaded('ghost');
      ensureFighterSpritesLoaded('champ_hitman');
      if (!this.ghostCutscenePlayed) {
        this.ghostCutscenePlayed = true;
        this.cutscene = {
          id: 'ghost_intro',
          step: 1,
          speaker: 'GHOST',
          caption:
            "All you got is that right hand, Underdog — you ain't got no skills!",
        };
        this.cutsceneTimer = 0;
      } else {
        this.showAnnouncement("ROUND 1 · GHOST · OUTSIDE HITMAN'S GYM!", 2.5);
      }
    } else if (wave.enemies.some((e) => e.palette === 'dragon')) {
      ensureFighterSpritesLoaded('dragon');
      ensureFighterSpritesLoaded('champ_pacman');
      if (!this.dragonCutscenePlayed) {
        this.dragonCutscenePlayed = true;
        this.cutscene = {
          id: 'dragon_intro',
          step: 1,
          speaker: 'DRAGON',
          caption: "You've come a long way, old man, just to be knocked out!",
        };
        this.cutsceneTimer = 0;
      } else {
        this.showAnnouncement('ROUND 1 · DRAGON · GUARDING POP-MAN GYM!', 2.5);
      }
    } else if (isTwinGuardWave) {
      ensureFighterSpritesLoaded('twin_guard');
      ensureFighterSpritesLoaded('champ_sugar');
      if (!this.rushTwinsCutscenePlayed) {
        this.rushTwinsCutscenePlayed = true;
        this.cutscene = {
          id: 'rush_twins_intro',
          step: 1,
          speaker: 'THE RUSH TWINS',
          caption:
            "This trash thinks he can beat the boss! — He's not getting in.",
        };
        this.cutsceneTimer = 0;
      } else {
        this.showAnnouncement('THE RUSH TWINS · OUTSIDE CLUB SWEET SCIENCE!', 2.8);
      }
    } else if (wave.enemies.some((e) => e.palette === 'clown_boxer')) {
      if (!this.clownBoxerCutscenePlayed) {
        this.clownBoxerCutscenePlayed = true;
        this.cutscene = {
          id: 'clown_boxer_intro',
          step: 1,
          speaker: 'CLOWN BOXER',
          caption: 'HA HA HA!',
        };
        this.cutsceneTimer = 0;
      } else {
        this.showAnnouncement('ROUND 1 · CLOWN BOXER · OUTSIDE THE BIG-TOP TENT!', 2.5);
      }
    } else if (wave.enemies.some((e) => e.palette === 'coach')) {
      this.showAnnouncement('ROUND 1 · COACH · OUTSIDE THE COLISEUM!', 2.5);
    } else if (wave.enemies.some((e) => e.palette === 'white_tiger')) {
      if (!this.whiteTigerCutscenePlayed) {
        this.whiteTigerCutscenePlayed = true;
        this.cutscene = {
          id: 'white_tiger_intro',
          step: 1,
          speaker: 'THE CHAMP',
          caption:
            'I really was looking forward to fighting you, but my tiger is hungry.',
        };
        this.cutsceneTimer = 0;
      } else {
        this.showAnnouncement("ROUND 1 · WHITE TIGER · CHAMP'S PENTHOUSE!", 2.5);
      }
    } else {
      const first = wave.enemies[0];
      this.showAnnouncement(`ROUND 1 · ${first?.name ?? 'SUB-BOSS'}!`, 2.5);
    }
    arcadeAudio.playBell();
  }

  private isSubBossPalette(palette: FighterPaletteId): boolean {
    return (
      palette === 'dragon' ||
      palette === 'mask_up' ||
      palette === 'ghost' ||
      palette === 'clown_boxer' ||
      palette === 'coach' ||
      palette === 'white_tiger' ||
      palette === 'twin_guard'
    );
  }

  private getDuelOpponent(): Fighter | null {
    // 360° combat lock-on stays ACTIVE during the Rush Twins sub-boss fight:
    // focus locks onto the Front Twin (RUSH TWIN I) while he's standing, then automatically
    // transfers to the surviving twin (RUSH TWIN II) once RUSH TWIN I is KO'd!
    if (
      this.enemies.length >= 1 &&
      this.enemies.every((e) => e.palette === 'twin_guard')
    ) {
      return (
        this.enemies.find((e) => e.name === 'RUSH TWIN I' && e.hp > 0) ??
        this.enemies.find((e) => e.hp > 0) ??
        this.enemies[0] ??
        null
      );
    }
    if (this.enemies.length !== 1) return null;
    const opp = this.enemies[0];
    if (
      this.mode === 'VS' ||
      opp.isBoss ||
      this.isSubBossPalette(opp.palette)
    ) {
      return opp;
    }
    return null;
  }

  private aimPlayerAttackAtTarget(
    p: Fighter,
    lungeSpeed: number,
    _yGain: number,
    _maxVy: number,
    duelOpp: Fighter | null
  ): Fighter | null {
    // 360° radial aiming & facing lock apply strictly to 1-on-1 bouts (Sub-Bosses, Champions, Versus);
    // street fighting stays classic horizontal beat 'em up style.
    const target = duelOpp && duelOpp.state !== 'knockdown' ? duelOpp : null;
    if (!target) {
      const isClosePocketPunch =
        p.attackKind === 'body_blast_jab' ||
        p.attackKind === 'body_blast_cross' ||
        p.attackKind === 'hook' ||
        p.attackKind === 'uppercut_right' ||
        p.attackKind === 'jab' ||
        p.attackKind === 'cross';
      if (isClosePocketPunch) {
        const hasCloseEnemy = this.enemies.some(
          (e) =>
            e.state !== 'knockdown' &&
            Math.abs(e.x - p.x) <= 34 &&
            (e.x - p.x) * p.facing >= -16 &&
            Math.abs(e.y - p.y) <= 32
        );
        p.vx = p.facing * (hasCloseEnemy ? Math.min(lungeSpeed, 14) : lungeSpeed);
      } else {
        p.vx = p.facing * lungeSpeed;
      }
      p.vy = 0;
      return null;
    }
    const toX = target.x - p.x;
    const toY = target.y - p.y;
    if (Math.abs(toX) > 0.5) {
      p.facing = toX >= 0 ? 1 : -1;
    }
    this.lastActiveEnemy = target;

    // Stand right on your current angle! Only step directly along the true 360° radial line
    // toward the opponent when throwing a lunging punch from outside close pocket range.
    const dist = Math.hypot(toX, toY) || 1;
    const dirX = toX / dist;
    const dirY = toY / dist;
    const isStandingPunch = lungeSpeed <= 30;
    if (isStandingPunch) {
      const microStep = dist > 32 ? Math.min(lungeSpeed * 0.65, (dist - 28) * 1.4) : 0;
      p.vx = dirX * microStep;
      p.vy = dirY * microStep * 0.85;
    } else if (dist <= 30) {
      // Already right in the pocket on this angle — hold position and throw cleanly!
      p.vx = dirX * 12;
      p.vy = dirY * 10;
    } else {
      // Step strictly along the angle toward the target without sliding sideways off the angle
      const cappedLunge = Math.min(lungeSpeed, Math.max(24, (dist - 24) * 3.2));
      p.vx = dirX * cappedLunge;
      p.vy = dirY * cappedLunge * 0.85;
    }
    return target;
  }

  private canEnterDizzy(f: Fighter): boolean {
    return f.isPlayer || f.isBoss || this.isSubBossPalette(f.palette);
  }

  private hasCustomDizzySprites(palette: FighterPaletteId): boolean {
    return (
      palette === 'hero' ||
      palette === 'champ_greatest' ||
      palette === 'ghost' ||
      palette === 'coach' ||
      palette === 'white_tiger' ||
      palette === 'champ_stone' ||
      palette === 'champ_joe' ||
      palette === 'champ_gypsy' ||
      palette === 'street_red' ||
      palette === 'champ_pacman' ||
      palette === 'mask_up' ||
      palette === 'champ_hitman' ||
      palette === 'champ_sugar' ||
      palette === 'champ_champ' ||
      palette === 'dragon' ||
      palette === 'clown_boxer' ||
      palette === 'twin_guard' ||
      palette === 'alley_dog' ||
      palette === 'rottweiler'
    );
  }

  private hasStrongChin(f: Fighter): boolean {
    return f.palette === 'hero';
  }

  private tickDizzyState(f: Fighter, dt: number): void {
    if ((f.ironChinCooldown ?? 0) > 0) {
      f.ironChinCooldown = Math.max(0, (f.ironChinCooldown ?? 0) - dt);
    }
    if ((f.dizzyCooldown ?? 0) > 0) {
      f.dizzyCooldown = Math.max(0, (f.dizzyCooldown ?? 0) - dt);
    }
    if ((f.dizzyTimer ?? 0) > 0) {
      if (f.state === 'knockdown' || f.state === 'victory') {
        f.dizzyTimer = 0;
        return;
      }
      f.dizzyTimer = Math.max(0, (f.dizzyTimer ?? 0) - dt);
      if (f.dizzyTimer <= 0) {
        const strongChin = this.hasStrongChin(f);
        const heal = Math.max(
          strongChin ? 10 : 8,
          Math.round(f.maxHp * (strongChin ? 0.22 : 0.18))
        );
        f.hp = Math.min(f.maxHp, f.hp + heal);
        f.stamina = Math.min(f.maxStamina, f.stamina + (strongChin ? 45 : 35));
        f.dizzyCooldown = strongChin ? 7.5 : 9.5;
        arcadeAudio.playPickup();
        this.spawnImpactParticles(
          f.x,
          f.y,
          32,
          strongChin ? '#fbbf24' : '#38bdf8',
          strongChin ? 12 : 10,
          'spark'
        );
        this.spawnImpactParticles(f.x, f.y, 36, '#facc15', 8, 'spark');
        this.spawnFloatingText(
          f.x,
          f.y,
          56,
          strongChin ? `IRON CHIN! +${heal}` : `RECOVERED! +${heal}`,
          strongChin ? '#fbbf24' : '#38bdf8'
        );
      }
    }
  }

  private evaluateDizzyAfterCleanHit(
    f: Fighter,
    dir: number
  ): 'ko' | 'entered_dizzy' | 'none' {
    if ((f.dizzyTimer ?? 0) > 0) {
      f.dizzyTimer = 0;
      f.hp = 0;
      return 'ko';
    }
    if (
      f.palette === 'suburban_polo' ||
      f.palette === 'suburban_plaid' ||
      f.palette === 'suburban_grill'
    ) {
      return 'none';
    }
    if (!this.canEnterDizzy(f) || (f.dizzyCooldown ?? 0) > 0) {
      return 'none';
    }
    const strongChin = this.hasStrongChin(f);
    const lowHpThreshold = Math.max(
      12,
      Math.round(f.maxHp * (strongChin ? 0.18 : 0.24))
    );
    if (f.hp <= lowHpThreshold) {
      if (f.hp <= 0) {
        f.hp = Math.max(
          strongChin ? 6 : 5,
          Math.round(f.maxHp * (strongChin ? 0.1 : 0.08))
        );
      }
      f.dizzyTimer = strongChin ? 2.1 : 3.0;
      f.dizzyCooldown = strongChin ? 8.5 : 11.0;
      f.state = 'hit';
      f.attackKind = null;
      f.comboStep = 0;
      f.stateTimer = strongChin ? 0.18 : 0.24;
      f.invulnTimer = Math.max(f.invulnTimer, strongChin ? 0.42 : 0.36);
      f.vx = dir * (strongChin ? 52 : 68);
      if (f.isPlayer) {
        this.ghostMultiHits = this.ghostMultiHits.filter((h) => h.blocked);
      }
      arcadeAudio.playHit(true);
      this.shakeTimer = Math.max(this.shakeTimer, 0.14);
      this.shakeMagnitude = Math.max(this.shakeMagnitude, 3.0);
      this.spawnImpactParticles(f.x, f.y, 36, '#facc15', 12, 'spark');
      this.spawnImpactParticles(f.x, f.y, 32, '#e0f2fe', 7, 'sweat');
      this.spawnFloatingText(
        f.x,
        f.y,
        56,
        strongChin
          ? f.isPlayer
            ? 'IRON CHIN! SHAKE IT OFF!'
            : 'DIZZY! IRON CHIN!'
          : f.isPlayer
          ? 'DIZZY! SURVIVE 3s!'
          : 'DIZZY! FINISH HIM!',
        strongChin ? '#fbbf24' : '#facc15'
      );
      return 'entered_dizzy';
    }
    return 'none';
  }

  private applyPlayerDizzyCheck(
    dir: number,
    koLabel = 'DIZZY K.O.!',
    koColor = '#ef4444'
  ): boolean {
    const p = this.player;
    const outcome = this.evaluateDizzyAfterCleanHit(p, dir);
    if (outcome === 'entered_dizzy') {
      return true;
    }
    if (outcome === 'ko') {
      const opp = this.enemies[0];
      const oppPowerPunch = Boolean(opp && opp.attackKind !== 'jab');
      if (
        oppPowerPunch &&
        this.isBoutFight() &&
        this.enemyBoutWins >= 1 &&
        this.startFinalKoSlowMo('player', dir)
      ) {
        return true;
      }
      p.state = 'knockdown';
      p.attackKind = null;
      p.comboStep = 0;
      p.stateTimer = 1.2;
      p.z = 3;
      p.vz = 158;
      p.vx = dir * 132;
      this.ghostMultiHits = [];
      this.heroSuperActiveId = null;
      this.heroSuperStage = 0;
      arcadeAudio.playKnockdown();
      this.shakeTimer = 0.26;
      this.shakeMagnitude = 4.6;
      this.spawnImpactParticles(p.x, p.y, 34, '#facc15', 14, 'spark');
      this.spawnImpactParticles(p.x, p.y, 34, '#ef4444', 10, 'spark');
      this.spawnFloatingText(p.x, p.y, 56, koLabel, koColor);
      return true;
    }
    return false;
  }

  private updatePlayer(
    dt: number,
    input: InputState,
    metrics: ViewportMetrics
  ): void {
    const p = this.player;
    const duelOpp = this.getDuelOpponent();
    const duelActive =
      duelOpp !== null &&
      duelOpp.state !== 'knockdown' &&
      p.state !== 'knockdown' &&
      p.state !== 'victory';
    p.animTimer += dt;
    // 160ms arcade action input buffer so rapid taps on touch deck, gamepad, or keyboard
    // during the final recovery frames of a punch/dodge/hit never get silently dropped.
    const BUFFER_WINDOW = 0.16;
    this.inputBuffer.light = Math.max(0, this.inputBuffer.light - dt);
    this.inputBuffer.hook = Math.max(0, this.inputBuffer.hook - dt);
    this.inputBuffer.straight = Math.max(0, this.inputBuffer.straight - dt);
    this.inputBuffer.bodyBlast = Math.max(0, this.inputBuffer.bodyBlast - dt);
    this.inputBuffer.dodge = Math.max(0, this.inputBuffer.dodge - dt);
    if (input.lightPressed) this.inputBuffer.light = BUFFER_WINDOW;
    if (input.hookPressed) this.inputBuffer.hook = BUFFER_WINDOW;
    if (input.straightPressed) this.inputBuffer.straight = BUFFER_WINDOW;
    if (input.bodyBlastPressed) this.inputBuffer.bodyBlast = BUFFER_WINDOW;
    if (input.dodgePressed) this.inputBuffer.dodge = BUFFER_WINDOW;

    if (p.invulnTimer > 0) p.invulnTimer -= dt;
    if (p.flashTimer > 0) p.flashTimer -= dt;
    if (this.twinAirJuggleTimer > 0) {
      this.twinAirJuggleTimer = Math.max(0, this.twinAirJuggleTimer - dt);
    }
    if (this.playerHookSpamDecayTimer > 0) {
      this.playerHookSpamDecayTimer -= dt;
      if (this.playerHookSpamDecayTimer <= 0) {
        this.playerHookSpamDecayTimer = 0;
        this.playerConsecutiveHookCount = 0;
      }
    }
    this.tickDizzyState(p, dt);
    if (duelActive && duelOpp) {
      this.duelOrbitTimer = Math.max(0, this.duelOrbitTimer - dt);
      this.duelOrbitSwitchTimer -= dt;
      if (this.duelOrbitSwitchTimer <= 0) {
        this.duelOrbitSwitchTimer = 2.0 + Math.random() * 1.6;
        this.duelOrbitDir = (this.duelOrbitDir * -1) as 1 | -1;
      }
      // Hard-lock both fighters onto each other immediately whenever they cross or shift angles
      const toOppX = duelOpp.x - p.x;
      if (Math.abs(toOppX) > 0.5) {
        p.facing = toOppX >= 0 ? 1 : -1;
        if (duelOpp.state !== 'knockdown' && duelOpp.state !== 'victory') {
          duelOpp.facing = toOppX >= 0 ? -1 : 1;
        }
      }
      // Clean body separation + orbital shoulder-roll so locked-on fighters circle past one another
      // instead of stacking vertically on top of each other
      const sepDx = p.x - duelOpp.x;
      const sepDy = p.y - duelOpp.y;
      const sepDist = Math.hypot(sepDx, sepDy);
      if (sepDist > 0.01 && sepDist < 24) {
        const push = (24 - sepDist) * 0.44;
        let nx = sepDx / sepDist;
        let ny = sepDy / sepDist;
        // Only apply a slight horizontal tie-breaker when dead-center stacked (sepDist < 12)
        // so fighters fighting cleanly on top/bottom 360° angles hold their angle accurately!
        if (sepDist < 12 && Math.abs(sepDx) < 8) {
          nx += (p.facing === 1 ? -1 : 1) * 0.55;
          const nLen = Math.hypot(nx, ny) || 1;
          nx /= nLen;
          ny /= nLen;
        }
        p.x += nx * push;
        p.y += ny * push * 0.9;
        duelOpp.x -= nx * push;
        duelOpp.y -= ny * push * 0.9;
        const postToOppX = duelOpp.x - p.x;
        if (Math.abs(postToOppX) > 0.5) {
          p.facing = postToOppX >= 0 ? 1 : -1;
          duelOpp.facing = postToOppX >= 0 ? -1 : 1;
        }
      }
    }
    if (p.comboWindowTimer > 0) {
      p.comboWindowTimer -= dt;
      if (p.comboWindowTimer <= 0) p.comboStep = 0;
    }

    if (p.state !== 'attack' && p.state !== 'dodge') {
      const regen = p.state === 'guard' ? 14 : 38;
      p.stamina = Math.min(p.maxStamina, p.stamina + regen * dt);
    }

    if (p.z > 0 || p.vz !== 0) {
      p.z += p.vz * dt;
      p.vz -= 520 * dt;
      if (p.z <= 0) {
        p.z = 0;
        p.vz = 0;
        p.vx = 0;
        this.twinAirJuggleTimer = 0;
      }
    }

    if (
      p.hp <= 0 &&
      p.state !== 'knockdown' &&
      !this.gameOverTriggered &&
      this.finalKoSlowMo === null &&
      this.boutReset === null
    ) {
      p.state = 'knockdown';
      p.attackKind = null;
      p.comboStep = 0;
      p.stateTimer = 0.85;
      p.vx = 0;
      p.vy = 0;
      this.clearInputBuffer();
    }

    if (p.state === 'knockdown') {
      // Catch any enemy power-punch final KO on the player in Sub-Boss / Champion bouts
      if (
        p.hp <= 0 &&
        this.isBoutFight() &&
        this.enemyBoutWins >= 1 &&
        this.finalKoSlowMo === null &&
        !this.gameOverTriggered
      ) {
        const opp = this.enemies[0];
        const isPowerPunch = Boolean(
          opp &&
            ((opp.state === 'attack' && opp.attackKind !== 'jab') ||
              p.vz >= 105 ||
              Math.abs(p.vx) >= 95)
        );
        if (isPowerPunch) {
          const koDir = p.vx !== 0 ? Math.sign(p.vx) : opp ? opp.facing : -1;
          if (this.startFinalKoSlowMo('player', koDir)) {
            return;
          }
        }
      }
      p.x += p.vx * dt;
      p.vx *= Math.pow(0.05, dt);
      p.stateTimer -= dt;
      if (p.hp <= 0 && p.z === 0 && this.isBoutFight()) {
        if (p.stateTimer <= 0.35) {
          this.handleBoutKnockout('player', metrics);
        }
        this.clampFighterBounds(p, metrics);
        return;
      }
      if (p.hp <= 0 && p.z === 0 && p.stateTimer <= 0.35) {
        if (!this.gameOverTriggered) {
          this.gameOverTriggered = true;
          p.stateTimer = 99;
          p.vx = 0;
          p.vy = 0;
          const winnerOpp = this.enemies.find(
            (e) =>
              this.mode === 'VS' ||
              e.isBoss ||
              this.isSubBossPalette(e.palette)
          );
          if (winnerOpp) {
            winnerOpp.state = 'victory';
            winnerOpp.attackKind = null;
            winnerOpp.animTimer = 0;
            winnerOpp.vx = 0;
            winnerOpp.vy = 0;
            arcadeAudio.playBell();
            this.showAnnouncement(`${winnerOpp.name} WINS!`, 2.9);
            this.beginPostFightTransition('game_over');
          } else {
            arcadeAudio.playBell();
            this.showAnnouncement('K.O.!', 1.6);
            this.beginPostFightTransition('game_over', 1.85, 1.15);
          }
        }
        this.clampFighterBounds(p, metrics);
        return;
      }
      if (p.stateTimer <= 0 && p.z === 0) {
        p.state = 'idle';
        p.invulnTimer = 0.85;
      }
      this.clampFighterBounds(p, metrics);
      return;
    }

    if (p.state === 'hit') {
      p.x += p.vx * dt;
      p.vx *= Math.pow(Math.abs(p.vx) > 90 ? 0.08 : 0.02, dt);
      p.stateTimer -= dt;
      if (p.stateTimer <= 0) {
        p.state = 'idle';
      }
      this.clampFighterBounds(p, metrics);
      return;
    }

    if (p.state === 'victory') {
      return;
    }

    if (p.state === 'dodge') {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (duelActive && duelOpp && Math.abs(duelOpp.x - p.x) > 0.5) {
        p.facing = duelOpp.x >= p.x ? 1 : -1;
      }
      p.stateTimer -= dt;
      if (p.stateTimer <= 0) {
        p.state = 'idle';
        p.vx = 0;
        p.vy = 0;
        if (duelActive && duelOpp && Math.abs(duelOpp.x - p.x) > 0.5) {
          p.facing = duelOpp.x >= p.x ? 1 : -1;
        }
      }
      this.clampFighterBounds(p, metrics);
      return;
    }

    if (p.state === 'attack') {
      // Smoke's 3-hit ducking combo keeps Under Dog completely untouchable through every punch!
      if (this.isHeroSmokeDucking()) {
        p.invulnTimer = Math.max(p.invulnTimer, 0.24);
      }
      const attackTarget = duelActive && duelOpp ? duelOpp : null;
      // Stay planted on your current angle while keeping facing hard-locked onto the opponent;
      // stop radial lunge right in the pocket so you never slide past or pull off your angle!
      if (attackTarget && !p.hasHitThisSwing) {
        const toX = attackTarget.x - p.x;
        const toY = attackTarget.y - p.y;
        const dist = Math.hypot(toX, toY);
        if (Math.abs(toX) > 0.5) {
          p.facing = toX >= 0 ? 1 : -1;
        }
        if (dist < 26) {
          p.vx *= Math.pow(0.002, dt);
          p.vy *= Math.pow(0.002, dt);
        }
      }
      const isPlayerTwinShoulderRush =
        p.palette === 'twin_guard' &&
        (p.attackKind === 'straight' || p.attackKind === 'super_straight');
      if (isPlayerTwinShoulderRush) {
        if (!p.hasHitThisSwing) {
          p.x += p.vx * dt;
          if (Math.random() < 0.72) {
            this.spawnImpactParticles(p.x - p.facing * 12, p.y, 4, '#f8fafc', 2, 'dust');
          }
        } else {
          // Flash the golden shoulder-impact explosion frame (rush5) cleanly on hit!
          p.animTimer = Math.max(p.animTimer, 0.43);
          p.x += p.vx * dt;
          p.vx *= Math.pow(0.05, dt);
        }
      } else {
        const isClosePocketPunch =
          !attackTarget &&
          !p.hasHitThisSwing &&
          (p.attackKind === 'body_blast_jab' ||
            p.attackKind === 'body_blast_cross' ||
            p.attackKind === 'hook' ||
            p.attackKind === 'uppercut_right' ||
            p.attackKind === 'jab' ||
            p.attackKind === 'cross' ||
            (p.palette === 'hero' &&
              (p.attackKind === 'straight' || p.attackKind === 'super_straight')));
        if (isClosePocketPunch) {
          const rightInPocket = this.enemies.some(
            (e) =>
              e.state !== 'knockdown' &&
              Math.abs(e.x - p.x) <= 22 &&
              (e.x - p.x) * p.facing >= -16 &&
              Math.abs(e.y - p.y) <= 30
          );
          if (rightInPocket) {
            p.vx *= Math.pow(0.002, dt);
          }
        }
        p.x += p.vx * dt;
        p.vx *= Math.pow(0.04, dt);
      }
      if (p.vy !== 0) {
        p.y += p.vy * dt;
        p.vy *= Math.pow(0.04, dt);
      }
      p.stateTimer -= dt;
      if (
        !p.hasHitThisSwing &&
        p.stateTimer <= this.getStrikeActiveThreshold(p.attackKind)
      ) {
        if (attackTarget && Math.abs(attackTarget.x - p.x) > 0.5) {
          p.facing = attackTarget.x >= p.x ? 1 : -1;
        }
        p.hasHitThisSwing = true;
        this.resolvePlayerStrike(p.attackKind!);
      }
      // Allow crisp cancel from a landed light jab/cross (up to 5 hits) straight into a harder shot!
      const canLightToHeavyCancel =
        (p.attackKind === 'jab' || p.attackKind === 'cross') &&
        p.hasHitThisSwing &&
        p.stateTimer <= 0.085 &&
        (input.straightPressed ||
          this.inputBuffer.straight > 0 ||
          ((input.bodyBlastPressed || this.inputBuffer.bodyBlast > 0) &&
            this.bodyBlastUnlocked &&
            p.palette === 'hero') ||
          input.hookPressed ||
          this.inputBuffer.hook > 0);
      if (canLightToHeavyCancel) {
        p.state = 'idle';
        p.attackKind = null;
        p.stateTimer = 0;
        p.vy = 0;
        this.heroSuperActiveId = null;
        this.heroSuperStage = 0;
      } else {
      if (p.stateTimer <= 0) {
        // Seamlessly auto-chain Under Dog's adapted multi-stage Champion Super Punches!
        if (
          p.palette === 'hero' &&
          (p.attackKind === 'straight' || p.attackKind === 'super_straight')
        ) {
          const isSuper = p.attackKind === 'super_straight';
          const activeSuperId = this.heroSuperActiveId;
          if (activeSuperId === 'smoke_hook' && this.heroSuperStage < 3) {
            this.heroSuperStage += 1;
            const isFinisher = this.heroSuperStage === 3;
            p.animTimer = 0;
            p.stateTimer = isFinisher ? (isSuper ? 0.3 : 0.27) : isSuper ? 0.24 : 0.22;
            p.hasHitThisSwing = false;
            p.invulnTimer = Math.max(p.invulnTimer, isFinisher ? 0.36 : 0.3);
            const smokeLunge = isFinisher
              ? isSuper
                ? 168
                : 134
              : isSuper
              ? 150
              : 120;
            this.aimPlayerAttackAtTarget(
              p,
              smokeLunge,
              4.6,
              145,
              duelActive ? duelOpp : null
            );
            if (isFinisher) {
              arcadeAudio.playSpecial();
            } else {
              arcadeAudio.playWhoosh();
            }
            this.spawnImpactParticles(p.x + p.facing * 14, p.y, 24, '#e2e8f0', 7, 'dust');
            this.spawnImpactParticles(
              p.x + p.facing * 18,
              p.y,
              32,
              isFinisher ? '#fde047' : '#38bdf8',
              isFinisher ? 10 : 6,
              'spark'
            );
            this.spawnFloatingText(
              p.x,
              p.y,
              52,
              isFinisher ? 'SMOKE FINISHER!!' : 'DUCK HOOK 2!',
              isFinisher ? '#fde047' : '#38bdf8'
            );
            this.clampFighterBounds(p, metrics);
            return;
          }
          if (activeSuperId === 'stone_breaker' && this.heroSuperStage === 1) {
            this.heroSuperStage = 2;
            p.animTimer = 0;
            p.stateTimer = isSuper ? 0.36 : 0.33;
            p.hasHitThisSwing = false;
            p.invulnTimer = Math.max(p.invulnTimer, 0.24);
            this.aimPlayerAttackAtTarget(
              p,
              isSuper ? 192 : 158,
              4.6,
              145,
              duelActive ? duelOpp : null
            );
            arcadeAudio.playSpecial();
            this.spawnImpactParticles(p.x + p.facing * 16, p.y, 28, '#f97316', 10, 'spark');
            this.spawnImpactParticles(p.x + p.facing * 20, p.y, 30, '#facc15', 8, 'spark');
            this.spawnFloatingText(p.x, p.y, 54, 'STONE SMASH!!', '#fb923c');
            this.clampFighterBounds(p, metrics);
            return;
          }
          if (activeSuperId === 'gypsy_boom' && this.heroSuperStage === 1) {
            this.heroSuperStage = 2;
            p.animTimer = 0;
            p.stateTimer = isSuper ? 0.4 : 0.36;
            p.hasHitThisSwing = false;
            p.invulnTimer = Math.max(p.invulnTimer, 0.28);
            this.aimPlayerAttackAtTarget(
              p,
              isSuper ? 248 : 208,
              4.8,
              155,
              duelActive ? duelOpp : null
            );
            arcadeAudio.playSpecial();
            this.spawnImpactParticles(p.x + p.facing * 18, p.y, 32, '#ef4444', 12, 'spark');
            this.spawnImpactParticles(p.x + p.facing * 22, p.y, 34, '#fde047', 10, 'spark');
            this.spawnFloatingText(p.x, p.y, 56, 'GYPSY BOOM!!', '#facc15');
            this.clampFighterBounds(p, metrics);
            return;
          }
          if (activeSuperId === 'hitman_body' && this.heroSuperStage === 1) {
            this.heroSuperStage = 2;
            p.animTimer = 0;
            p.stateTimer = isSuper ? 0.38 : 0.34;
            p.hasHitThisSwing = false;
            p.invulnTimer = Math.max(p.invulnTimer, 0.26);
            this.aimPlayerAttackAtTarget(
              p,
              isSuper ? 210 : 172,
              4.7,
              155,
              duelActive ? duelOpp : null
            );
            arcadeAudio.playSpecial();
            this.spawnImpactParticles(p.x + p.facing * 18, p.y, 32, '#fb923c', 11, 'spark');
            this.spawnImpactParticles(p.x + p.facing * 22, p.y, 34, '#fde047', 9, 'spark');
            this.spawnFloatingText(p.x, p.y, 54, 'HITMAN RIP!!', '#fb923c');
            this.clampFighterBounds(p, metrics);
            return;
          }
        }
        // Seamlessly auto-chain Hook Combo Stage 1 (Sliding Launch -> Front-Arm Hook) into Stage 2 (Torso Twist & Load -> Back-Arm Hook)
        if (p.attackKind === 'body_blast_jab') {
          p.attackKind = 'body_blast_cross';
          p.animTimer = 0;
          p.stateTimer = 0.38;
          p.hasHitThisSwing = false;
          p.invulnTimer = Math.max(p.invulnTimer, 0.07);
          this.aimPlayerAttackAtTarget(
            p,
            124,
            4.5,
            140,
            duelActive ? duelOpp : null
          );
          arcadeAudio.playSpecial();
          this.spawnImpactParticles(p.x + p.facing * 16, p.y, 24, '#38bdf8', 10, 'spark');
          this.spawnImpactParticles(p.x + p.facing * 22, p.y, 26, '#e0f2fe', 8, 'spark');
          this.spawnFloatingText(p.x, p.y, 54, 'HOOK COMBO!!', '#38bdf8');
          this.clampFighterBounds(p, metrics);
          return;
        }
        // Seamlessly auto-chain Under Dog's Hook button 2-hit combo: Lead Jab -> Body Uppercut!
        if (p.attackKind === 'hook' && p.palette === 'hero') {
          p.attackKind = 'uppercut_right';
          p.animTimer = 0;
          p.stateTimer = 0.34;
          p.hasHitThisSwing = false;
          p.invulnTimer = Math.max(p.invulnTimer, 0.04);
          this.aimPlayerAttackAtTarget(
            p,
            88,
            4.4,
            135,
            duelActive ? duelOpp : null
          );
          arcadeAudio.playWhoosh();
          this.spawnImpactParticles(p.x + p.facing * 12, p.y, 18, '#38bdf8', 8, 'spark');
          this.spawnImpactParticles(p.x + p.facing * 16, p.y, 28, '#e0f2fe', 6, 'spark');
          this.spawnFloatingText(p.x, p.y, 50, 'UPPERCUT!', '#38bdf8');
          this.clampFighterBounds(p, metrics);
          return;
        }
        p.state = 'idle';
        p.attackKind = null;
        p.vy = 0;
        this.heroSuperActiveId = null;
        this.heroSuperStage = 0;
      }
      this.clampFighterBounds(p, metrics);
      return;
      }
    }

    const dodgeReq = input.dodgePressed || this.inputBuffer.dodge > 0;
    const straightReq = input.straightPressed || this.inputBuffer.straight > 0;
    const bodyBlastReq = input.bodyBlastPressed || this.inputBuffer.bodyBlast > 0;
    const hookReq = input.hookPressed || this.inputBuffer.hook > 0;
    const lightReq = input.lightPressed || this.inputBuffer.light > 0;

    if (dodgeReq) {
      this.inputBuffer.dodge = 0;
      if (p.stamina >= 13) {
        this.playerConsecutiveHookCount = 0;
        this.playerHookSpamDecayTimer = 0;
        p.stamina -= 13;
        p.state = 'dodge';
        p.stateTimer = 0.24;
        p.invulnTimer = 0.28;
        let dx = 0;
        let dy = 0;
        if (input.left) dx -= 1;
        if (input.right) dx += 1;
        if (input.up) dy -= 1;
        if (input.down) dy += 1;
        if (dx === 0 && dy === 0) {
          dx = -p.facing;
        } else {
          const len = Math.hypot(dx, dy);
          dx /= len;
          dy /= len;
        }
        p.vx = dx * 210;
        p.vy = dy * Math.min(195, 135 + Math.max(0, metrics.laneHeight - 100) * 0.24);
        arcadeAudio.playWhoosh();
        this.spawnImpactParticles(p.x, p.y, 4, '#cbd5e1', 5, 'dust');
        this.spawnFloatingText(p.x, p.y, 44, 'SLIP!', '#38bdf8');
        return;
      } else {
        this.spawnFloatingText(p.x, p.y, 46, 'LOW STM!', '#94a3b8');
      }
    }

    if (input.blockHeld) {
      if (p.state !== 'guard') {
        this.guardStartTime = this.time;
        p.animTimer = 0;
      }
      p.state = 'guard';
      let gdx = 0;
      let gdy = 0;
      if (input.left) gdx -= 1;
      if (input.right) gdx += 1;
      if (input.up) gdy -= 1;
      if (input.down) gdy += 1;
      if (gdx !== 0 || gdy !== 0) {
        const gLen = Math.hypot(gdx, gdy);
        gdx /= gLen;
        gdy /= gLen;
        const guardMoveSpeed = p.speed * 0.58;
        const vertMult = Math.min(
          1.0,
          Math.max(0.72, 0.72 + Math.max(0, metrics.laneHeight - 100) / 480)
        );
        p.x += gdx * guardMoveSpeed * dt;
        p.y += gdy * (guardMoveSpeed * vertMult) * dt;
        // In 1-on-1 bouts keep facing the opponent while guarding; in street fights use classic beat 'em up facing
        if (duelActive && duelOpp && Math.abs(duelOpp.x - p.x) > 0.5) {
          p.facing = duelOpp.x >= p.x ? 1 : -1;
        } else if (gdx !== 0) {
          p.facing = gdx > 0 ? 1 : -1;
        }
        p.vx *= Math.pow(0.03, dt);
        p.vy = 0;
      } else {
        // Keep defense pose rock-steady when standing still in guard — pivot in 1-on-1 bouts if opponent circles behind you
        if (duelActive && duelOpp && Math.abs(duelOpp.x - p.x) > 0.5) {
          p.facing = duelOpp.x >= p.x ? 1 : -1;
        }
        p.animTimer = 0;
        p.x += p.vx * dt;
        p.vx *= Math.pow(0.03, dt);
        p.vy = 0;
      }
      this.clampFighterBounds(p, metrics);
      return;
    } else if (p.state === 'guard') {
      p.state = 'idle';
    }

    if (straightReq) {
      this.inputBuffer.straight = 0;
      const isSuper = p.powerMeter >= 100;
      let superSpec = this.getActiveHeroSuperSpec();
      // If the currently equipped Champion super punch is already out of uses,
      // automatically revert to Under Dog's unlimited Right Cross until another super is selected.
      if (superSpec && !superSpec.unlimitedUses) {
        const remainingUses = this.superPunchUses[superSpec.id] ?? 0;
        if (remainingUses <= 0) {
          const depletedName = superSpec.name;
          this.equippedSuperPunch = 'underdog_cross';
          superSpec = getSuperPunchSpec('underdog_cross');
          this.showAnnouncement(
            `${depletedName} OUT — BACK TO RIGHT CROSS!`,
            1.4
          );
        }
      }
      // Big G has no stamina restriction on his clubbing Power Right
      const straightStaminaCost =
        p.palette === 'street_red' ? 0 : superSpec ? superSpec.staminaCost : 24;
      if (isSuper || p.stamina >= straightStaminaCost) {
        if (superSpec && !superSpec.unlimitedUses) {
          const curUses = this.superPunchUses[superSpec.id] ?? 0;
          const nextUses = Math.max(0, curUses - 1);
          this.superPunchUses[superSpec.id] = nextUses;
          // Once the last use is thrown, automatically switch back to Under Dog's original Right Cross
          // (heroSuperActiveId keeps this final swing animating & resolving as the Champion super!).
          if (nextUses <= 0 && this.equippedSuperPunch !== 'underdog_cross') {
            this.equippedSuperPunch = 'underdog_cross';
            this.showAnnouncement(
              `${superSpec.name} OUT — BACK TO RIGHT CROSS!`,
              1.6
            );
          }
        }
        if (isSuper) {
          p.powerMeter = 0;
          // High-drain super punches like Smoke & Gypsy King still tax stamina sharply even on full power meter!
          if (straightStaminaCost > 0) {
            p.stamina = Math.max(
              0,
              p.stamina - Math.round(straightStaminaCost * 0.75)
            );
          }
          arcadeAudio.playSpecial();
          this.spawnFloatingText(
            p.x,
            p.y,
            52,
            `${superSpec ? superSpec.name : 'RIGHT CROSS'}!!`,
            superSpec ? superSpec.accentHex : '#facc15'
          );
        } else {
          if (straightStaminaCost > 0) {
            p.stamina = Math.max(0, p.stamina - straightStaminaCost);
          }
          arcadeAudio.playWhoosh();
        }
        p.state = 'attack';
        p.attackKind = isSuper ? 'super_straight' : 'straight';
        this.heroSuperActiveId = superSpec ? superSpec.id : null;
        this.heroSuperStage = superSpec ? 1 : 0;
        p.animTimer = 0;
        const isPlayerTwin = p.palette === 'twin_guard';
        p.stateTimer = superSpec
          ? isSuper
            ? superSpec.superDuration
            : superSpec.duration
          : isPlayerTwin
          ? isSuper
            ? 0.56
            : 0.5
          : isSuper
          ? 0.38
          : 0.34;
        p.hasHitThisSwing = false;
        p.invulnTimer = isSuper
          ? Math.max(0.38, superSpec ? superSpec.superDuration + 0.08 : 0.38)
          : superSpec
          ? superSpec.extraInvuln
          : 0.1;
        const straightLunge = superSpec
          ? isSuper
            ? superSpec.superLungeVx
            : superSpec.lungeVx
          : isPlayerTwin
          ? isSuper
            ? 268
            : 238
          : isSuper
          ? 120
          : 82;
        this.aimPlayerAttackAtTarget(
          p,
          straightLunge,
          4.8,
          155,
          duelActive ? duelOpp : null
        );
        if (isPlayerTwin) {
          this.spawnImpactParticles(p.x - p.facing * 10, p.y, 4, '#f8fafc', 7, 'dust');
          this.spawnFloatingText(p.x, p.y, 54, 'SHOULDER BLOCK!', '#fb7185');
        }
        this.duelOrbitTimer = 0;
        if (superSpec && superSpec.id !== 'underdog_cross') {
          this.spawnImpactParticles(
            p.x + p.facing * 14,
            p.y,
            superSpec.impactZ - 6,
            superSpec.accentHex,
            isSuper ? 10 : 6,
            superSpec.burstStyle === 'smoke' ? 'dust' : 'spark'
          );
          if (!isSuper) {
            if (superSpec.id === 'smoke_hook') {
              this.spawnFloatingText(p.x, p.y, 52, 'UNTOUCHABLE!', '#38bdf8');
            } else if (superSpec.id === 'stone_breaker') {
              this.spawnFloatingText(p.x, p.y, 52, 'STONE UPPER!', '#fb923c');
            } else if (superSpec.id === 'gypsy_boom') {
              this.spawnFloatingText(p.x, p.y, 52, 'OVERHAND!', '#f87171');
            } else if (superSpec.id === 'greatest_sting') {
              this.spawnFloatingText(p.x, p.y, 52, 'BEE STING!', '#fde047');
            } else if (superSpec.id === 'champ_gold') {
              this.spawnFloatingText(p.x, p.y, 52, 'GOLD K.O.!', '#facc15');
            } else if (superSpec.id === 'bigg_club') {
              this.spawnFloatingText(p.x, p.y, 52, 'BIG G SLAM!', '#fb923c');
            } else if (superSpec.id === 'hitman_body') {
              this.spawnFloatingText(p.x, p.y, 52, 'FLAME JAB!', '#fb923c');
            } else if (superSpec.id === 'popman_pop') {
              this.spawnFloatingText(p.x, p.y, 52, 'PUNCH POP!', '#38bdf8');
            } else if (superSpec.id === 'sweet_flurry') {
              this.spawnFloatingText(p.x, p.y, 52, 'SWEET CROSS!', '#fb923c');
            }
          }
        }
        return;
      } else {
        this.spawnFloatingText(p.x, p.y, 46, 'WINDED!', '#94a3b8');
      }
    }

    if (
      bodyBlastReq &&
      this.bodyBlastUnlocked &&
      p.palette === 'hero'
    ) {
      this.inputBuffer.bodyBlast = 0;
      const bodyBlastCost = 26;
      if (p.stamina >= bodyBlastCost) {
        this.playerConsecutiveHookCount = Math.min(8, this.playerConsecutiveHookCount + 1);
        this.playerHookSpamDecayTimer = 2.2;
        p.stamina -= bodyBlastCost;
        p.state = 'attack';
        p.attackKind = 'body_blast_jab';
        p.animTimer = 0;
        p.stateTimer = 0.27;
        p.hasHitThisSwing = false;
        p.invulnTimer = 0.06;
        this.aimPlayerAttackAtTarget(
          p,
          98,
          4.5,
          145,
          duelActive ? duelOpp : null
        );
        this.duelOrbitTimer = 0;
        arcadeAudio.playWhoosh();
        this.spawnImpactParticles(p.x + p.facing * 14, p.y, 24, '#38bdf8', 7, 'spark');
        this.spawnFloatingText(p.x, p.y, 50, 'FRONT HOOK!', '#7dd3fc');
        return;
      } else {
        this.spawnFloatingText(p.x, p.y, 46, 'WINDED!', '#94a3b8');
      }
    }

    if (hookReq) {
      this.inputBuffer.hook = 0;
      if (p.stamina >= 14) {
        const isHeroCombo = p.palette === 'hero';
        this.playerConsecutiveHookCount = Math.min(8, this.playerConsecutiveHookCount + 1);
        this.playerHookSpamDecayTimer = 2.2;
        p.stamina -= 14;
        p.state = 'attack';
        p.attackKind = 'hook';
        p.animTimer = 0;
        p.stateTimer = isHeroCombo ? 0.22 : 0.28;
        p.hasHitThisSwing = false;
        this.aimPlayerAttackAtTarget(
          p,
          isHeroCombo ? 64 : 44,
          4.4,
          140,
          duelActive ? duelOpp : null
        );
        this.duelOrbitTimer = 0;
        arcadeAudio.playWhoosh();
        if (isHeroCombo) {
          this.spawnImpactParticles(p.x + p.facing * 14, p.y, 26, '#38bdf8', 6, 'spark');
        }
        return;
      } else {
        this.spawnFloatingText(p.x, p.y, 46, 'WINDED!', '#94a3b8');
      }
    }

    if (lightReq) {
      this.inputBuffer.light = 0;
      if (p.stamina >= 6) {
        this.playerConsecutiveHookCount = 0;
        this.playerHookSpamDecayTimer = 0;
        p.stamina -= 6;
        const step = p.comboWindowTimer > 0 ? (p.comboStep + 1) % 2 : 0;
        p.comboStep = step;
        p.comboWindowTimer = 0.42;
        const kind: AttackKind = step === 0 ? 'jab' : 'cross';
        p.state = 'attack';
        p.attackKind = kind;
        p.animTimer = 0;
        p.stateTimer = kind === 'jab' ? 0.17 : 0.2;
        p.hasHitThisSwing = false;
        this.aimPlayerAttackAtTarget(
          p,
          24,
          4.2,
          130,
          duelActive ? duelOpp : null
        );
        this.duelOrbitTimer = 0;
        arcadeAudio.playWhoosh();
        return;
      } else {
        this.spawnFloatingText(p.x, p.y, 46, 'WINDED!', '#94a3b8');
      }
    }

    let dx = 0;
    let dy = 0;
    if (input.left) dx -= 1;
    if (input.right) dx += 1;
    if (input.up) dy -= 1;
    if (input.down) dy += 1;

    if (dx !== 0 || dy !== 0) {
      this.duelOrbitTimer = 0;
      const len = Math.hypot(dx, dy);
      dx /= len;
      dy /= len;
      const vertMult = Math.min(
        1.05,
        Math.max(0.74, 0.72 + Math.max(0, metrics.laneHeight - 100) / 480)
      );
      const dizzyMoveMult = (p.dizzyTimer ?? 0) > 0 ? 0.74 : 1;
      const dizzySwayY =
        (p.dizzyTimer ?? 0) > 0 ? Math.sin(this.time * 13) * 16 * dt : 0;
      if (duelActive && duelOpp) {
        // Hard-locked 1-on-1 boxing footwork: smoothly circles around the opponent on pure vertical,
        // diagonal, OR pass-through stick/key input, and immediately snaps both fighters to face each other!
        const rx = p.x - duelOpp.x;
        const ry = p.y - duelOpp.y;
        const rDist = Math.hypot(rx, ry);
        let moveX = dx;
        let moveY = dy;
        if (dy !== 0 && rDist > 18 && rDist < 165) {
          const tangX = -ry / rDist;
          const tangY = rx / rDist;
          const orbitSign = tangY * dy >= 0 ? 1 : -1;
          const desiredR = Math.max(44, Math.min(78, rDist));
          const radialCorrection = (desiredR - rDist) * 0.022;
          const orbitX = tangX * orbitSign * 0.94 + (rx / rDist) * radialCorrection;
          const orbitY = dy * 0.94;
          if (dx === 0) {
            // Pure Up/Down: crisp circular boxing orbit around opponent
            moveX = orbitX;
            moveY = orbitY;
          } else {
            // Diagonal stick/key: blend smooth orbital curve so moving at an angle arcs cleanly around the opponent
            moveX = dx * 0.62 + orbitX * 0.48;
            moveY = dy * 0.68 + orbitY * 0.36;
          }
        } else if (dx !== 0 && dy === 0 && Math.abs(rx) < 30 && Math.abs(ry) < 22) {
          // Passing straight horizontally past the opponent: curve cleanly around their shoulder
          const passDir = rx * dx < 0;
          if (passDir) {
            const shoulderY = ry >= 0 ? 1 : -1;
            moveY = shoulderY * 0.58;
          }
        }
        const mLen = Math.hypot(moveX, moveY);
        if (mLen > 1.05) {
          moveX /= mLen;
          moveY /= mLen;
        }
        p.x += moveX * p.speed * dizzyMoveMult * dt;
        p.y += moveY * (p.speed * dizzyMoveMult * vertMult) * dt + dizzySwayY;
        // Immediate hard-lock turn-back the instant fighters cross or circle past one another
        const newToOppX = duelOpp.x - p.x;
        if (Math.abs(newToOppX) > 0.5) {
          p.facing = newToOppX >= 0 ? 1 : -1;
          if (duelOpp.state !== 'knockdown' && duelOpp.state !== 'victory') {
            duelOpp.facing = newToOppX >= 0 ? -1 : 1;
          }
        }
      } else {
        p.x += dx * p.speed * dizzyMoveMult * dt;
        p.y += dy * (p.speed * dizzyMoveMult * vertMult) * dt + dizzySwayY;
        if (dx !== 0) {
          p.facing = dx > 0 ? 1 : -1;
        }
      }
      p.state = 'walk';
    } else if (duelActive && duelOpp && this.duelOrbitTimer > 0) {
      // Opening 1-on-1 lock-on circle-up: both fighters lock eyes and start circling each other!
      const rx = p.x - duelOpp.x;
      const ry = p.y - duelOpp.y;
      const rDist = Math.hypot(rx, ry) || 1;
      const tangX = (-ry / rDist) * this.duelOrbitDir;
      const tangY = (rx / rDist) * this.duelOrbitDir;
      const idealR = 72;
      const pull = Math.max(-0.5, Math.min(0.5, (idealR - rDist) * 0.018));
      const orbitSpeed = p.speed * 0.56;
      p.x += (tangX * 0.85 + (rx / rDist) * pull) * orbitSpeed * dt;
      p.y += (tangY * 0.65 + (ry / rDist) * pull * 0.5) * orbitSpeed * dt;
      if (Math.abs(duelOpp.x - p.x) > 0.5) {
        p.facing = duelOpp.x >= p.x ? 1 : -1;
        duelOpp.facing = duelOpp.x >= p.x ? -1 : 1;
      }
      p.state = 'walk';
    } else {
      if (duelActive && duelOpp && Math.abs(duelOpp.x - p.x) > 0.5) {
        p.facing = duelOpp.x >= p.x ? 1 : -1;
      }
      p.state = 'idle';
    }

    this.clampFighterBounds(p, metrics);
  }

  // Frame-1 hesitation (back turned to camera) on The Champ's finishing punch:
  // longest on Rookie, progressively tighter on Contender and Champion, always timeable for a counter punch.
  private getChampKoHoldDuration(): number {
    if (this.difficulty === 'CHAMPION') return 0.28;
    if (this.difficulty === 'CONTENDER') return 0.42;
    return 0.62;
  }

  private getStrikeActiveThreshold(kind: AttackKind | null): number {
    if (
      this.player.palette === 'hero' &&
      (kind === 'straight' || kind === 'super_straight')
    ) {
      if (this.heroSuperActiveId === 'smoke_hook') {
        return this.heroSuperStage >= 3 ? 0.15 : 0.12;
      }
      if (this.heroSuperActiveId === 'stone_breaker') {
        return this.heroSuperStage >= 2 ? 0.21 : 0.18;
      }
      if (this.heroSuperActiveId === 'gypsy_boom') {
        return this.heroSuperStage >= 2 ? 0.23 : 0.18;
      }
      if (this.heroSuperActiveId === 'hitman_body') {
        return this.heroSuperStage >= 2 ? 0.21 : 0.16;
      }
      if (this.heroSuperActiveId === 'popman_pop') {
        return 0.22;
      }
      if (this.heroSuperActiveId === 'sweet_flurry') {
        return 0.2;
      }
      if (this.heroSuperActiveId === 'greatest_sting') {
        return 0.23;
      }
      if (this.heroSuperActiveId === 'champ_gold') {
        return kind === 'super_straight' ? 0.22 : 0.19;
      }
      if (this.heroSuperActiveId === 'bigg_club') {
        return kind === 'super_straight' ? 0.2 : 0.17;
      }
    }
    switch (kind) {
      case 'jab':
        return 0.1;
      case 'cross':
        return 0.12;
      case 'hook':
        return 0.16;
      case 'straight':
        return 0.2;
      case 'super_straight':
        return 0.24;
      case 'uppercut_left':
        return 0.14;
      case 'uppercut_right':
        return 0.18;
      case 'body_blast_jab':
        return 0.15;
      case 'body_blast_cross':
        return 0.24;
      default:
        return 0.12;
    }
  }

  private resolvePlayerStrike(kind: AttackKind): void {
    const p = this.player;
    const isSuperStraight = kind === 'super_straight';
    const isBodyBlastJab = kind === 'body_blast_jab';
    const isBodyBlastCross = kind === 'body_blast_cross';
    const isBodyBlast = isBodyBlastJab || isBodyBlastCross;
    const isHookUppercut = kind === 'uppercut_right';
    const isSingleStraightRight = kind === 'straight' || isSuperStraight;
    const isStraight = isSingleStraightRight || isBodyBlastCross;
    const isHeavy = kind === 'hook' || isHookUppercut || isStraight || isBodyBlast;
    const activeSuperId =
      isSingleStraightRight && p.palette === 'hero'
        ? this.heroSuperActiveId ?? this.equippedSuperPunch
        : null;
    const heroSuperSpec = activeSuperId
      ? getSuperPunchSpec(activeSuperId)
      : null;
    const heroStage = this.heroSuperStage || 1;
    const isSuperComboSetupStage =
      (activeSuperId === 'smoke_hook' && heroStage < 3) ||
      (activeSuperId === 'stone_breaker' && heroStage < 2) ||
      (activeSuperId === 'hitman_body' && heroStage < 2) ||
      (activeSuperId === 'gypsy_boom' && heroStage < 2);
    const isHeroBeeSting = activeSuperId === 'greatest_sting';
    const isHeroPopFlurry = activeSuperId === 'popman_pop';
    const isHeroSweetFlurry = activeSuperId === 'sweet_flurry';
    const isHeroMultiFlurry =
      isHeroBeeSting || isHeroPopFlurry || isHeroSweetFlurry;
    const reach =
      (isBodyBlastCross
        ? 56
        : isSuperStraight
        ? p.palette === 'hero'
          ? 58
          : 52
        : isStraight
        ? p.palette === 'hero'
          ? 54
          : 45
        : isHookUppercut && p.palette === 'hero'
        ? 52
        : kind === 'hook' && p.palette === 'hero'
        ? 48
        : isBodyBlastJab
        ? 46
        : isHookUppercut
        ? 44
        : kind === 'cross' && p.palette === 'hero'
        ? 42
        : kind === 'hook'
        ? 38
        : 34) + (heroSuperSpec ? heroSuperSpec.reachBonus : 0);
    const depthTol =
      (isSuperStraight || isBodyBlastCross
        ? 28
        : isStraight && p.palette === 'hero'
        ? 26
        : isBodyBlastJab ||
          isHookUppercut ||
          (kind === 'hook' && p.palette === 'hero') ||
          (kind === 'cross' && p.palette === 'hero')
        ? 23
        : 20) + (heroSuperSpec ? heroSuperSpec.depthBonus : 0);

    let dmg = p.power;
    if (kind === 'jab') dmg = Math.round(p.power * 0.72);
    else if (kind === 'cross') dmg = Math.round(p.power * 0.92);
    else if (kind === 'hook')
      dmg = Math.round(p.power * (p.palette === 'hero' ? 1.02 : 1.45));
    else if (isHookUppercut) dmg = Math.round(p.power * 1.92);
    else if (kind === 'straight' || kind === 'super_straight') {
      let mult = heroSuperSpec
        ? isSuperStraight
          ? heroSuperSpec.superDmgMult
          : heroSuperSpec.dmgMult
        : isSuperStraight
        ? 3.15
        : 2.25;
      if (activeSuperId === 'smoke_hook') {
        mult =
          heroStage >= 3
            ? isSuperStraight
              ? 1.48
              : 1.15
            : heroStage === 2
            ? isSuperStraight
              ? 1.1
              : 0.85
            : isSuperStraight
            ? 1.02
            : 0.78;
      } else if (activeSuperId === 'stone_breaker') {
        mult =
          heroStage >= 2
            ? isSuperStraight
              ? 1.88
              : 1.45
            : isSuperStraight
            ? 1.5
            : 1.15;
      } else if (activeSuperId === 'gypsy_boom') {
        mult =
          heroStage >= 2
            ? isSuperStraight
              ? 1.95
              : 1.5
            : isSuperStraight
            ? 1.5
            : 1.15;
      } else if (activeSuperId === 'hitman_body') {
        mult =
          heroStage >= 2
            ? isSuperStraight
              ? 1.85
              : 1.43
            : isSuperStraight
            ? 1.45
            : 1.12;
      }
      dmg = Math.round(p.power * mult);
    } else if (isBodyBlastJab) dmg = Math.round(p.power * 1.76);
    else if (isBodyBlastCross) dmg = Math.round(p.power * 2.71);

    for (let i = this.props.length - 1; i >= 0; i--) {
      const prop = this.props[i];
      if (prop.kind !== 'crate' || (prop.breakTimer ?? 0) > 0) continue;
      const dx = prop.x - p.x;
      const dy = Math.abs(prop.y - p.y);
      const inFront = dx * p.facing >= -6;
      if (inFront && Math.abs(dx) <= reach && dy <= depthTol) {
        prop.hp -= dmg;
        prop.hitFlashTimer = 0.14;
        this.spawnImpactParticles(prop.x, prop.y, 12, '#d97706', 6, 'dust');
        if (prop.hp <= 0) {
          // Play the 2-step exploding planks -> smashed rubble break animation
          prop.breakTimer = 0.44;
          this.spawnImpactParticles(prop.x, prop.y, 12, '#b45309', 14, 'dust');
          // Generous water bottle & stamina tape refills on Contender & Champion, especially in the tight Subway Station (Stage 9)
          const isChampDiff = this.difficulty === 'CHAMPION';
          const isContenderDiff = this.difficulty === 'CONTENDER';
          const isSubwayStage = this.stages[this.stageIndex]?.stageNumber === 9;
          const maxTapeDrops = isSubwayStage
            ? isChampDiff
              ? 5
              : isContenderDiff
              ? 4
              : 3
            : isChampDiff
            ? 3
            : isContenderDiff
            ? 3
            : 2;
          const tapeChance = isChampDiff
            ? p.stamina < p.maxStamina * 0.65
              ? isSubwayStage
                ? 0.56
                : 0.44
              : isSubwayStage
              ? 0.38
              : 0.26
            : isContenderDiff
            ? p.stamina < p.maxStamina * 0.65
              ? isSubwayStage
                ? 0.52
                : 0.4
              : isSubwayStage
              ? 0.35
              : 0.24
            : p.stamina < p.maxStamina * 0.55
            ? 0.42
            : 0.22;
          const dropTape =
            this.tapeDropsThisRound < maxTapeDrops && Math.random() < tapeChance;
          const maxWaterDrops = isSubwayStage
            ? isChampDiff
              ? 9
              : isContenderDiff
              ? 10
              : 99
            : isChampDiff
            ? 5
            : isContenderDiff
            ? 7
            : 99;
          const waterCrateChance = isSubwayStage
            ? 1.0
            : isChampDiff
            ? 0.92
            : isContenderDiff
            ? 0.96
            : 1.0;
          if (dropTape) {
            this.tapeDropsThisRound++;
            this.props.push({
              id: `p${this.nextId++}`,
              kind: 'tape',
              x: prop.x,
              y: prop.y,
              hp: 1,
              bobOffset: Math.random() * 4,
            });
          } else if (
            this.waterDropsThisStage < maxWaterDrops &&
            Math.random() < waterCrateChance
          ) {
            this.waterDropsThisStage++;
            this.props.push({
              id: `p${this.nextId++}`,
              kind: 'powerbar',
              x: prop.x,
              y: prop.y,
              hp: 1,
              bobOffset: Math.random() * 4,
            });
          }
        }
      }
    }

    const duelOpp = this.getDuelOpponent();
    const isHeroChampGold = Boolean(
      isSingleStraightRight && activeSuperId === 'champ_gold'
    );
    let champGoldConnected = false;
    for (const e of this.enemies) {
      if (e.state === 'knockdown') continue;
      if (isHeroChampGold && champGoldConnected) break;
      const isSmoke3Hit = Boolean(
        isSingleStraightRight && activeSuperId === 'smoke_hook'
      );
      const isWeaknessHit = Boolean(
        isSingleStraightRight &&
          activeSuperId &&
          isSuperPunchWeaknessFor(activeSuperId, e.palette)
      );
      if (
        ((!isWeaknessHit || (e.dizzyTimer ?? 0) > 0) &&
          e.invulnTimer > 0 &&
          !(e.palette === 'champ_greatest' && e.state === 'dodge'))
      ) {
        continue;
      }
      const isHookClosePunch =
        isBodyBlast || (kind === 'hook' && p.palette !== 'hero');
      const isUppercutComboPunch =
        isHookUppercut || (kind === 'hook' && p.palette === 'hero');
      const isJabClosePunch = kind === 'jab' || kind === 'cross';
      const isInsidePunch =
        isHookClosePunch || isUppercutComboPunch || isJabClosePunch;
      const isRightCrossPunch = isSingleStraightRight;
      const isDogBiter =
        e.palette === 'brawler_alley' ||
        e.palette === 'alley_dog' ||
        e.palette === 'rottweiler';
      const dx = e.x - p.x;
      const absDx = Math.abs(dx);
      const dy = Math.abs(e.y - p.y);
      const radialDist = Math.hypot(dx, dy);
      const isDuelTarget = duelOpp !== null && e.id === duelOpp.id;

      // Boxing hit detection:
      // - Hook, Uppercut, Jab, and Under Dog's Right Cross all connect cleanly from close pocket through full extension.
      // - Gold K.O. (champ_gold) is a harder-hitting 1-on-1 knockout bomb with tighter, less-forgiving aim (single-target).
      let notStacked: boolean;
      let inFront: boolean;
      let inHitZone: boolean;
      if (isHeroChampGold) {
        if (isDuelTarget) {
          notStacked = radialDist >= 10;
          inFront = true;
          inHitZone =
            notStacked &&
            dy <= 22 &&
            Math.hypot(dx, dy * 1.1) <= reach + 12;
        } else {
          // Strict single-target precision lane in street fights — shines 1-on-1 rather than sweeping groups!
          notStacked = absDx >= 10;
          inFront = dx * p.facing >= 8;
          inHitZone =
            notStacked &&
            absDx <= reach &&
            dy <= Math.max(9, depthTol - 4);
        }
      } else if (isDuelTarget) {
        const minDuelDist = isRightCrossPunch && p.palette !== 'hero' ? 28 : 0;
        notStacked = radialDist >= minDuelDist;
        inFront = true;
        inHitZone =
          notStacked &&
          Math.hypot(dx, dy * 0.92) <=
            reach + (isRightCrossPunch && p.palette === 'hero' ? 22 : isInsidePunch ? 18 : 16);
      } else {
        const isHeroCross = isRightCrossPunch && p.palette === 'hero';
        const effectiveDepthTol =
          depthTol +
          (isInsidePunch || isHeroCross ? (isDogBiter ? 14 : 10) : 0);
        if (isInsidePunch || isHeroCross) {
          notStacked = true;
          inFront = dx * p.facing >= (isDogBiter ? -20 : -14);
          inHitZone =
            absDx <= reach + (isDogBiter ? 8 : isHeroCross ? 6 : 2) &&
            dy <= effectiveDepthTol;
        } else {
          notStacked = absDx >= 24;
          inFront = dx * p.facing > 0;
          inHitZone = notStacked && absDx <= reach && dy <= effectiveDepthTol;
        }
      }
      if (inFront && inHitZone) {
        if (isHeroChampGold) {
          champGoldConnected = true;
        }
        this.lastActiveEnemy = e;
        const isTheChamp = e.palette === 'champ_champ';
        const isHitman = e.palette === 'champ_hitman';
        const isBigG = e.palette === 'street_red';
        const isEliteStreetBoxer =
          e.palette === 'street_yellow' || e.palette === 'street_purple';
        const isClownBoxer = e.palette === 'clown_boxer';
        const isDragon = e.palette === 'dragon';
        const isGhost = e.palette === 'ghost';
        const isMaskUp = e.palette === 'mask_up';
        const isCoach = e.palette === 'coach';
        const isGypsy = e.palette === 'champ_gypsy';
        const isGreatest = e.palette === 'champ_greatest';
        const isJoe = e.palette === 'champ_joe';
        const isStone = e.palette === 'champ_stone';
        const isWhiteTiger = e.palette === 'white_tiger';
        const isMonkey =
          e.palette === 'monkey_red' ||
          e.palette === 'monkey_blue' ||
          e.palette === 'monkey_gold';

        // The Greatest is slick enough to slip & float out of Smoke's 3-hit combo mid-Foot Shuffle!
        const greatestEvadesSmokeInShuffle =
          isGreatest &&
          e.state === 'dodge' &&
          isSmoke3Hit &&
          (e.dizzyTimer ?? 0) <= 0 &&
          Math.random() <
            ((this.difficulty === 'CHAMPION'
              ? 0.66
              : this.difficulty === 'CONTENDER'
              ? 0.52
              : 0.36) +
              (heroStage >= 2 ? 0.16 : 0));

        if (
          e.state === 'dodge' &&
          (!isWeaknessHit || greatestEvadesSmokeInShuffle || isMaskUp)
        ) {
          arcadeAudio.playWhoosh();
          if (isGreatest) {
            if (isSmoke3Hit) {
              // Float swiftly out of the Smoke 3-Hit punch lane on an angle so the follow-up punches whiff!
              e.greatestPhase = 'retreat_shuffle';
              e.comboStep = 0;
              e.stateTimer = Math.max(e.stateTimer, 0.28);
              e.invulnTimer = Math.max(e.invulnTimer, 0.22);
              e.aiStrafeDir = e.y >= p.y ? 1 : -1;
              this.spawnImpactParticles(e.x, e.y, 4, '#f8fafc', 9, 'dust');
              this.spawnFloatingText(e.x, e.y, 54, 'SLICK SHUFFLE!', '#facc15');
            } else {
              // Opponent misses EVERY punch while The Greatest is doing his Foot Shuffle!
              e.comboStep = 1;
              if (Math.abs(p.x - e.x) <= 98 && (e.dizzyTimer ?? 0) <= 0) {
                // Evaded a punch near range — time his exit right as Underdog's swing finishes to snap his Bee-Sting Shuffle Punch counter!
                e.greatestPhase = 'close_shuffle';
                const timedCounterDelay = Math.max(0.08, Math.min(0.16, p.stateTimer + 0.02));
                e.stateTimer = Math.min(Math.max(e.stateTimer, timedCounterDelay), 0.18);
              }
              this.spawnImpactParticles(e.x, e.y, 4, '#f8fafc', 7, 'dust');
              this.spawnFloatingText(e.x, e.y, 54, 'FOOT SHUFFLE!', '#facc15');
            }
          } else if (isHitman) {
            const regenLeft = e.hitmanRegenRemaining ?? 0;
            const healAmt = Math.min(
              regenLeft,
              Math.max(0, e.maxHp - e.hp),
              Math.max(2, Math.round(e.maxHp * 0.025))
            );
            if (healAmt > 0) {
              e.hp = Math.min(e.maxHp, e.hp + healAmt);
              e.hitmanRegenRemaining = Math.max(0, regenLeft - healAmt);
              this.spawnImpactParticles(e.x, e.y, 28, '#4ade80', 5, 'spark');
              this.spawnFloatingText(e.x, e.y, 52, `SLIP +${healAmt}!`, '#4ade80');
            } else {
              this.spawnFloatingText(e.x, e.y, 50, 'SLIP!', '#38bdf8');
            }
            // Ready to fire a blistering counter right out of his slip
            e.hitmanPostBlockAction = 'counter';
            e.stateTimer = Math.min(e.stateTimer, 0.11);
          } else if (isGypsy) {
            // Slid cleanly right out of punching range — snap swiftly into his blistering forward Counter Cross!
            e.comboStep = 1;
            e.stateTimer = Math.min(e.stateTimer, 0.08);
            this.spawnImpactParticles(e.x + e.facing * 8, e.y, 6, '#f8fafc', 7, 'dust');
            this.spawnFloatingText(e.x, e.y, 52, 'SLIDE SLIP!', '#f8fafc');
          } else if (isGhost) {
            this.spawnFloatingText(e.x, e.y, 52, 'TOO FAST!', '#fde047');
          } else if (isEliteStreetBoxer) {
            e.hitmanPostBlockAction = 'counter';
            e.stateTimer = Math.min(e.stateTimer, 0.14);
            this.spawnFloatingText(
              e.x,
              e.y,
              50,
              'SLIP!',
              e.palette === 'street_yellow' ? '#fde047' : '#fbbf24'
            );
          } else if (isStone) {
            // Slipped inside cleanly — immediately rip his 2-Hit Counter Combo!
            e.comboStep = 1;
            e.stateTimer = Math.min(e.stateTimer, 0.09);
            this.spawnImpactParticles(e.x + e.facing * 8, e.y, 12, '#fb923c', 6, 'dust');
            this.spawnFloatingText(e.x, e.y, 50, 'SLIP!', '#fb923c');
          } else if (e.palette === 'champ_pacman') {
            // Pop-Man evaded cleanly in close — immediately prime his short explosive counter!
            e.comboStep = 5;
            e.stateTimer = Math.min(e.stateTimer, 0.09);
            this.spawnImpactParticles(e.x + e.facing * 6, e.y, 12, '#38bdf8', 7, 'dust');
            this.spawnFloatingText(e.x, e.y, 52, 'SLIP DODGE!', '#38bdf8');
          } else if (e.palette === 'champ_sugar') {
            // Sweet Science slipped cleanly — let his 4-step slip complete cleanly and prime his consecutive Rapid Fiery Flurry counter!
            e.comboStep = 2;
            e.stateTimer = Math.max(0.1, Math.min(e.stateTimer, 0.14));
            this.spawnImpactParticles(e.x + e.facing * 6, e.y, 16, '#a855f7', 7, 'spark');
            this.spawnFloatingText(e.x, e.y, 52, 'SWEET SLIP!', '#c084fc');
          } else if (isMaskUp) {
            // Mask Up cannot be hit during his Slip-Punch — keep him untouchable while his simultaneous slip-counter lands!
            e.invulnTimer = Math.max(e.invulnTimer, Math.max(0.14, e.stateTimer + 0.04));
            this.spawnImpactParticles(e.x + e.facing * 6, e.y, 18, '#4ade80', 6, 'dust');
            this.spawnFloatingText(e.x, e.y, 52, 'SLIP DODGE!', '#4ade80');
          } else {
            this.spawnFloatingText(e.x, e.y, 50, 'SLIP!', '#38bdf8');
          }
          continue;
        }

        const isUnderdogCrossOnJoe = Boolean(
          isJoe && isSingleStraightRight && activeSuperId === 'underdog_cross'
        );

        // Smoke is untouchable ONLY during his signature 3-hit move (SMOKE 3-HIT!: hook -> cross -> straight).
        // His other 2-hit ducking punch and all normal shots CAN be hit cleanly!
        // (Only his true Boss Weakness, Big G Slam, crushes through his 3-hit special.)
        const smokeDucking =
          isJoe &&
          !isWeaknessHit &&
          e.state === 'attack' &&
          Boolean(e.joeThreeHitActive);
        if (smokeDucking) {
          arcadeAudio.playWhoosh();
          this.spawnImpactParticles(e.x, e.y, 4, '#f8fafc', 6, 'dust');
          continue;
        }

        // Coach ducks completely under punches while throwing his Ducking Overhand Punch!
        if (isCoach && e.state === 'attack' && e.attackKind === 'hook') {
          arcadeAudio.playWhoosh();
          this.spawnImpactParticles(e.x, e.y, 4, '#f8fafc', 6, 'dust');
          this.spawnFloatingText(e.x, e.y, 50, 'DUCK!', '#facc15');
          continue;
        }

        const isPopMan = e.palette === 'champ_pacman';
        const isSweetScience = e.palette === 'champ_sugar';
        const isChampionFighter =
          isJoe ||
          isStone ||
          isHitman ||
          isPopMan ||
          isSweetScience ||
          isGypsy ||
          isBigG ||
          isGreatest ||
          isTheChamp;

        // Under Dog's Hook & Hook Combo setup detection:
        // When Under Dog lands a clean 1-2 combo (or staggers an opponent first), his follow-up Hook lands cleanly
        // without getting eaten by auto-slips/auto-guards. For raw 1st/2nd Hooks (before spam threshold 3+),
        // scale down stacked per-fighter slip rolls so Hooks connect reliably!
        const isHeroHookStrike =
          p.palette === 'hero' &&
          (kind === 'hook' ||
            isHookUppercut ||
            isBodyBlastJab ||
            isBodyBlastCross);
        const isCleanOneTwoHookSetup =
          isHeroHookStrike &&
          ((e.lightHitComboCount ?? 0) >= 2 ||
            ((e.lightHitComboCount ?? 0) >= 1 && e.state === 'hit'));
        const rawHookSlipScale =
          isHeroHookStrike && this.playerConsecutiveHookCount <= 2 ? 0.36 : 1;
        const isHookOrHeavyNormal =
          kind === 'hook' ||
          kind === 'uppercut_left' ||
          kind === 'uppercut_right' ||
          isBodyBlastJab ||
          isBodyBlastCross;
        const isTrainedHookDefender =
          isChampionFighter ||
          isMaskUp ||
          isGhost ||
          isDragon ||
          isClownBoxer ||
          isCoach ||
          isWhiteTiger ||
          isMonkey;
        const isParryOpen = (e.parryRecoilTimer ?? 0) > 0;
        const isChampKoCounterWindow =
          isTheChamp &&
          e.state === 'attack' &&
          e.attackKind === 'uppercut_right' &&
          !e.hasHitThisSwing &&
          e.animTimer < this.getChampKoHoldDuration() + 0.08;

        if (!isParryOpen && !isChampKoCounterWindow) {
        // The Greatest times his signature Foot Shuffle tightly against incoming punches —
        // and he is slick enough to slip & glide out of the way of Smoke's 3-Hit combo too!
        if (
          isGreatest &&
          !isCleanOneTwoHookSetup &&
          (!isWeaknessHit || isSmoke3Hit) &&
          (e.dizzyTimer ?? 0) <= 0 &&
          (e.state === 'idle' ||
            e.state === 'walk' ||
            e.state === 'guard' ||
            (e.state === 'attack' && e.animTimer < 0.12 && !e.hasHitThisSwing))
        ) {
          const isChampDiff = this.difficulty === 'CHAMPION';
          const isContenderDiff = this.difficulty === 'CONTENDER';
          const shuffleChance = (isSmoke3Hit
            ? heroStage >= 2
              ? isChampDiff
                ? 0.66
                : isContenderDiff
                ? 0.52
                : 0.36
              : isChampDiff
              ? 0.52
              : isContenderDiff
              ? 0.38
              : 0.26
            : isSingleStraightRight
            ? isChampDiff
              ? 0.72
              : isContenderDiff
              ? 0.6
              : 0.42
            : isChampDiff
            ? 0.66
            : isContenderDiff
            ? 0.54
            : 0.36) * (isSingleStraightRight ? 1 : rawHookSlipScale);
          if (Math.random() < shuffleChance) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'dodge';
            e.greatestPhase = isSmoke3Hit ? 'retreat_shuffle' : 'close_shuffle';
            e.attackKind = null;
            e.animTimer = 0;
            const minShuffle = isSmoke3Hit
              ? isChampDiff
                ? 0.26
                : isContenderDiff
                ? 0.28
                : 0.3
              : isChampDiff
              ? 0.2
              : isContenderDiff
              ? 0.23
              : 0.26;
            e.stateTimer = Math.max(minShuffle, Math.min(0.34, p.stateTimer + 0.08));
            e.invulnTimer = Math.max(e.invulnTimer, isSmoke3Hit ? 0.26 : 0.3);
            e.comboStep = isSmoke3Hit ? 0 : 1;
            e.aiStrafeDir = e.y >= p.y ? 1 : -1;
            e.vx = 0;
            e.vy = 0;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x, e.y, 4, '#f8fafc', 9, 'dust');
            this.spawnFloatingText(
              e.x,
              e.y,
              54,
              isSmoke3Hit ? 'SLICK DODGE!' : 'FOOT SHUFFLE!',
              '#facc15'
            );
            continue;
          }
        }

        // Gypsy King slides cleanly back out of range and counters (bypassed by his weakness: Sweet Cross!).
        if (
          isGypsy &&
          !isCleanOneTwoHookSetup &&
          !isWeaknessHit &&
          (e.dizzyTimer ?? 0) <= 0 &&
          (e.state === 'idle' ||
            e.state === 'walk' ||
            e.state === 'guard' ||
            (e.state === 'attack' && e.animTimer < 0.11 && !e.hasHitThisSwing))
        ) {
          const isChampDiff = this.difficulty === 'CHAMPION';
          const isContenderDiff = this.difficulty === 'CONTENDER';
          const curDist = Math.abs(p.x - e.x);
          const isClosePressure = curDist <= 56;
          if (!isSingleStraightRight && e.state !== 'guard' && isClosePressure) {
            const closeGuardRoll = Math.random();
            const closeGuardProb =
              (isChampDiff ? 0.56 : isContenderDiff ? 0.42 : 0.24) * rawHookSlipScale;
            if (closeGuardRoll < closeGuardProb) {
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'guard';
              e.attackKind = null;
              e.animTimer = 0;
              e.stateTimer = 0.32;
              e.gypsyCelebrateTimer = 0;
              e.aiRetreatTimer = 0;
              e.hitmanPostBlockAction = 'dodge_counter';
            }
          }
          if (e.state !== 'guard' || isSingleStraightRight) {
            const celebrating = (e.gypsyCelebrateTimer ?? 0) > 0;
            const evadeChance = (isSingleStraightRight
              ? isChampDiff
                ? 0.7
                : isContenderDiff
                ? 0.56
                : 0.38
              : celebrating
              ? isChampDiff
                ? 0.72
                : isContenderDiff
                ? 0.58
                : 0.38
              : isClosePressure
              ? isChampDiff
                ? 0.56
                : isContenderDiff
                ? 0.44
                : 0.26
              : isChampDiff
              ? 0.68
              : isContenderDiff
              ? 0.54
              : 0.34) * (isSingleStraightRight ? 1 : rawHookSlipScale);
            if (Math.random() < evadeChance) {
              const isShortSlide = !isSingleStraightRight && (curDist >= 42 || Math.random() < 0.64);
              const slideBackSpeed = isShortSlide
                ? curDist >= 54
                  ? 118
                  : 168
                : 275;
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'dodge';
              e.attackKind = null;
              e.animTimer = 0;
              e.stateTimer = isShortSlide ? 0.16 : 0.24;
              e.invulnTimer = isSingleStraightRight ? 0.32 : isShortSlide ? 0.22 : 0.28;
              e.comboStep = 1;
              e.gypsyCelebrateTimer = 0;
              e.aiRetreatTimer = 0;
              e.vx = -e.facing * slideBackSpeed;
              e.vy = (e.y >= p.y ? 1 : -1) * (isSingleStraightRight ? 36 : 16);
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x + e.facing * 10, e.y, 6, '#f8fafc', 8, 'dust');
              this.spawnFloatingText(
                e.x,
                e.y,
                52,
                isSingleStraightRight ? 'SUPER SLIP!' : isShortSlide ? 'PULL SLIP!' : 'SLIDE DODGE!',
                '#f8fafc'
              );
              continue;
            }
          }
        }

        // Sweet Science slips incoming punches and whips back rapid flurries (bypassed by his weakness: Punch Pop!).
        if (
          isSweetScience &&
          !isCleanOneTwoHookSetup &&
          !isWeaknessHit &&
          (e.dizzyTimer ?? 0) <= 0 &&
          (e.state === 'idle' ||
            e.state === 'walk' ||
            e.state === 'guard' ||
            (e.state === 'attack' && e.animTimer < 0.11 && !e.hasHitThisSwing))
        ) {
          const isChampDiff = this.difficulty === 'CHAMPION';
          const isContenderDiff = this.difficulty === 'CONTENDER';
          const sweetEvadeChance = (isSingleStraightRight
            ? isChampDiff
              ? 0.7
              : isContenderDiff
              ? 0.56
              : 0.36
            : isChampDiff
            ? 0.64
            : isContenderDiff
            ? 0.5
            : 0.3) * (isSingleStraightRight ? 1 : rawHookSlipScale);
          if (Math.random() < sweetEvadeChance) {
            const curDist = Math.abs(p.x - e.x);
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'dodge';
            e.attackKind = null;
            e.animTimer = 0;
            e.stateTimer = 0.25;
            e.invulnTimer = isSingleStraightRight ? 0.34 : 0.3;
            e.comboStep = 2;
            e.aiRetreatTimer = 0;
            e.vx = -e.facing * (curDist >= 52 ? 128 : 178);
            e.vy = (e.y >= p.y ? 1 : -1) * 86;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 6, e.y, 14, '#a855f7', 7, 'spark');
            this.spawnFloatingText(e.x, e.y, 52, 'SWEET SLIP!', '#c084fc');
            continue;
          }
        }

        // Stone Hands slips tight inside shots & Super Punches (not every time, but frequently — bypassed by his weakness: Gypsy Combo!).
        if (
          isStone &&
          !isCleanOneTwoHookSetup &&
          !isWeaknessHit &&
          (e.dizzyTimer ?? 0) <= 0 &&
          (isSingleStraightRight || Math.abs(p.x - e.x) <= 62) &&
          (e.state === 'idle' ||
            e.state === 'walk' ||
            e.state === 'guard' ||
            (e.state === 'attack' &&
              e.animTimer < (isSingleStraightRight ? 0.13 : 0.09) &&
              !e.hasHitThisSwing))
        ) {
          const isChampDiff = this.difficulty === 'CHAMPION';
          const isContenderDiff = this.difficulty === 'CONTENDER';
          const closeSlipChance = (isSingleStraightRight
            ? e.state === 'guard'
              ? isChampDiff
                ? 0.26
                : isContenderDiff
                ? 0.2
                : 0.14
              : isChampDiff
              ? 0.56
              : isContenderDiff
              ? 0.46
              : 0.36
            : e.state === 'guard'
            ? isChampDiff
              ? 0.22
              : isContenderDiff
              ? 0.16
              : 0.1
            : isChampDiff
            ? 0.52
            : isContenderDiff
            ? 0.42
            : 0.28) * (isSingleStraightRight ? 1 : rawHookSlipScale);
          if (Math.random() < closeSlipChance) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'dodge';
            e.attackKind = null;
            e.animTimer = 0;
            e.stateTimer = 0.21;
            e.invulnTimer = isSingleStraightRight ? 0.32 : 0.26;
            e.comboStep = 1;
            e.vx = (isSingleStraightRight ? -e.facing : e.facing) * 115;
            e.vy = (e.y >= p.y ? 1 : -1) * (isSingleStraightRight ? 54 : 20);
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 8, e.y, 10, '#fb923c', 7, 'dust');
            this.spawnFloatingText(
              e.x,
              e.y,
              52,
              isSingleStraightRight ? 'SUPER SLIP!' : 'CLOSE SLIP!',
              '#fb923c'
            );
            continue;
          }
        }

        // Pop-Man slips in close & fires explosive counters (bypassed by his weakness: Hitman Rip!).
        if (
          isPopMan &&
          !isCleanOneTwoHookSetup &&
          !isWeaknessHit &&
          (e.dizzyTimer ?? 0) <= 0 &&
          (isSingleStraightRight || Math.abs(p.x - e.x) <= 60) &&
          (e.state === 'idle' ||
            e.state === 'walk' ||
            e.state === 'guard' ||
            (isSingleStraightRight &&
              e.state === 'attack' &&
              e.animTimer < 0.1 &&
              !e.hasHitThisSwing))
        ) {
          const isChampDiff = this.difficulty === 'CHAMPION';
          const isContenderDiff = this.difficulty === 'CONTENDER';
          const popCloseDodgeChance = (isSingleStraightRight
            ? isChampDiff
              ? 0.86
              : isContenderDiff
              ? 0.72
              : 0.42
            : isChampDiff
            ? 0.78
            : isContenderDiff
            ? 0.6
            : 0.32) * (isSingleStraightRight ? 1 : rawHookSlipScale);
          if (Math.random() < popCloseDodgeChance) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'dodge';
            e.attackKind = null;
            e.animTimer = 0;
            e.stateTimer = 0.21;
            e.invulnTimer = isSingleStraightRight ? 0.32 : 0.27;
            e.comboStep = 5;
            e.aiRetreatTimer = 0;
            e.vx = -e.facing * (isSingleStraightRight ? 138 : 92);
            e.vy = (e.y >= p.y ? 1 : -1) * (isSingleStraightRight ? 66 : 48);
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 6, e.y, 12, '#38bdf8', 7, 'dust');
            this.spawnFloatingText(e.x, e.y, 52, 'SLIP DODGE!', '#38bdf8');
            continue;
          }
          // Close-range defensive shell fallback when crowded in neutral/walking: clamp high guard & counter!
          if (
            !isSingleStraightRight &&
            Math.abs(p.x - e.x) <= 58 &&
            (e.state === 'idle' || e.state === 'walk')
          ) {
            const popCloseGuardChance =
              (isChampDiff ? 0.62 : isContenderDiff ? 0.48 : 0.28) * rawHookSlipScale;
            if (Math.random() < popCloseGuardChance) {
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'guard';
              e.attackKind = null;
              e.animTimer = 0;
              e.stateTimer = isChampDiff ? 0.32 : isContenderDiff ? 0.36 : 0.42;
              e.hitmanPostBlockAction = 'counter';
              e.vx = 0;
              e.vy = 0;
              // Fall through to the standard guard block check right below so this punch hits Pop-Man's guard!
            }
          }
        }

        // Smoke, Hit-Man, The Champ & Big G read and slip non-weakness Super Punches (scaled cleanly Rookie -> Contender -> Champion!).
        // Smoke weaves sharply under wide Hooks/Uppercuts (classic Frazier bob-and-weave!) while remaining clearly
        // hittable by crisp Jabs/Crosses, 1-2 -> Hook combos, Big G Slam, and right after his 3-hit special recovery (aiCooldown > 0.36).
        const joeSteppingIn = isJoe && e.state === 'walk';
        if (
          isJoe &&
          !isCleanOneTwoHookSetup &&
          !isWeaknessHit &&
          !isSingleStraightRight &&
          e.aiCooldown <= 0.36 &&
          (e.dizzyTimer ?? 0) <= 0 &&
          (e.state === 'idle' ||
            e.state === 'walk' ||
            e.state === 'guard' ||
            (isHookOrHeavyNormal &&
              e.state === 'attack' &&
              e.animTimer < 0.11 &&
              !e.hasHitThisSwing))
        ) {
          const isChampDiff = this.difficulty === 'CHAMPION';
          const isContenderDiff = this.difficulty === 'CONTENDER';
          const joeNormalSlipChance = (isHookOrHeavyNormal
            ? joeSteppingIn
              ? isChampDiff
                ? 0.6
                : isContenderDiff
                ? 0.52
                : 0.38
              : isChampDiff
              ? 0.68
              : isContenderDiff
              ? 0.62
              : 0.46
            : joeSteppingIn
            ? isChampDiff
              ? 0.28
              : isContenderDiff
              ? 0.24
              : 0.16
            : isChampDiff
            ? 0.36
            : isContenderDiff
            ? 0.32
            : 0.22) * (isHookOrHeavyNormal ? rawHookSlipScale : 1);
          if (Math.random() < joeNormalSlipChance) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'dodge';
            e.attackKind = null;
            e.joeThreeHitActive = false;
            e.animTimer = 0;
            e.stateTimer = isChampDiff ? 0.2 : isContenderDiff ? 0.22 : 0.24;
            e.invulnTimer = isChampDiff ? 0.25 : isContenderDiff ? 0.27 : 0.28;
            e.vx = e.facing * 88;
            e.vy = (e.y >= p.y ? 1 : -1) * 52;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x, e.y, 12, '#4ade80', 7, 'dust');
            this.spawnFloatingText(e.x, e.y, 52, 'SMOKE SLIP!', '#4ade80');
            continue;
          }
        }
        // Hitman reads wide looping Hooks, Uppercuts, and 2-hit Hook Combos: sidesteps cleanly (HITMAN SLIP!)
        // on spam/raw hooks, while crisp Jabs/Crosses, 1-2 -> Hook setups, and his Boss Weakness (Smoke 3-Hit) tag him cleanly!
        if (
          isHitman &&
          !isCleanOneTwoHookSetup &&
          !isWeaknessHit &&
          !isSingleStraightRight &&
          isHookOrHeavyNormal &&
          (e.dizzyTimer ?? 0) <= 0 &&
          (e.state === 'idle' ||
            e.state === 'walk' ||
            (e.state === 'hit' && this.playerConsecutiveHookCount >= 3) ||
            (e.state === 'attack' &&
              e.animTimer < (this.playerConsecutiveHookCount >= 3 ? 0.24 : 0.13) &&
              !e.hasHitThisSwing))
        ) {
          const isChampDiff = this.difficulty === 'CHAMPION';
          const isContenderDiff = this.difficulty === 'CONTENDER';
          const isTwoStageHookCombo = isBodyBlastJab || isBodyBlastCross;
          const hitmanHookSpamBoost = this.playerConsecutiveHookCount >= 3 ? 0.14 : 0;
          const hitmanHookSlipChance = Math.min(
            0.9,
            ((isTwoStageHookCombo
              ? isChampDiff
                ? 0.72
                : isContenderDiff
                ? 0.62
                : 0.34
              : isChampDiff
              ? 0.62
              : isContenderDiff
              ? 0.52
              : 0.26) + hitmanHookSpamBoost) * rawHookSlipScale
          );
          if (Math.random() < hitmanHookSlipChance) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'dodge';
            e.attackKind = null;
            e.animTimer = 0;
            // Hold dodge/i-frames past Hook Combo invincibility so his immediate Chopper Right / Body Shot lands cleanly in recovery!
            e.stateTimer = isTwoStageHookCombo ? 0.26 : 0.22;
            e.invulnTimer = isTwoStageHookCombo ? 0.36 : 0.3;
            e.vx = -e.facing * (isTwoStageHookCombo ? 116 : 96);
            e.vy = (e.y >= p.y ? 1 : -1) * 68;
            e.hitmanPostBlockAction = 'counter';
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x, e.y, 12, '#38bdf8', 8, 'dust');
            this.spawnFloatingText(e.x, e.y, 52, 'HITMAN SLIP!', '#38bdf8');
            continue;
          }
        }
        // Universal Anti-Hook-Barrage Defense for all Champions, Sub-Bosses & Elite Street Boxers:
        // First 2 Hooks and 1-2 -> Hook setups connect cleanly (dropping the foe on the 2nd hook!),
        // while spamming 3+ raw hooks without mixing punches gets read and countered!
        const hookSpamLevel = this.playerConsecutiveHookCount;
        const isHookBarrageRead =
          isTrainedHookDefender &&
          !isCleanOneTwoHookSetup &&
          !isBigG &&
          !isWeaknessHit &&
          !isSingleStraightRight &&
          isHookOrHeavyNormal &&
          (e.dizzyTimer ?? 0) <= 0 &&
          hookSpamLevel >= 3 &&
          (e.state === 'idle' ||
            e.state === 'walk' ||
            (e.state === 'hit' && hookSpamLevel >= 3) ||
            (e.state === 'attack' &&
              e.animTimer < 0.24 &&
              !e.hasHitThisSwing));
        if (isHookBarrageRead) {
          const isChampDiff = this.difficulty === 'CHAMPION';
          const isContenderDiff = this.difficulty === 'CONTENDER';
          const isHeavyHookSpam = hookSpamLevel >= 4;
          const isMidHookSpam = hookSpamLevel >= 3;
          const isAgileHookSlipper =
            isPopMan ||
            isSweetScience ||
            isGypsy ||
            isTheChamp ||
            isGreatest ||
            isJoe ||
            isGhost ||
            isWhiteTiger ||
            isClownBoxer ||
            isCoach ||
            isMonkey;
          const isShellHookBlocker =
            isStone || isHitman || isMaskUp || isDragon;

          if (isAgileHookSlipper) {
            const baseSlip = isHeavyHookSpam
              ? isChampDiff
                ? 0.88
                : isContenderDiff
                ? 0.82
                : 0.48
              : isMidHookSpam
              ? isChampDiff
                ? 0.76
                : isContenderDiff
                ? 0.66
                : 0.34
              : isChampDiff
              ? 0.46
              : isContenderDiff
              ? 0.34
              : 0.16;
            if (Math.random() < baseSlip) {
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'dodge';
              e.attackKind = null;
              e.joeThreeHitActive = false;
              e.animTimer = 0;
              e.stateTimer = isGreatest ? 0.24 : isGypsy ? 0.19 : 0.21;
              e.invulnTimer = 0.3;
              e.aiRetreatTimer = 0;
              if (isGreatest) {
                e.greatestPhase = 'close_shuffle';
                e.comboStep = 1;
                e.vx = 0;
                e.vy = 0;
              } else if (isCoach) {
                e.greatestPhase = 'close_shuffle';
                e.stateTimer = isChampDiff ? 0.2 : isContenderDiff ? 0.22 : 0.25;
                e.invulnTimer = 0.32;
                e.comboStep = 1;
                e.aiStrafeDir = e.y >= p.y ? 1 : -1;
                e.vx = 0;
                e.vy = 0;
              } else if (isGypsy) {
                e.comboStep = 1;
                e.vx = -e.facing * 155;
                e.vy = (e.y >= p.y ? 1 : -1) * 26;
              } else if (isSweetScience) {
                e.comboStep = 2;
                e.vx = -e.facing * 142;
                e.vy = (e.y >= p.y ? 1 : -1) * 76;
              } else if (isPopMan) {
                e.comboStep = 5;
                e.vx = -e.facing * 108;
                e.vy = (e.y >= p.y ? 1 : -1) * 52;
              } else if (isTheChamp) {
                e.comboStep = 3;
                e.vx = e.facing * 116;
                e.vy = (e.y >= p.y ? 1 : -1) * 58;
              } else if (isWhiteTiger) {
                e.comboStep = 4;
                e.vx = e.facing * 136;
                e.vy = (e.y >= p.y ? 1 : -1) * 62;
              } else if (isJoe) {
                e.vx = e.facing * 88;
                e.vy = (e.y >= p.y ? 1 : -1) * 52;
              } else {
                e.vx = -e.facing * 118;
                e.vy = (e.y >= p.y ? 1 : -1) * 58;
                e.aiCooldown = 0.02;
              }
              arcadeAudio.playWhoosh();
              const slipColor = isTheChamp
                ? '#facc15'
                : isSweetScience
                ? '#c084fc'
                : isJoe
                ? '#4ade80'
                : '#38bdf8';
              const slipLabel = isTheChamp
                ? 'CHAMP SLIP!'
                : isGreatest
                ? 'FOOT SHUFFLE!'
                : isSweetScience
                ? 'SWEET SLIP!'
                : isGypsy
                ? 'PULL SLIP!'
                : isJoe
                ? 'SMOKE SLIP!'
                : 'SLIP COUNTER!';
              this.spawnImpactParticles(e.x, e.y, 12, slipColor, 7, 'dust');
              this.spawnFloatingText(e.x, e.y, 52, slipLabel, slipColor);
              continue;
            }
          }

          // Tight-shell fighters (and agile fighters who don't slip) clamp their high guard shut against repeated hooks!
          const clampGuardProb = isShellHookBlocker
            ? isHeavyHookSpam
              ? isChampDiff
                ? 0.88
                : isContenderDiff
                ? 0.78
                : 0.48
              : isMidHookSpam
              ? isChampDiff
                ? 0.74
                : isContenderDiff
                ? 0.64
                : 0.36
              : isChampDiff
              ? 0.48
              : isContenderDiff
              ? 0.36
              : 0.18
            : isHeavyHookSpam
            ? isChampDiff
              ? 0.84
              : isContenderDiff
              ? 0.74
              : 0.38
            : isMidHookSpam
            ? isChampDiff
              ? 0.72
              : isContenderDiff
              ? 0.6
              : 0.3
            : 0;
          if (clampGuardProb > 0 && Math.random() < clampGuardProb) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'guard';
            e.attackKind = null;
            e.animTimer = 0;
            e.stateTimer = isBodyBlastJab || kind === 'hook' ? 0.48 : 0.36;
            e.aiCooldown = 0.02;
            e.hitmanPostBlockAction = isGypsy ? 'dodge_counter' : 'counter';
          }
        }
        if (
          (isJoe || isHitman || isTheChamp) &&
          !isWeaknessHit &&
          !(isJoe && e.aiCooldown > 0.36) &&
          isSingleStraightRight &&
          (e.dizzyTimer ?? 0) <= 0 &&
          (e.state === 'idle' ||
            e.state === 'walk' ||
            e.state === 'guard' ||
            (e.state === 'attack' && e.animTimer < 0.1 && !e.hasHitThisSwing))
        ) {
          const isChampDiff = this.difficulty === 'CHAMPION';
          const isContenderDiff = this.difficulty === 'CONTENDER';
          const superSlipChance = isTheChamp
            ? isChampDiff
              ? 0.72
              : isContenderDiff
              ? 0.58
              : 0.4
            : isHitman
            ? isChampDiff
              ? 0.66
              : isContenderDiff
              ? 0.54
              : 0.34
            : isJoe
            ? joeSteppingIn
              ? isChampDiff
                ? 0.54
                : isContenderDiff
                ? 0.42
                : 0.28
              : isChampDiff
              ? 0.66
              : isContenderDiff
              ? 0.54
              : 0.38
            : isChampDiff
            ? 0.64
            : isContenderDiff
            ? 0.48
            : 0.26;
          if (Math.random() < superSlipChance) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'dodge';
            e.attackKind = null;
            e.joeThreeHitActive = false;
            e.animTimer = 0;
            e.stateTimer = isJoe ? 0.28 : isTheChamp ? 0.26 : 0.22;
            e.invulnTimer = isJoe ? 0.32 : isTheChamp ? 0.34 : 0.3;
            e.vx = isTheChamp
              ? e.facing * 126
              : isJoe
              ? e.facing * 72
              : -e.facing * 142;
            e.vy = (e.y >= p.y ? 1 : -1) * (isHitman ? 76 : 62);
            if (isTheChamp) {
              e.comboStep = 3;
            } else if (isHitman) {
              e.hitmanPostBlockAction = 'counter';
            }
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(
              e.x,
              e.y,
              12,
              isTheChamp ? '#facc15' : isJoe ? '#4ade80' : '#38bdf8',
              8,
              'dust'
            );
            this.spawnFloatingText(
              e.x,
              e.y,
              52,
              isTheChamp
                ? 'CHAMP SLIP!'
                : isJoe
                ? 'SMOKE SLIP!'
                : isHitman
                ? 'HITMAN SLIP!'
                : 'SUPER SLIP!',
              isTheChamp ? '#facc15' : isJoe ? '#4ade80' : '#38bdf8'
            );
            continue;
          }
        }

        // Champions keep tight defensive awareness against normal punches (and Stone Hands & Hitman can snap their tight guard up
        // against incoming non-weakness special/super punches too!), scaling cleanly Rookie -> Contender -> Champion!
        const stoneSuperSnapGuard = isStone && isSingleStraightRight && !isWeaknessHit;
        const hitmanSuperSnapGuard = isHitman && isSingleStraightRight && !isWeaknessHit;
        const hitmanHookStartupGuard =
          isHitman &&
          isHookOrHeavyNormal &&
          e.state === 'attack' &&
          e.animTimer < 0.09 &&
          !e.hasHitThisSwing;
        if (
          isChampionFighter &&
          !isBigG &&
          (!isSingleStraightRight || stoneSuperSnapGuard || hitmanSuperSnapGuard) &&
          !isWeaknessHit &&
          !(isJoe && e.aiCooldown > 0.34) &&
          (e.dizzyTimer ?? 0) <= 0 &&
          (e.state === 'idle' || e.state === 'walk' || hitmanHookStartupGuard)
        ) {
          const isChampDiff = this.difficulty === 'CHAMPION';
          const isContenderDiff = this.difficulty === 'CONTENDER';
          const snapGuardProb = stoneSuperSnapGuard
            ? isChampDiff
              ? 0.66
              : isContenderDiff
              ? 0.54
              : 0.42
            : hitmanSuperSnapGuard
            ? isChampDiff
              ? 0.56
              : isContenderDiff
              ? 0.44
              : 0.32
            : isJoe
            ? joeSteppingIn
              ? isChampDiff
                ? 0.28
                : isContenderDiff
                ? 0.2
                : 0.12
              : isChampDiff
              ? 0.44
              : isContenderDiff
              ? 0.32
              : 0.2
            : isStone
            ? isChampDiff
              ? 0.68
              : isContenderDiff
              ? 0.56
              : 0.38
            : isHitman
            ? isChampDiff
              ? 0.64
              : isContenderDiff
              ? 0.52
              : 0.34
            : isTheChamp
            ? isChampDiff
              ? 0.58
              : isContenderDiff
              ? 0.44
              : 0.24
            : isChampDiff
            ? 0.48
            : isContenderDiff
            ? 0.34
            : 0.18;
          if (Math.random() < snapGuardProb) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'guard';
            e.attackKind = null;
            e.animTimer = 0;
            e.stateTimer = isStone ? 0.62 : isHitman ? 0.64 : 0.42;
            if (isHitman || isStone || isGypsy) {
              e.hitmanPostBlockAction = isGypsy ? 'dodge_counter' : 'counter';
            }
          }
        }
        }
        e.parryRecoilTimer = 0;

        // Only Under Dog's single Straight Right punches through normal enemies' guard to knock them down and create space.
        // Against Big G, you MUST hit him with the Uppercut TWICE to break his Iron Defense, then hit him with
        // ANOTHER punch — if you try a 3rd Uppercut (or wait too long), his defense immediately snaps back into play
        // and blocks the 3rd uppercut!
        const bigGNotDizzy = isBigG && (e.dizzyTimer ?? 0) <= 0;
        const bigGGuardAlreadyBroken =
          isBigG && (e.bigGGuardBrokenTimer ?? 0) > 0;
        const isBigGUppercutStrike =
          isHookUppercut || (kind === 'hook' && p.palette !== 'hero');
        const isBigGUppercutButton = isHookUppercut || kind === 'hook';

        // If Big G's defense was just broken by 2 uppercuts and the player tries a 3rd uppercut instead of another punch,
        // his Iron Defense immediately snaps back into play and blocks the 3rd uppercut!
        if (bigGNotDizzy && bigGGuardAlreadyBroken && isBigGUppercutButton) {
          e.bigGGuardBrokenTimer = 0;
          e.bigGUppercutHits = 0;
          e.bigGUppercutDecayTimer = 0;
          const isSpammingUppercuts = this.playerConsecutiveHookCount >= 3;
          e.bigGUppercutLockTimer = isSpammingUppercuts ? 2.2 : 1.25;
          if (isSpammingUppercuts) {
            // Punish brainless non-stop uppercut mashing right off Iron Defense with a heavy Clubbing Power Right counter!
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'attack';
            e.attackKind = 'straight';
            e.comboStep = 0;
            e.animTimer = 0;
            e.stateTimer = 0.34;
            e.invulnTimer = 0.22;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 88;
            e.vy = Math.max(-48, Math.min(48, (p.y - e.y) * 2.2));
            arcadeAudio.playBlock();
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x - p.facing * 8, e.y, 28, '#fca5a5', 10, 'spark');
            this.spawnFloatingText(e.x, e.y, 52, 'IRON COUNTER!', '#facc15');
          } else {
            e.state = 'guard';
            e.attackKind = null;
            e.comboStep = 0;
            e.stateTimer = 0.26;
            e.aiCooldown = 0.02;
            e.vx = 0;
            e.hitmanPostBlockAction = 'counter';
            arcadeAudio.playBlock();
            this.spawnImpactParticles(e.x - p.facing * 8, e.y, 28, '#fca5a5', 10, 'spark');
            this.spawnFloatingText(e.x, e.y, 50, 'DEFENSE BACK UP!', '#fca5a5');
          }
          continue;
        }

        // Block the follow-up swing of that rejected 3rd uppercut cleanly without letting it land or count as 1/2
        if (
          bigGNotDizzy &&
          !bigGGuardAlreadyBroken &&
          isBigGUppercutButton &&
          (e.bigGUppercutLockTimer ?? 0) > 0
        ) {
          e.state = 'guard';
          e.stateTimer = Math.max(e.stateTimer, 1.15);
          e.vx = 0;
          arcadeAudio.playBlock();
          this.spawnImpactParticles(e.x - p.facing * 8, e.y, 26, '#fca5a5', 8, 'spark');
          this.spawnFloatingText(e.x, e.y, 48, 'IRON GUARD!', '#fca5a5');
          continue;
        }

        const isBigGFirstUppercut =
          bigGNotDizzy &&
          isBigGUppercutStrike &&
          !bigGGuardAlreadyBroken &&
          (e.bigGUppercutHits ?? 0) < 1;
        const isBigGSecondUppercutBreak =
          bigGNotDizzy &&
          isBigGUppercutStrike &&
          !bigGGuardAlreadyBroken &&
          (e.bigGUppercutHits ?? 0) >= 1;

        // 1st Uppercut against Big G rattles his Iron Defense (1/2) without breaking it yet!
        if (isBigGFirstUppercut) {
          e.bigGUppercutHits = 1;
          e.bigGUppercutDecayTimer = 3.5;
          const rattleChip = Math.max(2, Math.round(dmg * 0.14));
          e.hp = Math.max(1, e.hp - rattleChip);
          e.vx = p.facing * 12;
          e.state = 'guard';
          e.attackKind = null;
          e.comboStep = 0;
          e.stateTimer = Math.max(e.stateTimer, 0.85);
          arcadeAudio.playHit(true);
          this.hitstopTimer = 0.045;
          this.shakeTimer = 0.1;
          this.shakeMagnitude = 2.0;
          this.spawnImpactParticles(e.x, e.y, 32, '#38bdf8', 11, 'spark');
          this.spawnFloatingText(e.x, e.y, 50, 'UPPERCUT 1/2!', '#38bdf8');
          continue;
        }

        // Until Big G's defense is broken by 2 uppercuts, EVERY other punch — including ALL Super Punches —
        // bounces straight off his Iron Guard! He has no weakness to any Super Punch.
        if (
          bigGNotDizzy &&
          !bigGGuardAlreadyBroken &&
          !isBigGSecondUppercutBreak
        ) {
          const isBigBlockedStrike =
            isSingleStraightRight || isBodyBlastCross || isBodyBlastJab;
          const chip = Math.max(
            1,
            Math.round(dmg * (isBigBlockedStrike ? 0.02 : 0.01))
          );
          e.hp = Math.max(1, e.hp - chip);
          e.vx = 0;
          // Snap into his Iron Guard unless he is already mid-followthrough on an active punch
          if (e.state !== 'attack' || e.animTimer < 0.14) {
            e.state = 'guard';
            e.attackKind = null;
            e.comboStep = 0;
            e.stateTimer = Math.max(e.stateTimer, 0.95);
            if (Math.abs(p.x - e.x) <= 48 && Math.abs(p.y - e.y) <= 20) {
              e.stateTimer = Math.min(e.stateTimer, 0.34);
              e.hitmanPostBlockAction = 'counter';
            }
          }
          arcadeAudio.playBlock();
          this.spawnImpactParticles(
            e.x - p.facing * 8,
            e.y,
            26,
            '#fca5a5',
            isBigBlockedStrike ? 9 : 6,
            'spark'
          );
          this.spawnFloatingText(e.x, e.y, 48, 'IRON GUARD!', '#cbd5e1');
          continue;
        }

        const wasGuarding = e.state === 'guard';
        // Stone Hands' tight high shell & Hitman's forward-walking shell can hold firm against non-weakness special/super punches
        // (while their true Boss Weakness — Big G Slam vs Stone Hands, Smoke 3-Hit vs Hitman — ALWAYS breaks right through!).
        const stoneGuardHoldsSuper = Boolean(
          isStone &&
            wasGuarding &&
            isSingleStraightRight &&
            !isWeaknessHit &&
            (e.dizzyTimer ?? 0) <= 0 &&
            Math.random() <
              (this.difficulty === 'CHAMPION'
                ? 0.8
                : this.difficulty === 'CONTENDER'
                ? 0.72
                : 0.6)
        );
        const hitmanGuardHoldsSuper = Boolean(
          isHitman &&
            wasGuarding &&
            isSingleStraightRight &&
            !isWeaknessHit &&
            (e.dizzyTimer ?? 0) <= 0 &&
            Math.random() <
              (this.difficulty === 'CHAMPION'
                ? 0.74
                : this.difficulty === 'CONTENDER'
                ? 0.64
                : 0.5)
        );
        const breaksGuard = isWeaknessHit
          ? true
          : isBigG
          ? isBigGSecondUppercutBreak || bigGGuardAlreadyBroken
          : stoneGuardHoldsSuper || hitmanGuardHoldsSuper
          ? false
          : isSingleStraightRight;

        if (wasGuarding && !breaksGuard) {
          const isBigBlockedStrike =
            isSingleStraightRight || isBodyBlastCross || isBodyBlastJab;
          const blockRatio =
            isHitman
              ? 0.01
              : isBigG
              ? isBigBlockedStrike
                ? 0.02
                : 0.01
              : isStone
              ? isBigBlockedStrike
                ? 0.1
                : 0.06
              : isGypsy
              ? isBigBlockedStrike
                ? 0.12
                : 0.07
              : isTheChamp
              ? isBigBlockedStrike || isBodyBlastJab
                ? 0.18
                : 0.14
              : isMaskUp
              ? isBigBlockedStrike
                ? 0.19
                : 0.15
              : isDragon
              ? isBigBlockedStrike
                ? 0.24
                : 0.17
              : isEliteStreetBoxer
              ? isBigBlockedStrike
                ? 0.21
                : 0.14
              : isClownBoxer
              ? isBigBlockedStrike
                ? 0.22
                : 0.16
              : isBigBlockedStrike
              ? 0.24
              : isHeavy
              ? 0.2
              : 0.16;
          // HitMan takes 0-1% chip; Big G's tank guard takes only 1-2% damage and NEVER budges him.
          // Guarded chip damage can NEVER reduce HP below 1 or knock an enemy down!
          // Against repetitive hook barrages, trained defenders brace tightly: minimal chip & zero pushback so they stay in range to counter!
          const bracingHookBarrage =
            isTrainedHookDefender &&
            isHookOrHeavyNormal &&
            this.playerConsecutiveHookCount >= 3;
          const chip = isHitman
            ? Math.floor(dmg * 0.01)
            : bracingHookBarrage
            ? 1
            : isBigG
            ? Math.max(1, Math.round(dmg * blockRatio))
            : Math.max(2, Math.round(dmg * blockRatio));
          e.hp = Math.max(1, e.hp - chip);
          e.vx =
            isBigG || isHitman || bracingHookBarrage
              ? 0
              : p.facing *
                (isStone || isTheChamp || isGypsy
                  ? isBigBlockedStrike
                    ? 18
                    : 12
                  : isDragon
                  ? 22
                  : isMaskUp || isEliteStreetBoxer
                  ? 18
                  : isClownBoxer
                  ? 26
                  : isBigBlockedStrike
                  ? 42
                  : 30);
          if (isHitman) {
            // Solid forward-walking defense: absorb flurries & BOTH stages of 2-hit Hook / Hook Combos without getting
            // shoved back or dropping his guard mid-combo, keep walking forward behind his tight shell, then fire a crisp counter!
            const distNow = Math.abs(p.x - e.x);
            if (isBodyBlastJab || kind === 'hook') {
              // Stage 1 of Hook / Hook Combo: lock guard tight through Stage 2 so the follow-up bounces off his gloves too!
              e.stateTimer = Math.max(e.stateTimer, 0.44);
            } else if (isBodyBlastCross || isHookUppercut) {
              // Stage 2 just bounced off his gloves: snap straight into counter right as the player's recovery opens!
              e.stateTimer = Math.max(0.16, Math.min(e.stateTimer, 0.2));
            } else {
              e.stateTimer =
                distNow > 52
                  ? Math.max(e.stateTimer, 0.34)
                  : Math.max(0.24, Math.min(e.stateTimer, 0.34));
            }
            e.aiCooldown = Math.min(e.aiCooldown, 0.04);
            e.hitmanPostBlockAction =
              Math.random() < 0.22 ? 'dodge_counter' : 'counter';
          } else if (isGypsy) {
            // Strategic close-range guard: hold firm through Stage 1 of Hook/Hook Combo, then slide back & rush in with his 2-punch combo!
            e.stateTimer =
              isBodyBlastJab || kind === 'hook'
                ? Math.max(e.stateTimer, 0.44)
                : Math.min(e.stateTimer, 0.14);
            e.aiCooldown = 0.02;
            e.hitmanPostBlockAction = 'dodge_counter';
          } else if (isBigG) {
            // Immovable forward-marching tank guard: zero knockback, only 1-2% chip, holds his block walk solidly and punishes close pressure with his Clubbing Right!
            if (Math.abs(p.x - e.x) <= 58 && Math.abs(p.y - e.y) <= 22) {
              e.stateTimer = Math.min(e.stateTimer, 0.22);
              e.hitmanPostBlockAction = 'counter';
            }
          } else if (isStone) {
            // Iron high guard: hold solid through Stage 1 of Hook/Hook Combo so Stage 2 bounces off too, then unload his Power Combo counter!
            e.stateTimer =
              isBodyBlastJab || kind === 'hook'
                ? Math.max(e.stateTimer, 0.44)
                : Math.min(e.stateTimer, 0.14);
            e.aiCooldown = Math.min(e.aiCooldown, 0.02);
            e.hitmanPostBlockAction = 'counter';
          } else if (isTheChamp) {
            // Elite championship defense: hold through 2-stage hooks cleanly and immediately counter-punch!
            e.stateTimer =
              isBodyBlastJab || kind === 'hook'
                ? Math.max(e.stateTimer, 0.44)
                : Math.min(e.stateTimer, 0.14);
            e.aiCooldown = Math.min(e.aiCooldown, 0.02);
          } else if (isEliteStreetBoxer) {
            // Street Brawlers (Yellow & Purple): if caught holding guard on Stage 1 of a Hook/Uppercut combo, their guard cracks open so the follow-up lands cleanly!
            e.stateTimer =
              isBodyBlastJab || kind === 'hook'
                ? Math.min(e.stateTimer, 0.08)
                : Math.min(e.stateTimer, 0.18);
            e.aiCooldown = Math.min(e.aiCooldown, 0.12);
          } else if (isMaskUp) {
            // Disciplined high guard: hold firm through both stages of Hook/Hook Combo, then counter with a flurry!
            e.stateTimer =
              isBodyBlastJab || kind === 'hook'
                ? Math.max(e.stateTimer, 0.44)
                : Math.min(e.stateTimer, 0.16);
            e.aiCooldown = Math.min(e.aiCooldown, 0.04);
          } else if (isPopMan) {
            // Tight close-range defense: absorb incoming pressure cleanly on high guard and immediately counter!
            e.stateTimer =
              isBodyBlastJab || kind === 'hook'
                ? Math.max(e.stateTimer, 0.42)
                : Math.min(e.stateTimer, 0.14);
            e.aiCooldown = Math.min(e.aiCooldown, 0.03);
            e.hitmanPostBlockAction = 'counter';
          } else if (isClownBoxer || isDragon || isCoach || isWhiteTiger || isGhost || isMonkey || isSweetScience || isJoe) {
            // Trained fighters hold guard through Stage 1 of 2-hit hooks instead of dropping hands right into Stage 2!
            e.stateTimer =
              isBodyBlastJab || kind === 'hook'
                ? Math.max(e.stateTimer, 0.44)
                : Math.min(e.stateTimer, isDragon ? 0.2 : 0.16);
            e.aiCooldown = Math.min(e.aiCooldown, 0.05);
          } else {
            // Standard guard absorbs the blow and opens up shortly after so Under Dog can time clean unblocked shots
            e.stateTimer = Math.min(e.stateTimer, 0.24);
          }
          arcadeAudio.playBlock();
          const eliteAccent =
            e.palette === 'street_yellow' ? '#fde047' : '#fbbf24';
          this.spawnImpactParticles(
            e.x - p.facing * 8,
            e.y,
            26,
            isHitman || isDragon || isTheChamp
              ? '#fde047'
              : isBigG
              ? '#fca5a5'
              : isStone
              ? '#fb923c'
              : isEliteStreetBoxer
              ? eliteAccent
              : isMaskUp
              ? '#4ade80'
              : isClownBoxer
              ? '#e0f2fe'
              : '#94a3b8',
            isBigBlockedStrike ? 9 : 6,
            'spark'
          );
          this.spawnFloatingText(
            e.x,
            e.y,
            48,
            isHitman
              ? 'NO DMG BLOCK!'
              : isBigG
              ? 'IRON GUARD!'
              : isStone
              ? 'STONE GUARD!'
              : isBigBlockedStrike
              ? 'GUARD HELD!'
              : 'BLOCK!',
            isHitman || isDragon || isTheChamp
              ? '#fde047'
              : isEliteStreetBoxer
              ? eliteAccent
              : isMaskUp
              ? '#86efac'
              : isClownBoxer
              ? '#e0f2fe'
              : '#cbd5e1'
          );
          continue;
        }

        // The Champ has elite championship defense & chin (cracked wide open by his Weakness: Bee Sting!),
        // and Under Dog ('hero') has a famously strong iron chin that soaks clean shots in VS fights too.
        const isStrongChinEnemy = this.hasStrongChin(e);
        const baseLandedDmg = isChampKoCounterWindow
          ? Math.max(1, Math.round(dmg * 1.25))
          : isHeroChampGold
          ? Math.max(1, Math.round(dmg * 1.15))
          : isTheChamp && !isWeaknessHit
          ? Math.max(1, Math.round(dmg / 1.3))
          : isStrongChinEnemy && !isWeaknessHit
          ? Math.max(1, Math.round(dmg * 0.85))
          : dmg;
        // Under Dog's Right Cross is NOT Smoke's weakness (no duck/guard bypass),
        // but landing a clean Right Cross on Smoke still lands for extra punchy damage.
        // Weakness Super Punches (a Champion's counterpart weakness) are balanced so that landing
        // ALL uses in a round totals ~40% of the opponent's max HP (44% with full Super Meter,
        // strictly capped at 45% max) — strong enough to shift the fight without wiping them out!
        // Non-weakness Champion Super Punches stay cleanly below the weakness total (~26%–30% total),
        // while Gold K.O. (champ_gold) packs extra 1-on-1 heavyweight power (~40%–48% across all 4 bombs).
        const superStageShare =
          activeSuperId === 'smoke_hook'
            ? heroStage >= 3
              ? 0.41
              : heroStage === 2
              ? 0.31
              : 0.28
            : activeSuperId === 'stone_breaker' ||
              activeSuperId === 'gypsy_boom' ||
              activeSuperId === 'hitman_body'
            ? heroStage >= 2
              ? 0.58
              : 0.42
            : 1;
        const isLimitedChampSuper = Boolean(
          isSingleStraightRight && heroSuperSpec && !heroSuperSpec.unlimitedUses
        );
        let rawLandedDmg = baseLandedDmg;
        if (isWeaknessHit && isLimitedChampSuper && heroSuperSpec) {
          const maxUses = Math.max(1, heroSuperSpec.maxUsesPerRound);
          const totalWeaknessRatio = isSuperStraight ? 0.44 : 0.4;
          const perUseBudget = (e.maxHp * totalWeaknessRatio) / maxUses;
          const plannedWeaknessDmg = Math.max(
            2,
            Math.round(perUseBudget * superStageShare)
          );
          const maxTotalWeaknessDmg = Math.round(e.maxHp * 0.45);
          const dealtSoFar = this.weaknessDamageByEnemyId.get(e.id) ?? 0;
          const remainingBudget = Math.max(0, maxTotalWeaknessDmg - dealtSoFar);
          rawLandedDmg = Math.min(plannedWeaknessDmg, remainingBudget);
        } else if (
          !isWeaknessHit &&
          isLimitedChampSuper &&
          heroSuperSpec &&
          (e.isBoss || isChampionFighter)
        ) {
          const maxUses = Math.max(1, heroSuperSpec.maxUsesPerRound);
          const totalNonWeaknessRatio = isHeroChampGold
            ? isSuperStraight
              ? 0.52
              : 0.42
            : isSuperStraight
            ? 0.3
            : 0.26;
          const perUseCap = (e.maxHp * totalNonWeaknessRatio) / maxUses;
          const maxNonWeaknessHit = Math.max(
            2,
            Math.round(perUseCap * superStageShare)
          );
          rawLandedDmg = Math.min(baseLandedDmg, maxNonWeaknessHit);
        } else if (isUnderdogCrossOnJoe && !wasGuarding) {
          rawLandedDmg = Math.min(
            Math.max(2, Math.round(baseLandedDmg * 1.35)),
            Math.max(2, Math.round(e.maxHp * 0.09))
          );
        }
        // Straight Right breaking through a normal blocking enemy deals half impact damage while guaranteeing the knockdown for space;
        // Under Dog's 2nd Uppercut piercing Big G's Iron Guard deals full damage and breaks his defense wide open!
        const bigGUppercutBreak = isBigGSecondUppercutBreak;
        if (isBigGSecondUppercutBreak) {
          e.bigGUppercutHits = 0;
          e.bigGUppercutDecayTimer = 0;
          e.bigGUppercutLockTimer = 0;
          e.bigGGuardBrokenTimer = 2.6;
        } else if (
          bigGGuardAlreadyBroken &&
          !isBigGUppercutButton &&
          (isSuperComboSetupStage || isHeroMultiFlurry)
        ) {
          // Keep Big G's broken defense open through multi-stage / multi-hit Super Punch follow-ups
          // so every stage/hit connects cleanly before the final hit knocks him down!
          e.bigGGuardBrokenTimer = Math.max(e.bigGGuardBrokenTimer ?? 0, 1.4);
        }
        // After Big G's defense has been broken by 2 Uppercuts, any follow-up Super Punch or other attack knocks him down
        // (multi-stage and multi-hit Super Punches finish all setup hits first and knock him down on the final hit)!
        const bigGGuardBreakKnockdown =
          bigGGuardAlreadyBroken &&
          !isBigGUppercutButton &&
          !isSuperComboSetupStage &&
          !isHeroMultiFlurry;

        const landedDmg =
          wasGuarding &&
          !isWeaknessHit &&
          !bigGUppercutBreak &&
          !heroSuperSpec?.guardBreakFullDmg
            ? Math.max(2, Math.round(rawLandedDmg * 0.5))
            : rawLandedDmg;
        if (isWeaknessHit && isLimitedChampSuper && landedDmg > 0) {
          this.weaknessDamageByEnemyId.set(
            e.id,
            (this.weaknessDamageByEnemyId.get(e.id) ?? 0) + landedDmg
          );
        }
        // Multi-hit fiery flurries (Bee Sting 5-hit, Punch Pop 4-hit, Sweet Cross 3-hit)
        const beeStingTotalDmg = landedDmg;
        let beeStingFollowUps: number[] | null = null;
        let initialAppliedDmg = landedDmg;
        if (isHeroMultiFlurry && heroSuperSpec) {
          const hitCount = isHeroBeeSting ? 5 : isHeroPopFlurry ? 4 : 3;
          const base = Math.max(1, Math.floor(beeStingTotalDmg / hitCount));
          const rem = Math.max(0, beeStingTotalDmg - base * hitCount);
          const splits: number[] = [];
          for (let s = 0; s < hitCount; s++) {
            splits.push(base + (s >= hitCount - rem ? 1 : 0));
          }
          initialAppliedDmg = splits[0];
          beeStingFollowUps = splits.slice(1);
        }
        // Champion Super Punches (unlocked boss supers) can soften a Champion into the danger zone
        // (~18%–22% HP floor depending on difficulty), but NEVER wipe out a Champion by themselves —
        // you still have to outbox and finish the fighter yourself!
        const isChampionSuperNonLethal = Boolean(
          isSingleStraightRight &&
            heroSuperSpec &&
            !heroSuperSpec.unlimitedUses &&
            (e.isBoss || isChampionFighter || isSmoke3Hit) &&
            e.maxHp > 1
        );
        const superFloorRatio =
          this.difficulty === 'CHAMPION'
            ? 0.22
            : this.difficulty === 'CONTENDER'
            ? 0.2
            : 0.18;
        const superFloorHp = isChampionSuperNonLethal
          ? Math.max(18, Math.round(e.maxHp * superFloorRatio))
          : 0;
        if (isChampionSuperNonLethal) {
          const cappedNextHp =
            e.hp > superFloorHp
              ? Math.max(superFloorHp, e.hp - initialAppliedDmg)
              : Math.max(1, e.hp);
          initialAppliedDmg = Math.max(0, e.hp - cappedNextHp);
          e.hp = cappedNextHp;
        } else {
          e.hp -= initialAppliedDmg;
        }
        if (isBigG) {
          e.hitmanPostBlockAction = null;
        }
        if (isHitman) {
          e.hitmanNoHitTimer = 0;
          e.hitmanPostBlockAction = null;
        } else if (isGypsy) {
          e.gypsyCelebrateTimer = 0;
          e.gypsyTrapReady = false;
        }
        e.flashTimer = 0.14;
        this.comboCount++;
        this.comboResetTimer = 2.2;
        this.score += initialAppliedDmg * 10 + this.comboCount * 15;
        if (!isSuperStraight) {
          p.powerMeter = Math.min(100, p.powerMeter + (isStraight ? 16 : isHeavy ? 12 : 8));
        }

        // Track Under Dog's Hooks (Hook button: Lead Hook -> Uppercut, and Hook Combo: Front Hook -> Back Hook):
        // - Chaining a 1-2 light combo into a Hook immediately drops the opponent to the canvas!
        // - Landing Under Dog's Hook / Hook Combo TWICE (2 times) drops any opponent to the canvas
        //   so they never get trapped upright in an endless hitstun loop (Big G still uses his 2-uppercut guard break first).
        const prevLightHits = e.lightHitComboCount ?? 0;
        let hookComboKnockdown = false;
        let oneTwoHookKnockdown = false;
        let isFirstHeroHookCombo = false;
        const canHeroHookKnockdown = !(
          isBigG &&
          !bigGGuardBreakKnockdown &&
          (e.bigGGuardBrokenTimer ?? 0) <= 0
        );
        if (
          p.palette === 'hero' &&
          (isHookUppercut || isBodyBlastCross) &&
          canHeroHookKnockdown
        ) {
          if (prevLightHits >= 2) {
            hookComboKnockdown = true;
            oneTwoHookKnockdown = true;
            e.heroHookComboCount = 0;
          } else {
            const kdThreshold = 2;
            const nextCount = (e.heroHookComboCount ?? 0) + 1;
            if (nextCount >= kdThreshold) {
              hookComboKnockdown = true;
              e.heroHookComboCount = 0;
            } else {
              e.heroHookComboCount = nextCount;
              isFirstHeroHookCombo = true;
            }
          }
        }

        // Track consecutive light hits (Jab / Light button):
        // Up to 5 light hits keep the opponent standing to set up a Hook / harder shot;
        // landing a 6th consecutive light hit knocks the opponent to the canvas!
        const isLightComboHit = kind === 'jab' || kind === 'cross';
        let lightComboKnockdown = false;
        if (isLightComboHit) {
          const nextLightCount = prevLightHits + 1;
          if (nextLightCount >= 6) {
            lightComboKnockdown = true;
            e.lightHitComboCount = 0;
            e.lightHitComboDecayTimer = 0;
          } else {
            e.lightHitComboCount = nextLightCount;
            e.lightHitComboDecayTimer = 1.35;
          }
        } else if (
          p.palette === 'hero' &&
          (kind === 'hook' || isBodyBlastJab) &&
          prevLightHits >= 1
        ) {
          // Preserve the 1-2 setup count through Stage 1 of Hook / Hook Combo so Stage 2 triggers the clean 1-2 -> Hook knockdown!
          e.lightHitComboCount = prevLightHits;
          e.lightHitComboDecayTimer = Math.max(e.lightHitComboDecayTimer ?? 0, 0.85);
        } else {
          e.lightHitComboCount = 0;
          e.lightHitComboDecayTimer = 0;
        }

        const dir = p.facing;
        // Champion Super Punches never trigger a Dizzy K.O. or instant fight-ending dizzy finish on Champions —
        // they bring opponents into the danger zone while keeping the finish in your boxing hands!
        const enemyDizzyOutcome = isChampionSuperNonLethal
          ? 'none'
          : this.evaluateDizzyAfterCleanHit(e, dir);
        if (
          enemyDizzyOutcome === 'entered_dizzy' &&
          !isSingleStraightRight &&
          !bigGGuardBreakKnockdown &&
          !hookComboKnockdown &&
          !lightComboKnockdown
        ) {
          this.spawnStrikeSpray(
            p.palette,
            e,
            dir,
            isHeavy || bigGUppercutBreak,
            false,
            isBodyBlast ? 26 : 38
          );
          this.hitstopTimer = Math.max(this.hitstopTimer, 0.045);
          continue;
        }
        const wasDizzyKo = enemyDizzyOutcome === 'ko';
        const willDie = e.hp <= 0;
        // Against normal enemies, Single Straight Right knocks down regardless for space,
        // while setup stages of Under Dog's adapted multi-hit Super Punches (Smoke 3-Hit, Stone Hands 2-Hit,
        // Gypsy King 2-Hit, and Hits 1-4 of Bee Sting) keep the opponent staggered upright so the full combo lands!
        // CPU Under Dog's Iron Chin can also eat a single heavy power shot on his feet while healthy (5s cooldown).
        const rawKnockDownOnHit =
          wasDizzyKo ||
          willDie ||
          bigGGuardBreakKnockdown ||
          hookComboKnockdown ||
          lightComboKnockdown ||
          (!isBigG &&
            isSingleStraightRight &&
            !isSuperComboSetupStage &&
            !isHeroMultiFlurry);
        const enemyIronChinAbsorbed = Boolean(
          isStrongChinEnemy &&
            rawKnockDownOnHit &&
            !wasDizzyKo &&
            !willDie &&
            !bigGGuardBreakKnockdown &&
            !hookComboKnockdown &&
            !lightComboKnockdown &&
            e.hp > Math.round(e.maxHp * 0.22) &&
            (e.ironChinCooldown ?? 0) <= 0
        );
        if (enemyIronChinAbsorbed) {
          e.ironChinCooldown = 5.0;
        }
        const knockDownOnHit = rawKnockDownOnHit && !enemyIronChinAbsorbed;

        if (
          isHeroMultiFlurry &&
          heroSuperSpec &&
          beeStingFollowUps &&
          !willDie &&
          !wasDizzyKo &&
          !bigGGuardBreakKnockdown
        ) {
          for (let k = 0; k < beeStingFollowUps.length; k++) {
            this.heroMultiHits.push({
              targetId: e.id,
              delay: (k + 1) * (isHeroBeeSting ? 0.042 : isHeroPopFlurry ? 0.048 : 0.052),
              facing: dir,
              damage: beeStingFollowUps[k],
              isFinalHit: k === beeStingFollowUps.length - 1,
              totalDamage: beeStingTotalDmg,
              label: isWeaknessHit
                ? isHeroBeeSting
                  ? `WEAKNESS!! BEE STING ${beeStingTotalDmg}`
                  : isHeroPopFlurry
                  ? `WEAKNESS!! PUNCH POP ${beeStingTotalDmg}`
                  : `WEAKNESS!! SWEET CROSS ${beeStingTotalDmg}`
                : isHeroBeeSting
                ? `BEE STING 5-HIT! ${beeStingTotalDmg}`
                : isHeroPopFlurry
                ? `PUNCH POP 4-HIT! ${beeStingTotalDmg}`
                : `SWEET CROSS 3-HIT! ${beeStingTotalDmg}`,
              knockdownOnFinal: !isBigG || bigGGuardAlreadyBroken,
              launchVz: isSuperStraight
                ? heroSuperSpec.launchVz + 14
                : heroSuperSpec.launchVz,
              launchVx: isSuperStraight
                ? heroSuperSpec.launchVx + 16
                : heroSuperSpec.launchVx,
              shakeMag:
                (isSuperStraight
                  ? heroSuperSpec.shakeMag + 0.8
                  : heroSuperSpec.shakeMag) + (isWeaknessHit ? 1.1 : 0),
              sparkColor: isWeaknessHit
                ? k % 2 === 0
                  ? '#38bdf8'
                  : '#fde047'
                : isHeroBeeSting
                ? k % 2 === 0
                  ? '#fb923c'
                  : '#fde047'
                : isHeroPopFlurry
                ? k % 2 === 0
                  ? '#38bdf8'
                  : '#fb923c'
                : k % 2 === 0
                ? '#f97316'
                : '#facc15',
              secondaryColor: '#ffffff',
              impactZ: heroSuperSpec.impactZ,
              isWeakness: isWeaknessHit,
              nonLethalFloorHp: isChampionSuperNonLethal ? superFloorHp : undefined,
            });
          }
        }

        if (knockDownOnHit) {
          this.spawnStrikeSpray(
            heroSuperSpec?.goldSpray ? 'champ_champ' : p.palette,
            e,
            dir,
            true,
            true,
            heroSuperSpec
              ? heroSuperSpec.impactZ
              : isBodyBlastCross
              ? 26
              : 38
          );
          e.heroHookComboCount = 0;
          e.lightHitComboCount = 0;
          e.lightHitComboDecayTimer = 0;
          this.playerConsecutiveHookCount = 0;
          this.playerHookSpamDecayTimer = 0;
          if (isBigG) {
            e.bigGUppercutHits = 0;
            e.bigGUppercutDecayTimer = 0;
            e.bigGGuardBrokenTimer = 0;
            e.bigGUppercutLockTimer = 0;
          }
          const isPlayerPowerPunch = p.attackKind !== 'jab';
          if (
            (willDie || wasDizzyKo) &&
            isPlayerPowerPunch &&
            this.isBoutFight() &&
            this.playerBoutWins >= 1 &&
            this.startFinalKoSlowMo('enemy', dir)
          ) {
            continue;
          }
          const isSuburbanKo =
            e.palette === 'suburban_polo' ||
            e.palette === 'suburban_plaid' ||
            e.palette === 'suburban_grill';
          e.state = 'knockdown';
          e.attackKind = null;
          e.comboStep = 0;
          e.stateTimer = isSuburbanKo ? 0.52 : willDie ? 0.85 : 1.05;
          e.vz =
            heroSuperSpec && heroSuperSpec.id !== 'underdog_cross'
              ? isSuperStraight
                ? heroSuperSpec.launchVz + 14
                : heroSuperSpec.launchVz
              : isSuperStraight || wasDizzyKo || bigGGuardBreakKnockdown
              ? 158
              : hookComboKnockdown
              ? 148
              : isSingleStraightRight
              ? 138
              : isSuburbanKo
              ? 124
              : lightComboKnockdown
              ? 112
              : 105;
          e.z = 2;
          e.vx =
            dir *
            (heroSuperSpec && heroSuperSpec.id !== 'underdog_cross'
              ? isSuperStraight
                ? heroSuperSpec.launchVx + 16
                : heroSuperSpec.launchVx
              : isSuperStraight || wasDizzyKo || bigGGuardBreakKnockdown
              ? 168
              : hookComboKnockdown
              ? 164
              : isSingleStraightRight
              ? 158
              : isSuburbanKo
              ? 142
              : lightComboKnockdown
              ? 116
              : 120);
          arcadeAudio.playKnockdown();
          this.hitstopTimer = isHeroChampGold
            ? 0.112
            : isWeaknessHit
            ? 0.098
            : isSuperStraight || wasDizzyKo || bigGGuardBreakKnockdown
            ? 0.085
            : hookComboKnockdown
            ? 0.078
            : lightComboKnockdown
            ? 0.045
            : 0.06;
          this.shakeTimer = isHeroChampGold
            ? 0.3
            : isWeaknessHit
            ? 0.28
            : isSuperStraight || wasDizzyKo || bigGGuardBreakKnockdown
            ? 0.24
            : hookComboKnockdown
            ? 0.22
            : lightComboKnockdown
            ? 0.14
            : 0.16;
          this.shakeMagnitude =
            (heroSuperSpec && heroSuperSpec.id !== 'underdog_cross'
              ? isSuperStraight
                ? heroSuperSpec.shakeMag + 0.8
                : heroSuperSpec.shakeMag
              : isSuperStraight || wasDizzyKo || bigGGuardBreakKnockdown
              ? 4.5
              : hookComboKnockdown
              ? 4.0
              : lightComboKnockdown
              ? 2.6
              : 3.2) + (isWeaknessHit ? 1.2 : 0);
          if (isWeaknessHit) {
            this.spawnImpactParticles(e.x, e.y, 34, '#38bdf8', 22, 'spark');
            this.spawnImpactParticles(e.x, e.y, 38, '#fde047', 18, 'spark');
          }
          if (heroSuperSpec && heroSuperSpec.id !== 'underdog_cross') {
            this.spawnImpactParticles(
              e.x,
              e.y,
              heroSuperSpec.impactZ - 4,
              heroSuperSpec.accentHex,
              isSuperStraight ? 22 : 16,
              heroSuperSpec.burstStyle === 'smoke' ? 'dust' : 'spark'
            );
            this.spawnImpactParticles(
              e.x,
              e.y,
              heroSuperSpec.impactZ - 2,
              heroSuperSpec.secondaryHex,
              isSuperStraight ? 16 : 12,
              'spark'
            );
          } else {
            if (p.palette !== 'champ_champ') {
              this.spawnImpactParticles(
                e.x,
                e.y,
                isBodyBlastCross ? 24 : 34,
                bigGGuardBreakKnockdown || isBodyBlastCross ? '#f97316' : '#e0f2fe',
                bigGGuardBreakKnockdown || isBodyBlastCross ? 18 : 16,
                bigGGuardBreakKnockdown || isBodyBlastCross ? 'spark' : 'sweat'
              );
            }
            this.spawnImpactParticles(
              e.x,
              e.y,
              isBodyBlastCross ? 24 : 32,
              '#facc15',
              bigGGuardBreakKnockdown || isBodyBlastCross ? 14 : 10,
              'spark'
            );
          }
          const displayDmg = isChampionSuperNonLethal ? initialAppliedDmg : landedDmg;
          this.spawnFloatingText(
            e.x,
            e.y,
            52,
            wasDizzyKo
              ? 'DIZZY K.O.!'
              : willDie
              ? isWeaknessHit
                ? 'WEAKNESS K.O.!'
                : isHeroChampGold
                ? 'GOLD K.O.!!'
                : 'K.O.!'
              : isChampionSuperNonLethal && initialAppliedDmg <= 0
              ? 'FINISH HIM!'
              : isWeaknessHit
              ? `WEAKNESS!! ${displayDmg}`
              : isChampKoCounterWindow
              ? `KO COUNTER!! ${displayDmg}`
              : isHeroChampGold
              ? `GOLD K.O.!! ${displayDmg}`
              : bigGGuardBreakKnockdown
              ? `BIG G DOWN! ${displayDmg}`
              : oneTwoHookKnockdown
              ? `1-2 HOOK DOWN! ${displayDmg}`
              : hookComboKnockdown
              ? isBodyBlastCross
                ? `HOOK COMBO DOWN! ${displayDmg}`
                : `HOOK DOWN! ${displayDmg}`
              : lightComboKnockdown
              ? `6-HIT DOWN! ${displayDmg}`
              : wasGuarding && isSingleStraightRight
              ? `GUARD BREAK! ${displayDmg}`
              : isBodyBlastCross
              ? `HOOK COMBO ${displayDmg}!`
              : `${displayDmg}!`,
            isChampionSuperNonLethal && initialAppliedDmg <= 0
              ? '#fde047'
              : isWeaknessHit || isChampKoCounterWindow
              ? '#38bdf8'
              : isHeroChampGold ||
                willDie ||
                wasDizzyKo ||
                bigGGuardBreakKnockdown ||
                hookComboKnockdown ||
                lightComboKnockdown
              ? '#facc15'
              : '#fb923c'
          );
        } else {
          e.state = 'hit';
          e.attackKind = null;
          e.comboStep = 0;
          const stunBase = bigGUppercutBreak
            ? 0.92
            : isWeaknessHit
            ? 0.72
            : isSuperComboSetupStage || isHeroMultiFlurry
            ? 0.48
            : isBodyBlastCross
            ? 0.46
            : isHookUppercut
            ? 0.45
            : isBodyBlastJab
            ? 0.42
            : isStraight
            ? 0.26
            : kind === 'hook'
            ? 0.36
            : 0.22;
          e.stateTimer = isChampKoCounterWindow
            ? Math.max(0.52, stunBase)
            : isWeaknessHit
            ? stunBase
            : enemyIronChinAbsorbed
            ? 0.22
            : isTheChamp
            ? Number((stunBase * 0.65).toFixed(2))
            : isJoe
            ? Number((stunBase * 0.66).toFixed(2))
            : isStrongChinEnemy
            ? Number((stunBase * 0.72).toFixed(2))
            : isHitman
            ? Number((stunBase * 0.76).toFixed(2))
            : isStone
            ? Number((stunBase * 0.78).toFixed(2))
            : isDragon
            ? Number((stunBase * 0.88).toFixed(2))
            : stunBase;
          if (bigGUppercutBreak) {
            e.aiCooldown = 0.92;
          } else if (isChampKoCounterWindow) {
            e.invulnTimer = 0;
            e.aiCooldown = Math.max(e.aiCooldown, 0.56);
          } else if (isWeaknessHit) {
            e.invulnTimer = 0;
            e.aiCooldown = Math.max(e.aiCooldown, 0.68);
          }
          const kbBase = bigGUppercutBreak
            ? 64
            : isSuperComboSetupStage || isHeroMultiFlurry
            ? 20
            : isBodyBlastCross
            ? 92
            : isHookUppercut
            ? 90
            : isBodyBlastJab || (kind === 'hook' && p.palette === 'hero')
            ? 24
            : isStraight
            ? 86
            : kind === 'hook'
            ? 78
            : 34;
          e.vx =
            dir *
            (isTheChamp
              ? Math.round(kbBase * 0.55)
              : isStrongChinEnemy
              ? Math.round(kbBase * 0.76)
              : isDragon
              ? Math.round(kbBase * 0.82)
              : kbBase);
          if (
            heroSuperSpec &&
            (isSuperComboSetupStage ||
              isHeroMultiFlurry ||
              heroSuperSpec.id === 'champ_gold' ||
              heroSuperSpec.id === 'bigg_club')
          ) {
            this.spawnImpactParticles(
              e.x,
              e.y,
              heroSuperSpec.impactZ - 4,
              heroSuperSpec.accentHex,
              heroSuperSpec.id === 'champ_gold' || heroSuperSpec.id === 'bigg_club'
                ? 14
                : 10,
              heroSuperSpec.burstStyle === 'smoke' ? 'dust' : 'spark'
            );
            this.spawnImpactParticles(
              e.x,
              e.y,
              heroSuperSpec.impactZ - 2,
              heroSuperSpec.secondaryHex,
              heroSuperSpec.id === 'champ_gold' || heroSuperSpec.id === 'bigg_club'
                ? 11
                : 8,
              'spark'
            );
          }
          arcadeAudio.playHit(
            bigGUppercutBreak || kind === 'hook' || isHookUppercut || isStraight || isBodyBlastJab
          );
          this.hitstopTimer =
            bigGUppercutBreak
              ? 0.075
              : isHookUppercut
              ? 0.062
              : isBodyBlastCross
              ? 0.06
              : isBodyBlastJab
              ? 0.05
              : kind === 'hook' || isStraight
              ? 0.045
              : 0.018;
          this.shakeTimer =
            bigGUppercutBreak
              ? 0.18
              : isBodyBlastCross || isHookUppercut
              ? 0.16
              : isBodyBlastJab
              ? 0.14
              : kind === 'hook' || isStraight
              ? 0.12
              : 0.04;
          this.shakeMagnitude =
            bigGUppercutBreak
              ? 3.6
              : isBodyBlastCross
              ? 3.2
              : isHookUppercut
              ? 3.1
              : isBodyBlastJab
              ? 2.8
              : kind === 'hook' || isStraight
              ? 2.4
              : 1.0;
          this.spawnStrikeSpray(
            heroSuperSpec?.goldSpray ? 'champ_champ' : p.palette,
            e,
            dir,
            isHeavy || bigGUppercutBreak,
            false,
            heroSuperSpec ? heroSuperSpec.impactZ : isBodyBlast ? 26 : 38
          );
          if (p.palette !== 'champ_champ') {
            this.spawnImpactParticles(
              e.x,
              e.y,
              isBodyBlast ? 24 : 34,
              bigGUppercutBreak || isBigGFirstUppercut || isHookUppercut
                ? '#38bdf8'
                : isBodyBlast
                ? '#fb923c'
                : '#e0f2fe',
              bigGUppercutBreak ? 18 : isBodyBlastCross ? 16 : isHookUppercut ? 14 : isBodyBlastJab ? 12 : kind === 'hook' || isStraight ? 10 : 6,
              bigGUppercutBreak || isBigGFirstUppercut || isBodyBlast || isHookUppercut ? 'spark' : 'sweat'
            );
          }
          this.spawnImpactParticles(
            e.x,
            e.y,
            isBodyBlast ? 24 : 32,
            '#fef08a',
            bigGUppercutBreak ? 14 : isBodyBlastCross ? 12 : isHookUppercut ? 10 : isBodyBlastJab ? 8 : 4,
            'spark'
          );
          if (isWeaknessHit || isChampKoCounterWindow) {
            this.spawnImpactParticles(e.x, e.y, 32, '#38bdf8', 16, 'spark');
            this.spawnImpactParticles(e.x, e.y, 36, '#fde047', 12, 'spark');
            this.hitstopTimer = Math.max(this.hitstopTimer, 0.068);
            this.shakeTimer = Math.max(this.shakeTimer, 0.2);
            this.shakeMagnitude = Math.max(this.shakeMagnitude, 4.0);
          }
          if (enemyIronChinAbsorbed) {
            this.spawnImpactParticles(e.x, e.y, 36, '#fbbf24', 14, 'spark');
            this.spawnImpactParticles(e.x, e.y, 34, '#ffffff', 8, 'spark');
          }
          this.spawnFloatingText(
            e.x,
            e.y,
            48,
            isChampKoCounterWindow
              ? `KO COUNTER!! ${landedDmg}`
              : enemyIronChinAbsorbed
              ? `IRON CHIN! ${landedDmg}`
              : isWeaknessHit
              ? `WEAKNESS!! ${landedDmg}`
              : bigGUppercutBreak
              ? 'GUARD BROKEN! FINISH HIM!'
              : isBigGFirstUppercut
              ? `UPPERCUT 1/2! ${landedDmg}`
              : isFirstHeroHookCombo
              ? `HOOK COMBO 1/2! ${landedDmg}`
              : isBodyBlastCross
              ? `HOOK COMBO ${landedDmg}!`
              : isBodyBlastJab
              ? `BODY ${landedDmg}!`
              : `${landedDmg}`,
            isChampKoCounterWindow
              ? '#38bdf8'
              : enemyIronChinAbsorbed
              ? '#fbbf24'
              : isWeaknessHit
              ? '#38bdf8'
              : bigGUppercutBreak
              ? '#facc15'
              : isBigGFirstUppercut
              ? '#38bdf8'
              : isBodyBlast
              ? '#fb923c'
              : '#ffffff'
          );
        }
      }
    }

    // Also allow Under Dog to punch Stage 1 Brick Thrower if he catches up to him before he escapes
    // (Round 3 HitMan-level Brick Runner is untouchable and evades all damage)
    for (const bt of this.brickThrowers) {
      if (bt.state === 'hit' || bt.variant === 'rd3_runner') continue;
      const dx = bt.x - p.x;
      const dy = Math.abs(bt.y - p.y);
      if (dx * p.facing < -6 || Math.abs(dx) > reach || dy > 16) continue;
      bt.state = 'hit';
      bt.stateTimer = 0.28;
      bt.flashTimer = 0.24;
      bt.hasThrown = true;
      bt.vx = p.facing * 92;
      this.score += 150;
      this.comboCount++;
      this.comboResetTimer = 2.2;
      arcadeAudio.playHit(true);
      this.hitstopTimer = 0.03;
      this.shakeTimer = 0.08;
      this.shakeMagnitude = 2.0;
      this.spawnImpactParticles(bt.x, bt.y, 34, '#e0f2fe', 9, 'sweat');
      this.spawnImpactParticles(bt.x, bt.y, 32, '#facc15', 6, 'spark');
      this.spawnFloatingText(bt.x, bt.y, 52, 'CAUGHT HIM! +150', '#facc15');
    }
  }

  private getMaxEnemiesOnScreen(waveIndex: number): number {
    if (this.difficulty === 'ROOKIE') {
      return waveIndex === 0 ? 3 : waveIndex === 1 ? 4 : 5;
    }
    if (this.difficulty === 'CONTENDER') {
      return waveIndex === 0 ? 4 : waveIndex === 1 ? 5 : 6;
    }
    // Champion mode brings heavier crowds (5 to 6 max on screen)
    return waveIndex === 0 ? 5 : 6;
  }

  private spawnWaveEnemyEntry(
    entry: {
      def: WaveDefinition['enemies'][number];
      isPopManRingBossWave: boolean;
      isCarnivalRingWave: boolean;
      isBackyardBossWave: boolean;
      isPenthouseBossWave: boolean;
      spawnMinY: number;
      spawnMaxY: number;
    },
    metrics: ViewportMetrics
  ): void {
    const {
      def,
      isPopManRingBossWave,
      isCarnivalRingWave,
      isBackyardBossWave,
      isPenthouseBossWave,
      spawnMinY,
      spawnMaxY,
    } = entry;
    const camBase = this.lockedCameraX ?? this.cameraX;
    const spawnX = isPopManRingBossWave
      ? STAGE4_RING_RIGHT - 48
      : isCarnivalRingWave
      ? STAGE6_RING_RIGHT - 56
      : isPenthouseBossWave
      ? def.isBoss
        ? STAGE8_PENTHOUSE_RING_RIGHT - 48
        : STAGE8_PENTHOUSE_RING_RIGHT - 72
      : isBackyardBossWave
      ? def.isBoss
        ? STAGE7_BACKYARD_RING_RIGHT - 54
        : def.offsetX < 0
        ? STAGE7_BACKYARD_RING_LEFT + 76
        : STAGE7_BACKYARD_RING_RIGHT - 54
      : def.offsetX < 0
      ? camBase - 18
      : camBase + metrics.viewW + 18;
    const spawnY = Math.round(
      spawnMinY + (def.y / 80) * (spawnMaxY - spawnMinY)
    );
    this.enemies.push(
      this.spawnEnemy(def.palette, def.name, spawnX, spawnY, !!def.isBoss)
    );
  }

  private updateWaves(dt: number, metrics: ViewportMetrics): void {
    const stage = this.stages[this.stageIndex];
    if (!stage) return;

    if (stage.stageNumber === 9) {
      const wave2Cleared = !stage.waves[1] || stage.waves[1].cleared;
      const wave3Cleared = !stage.waves[2] || stage.waves[2].cleared;
      const wave4Cleared = !stage.waves[3] || stage.waves[3].cleared;
      if (
        this.stage8ZoneReached < 4 &&
        this.cameraX >= STAGE8_ROOFTOP_CAMERA_THRESHOLD
      ) {
        this.stage8ZoneReached = 4;
        this.showAnnouncement("THE CHAMP'S PENTHOUSE!", 2.4);
        arcadeAudio.playBell();
      } else if (
        this.stage8ZoneReached === 2 &&
        wave4Cleared &&
        this.lockedCameraX === null &&
        this.cameraX >= STAGE8_SKYSCRAPER_CAMERA_THRESHOLD - 12
      ) {
        if (this.mode === 'STORY' && !this.champTowerEntranceCutscenePlayed) {
          this.champTowerEntranceCutscenePlayed = true;
          this.player.vx = 0;
          this.player.vy = 0;
          this.player.state = 'idle';
          // Keep stage8ZoneReached at 2 while fading out so camera stays on the Subway Stairs
          // and NEVER reveals Champ's Tower Lobby before the cutscene!
          this.preSubBossFade = {
            kind: 'cutscene',
            cutscene: {
              id: 'champ_tower_entrance',
              step: 1,
              speaker: 'UNDER DOG',
              caption:
                "Under Dog emerges from the subway steps and locks eyes on The Champ's skyscraper.",
            },
            timer: 0,
            duration: 0.55,
            holdDuration: 0.1,
          };
          return;
        } else {
          this.stage8ZoneReached = 3;
          this.cameraX = STAGE8_SKYSCRAPER_CAMERA_THRESHOLD + 4;
          this.player.x = STAGE8_SKYSCRAPER_CAMERA_THRESHOLD + 46;
          this.screenFadeAlpha = 1;
          this.screenFadeInTimer = 0.45;
          this.showAnnouncement('SKYSCRAPER BUILDING!', 2.2);
          arcadeAudio.playBell();
        }
      } else if (
        this.stage8ZoneReached === 1 &&
        wave3Cleared &&
        this.lockedCameraX === null &&
        this.cameraX >= STAGE8_STAIRS_CAMERA_THRESHOLD - 12
      ) {
        if (this.mode === 'STORY' && !this.subwayStairsCutscenePlayed) {
          this.subwayStairsCutscenePlayed = true;
          this.player.vx = 0;
          this.player.vy = 0;
          this.player.state = 'idle';
          // Keep stage8ZoneReached at 1 while fading out so camera stays in the Subway Station hallway
          // and NEVER reveals the Subway Steps before the cutscene!
          this.preSubBossFade = {
            kind: 'cutscene',
            cutscene: {
              id: 'subway_stairs_ambush',
              step: 1,
              speaker: 'UNDER DOG',
              caption:
                'A crew of street fighters blocks the subway exit steps leading up to the street!',
            },
            timer: 0,
            duration: 0.55,
            holdDuration: 0.1,
          };
          return;
        } else {
          this.stage8ZoneReached = 2;
          this.cameraX = STAGE8_STAIRS_CAMERA_THRESHOLD + 4;
          this.player.x = STAGE8_STAIRS_CAMERA_THRESHOLD + 46;
          const laneBounds = getStage8LaneBounds(metrics.laneHeight, this.cameraX);
          this.player.y = Math.round((laneBounds.minY + laneBounds.maxY) * 0.5);
          this.screenFadeAlpha = 1;
          this.screenFadeInTimer = 0.45;
          this.showAnnouncement('SUBWAY STEPS GOING UP!', 2.2);
          arcadeAudio.playBell();
        }
      } else if (
        this.stage8ZoneReached < 1 &&
        wave2Cleared &&
        this.lockedCameraX === null &&
        this.cameraX >= STAGE8_STATION_CAMERA_THRESHOLD - 12
      ) {
        if (this.mode === 'STORY' && !this.subwayStationCutscenePlayed) {
          this.subwayStationCutscenePlayed = true;
          this.player.vx = 0;
          this.player.vy = 0;
          this.player.state = 'idle';
          // Keep stage8ZoneReached at 0 while fading out so camera stays in the Subway Car
          // and NEVER reveals the Subway Station hallway before the cutscene!
          this.preSubBossFade = {
            kind: 'cutscene',
            cutscene: {
              id: 'subway_station_exit',
              step: 1,
              speaker: 'UNDER DOG',
              caption:
                'Under Dog steps off the subway straight into another ambush on the platform!',
            },
            timer: 0,
            duration: 0.55,
            holdDuration: 0.1,
          };
          return;
        } else {
          this.stage8ZoneReached = 1;
          this.cameraX = STAGE8_STATION_CAMERA_THRESHOLD + 4;
          this.player.x = STAGE8_STATION_CAMERA_THRESHOLD + 46;
          this.screenFadeAlpha = 1;
          this.screenFadeInTimer = 0.45;
          this.showAnnouncement('SUBWAY STATION!', 2.2);
          arcadeAudio.playBell();
        }
      }
    }

    if (
      this.preSubBossFade !== null ||
      this.boutReset !== null ||
      this.postFightAction !== null
    ) {
      return;
    }

    // Stream queued reinforcements in as active enemies are KO'd.
    // For the Stage 7 Suburban Rush right before Big G, burst them out fast 4 at a time!
    if (this.pendingWaveSpawns.length > 0) {
      if (this.waveReinforceTimer > 0) {
        this.waveReinforceTimer = Math.max(0, this.waveReinforceTimer - dt);
      }
      const nextQueued = this.pendingWaveSpawns[0];
      const isNextSuburban =
        nextQueued &&
        (nextQueued.def.palette === 'suburban_polo' ||
          nextQueued.def.palette === 'suburban_plaid' ||
          nextQueued.def.palette === 'suburban_grill');
      if (isNextSuburban) {
        const standingSuburban = this.enemies.filter(
          (e) =>
            e.state !== 'knockdown' &&
            (e.palette === 'suburban_polo' ||
              e.palette === 'suburban_plaid' ||
              e.palette === 'suburban_grill')
        ).length;
        if (standingSuburban === 0 && this.waveReinforceTimer <= 0) {
          const burstCount = Math.min(4, this.pendingWaveSpawns.length);
          for (let b = 0; b < burstCount; b++) {
            const nextEntry = this.pendingWaveSpawns.shift();
            if (nextEntry) {
              this.spawnWaveEnemyEntry(nextEntry, metrics);
            }
          }
          this.waveReinforceTimer = 0.22;
        }
      } else if (
        this.enemies.length < this.currentWaveOnScreenCap &&
        this.waveReinforceTimer <= 0
      ) {
        const nextEntry = this.pendingWaveSpawns.shift();
        if (nextEntry) {
          this.spawnWaveEnemyEntry(nextEntry, metrics);
          this.waveReinforceTimer = this.enemies.length < 2 ? 0.16 : 0.34;
        }
      }
    }

    const isSmokesGymStage = stage.stageNumber === 1;
    const isStoneHandsGymStage = stage.stageNumber === 2;
    const isHitmanGymStage = stage.stageNumber === 3;
    const isPopManGymStage = stage.stageNumber === 4;
    const isSweetScienceGymStage = stage.stageNumber === 5;
    const isCarnivalTentStage = stage.stageNumber === 6;
    const isSuburbanBackyardStage = stage.stageNumber === 7;
    const isLouisvilleStage = stage.stageNumber === 8;
    const isNycPenthouseStage = stage.stageNumber === 9;
    for (let wIdx = 0; wIdx < stage.waves.length; wIdx++) {
      const wave = stage.waves[wIdx];
      const isSmokesRingBossWave =
        isSmokesGymStage && wave.enemies.some((e) => e.isBoss);
      const isStoneHandsRingBossWave =
        isStoneHandsGymStage && wave.enemies.some((e) => e.isBoss);
      const isHitmanRingBossWave =
        isHitmanGymStage && wave.enemies.some((e) => e.isBoss);
      const isPopManRingBossWave =
        isPopManGymStage && wave.enemies.some((e) => e.isBoss);
      const isSweetScienceRingBossWave =
        isSweetScienceGymStage && wave.enemies.some((e) => e.isBoss);
      const isCarnivalRingWave =
        isCarnivalTentStage && wave.enemies.some((e) => e.isBoss);
      const isBackyardBossWave =
        isSuburbanBackyardStage && wave.enemies.some((e) => e.isBoss);
      const isLouisvilleBossWave =
        isLouisvilleStage && wave.enemies.some((e) => e.isBoss);
      const isPenthouseBossWave =
        isNycPenthouseStage && wave.enemies.some((e) => e.isBoss);
      const isWaveSubBoss =
        !wave.enemies.some((e) => e.isBoss) &&
        wave.enemies.some((e) => this.isSubBossPalette(e.palette));
      const prevWaveCleared = wIdx === 0 || stage.waves[wIdx - 1].cleared;
      const postFightReady =
        this.postFightAction === null &&
        ((!isCarnivalRingWave && !isLouisvilleBossWave && !isPenthouseBossWave) ||
          !wave.enemies.some((e) => e.isBoss) ||
          this.screenFadeInTimer <= 0.18);
      const nycZoneReady =
        !isNycPenthouseStage ||
        (wIdx < 2
          ? true
          : wIdx === 2
          ? this.stage8ZoneReached >= 1
          : wIdx === 3
          ? this.stage8ZoneReached >= 2
          : this.stage8ZoneReached >= 3);
      if (
        !wave.spawned &&
        prevWaveCleared &&
        postFightReady &&
        nycZoneReady &&
        this.player.x >= wave.triggerX
      ) {
        if (isWaveSubBoss) {
          // Pre-warm the sub-boss sprites (and Stage 9 penthouse/rooftop arena) during the fade-out
          if (stage.stageNumber === 9) {
            preloadStageBackground(9, 'arena');
          }
          for (const def of wave.enemies) {
            ensureFighterSpritesLoaded(def.palette);
          }
          // Fade out to black before entering the Sub-Boss screen
          this.player.vx = 0;
          this.player.vy = 0;
          this.player.state = 'idle';
          this.rideThroughClowns = [];
          this.brickThrowers = [];
          this.bricks = [];
          this.fireballs = [];
          this.preSubBossFade = {
            kind: 'sub_boss',
            waveIndex: wIdx,
            timer: 0,
            duration: 0.72,
            holdDuration: 0.2,
          };
          return;
        }
        if (
          wave.enemies.some((e) => e.isBoss) &&
          this.readyFadeWaveIndex !== wIdx
        ) {
          const bossDef = wave.enemies.find((e) => e.isBoss);
          preloadStageBackground(stage.stageNumber, 'arena');
          if (bossDef) {
            ensureFighterSpritesLoaded(bossDef.palette);
          }
          // Smooth fade-out to black before entering ANY Champion gym/ring or intro cutscene
          this.player.vx = 0;
          this.player.vy = 0;
          this.player.state = 'idle';
          this.rideThroughClowns = [];
          this.brickThrowers = [];
          this.bricks = [];
          this.fireballs = [];
          this.preSubBossFade = {
            kind: 'boss_wave',
            waveIndex: wIdx,
            timer: 0,
            duration: 0.65,
            holdDuration: 0.15,
          };
          return;
        }
        wave.spawned = true;
        this.lockedCameraX = isSmokesRingBossWave
          ? Math.max(
              STAGE1_GYM_CAMERA_THRESHOLD,
              Math.min(
                stage.length - metrics.viewW,
                STAGE1_RING_CENTER - Math.round(metrics.viewW / 2)
              )
            )
          : isStoneHandsRingBossWave
          ? Math.max(
              STAGE2_GYM_CAMERA_THRESHOLD,
              Math.min(
                stage.length - metrics.viewW,
                STAGE2_RING_CENTER - Math.round(metrics.viewW / 2)
              )
            )
          : isHitmanRingBossWave
          ? Math.max(
              STAGE3_GYM_CAMERA_THRESHOLD,
              Math.min(
                stage.length - metrics.viewW,
                STAGE3_RING_CENTER - Math.round(metrics.viewW / 2)
              )
            )
          : isPopManRingBossWave
          ? Math.max(
              STAGE4_GYM_CAMERA_THRESHOLD,
              Math.min(
                stage.length - metrics.viewW,
                STAGE4_RING_CENTER - Math.round(metrics.viewW / 2)
              )
            )
          : isSweetScienceRingBossWave
          ? Math.max(
              STAGE5_GYM_CAMERA_THRESHOLD,
              Math.min(
                stage.length - metrics.viewW,
                STAGE5_RING_CENTER - Math.round(metrics.viewW / 2)
              )
            )
          : isCarnivalRingWave
          ? Math.max(
              STAGE6_TENT_CAMERA_THRESHOLD,
              Math.min(
                stage.length - metrics.viewW,
                STAGE6_RING_CENTER - Math.round(metrics.viewW / 2)
              )
            )
          : isBackyardBossWave
          ? Math.max(
              STAGE7_BACKYARD_CAMERA_THRESHOLD,
              Math.min(
                stage.length - metrics.viewW,
                STAGE7_BACKYARD_RING_CENTER - Math.round(metrics.viewW / 2)
              )
            )
          : isLouisvilleBossWave
          ? Math.max(
              STAGE8_COLISEUM_CAMERA_THRESHOLD,
              Math.min(
                stage.length - metrics.viewW,
                STAGE7_RING_CENTER - Math.round(metrics.viewW / 2)
              )
            )
          : isPenthouseBossWave
          ? Math.max(
              STAGE8_ROOFTOP_CAMERA_THRESHOLD,
              Math.min(
                stage.length - metrics.viewW,
                STAGE8_PENTHOUSE_RING_CENTER - Math.round(metrics.viewW / 2)
              )
            )
          : Math.max(
              0,
              Math.min(stage.length - metrics.viewW, wave.lockCameraX)
            );
        const laneBounds =
          stage.stageNumber === 9
            ? getStage8LaneBounds(metrics.laneHeight, this.lockedCameraX)
            : { minY: 14, maxY: metrics.laneHeight - 10 };
        const spawnMinY = laneBounds.minY + 4;
        const spawnMaxY = Math.max(spawnMinY + 24, laneBounds.maxY - 4);
        const isSuburbanRushWave =
          wave.enemies.length > 0 &&
          wave.enemies.every(
            (e) =>
              e.palette === 'suburban_polo' ||
              e.palette === 'suburban_plaid' ||
              e.palette === 'suburban_grill'
          );
        const onScreenCap = isSuburbanRushWave
          ? 4
          : this.getMaxEnemiesOnScreen(wIdx);
        this.currentWaveOnScreenCap = onScreenCap;
        this.pendingWaveSpawns = [];
        this.waveReinforceTimer = isSuburbanRushWave ? 0.22 : 0.32;
        for (const def of wave.enemies) {
          const entry = {
            waveIndex: wIdx,
            def,
            isPopManRingBossWave,
            isCarnivalRingWave,
            isBackyardBossWave,
            isPenthouseBossWave,
            spawnMinY,
            spawnMaxY,
          };
          if (def.isBoss || this.enemies.length < onScreenCap) {
            this.spawnWaveEnemyEntry(entry, metrics);
          } else {
            this.pendingWaveSpawns.push(entry);
          }
        }
        if (isSuburbanRushWave) {
          this.showAnnouncement("SUBURBAN RUSH! KNOCK 'EM OUT!", 2.2);
          arcadeAudio.playBell();
        }
        const hasBoss = wave.enemies.some((e) => e.isBoss);
        const isSubBossWave = wave.enemies.some((e) =>
          this.isSubBossPalette(e.palette)
        );
        const isTwinGuardWave = wave.enemies.some((e) => e.palette === 'twin_guard');
        const isGhostWave = wave.enemies.some((e) => e.palette === 'ghost');
        if (stage.stageNumber === 3 && !hasBoss && !isGhostWave) {
          // Send out the untouchable Brick Runner (Ghost) during every swarm of men on HitMan Level 3
          this.brickThrowerSpawnTimer = Math.min(this.brickThrowerSpawnTimer, 0.55);
        }
        if (hasBoss || isSubBossWave) {
          // Pure 1-on-1 Champion / Sub-Boss Best 2-of-3 bout (Twin Security Guards stay continuous 2-on-1 street fight!)
          this.resetBoutState(!isTwinGuardWave);
          this.rideThroughClowns = [];
          this.brickThrowers = [];
          this.bricks = [];
          this.fireballs = [];
          this.props = this.props.filter((pr) => pr.kind !== 'crate');
          this.duelOrbitDir = Math.random() < 0.5 ? 1 : -1;
          this.duelOrbitTimer = 1.15;
          this.duelOrbitSwitchTimer = 2.2 + Math.random() * 1.4;
          for (const e of this.enemies) {
            e.aiCooldown = Math.max(e.aiCooldown, 0.72);
          }
        }
        if (hasBoss) {
          const boss = wave.enemies.find((e) => e.isBoss)!;
          if (this.mode === 'STORY') {
            this.onBoardPassed?.(stage.stageNumber);
          }
          preloadStageBackground(stage.stageNumber, 'arena');
          ensureFighterSpritesLoaded(boss.palette);
          if (stage.stageNumber === 1 && !this.enteredSmokesGym) {
            this.enteredSmokesGym = true;
            this.cameraX = this.lockedCameraX;
            this.screenFadeAlpha = 1;
            this.screenFadeInTimer = 0;
            this.player.x = STAGE1_RING_LEFT + 38;
            this.player.y = Math.round(this.lastLaneHeight * 0.54);
            this.player.facing = 1;
            this.player.state = 'idle';
            this.player.vx = 0;
            this.player.vy = 0;

            for (const e of this.enemies) {
              if (e.isBoss) {
                e.x = STAGE1_RING_RIGHT - 38;
                e.y = Math.round(this.lastLaneHeight * 0.54);
                e.facing = -1;
                e.state = 'idle';
                this.lastActiveEnemy = e;
              }
            }
            this.cutscene = {
              id: 'smokes_gym_intro',
              step: 1,
              speaker: 'UNDER DOG',
              caption: 'ARE YOU READY?',
            };
            this.cutsceneTimer = 0;
            arcadeAudio.playBell();
          } else if (stage.stageNumber === 2 && !this.enteredStoneHandsGym) {
            this.enteredStoneHandsGym = true;
            preloadStageBackground(2, 'arena');
            ensureFighterSpritesLoaded('champ_stone');
            this.cameraX = this.lockedCameraX;
            this.screenFadeAlpha = 1;
            this.screenFadeInTimer = 0;
            this.player.x = STAGE2_RING_LEFT + 44;
            this.player.y = Math.round(this.lastLaneHeight * 0.54);
            this.player.facing = 1;
            this.player.state = 'idle';
            this.player.vx = 0;
            this.player.vy = 0;

            for (const e of this.enemies) {
              if (e.isBoss) {
                e.x = STAGE2_RING_RIGHT - 44;
                e.y = Math.round(this.lastLaneHeight * 0.54);
                e.facing = -1;
                e.state = 'idle';
                this.lastActiveEnemy = e;
              }
            }
            this.cutscene = {
              id: 'stone_hands_gym_intro',
              step: 1,
              speaker: 'UNDER DOG',
              caption: "I'M HERE FOR YOU, STONE HANDS.",
            };
            this.cutsceneTimer = 0;
            arcadeAudio.playBell();
          } else if (stage.stageNumber === 3 && !this.enteredHitmanGym) {
            this.enteredHitmanGym = true;
            this.cameraX = this.lockedCameraX;
            this.screenFadeAlpha = 1;
            this.screenFadeInTimer = 0;
            this.player.x = STAGE3_RING_LEFT + 48;
            this.player.y = Math.round(this.lastLaneHeight * 0.54);
            this.player.facing = 1;
            this.player.state = 'idle';
            this.player.vx = 0;
            this.player.vy = 0;

            for (const e of this.enemies) {
              if (e.isBoss) {
                e.x = STAGE3_RING_RIGHT - 48;
                e.y = Math.round(this.lastLaneHeight * 0.54);
                e.facing = -1;
                e.state = 'idle';
                this.lastActiveEnemy = e;
              }
            }
            this.cutscene = {
              id: 'hitman_gym_intro',
              step: 1,
              speaker: 'HITMAN',
              caption:
                "WHY YOU UP IN HERE, OLD MAN? YOU MAKING A COMEBACK, OLD MAN? COME ON, LET'S DO THIS SO I CAN FINISH MY WORKOUT!",
            };
            this.cutsceneTimer = 0;
            arcadeAudio.playBell();
          } else if (stage.stageNumber === 4 && !this.enteredPopManGym) {
            this.enteredPopManGym = true;
            this.cameraX = this.lockedCameraX;
            this.screenFadeAlpha = 1;
            this.screenFadeInTimer = 0;
            this.player.x = STAGE4_RING_LEFT + 48;
            this.player.y = Math.round(this.lastLaneHeight * 0.54);
            this.player.facing = 1;
            this.player.state = 'idle';
            this.player.vx = 0;
            this.player.vy = 0;

            for (const e of this.enemies) {
              if (e.isBoss) {
                e.x = STAGE4_RING_RIGHT - 48;
                e.y = Math.round(this.lastLaneHeight * 0.54);
                e.facing = -1;
                e.state = 'idle';
                this.lastActiveEnemy = e;
              }
            }
            this.cutscene = {
              id: 'pop_man_gym_intro',
              step: 1,
              speaker: 'UNDER DOG',
              caption: "After I knock you out, I'm screwin' your woman.",
            };
            this.cutsceneTimer = 0;
            arcadeAudio.playBell();
          } else if (stage.stageNumber === 5 && !this.enteredSweetScienceGym) {
            this.enteredSweetScienceGym = true;
            this.cameraX = this.lockedCameraX;
            this.player.x = STAGE5_RING_LEFT + 56;
            this.player.y = Math.round(this.lastLaneHeight * 0.48);
            this.player.facing = 1;
            this.player.state = 'idle';
            this.player.vx = 0;
            this.player.vy = 0;

            for (const e of this.enemies) {
              if (e.isBoss) {
                e.x = STAGE5_RING_RIGHT - 56;
                e.y = Math.round(this.lastLaneHeight * 0.48);
                e.facing = -1;
                e.state = 'idle';
                this.lastActiveEnemy = e;
              }
            }
            this.screenFadeAlpha = 1;
            this.screenFadeInTimer = 0;
            this.cutscene = {
              id: 'sweet_science_gym_intro',
              step: 1,
              speaker: 'SWEET SCIENCE',
              caption: 'Ready to dance, Underdog!',
            };
            this.cutsceneTimer = 0;
            arcadeAudio.playBell();
          } else if (stage.stageNumber === 6 && !this.gypsyKingCutscenePlayed) {
            this.gypsyKingCutscenePlayed = true;
            this.enteredCarnivalTent = true;
            this.cameraX = this.lockedCameraX;
            this.screenFadeAlpha = 1;
            this.screenFadeInTimer = 0;
            this.player.x = STAGE6_RING_LEFT + 56;
            this.player.y = Math.round(this.lastLaneHeight * 0.54);
            this.player.facing = 1;
            this.player.state = 'idle';
            this.player.vx = 0;
            this.player.vy = 0;
            for (const e of this.enemies) {
              if (e.isBoss) {
                e.x = STAGE6_RING_RIGHT - 56;
                e.y = Math.round(this.lastLaneHeight * 0.54);
                e.facing = -1;
                e.state = 'idle';
                this.lastActiveEnemy = e;
              }
            }
            this.cutscene = {
              id: 'gypsy_king_intro',
              step: 1,
              speaker: 'GYPSY KING',
              caption:
                'THIS IS IT! THIS IS THE ONE THAT KNOCKS YOU OUT!',
            };
            this.cutsceneTimer = 0;
            arcadeAudio.playBell();
          } else if (stage.stageNumber === 7 && !this.bigGBackyardCutscenePlayed) {
            this.bigGBackyardCutscenePlayed = true;
            this.bigGSteppedIn = true;
            this.cameraX = this.lockedCameraX;
            this.screenFadeAlpha = 1;
            this.screenFadeInTimer = 0;
            // Position Under Dog and Big G in opposite corners for a pure 1-on-1 backyard prizefight
            this.player.x = STAGE7_BACKYARD_RING_LEFT + 54;
            this.player.y = Math.round(this.lastLaneHeight * 0.54);
            this.player.facing = 1;
            this.player.state = 'idle';
            this.player.vx = 0;
            this.player.vy = 0;

            for (const e of this.enemies) {
              if (e.isBoss) {
                e.x = STAGE7_BACKYARD_RING_RIGHT - 54;
                e.y = Math.round(this.lastLaneHeight * 0.54);
                e.facing = -1;
                e.state = 'idle';
                this.lastActiveEnemy = e;
              }
            }

            this.cutscene = {
              id: 'big_g_backyard_intro',
              step: 1,
              speaker: 'BIG G',
              caption:
                'Big G steps into his backyard ring — pure one-on-one prizefight!',
            };
            this.cutsceneTimer = 0;
            arcadeAudio.playBell();
          } else if (stage.stageNumber === 8 && !this.stage7RingCutscenePlayed) {
            this.stage7RingCutscenePlayed = true;
            this.enteredLouisvilleRing = true;
            this.cameraX = this.lockedCameraX;
            this.screenFadeAlpha = 1;
            this.screenFadeInTimer = 0;
            // Position Under Dog and The Greatest cleanly centered inside the Open-Top Coliseum ring
            this.player.x = STAGE7_RING_LEFT + 66;
            this.player.y = Math.round(this.lastLaneHeight * 0.52);
            this.player.facing = 1;
            this.player.state = 'idle';
            this.player.vx = 0;
            this.player.vy = 0;

            for (const e of this.enemies) {
              e.x = STAGE7_RING_RIGHT - 66;
              e.y = Math.round(this.lastLaneHeight * 0.52);
              e.facing = -1;
              e.state = 'idle';
              this.lastActiveEnemy = e;
            }

            this.cutscene = {
              id: 'greatest_ring_intro',
              step: 1,
              speaker: 'THE GREATEST',
              caption:
                "So you wanted my time. Now you got it, Underdog. And you know what time it is now. It's time for you to get beat like a dog... BY... THE... GREATEST!!!",
            };
            this.cutsceneTimer = 0;
            arcadeAudio.playBell();
          } else if (stage.stageNumber === 9 && !this.champPenthouseCutscenePlayed) {
            this.champPenthouseCutscenePlayed = true;
            this.enteredPenthouseRing = true;
            this.enteredChampRooftop = true;
            this.cameraX = this.lockedCameraX;
            this.screenFadeAlpha = 1;
            this.screenFadeInTimer = 0;
            this.player.x = STAGE8_PENTHOUSE_RING_LEFT + 48;
            this.player.y = Math.round(this.lastLaneHeight * 0.52);
            this.player.facing = 1;
            this.player.state = 'idle';
            this.player.vx = 0;
            this.player.vy = 0;

            for (const e of this.enemies) {
              e.x = STAGE8_PENTHOUSE_RING_RIGHT - 48;
              e.y = Math.round(this.lastLaneHeight * 0.52);
              e.facing = -1;
              e.state = 'idle';
              this.lastActiveEnemy = e;
            }

            this.cutscene = {
              id: 'champ_penthouse_intro',
              step: 1,
              speaker: 'THE CHAMP',
              caption:
                'Look, UnderDog... the whole world wants to see me knock you out. So I, The Champ, will honor you by beating you like the old dog that you are!',
            };
            this.cutsceneTimer = 0;
            arcadeAudio.playBell();
          } else {
            if (stage.stageNumber === 9) {
              this.enteredPenthouseRing = true;
              this.enteredChampRooftop = true;
            }
            this.showAnnouncement(`ROUND 1 · CHAMPION: ${boss.name}`, 2.2);
            arcadeAudio.playBell();
          }
        } else if (wave.enemies.some((e) => e.palette === 'mask_up')) {
          const maskUp = this.enemies.find((e) => e.palette === 'mask_up');
          if (maskUp) {
            this.lastActiveEnemy = maskUp;
          }
          this.showAnnouncement("MASK UP · OUTSIDE SMOKE'S GYM!", 2.5);
          arcadeAudio.playBell();
        } else if (wave.enemies.some((e) => e.palette === 'ghost')) {
          ensureFighterSpritesLoaded('ghost');
          ensureFighterSpritesLoaded('champ_hitman');
          const ghost = this.enemies.find((e) => e.palette === 'ghost');
          if (ghost) {
            this.lastActiveEnemy = ghost;
          }
          if (!this.ghostCutscenePlayed) {
            this.ghostCutscenePlayed = true;
            this.cutscene = {
              id: 'ghost_intro',
              step: 1,
              speaker: 'GHOST',
              caption:
                "All you got is that right hand, Underdog — you ain't got no skills!",
            };
            this.cutsceneTimer = 0;
          } else {
            this.showAnnouncement("GHOST · OUTSIDE HITMAN'S GYM!", 2.5);
          }
          arcadeAudio.playBell();
        } else if (wave.enemies.some((e) => e.palette === 'dragon')) {
          ensureFighterSpritesLoaded('dragon');
          ensureFighterSpritesLoaded('champ_pacman');
          const dragon = this.enemies.find((e) => e.palette === 'dragon');
          if (dragon) {
            this.lastActiveEnemy = dragon;
          }
          if (!this.dragonCutscenePlayed) {
            this.dragonCutscenePlayed = true;
            this.cutscene = {
              id: 'dragon_intro',
              step: 1,
              speaker: 'DRAGON',
              caption: "You've come a long way, old man, just to be knocked out!",
            };
            this.cutsceneTimer = 0;
          } else {
            this.showAnnouncement('DRAGON · GUARDING POP-MAN GYM!', 2.5);
          }
          arcadeAudio.playBell();
        } else if (wave.enemies.some((e) => e.palette === 'twin_guard')) {
          ensureFighterSpritesLoaded('twin_guard');
          ensureFighterSpritesLoaded('champ_sugar');
          const twin = this.enemies.find((e) => e.palette === 'twin_guard');
          if (twin) {
            this.lastActiveEnemy = twin;
          }
          if (!this.rushTwinsCutscenePlayed) {
            this.rushTwinsCutscenePlayed = true;
            this.cutscene = {
              id: 'rush_twins_intro',
              step: 1,
              speaker: 'THE RUSH TWINS',
              caption:
                "This trash thinks he can beat the boss! — He's not getting in.",
            };
            this.cutsceneTimer = 0;
          } else {
            this.showAnnouncement('THE RUSH TWINS · OUTSIDE CLUB SWEET SCIENCE!', 2.8);
          }
          arcadeAudio.playBell();
        } else if (wave.enemies.some((e) => e.palette === 'clown_boxer')) {
          ensureFighterSpritesLoaded('clown_boxer');
          ensureFighterSpritesLoaded('champ_gypsy');
          const clownBoxer = this.enemies.find((e) => e.palette === 'clown_boxer');
          if (clownBoxer) {
            this.lastActiveEnemy = clownBoxer;
          }
          if (!this.clownBoxerCutscenePlayed) {
            this.clownBoxerCutscenePlayed = true;
            this.cutscene = {
              id: 'clown_boxer_intro',
              step: 1,
              speaker: 'CLOWN BOXER',
              caption: 'HA HA HA!',
            };
            this.cutsceneTimer = 0;
          } else {
            this.showAnnouncement('CLOWN BOXER · OUTSIDE THE BIG-TOP TENT!', 2.5);
          }
          arcadeAudio.playBell();
        } else if (wave.enemies.some((e) => e.palette === 'coach')) {
          const coach = this.enemies.find((e) => e.palette === 'coach');
          if (coach) {
            this.lastActiveEnemy = coach;
          }
          this.showAnnouncement('COACH · OUTSIDE THE COLISEUM!', 2.5);
          arcadeAudio.playBell();
        } else if (wave.enemies.some((e) => e.palette === 'white_tiger')) {
          const wt = this.enemies.find((e) => e.palette === 'white_tiger');
          if (wt) {
            this.lastActiveEnemy = wt;
          }
          if (!this.whiteTigerCutscenePlayed) {
            this.whiteTigerCutscenePlayed = true;
            this.cutscene = {
              id: 'white_tiger_intro',
              step: 1,
              speaker: 'THE CHAMP',
              caption:
                'I really was looking forward to fighting you, but my tiger is hungry.',
            };
            this.cutsceneTimer = 0;
          } else {
            this.showAnnouncement("WHITE TIGER · CHAMP'S HALLWAY!", 2.5);
          }
          arcadeAudio.playBell();
        }
      }

      const hasPendingForWave = this.pendingWaveSpawns.some(
        (q) => q.waveIndex === wIdx
      );
      if (
        wave.spawned &&
        !wave.cleared &&
        this.enemies.length === 0 &&
        !hasPendingForWave
      ) {
        wave.cleared = true;
        const isBossWave = wave.enemies.some((e) => e.isBoss);
        const isSubBossWave =
          !isBossWave &&
          wave.enemies.some((e) => this.isSubBossPalette(e.palette));
        if (isSubBossWave) {
          const wasTwinWave = wave.enemies.some((e) => e.palette === 'twin_guard');
          if (this.mode === 'STORY') {
            const defeatedSubPalettes = new Set<FighterPaletteId>();
            for (const enemySpec of wave.enemies) {
              if (this.isSubBossPalette(enemySpec.palette)) {
                defeatedSubPalettes.add(enemySpec.palette);
              }
            }
            for (const subPalette of defeatedSubPalettes) {
              this.onSubBossDefeated?.(stage.stageNumber, subPalette);
            }
          }
          this.player.state = 'victory';
          this.player.animTimer = 0;
          this.player.vx = 0;
          this.player.vy = 0;
          arcadeAudio.playBell();
          this.showAnnouncement(
            wasTwinWave ? 'RUSH TWINS DEFEATED!' : 'SUB-BOSS DEFEATED!',
            2.8
          );
          this.beginPostFightTransition('sub_boss_next');
        } else if (!isBackyardBossWave && !isBossWave) {
          this.lockedCameraX = null;
        }
      }
    }

    const allCleared = stage.waves.every((w) => w.cleared);
    const hasBossWave = stage.waves.some((w) =>
      w.enemies.some((e) => e.isBoss)
    );
    if (
      allCleared &&
      this.enemies.length === 0 &&
      this.pendingWaveSpawns.length === 0 &&
      !this.stageTransitionQueued &&
      (hasBossWave ||
        (isSuburbanBackyardStage && this.bigGBackyardCutscenePlayed) ||
        this.player.x >= stage.length - 85)
    ) {
      this.stageTransitionQueued = true;
      this.player.state = 'victory';
      this.player.animTimer = 0;
      this.player.vx = 0;
      this.player.vy = 0;
      arcadeAudio.playBell();
      this.score += 1000 * stage.stageNumber;
      if (isChampionPaletteId(stage.championPalette)) {
        if (stage.championPalette === 'champ_hitman' && !this.bodyBlastUnlocked) {
          this.bodyBlastUnlocked = true;
          this.showAnnouncement('HOOK COMBO UNLOCKED!', 3.6);
          this.spawnFloatingText(
            this.player.x,
            this.player.y,
            56,
            'HOOK COMBO UNLOCKED!',
            '#fb923c'
          );
          arcadeAudio.playSpecial();
        }
        this.onChampionDefeated?.(stage.stageNumber, stage.championPalette);
      }
      this.beginPostFightTransition(
        this.stageIndex >= this.stages.length - 1 ? 'victory' : 'stage_clear'
      );
    }
  }

  private updateEnemies(dt: number, metrics: ViewportMetrics): void {
    const p = this.player;
    const isChamp = this.difficulty === 'CHAMPION';
    const isContender = this.difficulty === 'CONTENDER';
    const isSubwayStage = this.stages[this.stageIndex]?.stageNumber === 9;

    // In Round 7's backyard fight, Big G hangs back watching until only 3 other men are left
    const bigGBoss = this.enemies.find(
      (e) => e.palette === 'street_red' && e.isBoss
    );
    if (bigGBoss && this.mode === 'STORY' && !this.bigGSteppedIn) {
      const otherMenLeft = this.enemies.filter((e) => e.id !== bigGBoss.id).length;
      if (otherMenLeft <= 3) {
        this.bigGSteppedIn = true;
        this.showAnnouncement('BIG G STEPS INTO THE FIGHT!', 2.2);
        arcadeAudio.playBell();
      }
    }
    const bigGHangingBackId =
      bigGBoss && this.mode === 'STORY' && !this.bigGSteppedIn
        ? bigGBoss.id
        : null;

    // Crowd engagement rules:
    // - Monkeys & Dogs (Alley Dog, Rottweiler, Yard Scrappy) ALWAYS chase and pursue Under Dog!
    // - Regular human street fighters: at most 3 attack at a time on Rookie/Contender,
    //   and 4-5 attack at a time on Champion mode. The rest wait on the outsides of the screen;
    //   when Under Dog runs or slips toward waiting fighters, the closest ones dynamically engage
    //   and the furthest fighter drops back to wait!
    const isMonkeyPalette = (pal: FighterPaletteId) =>
      pal === 'monkey_red' || pal === 'monkey_blue' || pal === 'monkey_gold';
    const isChasingDogPalette = (pal: FighterPaletteId) =>
      pal === 'alley_dog' || pal === 'rottweiler' || pal === 'brawler_alley';
    const isAlwaysPursuingPalette = (pal: FighterPaletteId) =>
      isMonkeyPalette(pal) || isChasingDogPalette(pal);

    const standingEnemies = this.enemies.filter(
      (e) => e.state !== 'knockdown' && e.id !== bigGHangingBackId
    );
    const standingHumanEnemies = standingEnemies.filter(
      (e) => !isAlwaysPursuingPalette(e.palette)
    );
    const maxActiveHumanAttackers = isChamp
      ? standingHumanEnemies.length >= 5
        ? 5
        : 4
      : 3;

    const engagedIds = new Set<string>();
    let engagedHumans = 0;
    let engagedClowns = 0;

    // 1. All Monkeys, Dogs (incl. Yard Scrappy), and The Champ ALWAYS pursue relentlessly!
    for (const e of standingEnemies) {
      if (e.palette === 'champ_champ' || isAlwaysPursuingPalette(e.palette)) {
        engagedIds.add(e.id);
      }
    }

    // 2. Sort remaining human fighters strictly by live proximity to Under Dog so running/slipping
    //    toward outer fighters immediately wakes them up and pushes the furthest one to hold back!
    const tryEngageHuman = (e: Fighter): boolean => {
      if (engagedIds.has(e.id) || engagedHumans >= maxActiveHumanAttackers) {
        return false;
      }
      if (e.palette === 'clown_trike' && engagedClowns >= 1) return false;
      engagedIds.add(e.id);
      engagedHumans++;
      if (e.palette === 'clown_trike') engagedClowns++;
      return true;
    };

    // Let humans who are already mid-swing finish cleanly while counting against the active cap
    for (const e of standingHumanEnemies) {
      if (e.state === 'attack' || e.state === 'dodge') {
        tryEngageHuman(e);
      }
    }

    const humanCandidates = standingHumanEnemies
      .filter((e) => !engagedIds.has(e.id))
      .sort((a, b) => {
        const distA =
          Math.hypot(p.x - a.x, (p.y - a.y) * 1.35) - (a.isBoss ? 22 : 0);
        const distB =
          Math.hypot(p.x - b.x, (p.y - b.y) * 1.35) - (b.isBoss ? 22 : 0);
        return distA - distB;
      });
    for (const c of humanCandidates) {
      if (engagedHumans >= maxActiveHumanAttackers) break;
      tryEngageHuman(c);
    }

    const waitingRankById = new Map<string, number>();
    let waitRank = 0;
    for (const e of this.enemies) {
      if (
        !engagedIds.has(e.id) &&
        e.state !== 'knockdown' &&
        e.id !== bigGHangingBackId
      ) {
        waitingRankById.set(e.id, waitRank++);
      }
    }

    const duelOpp = this.getDuelOpponent();
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      const isDuelOpponent = duelOpp !== null && e.id === duelOpp.id;
      const isTheChamp = e.palette === 'champ_champ';
      const isHitman = e.palette === 'champ_hitman';
      const isBigGEnemy = e.palette === 'street_red';
      const isEliteStreetBoxer =
        e.palette === 'street_yellow' || e.palette === 'street_purple';
      const isAlleyScrappy = e.palette === 'brawler_alley';
      const isClownBoxer = e.palette === 'clown_boxer';
      const isDragon = e.palette === 'dragon';
      const isGhost = e.palette === 'ghost';
      const isMaskUp = e.palette === 'mask_up';
      const isCoach = e.palette === 'coach';
      const isWhiteTiger = e.palette === 'white_tiger';
      const isTwinGuard = e.palette === 'twin_guard';
      const isPopMan = e.palette === 'champ_pacman';
      const isJoe = e.palette === 'champ_joe';
      const isStone = e.palette === 'champ_stone';
      const isSweetScience = e.palette === 'champ_sugar';
      const isGypsy = e.palette === 'champ_gypsy';
      const isGreatest = e.palette === 'champ_greatest';
      const isMonkey =
        e.palette === 'monkey_red' ||
        e.palette === 'monkey_blue' ||
        e.palette === 'monkey_gold';
      e.animTimer += dt;
      if (e.invulnTimer > 0) e.invulnTimer -= dt;
      if (e.flashTimer > 0) e.flashTimer -= dt;
      this.tickDizzyState(e, dt);
      if (e.state !== 'attack' && ((e.jabSetupLeft ?? 0) > 0 || e.jabSetupFinisher)) {
        e.jabSetupLeft = 0;
        e.jabSetupFinisher = null;
      }
      if (
        e.isBoss &&
        !e.koHuntTellShown &&
        e.state !== 'knockdown' &&
        e.state !== 'victory' &&
        e.hp > 0 &&
        e.hp <= e.maxHp * 0.35
      ) {
        e.koHuntTellShown = true;
        arcadeAudio.playPowerReady();
        this.spawnImpactParticles(e.x, e.y, 28, '#facc15', 10, 'spark');
        this.spawnImpactParticles(e.x, e.y, 24, '#ef4444', 8, 'sweat');
        this.spawnFloatingText(e.x, e.y, 60, 'LOCKED IN!', '#facc15');
      }
      if (e.aiRetreatTimer > 0) e.aiRetreatTimer = Math.max(0, e.aiRetreatTimer - dt);
      if (isGypsy && (e.gypsyCelebrateTimer ?? 0) > 0) {
        e.gypsyCelebrateTimer = Math.max(0, (e.gypsyCelebrateTimer ?? 0) - dt);
      }
      if (isHitman && e.state !== 'knockdown' && e.state !== 'hit') {
        // Avoid being hit to recover up to 15% of max HP total
        e.hitmanNoHitTimer = (e.hitmanNoHitTimer ?? 0) + dt;
        const regenLeft = e.hitmanRegenRemaining ?? 0;
        if (e.hitmanNoHitTimer >= 1.6 && e.hp < e.maxHp && regenLeft > 0) {
          const carry = (e.hitmanRegenCarry ?? 0) + e.maxHp * 0.032 * dt;
          const whole = Math.floor(carry);
          e.hitmanRegenCarry = carry - whole;
          if (whole > 0) {
            const heal = Math.min(whole, regenLeft, e.maxHp - e.hp);
            if (heal > 0) {
              e.hp = Math.min(e.maxHp, e.hp + heal);
              e.hitmanRegenRemaining = Math.max(0, regenLeft - heal);
              if (Math.random() < 0.35) {
                this.spawnImpactParticles(e.x, e.y, 26, '#4ade80', 2, 'spark');
              }
            }
          }
        }
      }
      if ((e.lightHitComboDecayTimer ?? 0) > 0) {
        e.lightHitComboDecayTimer = Math.max(
          0,
          (e.lightHitComboDecayTimer ?? 0) - dt
        );
        if (e.lightHitComboDecayTimer <= 0) {
          e.lightHitComboCount = 0;
        }
      }
      if (isBigGEnemy) {
        e.stamina = e.maxStamina;
        if ((e.bigGUppercutLockTimer ?? 0) > 0) {
          e.bigGUppercutLockTimer = Math.max(
            0,
            (e.bigGUppercutLockTimer ?? 0) - dt
          );
        }
        if ((e.bigGUppercutDecayTimer ?? 0) > 0) {
          e.bigGUppercutDecayTimer = Math.max(
            0,
            (e.bigGUppercutDecayTimer ?? 0) - dt
          );
          if (e.bigGUppercutDecayTimer <= 0) {
            e.bigGUppercutHits = 0;
          }
        }
        if ((e.bigGGuardBrokenTimer ?? 0) > 0) {
          e.bigGGuardBrokenTimer = Math.max(
            0,
            (e.bigGGuardBrokenTimer ?? 0) - dt
          );
          // If the player doesn't follow up with another punch in time, Big G's Iron Defense snaps right back into play!
          if (
            e.bigGGuardBrokenTimer <= 0 &&
            e.hp > 0 &&
            (e.dizzyTimer ?? 0) <= 0 &&
            e.state !== 'knockdown' &&
            e.state !== 'attack'
          ) {
            e.state = 'guard';
            e.attackKind = null;
            e.stateTimer = 1.45;
            e.aiCooldown = 0.06;
            e.vx = 0;
            arcadeAudio.playBlock();
            this.spawnFloatingText(e.x, e.y, 48, 'DEFENSE BACK UP!', '#fca5a5');
          }
        }
      }

      if (
        e.id === bigGHangingBackId &&
        e.state !== 'knockdown' &&
        e.state !== 'hit'
      ) {
        const holdX = STAGE7_BACKYARD_RING_RIGHT - 48;
        const holdY = Math.max(
          14,
          Math.min(
            metrics.laneHeight - 10,
            Math.round(metrics.laneHeight * 0.5) + Math.sin(e.animTimer * 1.6) * 12
          )
        );
        const diffX = holdX - e.x;
        const diffY = holdY - e.y;
        if (Math.abs(diffX) > 2) {
          e.x += Math.sign(diffX) * Math.min(Math.abs(diffX), 42 * dt);
        }
        if (Math.abs(diffY) > 2) {
          e.y += Math.sign(diffY) * Math.min(Math.abs(diffY), 32 * dt);
        }
        e.facing = p.x >= e.x ? 1 : -1;
        e.state = Math.abs(p.x - e.x) < 95 ? 'guard' : 'idle';
        e.stateTimer = 0.5;
        this.clampEnemyBounds(e, metrics);
        continue;
      }

      if (e.z > 0 || e.vz !== 0) {
        e.z += e.vz * dt;
        e.vz -= 520 * dt;
        if (e.z <= 0) {
          e.z = 0;
          e.vz = 0;
          e.vx = 0;
          if (
            e.state === 'knockdown' &&
            !this.isBoutFight() &&
            (e.palette === 'street_yellow' ||
              e.palette === 'street_purple' ||
              e.palette === 'street_black')
          ) {
            // Ensure street boxers visibly hit and lie flat on the ground before kneeling up or fading out on KO
            e.stateTimer = Math.max(e.stateTimer, e.hp <= 0 ? 0.62 : 0.92);
          }
          this.spawnImpactParticles(e.x, e.y, 2, '#94a3b8', 6, 'dust');
        }
      }

      if (e.state === 'victory') {
        e.vx = 0;
        e.vy = 0;
        continue;
      }

      if (
        (this.gameOverTriggered || this.postFightAction !== null) &&
        e.state !== 'knockdown'
      ) {
        e.state = 'idle';
        e.attackKind = null;
        e.vx = 0;
        e.vy = 0;
        this.clampEnemyBounds(e, metrics);
        continue;
      }

      if (e.state === 'knockdown') {
        e.x += e.vx * dt;
        e.vx *= Math.pow(0.05, dt);
        e.stateTimer -= dt;
        if (e.hp <= 0 && e.z === 0 && this.isBoutFight()) {
          if (
            this.postFightAction !== null ||
            this.stageTransitionQueued ||
            this.gameOverTriggered
          ) {
            e.vx = 0;
            e.vy = 0;
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (e.stateTimer <= 0.35) {
            this.handleBoutKnockout('enemy', metrics);
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }
        if (e.stateTimer <= 0 && e.z === 0) {
          if (e.hp <= 0) {
            if (e.knockdownsLeft > 0) {
              e.knockdownsLeft--;
              e.hp = Math.round(e.maxHp * (isChamp ? 0.52 : isContender ? 0.48 : 0.4));
              e.state = 'idle';
              e.invulnTimer = 0.8;
              e.dizzyTimer = 0;
              e.dizzyCooldown = 4.0;
              this.showAnnouncement(`${e.name} BEAT THE COUNT!`, 1.6);
              arcadeAudio.playBell();
            } else {
              this.spawnImpactParticles(e.x, e.y, 14, '#e2e8f0', 12, 'dust');
              const isSuburbanDrop =
                e.palette === 'suburban_polo' ||
                e.palette === 'suburban_plaid' ||
                e.palette === 'suburban_grill';
              const lowHp = p.hp < p.maxHp * 0.65;
              const maxWaterDrops = isSubwayStage
                ? isChamp
                  ? 9
                  : isContender
                  ? 10
                  : 99
                : isChamp
                ? 5
                : isContender
                ? 7
                : 99;
              const maxTapeDrops = isSubwayStage
                ? isChamp
                  ? 5
                  : isContender
                  ? 4
                  : 3
                : isChamp
                ? 3
                : isContender
                ? 3
                : 2;
              const lowStamina = p.stamina < p.maxStamina * 0.6;
              const tapeDropChance = isSuburbanDrop
                ? isChamp || isContender
                  ? lowStamina
                    ? 0.14
                    : 0.05
                  : 0.08
                : isChamp
                ? lowStamina
                  ? isSubwayStage
                    ? 0.42
                    : 0.28
                  : isSubwayStage
                  ? 0.2
                  : 0.1
                : isContender
                ? lowStamina
                  ? isSubwayStage
                    ? 0.4
                    : 0.26
                  : isSubwayStage
                  ? 0.18
                  : 0.1
                : lowStamina
                ? 0.22
                : 0.08;
              const dropChance = isSuburbanDrop
                ? isChamp
                  ? lowHp
                    ? 0.16
                    : 0.08
                  : isContender
                  ? lowHp
                    ? 0.22
                    : 0.1
                  : lowHp
                  ? 0.28
                  : 0.12
                : isChamp
                ? lowHp
                  ? isSubwayStage
                    ? 0.56
                    : 0.42
                  : isSubwayStage
                  ? 0.34
                  : 0.24
                : isContender
                ? lowHp
                  ? isSubwayStage
                    ? 0.64
                    : 0.54
                  : isSubwayStage
                  ? 0.42
                  : 0.32
                : lowHp
                ? 0.85
                : 0.62;
              if (
                this.tapeDropsThisRound < maxTapeDrops &&
                Math.random() < tapeDropChance
              ) {
                this.tapeDropsThisRound++;
                this.props.push({
                  id: `p${this.nextId++}`,
                  kind: 'tape',
                  x: e.x,
                  y: e.y,
                  hp: 1,
                  bobOffset: Math.random() * 4,
                });
              } else if (
                this.waterDropsThisStage < maxWaterDrops &&
                (e.isBoss || Math.random() < dropChance)
              ) {
                this.waterDropsThisStage++;
                this.props.push({
                  id: `p${this.nextId++}`,
                  kind: 'powerbar',
                  x: e.x,
                  y: e.y,
                  hp: 1,
                  bobOffset: Math.random() * 4,
                });
              }
              this.enemies.splice(i, 1);
              this.score += e.isBoss ? 1500 : 250;
              if (
                this.mode === 'STORY' &&
                e.isBoss &&
                isChampionPaletteId(e.palette)
              ) {
                if (e.palette === 'champ_hitman' && !this.bodyBlastUnlocked) {
                  this.bodyBlastUnlocked = true;
                  this.showAnnouncement('HOOK COMBO UNLOCKED!', 3.6);
                  this.spawnFloatingText(
                    this.player.x,
                    this.player.y,
                    56,
                    'HOOK COMBO UNLOCKED!',
                    '#fb923c'
                  );
                  arcadeAudio.playSpecial();
                }
                this.onChampionDefeated?.(
                  this.stages[this.stageIndex].stageNumber,
                  e.palette
                );
              }
              continue;
            }
          } else {
            // Clean knockdown wake-up: reset combo counters, grant brief wake-up invulnerability,
            // and let fighters immediately guard or dodge if Under Dog is pressuring them on stand-up!
            e.heroHookComboCount = 0;
            e.lightHitComboCount = 0;
            e.lightHitComboDecayTimer = 0;
            e.aiCooldown = 0;
            e.facing = p.x >= e.x ? 1 : -1;
            const isNamedBossOrChamp = e.isBoss || isChampionPaletteId(e.palette);
            e.invulnTimer = isNamedBossOrChamp ? 0.62 : 0.52;
            const playerPressuringWakeup =
              Math.abs(p.x - e.x) <= 84 && Math.abs(p.y - e.y) <= 34;
            if (playerPressuringWakeup) {
              const isAgileWakeup =
                isGreatest ||
                isGypsy ||
                isSweetScience ||
                isPopMan ||
                isJoe ||
                isGhost ||
                isWhiteTiger ||
                isClownBoxer ||
                isCoach ||
                isMonkey;
              const wakeDodgeProb = isBigGEnemy ? 0 : isAgileWakeup ? 0.55 : 0.3;
              if (Math.random() < wakeDodgeProb) {
                e.state = 'dodge';
                e.attackKind = null;
                e.animTimer = 0;
                e.stateTimer = 0.24;
                e.vx = -e.facing * 125;
                e.vy = (e.y >= p.y ? 1 : -1) * 58;
                arcadeAudio.playWhoosh();
                this.spawnImpactParticles(e.x, e.y, 10, '#e2e8f0', 6, 'dust');
              } else {
                e.state = 'guard';
                e.attackKind = null;
                e.animTimer = 0;
                e.stateTimer = isNamedBossOrChamp ? 0.42 : 0.36;
                e.vx = 0;
                e.vy = 0;
                e.hitmanPostBlockAction = 'counter';
              }
            } else {
              e.state = 'idle';
            }
          }
        }
        this.clampEnemyBounds(e, metrics);
        continue;
      }

      if (e.state === 'hit') {
        e.parryRecoilTimer = 0;
      } else if ((e.parryRecoilTimer ?? 0) > 0) {
        e.parryRecoilTimer = Math.max(0, (e.parryRecoilTimer ?? 0) - dt);
        e.state = 'idle';
        e.attackKind = null;
        e.x += e.vx * dt;
        e.vx *= Math.pow(0.03, dt);
        this.clampEnemyBounds(e, metrics);
        continue;
      }

      if (e.state === 'hit') {
        e.x += e.vx * dt;
        e.vx *= Math.pow(0.03, dt);
        e.stateTimer -= dt;
        if (e.stateTimer <= 0) {
          e.state = 'idle';
          if ((e.dizzyTimer ?? 0) > 0) {
            e.aiCooldown = 0.25;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
          } else if (isHitman) {
            // Tough Detroit Hitman immediately clamps his forward-walking guard back up after getting tagged, or takes a crisp short step before countering!
            e.aiCooldown = isChamp ? 0.06 : isContender ? 0.1 : 0.14;
            if (Math.random() < (isChamp ? 0.66 : isContender ? 0.58 : 0.46)) {
              e.state = 'guard';
              e.stateTimer = isChamp ? 0.48 : isContender ? 0.54 : 0.58;
              e.hitmanPostBlockAction = 'counter';
            } else {
              e.aiRetreatTimer = Math.max(
                e.aiRetreatTimer,
                isChamp ? 0.28 : isContender ? 0.34 : 0.4
              );
              e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            }
          } else if (isPopMan) {
            // Defensive up close -> slip-dodge or tight guard into explosive counter, then bounce back to Pop Punch distance!
            e.aiCooldown = isChamp ? 0.05 : isContender ? 0.08 : 0.12;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            const closeRoll = Math.random();
            if (Math.abs(p.x - e.x) <= 58 && closeRoll < (isChamp ? 0.52 : isContender ? 0.44 : 0.34)) {
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'dodge';
              e.animTimer = 0;
              e.stateTimer = 0.19;
              e.invulnTimer = 0.26;
              e.comboStep = 5;
              e.vx = -e.facing * 98;
              e.vy = e.aiStrafeDir * 44;
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x, e.y, 12, '#38bdf8', 6, 'dust');
            } else if (Math.abs(p.x - e.x) <= 58 && closeRoll < (isChamp ? 0.78 : isContender ? 0.68 : 0.54)) {
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'guard';
              e.stateTimer = isChamp ? 0.34 : isContender ? 0.38 : 0.44;
              e.hitmanPostBlockAction = 'counter';
            } else {
              e.aiRetreatTimer = Math.max(e.aiRetreatTimer, isChamp ? 0.38 : isContender ? 0.44 : 0.52);
            }
          } else if (isGhost) {
            // Hard to hit: immediately bolts away running fast after taking a single hit!
            e.aiCooldown = isChamp ? 0.1 : 0.14;
            e.aiRetreatTimer = Math.max(
              e.aiRetreatTimer,
              isChamp ? 0.92 : isContender ? 1.05 : 1.18
            );
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
          } else if (isClownBoxer) {
            e.aiCooldown = isChamp ? 0.1 : 0.16;
            // Quickly pedal away to reset range after taking a hit
            e.aiRetreatTimer = Math.max(e.aiRetreatTimer, isChamp ? 0.62 : 0.74);
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
          } else if (isDragon) {
            // Slick defensive heavyweight: immediately slip-angle away or lock into a tight counter-guard after taking a hit!
            e.aiCooldown = isChamp ? 0.08 : isContender ? 0.12 : 0.16;
            const dragonHitRoll = Math.random();
            if (dragonHitRoll < (isChamp ? 0.48 : isContender ? 0.42 : 0.34)) {
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'dodge';
              e.animTimer = 0;
              e.stateTimer = 0.2;
              e.invulnTimer = 0.26;
              e.comboStep = 1;
              e.vx = -e.facing * 124;
              e.vy = (p.y >= e.y ? -1 : 1) * 76;
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x, e.y, 10, '#38bdf8', 6, 'dust');
            } else if (dragonHitRoll < (isChamp ? 0.84 : isContender ? 0.76 : 0.64)) {
              e.state = 'guard';
              e.stateTimer = isChamp ? 0.4 : isContender ? 0.46 : 0.52;
              e.hitmanPostBlockAction = 'counter';
            } else {
              e.aiRetreatTimer = Math.max(e.aiRetreatTimer, isChamp ? 0.42 : 0.52);
              e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            }
          } else if (isGreatest) {
            // After taking a hit, almost immediately shuffle out to sweet-spot range (or counter-shuffle) so he can't be trapped in combos!
            e.greatestStingChainLeft = 0;
            e.greatestFinisherQueued = false;
            e.aiCooldown = isChamp ? 0.05 : isContender ? 0.08 : 0.12;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            if (Math.random() < (isChamp ? 0.9 : isContender ? 0.84 : 0.76)) {
              const counterShuffle = Math.abs(p.x - e.x) <= 78 && Math.random() < 0.48;
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'dodge';
              e.greatestPhase = counterShuffle ? 'close_shuffle' : 'retreat_shuffle';
              e.animTimer = 0;
              e.stateTimer = counterShuffle
                ? isChamp
                  ? 0.2
                  : isContender
                  ? 0.24
                  : 0.28
                : isChamp
                ? 0.28
                : isContender
                ? 0.32
                : 0.36;
              e.comboStep = counterShuffle ? 1 : 0;
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x, e.y, 4, '#f8fafc', 7, 'dust');
            } else {
              e.greatestPhase = 'roam_flurry';
              e.greatestRoamTimer = isChamp ? 0.18 : isContender ? 0.24 : 0.3;
            }
          } else if (isGypsy) {
            // Immediately break out after getting tagged: crisp short slide-back right out of punching range -> rapid counter!
            e.aiCooldown = isChamp ? 0.05 : isContender ? 0.09 : 0.13;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            if (Math.random() < (isChamp ? 0.84 : isContender ? 0.76 : 0.68)) {
              const curDist = Math.abs(p.x - e.x);
              const isShortSlide = curDist >= 42 || Math.random() < 0.65;
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'dodge';
              e.animTimer = 0;
              e.stateTimer = isShortSlide ? 0.15 : 0.22;
              e.invulnTimer = isShortSlide ? 0.21 : 0.27;
              e.comboStep = 1;
              e.vx = -e.facing * (isShortSlide ? (curDist >= 54 ? 120 : 170) : 265);
              e.vy = 0;
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x + e.facing * 10, e.y, 6, '#f8fafc', 7, 'dust');
            } else {
              e.aiRetreatTimer = Math.max(
                e.aiRetreatTimer,
                isChamp ? 0.42 : isContender ? 0.5 : 0.58
              );
            }
          } else if (isSweetScience) {
            // Slick technician escape after getting tagged: slip laterally out of combos and load a knockdown Hook Counter!
            e.aiCooldown = isChamp ? 0.05 : isContender ? 0.09 : 0.13;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            if (Math.random() < (isChamp ? 0.82 : isContender ? 0.74 : 0.66)) {
              const curDist = Math.abs(p.x - e.x);
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'dodge';
              e.animTimer = 0;
              e.stateTimer = 0.18;
              e.invulnTimer = 0.24;
              e.comboStep = 2;
              e.vx = -e.facing * (curDist >= 52 ? 132 : 184);
              e.vy = e.aiStrafeDir * 82;
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x, e.y, 14, '#a855f7', 7, 'spark');
            } else {
              e.aiRetreatTimer = Math.max(
                e.aiRetreatTimer,
                isChamp ? 0.44 : isContender ? 0.52 : 0.6
              );
            }
          } else if (isJoe) {
            // Smokin' Joe shakes off a clean shot and bobs/weaves or shells up so he can't be stun-locked by hook spam alone!
            e.aiCooldown = isChamp ? 0.06 : isContender ? 0.1 : 0.16;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            const postHitRoll = Math.random();
            const slipCut = isChamp ? 0.46 : isContender ? 0.42 : 0.3;
            const guardCut = slipCut + (isChamp ? 0.22 : isContender ? 0.22 : 0.2);
            if (postHitRoll < slipCut) {
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'dodge';
              e.joeThreeHitActive = false;
              e.animTimer = 0;
              e.stateTimer = isChamp ? 0.2 : isContender ? 0.22 : 0.25;
              e.invulnTimer = isChamp ? 0.25 : isContender ? 0.27 : 0.28;
              e.vx = e.facing * 84;
              e.vy = e.aiStrafeDir * 48;
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x, e.y, 12, '#4ade80', 6, 'dust');
            } else if (postHitRoll < guardCut) {
              e.state = 'guard';
              e.stateTimer = isChamp ? 0.3 : isContender ? 0.36 : 0.42;
            }
          } else if (isStone) {
            // Defensive technician: right after getting tagged, snap his Stone Guard back up or slip inside for a counter!
            e.aiCooldown = isChamp ? 0.07 : isContender ? 0.1 : 0.15;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            const stonePostHit = Math.random();
            const stoneGuardCut = isChamp ? 0.62 : isContender ? 0.56 : 0.48;
            const stoneSlipCut = stoneGuardCut + (isChamp ? 0.24 : isContender ? 0.2 : 0.16);
            if (stonePostHit < stoneGuardCut) {
              e.state = 'guard';
              e.stateTimer = isChamp ? 0.42 : isContender ? 0.48 : 0.54;
              e.hitmanPostBlockAction = 'counter';
            } else if (stonePostHit < stoneSlipCut) {
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'dodge';
              e.animTimer = 0;
              e.stateTimer = 0.2;
              e.invulnTimer = 0.26;
              e.comboStep = 1;
              e.vx = e.facing * 105;
              e.vy = e.aiStrafeDir * 24;
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x, e.y, 10, '#fb923c', 6, 'dust');
            }
          } else if (isEliteStreetBoxer) {
            // Street Brawlers (Yellow & Purple): stay open enough after getting tagged so jabs, hooks, and uppercuts combo cleanly!
            e.aiCooldown = isChamp ? 0.08 : isContender ? 0.12 : 0.16;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            if (Math.random() < (isChamp ? 0.24 : isContender ? 0.18 : 0.12)) {
              e.state = 'guard';
              e.stateTimer = isChamp ? 0.26 : 0.3;
            }
          } else if (isTheChamp) {
            // The Champ shakes off a clean hit and snaps straight into his championship high guard or golden slip-counter!
            e.aiCooldown = isChamp ? 0.05 : isContender ? 0.08 : 0.12;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            const champPostHit = Math.random();
            if (champPostHit < (isChamp ? 0.44 : isContender ? 0.36 : 0.22)) {
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'dodge';
              e.animTimer = 0;
              e.stateTimer = 0.22;
              e.invulnTimer = 0.28;
              e.comboStep = 3;
              e.vx = e.facing * 116;
              e.vy = e.aiStrafeDir * 54;
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x, e.y, 12, '#facc15', 7, 'dust');
            } else if (champPostHit < (isChamp ? 0.84 : isContender ? 0.76 : 0.58)) {
              e.state = 'guard';
              e.stateTimer = isChamp ? 0.42 : isContender ? 0.48 : 0.52;
            }
          } else if (isCoach) {
            // Coach refuses to sit still after getting tagged — immediately swirl-shuffles out on an angle or snaps his tight guard up to counter!
            e.aiCooldown = isChamp ? 0.05 : isContender ? 0.07 : 0.13;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            const coachEscapeRoll = Math.random();
            const coachShuffleProb = isChamp ? 0.56 : isContender ? 0.5 : 0.3;
            const coachGuardProb = isChamp ? 0.82 : isContender ? 0.76 : 0.52;
            if (coachEscapeRoll < coachShuffleProb) {
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'dodge';
              e.greatestPhase =
                Math.random() < (isChamp ? 0.58 : isContender ? 0.52 : 0.35)
                  ? 'close_shuffle'
                  : 'retreat_shuffle';
              e.animTimer = 0;
              e.hasHitThisSwing = false;
              e.stateTimer =
                e.greatestPhase === 'close_shuffle'
                  ? isChamp
                    ? 0.2
                    : isContender
                    ? 0.22
                    : 0.26
                  : isChamp
                  ? 0.32
                  : isContender
                  ? 0.35
                  : 0.38;
              e.invulnTimer = 0.29;
              e.comboStep = e.greatestPhase === 'close_shuffle' ? 1 : 0;
              e.vx = 0;
              e.vy = 0;
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x, e.y, 6, '#fde047', 7, 'dust');
            } else if (coachEscapeRoll < coachGuardProb) {
              e.state = 'guard';
              e.stateTimer = isChamp ? 0.36 : isContender ? 0.42 : 0.48;
              e.hitmanPostBlockAction =
                Math.random() < 0.48 ? 'dodge_counter' : 'counter';
            }
          } else if (isMaskUp || isWhiteTiger || isMonkey) {
            // Sub-bosses refuse to get stun-locked in place — immediately snap their guard up or slip out to reset!
            e.aiCooldown = isChamp ? 0.07 : isContender ? 0.11 : 0.16;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            const subEscapeProb = isChamp ? 0.72 : isContender ? 0.62 : 0.42;
            if (Math.random() < subEscapeProb) {
              if (
                (isWhiteTiger || isMonkey || isMaskUp) &&
                Math.random() < (isMaskUp ? 0.78 : 0.52)
              ) {
                if (isMaskUp) {
                  this.startMaskUpPhantomSlide(e, p, metrics, Math.random() < 0.35);
                } else {
                  e.facing = p.x >= e.x ? 1 : -1;
                  e.state = 'dodge';
                  e.animTimer = 0;
                  e.hasHitThisSwing = false;
                  e.stateTimer = 0.2;
                  e.invulnTimer = 0.26;
                  if (isWhiteTiger) e.comboStep = 4;
                  e.vx = (isWhiteTiger ? e.facing : -e.facing) * 124;
                  e.vy = e.aiStrafeDir * 56;
                  arcadeAudio.playWhoosh();
                  this.spawnImpactParticles(
                    e.x,
                    e.y,
                    10,
                    '#e2e8f0',
                    6,
                    'dust'
                  );
                }
              } else {
                e.state = 'guard';
                e.stateTimer = isChamp ? 0.42 : isContender ? 0.48 : 0.52;
              }
            }
          } else if (e.palette === 'street_red') {
            // When Big G gets caught clean out of his guard, he stays briefly vulnerable while resetting before clamping his tank guard back up
            e.aiCooldown = isChamp ? 0.28 : isContender ? 0.34 : 0.4;
          } else {
            e.aiCooldown = isChamp ? 0.12 : isContender ? 0.17 : 0.25;
          }
        }
        this.clampEnemyBounds(e, metrics);
        continue;
      }

      if (e.state === 'dodge') {
        if (isGreatest) {
          e.facing = p.x >= e.x ? 1 : -1;
          const bounds = this.getArenaBounds(metrics);
          const isDizzy = (e.dizzyTimer ?? 0) > 0;
          const isCloseShuffle = !isDizzy && e.greatestPhase === 'close_shuffle';

          if (isCloseShuffle) {
            // Safe-perimeter Ali Foot Shuffle: dance around Under Dog outside body-touching range (~88px) before snapping in!
            const orbit = this.computeRingOrbitTarget(
              e,
              p,
              bounds,
              88,
              38,
              2.45,
              dt,
              36,
              0.36
            );
            const awayX = e.x >= p.x ? 1 : -1;
            const tooClosePush = Math.abs(e.x - p.x) < 66 ? awayX * 145 : 0;
            const weaveX = Math.sin(e.animTimer * 28) * 16;
            e.x += (Math.max(-265, Math.min(265, (orbit.x - e.x) * 5.8 + tooClosePush)) + weaveX) * dt;
            e.y += Math.max(-195, Math.min(195, (orbit.y - e.y) * 6.2)) * dt;
          } else {
            // Safe-distance circling Foot Shuffle after punching: immediately float OUT (~122px) and circle Under Dog shuffling his feet!
            const orbit = this.computeRingOrbitTarget(
              e,
              p,
              bounds,
              122,
              48,
              2.9,
              dt,
              40,
              0.42
            );
            const sepDx = e.x - p.x;
            const sepDy = e.y - p.y;
            const sepDist = Math.hypot(sepDx, sepDy) || 1;
            const pushOutX = sepDist < 92 ? (sepDx / sepDist) * 185 : 0;
            const pushOutY = sepDist < 92 ? (sepDy / sepDist) * 95 : 0;
            const weaveX = Math.sin(e.animTimer * 26) * 15;
            e.x += (Math.max(-320, Math.min(320, (orbit.x - e.x) * 6.2 + pushOutX)) + weaveX) * dt;
            e.y += Math.max(-225, Math.min(225, (orbit.y - e.y) * 6.0 + pushOutY)) * dt;
          }

          if (Math.random() < 0.72) {
            this.spawnImpactParticles(
              e.x + (Math.random() - 0.5) * 16,
              e.y,
              3,
              '#f8fafc',
              2,
              'dust'
            );
          }

          e.stateTimer -= dt;
          // Smart shuffle timing: if Underdog is still mid-punch right in front of him, hold the shuffle a split-second longer so he dodges the follow-up and counters right in the opening!
          if (
            isCloseShuffle &&
            e.stateTimer <= 0.06 &&
            e.animTimer < 0.68 &&
            p.state === 'attack' &&
            p.stateTimer > 0.04 &&
            Math.abs(p.x - e.x) <= 96 &&
            Math.abs(p.y - e.y) <= 32
          ) {
            e.stateTimer = Math.max(e.stateTimer, Math.min(0.13, p.stateTimer + 0.025));
          }

          if (e.stateTimer <= 0) {
            e.vx = 0;
            e.vy = 0;
            if (isCloseShuffle) {
              // Counter straight out of his Foot Shuffle:
              // Rapid 2-3x Bee-Sting chain into THE GREATEST RIGHT CROSS (his big power shot & finisher!),
              // or fire THE GREATEST RIGHT CROSS immediately when Under Dog is hurt to close the show!
              const greatestAcc = isChamp ? 0.96 : isContender ? 0.92 : 0.88;
              const isAccurate = Math.random() < greatestAcc;
              const distX = Math.abs(p.x - e.x);
              const opponentHurt =
                p.hp <= Math.round(p.maxHp * 0.36) || (p.dizzyTimer ?? 0) > 0;
              const counterRoll = Math.random();
              const throwGreatestCross = opponentHurt
                ? counterRoll < 0.52
                : counterRoll < 0.18;
              const throwStarburstPowerJab =
                !throwGreatestCross && counterRoll >= 0.84;
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'attack';
              e.comboStep = isAccurate ? 8 : 9;
              e.animTimer = 0;
              e.invulnTimer = 0.08; // Brief counter-launch grace so his timed counter beats mashers cleanly
              e.hasHitThisSwing = false;
              if (throwGreatestCross) {
                e.attackKind = 'cross';
                e.greatestStingChainLeft = 0;
                e.greatestFinisherQueued = false;
                e.stateTimer = isChamp ? 0.3 : isContender ? 0.32 : 0.34;
                const crossVx = Math.max(96, Math.min(195, Math.max(0, distX - 46) * 3.4 + 88));
                e.vx = e.facing * (isAccurate ? crossVx : crossVx * 0.82);
                e.vy = isAccurate
                  ? Math.max(-145, Math.min(145, (p.y - e.y) * 5.2))
                  : (e.aiStrafeDir >= 0 ? 1 : -1) * 48;
                arcadeAudio.playWhoosh();
                this.spawnImpactParticles(e.x - e.facing * 8, e.y, 4, '#f8fafc', 7, 'dust');
                this.spawnImpactParticles(e.x + e.facing * 14, e.y, 30, '#facc15', 10, 'spark');
                this.spawnImpactParticles(e.x + e.facing * 16, e.y, 30, '#38bdf8', 8, 'spark');
                this.spawnFloatingText(e.x, e.y, 56, 'GREATEST CROSS!', '#facc15');
              } else if (throwStarburstPowerJab) {
                e.attackKind = 'straight';
                e.greatestStingChainLeft = 0;
                e.greatestFinisherQueued = false;
                e.stateTimer = 0.42;
                e.vx = e.facing * (isAccurate ? 72 : 48);
                e.vy = 0;
                arcadeAudio.playWhoosh();
                this.spawnImpactParticles(e.x - e.facing * 8, e.y, 4, '#f8fafc', 7, 'dust');
                this.spawnImpactParticles(e.x + e.facing * 12, e.y, 30, '#facc15', 7, 'spark');
                this.spawnImpactParticles(e.x + e.facing * 14, e.y, 30, '#f97316', 6, 'spark');
                this.spawnFloatingText(e.x, e.y, 54, 'STARBURST STING!', '#fb923c');
              } else {
                // Rapid 2-3x Bee-Sting chain leading straight into THE GREATEST RIGHT CROSS!
                e.attackKind = 'hook';
                e.greatestStingChainLeft = Math.random() < 0.45 ? 2 : 1;
                e.greatestFinisherQueued = true;
                e.stateTimer = isChamp ? 0.24 : isContender ? 0.26 : 0.28;
                const stepInVx = Math.max(76, Math.min(168, Math.max(0, distX - 48) * 3.8 + 74));
                e.vx = e.facing * (isAccurate ? stepInVx : stepInVx * 0.82);
                e.vy = isAccurate
                  ? Math.max(-145, Math.min(145, (p.y - e.y) * 5.2))
                  : (e.aiStrafeDir >= 0 ? 1 : -1) * 52;
                arcadeAudio.playWhoosh();
                this.spawnImpactParticles(e.x - e.facing * 8, e.y, 4, '#f8fafc', 7, 'dust');
                this.spawnImpactParticles(e.x + e.facing * 12, e.y, 30, '#fb923c', 8, 'spark');
                this.spawnImpactParticles(e.x + e.facing * 14, e.y, 30, '#facc15', 6, 'spark');
                this.spawnFloatingText(e.x, e.y, 54, 'BEE STING!', '#facc15');
              }
            } else {
              // Finished exit shuffle — continue circling smoothly around Under Dog at safe perimeter before darting back in!
              e.state = 'walk';
              e.greatestPhase = 'roam_flurry';
              e.greatestRoamTimer = isDizzy
                ? 0.36
                : isChamp
                ? 0.62 + Math.random() * 0.3
                : isContender
                ? 0.72 + Math.random() * 0.32
                : 0.82 + Math.random() * 0.36;
              e.aiCooldown = 0.06;
              e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            }
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        if (isCoach) {
          // Veteran Coach's signature Swirl-Shuffle footwork (the blueprint he taught The Greatest!):
          // Glides slickly around Under Dog on curved angles, times incoming swings, and fires versatile counters right off the shuffle!
          e.facing = p.x >= e.x ? 1 : -1;
          const bounds = this.getArenaBounds(metrics);
          const isDizzy = (e.dizzyTimer ?? 0) > 0;
          const isCloseShuffle =
            !isDizzy &&
            (e.greatestPhase === 'close_shuffle' || e.comboStep > 0);

          if (isCloseShuffle) {
            const orbit = this.computeRingOrbitTarget(
              e,
              p,
              bounds,
              64,
              32,
              2.5,
              dt,
              34,
              0.34
            );
            const awayX = e.x >= p.x ? 1 : -1;
            const tooClosePush = Math.abs(e.x - p.x) < 42 ? awayX * 135 : 0;
            const weaveX = Math.sin(e.animTimer * 26) * 14;
            e.x +=
              (Math.max(
                -245,
                Math.min(245, (orbit.x - e.x) * 5.6 + tooClosePush)
              ) +
                weaveX) *
              dt;
            e.y += Math.max(-180, Math.min(180, (orbit.y - e.y) * 5.8)) * dt;
          } else {
            const orbit = this.computeRingOrbitTarget(
              e,
              p,
              bounds,
              98,
              40,
              2.75,
              dt,
              36,
              0.38
            );
            const sepDx = e.x - p.x;
            const sepDy = e.y - p.y;
            const sepDist = Math.hypot(sepDx, sepDy) || 1;
            const pushOutX = sepDist < 76 ? (sepDx / sepDist) * 165 : 0;
            const pushOutY = sepDist < 76 ? (sepDy / sepDist) * 85 : 0;
            const weaveX = Math.sin(e.animTimer * 24) * 12;
            e.x +=
              (Math.max(
                -275,
                Math.min(275, (orbit.x - e.x) * 5.8 + pushOutX)
              ) +
                weaveX) *
              dt;
            e.y +=
              Math.max(-200, Math.min(200, (orbit.y - e.y) * 5.6 + pushOutY)) *
              dt;
          }

          if (Math.random() < 0.62) {
            this.spawnImpactParticles(
              e.x + (Math.random() - 0.5) * 14,
              e.y,
              3,
              '#fde047',
              2,
              'dust'
            );
          }

          e.stateTimer -= dt;
          // Smart slip-shuffle timing: if Under Dog is still mid-punch right in front of Coach, hold the swirl a split-second longer then pop him in the opening!
          if (
            isCloseShuffle &&
            e.stateTimer <= 0.05 &&
            e.animTimer < 0.54 &&
            p.state === 'attack' &&
            p.stateTimer > 0.04 &&
            Math.abs(p.x - e.x) <= 84 &&
            Math.abs(p.y - e.y) <= 30
          ) {
            e.stateTimer = Math.max(
              e.stateTimer,
              Math.min(0.11, p.stateTimer + 0.025)
            );
            e.invulnTimer = Math.max(e.invulnTimer, 0.12);
          }

          if (e.stateTimer <= 0) {
            e.vx = 0;
            e.vy = 0;
            const distNow = Math.abs(p.x - e.x);
            const dyNow = Math.abs(p.y - e.y);
            if (isCloseShuffle && distNow <= 104 && dyNow <= 32) {
              // Versatile counter right off the Swirl-Shuffle: mixes Ducking Overhand, 3-Hit Jab Combo, Quick 1-2 Snap, and Inside Uppercut!
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'attack';
              e.animTimer = 0;
              e.invulnTimer = Math.max(e.invulnTimer, 0.12);
              e.hasHitThisSwing = false;
              const cRoll = Math.random();
              if (distNow <= 48 && cRoll < 0.24) {
                e.attackKind = 'uppercut_right';
                e.comboStep = 0;
                e.stateTimer = isChamp ? 0.25 : isContender ? 0.27 : 0.3;
                e.vx = e.facing * Math.max(92, Math.min(165, distNow * 2.2 + 44));
                e.vy = Math.max(-92, Math.min(92, (p.y - e.y) * 3.4));
                arcadeAudio.playWhoosh();
                this.spawnImpactParticles(e.x + e.facing * 12, e.y, 24, '#facc15', 8, 'spark');
                this.spawnFloatingText(e.x, e.y, 54, 'COACH UPPERCUT!', '#facc15');
              } else if (cRoll < 0.56) {
                // Unhittable Ducking Overhand -> chains straight into his 3-Hit Power Jab Combo!
                e.attackKind = 'hook';
                e.comboStep = 3;
                e.stateTimer = isChamp ? 0.27 : isContender ? 0.29 : 0.33;
                e.vx = e.facing * Math.max(122, Math.min(205, distNow * 2.4 + 58));
                e.vy = Math.max(-98, Math.min(98, (p.y - e.y) * 3.6));
                arcadeAudio.playWhoosh();
                this.spawnImpactParticles(e.x + e.facing * 12, e.y, 24, '#facc15', 8, 'spark');
                this.spawnFloatingText(e.x, e.y, 54, 'SLIP OVERHAND!', '#facc15');
              } else if (cRoll < 0.82) {
                // Crisp Power 3-Hit Jab Combo (jab -> cross -> fiery power straight)!
                e.attackKind = 'jab';
                e.comboStep = 2;
                e.stateTimer = isChamp ? 0.16 : isContender ? 0.18 : 0.21;
                e.vx = e.facing * Math.max(106, Math.min(188, distNow * 2.4 + 48));
                e.vy = Math.max(-94, Math.min(94, (p.y - e.y) * 3.4));
                arcadeAudio.playWhoosh();
                this.spawnImpactParticles(e.x + e.facing * 10, e.y, 28, '#f8fafc', 6, 'spark');
                this.spawnFloatingText(e.x, e.y, 52, 'COUNTER 1-2-3!', '#fde047');
              } else {
                // Snappy Cross -> Fiery Power Straight counter!
                e.attackKind = 'cross';
                e.comboStep = 1;
                e.stateTimer = isChamp ? 0.18 : isContender ? 0.2 : 0.23;
                e.vx = e.facing * Math.max(112, Math.min(196, distNow * 2.5 + 52));
                e.vy = Math.max(-96, Math.min(96, (p.y - e.y) * 3.5));
                arcadeAudio.playWhoosh();
                this.spawnImpactParticles(e.x + e.facing * 12, e.y, 26, '#facc15', 7, 'spark');
                this.spawnFloatingText(e.x, e.y, 52, 'SLICK COUNTER!', '#facc15');
              }
            } else {
              // Finished exit shuffle — transition seamlessly into slick perimeter circling ready to dart back in!
              e.state = 'walk';
              e.greatestPhase = 'roam_flurry';
              e.aiRetreatTimer = isDizzy
                ? 0.24
                : isChamp
                ? 0.28 + Math.random() * 0.22
                : isContender
                ? 0.34 + Math.random() * 0.24
                : 0.44 + Math.random() * 0.28;
              e.aiCooldown = isChamp ? 0.04 : isContender ? 0.06 : 0.1;
              e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            }
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        const maskPassDir =
          isMaskUp && (e.comboStep === 1 || e.comboStep === -1) ? e.comboStep : 0;
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        e.vx *= Math.pow(
          isMaskUp
            ? maskPassDir !== 0
              ? 0.56
              : 0.44
            : isGypsy
            ? 0.16
            : isSweetScience
            ? 0.26
            : 0.08,
          dt
        );
        e.vy *= Math.pow(
          isMaskUp
            ? maskPassDir !== 0
              ? 0.52
              : 0.46
            : isSweetScience
            ? 0.26
            : 0.08,
          dt
        );
        if (isSweetScience && Math.abs(p.x - e.x) > 3) {
          e.facing = p.x >= e.x ? 1 : -1;
        }
        if (isMaskUp) {
          // Keep Mask Up 100% untouchable throughout his Phantom Sliding Slip-Punch!
          e.invulnTimer = Math.max(e.invulnTimer, 0.14);
          const slideDistX = Math.abs(p.x - e.x);
          if (maskPassDir !== 0) {
            // Phantom Slide-Past / Roll-Past: hits Under Dog mid-pass, rolls cleanly behind him, then stops sharply ready to fight again!
            const pastDist = (e.x - p.x) * maskPassDir;
            if (pastDist < 36) {
              e.facing = maskPassDir;
              if (pastDist >= -10) {
                // Smoothly curve back onto Under Dog's depth line right as he rolls past him
                const targetVy = Math.max(-110, Math.min(110, (p.y - e.y) * 5.2));
                e.vy += (targetVy - e.vy) * Math.min(1, dt * 8.5);
              }
            } else {
              // Arrived right behind Under Dog — brake cleanly to a crisp stop and turn to face his back!
              e.vx *= Math.pow(0.01, dt);
              e.vy *= Math.pow(0.03, dt);
              e.facing = p.x >= e.x ? 1 : -1;
              e.stateTimer = Math.min(e.stateTimer, 0.045);
            }
            if (
              !e.hasHitThisSwing &&
              (slideDistX <= 62 || e.animTimer >= 0.1)
            ) {
              e.hasHitThisSwing = true;
              this.spawnImpactParticles(
                e.x + e.facing * 14,
                e.y,
                24,
                '#4ade80',
                6,
                'spark'
              );
              this.resolveEnemyStrike(e);
            }
          } else {
            // Phantom Slide-Away: untouchable slip-punch going away to keep Under Dog at distance!
            if (Math.abs(p.x - e.x) > 3) {
              e.facing = p.x >= e.x ? 1 : -1;
            }
            if (slideDistX > 78) {
              e.vx *= Math.pow(0.03, dt);
            }
            if (!e.hasHitThisSwing && e.animTimer >= 0.09) {
              e.hasHitThisSwing = true;
              this.spawnImpactParticles(
                e.x + e.facing * 14,
                e.y,
                24,
                '#4ade80',
                6,
                'spark'
              );
              this.resolveEnemyStrike(e);
            }
          }
          if (Math.hypot(e.vx, e.vy) > 55 && Math.random() < 0.62) {
            this.spawnImpactParticles(
              e.x - e.facing * 6,
              e.y,
              4,
              maskPassDir !== 0 ? '#86efac' : '#cbd5e1',
              2,
              'dust'
            );
          }
        }
        if (isGypsy && Math.abs(e.vx) > 55 && Math.random() < 0.55) {
          this.spawnImpactParticles(
            e.x + e.facing * 10,
            e.y,
            4,
            '#f8fafc',
            2,
            'dust'
          );
        }
        e.stateTimer -= dt;
        if (e.stateTimer <= 0) {
          e.vx = 0;
          e.vy = 0;
          if (
            isGypsy &&
            (e.comboStep === 1 ||
              (Math.abs(p.x - e.x) <= 142 && Math.abs(p.y - e.y) <= 36))
          ) {
            // After sliding back, Gypsy King rockets forward — predominantly with his devastating 2-punch
            // Overhand -> Exploding Blast combination, mixed strategically with his lightning Counter Right!
            const distToP = Math.abs(p.x - e.x);
            const koIsClose = p.hp / Math.max(1, p.maxHp) <= 0.55;
            const useTwoPunchCombo = Math.random() < (koIsClose ? 0.84 : 0.72);
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'attack';
            e.animTimer = 0;
            e.invulnTimer = this.playerConsecutiveHookCount >= 2 ? 0.18 : 0.08; // Counter-launch poise beats non-stop hook mashing cleanly
            e.hasHitThisSwing = false;
            if (useTwoPunchCombo) {
              e.attackKind = 'hook';
              e.comboStep = 1; // Chains directly into Stage 2 Devastating Exploding Blast ('straight')!
              e.stateTimer = isChamp ? 0.24 : isContender ? 0.26 : 0.28;
              e.vx = e.facing * Math.max(220, Math.min(355, distToP * 4.3 + 98));
              e.vy = Math.max(-145, Math.min(145, (p.y - e.y) * 5.0));
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x + e.facing * 12, e.y, 26, '#fb923c', 9, 'spark');
              this.spawnFloatingText(e.x, e.y, 54, '2-HIT RUSH!', '#fb923c');
            } else {
              e.attackKind = 'cross';
              e.comboStep = 0;
              e.stateTimer = isChamp ? 0.22 : isContender ? 0.24 : 0.26;
              e.vx = e.facing * Math.max(210, Math.min(350, distToP * 4.2 + 95));
              e.vy = Math.max(-140, Math.min(140, (p.y - e.y) * 4.8));
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x + e.facing * 12, e.y, 28, '#ffffff', 8, 'spark');
              this.spawnFloatingText(e.x, e.y, 52, 'COUNTER RIGHT!', '#f8fafc');
            }
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isSweetScience) {
            const distToP = Math.abs(p.x - e.x);
            const dyToP = Math.abs(p.y - e.y);
            const isFootworkWeave = e.comboStep === 6;
            const shouldFireOutOfSlip = isFootworkWeave
              ? distToP <= 104 && dyToP <= 28 && e.aiCooldown <= 0.14 && Math.random() < 0.72
              : e.comboStep === 2 || (distToP <= 128 && dyToP <= 34);
            if (!shouldFireOutOfSlip) {
              // Pure slip-weave footwork completed: smoothly resume circling/back-and-forth movement!
              e.comboStep = 0;
              e.state = 'walk';
              e.aiStrafeDir = (Math.random() < 0.55 ? -e.aiStrafeDir : e.aiStrafeDir) as 1 | -1;
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            // Sweet Science explodes right out of his 4-step slip — predominantly firing his Rapid Fiery Flurry
            // 2, 3, or 4 times consecutively, with occasional surprise Sweeping Power Hook knockdowns!
            e.facing = p.x >= e.x ? 1 : -1;
            const roll = Math.random();
            const useRapidFiery = roll < 0.74;
            const useHookCounter = !useRapidFiery && roll < 0.9;
            e.state = 'attack';
            e.animTimer = 0;
            e.invulnTimer = this.playerConsecutiveHookCount >= 2 ? 0.18 : 0.08; // Counter-launch poise beats non-stop hook mashing cleanly
            e.hasHitThisSwing = false;
            if (useRapidFiery) {
              // Consecutive 2x, 3x, or 4x Rapid Fiery Flurry chain (comboStep 11=2 total, 12=3 total, 13=4 total)
              const repRoll = Math.random();
              const reps = repRoll < 0.25 ? 2 : repRoll < 0.68 ? 3 : 4;
              e.attackKind = 'uppercut_left';
              e.comboStep = 10 + (reps - 1);
              e.stateTimer = isChamp ? 0.21 : isContender ? 0.23 : 0.25;
              e.vx = e.facing * Math.max(195, Math.min(305, distToP * 3.8 + 85));
              e.vy = Math.max(-130, Math.min(130, (p.y - e.y) * 4.4));
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x + e.facing * 12, e.y, 28, '#f97316', 7, 'spark');
              this.spawnImpactParticles(e.x + e.facing * 14, e.y, 28, '#fde047', 6, 'spark');
              this.spawnFloatingText(e.x, e.y, 52, `${reps}x SPEED FLURRY!`, '#fb923c');
            } else if (useHookCounter) {
              // Occasional surprise heavy knockdown Sweeping Power Hook to show he still carries power!
              e.attackKind = 'hook';
              e.comboStep = 0;
              e.stateTimer = isChamp ? 0.25 : isContender ? 0.27 : 0.29;
              e.vx = e.facing * Math.max(195, Math.min(315, distToP * 3.9 + 90));
              e.vy = Math.max(-135, Math.min(135, (p.y - e.y) * 4.6));
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x + e.facing * 12, e.y, 30, '#ffffff', 9, 'spark');
              this.spawnImpactParticles(e.x + e.facing * 14, e.y, 30, '#facc15', 8, 'spark');
              this.spawnFloatingText(e.x, e.y, 54, 'POWER HOOK!', '#facc15');
            } else {
              // Mixed-stance fast 1-2 counter
              e.attackKind = 'body_blast_jab';
              e.comboStep = 1;
              e.stateTimer = isChamp ? 0.24 : isContender ? 0.26 : 0.28;
              e.vx = e.facing * 225;
              e.vy = Math.max(-95, Math.min(95, (p.y - e.y) * 3.4));
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x + e.facing * 12, e.y, 28, '#38bdf8', 7, 'spark');
              this.spawnFloatingText(e.x, e.y, 52, 'TIMED 1-2!', '#38bdf8');
            }
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isTheChamp && e.comboStep === 5) {
            // The Champ finished backing off to give you space before throwing his Signature Knockout Punch!
            // Hold a tense beat across the open space so the player sees him sizing up the KO shot.
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'idle';
            e.attackKind = null;
            e.comboStep = 0;
            e.vx = 0;
            e.vy = 0;
            e.aiCooldown = isChamp ? 0.13 : isContender ? 0.17 : 0.22;
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (
            isTheChamp &&
            (e.comboStep === 3 ||
              (Math.abs(p.x - e.x) <= 128 && Math.abs(p.y - e.y) <= 36))
          ) {
            // The Champ snaps cleanly out of his 4-frame slip:
            // When hunting a KO at close range, he steps back to give room so he can snipe with his KO Finisher Punch!
            // During normal close-in boxing pressure, he leads with his Arching Golden Punch and mixes in digging Body Shots.
            e.facing = p.x >= e.x ? 1 : -1;
            const gapAfterSlip = Math.abs(p.x - e.x);
            const koFinisherDmg = Math.round(e.power * 2.15);
            const inKoRange =
              p.hp <= Math.max(koFinisherDmg + 14, Math.round(p.maxHp * 0.42)) ||
              (p.dizzyTimer ?? 0) > 0;
            const ringBounds = this.getArenaBounds(metrics);
            const spaceBehindSlip =
              e.facing === 1
                ? e.x - (ringBounds.minX + 10)
                : ringBounds.maxX - 10 - e.x;
            if (inKoRange && gapAfterSlip < 76 && spaceBehindSlip > 18 && Math.random() < 0.78) {
              // Step back to open space between you so if Under Dog runs, The Champ can snipe him with the KO Finisher
              e.state = 'dodge';
              e.attackKind = null;
              e.comboStep = 5;
              e.animTimer = 0;
              e.stateTimer = 0.26;
              e.invulnTimer = 0.24;
              e.vx = -e.facing * 192;
              e.vy = Math.max(-46, Math.min(46, (p.y - e.y) * 1.8));
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x + e.facing * 8, e.y, 4, '#f8fafc', 6, 'dust');
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            const useKoFinisher =
              inKoRange &&
              (gapAfterSlip >= 66 || spaceBehindSlip <= 18) &&
              Math.random() < 0.82;
            const useBodyShot = !useKoFinisher && Math.random() < 0.34;
            e.state = 'attack';
            e.attackKind = useKoFinisher
              ? 'uppercut_right'
              : useBodyShot
              ? 'body_blast_jab'
              : 'uppercut_left';
            e.comboStep = useKoFinisher ? 2 : useBodyShot ? 7 : 0;
            e.animTimer = 0;
            e.stateTimer = useKoFinisher
              ? this.getChampKoHoldDuration() + 0.38
              : useBodyShot
              ? isChamp
                ? 0.24
                : isContender
                ? 0.26
                : 0.28
              : isChamp
              ? 0.34
              : isContender
              ? 0.36
              : 0.38;
            e.hasHitThisSwing = false;
            e.vx = useKoFinisher ? 0 : e.facing * (useBodyShot ? 112 : 136);
            e.vy = Math.max(-96, Math.min(96, (p.y - e.y) * 3.4));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(
              e.x + e.facing * 12,
              e.y,
              26,
              '#facc15',
              useKoFinisher ? 9 : 6,
              'spark'
            );
            this.spawnFloatingText(
              e.x,
              e.y,
              54,
              useKoFinisher
                ? 'CHAMP KO!'
                : useBodyShot
                ? 'BODY SHOT!'
                : 'GOLDEN ARC!',
              '#facc15'
            );
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (
            isJoe &&
            Math.abs(p.x - e.x) <= 96 &&
            Math.abs(p.y - e.y) <= 28
          ) {
            // Coming out of a bob-and-weave slip: fire sharp counters right inside,
            // sprinkling in his untouchable SMOKE 3-HIT! ducking combo!
            const postDodgeRoll = Math.random();
            const specialCounterCut = isChamp ? 0.26 : isContender ? 0.22 : 0.16;
            const normalCounterCut = isChamp ? 0.9 : isContender ? 0.84 : 0.76;
            if (postDodgeRoll < specialCounterCut) {
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'attack';
              e.attackKind = 'hook';
              e.comboStep = 2;
              e.joeThreeHitActive = true;
              e.animTimer = 0;
              e.stateTimer = isChamp ? 0.25 : isContender ? 0.28 : 0.31;
              e.hasHitThisSwing = false;
              e.vx = e.facing * 126;
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x + e.facing * 10, e.y, 26, '#facc15', 7, 'spark');
              this.spawnFloatingText(e.x, e.y, 54, 'SMOKE 3-HIT!', '#facc15');
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            if (postDodgeRoll < normalCounterCut) {
              // Crisp normal upright jab or 1-2 counter (100% hittable!)
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'attack';
              e.attackKind = Math.random() < 0.48 ? 'hook' : 'jab';
              e.comboStep = Math.random() < 0.58 ? 10 : 0;
              e.joeThreeHitActive = false;
              e.animTimer = 0;
              e.stateTimer = isChamp ? 0.2 : isContender ? 0.22 : 0.25;
              e.hasHitThisSwing = false;
              e.vx = e.facing * 88;
              arcadeAudio.playWhoosh();
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            // Reset upright out of dodge to give a clean timing opening
            e.state = 'idle';
            e.attackKind = null;
            e.comboStep = 0;
            e.joeThreeHitActive = false;
            e.aiCooldown = isChamp ? 0.22 : isContender ? 0.3 : 0.4;
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (
            isStone &&
            (e.comboStep === 1 ||
              (Math.abs(p.x - e.x) <= 98 && Math.abs(p.y - e.y) <= 28))
          ) {
            // Immediately right after Stone Hands' close slip: counter straight into a sharp 2-Hit Combo!
            // 75% 2-Hit Body -> Rising Uppercut Combo, 25% 2-Hit Quick Jab -> Heavy Cross Counter!
            e.facing = p.x >= e.x ? 1 : -1;
            const useUppercutTwoHit = Math.random() < 0.75;
            e.state = 'attack';
            e.attackKind = useUppercutTwoHit ? 'hook' : 'jab';
            e.comboStep = 1; // Exact crisp 2-hit counter combo!
            e.animTimer = 0;
            e.stateTimer = useUppercutTwoHit
              ? isChamp
                ? 0.21
                : isContender
                ? 0.23
                : 0.26
              : isChamp
              ? 0.15
              : isContender
              ? 0.17
              : 0.19;
            e.hasHitThisSwing = false;
            e.vx = e.facing * (useUppercutTwoHit ? 128 : 96);
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 12, e.y, 22, '#fb923c', 7, 'spark');
            this.spawnFloatingText(
              e.x,
              e.y,
              54,
              useUppercutTwoHit ? 'SLIP 2-HIT!' : 'COUNTER 1-2!',
              '#fb923c'
            );
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (
            isHitman &&
            (e.hitmanPostBlockAction === 'counter' ||
              (Math.abs(p.x - e.x) <= 72 && Math.abs(p.y - e.y) <= 24))
          ) {
            // Snap straight out of dodge into a devastating Fiery Body Shot or Signature Chopper Right counter!
            e.hitmanPostBlockAction = null;
            e.facing = p.x >= e.x ? 1 : -1;
            const counterKind: AttackKind = Math.random() < 0.5 ? 'hook' : 'straight';
            e.state = 'attack';
            e.attackKind = counterKind;
            e.comboStep = counterKind === 'hook' && Math.random() < 0.3 ? 1 : 0;
            e.animTimer = 0;
            e.invulnTimer = Math.max(e.invulnTimer, this.playerConsecutiveHookCount >= 2 ? 0.2 : 0.1);
            e.stateTimer =
              counterKind === 'hook'
                ? isChamp
                  ? 0.24
                  : 0.27
                : isChamp
                ? 0.26
                : 0.3;
            e.hasHitThisSwing = false;
            e.vx = e.facing * (counterKind === 'hook' ? 116 : 122);
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(
              e.x + e.facing * 10,
              e.y,
              counterKind === 'hook' ? 24 : 32,
              counterKind === 'straight' ? '#facc15' : '#fb923c',
              7,
              'spark'
            );
            this.spawnFloatingText(
              e.x,
              e.y,
              52,
              counterKind === 'straight' ? 'CHOPPER RIGHT!' : 'BODY COUNTER!',
              counterKind === 'straight' ? '#facc15' : '#fb923c'
            );
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isWhiteTiger && e.comboStep >= 4) {
            // White Tiger explodes immediately out of a slip into his Tiger Claw Finisher or rapid Tiger Blitz!
            e.facing = p.x >= e.x ? 1 : -1;
            const useClawNow =
              p.hp <= p.maxHp * 0.42 || (p.dizzyTimer ?? 0) > 0 || Math.random() < 0.46;
            e.state = 'attack';
            e.attackKind = useClawNow ? 'uppercut_right' : 'jab';
            e.comboStep = useClawNow ? 0 : 3;
            e.animTimer = 0;
            e.invulnTimer = Math.max(e.invulnTimer, this.playerConsecutiveHookCount >= 2 ? 0.18 : 0.08);
            e.stateTimer = useClawNow
              ? isChamp
                ? 0.34
                : isContender
                ? 0.37
                : 0.4
              : isChamp
              ? 0.14
              : isContender
              ? 0.16
              : 0.18;
            e.hasHitThisSwing = false;
            e.vx = e.facing * (useClawNow ? 185 : 126);
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(
              e.x + e.facing * 14,
              e.y,
              28,
              useClawNow ? '#f8fafc' : '#fde047',
              useClawNow ? 11 : 6,
              'spark'
            );
            if (useClawNow) {
              this.spawnFloatingText(e.x, e.y, 58, 'TIGER CLAW!', '#f8fafc');
            }
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (
            isEliteStreetBoxer &&
            (e.hitmanPostBlockAction === 'counter' ||
              (Math.abs(p.x - e.x) <= 62 && Math.abs(p.y - e.y) <= 22))
          ) {
            // Snap out of a boxing slip into a crisp 1-2 or uppercut counter!
            e.hitmanPostBlockAction = null;
            e.facing = p.x >= e.x ? 1 : -1;
            const slipRoll = Math.random();
            const counterKind: AttackKind =
              slipRoll < 0.48
                ? 'cross'
                : slipRoll < 0.8
                ? 'jab'
                : 'uppercut_right';
            e.state = 'attack';
            e.attackKind = counterKind;
            e.comboStep = counterKind === 'jab' ? 1 : counterKind === 'cross' && Math.random() < 0.5 ? 1 : 0;
            e.animTimer = 0;
            e.stateTimer =
              counterKind === 'jab'
                ? isChamp
                  ? 0.18
                  : 0.21
                : counterKind === 'uppercut_right'
                ? isChamp
                  ? 0.26
                  : 0.29
                : isChamp
                ? 0.22
                : 0.25;
            e.hasHitThisSwing = false;
            e.vx = e.facing * (counterKind === 'jab' ? 62 : 78);
            arcadeAudio.playWhoosh();
            const accent =
              e.palette === 'street_yellow' ? '#fde047' : '#fbbf24';
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 26, accent, 5, 'spark');
            this.spawnFloatingText(e.x, e.y, 50, 'COUNTER!', accent);
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (
            isGhost &&
            Math.abs(p.x - e.x) <= 98 &&
            Math.abs(p.y - e.y) <= 28 &&
            (this.playerConsecutiveHookCount >= 2 || Math.random() < 0.56)
          ) {
            // Snap out of a slick slip into either a Slide-In Jab or automatic 3-Hit Punch!
            e.facing = p.x >= e.x ? 1 : -1;
            const distNow = Math.abs(p.x - e.x);
            const useSlideJab = distNow > 48 || Math.random() < 0.45;
            e.state = 'attack';
            e.attackKind = useSlideJab ? 'jab' : 'hook';
            e.comboStep = useSlideJab ? 1 : 0;
            e.animTimer = 0;
            e.invulnTimer = Math.max(e.invulnTimer, this.playerConsecutiveHookCount >= 2 ? 0.18 : 0.08);
            e.stateTimer = useSlideJab
              ? isChamp
                ? 0.22
                : 0.25
              : isChamp
              ? 0.22
              : 0.25;
            e.hasHitThisSwing = false;
            e.vx = e.facing * (useSlideJab ? 205 : Math.max(96, Math.min(185, distNow * 2.6 + 44)));
            e.vy = Math.max(-96, Math.min(96, (p.y - e.y) * 3.4));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(
              e.x,
              e.y,
              useSlideJab ? 4 : 32,
              useSlideJab ? '#e2e8f0' : '#facc15',
              5,
              useSlideJab ? 'dust' : 'spark'
            );
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (
            isPopMan &&
            (e.comboStep === 5 ||
              (Math.abs(p.x - e.x) <= 104 && Math.abs(p.y - e.y) <= 28))
          ) {
            // Snap right out of Pop-Man's defensive dodge:
            // In close -> short explosive counter punch; once at range (> 56px) -> rapid-fire Pop Punch barrage!
            e.facing = p.x >= e.x ? 1 : -1;
            const distNow = Math.abs(p.x - e.x);
            const inClose = distNow <= 56 || (e.comboStep === 5 && distNow <= 64);
            e.state = 'attack';
            e.invulnTimer = Math.max(e.invulnTimer, this.playerConsecutiveHookCount >= 2 ? 0.18 : 0.08);
            e.hasHitThisSwing = false;
            if (inClose) {
              const useUpper = Math.random() < 0.54;
              e.attackKind = useUpper ? 'uppercut_left' : 'cross';
              e.comboStep = Math.random() < 0.58 ? 1 : 0; // Crisp 1-or-2 short explosive counter shots!
              e.animTimer = 0;
              e.stateTimer = isChamp ? 0.19 : isContender ? 0.21 : 0.23;
              e.vx = e.facing * Math.max(88, Math.min(165, distNow * 2.4 + 38));
              e.vy = Math.max(-96, Math.min(96, (p.y - e.y) * 3.4));
              this.spawnImpactParticles(e.x + e.facing * 12, e.y, 28, '#fb923c', 8, 'spark');
              this.spawnImpactParticles(e.x + e.facing * 14, e.y, 28, '#38bdf8', 5, 'spark');
              this.spawnFloatingText(e.x, e.y, 54, 'EXPLOSIVE COUNTER!', '#fb923c');
            } else {
              // Outside range -> Rapid-Fire Pop Punch barrage to pin Under Dog at distance!
              e.attackKind = 'straight';
              e.comboStep = Math.random() < (isChamp ? 0.78 : isContender ? 0.68 : 0.5) ? 10 : 0;
              e.animTimer = 0.22; // Launch directly into Punch-Pop Overdrive frames!
              e.stateTimer = isChamp ? 0.27 : isContender ? 0.3 : 0.33;
              e.vx = e.facing * (distNow > 76 ? 56 : distNow < 60 ? -24 : 24);
              e.vy = Math.max(-84, Math.min(84, (p.y - e.y) * 3.2));
              this.spawnImpactParticles(e.x + e.facing * 14, e.y, 30, '#facc15', 7, 'spark');
              this.spawnImpactParticles(e.x + e.facing * 18, e.y, 30, '#38bdf8', 5, 'spark');
              this.spawnFloatingText(e.x, e.y, 56, 'RAPID POP!', '#facc15');
            }
            arcadeAudio.playWhoosh();
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isMaskUp) {
            // Out of Phantom Slide-Past: stop crisply right behind Under Dog facing him, ready to fight immediately!
            // Out of Phantom Slide-Away: hold clean outside distance briefly before re-engaging!
            const wasPassThrough = e.comboStep === 1 || e.comboStep === -1;
            e.comboStep = 0;
            e.facing = p.x >= e.x ? 1 : -1;
            const distAfterSlide = Math.abs(p.x - e.x);
            const dyAfterSlide = Math.abs(p.y - e.y);
            if (wasPassThrough) {
              e.aiRetreatTimer = 0;
              if (distAfterSlide <= 88 && dyAfterSlide <= 32 && Math.random() < 0.72) {
                if (Math.random() < 0.76) {
                  // Signature follow-up right behind Under Dog: 2-Punch Body-to-Head Combo!
                  this.startMaskUpBodyHeadCombo(e, p, isChamp, isContender);
                } else {
                  e.state = 'attack';
                  e.attackKind = 'jab';
                  e.comboStep = 6; // Fast jab -> Body Shot -> Ducking Head Shot!
                  e.animTimer = 0;
                  e.stateTimer = isChamp ? 0.16 : isContender ? 0.18 : 0.2;
                  e.hasHitThisSwing = false;
                  e.vx = e.facing * 72;
                  e.vy = Math.max(-88, Math.min(88, (p.y - e.y) * 3.4));
                  arcadeAudio.playWhoosh();
                }
                this.clampEnemyBounds(e, metrics);
                continue;
              }
              // Crisp stop right behind Under Dog in fighting stance, immediately ready to fight again!
              e.state = 'idle';
              e.aiCooldown = 0.05;
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            // Slide-Away finish: keep Under Dog at distance briefly before stepping back in
            e.state = 'idle';
            e.aiRetreatTimer = 0.22;
            e.aiCooldown = 0.14;
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (
            isDragon &&
            Math.abs(p.x - e.x) <= 94 &&
            Math.abs(p.y - e.y) <= 30
          ) {
            // Slick Dragon Slip-Counter: explodes right out of his evasive angle with a rising Dragon Uppercut (close) or Dragon Straight!
            e.facing = p.x >= e.x ? 1 : -1;
            const distNow = Math.abs(p.x - e.x);
            const useUppercut =
              distNow <= 52 ? Math.random() < 0.62 : Math.random() < 0.36;
            const counterKind: AttackKind = useUppercut
              ? 'uppercut_right'
              : 'straight';
            e.state = 'attack';
            e.attackKind = counterKind;
            e.comboStep = 0;
            e.animTimer = 0;
            e.invulnTimer = Math.max(
              e.invulnTimer,
              this.playerConsecutiveHookCount >= 2 ? 0.2 : 0.1
            );
            e.stateTimer =
              counterKind === 'uppercut_right'
                ? isChamp
                  ? 0.26
                  : isContender
                  ? 0.28
                  : 0.31
                : isChamp
                ? 0.28
                : isContender
                ? 0.31
                : 0.34;
            e.hasHitThisSwing = false;
            e.vx =
              e.facing *
              Math.max(96, Math.min(185, distNow * 2.5 + (useUppercut ? 38 : 54)));
            e.vy = Math.max(-88, Math.min(88, (p.y - e.y) * 3.4));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(
              e.x + e.facing * 12,
              e.y,
              useUppercut ? 24 : 32,
              '#facc15',
              8,
              'spark'
            );
            this.spawnFloatingText(
              e.x,
              e.y,
              54,
              useUppercut ? 'DRAGON UPPERCUT!' : 'DRAGON COUNTER!',
              '#facc15'
            );
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (
            (isClownBoxer || isMonkey) &&
            Math.abs(p.x - e.x) <= 98 &&
            Math.abs(p.y - e.y) <= 28
          ) {
            // Sub-bosses punish a slipped hook immediately instead of resetting passively to idle!
            e.facing = p.x >= e.x ? 1 : -1;
            const distNow = Math.abs(p.x - e.x);
            const counterKind: AttackKind =
              Math.random() < 0.5 ? 'hook' : 'cross';
            e.state = 'attack';
            e.attackKind = counterKind;
            e.comboStep = counterKind === 'cross' ? 1 : 0;
            e.animTimer = 0;
            e.invulnTimer = Math.max(e.invulnTimer, this.playerConsecutiveHookCount >= 2 ? 0.18 : 0.08);
            e.stateTimer = isChamp ? 0.21 : isContender ? 0.23 : 0.26;
            e.hasHitThisSwing = false;
            e.vx = e.facing * Math.max(96, Math.min(190, distNow * 2.6 + 44));
            e.vy = Math.max(-96, Math.min(96, (p.y - e.y) * 3.4));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 12, e.y, 26, '#facc15', 6, 'spark');
            this.spawnFloatingText(e.x, e.y, 52, 'COUNTER!', '#facc15');
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          e.state = 'idle';
          e.aiCooldown = isGhost || isGypsy || isSweetScience || isPopMan || isDragon ? 0.03 : isHitman ? 0.02 : isTheChamp ? 0.01 : 0.04;
        }
        this.clampEnemyBounds(e, metrics);
        continue;
      }

      if (e.state === 'attack') {
        const isMonkeyAerialSlam = isMonkey && e.attackKind === 'straight';
        if (isMonkeyAerialSlam) {
          // 3-Stage Aerial Double-Fisted Leap Slam: leap high from afar -> dive down fast onto Under Dog -> massive fiery crater slam!
          if (e.z > 0 || e.vz > 0) {
            // Snappy mid-air homing on the dive down so the slam targets landing directly on top of Under Dog!
            if (e.vz < 0) {
              const targetVx = Math.max(-440, Math.min(440, (p.x - e.x) * 4.4));
              const targetVy = Math.max(-195, Math.min(195, (p.y - e.y) * 4.6));
              e.vx += (targetVx - e.vx) * Math.min(1, dt * 6.0);
              e.vy += (targetVy - e.vy) * Math.min(1, dt * 6.5);
            }
            e.x += e.vx * dt;
            e.y += e.vy * dt;
            e.z += e.vz * dt;
            e.vz -= 1680 * dt;
            if (Math.random() < 0.45) {
              this.spawnImpactParticles(
                e.x,
                e.y,
                Math.max(4, e.z),
                e.vz < 0 ? '#fb923c' : '#e2e8f0',
                2,
                e.vz < 0 ? 'spark' : 'dust'
              );
            }
            if (e.z <= 0) {
              e.z = 0;
              e.vz = 0;
              e.vx = 0;
              e.vy = 0;
              e.animTimer = Math.max(e.animTimer, 0.45); // Lock cleanly onto massive crater jumpSlam sprite!
              // LARGE ground-shattering impact effect right on top of landing zone!
              this.shakeTimer = 0.24;
              this.shakeMagnitude = 6.2;
              arcadeAudio.playKnockdown();
              this.spawnImpactParticles(e.x, e.y, 8, '#f97316', 16, 'spark');
              this.spawnImpactParticles(e.x, e.y, 14, '#facc15', 12, 'spark');
              this.spawnImpactParticles(e.x, e.y, 4, '#d6d3d1', 12, 'dust');
              if (!e.hasHitThisSwing) {
                e.hasHitThisSwing = true;
                this.resolveEnemyStrike(e);
              }
              e.stateTimer = Math.min(e.stateTimer, 0.22);
            }
          }
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) {
            e.z = 0;
            e.vz = 0;
            e.state = 'idle';
            e.attackKind = null;
            e.comboStep = 0;
            e.aiRetreatTimer = isChamp ? 0.58 : isContender ? 0.68 : 0.82;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.aiCooldown = isChamp ? 0.18 : isContender ? 0.24 : 0.32;
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        const isChampFreqPunch = isTheChamp && e.attackKind === 'uppercut_left';
        const isChampKoFinisher = isTheChamp && e.attackKind === 'uppercut_right';
        const isChampBodyShot =
          isTheChamp &&
          (e.attackKind === 'body_blast_jab' || e.attackKind === 'body_blast_cross');
        const isGypsyCounterCross = isGypsy && e.attackKind === 'cross';
        const isGypsyExplodeStage = isGypsy && e.attackKind === 'straight';
        const isGypsyOverhand = isGypsy && e.attackKind === 'hook';
        const isGhostSlideJab = isGhost && e.attackKind === 'jab';
        const isGreatestSlideJab = isGreatest && e.attackKind === 'straight';
        const isGreatestFlurry = isGreatest && e.attackKind === 'hook';
        const isGreatestRightCross = isGreatest && e.attackKind === 'cross';
        const isClownPowerRush = isClownBoxer && e.attackKind === 'straight';
        const isTwinShoulderRush = isTwinGuard && e.attackKind === 'straight';
        const isTwinDoubleSmash = isTwinGuard && e.attackKind === 'body_blast_jab';
        const isTwinTuckRoll = isTwinGuard && e.attackKind === 'body_blast_cross';
        const isTwinFlyingElbow = isTwinGuard && e.attackKind === 'uppercut_right';
        const isTwinFlyingHeadbutt = isTwinGuard && e.attackKind === 'hook';
        const isTwinSpinBackfist = isTwinGuard && e.attackKind === 'super_straight';
        const isWhiteTigerPounce = isWhiteTiger && e.attackKind === 'straight';
        const isWhiteTigerClaw = isWhiteTiger && e.attackKind === 'uppercut_right';
        const isStoneSlideHit1 = isStone && e.attackKind === 'body_blast_jab';
        const isStoneSlideHit2 = isStone && e.attackKind === 'body_blast_cross';
        const isStoneSlideCombo = isStoneSlideHit1 || isStoneSlideHit2;

        if (isWhiteTigerPounce) {
          // Aggressive Leaping Tiger Pounce: coils, sprints roaring, leaps through the air, and smashes with the Yellow-Starburst Headbutt!
          const pounceSpeed = isChamp ? 268 : isContender ? 244 : 218;
          if (e.animTimer < 0.08) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.x += e.facing * 52 * dt;
            e.y += Math.max(-165, Math.min(165, (p.y - e.y) * 6.4)) * dt;
            this.spawnImpactParticles(e.x - e.facing * 8, e.y, 4, '#f8fafc', 1, 'dust');
          } else if (e.animTimer < 0.22) {
            e.vx = e.facing * pounceSpeed;
            e.x += e.vx * dt;
            e.y += Math.max(-145, Math.min(145, (p.y - e.y) * 5.2)) * dt;
            if (Math.random() < 0.65) {
              this.spawnImpactParticles(
                e.x - e.facing * 12,
                e.y,
                16,
                '#fde047',
                2,
                'spark'
              );
            }
            if (
              !e.hasHitThisSwing &&
              e.animTimer >= 0.16 &&
              Math.abs(p.x - e.x) <= 58 &&
              Math.abs(p.y - e.y) <= 24
            ) {
              e.hasHitThisSwing = true;
              e.animTimer = Math.max(e.animTimer, 0.2);
              this.spawnImpactParticles(e.x + e.facing * 18, e.y, 32, '#facc15', 14, 'spark');
              this.resolveEnemyStrike(e);
            }
          } else {
            e.x += e.vx * dt;
            e.vx *= Math.pow(0.05, dt);
            if (!e.hasHitThisSwing) {
              e.hasHitThisSwing = true;
              this.spawnImpactParticles(e.x + e.facing * 18, e.y, 32, '#facc15', 12, 'spark');
              this.resolveEnemyStrike(e);
            }
          }
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) {
            // If player is still close after the pounce, immediately finish them with the TIGER CLAW (Image 5)!
            const canFinishClaw =
              e.comboStep >= 1 &&
              p.state !== 'knockdown' &&
              Math.abs(p.x - e.x) <= 72 &&
              Math.abs(p.y - e.y) <= 28;
            if (canFinishClaw) {
              e.facing = p.x >= e.x ? 1 : -1;
              e.attackKind = 'uppercut_right';
              e.comboStep = 0;
              e.animTimer = 0;
              e.stateTimer = isChamp ? 0.34 : isContender ? 0.37 : 0.4;
              e.hasHitThisSwing = false;
              e.vx = e.facing * 175;
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x + e.facing * 16, e.y, 30, '#f8fafc', 12, 'spark');
              this.spawnFloatingText(e.x, e.y, 58, 'TIGER CLAW!', '#f8fafc');
            } else {
              e.state = 'idle';
              e.attackKind = null;
              e.comboStep = 0;
              e.aiCooldown = isChamp ? 0.1 : isContender ? 0.15 : 0.22;
            }
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        if (isWhiteTigerClaw && Math.random() < 0.65) {
          this.spawnImpactParticles(
            e.x + e.facing * 16,
            e.y,
            28,
            Math.random() < 0.6 ? '#f8fafc' : '#38bdf8',
            3,
            'spark'
          );
        }

        if (isClownPowerRush) {
          // Clown Boxer's most powerful punch: charges fiery fist, rockets straight into the fighter, hits hard, and KEEPS GOING past them across the ring!
          const rushSpeed = isChamp ? 248 : isContender ? 228 : 206;
          if (e.animTimer < 0.11) {
            // Brief fiery charge-up on his tricycle while locking onto player's lane
            e.facing = p.x >= e.x ? 1 : -1;
            e.x += e.facing * 42 * dt;
            e.y += Math.max(-135, Math.min(135, (p.y - e.y) * 5.2)) * dt;
            if (Math.random() < 0.65) {
              this.spawnImpactParticles(
                e.x - e.facing * 12,
                e.y,
                28,
                '#fb923c',
                2,
                'spark'
              );
            }
          } else {
            // Blazing drive-by rush: blast straight through the opponent and keep going!
            e.vx = e.facing * rushSpeed;
            e.x += e.vx * dt;
            if (!e.hasHitThisSwing && e.animTimer < 0.34) {
              e.y += Math.max(-95, Math.min(95, (p.y - e.y) * 3.4)) * dt;
            }
            if (Math.random() < 0.72) {
              this.spawnImpactParticles(
                e.x - e.facing * 10,
                e.y,
                6,
                '#f8fafc',
                2,
                'dust'
              );
              this.spawnImpactParticles(
                e.x + e.facing * 14,
                e.y,
                28,
                e.animTimer >= 0.22 ? '#facc15' : '#fb923c',
                3,
                'spark'
              );
            }
            if (
              !e.hasHitThisSwing &&
              e.animTimer >= 0.18 &&
              Math.abs(p.x - e.x) <= 58 &&
              Math.abs(p.y - e.y) <= 26
            ) {
              e.hasHitThisSwing = true;
              this.spawnImpactParticles(
                e.x + e.facing * 20,
                e.y,
                30,
                '#facc15',
                12,
                'spark'
              );
              this.spawnImpactParticles(
                e.x + e.facing * 18,
                e.y,
                28,
                '#f97316',
                10,
                'spark'
              );
              this.resolveEnemyStrike(e);
            }
          }
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) {
            // Keep rolling fast around the ring looking for his next rush opening!
            e.state = 'idle';
            e.attackKind = null;
            e.comboStep = 0;
            e.vx = 0;
            e.aiRetreatTimer = isChamp ? 0.65 : isContender ? 0.78 : 0.92;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.aiCooldown = isChamp ? 0.2 : isContender ? 0.28 : 0.36;
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        if (isTwinDoubleSmash) {
          // Rush Twins Double-Fisted Smash: sprints in -> raises both fists overhead -> slams down with explosive burst!
          const sprintSpeed = isChamp ? 236 : isContender ? 216 : 194;
          if (e.animTimer < 0.24) {
            e.facing = p.x >= e.x ? 1 : -1;
            const distToTarget = Math.abs(p.x - e.x);
            if (distToTarget > 40) {
              e.vx = e.facing * sprintSpeed;
              e.x += e.vx * dt;
            } else {
              e.vx *= Math.pow(0.1, dt);
              e.x += e.vx * dt;
              // Close enough already — transition straight into overhead fist raise!
              e.animTimer = Math.max(e.animTimer, 0.24);
            }
            e.y += Math.max(-140, Math.min(140, (p.y - e.y) * 5.2)) * dt;
            if (Math.random() < 0.55) {
              this.spawnImpactParticles(e.x - e.facing * 10, e.y, 3, '#e2e8f0', 1, 'dust');
            }
          } else if (e.animTimer < 0.44) {
            // Overhead raise -> heavy downward hammer lunge
            e.vx = e.facing * (e.animTimer < 0.34 ? 48 : 118);
            e.x += e.vx * dt;
            e.y += Math.max(-90, Math.min(90, (p.y - e.y) * 3.2)) * dt;
          } else {
            e.x += e.vx * dt;
            e.vx *= Math.pow(0.04, dt);
            if (!e.hasHitThisSwing) {
              e.hasHitThisSwing = true;
              this.spawnImpactParticles(e.x + e.facing * 18, e.y, 18, '#facc15', 14, 'spark');
              this.spawnImpactParticles(e.x + e.facing * 18, e.y, 6, '#f97316', 10, 'dust');
              this.resolveEnemyStrike(e);
            }
          }
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) {
            e.state = 'idle';
            e.attackKind = null;
            e.comboStep = 0;
            e.vx = 0;
            e.aiCooldown = isChamp ? 0.24 : isContender ? 0.3 : 0.36;
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        if (isTwinTuckRoll) {
          // Rush Twins Tuck & Roll: fast low spinning cannonball roll — curves smoothly even from an odd diagonal front angle!
          const rollSpeed = isChamp ? 322 : isContender ? 296 : 272;
          if (e.animTimer < 0.08) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.x += e.facing * 58 * dt;
            e.y += Math.max(-220, Math.min(220, (p.y - e.y) * 7.5)) * dt;
            this.spawnImpactParticles(e.x - e.facing * 10, e.y, 3, '#f8fafc', 2, 'dust');
          } else if (e.animTimer < 0.5) {
            e.vx = e.facing * rollSpeed;
            e.x += e.vx * dt;
            if (!e.hasHitThisSwing && e.animTimer < 0.44) {
              // Strong diagonal homing so angled/front-edge barrel rolls cut cleanly into Under Dog's feet
              e.y += Math.max(-210, Math.min(210, (p.y - e.y) * 6.4)) * dt;
            }
            if (Math.random() < 0.82) {
              this.spawnImpactParticles(e.x - e.facing * 12, e.y, 4, '#e2e8f0', 2, 'dust');
            }
            if (
              !e.hasHitThisSwing &&
              e.animTimer >= 0.1 &&
              Math.abs(p.x - e.x) >= 16 &&
              Math.abs(p.x - e.x) <= 58 &&
              Math.abs(p.y - e.y) <= 26
            ) {
              e.hasHitThisSwing = true;
              e.vx *= 0.45;
              this.spawnImpactParticles(e.x + e.facing * 14, e.y, 18, '#facc15', 14, 'spark');
              this.spawnImpactParticles(e.x + e.facing * 12, e.y, 8, '#fb7185', 10, 'dust');
              this.resolveEnemyStrike(e);
              // Transition smoothly into kneeling recovery right after bowling through Under Dog
              e.animTimer = Math.max(e.animTimer, 0.48);
              e.stateTimer = Math.min(e.stateTimer, 0.15);
            }
          } else {
            e.x += e.vx * dt;
            e.vx *= Math.pow(0.04, dt);
          }
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) {
            e.state = 'idle';
            e.attackKind = null;
            e.comboStep = 0;
            e.vx = 0;
            e.aiCooldown = Math.max(e.aiCooldown, isChamp ? 0.14 : isContender ? 0.18 : 0.22);
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        if (isTwinFlyingElbow) {
          // Rush Twins Rushing Flying Elbow: fast sprint -> leap -> airborne flying elbow rush -> explosive impact -> crouched landing!
          const elbowSpeed = isChamp ? 276 : isContender ? 252 : 228;
          if (e.animTimer < 0.19) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.vx = e.facing * (elbowSpeed * 0.78);
            e.x += e.vx * dt;
            e.y += Math.max(-145, Math.min(145, (p.y - e.y) * 5.2)) * dt;
            if (Math.abs(p.x - e.x) <= 78) {
              e.animTimer = Math.max(e.animTimer, 0.19);
            }
          } else if (e.animTimer < 0.54) {
            if (!e.hasHitThisSwing) {
              e.vx = e.facing * elbowSpeed;
              e.x += e.vx * dt;
              if (e.animTimer < 0.36) {
                e.y += Math.max(-110, Math.min(110, (p.y - e.y) * 3.8)) * dt;
              }
              if (Math.random() < 0.65) {
                this.spawnImpactParticles(e.x - e.facing * 12, e.y, 24, '#fde047', 2, 'spark');
              }
              if (
                e.animTimer >= 0.25 &&
                Math.abs(p.x - e.x) <= 60 &&
                Math.abs(p.y - e.y) <= 26
              ) {
                e.hasHitThisSwing = true;
                e.animTimer = Math.max(e.animTimer, 0.42);
                e.vx *= 0.32;
                e.stateTimer = Math.min(e.stateTimer, 0.2);
                this.spawnImpactParticles(e.x + e.facing * 20, e.y, 32, '#facc15', 14, 'spark');
                this.spawnImpactParticles(e.x + e.facing * 18, e.y, 28, '#f97316', 10, 'spark');
                this.resolveEnemyStrike(e);
              }
            } else {
              e.x += e.vx * dt;
              e.vx *= Math.pow(0.05, dt);
            }
          } else {
            e.x += e.vx * dt;
            e.vx *= Math.pow(0.03, dt);
          }
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) {
            e.state = 'idle';
            e.attackKind = null;
            e.comboStep = 0;
            e.vx = 0;
            e.aiCooldown = isChamp ? 0.24 : isContender ? 0.3 : 0.36;
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        if (isAlleyScrappy && e.attackKind === 'straight') {
          // Southside Scrappy Heavy Lunging Bite: coiled step -> leaping jaws -> explosive starburst CHOMP!
          const lungeSpeed = isChamp ? 248 : isContender ? 224 : 196;
          if (e.animTimer < 0.08) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.x += e.facing * 52 * dt;
            e.y += Math.max(-135, Math.min(135, (p.y - e.y) * 5.0)) * dt;
          } else if (e.animTimer < 0.25) {
            if (!e.hasHitThisSwing) {
              e.vx = e.facing * lungeSpeed;
              e.x += e.vx * dt;
              e.y += Math.max(-105, Math.min(105, (p.y - e.y) * 3.8)) * dt;
              if (Math.random() < 0.65) {
                this.spawnImpactParticles(e.x - e.facing * 10, e.y, 4, '#fb923c', 2, 'dust');
              }
              if (
                e.animTimer >= 0.16 &&
                Math.abs(p.x - e.x) <= 58 &&
                Math.abs(p.y - e.y) <= 24
              ) {
                e.hasHitThisSwing = true;
                e.animTimer = Math.max(e.animTimer, 0.21);
                e.vx *= 0.28;
                e.stateTimer = Math.min(e.stateTimer, 0.14);
                this.spawnImpactParticles(e.x + e.facing * 18, e.y, 28, '#facc15', 10, 'spark');
                this.spawnImpactParticles(e.x + e.facing * 16, e.y, 24, '#f97316', 8, 'spark');
                this.resolveEnemyStrike(e);
              }
            } else {
              e.x += e.vx * dt;
              e.vx *= Math.pow(0.04, dt);
            }
          } else {
            if (!e.hasHitThisSwing) {
              e.hasHitThisSwing = true;
              this.resolveEnemyStrike(e);
            }
            e.x += e.vx * dt;
            e.vx *= Math.pow(0.04, dt);
          }
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) {
            e.state = 'idle';
            e.attackKind = null;
            e.comboStep = 0;
            e.vx = 0;
            e.aiCooldown = isChamp ? 0.22 : isContender ? 0.28 : 0.34;
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        if (isTwinFlyingHeadbutt) {
          // Rush Twins Flying Headbutt: crouch launch -> airborne torpedo dive -> exploding headbutt -> stumble & hands/knees recovery!
          const diveSpeed = isChamp ? 286 : isContender ? 260 : 234;
          if (e.animTimer < 0.11) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.x += e.facing * 32 * dt;
            e.y += Math.max(-155, Math.min(155, (p.y - e.y) * 5.6)) * dt;
            this.spawnImpactParticles(e.x - e.facing * 8, e.y, 4, '#f8fafc', 2, 'dust');
          } else if (e.animTimer < 0.42) {
            if (!e.hasHitThisSwing) {
              e.vx = e.facing * diveSpeed;
              e.x += e.vx * dt;
              if (e.animTimer < 0.28) {
                e.y += Math.max(-110, Math.min(110, (p.y - e.y) * 3.8)) * dt;
              }
              if (Math.random() < 0.7) {
                this.spawnImpactParticles(e.x - e.facing * 14, e.y, 26, '#fb923c', 2, 'spark');
              }
              if (
                e.animTimer >= 0.15 &&
                Math.abs(p.x - e.x) <= 58 &&
                Math.abs(p.y - e.y) <= 26
              ) {
                e.hasHitThisSwing = true;
                e.animTimer = Math.max(e.animTimer, 0.28);
                e.vx *= 0.34;
                e.stateTimer = Math.min(e.stateTimer, 0.34);
                this.spawnImpactParticles(e.x + e.facing * 20, e.y, 34, '#facc15', 15, 'spark');
                this.spawnImpactParticles(e.x + e.facing * 18, e.y, 30, '#ef4444', 10, 'spark');
                this.resolveEnemyStrike(e);
              }
            } else {
              e.x += e.vx * dt;
              e.vx *= Math.pow(0.05, dt);
            }
          } else {
            e.x += e.vx * dt;
            e.vx *= Math.pow(0.03, dt);
          }
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) {
            e.state = 'idle';
            e.attackKind = null;
            e.comboStep = 0;
            e.vx = 0;
            e.aiCooldown = isChamp ? 0.26 : isContender ? 0.32 : 0.38;
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        if (isTwinSpinBackfist) {
          // Rush Twins Rushing Spinning Backfist: fast sprint -> whipping spin -> exploding haymaker!
          const spinSpeed = isChamp ? 248 : isContender ? 226 : 204;
          if (e.animTimer < 0.22) {
            e.facing = p.x >= e.x ? 1 : -1;
            const distToTarget = Math.abs(p.x - e.x);
            if (distToTarget > 46) {
              e.vx = e.facing * spinSpeed;
              e.x += e.vx * dt;
            } else {
              e.vx *= Math.pow(0.1, dt);
              e.x += e.vx * dt;
              e.animTimer = Math.max(e.animTimer, 0.22);
            }
            e.y += Math.max(-135, Math.min(135, (p.y - e.y) * 4.8)) * dt;
          } else if (e.animTimer < 0.38) {
            e.vx = e.facing * 110;
            e.x += e.vx * dt;
          } else {
            e.x += e.vx * dt;
            e.vx *= Math.pow(0.04, dt);
            if (!e.hasHitThisSwing) {
              e.hasHitThisSwing = true;
              this.spawnImpactParticles(e.x + e.facing * 20, e.y, 32, '#facc15', 14, 'spark');
              this.spawnImpactParticles(e.x + e.facing * 18, e.y, 28, '#f97316', 10, 'spark');
              this.resolveEnemyStrike(e);
            }
          }
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) {
            e.state = 'idle';
            e.attackKind = null;
            e.comboStep = 0;
            e.vx = 0;
            e.aiCooldown = isChamp ? 0.24 : isContender ? 0.3 : 0.36;
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        if (isTwinShoulderRush) {
          // Rush Twins Sliding Shoulder Block:
          // - Standard / Solo Unblockable (comboStep === 8): fast sliding shoulder tackle
          // - Alley-Oop Mid-Air Catch (comboStep === 7): rockets in to slam Under Dog out of the air after Rear Twin's Barrel Roll launch!
          const isAlleyOopCatch = e.comboStep === 7;
          const isSoloUnblockable = e.comboStep === 8;
          const baseRushSpeed = isChamp ? 275 : isContender ? 252 : 228;
          const rushSpeed = isAlleyOopCatch
            ? Math.max(335, Math.min(440, Math.abs(p.x - e.x) * 3.15))
            : isSoloUnblockable
            ? baseRushSpeed + 34
            : baseRushSpeed;
          const windupDur = isAlleyOopCatch ? 0.06 : 0.08;
          if (e.animTimer < windupDur) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.x += e.facing * (isAlleyOopCatch ? 55 : 26) * dt;
            e.y += Math.max(-210, Math.min(210, (p.y - e.y) * (isAlleyOopCatch ? 8.5 : 6.0))) * dt;
            this.spawnImpactParticles(
              e.x - e.facing * 10,
              e.y,
              isSoloUnblockable ? 24 : 3,
              isSoloUnblockable ? '#ef4444' : isAlleyOopCatch ? '#facc15' : '#e2e8f0',
              isSoloUnblockable || isAlleyOopCatch ? 4 : 2,
              isSoloUnblockable || isAlleyOopCatch ? 'spark' : 'dust'
            );
          } else {
            if (!e.hasHitThisSwing) {
              if (isAlleyOopCatch && e.animTimer < 0.14 && Math.abs(p.x - e.x) > 8) {
                e.facing = p.x >= e.x ? 1 : -1;
              }
              e.vx = e.facing * rushSpeed;
              e.x += e.vx * dt;
              if (e.animTimer < (isAlleyOopCatch ? 0.56 : 0.32)) {
                const maxVyTrack = isAlleyOopCatch ? 225 : 105;
                e.y += Math.max(-maxVyTrack, Math.min(maxVyTrack, (p.y - e.y) * (isAlleyOopCatch ? 6.4 : 3.6))) * dt;
              }
              if (Math.random() < (isSoloUnblockable || isAlleyOopCatch ? 0.92 : 0.78)) {
                this.spawnImpactParticles(
                  e.x - e.facing * 14,
                  e.y,
                  isSoloUnblockable ? 24 : 4,
                  isSoloUnblockable ? '#ef4444' : isAlleyOopCatch ? '#facc15' : '#f8fafc',
                  isSoloUnblockable || isAlleyOopCatch ? 3 : 2,
                  isSoloUnblockable || isAlleyOopCatch ? 'spark' : 'dust'
                );
              }
              const hitAirJuggle =
                isAlleyOopCatch &&
                e.animTimer >= 0.1 &&
                this.twinAirJuggleTimer > 0 &&
                p.state === 'knockdown' &&
                p.z > 5 &&
                Math.abs(p.x - e.x) <= 64 &&
                Math.abs(p.y - e.y) <= 32;
              const hitStanding =
                !isAlleyOopCatch &&
                e.animTimer >= 0.12 &&
                Math.abs(p.x - e.x) >= 16 &&
                Math.abs(p.x - e.x) <= 58 &&
                Math.abs(p.y - e.y) <= 24;
              if (hitAirJuggle || hitStanding) {
                e.hasHitThisSwing = true;
                // Jump straight to the rush5 golden shoulder-slam impact explosion frame!
                e.animTimer = Math.max(e.animTimer, 0.42);
                e.vx *= 0.32;
                e.stateTimer = Math.min(e.stateTimer, 0.14);
                this.spawnImpactParticles(
                  e.x + e.facing * 18,
                  e.y,
                  hitAirJuggle ? Math.max(28, p.z + 20) : 28,
                  isSoloUnblockable ? '#ef4444' : '#facc15',
                  hitAirJuggle ? 18 : 14,
                  'spark'
                );
                this.spawnImpactParticles(
                  e.x + e.facing * 16,
                  e.y,
                  hitAirJuggle ? Math.max(26, p.z + 16) : 26,
                  '#f97316',
                  hitAirJuggle ? 14 : 10,
                  'spark'
                );
                this.resolveEnemyStrike(e);
              }
            } else {
              e.x += e.vx * dt;
              e.vx *= Math.pow(0.06, dt);
            }
          }
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) {
            e.state = 'idle';
            e.attackKind = null;
            e.comboStep = 0;
            e.vx = 0;
            e.aiCooldown = Math.max(e.aiCooldown, isChamp ? 0.22 : isContender ? 0.28 : 0.34);
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        if (isGreatestSlideJab) {
          // 4-step Bee Sting Shuffle Punch: dynamically glides straight in from sweet-spot range & snaps forward into the starburst sting!
          if (e.animTimer < 0.25) {
            if (Math.abs(p.x - e.x) > 4) {
              e.facing = p.x >= e.x ? 1 : -1;
            }
            const isOffTarget = e.comboStep === 9;
            const targetSlideY = isOffTarget
              ? p.y + (e.aiStrafeDir >= 0 ? 1 : -1) * 18
              : p.y;
            const desiredPocketX = p.x - e.facing * 48;
            const toPocket = (desiredPocketX - e.x) * e.facing;
            if (toPocket > 0) {
              const stepSpeed = Math.min(460, Math.max(115, toPocket * 8.6));
              e.x += e.facing * Math.min(toPocket, stepSpeed * dt);
            } else if (toPocket < -6) {
              // Keep clean arm's-length boxing space instead of colliding chest-to-chest
              e.x -= e.facing * Math.min(130 * dt, -toPocket * 0.65);
            }
            e.y += Math.max(-245, Math.min(245, (targetSlideY - e.y) * 10.4)) * dt;
            if (Math.random() < 0.65) {
              this.spawnImpactParticles(
                e.x - e.facing * 8,
                e.y,
                3,
                '#f8fafc',
                2,
                'dust'
              );
            }
          } else {
            e.x += e.vx * dt;
            e.vx *= Math.pow(0.05, dt);
            if (!e.hasHitThisSwing) {
              if (Math.abs(p.x - e.x) > 2) {
                e.facing = p.x >= e.x ? 1 : -1;
              }
              e.hasHitThisSwing = true;
              this.spawnImpactParticles(
                e.x + e.facing * 20,
                e.y,
                30,
                '#facc15',
                8,
                'spark'
              );
              this.spawnImpactParticles(
                e.x + e.facing * 22,
                e.y,
                30,
                '#f97316',
                9,
                'spark'
              );
              this.resolveEnemyStrike(e);
            }
          }
          e.stateTimer -= dt;
          if (e.stateTimer <= 0) {
            // Immediately shuffle his feet right back out to safe circling perimeter at the end of his punch!
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'dodge';
            e.greatestPhase = 'retreat_shuffle';
            e.attackKind = null;
            e.comboStep = 0;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.44 : isContender ? 0.5 : 0.56;
            e.vx = 0;
            e.vy = 0;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.aiCooldown = isChamp ? 0.08 : isContender ? 0.12 : 0.16;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x, e.y, 4, '#f8fafc', 7, 'dust');
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        if (isChampKoFinisher) {
          // Frame 1 (ko0, back turned to camera): holds for a difficulty-scaled timeable counter window
          // (longest on Rookie, shorter on Contender, tightest on Champion), then ko1 -> ko2 speed dash -> ko3 golden explosion!
          const champKoHold = this.getChampKoHoldDuration();
          if (e.animTimer < champKoHold) {
            e.vx = 0;
            if (Math.abs(p.x - e.x) > 4) {
              e.facing = p.x >= e.x ? 1 : -1;
            }
            e.y += Math.max(-68, Math.min(68, (p.y - e.y) * 2.8)) * dt;
            if (Math.random() < 0.42) {
              this.spawnImpactParticles(
                e.x + (Math.random() - 0.5) * 18,
                e.y,
                16 + Math.random() * 24,
                '#facc15',
                2,
                'spark'
              );
            }
          } else if (e.animTimer < champKoHold + 0.12) {
            if (Math.abs(p.x - e.x) > 4) {
              e.facing = p.x >= e.x ? 1 : -1;
            }
            e.y += Math.max(-135, Math.min(135, (p.y - e.y) * 5.2)) * dt;
            if (Math.random() < 0.55) {
              this.spawnImpactParticles(
                e.x + (Math.random() - 0.5) * 18,
                e.y,
                16 + Math.random() * 24,
                '#fde047',
                2,
                'spark'
              );
            }
          } else if (e.comboStep === 2) {
            e.comboStep = 0;
            e.facing = p.x >= e.x ? 1 : -1;
            const gapNow = Math.abs(p.x - e.x);
            e.vx = e.facing * Math.max(225, Math.min(450, gapNow * 3.55 + 88));
            e.vy = Math.max(-135, Math.min(135, (p.y - e.y) * 4.8));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x - e.facing * 8, e.y, 24, '#facc15', 9, 'spark');
            this.spawnImpactParticles(e.x - e.facing * 10, e.y, 4, '#f8fafc', 6, 'dust');
          }
        }

        if ((isGreatestFlurry || isGreatestRightCross) && Math.abs(p.x - e.x) < 48 && e.vx * e.facing > 0) {
          // Stop forward lunge at clean arm's-length boxing range so The Greatest never collides chest-to-chest!
          e.vx *= Math.pow(0.004, dt);
        }
        e.x += e.vx * dt;
        if (
          (isGreatestFlurry ||
            isGreatestRightCross ||
            isGypsyCounterCross ||
            isGypsyOverhand ||
            isGypsyExplodeStage ||
            isStoneSlideCombo ||
            (isSweetScience &&
              (e.attackKind === 'hook' || e.attackKind === 'uppercut_left'))) &&
          !e.hasHitThisSwing
        ) {
          if (Math.abs(p.x - e.x) > 3) {
            e.facing = p.x >= e.x ? 1 : -1;
          }
          e.y += Math.max(-175, Math.min(175, (p.y - e.y) * 6.8)) * dt;
        } else if (
          isTheChamp &&
          !e.hasHitThisSwing &&
          !(isChampKoFinisher && e.animTimer < this.getChampKoHoldDuration())
        ) {
          if (Math.abs(p.x - e.x) > 3) {
            e.facing = p.x >= e.x ? 1 : -1;
          }
          e.y += Math.max(-115, Math.min(115, (p.y - e.y) * 4.2)) * dt;
        } else if (isDuelOpponent && !e.hasHitThisSwing) {
          if (Math.abs(p.x - e.x) > 0.5) {
            e.facing = p.x >= e.x ? 1 : -1;
          }
          // Stop radial lunge right in the pocket on the enemy's current angle instead of pulling them sideways
          if (Math.hypot(p.x - e.x, p.y - e.y) < 26) {
            e.vx *= Math.pow(0.004, dt);
            e.vy *= Math.pow(0.004, dt);
          }
        }
        if ((isGypsy || isGreatestFlurry || isGreatestRightCross || isStoneSlideCombo || isDuelOpponent) && e.vy !== 0) {
          e.y += e.vy * dt;
          e.vy *= Math.pow(0.08, dt);
        }
        e.vx *= Math.pow(
          isChampKoFinisher ||
            isChampFreqPunch ||
            isGypsyCounterCross ||
            isGypsyExplodeStage ||
            isGypsyOverhand ||
            isGhostSlideJab ||
            isGreatestFlurry ||
            isGreatestRightCross ||
            isStoneSlideCombo
            ? 0.25
            : 0.06,
          dt
        );
        if (
          (isChampKoFinisher ||
            isChampFreqPunch ||
            isChampBodyShot ||
            isGreatestRightCross ||
            isGypsyCounterCross ||
            isGypsyExplodeStage ||
            isGhostSlideJab ||
            isStoneSlideCombo) &&
          Math.abs(e.vx) > 45 &&
          Math.random() < 0.48
        ) {
          this.spawnImpactParticles(
            e.x - e.facing * 6,
            e.y,
            isChampKoFinisher || isGypsyExplodeStage || isStoneSlideCombo ? 18 : 2,
            isGypsyCounterCross
              ? '#ffffff'
              : isGypsyExplodeStage || isStoneSlideCombo
              ? '#fb923c'
              : isGhostSlideJab
              ? '#e2e8f0'
              : '#fde047',
            2,
            isChampKoFinisher || isGypsyExplodeStage || isStoneSlideHit2 ? 'spark' : 'dust'
          );
        }
        e.stateTimer -= dt;
        if (
          !e.hasHitThisSwing &&
          e.stateTimer <= this.getStrikeActiveThreshold(e.attackKind)
        ) {
          e.hasHitThisSwing = true;
          this.resolveEnemyStrike(e);
        }
        if (e.stateTimer <= 0) {
          if ((e.jabSetupLeft ?? 0) > 0) {
            // Tactical 3-4 Jab Setup: snap rapid rhythmic jabs forward to pressure guard and set up the big payoff shot!
            const outOfSetupRange =
              p.state === 'knockdown' ||
              p.state === 'victory' ||
              Math.abs(p.x - e.x) > 108 ||
              Math.abs(p.y - e.y) > 40;
            if (outOfSetupRange) {
              e.jabSetupLeft = 0;
              e.jabSetupFinisher = null;
            } else {
              e.jabSetupLeft = (e.jabSetupLeft ?? 1) - 1;
              e.facing = p.x >= e.x ? 1 : -1;
              e.attackKind = 'jab';
              e.comboStep = 0;
              e.joeThreeHitActive = false;
              e.animTimer = 0;
              e.stateTimer = isChamp ? 0.135 : isContender ? 0.155 : 0.175;
              e.hasHitThisSwing = false;
              e.vx = e.facing * (isChamp ? 84 : isContender ? 76 : 66);
              e.vy = Math.max(-72, Math.min(72, (p.y - e.y) * 3.2));
              const isFinalSetupJab = e.jabSetupLeft === 0;
              arcadeAudio.playJabSnap(isFinalSetupJab);
              this.spawnImpactParticles(
                e.x + e.facing * 11,
                e.y,
                28,
                isFinalSetupJab ? '#facc15' : '#e2e8f0',
                isFinalSetupJab ? 8 : 4,
                'spark'
              );
              this.clampEnemyBounds(e, metrics);
              continue;
            }
          }
          if (e.jabSetupFinisher) {
            // Payoff Big Shot after 3-4 setup jabs — tailored to each Champion's signature power move!
            const fin = e.jabSetupFinisher;
            e.jabSetupFinisher = null;
            const inPayoffRange =
              p.state !== 'knockdown' &&
              p.state !== 'victory' &&
              Math.abs(p.x - e.x) <= 116 &&
              Math.abs(p.y - e.y) <= 44;
            if (inPayoffRange) {
              const distNow = Math.abs(p.x - e.x);
              e.facing = p.x >= e.x ? 1 : -1;
              e.attackKind = fin;
              e.joeThreeHitActive = false;
              e.animTimer = 0;
              e.hasHitThisSwing = false;
              e.comboStep = 0;

              let payoffTimer = isChamp ? 0.27 : isContender ? 0.3 : 0.33;
              let payoffVx = 128;
              let payoffColor = '#facc15';
              let callout: string | null = 'POWER SHOT!';

              if (isJoe) {
                if (fin === 'hook') {
                  e.comboStep = 1; // 2-Hit Ducking Power (hittable!)
                  payoffTimer = isChamp ? 0.25 : isContender ? 0.28 : 0.31;
                  payoffVx = 114;
                  payoffColor = '#fb923c';
                  callout = 'SETUP HOOK!';
                } else {
                  payoffTimer = isChamp ? 0.29 : isContender ? 0.32 : 0.35;
                  payoffVx = 144;
                  callout = 'SETUP HAYMAKER!';
                }
              } else if (isStone) {
                if (fin === 'body_blast_jab') {
                  e.comboStep = 1; // Stone Slide 1-2!
                  payoffTimer = isChamp ? 0.24 : isContender ? 0.26 : 0.29;
                  payoffVx = Math.max(178, Math.min(255, distNow * 2.8 + 86));
                  payoffColor = '#fb923c';
                  callout = 'STONE SLIDE!';
                } else {
                  payoffTimer = isChamp ? 0.26 : isContender ? 0.29 : 0.32;
                  payoffVx = 138;
                  callout = 'STONE KO!';
                }
              } else if (isHitman) {
                payoffTimer =
                  fin === 'hook'
                    ? isChamp
                      ? 0.26
                      : isContender
                      ? 0.29
                      : 0.32
                    : isChamp
                    ? 0.29
                    : isContender
                    ? 0.32
                    : 0.35;
                payoffVx = fin === 'hook' ? 112 : 104;
                payoffColor = '#fb923c';
                callout = fin === 'hook' ? 'BODY PAYOFF!' : 'CHOPPER RIGHT!';
              } else if (isPopMan) {
                if (fin === 'straight') {
                  e.animTimer = 0.22; // Punch-Pop Overdrive wall!
                  payoffTimer = isChamp ? 0.31 : isContender ? 0.34 : 0.37;
                  payoffVx = 64;
                  payoffColor = '#38bdf8';
                  callout = 'OVERDRIVE!';
                } else {
                  payoffTimer = isChamp ? 0.22 : isContender ? 0.24 : 0.27;
                  payoffVx = 92;
                  payoffColor = '#fb923c';
                  callout = 'EXPLOSIVE!';
                }
              } else if (isSweetScience) {
                if (fin === 'uppercut_left') {
                  e.comboStep = 11; // 2-stage Fiery Flurry payoff
                  payoffTimer = isChamp ? 0.21 : isContender ? 0.23 : 0.25;
                  payoffVx = 148;
                  payoffColor = '#f97316';
                  callout = 'FIERY FLURRY!';
                } else {
                  payoffTimer = isChamp ? 0.25 : isContender ? 0.27 : 0.3;
                  payoffVx = 168;
                  callout = 'POWER HOOK!';
                }
              } else if (isGypsy) {
                if (fin === 'hook') {
                  e.comboStep = 1; // 2-Hit Exploding Blast!
                  payoffTimer = isChamp ? 0.25 : isContender ? 0.28 : 0.3;
                  payoffVx = Math.max(150, Math.min(238, distNow * 3.0 + 76));
                  payoffColor = '#fb923c';
                  callout = 'SETUP BLAST!';
                } else {
                  payoffTimer = isChamp ? 0.24 : isContender ? 0.27 : 0.3;
                  payoffVx = 235;
                  callout = 'COUNTER CROSS!';
                }
              } else if (e.palette === 'street_red') {
                payoffTimer = isChamp ? 0.32 : isContender ? 0.35 : 0.38;
                payoffVx = 98;
                callout = 'POWER RIGHT!';
              } else if (isGreatest) {
                e.comboStep = 8;
                if (fin === 'hook') {
                  // Jabs -> Rapid 2-3x Bee-Sting chain -> THE GREATEST RIGHT CROSS!
                  e.greatestStingChainLeft = Math.random() < 0.45 ? 2 : 1;
                  e.greatestFinisherQueued = true;
                  payoffTimer = isChamp ? 0.24 : isContender ? 0.26 : 0.28;
                  payoffVx = 136;
                  payoffColor = '#fb923c';
                  callout = 'BEE STING!';
                } else if (fin === 'cross') {
                  e.greatestStingChainLeft = 0;
                  e.greatestFinisherQueued = false;
                  payoffTimer = isChamp ? 0.3 : isContender ? 0.32 : 0.34;
                  payoffVx = Math.max(122, Math.min(220, distNow * 3.4 + 92));
                  payoffColor = '#facc15';
                  callout = 'GREATEST CROSS!';
                } else {
                  e.greatestStingChainLeft = 0;
                  e.greatestFinisherQueued = false;
                  payoffTimer = 0.4;
                  payoffVx = 92;
                  callout = 'STARBURST!';
                }
              } else if (isTheChamp) {
                payoffTimer = isChamp ? 0.33 : isContender ? 0.35 : 0.37;
                payoffVx = 96;
                callout = 'GOLDEN ARC!';
              }

              e.stateTimer = payoffTimer;
              e.vx = e.facing * payoffVx;
              e.vy = Math.max(-108, Math.min(108, (p.y - e.y) * 3.8));
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(
                e.x + e.facing * 12,
                e.y,
                30,
                payoffColor,
                9,
                'spark'
              );
              if (callout) {
                this.spawnFloatingText(e.x, e.y, 56, callout, payoffColor);
              }
              this.clampEnemyBounds(e, metrics);
              continue;
            }
          }
          if (isGreatest && e.attackKind === 'hook') {
            // Rapid 2-3x Bee-Sting chain flowing directly into THE GREATEST RIGHT CROSS power finisher!
            const canContinueGreatestChain =
              p.state !== 'knockdown' &&
              p.state !== 'victory' &&
              p.hp > 0 &&
              Math.abs(p.x - e.x) <= 132 &&
              Math.abs(p.y - e.y) <= 44;
            if (canContinueGreatestChain && (e.greatestStingChainLeft ?? 0) > 0) {
              e.greatestStingChainLeft = (e.greatestStingChainLeft ?? 1) - 1;
              e.facing = p.x >= e.x ? 1 : -1;
              e.attackKind = 'hook';
              e.comboStep = 8;
              e.animTimer = 0;
              e.stateTimer = isChamp ? 0.22 : isContender ? 0.24 : 0.26;
              e.hasHitThisSwing = false;
              const distChain = Math.abs(p.x - e.x);
              e.vx = e.facing * Math.max(88, Math.min(182, Math.max(0, distChain - 26) * 4.2 + 88));
              e.vy = Math.max(-145, Math.min(145, (p.y - e.y) * 5.2));
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x + e.facing * 12, e.y, 30, '#fb923c', 7, 'spark');
              this.spawnImpactParticles(e.x + e.facing * 14, e.y, 30, '#facc15', 6, 'spark');
              this.spawnFloatingText(e.x, e.y, 54, 'RAPID STING!', '#fb923c');
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            if (canContinueGreatestChain && e.greatestFinisherQueued) {
              e.greatestFinisherQueued = false;
              e.greatestStingChainLeft = 0;
              e.facing = p.x >= e.x ? 1 : -1;
              e.attackKind = 'cross';
              e.comboStep = 8;
              e.animTimer = 0;
              e.stateTimer = isChamp ? 0.3 : isContender ? 0.32 : 0.34;
              e.hasHitThisSwing = false;
              const distFin = Math.abs(p.x - e.x);
              e.vx = e.facing * Math.max(125, Math.min(230, Math.max(0, distFin - 24) * 3.8 + 115));
              e.vy = Math.max(-145, Math.min(145, (p.y - e.y) * 5.2));
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x - e.facing * 8, e.y, 4, '#f8fafc', 7, 'dust');
              this.spawnImpactParticles(e.x + e.facing * 14, e.y, 30, '#facc15', 11, 'spark');
              this.spawnImpactParticles(e.x + e.facing * 16, e.y, 30, '#38bdf8', 9, 'spark');
              this.spawnFloatingText(e.x, e.y, 56, 'GREATEST CROSS!', '#facc15');
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            e.greatestStingChainLeft = 0;
            e.greatestFinisherQueued = false;
          }
          if (isTheChamp && e.attackKind === 'body_blast_jab' && e.comboStep === 7) {
            // The Champ's close-range 1-2 Body Shot combo: Body Hook -> Heavy Digging Body Rip!
            e.facing = p.x >= e.x ? 1 : -1;
            e.attackKind = 'body_blast_cross';
            e.comboStep = 0;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.24 : isContender ? 0.26 : 0.28;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 72;
            e.vy = Math.max(-88, Math.min(88, (p.y - e.y) * 3.6));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 12, e.y, 18, '#fde047', 7, 'spark');
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isGypsy && e.attackKind === 'hook' && e.comboStep === 1) {
            // Stage 2 of Gypsy King's devastating 2-punch combo: laser-tracked Exploding Impact Power Blast!
            const distNow = Math.abs(p.x - e.x);
            e.facing = p.x >= e.x ? 1 : -1;
            e.attackKind = 'straight';
            e.comboStep = 0;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.3 : isContender ? 0.33 : 0.36;
            e.hasHitThisSwing = false;
            e.vx = e.facing * Math.max(185, Math.min(315, distNow * 3.9 + 92));
            e.vy = Math.max(-145, Math.min(145, (p.y - e.y) * 5.2));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x, e.y, 24, '#fb923c', 9, 'spark');
            this.spawnImpactParticles(e.x + e.facing * 8, e.y, 26, '#facc15', 6, 'spark');
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isJoe && e.comboStep === 10) {
            // Smoke's normal upright 1-2 boxing combo: Jab -> normal Right Cross (fully hittable!)
            e.facing = p.x >= e.x ? 1 : -1;
            e.attackKind = 'cross';
            e.comboStep = 0;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.25 : isContender ? 0.28 : 0.31;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 72;
            arcadeAudio.playWhoosh();
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isJoe && e.comboStep > 0) {
            // Smoke's ducking special combos:
            // 3-Hit Special: hook (comboStep 2) -> cross (comboStep 1) -> straight (comboStep 0)
            // 2-Hit Ducking: hook (comboStep 1) -> cross (comboStep 0)
            e.facing = p.x >= e.x ? 1 : -1;
            const nextKind: AttackKind =
              e.comboStep >= 2 || e.attackKind === 'hook' ? 'cross' : 'straight';
            e.attackKind = nextKind;
            e.comboStep = e.comboStep - 1;
            e.animTimer = 0;
            e.stateTimer =
              nextKind === 'straight'
                ? isChamp
                  ? 0.3
                  : isContender
                  ? 0.33
                  : 0.36
                : isChamp
                ? 0.25
                : isContender
                ? 0.27
                : 0.3;
            e.hasHitThisSwing = false;
            e.vx = e.facing * (nextKind === 'straight' ? 148 : 118);
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(
              e.x + e.facing * 12,
              e.y,
              28,
              nextKind === 'straight' ? '#fde047' : '#fb923c',
              nextKind === 'straight' ? 9 : 6,
              'spark'
            );
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isHitman && e.comboStep > 0) {
            // Hitman's crisp 2-hit combinations:
            // jab (comboStep 1) -> Signature Chopper Right ('straight')
            // jab (comboStep 2) -> Fiery Body Shot ('hook')
            // cross (comboStep 1) -> Body Shot or Chopper Right
            // hook (comboStep 1) -> Body-to-Head Signature Chopper Right ('straight')
            e.facing = p.x >= e.x ? 1 : -1;
            const nextKind: AttackKind =
              e.attackKind === 'jab'
                ? e.comboStep === 2
                  ? 'hook'
                  : 'straight'
                : e.attackKind === 'hook'
                ? 'straight'
                : Math.random() < 0.52
                ? 'straight'
                : 'hook';
            e.attackKind = nextKind;
            e.comboStep = 0;
            e.animTimer = 0;
            e.stateTimer =
              nextKind === 'hook'
                ? isChamp
                  ? 0.24
                  : isContender
                  ? 0.27
                  : 0.3
                : isChamp
                ? 0.27
                : isContender
                ? 0.3
                : 0.33;
            e.hasHitThisSwing = false;
            e.vx = e.facing * (nextKind === 'straight' ? 112 : 102);
            e.vy = Math.max(-88, Math.min(88, (p.y - e.y) * 3.4));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(
              e.x + e.facing * 12,
              e.y,
              nextKind === 'hook' ? 22 : 32,
              nextKind === 'straight' ? '#facc15' : '#fb923c',
              7,
              'spark'
            );
            if (nextKind === 'straight' && Math.random() < 0.55) {
              this.spawnFloatingText(e.x, e.y, 54, 'CHOPPER RIGHT!', '#facc15');
            }
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isCoach && e.comboStep > 0) {
            // Coach's versatile combos:
            // - Stick-and-move 1-2 (comboStep === 10 -> crisp 'cross' then immediate swirl-shuffle out!)
            // - Ducking Overhand (3) -> Jab (2) -> Cross (1) -> Fiery Power Straight (0), with clean vertical tracking!
            const targetGone =
              p.state === 'knockdown' ||
              p.hp <= 0 ||
              Math.abs(p.x - e.x) > 88 ||
              Math.abs(p.y - e.y) > 34;
            if (!targetGone) {
              e.facing = p.x >= e.x ? 1 : -1;
              const isStickAndMove = e.comboStep === 10;
              const nextKind: AttackKind = isStickAndMove
                ? 'cross'
                : e.comboStep >= 3
                ? 'jab'
                : e.comboStep === 2
                ? 'cross'
                : 'straight';
              e.attackKind = nextKind;
              e.comboStep = isStickAndMove ? 0 : e.comboStep - 1;
              e.animTimer = 0;
              e.stateTimer =
                nextKind === 'straight'
                  ? isChamp
                    ? 0.26
                    : isContender
                    ? 0.29
                    : 0.33
                  : isChamp
                  ? 0.16
                  : isContender
                  ? 0.18
                  : 0.21;
              e.hasHitThisSwing = false;
              e.vx = e.facing * (nextKind === 'straight' ? 148 : 102);
              e.vy = Math.max(-88, Math.min(88, (p.y - e.y) * 3.4));
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(
                e.x + e.facing * 12,
                e.y,
                28,
                nextKind === 'straight' ? '#facc15' : '#f8fafc',
                nextKind === 'straight' ? 9 : 5,
                'spark'
              );
              this.clampEnemyBounds(e, metrics);
              continue;
            }
          }
          if (isWhiteTiger && e.comboStep > 0) {
            // White Tiger relentless blitz combo: jab (3) -> hook (2) -> cross (1) -> TIGER CLAW FINISHER (uppercut_right, 0)!
            e.facing = p.x >= e.x ? 1 : -1;
            const nextKind: AttackKind =
              e.comboStep >= 3
                ? 'hook'
                : e.comboStep === 2
                ? 'cross'
                : 'uppercut_right';
            e.attackKind = nextKind;
            e.comboStep = e.comboStep - 1;
            e.animTimer = 0;
            const isFinisherClaw = nextKind === 'uppercut_right';
            e.stateTimer = isFinisherClaw
              ? isChamp
                ? 0.34
                : isContender
                ? 0.37
                : 0.4
              : isChamp
              ? 0.15
              : isContender
              ? 0.17
              : 0.19;
            e.hasHitThisSwing = false;
            e.vx = e.facing * (isFinisherClaw ? 182 : 112);
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(
              e.x + e.facing * 14,
              e.y,
              28,
              isFinisherClaw ? '#f8fafc' : '#fde047',
              isFinisherClaw ? 12 : 5,
              'spark'
            );
            if (isFinisherClaw) {
              this.spawnFloatingText(e.x, e.y, 58, 'TIGER CLAW!', '#f8fafc');
            }
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isStone && e.attackKind === 'body_blast_jab' && e.comboStep >= 1) {
            // Stone Hands' Go-To Sliding 2-Hit Combo — Hit 2: Cocked Right Arm -> Crushing Fiery Body Smash!
            const distNow = Math.abs(p.x - e.x);
            e.facing = p.x >= e.x ? 1 : -1;
            e.attackKind = 'body_blast_cross';
            e.comboStep = e.comboStep >= 2 ? 1 : 0;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.33 : isContender ? 0.35 : 0.38;
            e.hasHitThisSwing = false;
            e.vx = e.facing * Math.max(158, Math.min(272, distNow * 2.8 + 80));
            e.vy = Math.max(-115, Math.min(115, (p.y - e.y) * 4.2));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 12, e.y, 24, '#fb923c', 8, 'spark');
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 26, '#facc15', 5, 'spark');
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isStone && e.attackKind === 'body_blast_cross' && e.comboStep >= 1) {
            // Slid inside with his 2-hit go-to combo — now in close, hunt the KNOCKOUT punch!
            const inKoRange =
              p.state !== 'knockdown' &&
              Math.abs(p.x - e.x) <= 62 &&
              Math.abs(p.y - e.y) <= 28;
            if (inKoRange) {
              e.facing = p.x >= e.x ? 1 : -1;
              e.attackKind = 'straight';
              e.comboStep = 0;
              e.animTimer = 0;
              e.stateTimer = isChamp ? 0.25 : isContender ? 0.28 : 0.31;
              e.hasHitThisSwing = false;
              e.vx = e.facing * 144;
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x + e.facing * 12, e.y, 34, '#fde047', 10, 'spark');
              this.spawnFloatingText(e.x, e.y, 56, 'STONE KO!', '#facc15');
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            e.comboStep = 0;
          }
          if (isStone && e.attackKind === 'jab' && e.comboStep >= 1) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.animTimer = 0;
            e.hasHitThisSwing = false;
            if (e.comboStep === 4) {
              // 4-Punch Pressure-to-Power Combo: Jab -> Quick 2nd Jab -> Body -> Head!
              e.attackKind = 'jab';
              e.comboStep = 3;
              e.stateTimer = isChamp ? 0.15 : isContender ? 0.17 : 0.19;
              e.vx = e.facing * 78;
            } else if (e.comboStep === 3) {
              // Rip straight into Body Punch -> Head Punch Power Combo!
              e.attackKind = 'hook';
              e.comboStep = 1;
              e.stateTimer = isChamp ? 0.22 : isContender ? 0.24 : 0.27;
              e.vx = e.facing * 124;
              this.spawnImpactParticles(e.x + e.facing * 10, e.y, 20, '#fb923c', 6, 'spark');
            } else if (e.comboStep === 2) {
              // Snappy follow-up Quick Jab (chains into Cross 45% of the time for a crisp 1-1-2!)
              e.attackKind = 'jab';
              e.comboStep = Math.random() < 0.45 ? 1 : 0;
              e.stateTimer = isChamp ? 0.16 : isContender ? 0.18 : 0.2;
              e.vx = e.facing * 76;
            } else {
              // Crisp 1-2 follow-up Heavy Cross!
              e.attackKind = 'cross';
              e.comboStep = 0;
              e.stateTimer = isChamp ? 0.24 : isContender ? 0.27 : 0.3;
              e.vx = e.facing * 122;
              this.spawnImpactParticles(e.x + e.facing * 12, e.y, 30, '#facc15', 7, 'spark');
            }
            arcadeAudio.playWhoosh();
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isStone && e.attackKind === 'hook' && e.comboStep >= 1) {
            // Explosive Head Punch follow-up of Stone Hands' Power Combo!
            const extraFinisher = e.comboStep >= 2;
            e.facing = p.x >= e.x ? 1 : -1;
            e.attackKind = 'cross';
            e.comboStep = extraFinisher ? 1 : 0;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.26 : isContender ? 0.29 : 0.32;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 148;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 12, e.y, 32, '#facc15', 9, 'spark');
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isStone && e.attackKind === 'cross' && e.comboStep >= 1) {
            // Relentless Uppercut Combo 3rd punch: follow up with a crushing Rising Uppercut (most often) or digging Body Hook!
            const finishBody = Math.random() < 0.25;
            e.facing = p.x >= e.x ? 1 : -1;
            e.attackKind = finishBody ? 'hook' : 'straight';
            e.comboStep = 0;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.26 : isContender ? 0.29 : 0.32;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 140;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(
              e.x + e.facing * 12,
              e.y,
              finishBody ? 22 : 34,
              finishBody ? '#fb923c' : '#fde047',
              9,
              'spark'
            );
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isSweetScience && e.attackKind === 'body_blast_jab' && e.comboStep === 1) {
            // Fast 1-2 Combo — Punch 2: 3 rapid right-cross hits with 3 impact sounds!
            e.facing = p.x >= e.x ? 1 : -1;
            e.attackKind = 'body_blast_cross';
            e.comboStep = 0;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.28 : isContender ? 0.3 : 0.32;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 98;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 28, '#e0f2fe', 7, 'spark');
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (
            isSweetScience &&
            e.attackKind === 'uppercut_left' &&
            e.comboStep >= 11 &&
            p.state !== 'knockdown' &&
            p.hp > 0 &&
            Math.abs(p.x - e.x) <= 98 &&
            Math.abs(p.y - e.y) <= 34
          ) {
            // Consecutive Rapid Fiery Flurry repeat (fires 2, 3, or 4 times in rapid succession!)
            const nextStep = e.comboStep - 1;
            const koClose = p.hp / Math.max(1, p.maxHp) <= (isChamp ? 0.34 : 0.28);
            e.facing = p.x >= e.x ? 1 : -1;
            e.attackKind = 'uppercut_left';
            e.comboStep = nextStep > 10 ? nextStep : koClose && Math.random() < 0.32 ? 1 : 0;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.21 : isContender ? 0.23 : 0.25;
            e.hasHitThisSwing = false;
            e.vx = e.facing * Math.max(105, Math.min(185, Math.abs(p.x - e.x) * 2.4 + 48));
            e.vy = Math.max(-95, Math.min(95, (p.y - e.y) * 3.4));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 12, e.y, 29, '#f97316', 7, 'spark');
            this.spawnImpactParticles(e.x + e.facing * 14, e.y, 29, '#fde047', 5, 'spark');
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isSweetScience && e.attackKind === 'uppercut_left' && e.comboStep === 1 && p.state !== 'knockdown' && p.hp > 0) {
            // KO Finisher Hard 1-2 Combo — Punch 2: 4 heavy right-cross hits!
            e.facing = p.x >= e.x ? 1 : -1;
            e.attackKind = 'uppercut_right';
            e.comboStep = 0;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.36 : isContender ? 0.38 : 0.41;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 145;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 14, e.y, 32, '#f97316', 11, 'spark');
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isSweetScience && e.attackKind === 'jab' && e.comboStep >= 1) {
            // Solid Mid-Power 1-2 Combo — Punch 2: Right Cross!
            e.facing = p.x >= e.x ? 1 : -1;
            e.attackKind = 'cross';
            e.comboStep = e.comboStep - 1;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.24 : isContender ? 0.26 : 0.28;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 88;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 28, '#facc15', 6, 'spark');
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isTwinGuard && e.attackKind === 'jab' && e.comboStep >= 1 && p.state !== 'knockdown' && p.hp > 0) {
            // Front Rush Twin 1-2 Pocket Boxing Combination: Jab -> snappy Right Cross!
            e.facing = p.x >= e.x ? 1 : -1;
            e.attackKind = 'cross';
            e.comboStep = 0;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.24 : isContender ? 0.26 : 0.28;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 86;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 28, '#facc15', 6, 'spark');
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isSweetScience && e.attackKind === 'cross' && e.comboStep === 1) {
            // Solid Combo optional grinning Power Hook cap!
            e.facing = p.x >= e.x ? 1 : -1;
            e.attackKind = 'hook';
            e.comboStep = 0;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.26 : isContender ? 0.28 : 0.31;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 104;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 12, e.y, 30, '#38bdf8', 7, 'spark');
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isPopMan && e.comboStep > 0) {
            e.facing = p.x >= e.x ? 1 : -1;
            const distNow = Math.abs(p.x - e.x);
            const dyNow = Math.abs(p.y - e.y);
            e.hasHitThisSwing = false;
            if (e.attackKind === 'straight' && e.comboStep >= 10) {
              if (distNow <= 46 && p.state !== 'knockdown') {
                // Under Dog closed the gap mid-barrage -> snap straight into close defense/slip-counter!
                e.state = 'dodge';
                e.attackKind = null;
                e.animTimer = 0;
                e.stateTimer = 0.18;
                e.invulnTimer = 0.25;
                e.comboStep = 5;
                e.vx = -e.facing * 98;
                e.vy = (p.y >= e.y ? -1 : 1) * 44;
                arcadeAudio.playWhoosh();
                this.spawnImpactParticles(e.x, e.y, 12, '#38bdf8', 6, 'dust');
                this.clampEnemyBounds(e, metrics);
                continue;
              }
              if (distNow <= 104 && dyNow <= 30 && p.state !== 'knockdown') {
                // Rapid-fire follow-up Pop Punch! Adjust velocity to stay right at Pop Punch distance & keep Under Dog pinned!
                e.attackKind = 'straight';
                e.comboStep = e.comboStep > 10 ? e.comboStep - 1 : 0;
                e.animTimer = 0.22;
                e.stateTimer = isChamp ? 0.26 : isContender ? 0.29 : 0.32;
                e.vx = e.facing * (distNow > 76 ? 78 : distNow < 58 ? -28 : 26);
                e.vy = Math.max(-96, Math.min(96, (p.y - e.y) * 3.6));
                this.spawnImpactParticles(e.x + e.facing * 14, e.y, 30, '#facc15', 7, 'spark');
                this.spawnImpactParticles(e.x + e.facing * 18, e.y, 30, '#38bdf8', 5, 'spark');
                arcadeAudio.playWhoosh();
                this.clampEnemyBounds(e, metrics);
                continue;
              }
            } else if (e.attackKind === 'jab') {
              if (distNow <= 48) {
                // Player stepped inside during outside jabs -> snap a short explosive counter punch!
                const nextKind: AttackKind = Math.random() < 0.52 ? 'uppercut_left' : 'cross';
                e.attackKind = nextKind;
                e.comboStep = 0;
                e.animTimer = 0;
                e.stateTimer = isChamp ? 0.19 : isContender ? 0.21 : 0.23;
                e.vx = e.facing * 56;
                this.spawnImpactParticles(e.x + e.facing * 12, e.y, 28, '#fb923c', 8, 'spark');
                this.spawnImpactParticles(e.x + e.facing * 14, e.y, 28, '#38bdf8', 5, 'spark');
              } else if (e.comboStep === 3) {
                // Outside Jab -> Rapid-Fire Pop Punch barrage!
                e.attackKind = 'straight';
                e.comboStep = Math.random() < (isChamp ? 0.72 : isContender ? 0.6 : 0.38) ? 10 : 0;
                e.animTimer = 0.22;
                e.stateTimer = isChamp ? 0.27 : isContender ? 0.3 : 0.33;
                e.vx = e.facing * (distNow > 76 ? 56 : 22);
                e.vy = Math.max(-88, Math.min(88, (p.y - e.y) * 3.2));
                this.spawnImpactParticles(e.x + e.facing * 14, e.y, 30, '#facc15', 7, 'spark');
                this.spawnImpactParticles(e.x + e.facing * 18, e.y, 30, '#38bdf8', 5, 'spark');
              } else {
                // Rapid-fire outside double/triple jab!
                e.attackKind = 'jab';
                e.comboStep = e.comboStep - 1;
                e.animTimer = 0;
                e.stateTimer = isChamp ? 0.14 : isContender ? 0.16 : 0.18;
                e.vx = e.facing * 26;
              }
              arcadeAudio.playWhoosh();
              this.clampEnemyBounds(e, metrics);
              continue;
            } else {
              // Short explosive close counter follow-up: Cross -> Uppercut or Uppercut -> Cross!
              const nextShort: AttackKind =
                e.attackKind === 'uppercut_left' ? 'cross' : 'uppercut_left';
              e.attackKind = nextShort;
              e.comboStep = 0;
              e.animTimer = 0;
              e.stateTimer = isChamp ? 0.19 : isContender ? 0.21 : 0.23;
              e.vx = e.facing * 58;
              this.spawnImpactParticles(e.x + e.facing * 12, e.y, 30, '#fb923c', 9, 'spark');
              this.spawnImpactParticles(e.x + e.facing * 14, e.y, 30, '#facc15', 6, 'spark');
              arcadeAudio.playWhoosh();
              this.clampEnemyBounds(e, metrics);
              continue;
            }
          }
          if (isGhost && e.comboStep > 0) {
            // Follow up Ghost's Slide-In Jab with his automatic 3-hit transparent-fist punch!
            e.facing = p.x >= e.x ? 1 : -1;
            e.attackKind = e.comboStep >= 2 ? 'cross' : 'hook';
            e.comboStep = e.comboStep - 1;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.2 : isContender ? 0.22 : 0.24;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 64;
            arcadeAudio.playWhoosh();
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isMaskUp && e.comboStep > 0) {
            e.facing = p.x >= e.x ? 1 : -1;
            if (e.comboStep === 5) {
              // Shot 2 of Mask Up's 2-Punch Combo: ducks low and explodes into the Head Power Shot!
              e.attackKind = 'straight';
              e.comboStep = 0;
              e.animTimer = 0;
              e.stateTimer = isChamp ? 0.25 : isContender ? 0.27 : 0.29;
              e.invulnTimer = Math.max(e.invulnTimer, 0.09);
              e.hasHitThisSwing = false;
              e.vx = e.facing * 94;
              e.vy = Math.max(-92, Math.min(92, (p.y - e.y) * 3.6));
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x + e.facing * 14, e.y, 30, '#facc15', 9, 'spark');
              if (Math.random() < 0.45) {
                this.spawnFloatingText(e.x, e.y, 54, 'BODY-HEAD!', '#facc15');
              }
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            if (e.comboStep === 6) {
              // Chains straight from setup jab into Shot 1 (Body Shot) -> Shot 2 (Ducking Head Shot)!
              this.startMaskUpBodyHeadCombo(e, p, isChamp, isContender);
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            // Standard boxing combinations finishing into Body-to-Head or Power Shot!
            const finisherRoll = Math.random();
            e.attackKind =
              e.comboStep >= 2
                ? 'cross'
                : finisherRoll < 0.65
                ? 'hook'
                : 'uppercut_left';
            e.comboStep =
              e.attackKind === 'hook' ? 5 : e.comboStep - 1;
            e.animTimer = 0;
            e.stateTimer =
              e.attackKind === 'hook'
                ? isChamp
                  ? 0.21
                  : isContender
                  ? 0.23
                  : 0.25
                : isChamp
                ? 0.19
                : isContender
                ? 0.21
                : 0.23;
            e.hasHitThisSwing = false;
            e.vx = e.facing * (e.attackKind === 'hook' ? 82 : 56);
            arcadeAudio.playWhoosh();
            if (e.attackKind === 'hook') {
              this.spawnImpactParticles(e.x + e.facing * 12, e.y, 20, '#fef08a', 7, 'spark');
            }
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (e.palette === 'street_red' && e.comboStep > 0) {
            // Big G follows up his stiff jab or right cross directly into his 3-Stage Clubbing Power Right (or Right Cross)!
            e.facing = p.x >= e.x ? 1 : -1;
            const followUpPowerRight = e.attackKind === 'cross' || Math.random() < 0.82;
            e.attackKind = followUpPowerRight ? 'straight' : 'cross';
            e.comboStep = 0;
            e.animTimer = 0;
            e.stateTimer = followUpPowerRight
              ? isChamp
                ? 0.33
                : isContender
                ? 0.36
                : 0.39
              : isChamp
              ? 0.25
              : isContender
              ? 0.27
              : 0.3;
            e.hasHitThisSwing = false;
            e.vx = e.facing * (followUpPowerRight ? 94 : 58);
            arcadeAudio.playWhoosh();
            if (followUpPowerRight) {
              this.spawnImpactParticles(e.x + e.facing * 12, e.y, 30, '#facc15', 9, 'spark');
            }
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isClownBoxer && e.attackKind === 'jab' && e.comboStep === 1) {
            // Quick 1-2 stick combination before zooming away on his tricycle
            e.facing = p.x >= e.x ? 1 : -1;
            e.attackKind = 'cross';
            e.comboStep = 0;
            e.stateTimer = isChamp ? 0.21 : isContender ? 0.23 : 0.25;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 42;
            arcadeAudio.playWhoosh();
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isEliteStreetBoxer && e.comboStep > 0) {
            // Authentic boxing combinations: Jab -> Cross -> Uppercut (or Cross -> Uppercut)!
            e.facing = p.x >= e.x ? 1 : -1;
            const nextKind: AttackKind =
              e.attackKind === 'jab'
                ? 'cross'
                : 'uppercut_right';
            e.attackKind = nextKind;
            e.comboStep = e.comboStep - 1;
            e.animTimer = 0;
            e.stateTimer =
              nextKind === 'uppercut_right'
                ? isChamp
                  ? 0.26
                  : isContender
                  ? 0.28
                  : 0.31
                : isChamp
                ? 0.22
                : isContender
                ? 0.24
                : 0.26;
            e.hasHitThisSwing = false;
            e.vx = e.facing * (nextKind === 'uppercut_right' ? 68 : 60);
            arcadeAudio.playWhoosh();
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (isAlleyScrappy && e.comboStep > 0) {
            // Southside Scrappy signature Punch -> Heavy Bite chain!
            // Fast snapping Jab -> Cross -> Heavy Standing Bite (hook), or Cross -> Heavy Standing Bite!
            const targetGone =
              p.state === 'knockdown' ||
              p.hp <= 0 ||
              Math.abs(p.x - e.x) > 82 ||
              Math.abs(p.y - e.y) > 32;
            if (!targetGone) {
              e.facing = p.x >= e.x ? 1 : -1;
              const nextKind: AttackKind =
                e.attackKind === 'jab' && e.comboStep >= 2 ? 'cross' : 'hook';
              e.attackKind = nextKind;
              e.comboStep = nextKind === 'cross' ? 1 : 0;
              e.animTimer = 0;
              e.stateTimer =
                nextKind === 'hook'
                  ? isChamp
                    ? 0.25
                    : isContender
                    ? 0.28
                    : 0.31
                  : isChamp
                  ? 0.16
                  : isContender
                  ? 0.18
                  : 0.2;
              e.hasHitThisSwing = false;
              e.vx = e.facing * (nextKind === 'hook' ? 92 : 68);
              arcadeAudio.playWhoosh();
              if (nextKind === 'hook') {
                this.spawnImpactParticles(e.x + e.facing * 12, e.y, 26, '#fb923c', 7, 'spark');
                if (Math.random() < 0.6) {
                  this.spawnFloatingText(
                    e.x,
                    e.y,
                    50,
                    Math.random() < 0.5 ? 'CHOMP!' : 'HEAVY BITE!',
                    '#fb923c'
                  );
                }
              }
              this.clampEnemyBounds(e, metrics);
              continue;
            }
          }
          if (isDragon && e.comboStep > 0) {
            // Dragon's slick setup chain: crisp Jab/Cross/Uppercut flows straight into a heavy Dragon Uppercut or Dragon Straight!
            const targetGone =
              p.state === 'knockdown' ||
              p.hp <= 0 ||
              Math.abs(p.x - e.x) > 84 ||
              Math.abs(p.y - e.y) > 32;
            if (!targetGone) {
              e.facing = p.x >= e.x ? 1 : -1;
              const distNow = Math.abs(p.x - e.x);
              const finishWithUpper =
                e.attackKind === 'uppercut_left'
                  ? false
                  : distNow <= 50
                  ? Math.random() < 0.62
                  : Math.random() < 0.38;
              const nextKind: AttackKind = finishWithUpper
                ? 'uppercut_right'
                : 'straight';
              e.attackKind = nextKind;
              e.comboStep = 0;
              e.animTimer = 0;
              e.stateTimer =
                nextKind === 'uppercut_right'
                  ? isChamp
                    ? 0.26
                    : isContender
                    ? 0.29
                    : 0.32
                  : isChamp
                  ? 0.29
                  : isContender
                  ? 0.32
                  : 0.36;
              e.hasHitThisSwing = false;
              e.vx = e.facing * (nextKind === 'straight' ? 104 : 76);
              e.vy = Math.max(-72, Math.min(72, (p.y - e.y) * 2.8));
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(
                e.x + e.facing * 12,
                e.y,
                nextKind === 'uppercut_right' ? 24 : 32,
                '#facc15',
                7,
                'spark'
              );
              this.clampEnemyBounds(e, metrics);
              continue;
            }
          }
          const finishedAttackKind = e.attackKind;
          e.state = 'idle';
          e.attackKind = null;
          e.comboStep = 0;
          if (isPopMan) {
            // Aggressive distance Pop-Puncher: stay right at Pop Punch sweet-spot (54..92px) to keep firing,
            // and quickly bounce back outside whenever Under Dog got too close!
            const distNow = Math.abs(p.x - e.x);
            const inPopSweetSpot = distNow >= 54 && distNow <= 92;
            const wasOutsideStrike =
              finishedAttackKind === 'straight' || finishedAttackKind === 'jab';
            e.aiRetreatTimer = Math.max(
              e.aiRetreatTimer,
              distNow < 54
                ? isChamp
                  ? 0.36
                  : isContender
                  ? 0.42
                  : 0.48
                : inPopSweetSpot && wasOutsideStrike
                ? isChamp
                  ? 0.08
                  : isContender
                  ? 0.11
                  : 0.15
                : isChamp
                ? 0.18
                : isContender
                ? 0.24
                : 0.3
            );
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.aiCooldown =
              inPopSweetSpot && wasOutsideStrike
                ? isChamp
                  ? 0.06
                  : isContender
                  ? 0.09
                  : 0.13
                : isChamp
                ? 0.09
                : isContender
                ? 0.13
                : 0.17;
          } else if (isGhost) {
            // Crisp in-and-out rhythm: dart out quickly right after landing a slide jab or 3-hit punch!
            e.aiRetreatTimer = Math.max(
              e.aiRetreatTimer,
              isChamp ? 0.72 : isContender ? 0.82 : 0.94
            );
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.aiCooldown = isChamp ? 0.14 : isContender ? 0.18 : 0.24;
          } else if (isMaskUp) {
            // Frequently flows straight out of his 2-punch Body-to-Head combo into his untouchable Sliding Phantom Punch (rolling past behind Under Dog or sliding away to keep distance)!
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            const postDistX = Math.abs(p.x - e.x);
            const postSlideChance = finishedAttackKind === 'straight' ? 0.62 : 0.48;
            if (postDistX <= 82 && Math.random() < postSlideChance) {
              this.startMaskUpPhantomSlide(e, p, metrics, Math.random() < 0.38);
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            e.aiCooldown = isChamp ? 0.08 : isContender ? 0.11 : 0.15;
          } else if (isHitman) {
            // Active, stalking Motor City Hitman: frequently snaps straight into his forward-walking guard or stays in the pocket to throw more volume,
            // only bouncing out briefly on ~28% of exchanges instead of running away after every punch!
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            const hitmanPostRoll = Math.random();
            if (hitmanPostRoll < 0.38) {
              e.aiRetreatTimer = 0;
              e.state = 'guard';
              e.stateTimer = isChamp ? 0.52 : isContender ? 0.6 : 0.68;
              e.aiCooldown = isChamp ? 0.08 : isContender ? 0.12 : 0.18;
            } else if (hitmanPostRoll < 0.72) {
              e.aiRetreatTimer = 0;
              e.aiCooldown = isChamp ? 0.09 : isContender ? 0.13 : 0.2;
            } else {
              e.aiRetreatTimer = Math.max(
                e.aiRetreatTimer,
                isChamp ? 0.26 : isContender ? 0.32 : 0.4
              );
              e.aiCooldown = isChamp ? 0.1 : isContender ? 0.14 : 0.2;
            }
          } else if (isDragon) {
            // Slick hit-and-don't-get-hit heavyweight: frequently angles out cleanly or shells into a counter-guard right after his shots!
            const dragonPostRoll = Math.random();
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            if (dragonPostRoll < 0.34 && Math.abs(p.x - e.x) <= 64) {
              e.state = 'guard';
              e.stateTimer = isChamp ? 0.34 : isContender ? 0.4 : 0.46;
              e.hitmanPostBlockAction = 'counter';
              e.aiCooldown = isChamp ? 0.1 : isContender ? 0.14 : 0.2;
            } else {
              e.aiRetreatTimer = Math.max(
                e.aiRetreatTimer,
                isChamp ? 0.44 : isContender ? 0.54 : 0.64
              );
              e.aiCooldown = isChamp ? 0.14 : isContender ? 0.2 : 0.28;
            }
          } else if (isClownBoxer) {
            // Stick-and-move: immediately pedal away quickly after throwing his punch!
            e.aiRetreatTimer = Math.max(
              e.aiRetreatTimer,
              isChamp ? 0.85 : isContender ? 0.98 : 1.12
            );
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.aiCooldown = isChamp ? 0.14 : isContender ? 0.2 : 0.28;
          } else if (isGreatest) {
            // At the end of EVERY punch, immediately shuffle his feet and circle back out to a safe perimeter distance — never staying close touching bodies!
            e.aiRetreatTimer = 0;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'dodge';
            e.greatestPhase = 'retreat_shuffle';
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.44 : isContender ? 0.5 : 0.56;
            e.comboStep = 0;
            e.vx = 0;
            e.vy = 0;
            e.aiCooldown = isChamp ? 0.08 : isContender ? 0.12 : 0.16;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x, e.y, 4, '#f8fafc', 7, 'dust');
          } else if (isSweetScience) {
            // Fast in-and-out boxer: immediately bounce back out of danger after landing combos, then time the next dart-in!
            e.aiRetreatTimer = Math.max(
              e.aiRetreatTimer,
              isChamp ? 0.56 : isContender ? 0.66 : 0.76
            );
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.aiCooldown = isChamp ? 0.1 : isContender ? 0.14 : 0.18;
          } else if (isGypsy) {
            // Quick in-and-out rhythm: immediately move back out after punching, ready to slide-dodge or dart back in!
            e.aiRetreatTimer = Math.max(
              e.aiRetreatTimer,
              isChamp ? 0.42 : isContender ? 0.48 : 0.56
            );
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.aiCooldown = isChamp ? 0.1 : isContender ? 0.14 : 0.18;
          } else if (isMonkey) {
            // Immediately zip back around the screen looking for the next aerial slam or rush-in double-fist opening!
            e.aiRetreatTimer = Math.max(
              e.aiRetreatTimer,
              isChamp ? 0.48 : isContender ? 0.58 : 0.72
            );
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.aiCooldown = isChamp ? 0.14 : isContender ? 0.2 : 0.28;
          } else if (isEliteStreetBoxer) {
            // Street Brawlers (Yellow & Purple): brief boxing reset so Under Dog can counter-punch cleanly with jabs, hooks, and uppercuts!
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.aiCooldown = isChamp ? 0.16 : isContender ? 0.22 : 0.3;
            if (Math.random() < (isChamp ? 0.22 : isContender ? 0.18 : 0.12)) {
              e.state = 'guard';
              e.stateTimer = isChamp ? 0.26 : 0.3;
            }
          } else if (isWhiteTiger) {
            // Relentless tiger aggression: almost zero pause, stays right on Under Dog hunting for the Tiger Claw finish!
            e.aiRetreatTimer = 0;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.aiCooldown = isChamp ? 0.09 : isContender ? 0.14 : 0.2;
          } else if (isStone) {
            // High-volume defensive pressure fighter: short cooldown & immediately snaps hands back up into his blocking walk!
            e.aiRetreatTimer = 0;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.aiCooldown = isChamp ? 0.1 : isContender ? 0.14 : 0.2;
            if (Math.random() < (isChamp ? 0.84 : isContender ? 0.78 : 0.72)) {
              e.state = 'guard';
              e.stateTimer = isChamp ? 0.58 : isContender ? 0.66 : 0.74;
            }
          } else if (isJoe) {
            // Clear, punishable upright recovery window while keeping Smoke a tough, relentless pressure Champion!
            const wasThreeHitSpecial = Boolean(e.joeThreeHitActive);
            e.joeThreeHitActive = false;
            e.aiRetreatTimer = 0;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.aiCooldown = wasThreeHitSpecial
              ? isChamp
                ? 0.44
                : isContender
                ? 0.54
                : 0.64
              : isChamp
              ? 0.18
              : isContender
              ? 0.25
              : 0.32;
          } else if (e.palette === 'street_red') {
            // Brief recovery after throwing a heavy bomb, then Big G clamps his 4-frame guard right back up to march forward heavily!
            e.aiRetreatTimer = 0;
            e.aiCooldown = isChamp ? 0.16 : isContender ? 0.24 : 0.34;
          } else if (isCoach) {
            // Veteran Coach's slick stick-and-move exit: immediately swirl-shuffles back to a fresh angle, shells into counter-guard, or circles out briskly!
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            const coachPostRoll = Math.random();
            if (coachPostRoll < (isChamp ? 0.58 : isContender ? 0.54 : 0.36)) {
              e.aiRetreatTimer = 0;
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'dodge';
              e.greatestPhase = 'retreat_shuffle';
              e.animTimer = 0;
              e.stateTimer = isChamp ? 0.32 : isContender ? 0.36 : 0.42;
              e.invulnTimer = Math.max(e.invulnTimer, 0.22);
              e.comboStep = 0;
              e.vx = 0;
              e.vy = 0;
              e.aiCooldown = isChamp ? 0.06 : isContender ? 0.09 : 0.14;
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x, e.y, 4, '#fde047', 6, 'dust');
            } else if (coachPostRoll < (isChamp ? 0.82 : isContender ? 0.78 : 0.6)) {
              e.aiRetreatTimer = 0;
              e.state = 'guard';
              e.stateTimer = isChamp ? 0.32 : isContender ? 0.38 : 0.44;
              e.hitmanPostBlockAction =
                Math.random() < 0.5 ? 'dodge_counter' : 'counter';
              e.aiCooldown = isChamp ? 0.08 : isContender ? 0.11 : 0.16;
            } else {
              e.aiRetreatTimer = Math.max(
                e.aiRetreatTimer,
                isChamp ? 0.36 : isContender ? 0.42 : 0.52
              );
              e.aiCooldown = isChamp ? 0.08 : isContender ? 0.11 : 0.18;
            }
          } else {
            e.aiCooldown =
              (isChamp
                ? e.isBoss
                  ? 0.24
                  : 0.42
                : isContender
                ? e.isBoss
                  ? 0.34
                  : 0.54
                : e.isBoss
                ? 0.54
                : 0.78) * (isTheChamp ? 0.62 : 1);
          }
        }
        this.clampEnemyBounds(e, metrics);
        continue;
      }

      if (e.state === 'guard') {
        e.facing = p.x >= e.x ? 1 : -1;
        // Champions read incoming non-weakness Super Punches while blocking and can slip out of guard to dodge them.
        // Weakness punches NEVER get slipped out of guard!
        const isGuardingChamp =
          isJoe ||
          isStone ||
          isHitman ||
          isPopMan ||
          isSweetScience ||
          isGypsy ||
          isGreatest ||
          isTheChamp;
        const activeHeroSuperForGuard =
          p.palette === 'hero'
            ? this.heroSuperActiveId ?? this.equippedSuperPunch
            : null;
        const guardPlayerUsingWeakness = Boolean(
          activeHeroSuperForGuard &&
            isSuperPunchWeaknessFor(activeHeroSuperForGuard, e.palette)
        );
        if (
          isGuardingChamp &&
          !guardPlayerUsingWeakness &&
          (e.dizzyTimer ?? 0) <= 0 &&
          p.state === 'attack' &&
          (p.attackKind === 'straight' || p.attackKind === 'super_straight') &&
          Math.abs(p.x - e.x) <= 114 &&
          Math.abs(p.y - e.y) <= 36
        ) {
          const guardSlipProb = isJoe
            ? Math.min(0.14, dt * (isChamp ? 1.5 : isContender ? 0.9 : 0.4))
            : isStone
            ? Math.min(0.14, dt * (isChamp ? 2.4 : isContender ? 1.8 : 1.2))
            : isHitman
            ? Math.min(0.14, dt * (isChamp ? 2.4 : isContender ? 1.8 : 1.1))
            : isChamp
            ? 0.74
            : isContender
            ? 0.66
            : 0.56;
          if (Math.random() < guardSlipProb) {
            e.state = 'dodge';
            e.attackKind = null;
            e.animTimer = 0;
            if (isGreatest) {
              e.greatestPhase = 'close_shuffle';
              e.comboStep = 1;
            } else if (isGypsy) {
              e.comboStep = 1;
            } else if (isSweetScience) {
              e.comboStep = 2;
            } else if (isTheChamp) {
              e.comboStep = 3;
            } else if (isStone) {
              e.comboStep = 1;
            } else if (isPopMan) {
              e.comboStep = 5;
            } else if (isHitman) {
              e.hitmanPostBlockAction = 'counter';
            }
            e.stateTimer = isJoe ? 0.3 : isTheChamp ? 0.26 : 0.22;
            e.invulnTimer = 0.32;
            e.vx = isGreatest
              ? 0
              : isTheChamp
              ? e.facing * 124
              : isJoe
              ? e.facing * 68
              : -e.facing * (isGypsy ? 225 : 148);
            e.vy = (e.y >= p.y ? 1 : -1) * (isGreatest ? 0 : 62);
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x, e.y, 10, '#e2e8f0', 7, 'dust');
            this.spawnFloatingText(e.x, e.y, 52, 'SUPER SLIP!', '#38bdf8');
            this.clampEnemyBounds(e, metrics);
            continue;
          }
        }
        let readyToStrikeOutOfGuard = false;
        // Big G (street_red) walks down opponents behind his fortified 4-frame high guard until in range to bomb the 3-stage Power Right!
        if (e.palette === 'street_red') {
          const targetX = p.x - e.facing * 32;
          const moveX = targetX - e.x;
          const moveY = p.y - e.y;
          if (Math.abs(moveX) > 3 || Math.abs(moveY) > 3) {
            const len = Math.hypot(moveX, moveY) || 1;
            e.x += (moveX / len) * (e.speed * 0.88) * dt;
            e.y += (moveY / len) * (e.speed * 0.68) * dt;
            this.clampEnemyBounds(e, metrics);
          }
          if (
            engagedIds.has(e.id) &&
            Math.abs(p.x - e.x) <= 58 &&
            Math.abs(p.y - e.y) <= 22 &&
            e.aiCooldown <= 0 &&
            e.stateTimer <= 1.06
          ) {
            readyToStrikeOutOfGuard = true;
          }
        } else if (isMaskUp) {
          // Mask Up stalks briskly forward while subtly circling and staying off the ropes/corners!
          const gBounds = this.getArenaBounds(metrics);
          const orbit = this.computeRingOrbitTarget(
            e,
            p,
            gBounds,
            34,
            20,
            1.15,
            dt,
            28,
            0.24
          );
          const moveX = orbit.x - e.x;
          const moveY = orbit.y - e.y;
          if (Math.abs(moveX) > 3 || Math.abs(moveY) > 3) {
            const len = Math.hypot(moveX, moveY) || 1;
            e.x += (moveX / len) * (e.speed * 0.86) * dt;
            e.y += (moveY / len) * (e.speed * 0.72) * dt;
            this.clampEnemyBounds(e, metrics);
          }
          if (
            engagedIds.has(e.id) &&
            Math.abs(p.x - e.x) <= 42 &&
            Math.abs(p.y - e.y) <= 18 &&
            e.aiCooldown <= 0 &&
            e.stateTimer <= 0.34
          ) {
            readyToStrikeOutOfGuard = true;
          }
        } else if (isStone) {
          // Stone Hands presses forward behind his tight high guard while actively circling around you and staying cleanly off the ropes & corners!
          const gBounds = this.getArenaBounds(metrics);
          const orbit = this.computeRingOrbitTarget(
            e,
            p,
            gBounds,
            36,
            24,
            1.28,
            dt,
            36,
            0.34
          );
          const moveX = orbit.x - e.x;
          const moveY = orbit.y - e.y;
          if (Math.abs(moveX) > 3 || Math.abs(moveY) > 3) {
            const len = Math.hypot(moveX, moveY) || 1;
            e.x += (moveX / len) * (e.speed * 0.88) * dt;
            e.y += (moveY / len) * (e.speed * 0.78) * dt;
            this.clampEnemyBounds(e, metrics);
          }
          const stoneCounterPrimed = e.hitmanPostBlockAction === 'counter';
          const stoneDistNow = Math.abs(p.x - e.x);
          const stoneInSlideRange =
            stoneDistNow <= 116 && Math.abs(p.y - e.y) <= 26;
          if (
            engagedIds.has(e.id) &&
            stoneInSlideRange &&
            (stoneCounterPrimed ||
              (e.aiCooldown <= 0 &&
                e.stateTimer <= (stoneDistNow > 58 ? 0.44 : 0.52)))
          ) {
            e.hitmanPostBlockAction = null;
            readyToStrikeOutOfGuard = true;
          }
        } else if (isSweetScience || isJoe || isCoach || isWhiteTiger) {
          // Smoke, Sweet Science, Coach & White Tiger press forward behind their tight high guard while angling off the ropes!
          const gBounds = this.getArenaBounds(metrics);
          const guardRadX = isWhiteTiger ? 28 : isJoe ? 32 : isCoach ? 40 : 36;
          const guardAngSpeed = isJoe ? 0.55 : isSweetScience ? 1.45 : isCoach ? 1.65 : 1.15;
          const orbit = this.computeRingOrbitTarget(
            e,
            p,
            gBounds,
            guardRadX,
            isJoe ? 14 : isCoach ? 26 : 22,
            guardAngSpeed,
            dt,
            28,
            isJoe ? 0.16 : isCoach ? 0.3 : 0.26
          );
          const moveX = orbit.x - e.x;
          const moveY = orbit.y - e.y;
          if (Math.abs(moveX) > 4 || Math.abs(moveY) > 4) {
            const len = Math.hypot(moveX, moveY) || 1;
            e.x +=
              (moveX / len) *
              (e.speed * (isWhiteTiger ? 0.96 : isCoach ? 0.98 : isSweetScience ? 0.88 : isJoe ? 0.82 : 0.84)) *
              dt;
            e.y += (moveY / len) * (e.speed * (isWhiteTiger || isCoach ? 0.84 : 0.72)) * dt;
            this.clampEnemyBounds(e, metrics);
          } else if (isJoe) {
            // Plant feet in Smoke's crisp standing block pose when stationary in guard
            e.animTimer = 0;
          }
          if (
            engagedIds.has(e.id) &&
            Math.abs(p.x - e.x) <= (isWhiteTiger || isCoach ? 56 : 46) &&
            Math.abs(p.y - e.y) <= (isWhiteTiger || isCoach ? 24 : 18) &&
            e.aiCooldown <= 0 &&
            e.stateTimer <= (isWhiteTiger || isCoach ? 0.42 : 0.36)
          ) {
            readyToStrikeOutOfGuard = true;
          }
        } else if (isHitman) {
          // HitMan stalks forward behind his tight high guard while subtly circling & keeping his back off the ropes!
          const gBounds = this.getArenaBounds(metrics);
          const orbit = this.computeRingOrbitTarget(
            e,
            p,
            gBounds,
            36,
            22,
            1.1,
            dt,
            32,
            0.28
          );
          const moveX = orbit.x - e.x;
          const moveY = orbit.y - e.y;
          if (Math.abs(moveX) > 3 || Math.abs(moveY) > 3) {
            const len = Math.hypot(moveX, moveY) || 1;
            e.x += (moveX / len) * (e.speed * 0.86) * dt;
            e.y += (moveY / len) * (e.speed * 0.74) * dt;
            this.clampEnemyBounds(e, metrics);
          }
          const playerSwingingClose =
            p.state === 'attack' && Math.abs(p.x - e.x) <= 74 && Math.abs(p.y - e.y) <= 28;
          const playerThrowingHookClose =
            playerSwingingClose &&
            (p.attackKind === 'hook' ||
              p.attackKind === 'uppercut_right' ||
              p.attackKind === 'body_blast_jab' ||
              p.attackKind === 'body_blast_cross');
          if (playerThrowingHookClose) {
            // Never drop his tight walking guard mid-hook — keep absorbing until the hook finishes!
            e.stateTimer = Math.max(e.stateTimer, 0.16);
          }
          if (
            engagedIds.has(e.id) &&
            !playerSwingingClose &&
            Math.abs(p.x - e.x) <= 64 &&
            Math.abs(p.y - e.y) <= 22 &&
            e.aiCooldown <= 0 &&
            e.stateTimer <= 0.34
          ) {
            readyToStrikeOutOfGuard = true;
          }
        } else if (isEliteStreetBoxer) {
          // Yellow & Purple street boxers walk cleanly behind a tight peek-a-boo high guard, waiting to counter!
          const targetX = p.x - e.facing * 32;
          const moveX = targetX - e.x;
          const moveY = p.y - e.y;
          if (Math.abs(moveX) > 4 || Math.abs(moveY) > 4) {
            const len = Math.hypot(moveX, moveY) || 1;
            e.x += (moveX / len) * (e.speed * 0.76) * dt;
            e.y += (moveY / len) * (e.speed * 0.58) * dt;
            this.clampEnemyBounds(e, metrics);
          }
        } else if (isGypsy) {
          // Gypsy King keeps a nimble, compact defensive guard when crowded close, edging slightly back to set his counter trap
          const targetX = p.x - e.facing * 42;
          const moveX = targetX - e.x;
          const moveY = p.y - e.y;
          if (Math.abs(moveX) > 3 || Math.abs(moveY) > 4) {
            const len = Math.hypot(moveX, moveY) || 1;
            e.x += (moveX / len) * (e.speed * 0.58) * dt;
            e.y += (moveY / len) * (e.speed * 0.46) * dt;
            this.clampEnemyBounds(e, metrics);
          }
        }
        e.stateTimer -= dt;
        if (readyToStrikeOutOfGuard || e.stateTimer <= 0) {
          if (isGypsy && !readyToStrikeOutOfGuard) {
            const postAction = e.hitmanPostBlockAction;
            e.hitmanPostBlockAction = null;
            const curDist = Math.abs(p.x - e.x);
            if (curDist <= 78 && Math.abs(p.y - e.y) <= 26 && Math.random() < 0.38) {
              // Off his tight guard, snap 3-4 long tactical Gypsy jabs to set up his 2-Hit Exploding Blast or Counter Cross!
              const fin: AttackKind = Math.random() < 0.6 ? 'hook' : 'cross';
              this.startChampionJabSetup(e, p, fin, isChamp, isContender);
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            if (postAction === 'dodge_counter' || curDist <= 68) {
              // Off his tight close-range block, Gypsy King slides back smoothly and immediately rushes forward with his 2-punch combo!
              const isShortSlide = curDist >= 42 || Math.random() < 0.7;
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'dodge';
              e.attackKind = null;
              e.animTimer = 0;
              e.stateTimer = isShortSlide ? 0.15 : 0.21;
              e.invulnTimer = isShortSlide ? 0.21 : 0.27;
              e.comboStep = 1; // Triggers rushing-in 2-punch Overhand -> Exploding Blast!
              e.vx = -e.facing * (isShortSlide ? 158 : 255);
              e.vy = (e.y >= p.y ? -1 : 1) * 16;
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x + e.facing * 10, e.y, 6, '#f8fafc', 7, 'dust');
              this.clampEnemyBounds(e, metrics);
              continue;
            }
          }
          if (isEliteStreetBoxer && !readyToStrikeOutOfGuard) {
            const postAction = e.hitmanPostBlockAction;
            e.hitmanPostBlockAction = null;
            const inCounterRange =
              Math.abs(p.x - e.x) <= 58 && Math.abs(p.y - e.y) <= 22;
            if (
              inCounterRange &&
              (postAction === 'counter' ||
                (engagedIds.has(e.id) && Math.random() < 0.72))
            ) {
              // Snap straight off the high guard into a sharp boxing counter (1-2 or Cross -> Uppercut!)
              e.facing = p.x >= e.x ? 1 : -1;
              const cRoll = Math.random();
              const counterKind: AttackKind =
                cRoll < 0.46
                  ? 'jab'
                  : cRoll < 0.8
                  ? 'cross'
                  : 'uppercut_right';
              e.state = 'attack';
              e.attackKind = counterKind;
              e.comboStep =
                counterKind === 'jab'
                  ? Math.random() < 0.45
                    ? 2
                    : 1
                  : counterKind === 'cross' && Math.random() < 0.55
                  ? 1
                  : 0;
              e.animTimer = 0;
              e.stateTimer =
                counterKind === 'jab'
                  ? isChamp
                    ? 0.18
                    : 0.21
                  : counterKind === 'uppercut_right'
                  ? isChamp
                    ? 0.25
                    : 0.28
                  : isChamp
                  ? 0.22
                  : 0.25;
              e.hasHitThisSwing = false;
              e.vx = e.facing * (counterKind === 'jab' ? 62 : 76);
              arcadeAudio.playWhoosh();
              const accent =
                e.palette === 'street_yellow' ? '#fde047' : '#d8b4fe';
              this.spawnImpactParticles(
                e.x + e.facing * 10,
                e.y,
                26,
                accent,
                5,
                'spark'
              );
              if (postAction === 'counter') {
                this.spawnFloatingText(e.x, e.y, 50, 'COUNTER!', accent);
              }
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            e.state = 'idle';
            e.aiCooldown = 0.08;
            continue;
          }
          if (isHitman) {
            const postAction = e.hitmanPostBlockAction;
            e.hitmanPostBlockAction = null;
            const closeForCounter =
              Math.abs(p.x - e.x) <= 70 && Math.abs(p.y - e.y) <= 24;
            if (
              !readyToStrikeOutOfGuard &&
              (postAction === 'dodge_counter' ||
                (closeForCounter && p.state === 'attack' && Math.random() < 0.3))
            ) {
              // Snap straight out of block into a crouched slip-dodge, then fire a heavy counter!
              e.state = 'dodge';
              e.stateTimer = 0.2;
              e.invulnTimer = 0.22;
              e.vx = -e.facing * 88;
              e.vy = (p.y >= e.y ? -1 : 1) * 54;
              e.hitmanPostBlockAction = 'counter';
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x, e.y, 10, '#38bdf8', 5, 'dust');
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            if (readyToStrikeOutOfGuard || postAction === 'counter' || closeForCounter) {
              const gRoll = Math.random();
              if (gRoll < 0.22) {
                // Snap 3-4 flickering whip jabs off his walking guard -> 50/50 Fiery Body Shot or Signature Chopper Right!
                const fin: AttackKind = Math.random() < 0.5 ? 'hook' : 'straight';
                this.startChampionJabSetup(e, p, fin, isChamp, isContender);
                this.clampEnemyBounds(e, metrics);
                continue;
              }
              // Rip straight out of his walking guard with a Fiery Body Shot, Signature Chopper Right, or crisp 2-hit combo!
              let counterKind: AttackKind;
              let chainStep = 0;
              if (gRoll < 0.54) {
                counterKind = 'straight'; // Signature Chopper Right!
              } else if (gRoll < 0.84) {
                counterKind = 'hook'; // Fiery Body Shot!
                chainStep = Math.random() < 0.32 ? 1 : 0; // Body -> Chopper Right!
              } else {
                counterKind = Math.random() < 0.65 ? 'jab' : 'cross';
                chainStep = counterKind === 'jab' ? (Math.random() < 0.55 ? 1 : 2) : 1;
              }
              e.state = 'attack';
              e.attackKind = counterKind;
              e.comboStep = chainStep;
              e.animTimer = 0;
              e.stateTimer =
                counterKind === 'hook'
                  ? isChamp
                    ? 0.24
                    : 0.27
                  : counterKind === 'straight'
                  ? isChamp
                    ? 0.26
                    : 0.3
                  : isChamp
                  ? 0.16
                  : 0.19;
              e.hasHitThisSwing = false;
              e.vx =
                e.facing *
                (counterKind === 'straight'
                  ? 106
                  : counterKind === 'hook'
                  ? 98
                  : 68);
              arcadeAudio.playWhoosh();
              if (counterKind === 'hook' || counterKind === 'straight') {
                this.spawnImpactParticles(
                  e.x + e.facing * 10,
                  e.y,
                  counterKind === 'hook' ? 22 : 32,
                  counterKind === 'straight' ? '#facc15' : '#fb923c',
                  6,
                  'spark'
                );
                if (postAction === 'counter' || counterKind === 'straight') {
                  this.spawnFloatingText(
                    e.x,
                    e.y,
                    52,
                    counterKind === 'straight' ? 'CHOPPER RIGHT!' : 'BODY COUNTER!',
                    counterKind === 'straight' ? '#facc15' : '#fb923c'
                  );
                }
              }
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            e.state = 'idle';
            e.aiCooldown = 0.03;
            continue;
          }
          if (isPopMan) {
            const popWasCountering = e.hitmanPostBlockAction === 'counter';
            e.hitmanPostBlockAction = null;
            const distNow = Math.abs(p.x - e.x);
            const dyNow = Math.abs(p.y - e.y);
            const closeNow = distNow <= 58 && dyNow <= 24;
            const popRangeNow = distNow > 58 && distNow <= 96 && dyNow <= 26;
            if (closeNow) {
              e.facing = p.x >= e.x ? 1 : -1;
              const pRoll = Math.random();
              if (popWasCountering || pRoll < 0.54) {
                // Snap straight off his tight close guard into a crisp explosive counter punch!
                e.state = 'attack';
                e.attackKind = Math.random() < 0.54 ? 'uppercut_left' : 'cross';
                e.comboStep = Math.random() < 0.55 ? 1 : 0;
                e.animTimer = 0;
                e.invulnTimer = Math.max(e.invulnTimer, 0.14);
                e.stateTimer = isChamp ? 0.19 : isContender ? 0.21 : 0.23;
                e.hasHitThisSwing = false;
                e.vx = e.facing * Math.max(66, Math.min(130, distNow * 2.0 + 28));
                arcadeAudio.playWhoosh();
                this.spawnImpactParticles(e.x + e.facing * 12, e.y, 28, '#fb923c', 8, 'spark');
                this.spawnFloatingText(e.x, e.y, 54, 'EXPLOSIVE COUNTER!', '#fb923c');
              } else {
                // Snap directly out of close guard into a defensive slip-dodge -> explosive counter!
                e.state = 'dodge';
                e.animTimer = 0;
                e.stateTimer = 0.18;
                e.invulnTimer = 0.25;
                e.comboStep = 5;
                e.vx = -e.facing * 94;
                e.vy = (p.y >= e.y ? -1 : 1) * 44;
                arcadeAudio.playWhoosh();
                this.spawnImpactParticles(e.x, e.y, 12, '#38bdf8', 6, 'dust');
              }
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            if (popRangeNow) {
              // At outside range coming out of guard -> immediately blast Rapid-Fire Pop Punch to keep Under Dog out!
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'attack';
              e.attackKind = 'straight';
              e.comboStep = Math.random() < (isChamp ? 0.78 : isContender ? 0.66 : 0.45) ? 10 : 0;
              e.animTimer = 0.22;
              e.stateTimer = isChamp ? 0.27 : isContender ? 0.3 : 0.33;
              e.hasHitThisSwing = false;
              e.vx = e.facing * (distNow > 76 ? 56 : 22);
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x + e.facing * 14, e.y, 30, '#facc15', 7, 'spark');
              this.spawnImpactParticles(e.x + e.facing * 18, e.y, 30, '#38bdf8', 5, 'spark');
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            e.state = 'idle';
            e.aiCooldown = 0.03;
            continue;
          }
          if (isStone) {
            const stoneWasCountering = e.hitmanPostBlockAction === 'counter';
            e.hitmanPostBlockAction = null;
            const stoneDistX = Math.abs(p.x - e.x);
            const inStoneClose = stoneDistX <= 58 && Math.abs(p.y - e.y) <= 24;
            const inStoneSlideDist = stoneDistX <= 116 && Math.abs(p.y - e.y) <= 26;
            if (
              readyToStrikeOutOfGuard ||
              (inStoneSlideDist && (stoneWasCountering || Math.random() < 0.82))
            ) {
              e.facing = p.x >= e.x ? 1 : -1;
              if (!inStoneClose) {
                const farRoll = Math.random();
                if (stoneDistX <= 82 && farRoll < 0.42) {
                  // Mid-range tactical 3-4 snapping light jabs closing distance -> power shot!
                  this.startChampionJabSetup(e, p, 'body_blast_jab', isChamp, isContender);
                  this.clampEnemyBounds(e, metrics);
                  continue;
                }
                if (farRoll < 0.62) {
                  // Stay disciplined behind Stone Guard and keep walking the player down!
                  e.state = 'guard';
                  e.stateTimer = isChamp ? 0.52 : isContender ? 0.58 : 0.64;
                  e.aiCooldown = 0.06;
                  this.clampEnemyBounds(e, metrics);
                  continue;
                }
                // From a distance: burst in with his Sliding 2-Hit Combo!
                e.state = 'attack';
                e.attackKind = 'body_blast_jab';
                e.comboStep = Math.random() < 0.62 ? 2 : 1;
                e.animTimer = 0;
                e.stateTimer = isChamp ? 0.24 : isContender ? 0.26 : 0.29;
                e.hasHitThisSwing = false;
                e.vx = e.facing * Math.max(210, Math.min(315, stoneDistX * 3.1 + 92));
                e.vy = Math.max(-115, Math.min(115, (p.y - e.y) * 4.0));
                arcadeAudio.playWhoosh();
                this.spawnImpactParticles(e.x - e.facing * 8, e.y, 6, '#f8fafc', 6, 'dust');
                this.spawnImpactParticles(e.x + e.facing * 10, e.y, 24, '#fb923c', 7, 'spark');
                this.spawnFloatingText(e.x, e.y, 54, 'STONE SLIDE 1-2!', '#fb923c');
                this.clampEnemyBounds(e, metrics);
                continue;
              }
              // Already inside: smart defensive mix of crisp light jabs/1-2s, setup jabs, close slips, and heavy power shots!
              const cRoll = Math.random();
              if (cRoll < 0.24) {
                // Fast light Jab -> Cross counter off his guard!
                e.state = 'attack';
                e.attackKind = 'jab';
                e.comboStep = Math.random() < 0.65 ? 3 : 1;
                e.animTimer = 0;
                e.stateTimer = isChamp ? 0.15 : isContender ? 0.17 : 0.19;
                e.hasHitThisSwing = false;
                e.vx = e.facing * 82;
                arcadeAudio.playWhoosh();
                this.clampEnemyBounds(e, metrics);
                continue;
              }
              if (cRoll < 0.44) {
                const fin: AttackKind = Math.random() < 0.56 ? 'body_blast_jab' : 'straight';
                this.startChampionJabSetup(e, p, fin, isChamp, isContender);
                this.clampEnemyBounds(e, metrics);
                continue;
              }
              if (cRoll < 0.62) {
                // Go-To Sliding 2-Hit Combo right inside the pocket -> chains into KO hunt!
                e.state = 'attack';
                e.attackKind = 'body_blast_jab';
                e.comboStep = Math.random() < 0.58 ? 2 : 1;
                e.animTimer = 0;
                e.stateTimer = isChamp ? 0.23 : isContender ? 0.25 : 0.28;
                e.hasHitThisSwing = false;
                e.vx = e.facing * 185;
                arcadeAudio.playWhoosh();
                this.spawnImpactParticles(e.x + e.facing * 10, e.y, 24, '#fb923c', 7, 'spark');
                this.spawnFloatingText(e.x, e.y, 54, 'STONE SLIDE 1-2!', '#fb923c');
              } else if (cRoll < 0.76) {
                // Close Slip -> Instant 2-Hit Counter Combo!
                e.state = 'dodge';
                e.animTimer = 0;
                e.stateTimer = 0.2;
                e.invulnTimer = 0.25;
                e.comboStep = 1;
                e.vx = e.facing * 145;
                e.vy = 0;
                arcadeAudio.playWhoosh();
                this.spawnImpactParticles(e.x - e.facing * 8, e.y, 10, '#f8fafc', 6, 'dust');
              } else if (cRoll < 0.9) {
                // Direct Close Body Punch -> Rising Uppercut KO Finisher!
                e.state = 'attack';
                e.attackKind = 'hook';
                e.comboStep = Math.random() < 0.45 ? 2 : 1;
                e.animTimer = 0;
                e.stateTimer = isChamp ? 0.22 : isContender ? 0.24 : 0.27;
                e.hasHitThisSwing = false;
                e.vx = e.facing * 128;
                arcadeAudio.playWhoosh();
                this.spawnImpactParticles(e.x + e.facing * 10, e.y, 20, '#fb923c', 7, 'spark');
                this.spawnFloatingText(e.x, e.y, 54, 'UPPERCUT COMBO!', '#fb923c');
              } else {
                // Close-Range Knockout Punch!
                e.state = 'attack';
                e.attackKind = 'straight';
                e.comboStep = 0;
                e.animTimer = 0;
                e.stateTimer = isChamp ? 0.26 : isContender ? 0.29 : 0.32;
                e.hasHitThisSwing = false;
                e.vx = e.facing * 136;
                arcadeAudio.playWhoosh();
                this.spawnImpactParticles(e.x + e.facing * 12, e.y, 32, '#facc15', 8, 'spark');
              }
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            // Still closing distance? Stay behind his iron guard and keep walking in!
            if (Math.abs(p.x - e.x) > 46 && Math.abs(p.x - e.x) < 190) {
              e.state = 'guard';
              e.stateTimer = 0.72;
              e.aiCooldown = 0.04;
              continue;
            }
            e.state = 'idle';
            e.aiCooldown = 0.05;
            continue;
          }
          if (e.palette === 'street_red') {
            const bigGWasCountering = e.hitmanPostBlockAction === 'counter';
            e.hitmanPostBlockAction = null;
            const inBigGRange =
              Math.abs(p.x - e.x) <= 60 && Math.abs(p.y - e.y) <= 24;
            if (
              readyToStrikeOutOfGuard ||
              (inBigGRange && (bigGWasCountering || Math.random() < 0.94))
            ) {
              // Drop the iron guard right in range: frequently unload his Clubbing Power Right to force the player to block,
              // mixed with 3 stiff setup jabs into his Power Right or a heavy Cross -> Power Right!
              e.facing = p.x >= e.x ? 1 : -1;
              const bRoll = Math.random();
              if (!bigGWasCountering && bRoll < 0.22) {
                this.startChampionJabSetup(e, p, 'straight', isChamp, isContender, 3);
                this.clampEnemyBounds(e, metrics);
                continue;
              }
              const powerRightRate = isChamp ? 0.84 : isContender ? 0.78 : 0.72;
              const kind: AttackKind =
                bigGWasCountering && bRoll < 0.76
                  ? 'straight'
                  : bRoll < powerRightRate
                  ? 'straight'
                  : bRoll < powerRightRate + 0.11
                  ? 'cross'
                  : 'jab';
              e.state = 'attack';
              e.attackKind = kind;
              e.comboStep =
                kind === 'jab' && Math.random() < 0.78
                  ? 1
                  : kind === 'cross' && Math.random() < 0.55
                  ? 1
                  : 0;
              e.animTimer = 0;
              e.stateTimer =
                kind === 'straight'
                  ? isChamp
                    ? 0.33
                    : isContender
                    ? 0.36
                    : 0.39
                  : kind === 'cross'
                  ? isChamp
                    ? 0.25
                    : isContender
                    ? 0.27
                    : 0.3
                  : isChamp
                  ? 0.21
                  : isContender
                  ? 0.23
                  : 0.25;
              e.hasHitThisSwing = false;
              e.vx = e.facing * (kind === 'straight' ? 94 : kind === 'cross' ? 58 : 36);
              arcadeAudio.playWhoosh();
              if (kind === 'straight') {
                this.spawnImpactParticles(e.x + e.facing * 12, e.y, 30, '#facc15', 9, 'spark');
                if (bigGWasCountering || Math.random() < 0.42) {
                  this.spawnFloatingText(e.x, e.y, 54, 'POWER RIGHT!', '#facc15');
                }
              }
              this.clampEnemyBounds(e, metrics);
              continue;
            }
            // Still walking down the opponent? Keep his 4-frame iron guard up as he marches in!
            if (Math.abs(p.x - e.x) > 44 && Math.abs(p.x - e.x) < 225) {
              e.state = 'guard';
              e.stateTimer = 0.88;
              e.aiCooldown = 0.03;
              continue;
            }
            e.state = 'idle';
            e.aiCooldown = 0.04;
            continue;
          }
          if (
            isCoach &&
            e.hitmanPostBlockAction === 'dodge_counter' &&
            Math.abs(p.x - e.x) <= 92 &&
            Math.abs(p.y - e.y) <= 32
          ) {
            // Coach smoothly slips straight out of guard into a Swirl-Shuffle counter!
            e.hitmanPostBlockAction = null;
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'dodge';
            e.greatestPhase = 'close_shuffle';
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.19 : isContender ? 0.21 : 0.25;
            e.invulnTimer = 0.3;
            e.comboStep = 1;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.vx = 0;
            e.vy = 0;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x, e.y, 4, '#fde047', 7, 'dust');
            this.spawnFloatingText(e.x, e.y, 52, 'COACH SHUFFLE!', '#facc15');
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (
            (isDragon ||
              isClownBoxer ||
              isCoach ||
              isWhiteTiger ||
              isGhost ||
              isMonkey ||
              isMaskUp ||
              isTheChamp ||
              isPopMan ||
              isSweetScience) &&
            (e.hitmanPostBlockAction === 'counter' ||
              this.playerConsecutiveHookCount >= 2) &&
            Math.abs(p.x - e.x) <= 78 &&
            Math.abs(p.y - e.y) <= 28
          ) {
            // Immediate counter-punch out of high guard so trained defenders break out of block-stun and punish hook-mashing!
            e.hitmanPostBlockAction = null;
            e.facing = p.x >= e.x ? 1 : -1;
            const distNow = Math.abs(p.x - e.x);
            const counterKind: AttackKind = isTheChamp
              ? Math.random() < 0.62
                ? 'uppercut_left'
                : 'body_blast_jab'
              : isDragon
              ? distNow <= 48 && Math.random() < 0.56
                ? 'uppercut_right'
                : 'straight'
              : isCoach
              ? distNow <= 46 && Math.random() < 0.28
                ? 'uppercut_right'
                : Math.random() < 0.56
                ? 'hook'
                : 'jab'
              : isWhiteTiger
              ? 'uppercut_right'
              : isPopMan || isSweetScience
              ? 'uppercut_left'
              : Math.random() < 0.5
              ? 'cross'
              : 'hook';
            e.state = 'attack';
            e.attackKind = counterKind;
            e.comboStep =
              isTheChamp && counterKind === 'body_blast_jab'
                ? 7
                : isCoach && counterKind === 'hook'
                ? 3
                : isCoach && counterKind === 'jab'
                ? 2
                : counterKind === 'cross' || isPopMan
                ? 1
                : 0;
            e.animTimer = 0;
            e.invulnTimer = Math.max(e.invulnTimer, 0.18);
            e.stateTimer =
              isTheChamp && counterKind === 'uppercut_left'
                ? isChamp
                  ? 0.34
                  : isContender
                  ? 0.36
                  : 0.38
                : isTheChamp && counterKind === 'body_blast_jab'
                ? isChamp
                  ? 0.24
                  : isContender
                  ? 0.26
                  : 0.28
                : counterKind === 'straight' || counterKind === 'uppercut_right'
                ? isChamp
                  ? 0.27
                  : isContender
                  ? 0.3
                  : 0.33
                : isChamp
                ? 0.2
                : isContender
                ? 0.22
                : 0.25;
            e.hasHitThisSwing = false;
            e.vx = e.facing * Math.max(82, Math.min(165, distNow * 2.2 + 44));
            e.vy = Math.max(-78, Math.min(78, (p.y - e.y) * 3.0));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 12, e.y, 26, '#facc15', 7, 'spark');
            this.spawnFloatingText(
              e.x,
              e.y,
              52,
              isTheChamp && counterKind === 'body_blast_jab'
                ? 'BODY COUNTER!'
                : isDragon && counterKind === 'uppercut_right'
                ? 'DRAGON UPPERCUT!'
                : isCoach && counterKind === 'hook'
                ? 'DUCK COUNTER!'
                : 'COUNTER!',
              '#facc15'
            );
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          e.state = 'idle';
          if (!readyToStrikeOutOfGuard) {
            if (isCoach) {
              // Coach glides straight out of guard with a crisp swirl-shuffle or rapid reset
              e.aiCooldown = 0.04;
              if (Math.random() < 0.42) {
                e.state = 'dodge';
                e.greatestPhase =
                  Math.abs(p.x - e.x) <= 78 ? 'close_shuffle' : 'retreat_shuffle';
                e.animTimer = 0;
                e.stateTimer = isChamp ? 0.21 : isContender ? 0.24 : 0.28;
                e.invulnTimer = 0.26;
                e.comboStep = e.greatestPhase === 'close_shuffle' ? 1 : 0;
                e.vx = 0;
                e.vy = 0;
                arcadeAudio.playWhoosh();
                this.spawnImpactParticles(e.x, e.y, 4, '#fde047', 5, 'dust');
              } else {
                e.aiRetreatTimer = isChamp ? 0.26 : isContender ? 0.32 : 0.4;
                e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
              }
            } else if (isDragon) {
              // Counter-punching technician: stays coiled to rip an Uppercut or Dragon Straight, or smoothly angles out
              e.aiCooldown = 0.03;
              if (Math.abs(p.x - e.x) > 54 || Math.random() < 0.22) {
                e.aiRetreatTimer = isChamp ? 0.34 : 0.44;
                e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
              }
            } else if (isClownBoxer) {
              // Out of a clean block: either instantly counter-stick or zoom away!
              e.aiCooldown = 0.04;
              if (Math.random() < 0.45) {
                e.aiRetreatTimer = isChamp ? 0.65 : 0.78;
                e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
              }
            } else {
              e.aiCooldown = isTheChamp
                ? 0.06
                : isChamp
                ? 0.18
                : isContender
                ? 0.24
                : 0.35;
            }
          }
        }
        if (e.state === 'guard') {
          continue;
        }
      }

      const dx = p.x - e.x;
      const dy = p.y - e.y;
      if (Math.abs(dx) > 2) {
        e.facing = dx >= 0 ? 1 : -1;
      }
      const storyChampTempoMult =
        this.mode === 'STORY' && e.isBoss && isChampionPaletteId(e.palette)
          ? 1.15
          : 1;
      e.aiCooldown -= dt * storyChampTempoMult;
      e.aiActionTimer -= dt;
      if (e.aiActionTimer <= 0) {
        e.aiActionTimer = (isChamp ? 0.55 : isContender ? 0.68 : 0.85) + Math.random() * 0.7;
        e.aiStrafeDir = isDuelOpponent
          ? this.duelOrbitDir
          : Math.random() > 0.5
          ? 1
          : -1;
      }

      // Badly hurt dizzy survival AI: Champions & Sub-Bosses wobble and actively evade for 3 seconds to avoid KO!
      if ((e.dizzyTimer ?? 0) > 0) {
        const absDxDizzy = Math.abs(dx);
        const absDyDizzy = Math.abs(dy);
        if (
          p.state === 'attack' &&
          absDxDizzy < 62 &&
          absDyDizzy < 28 &&
          e.aiCooldown <= 0
        ) {
          const elusiveBonus =
            isGreatest || isSweetScience || isGypsy || isGhost || isHitman ? 0.14 : 0;
          const surviveDodgeChance =
            (isChamp ? 0.28 : isContender ? 0.22 : 0.16) + elusiveBonus;
          if (Math.random() < surviveDodgeChance) {
            e.state = 'dodge';
            if (isGreatest) {
              e.greatestPhase = 'retreat_shuffle';
            }
            e.animTimer = 0;
            e.stateTimer = 0.24;
            e.invulnTimer = 0.24;
            e.vx = -e.facing * 175;
            e.vy = e.aiStrafeDir * 72;
            e.aiCooldown = 0.42;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x, e.y, 4, '#cbd5e1', 5, 'dust');
            this.clampEnemyBounds(e, metrics);
            continue;
          } else if (Math.random() < 0.36) {
            e.state = 'guard';
            e.stateTimer = 0.36;
            e.aiCooldown = 0.38;
            this.clampEnemyBounds(e, metrics);
            continue;
          }
        }
        const bounds = this.getArenaBounds(metrics);
        const curSide = e.x >= p.x ? 1 : -1;
        const roomOnSide = curSide > 0 ? bounds.maxX - e.x : e.x - bounds.minX;
        const awayDir =
          roomOnSide < 26
            ? bounds.maxX - p.x >= p.x - bounds.minX
              ? 1
              : -1
            : curSide;
        const targetX = Math.max(
          bounds.minX + 12,
          Math.min(bounds.maxX - 12, p.x + awayDir * 116)
        );
        const targetY = Math.max(
          bounds.minY + 8,
          Math.min(bounds.maxY - 8, p.y + e.aiStrafeDir * 34)
        );
        const mvX = targetX - e.x;
        const mvY = targetY - e.y;
        const mvLen = Math.hypot(mvX, mvY) || 1;
        const dizzySpeed = e.speed * 0.7;
        const wobbleY = Math.sin(this.time * 12 + e.x * 0.05) * 18;
        e.x += (mvX / mvLen) * dizzySpeed * dt;
        e.y += ((mvY / mvLen) * dizzySpeed * 0.8 + wobbleY) * dt;
        e.state = 'walk';
        this.clampEnemyBounds(e, metrics);
        continue;
      }

      const isEngagedSlot = engagedIds.has(e.id);
      const waitSlot = waitingRankById.get(e.id) ?? 0;
      const isTrikeClown = e.palette === 'clown_trike';
      const isRottweiler = e.palette === 'rottweiler';
      const isAlleyDog = e.palette === 'alley_dog' || isRottweiler;
      const champKoFinisherDmg = Math.round(e.power * 2.15);
      const champHuntingKo =
        isTheChamp &&
        (p.hp <= Math.max(champKoFinisherDmg + 14, Math.round(p.maxHp * 0.42)) ||
          (p.dizzyTimer ?? 0) > 0);
      const desiredDist = isTrikeClown
        ? isEngagedSlot
          ? 88
          : 118 + (waitSlot % 2) * 18
        : isPopMan
        ? 76
        : isDragon
        ? 40
        : isAlleyDog || isAlleyScrappy
        ? isEngagedSlot
          ? isAlleyScrappy
            ? 26
            : 24
          : 74 + (waitSlot % 2) * 14
        : isEngagedSlot
        ? isTheChamp
          ? champHuntingKo
            ? 112
            : 26
          : 28
        : 136 + (waitSlot % 3) * 20;
      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);

      const isBigG = e.palette === 'street_red';
      const bigGDefenseBroken = isBigG && (e.bigGGuardBrokenTimer ?? 0) > 0;
      if (
        isBigG &&
        !bigGDefenseBroken &&
        absDx < 260 &&
        e.aiCooldown <= 0.18 &&
        (isEngagedSlot || absDx < 210)
      ) {
        e.state = 'guard';
        e.stateTimer = 1.45;
        continue;
      }
      // Stone Hands is VERY defensive: walks in blocking behind his tight high guard while hunting for his Power Combo!
      if (
        isStone &&
        absDx > 36 &&
        absDx < 195 &&
        (isEngagedSlot || absDx < 150) &&
        Math.random() < 0.32
      ) {
        e.state = 'guard';
        e.stateTimer = isChamp ? 0.88 : isContender ? 0.94 : 1.02;
        continue;
      }
      // Champions actively keep a tight defensive guard up while stalking through mid-range!
      const isDefensiveStalkChamp =
        isJoe ||
        isHitman ||
        isPopMan ||
        isSweetScience ||
        isGypsy ||
        isTheChamp;
      if (
        (isDefensiveStalkChamp || isMaskUp) &&
        absDx > 38 &&
        absDx < 152 &&
        e.aiCooldown <= (isJoe ? 0.1 : 0.24) &&
        Math.random() <
          (isJoe
            ? isChamp
              ? 0.05
              : isContender
              ? 0.035
              : 0.02
            : isDefensiveStalkChamp
            ? isChamp
              ? 0.14
              : isContender
              ? 0.11
              : 0.085
            : isEliteStreetBoxer
            ? 0.048
            : 0.04)
      ) {
        e.state = 'guard';
        e.stateTimer = isJoe
          ? 0.52
          : isTheChamp
          ? 0.78
          : isSweetScience || isHitman
          ? 0.72
          : isGypsy || isPopMan
          ? 0.62
          : isEliteStreetBoxer
          ? 0.62
          : 0.68;
        continue;
      }
      const isSuburbanBrawler =
        e.palette === 'suburban_polo' ||
        e.palette === 'suburban_plaid' ||
        e.palette === 'suburban_grill';
      const slipChance = isAlleyDog || isSuburbanBrawler
        ? 0
        : isGhost
        ? isChamp
          ? 0.7
          : isContender
          ? 0.62
          : 0.52
        : isGypsy
        ? absDx <= 56
          ? isChamp
            ? 0.38
            : isContender
            ? 0.3
            : 0.18
          : isChamp
          ? 0.62
          : isContender
          ? 0.48
          : 0.32
        : isSweetScience
        ? isChamp
          ? 0.6
          : isContender
          ? 0.46
          : 0.3
        : isStone
        ? absDx <= 58
          ? isChamp
            ? 0.8
            : isContender
            ? 0.62
            : 0.32
          : isChamp
          ? 0.5
          : isContender
          ? 0.36
          : 0.2
        : isMaskUp
        ? isChamp
          ? 0.78
          : isContender
          ? 0.68
          : 0.56
        : isHitman
        ? isChamp
          ? 0.46
          : isContender
          ? 0.34
          : 0.22
        : isPopMan
        ? absDx <= 58
          ? isChamp
            ? 0.88
            : isContender
            ? 0.72
            : 0.4
          : isChamp
          ? 0.72
          : isContender
          ? 0.56
          : 0.32
        : isDragon
        ? isChamp
          ? 0.68
          : isContender
          ? 0.56
          : 0.4
        : isClownBoxer
        ? isChamp
          ? 0.28
          : isContender
          ? 0.22
          : 0.14
        : isTheChamp
        ? isChamp
          ? 0.54
          : isContender
          ? 0.42
          : 0.3
        : isJoe
        ? e.state === 'walk'
          ? isChamp
            ? 0.42
            : isContender
            ? 0.3
            : 0.18
          : isChamp
          ? 0.54
          : isContender
          ? 0.42
          : 0.28
        : isBigG
        ? isChamp
          ? 0.28
          : isContender
          ? 0.2
          : 0.12
        : isCoach
        ? isChamp
          ? 0.72
          : isContender
          ? 0.64
          : 0.42
        : isWhiteTiger
        ? isChamp
          ? 0.58
          : isContender
          ? 0.46
          : 0.32
        : isEliteStreetBoxer
        ? isChamp
          ? 0.22
          : isContender
          ? 0.17
          : 0.12
        : 0;
      const guardChance = isAlleyDog || isSuburbanBrawler
        ? 0
        : isGhost
        ? 0.34
        : isStone
        ? isChamp
          ? 0.96
          : isContender
          ? 0.86
          : 0.64
        : isSweetScience
        ? isChamp
          ? 0.9
          : isContender
          ? 0.76
          : 0.52
        : isGypsy
        ? absDx <= 62
          ? isChamp
            ? 0.95
            : isContender
            ? 0.84
            : 0.58
          : isChamp
          ? 0.88
          : isContender
          ? 0.74
          : 0.48
        : isHitman
        ? isChamp
          ? 0.88
          : isContender
          ? 0.78
          : 0.56
        : isPopMan
        ? absDx <= 58
          ? isChamp
            ? 0.92
            : isContender
            ? 0.78
            : 0.52
          : isChamp
          ? 0.82
          : isContender
          ? 0.68
          : 0.44
        : isJoe
        ? e.state === 'walk'
          ? isChamp
            ? 0.42
            : isContender
            ? 0.3
            : 0.18
          : isChamp
          ? 0.62
          : isContender
          ? 0.48
          : 0.34
        : isMaskUp
        ? isChamp
          ? 0.86
          : isContender
          ? 0.74
          : 0.52
        : isDragon
        ? isChamp
          ? 0.92
          : isContender
          ? 0.84
          : 0.66
        : isClownBoxer
        ? isChamp
          ? 0.86
          : isContender
          ? 0.74
          : 0.52
        : isCoach
        ? isChamp
          ? 0.88
          : isContender
          ? 0.82
          : 0.58
        : isWhiteTiger
        ? isChamp
          ? 0.78
          : isContender
          ? 0.68
          : 0.5
        : isEliteStreetBoxer
        ? isChamp
          ? 0.56
          : isContender
          ? 0.46
          : 0.34
        : isChamp
        ? isTheChamp
          ? 0.78
          : isBigG
          ? bigGDefenseBroken
            ? 0
            : 0.95
          : e.isBoss
          ? 0.78
          : 0.34
        : isContender
        ? isTheChamp
          ? 0.84
          : isBigG
          ? bigGDefenseBroken
            ? 0
            : 0.88
          : e.isBoss
          ? 0.66
          : 0.28
        : isTheChamp
        ? 0.62
        : isBigG
        ? bigGDefenseBroken
          ? 0
          : 0.78
        : e.isBoss
        ? 0.46
        : 0.16;

      const isPlayerSuperIncoming =
        p.state === 'attack' &&
        (p.attackKind === 'straight' || p.attackKind === 'super_straight');
      const playerUsingWeakness =
        p.palette === 'hero' &&
        isPlayerSuperIncoming &&
        isSuperPunchWeaknessFor(
          this.heroSuperActiveId ?? this.equippedSuperPunch,
          e.palette
        );
      const isChampReactiveBoss =
        isJoe ||
        isStone ||
        isHitman ||
        isPopMan ||
        isSweetScience ||
        isGypsy ||
        isBigG ||
        isGreatest ||
        isTheChamp;
      const joeWalkingIn = isJoe && e.state === 'walk';
      const effectiveSlipChance =
        isChampReactiveBoss && isPlayerSuperIncoming
          ? isBigG
            ? bigGDefenseBroken
              ? 0
              : isChamp
              ? 0.34
              : isContender
              ? 0.24
              : 0.14
            : isJoe
            ? joeWalkingIn
              ? isChamp
                ? 0.36
                : isContender
                ? 0.24
                : 0.14
              : isChamp
              ? 0.54
              : isContender
              ? 0.4
              : 0.24
            : Math.min(
                0.93,
                Math.max(
                  slipChance + (isChamp ? 0.22 : isContender ? 0.16 : 0.08),
                  isChamp ? 0.86 : isContender ? 0.72 : 0.44
                )
              )
          : slipChance;
      const isPlayerHookIncoming =
        p.state === 'attack' &&
        (p.attackKind === 'hook' ||
          p.attackKind === 'uppercut_left' ||
          p.attackKind === 'uppercut_right' ||
          p.attackKind === 'body_blast_jab' ||
          p.attackKind === 'body_blast_cross');
      // Scale per-frame reactive checks by dt so Champions' & Elite Street Brawlers' stated probabilities behave like true
      // per-punch rates instead of stacking ~10x per windup into an unbreakable slip/guard wall!
      const champReactScale = isJoe
        ? Math.min(1, dt * 6.8)
        : isStone
        ? Math.min(1, dt * 4.5)
        : isHitman || isSweetScience || isGypsy || isTheChamp
        ? Math.min(1, dt * 8.0)
        : isEliteStreetBoxer
        ? Math.min(1, dt * 4.0)
        : 1;
      const storyChampDefMult =
        this.mode === 'STORY' && e.isBoss && isChampionPaletteId(e.palette)
          ? 1.12
          : 1;
      const appliedSlipChance = Math.min(
        0.94,
        effectiveSlipChance * champReactScale * storyChampDefMult
      );
      const appliedGuardChance = Math.min(
        0.94,
        guardChance * champReactScale * storyChampDefMult
      );

      if (
        !isAlleyDog &&
        !playerUsingWeakness &&
        !(isEliteStreetBoxer && isPlayerHookIncoming) &&
        p.state === 'attack' &&
        absDx <
          (isChampReactiveBoss && isPlayerSuperIncoming
            ? isJoe
              ? 92
              : 118
            : isGypsy
            ? 94
            : isTheChamp
            ? 88
            : isSweetScience
            ? 90
            : isGhost
            ? 74
            : isStone
            ? 82
            : isBigG
            ? 78
            : isPopMan
            ? 82
            : isHitman
            ? 76
            : isMaskUp
            ? 80
            : isCoach
            ? 84
            : isWhiteTiger
            ? 66
            : isDragon
            ? 74
            : isClownBoxer
            ? 58
            : isEliteStreetBoxer
            ? 58
            : isJoe
            ? 64
            : isEngagedSlot
            ? 46
            : 38) &&
        absDy <
          (isChampReactiveBoss && isPlayerSuperIncoming
            ? isJoe
              ? 30
              : 38
            : isGypsy
            ? 34
            : isTheChamp || isSweetScience
            ? 32
            : isStone || isPopMan || isBigG || isHitman || isDragon || isCoach
            ? 30
            : isJoe
            ? 26
            : isGhost ||
              isMaskUp ||
              isWhiteTiger ||
              isClownBoxer ||
              isEliteStreetBoxer
            ? 26
            : 18) &&
        e.aiCooldown <=
          (isJoe
            ? 0.38
            : isChampReactiveBoss && isPlayerSuperIncoming
            ? 1.6
            : isGypsy
            ? 1.25
            : isSweetScience
            ? 1.2
            : isTheChamp
            ? 1.15
            : isCoach
            ? 0.96
            : isDragon
            ? 0.92
            : isWhiteTiger
            ? 0.86
            : isStone
            ? 0.95
            : isBigG
            ? 0.52
            : isPopMan
            ? 0.92
            : isGhost
            ? 0.75
            : isHitman
            ? 0.88
            : isMaskUp
            ? 0.85
            : isEliteStreetBoxer
            ? 0.46
            : isClownBoxer
            ? 0.45
            : 0.2)
      ) {
        const defRoll = Math.random();
        if (defRoll < appliedSlipChance) {
          if (isMaskUp) {
            this.startMaskUpPhantomSlide(e, p, metrics, Math.random() < 0.3);
            continue;
          }
          const gypsyShortSlide =
            isGypsy && !isPlayerSuperIncoming && (absDx >= 42 || Math.random() < 0.64);
          e.state = 'dodge';
          e.animTimer = 0;
          e.stateTimer = isJoe ? 0.3 : isTheChamp ? 0.28 : isCoach ? 0.28 : isWhiteTiger ? 0.2 : isStone ? 0.21 : isGypsy ? (gypsyShortSlide ? 0.15 : 0.24) : isSweetScience ? 0.25 : isPopMan ? 0.21 : isDragon ? 0.2 : isGhost ? 0.26 : isHitman ? 0.24 : 0.22;
          e.invulnTimer = isPlayerSuperIncoming && isChampReactiveBoss ? 0.34 : isJoe ? 0.36 : isTheChamp ? 0.32 : isCoach ? 0.31 : isWhiteTiger ? 0.25 : isStone ? 0.26 : isGypsy ? (gypsyShortSlide ? 0.21 : 0.29) : isSweetScience ? 0.31 : isPopMan ? 0.27 : isDragon ? 0.27 : isGhost ? 0.3 : isHitman ? 0.27 : 0.24;
          // Gypsy King slides smoothly just out of punch range (often a crisp short pull-back!) then counters rapidly!
          e.vx = isGypsy
            ? -e.facing * (gypsyShortSlide ? (absDx >= 54 ? 118 : 168) : 265)
            : isSweetScience
            ? -e.facing * (absDx >= 52 ? 120 : 168)
            : isPopMan
            ? -e.facing * (absDx <= 54 ? 88 : 155)
            : isGhost
            ? -e.facing * 168
            : isHitman
            ? -e.facing * 112
            : isMaskUp
            ? absDx < 46
              ? -e.facing * 170
              : absDx <= 62
              ? -e.facing * 86
              : e.facing * 145
            : isCoach
            ? -e.facing * 118
            : isWhiteTiger
            ? e.facing * 155
            : isDragon
            ? -e.facing * (absDx <= 46 ? 132 : 84)
            : isClownBoxer
            ? -e.facing * 115
            : isTheChamp
            ? e.facing * 118
            : isStone
            ? e.facing * (absDx <= 56 ? 95 : 145)
            : isJoe
            ? e.facing * 56
            : e.facing * (isBigG ? 36 : 72);
          e.vy = (dy >= 0 ? -1 : 1) * (isGypsy ? 16 : isSweetScience ? 84 : isGhost ? 96 : isWhiteTiger ? 78 : isDragon ? 74 : isPopMan ? 56 : isHitman ? 64 : isCoach ? 68 : isTheChamp ? 58 : isMaskUp ? 132 : isClownBoxer ? 54 : isStone ? 20 : isBigG ? 24 : 38);
          if (isGypsy) {
            e.comboStep = 1; // Triggers immediate fast forward Countering Straight Cross Right when slide ends!
            e.gypsyCelebrateTimer = 0;
            e.aiRetreatTimer = 0;
          } else if (isWhiteTiger) {
            e.comboStep = 4; // Explodes straight out of forward slip into Tiger Claw Finisher or 4-hit Tiger Blitz!
            e.aiRetreatTimer = 0;
          } else if (isTheChamp) {
            e.comboStep = 3; // Triggers sharp slip-counter punch right after 4-frame slip!
          } else if (isSweetScience) {
            e.comboStep = 2; // Triggers immediate timed Rapid 3-Hit 1-2 Counter out of dodge!
            e.aiRetreatTimer = 0;
          } else if (isStone) {
            e.comboStep = 1; // Triggers immediate 2-Hit Counter Combo right out of close slip!
          } else if (isPopMan) {
            e.comboStep = absDx <= 56 ? 5 : 0; // Immediate short explosive counter out of close dodge!
            e.aiRetreatTimer = 0;
          } else if (isCoach) {
            e.greatestPhase = 'close_shuffle';
            e.stateTimer = isChamp ? 0.2 : isContender ? 0.22 : 0.25;
            e.invulnTimer = 0.32;
            e.comboStep = 1; // Triggers slick swirl-shuffle counter punch right out of dodge!
            e.aiRetreatTimer = 0;
            e.vx = 0;
            e.vy = 0;
            if (Math.random() < 0.48) {
              this.spawnFloatingText(e.x, e.y, 52, 'COACH SHUFFLE!', '#fde047');
            }
          } else if (isDragon) {
            e.comboStep = 1; // Triggers slick Dragon Uppercut or Dragon Straight counter right out of slip!
            e.aiRetreatTimer = 0;
          } else if (isGhost) {
            e.aiRetreatTimer = Math.max(e.aiRetreatTimer, 0.72);
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
          } else if (isHitman || isEliteStreetBoxer) {
            e.hitmanPostBlockAction = 'counter';
          }
          arcadeAudio.playWhoosh();
          this.spawnImpactParticles(
            e.x + (isGypsy ? e.facing * 10 : 0),
            e.y,
            isGypsy ? 6 : 10,
            isGypsy || isWhiteTiger ? '#f8fafc' : isSweetScience ? '#a855f7' : isGhost || isCoach || isDragon ? '#fde047' : isMaskUp ? '#4ade80' : '#38bdf8',
            isGypsy ? 8 : 6,
            'dust'
          );
          if (isPlayerSuperIncoming && isChampReactiveBoss) {
            this.spawnFloatingText(e.x, e.y, 52, 'SUPER SLIP!', '#38bdf8');
          }
          continue;
        }
        if (defRoll < appliedSlipChance + (1 - appliedSlipChance) * appliedGuardChance) {
          e.state = 'guard';
          if (isGypsy) {
            e.hitmanPostBlockAction = 'dodge_counter';
          } else if (isCoach) {
            e.hitmanPostBlockAction =
              Math.random() < 0.48 ? 'dodge_counter' : 'counter';
          } else if (isDragon) {
            e.hitmanPostBlockAction = 'counter';
          }
          e.stateTimer = isGypsy
            ? isChamp
              ? 0.32
              : isContender
              ? 0.36
              : 0.4
            : isHitman
            ? isChamp
              ? 0.56
              : isContender
              ? 0.64
              : 0.72
            : isStone
            ? isChamp
              ? 0.54
              : isContender
              ? 0.6
              : 0.66
            : isWhiteTiger
            ? isChamp
              ? 0.32
              : 0.38
            : isCoach
            ? isChamp
              ? 0.46
              : 0.52
            : isEliteStreetBoxer
            ? isChamp
              ? 0.42
              : 0.48
            : isMaskUp
            ? isChamp
              ? 0.42
              : 0.5
            : isDragon
            ? isChamp
              ? 0.46
              : 0.54
            : isClownBoxer
            ? isChamp
              ? 0.44
              : 0.5
            : isBigG
            ? 1.15
            : isTheChamp
            ? 0.38
            : isChamp
            ? 0.52
            : isContender
            ? 0.48
            : 0.42;
          continue;
        }
      }

      // During the opening 1-on-1 lock-on circle-up, let every Champion/Sub-Boss (except tank-marching Big G) smoothly circle around the player off the ropes!
      if (isDuelOpponent && this.duelOrbitTimer > 0 && !isBigG) {
        const bounds = this.getArenaBounds(metrics);
        const orbit = this.computeRingOrbitTarget(
          e,
          p,
          bounds,
          isGreatest ? 96 : 78,
          isGreatest ? 40 : 36,
          isGreatest ? 2.1 : 1.72,
          dt,
          34,
          0.32
        );
        const mvX = orbit.x - e.x;
        const mvY = orbit.y - e.y;
        const mvLen = Math.hypot(mvX, mvY);
        if (mvLen > 2) {
          const stepDist = Math.min(mvLen, e.speed * (isGreatest ? 1.35 : 1.02) * dt);
          e.x += (mvX / mvLen) * stepDist;
          e.y += (mvY / mvLen) * stepDist;
          e.state = 'walk';
        } else {
          e.state = 'idle';
        }
        if (Math.abs(p.x - e.x) > 2) {
          e.facing = p.x >= e.x ? 1 : -1;
        }
        this.clampEnemyBounds(e, metrics);
        continue;
      }

      // Ghost: smooth, fast in-and-out mover who darts out cleanly to mid-range before snapping right back in!
      if (isGhost && (e.aiRetreatTimer > 0 || (absDx < 62 && e.aiCooldown > 0.1))) {
        const bounds = this.getArenaBounds(metrics);
        const camMin = bounds.minX + 6;
        const camMax = bounds.maxX - 6;
        const curSide = e.x >= p.x ? 1 : -1;
        const roomOnCurrentSide = curSide > 0 ? camMax - e.x : e.x - camMin;
        // Stay on Ghost's current side unless cornered against the edge (prevents center-screen left/right flip-flopping!)
        const awayDir = roomOnCurrentSide < 24 ? -curSide : curSide;
        const retreatTargetX = Math.max(
          camMin,
          Math.min(camMax, p.x + awayDir * 98)
        );
        const retreatTargetY = Math.max(
          bounds.minY + 10,
          Math.min(bounds.maxY - 10, p.y + e.aiStrafeDir * 28)
        );
        const rmx = retreatTargetX - e.x;
        const rmy = retreatTargetY - e.y;
        const rLen = Math.hypot(rmx, rmy);
        if (rLen > 8) {
          const ghostRunSpeed = Math.min(185, e.speed * 1.15);
          const step = Math.min(rLen, ghostRunSpeed * dt);
          e.x += (rmx / rLen) * step;
          e.y += (rmy / rLen) * step;
          if (Math.abs(p.x - e.x) > 4) {
            e.facing = p.x >= e.x ? 1 : -1;
          }
          e.state = 'walk';
          if (Math.random() < 0.28) {
            this.spawnImpactParticles(
              e.x - Math.sign(rmx || 1) * 10,
              e.y,
              2,
              '#e2e8f0',
              1,
              'dust'
            );
          }
        } else {
          if (Math.abs(p.x - e.x) > 4) {
            e.facing = p.x >= e.x ? 1 : -1;
          }
          e.state = 'idle';
          // Reached mid-range cleanly — end retreat immediately so he darts straight back in without flickering!
          e.aiRetreatTimer = 0;
        }
        this.clampEnemyBounds(e, metrics);
        continue;
      }

      // HitMan's lightning-quick in-and-out footwork: darts out diagonally & angles back in hard to track
      if (isHitman && e.aiRetreatTimer > 0) {
        const camMin = (this.lockedCameraX ?? this.cameraX) + 22;
        const camMax = (this.lockedCameraX ?? this.cameraX) + metrics.viewW - 22;
        const spaceLeft = p.x - camMin;
        const spaceRight = camMax - p.x;
        const awayDir =
          absDx < 82
            ? spaceRight >= spaceLeft
              ? 1
              : -1
            : e.x >= p.x
            ? 1
            : -1;
        const retreatTargetX = Math.max(
          camMin,
          Math.min(camMax, p.x + awayDir * 74)
        );
        const retreatTargetY = Math.max(
          16,
          Math.min(metrics.laneHeight - 12, p.y + e.aiStrafeDir * 30)
        );
        const rmx = retreatTargetX - e.x;
        const rmy = retreatTargetY - e.y;
        const rLen = Math.hypot(rmx, rmy);
        e.facing = dx >= 0 ? 1 : -1;
        if (rLen > 8) {
          const dartSpeed = e.speed * 1.24;
          e.x += (rmx / rLen) * dartSpeed * dt;
          e.y += (rmy / rLen) * (dartSpeed * 0.96) * dt;
          e.state = 'walk';
        } else {
          // Reached perimeter — snap right back in to attack!
          e.state = 'idle';
          e.aiRetreatTimer = Math.min(e.aiRetreatTimer, 0.08);
        }
        this.clampEnemyBounds(e, metrics);
        continue;
      }

      // Pop-Man's aggressive outside footwork: keeps Under Dog at Pop Punch reach (~74-82px),
      // aggressively rapid-fires Pop Punches while holding space, and bounces out whenever crowded!
      if (isPopMan && (e.aiRetreatTimer > 0 || (absDx < 52 && e.aiCooldown > 0.07))) {
        const bounds = this.getArenaBounds(metrics);
        const camMin = bounds.minX + 10;
        const camMax = bounds.maxX - 10;
        e.facing = dx >= 0 ? 1 : -1;
        // As soon as he hits Pop Punch range (50..94px), aggressively fire Rapid-Fire Pop Punch to keep Under Dog pinned at distance!
        if (
          absDx >= 50 &&
          absDx <= 94 &&
          absDy <= 26 &&
          e.aiCooldown <= 0.08 &&
          Math.random() < (isChamp ? 0.54 : isContender ? 0.44 : 0.32)
        ) {
          e.aiRetreatTimer = 0;
          e.state = 'attack';
          const useOverdrive = Math.random() < 0.84;
          e.attackKind = useOverdrive ? 'straight' : 'jab';
          e.comboStep = useOverdrive
            ? Math.random() < (isChamp ? 0.8 : isContender ? 0.68 : 0.48)
              ? 10
              : 0
            : 3; // Outside jab chains directly into Pop Punch!
          e.animTimer = useOverdrive ? 0.22 : 0;
          e.stateTimer = useOverdrive
            ? isChamp
              ? 0.27
              : isContender
              ? 0.3
              : 0.33
            : isChamp
            ? 0.14
            : isContender
            ? 0.16
            : 0.18;
          e.hasHitThisSwing = false;
          e.vx = e.facing * (useOverdrive ? (absDx > 76 ? 52 : absDx < 58 ? -20 : 20) : 28);
          if (useOverdrive) {
            this.spawnImpactParticles(e.x + e.facing * 14, e.y, 30, '#facc15', 7, 'spark');
            this.spawnImpactParticles(e.x + e.facing * 18, e.y, 30, '#38bdf8', 5, 'spark');
          }
          arcadeAudio.playWhoosh();
          this.clampEnemyBounds(e, metrics);
          continue;
        }
        const curSide = e.x >= p.x ? 1 : -1;
        const roomOnCurrentSide = curSide > 0 ? camMax - e.x : e.x - camMin;
        const awayDir = roomOnCurrentSide < 24 ? -curSide : curSide;
        const retreatTargetX = Math.max(
          camMin,
          Math.min(camMax, p.x + awayDir * 80)
        );
        const retreatTargetY = Math.max(
          bounds.minY + 10,
          Math.min(bounds.maxY - 10, p.y + e.aiStrafeDir * 24)
        );
        const rmx = retreatTargetX - e.x;
        const rmy = retreatTargetY - e.y;
        const rLen = Math.hypot(rmx, rmy);
        if (rLen > 7) {
          const dartSpeed = e.speed * 1.26;
          const step = Math.min(rLen, dartSpeed * dt);
          e.x += (rmx / rLen) * step;
          e.y += (rmy / rLen) * step;
          e.state = 'walk';
        } else {
          // Reached crisp outside Pop Punch range — stop retreating immediately so he rapid-fires Pop Punch!
          e.state = 'idle';
          e.aiRetreatTimer = 0;
        }
        this.clampEnemyBounds(e, metrics);
        continue;
      }

      // Sweet Science's fast in-and-out footwork: glides rapidly out, angles laterally, and times opponent openings to burst back in with his rapid 3-hit 1-2 combo!
      if (isSweetScience && e.aiRetreatTimer > 0) {
        const camMin = (this.lockedCameraX ?? this.cameraX) + 22;
        const camMax = (this.lockedCameraX ?? this.cameraX) + metrics.viewW - 22;
        e.facing = dx >= 0 ? 1 : -1;
        // Even while angling out, if Underdog swings near him, immediately execute his 4-step slip-dodge into consecutive Rapid Fiery Flurry!
        if (p.state === 'attack' && absDx < 88 && absDy <= 32) {
          e.facing = p.x >= e.x ? 1 : -1;
          e.state = 'dodge';
          e.animTimer = 0;
          e.stateTimer = 0.24;
          e.invulnTimer = 0.29;
          e.comboStep = 2;
          e.aiRetreatTimer = 0;
          e.vx = -e.facing * (absDx >= 52 ? 115 : 165);
          e.vy = (e.y >= p.y ? 1 : -1) * 82;
          arcadeAudio.playWhoosh();
          this.spawnImpactParticles(e.x + e.facing * 6, e.y, 14, '#a855f7', 7, 'spark');
          this.spawnFloatingText(e.x, e.y, 52, 'SWEET SLIP!', '#c084fc');
          this.clampEnemyBounds(e, metrics);
          continue;
        }
        // Time the opponent stepping in or whiffing — slip-weave in or dart straight back in with his consecutive 2-4x Rapid Fiery Flurry!
        if (
          absDx <= 96 &&
          absDy <= 24 &&
          e.aiCooldown <= 0.08 &&
          (p.state === 'attack' || p.state === 'walk') &&
          Math.random() < (isChamp ? 0.18 : isContender ? 0.15 : 0.12)
        ) {
          e.aiRetreatTimer = 0;
          e.state = 'attack';
          e.animTimer = 0;
          e.hasHitThisSwing = false;
          const dartRoll = Math.random();
          if (dartRoll < 0.74) {
            const repRoll = Math.random();
            const reps = repRoll < 0.25 ? 2 : repRoll < 0.68 ? 3 : 4;
            e.attackKind = 'uppercut_left';
            e.comboStep = 10 + (reps - 1);
            e.stateTimer = isChamp ? 0.21 : isContender ? 0.23 : 0.25;
            e.vx = e.facing * 205;
            e.vy = Math.max(-105, Math.min(105, (p.y - e.y) * 3.6));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 11, e.y, 28, '#f97316', 7, 'spark');
          } else if (dartRoll < 0.88) {
            e.attackKind = 'hook';
            e.comboStep = 0;
            e.stateTimer = isChamp ? 0.25 : isContender ? 0.27 : 0.29;
            e.vx = e.facing * 228;
            e.vy = Math.max(-120, Math.min(120, (p.y - e.y) * 4.2));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 12, e.y, 30, '#facc15', 8, 'spark');
            this.spawnFloatingText(e.x, e.y, 54, 'POWER HOOK!', '#facc15');
          } else {
            e.attackKind = 'body_blast_jab';
            e.comboStep = 1;
            e.stateTimer = isChamp ? 0.24 : isContender ? 0.26 : 0.28;
            e.vx = e.facing * 185;
            e.vy = Math.max(-75, Math.min(75, (p.y - e.y) * 2.8));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 28, '#e0f2fe', 7, 'spark');
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }
        // Perform rhythmic 4-step slip-weaves while moving back and forth and angling around Underdog!
        if (Math.random() < dt * 3.4) {
          const weaveDirX = absDx < 62 ? -e.facing : Math.random() < 0.55 ? e.facing : -e.facing;
          e.state = 'dodge';
          e.animTimer = 0;
          e.stateTimer = 0.27;
          e.invulnTimer = 0.29;
          e.comboStep = 6; // Footwork weave: glides cleanly around & snaps into flurry if in range!
          e.vx = weaveDirX * 145;
          e.vy = e.aiStrafeDir * 105;
          this.clampEnemyBounds(e, metrics);
          continue;
        }
        const spaceLeft = p.x - camMin;
        const spaceRight = camMax - p.x;
        const awayDir =
          absDx < 84
            ? spaceRight >= spaceLeft
              ? 1
              : -1
            : e.x >= p.x
            ? 1
            : -1;
        const retreatTargetX = Math.max(
          camMin,
          Math.min(camMax, p.x + awayDir * 96)
        );
        const retreatTargetY = Math.max(
          16,
          Math.min(metrics.laneHeight - 12, p.y + e.aiStrafeDir * 32)
        );
        const rmx = retreatTargetX - e.x;
        const rmy = retreatTargetY - e.y;
        const rLen = Math.hypot(rmx, rmy);
        if (rLen > 8) {
          const dartSpeed = e.speed * 1.28;
          e.x += (rmx / rLen) * dartSpeed * dt;
          e.y += (rmy / rLen) * (dartSpeed * 0.98) * dt;
          e.state = 'walk';
        } else {
          // Reached mid-range ring spacing — snap straight back in!
          e.state = 'idle';
          e.aiRetreatTimer = Math.min(e.aiRetreatTimer, 0.06);
        }
        this.clampEnemyBounds(e, metrics);
        continue;
      }

      // Dragon's slick hit-and-don't-get-hit spacing: glides back on an angle while baiting swings into pull-slips & heavy counters!
      if (isDragon && e.aiRetreatTimer > 0) {
        if (p.state === 'attack' && absDx < 80 && absDy <= 30) {
          e.facing = p.x >= e.x ? 1 : -1;
          e.state = 'dodge';
          e.animTimer = 0;
          e.stateTimer = 0.2;
          e.invulnTimer = 0.27;
          e.comboStep = 1;
          e.aiRetreatTimer = 0;
          e.vx = -e.facing * (absDx <= 46 ? 136 : 86);
          e.vy = (e.y >= p.y ? 1 : -1) * 68;
          arcadeAudio.playWhoosh();
          this.spawnImpactParticles(e.x, e.y, 8, '#fde047', 6, 'dust');
          this.spawnFloatingText(e.x, e.y, 52, 'DRAGON SLIP!', '#fde047');
          this.clampEnemyBounds(e, metrics);
          continue;
        }
        const camMin = (this.lockedCameraX ?? this.cameraX) + 22;
        const camMax = (this.lockedCameraX ?? this.cameraX) + metrics.viewW - 22;
        const spaceLeft = p.x - camMin;
        const spaceRight = camMax - p.x;
        const awayDir =
          absDx < 66
            ? spaceRight >= spaceLeft
              ? 1
              : -1
            : e.x >= p.x
            ? 1
            : -1;
        const retreatTargetX = Math.max(
          camMin,
          Math.min(camMax, p.x + awayDir * 74)
        );
        const retreatTargetY = Math.max(
          18,
          Math.min(metrics.laneHeight - 12, p.y + e.aiStrafeDir * 24)
        );
        const rmx = retreatTargetX - e.x;
        const rmy = retreatTargetY - e.y;
        const rLen = Math.hypot(rmx, rmy);
        e.facing = dx >= 0 ? 1 : -1;
        if (rLen > 8) {
          const stepSpeed = e.speed * 1.1;
          e.x += (rmx / rLen) * stepSpeed * dt;
          e.y += (rmy / rLen) * (stepSpeed * 0.92) * dt;
          e.state = 'walk';
        } else {
          e.state = 'guard';
          e.stateTimer = 0.26;
          e.hitmanPostBlockAction = 'counter';
          e.aiRetreatTimer = Math.min(e.aiRetreatTimer, 0.1);
        }
        this.clampEnemyBounds(e, metrics);
        continue;
      }

      // Gypsy King's nimble in-and-out strut: walks around raising his arm in celebration while keeping crisp spacing,
      // then springs quickly back in with his Power Sliding Overhand Right (or 2-Hit KO Finisher when knockout is close)!
      if (isGypsy && ((e.gypsyCelebrateTimer ?? 0) > 0 || e.gypsyTrapReady || e.aiRetreatTimer > 0)) {
        // Even while showboating or angling out, if Underdog swings near him, pull back just out of range and fire a lightning counter!
        if (p.state === 'attack' && absDx < 90 && absDy <= 34) {
          const isShortSlide = absDx >= 42 || Math.random() < 0.68;
          e.facing = p.x >= e.x ? 1 : -1;
          e.state = 'dodge';
          e.animTimer = 0;
          e.stateTimer = isShortSlide ? 0.15 : 0.22;
          e.invulnTimer = isShortSlide ? 0.21 : 0.27;
          e.comboStep = 1;
          e.gypsyCelebrateTimer = 0;
          e.aiRetreatTimer = 0;
          e.gypsyTrapReady = false;
          e.vx = -e.facing * (isShortSlide ? (absDx >= 54 ? 118 : 168) : 265);
          e.vy = (e.y >= p.y ? 1 : -1) * 16;
          arcadeAudio.playWhoosh();
          this.spawnImpactParticles(e.x + e.facing * 10, e.y, 6, '#f8fafc', 8, 'dust');
          this.spawnFloatingText(
            e.x,
            e.y,
            52,
            isShortSlide ? 'PULL SLIP!' : 'SLIDE DODGE!',
            '#f8fafc'
          );
          this.clampEnemyBounds(e, metrics);
          continue;
        }
        const celebLeft = e.gypsyCelebrateTimer ?? 0;
        const koIsClose =
          p.hp <= Math.max(Math.round(e.power * 3.1), Math.round(p.maxHp * 0.42));
        const playerChasingTrap =
          e.gypsyTrapReady &&
          celebLeft < 1.05 &&
          absDx >= 42 &&
          absDx <= 126 &&
          absDy <= 28 &&
          (celebLeft <= 0.05 || Math.random() < dt * 3.2);

        if (playerChasingTrap || (e.gypsyTrapReady && celebLeft <= 0)) {
          // Spring right back in strategically: predominantly with his devastating 2-Punch Overhand -> Exploding Blast Combo,
          // mixed with his fast Power Sliding Right!
          const distToP = Math.abs(p.x - e.x);
          e.gypsyCelebrateTimer = 0;
          e.aiRetreatTimer = 0;
          e.gypsyTrapReady = false;
          e.facing = p.x >= e.x ? 1 : -1;
          e.state = 'attack';
          e.animTimer = 0;
          e.invulnTimer = 0.06;
          e.hasHitThisSwing = false;
          if (Math.random() < (koIsClose ? 0.84 : 0.68)) {
            e.attackKind = 'hook';
            e.comboStep = 1; // 2-Hit KO Finishing Combo: Overhand -> Devastating Exploding Blast!
            e.stateTimer = isChamp ? 0.25 : isContender ? 0.27 : 0.29;
            e.vx = e.facing * Math.max(220, Math.min(350, distToP * 4.1 + 92));
            e.vy = Math.max(-135, Math.min(135, (p.y - e.y) * 4.6));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x - e.facing * 8, e.y, 18, '#fb923c', 8, 'spark');
            this.spawnFloatingText(e.x, e.y, 56, koIsClose ? 'KO FINISHER!' : '2-HIT RUSH!', '#fb923c');
          } else {
            e.attackKind = 'cross';
            e.comboStep = 0; // Power Sliding Forward Overhand Right!
            e.stateTimer = isChamp ? 0.24 : isContender ? 0.26 : 0.28;
            e.vx = e.facing * Math.max(220, Math.min(345, distToP * 4.1 + 95));
            e.vy = Math.max(-130, Math.min(130, (p.y - e.y) * 4.4));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 24, '#ffffff', 8, 'spark');
            this.spawnFloatingText(e.x, e.y, 54, 'SLIDE RIGHT!', '#f8fafc');
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        // Move cleanly out of range at composed mid-quick speed (raising arm in celebration as he walks)
        const camMin = (this.lockedCameraX ?? this.cameraX) + 22;
        const camMax = (this.lockedCameraX ?? this.cameraX) + metrics.viewW - 22;
        const spaceLeft = p.x - camMin;
        const spaceRight = camMax - p.x;
        const awayDir =
          absDx < 84
            ? spaceRight >= spaceLeft
              ? 1
              : -1
            : e.x >= p.x
            ? 1
            : -1;
        const strutTargetX = Math.max(
          camMin,
          Math.min(camMax, p.x + awayDir * 102)
        );
        const strutTargetY = Math.max(
          16,
          Math.min(
            metrics.laneHeight - 12,
            metrics.laneHeight * 0.5 +
              Math.sin(e.animTimer * 2.1 + e.aiStrafeDir) * (metrics.laneHeight * 0.32)
          )
        );
        const rmx = strutTargetX - e.x;
        const rmy = strutTargetY - e.y;
        const rLen = Math.hypot(rmx, rmy);
        e.facing = dx >= 0 ? 1 : -1;
        const strutSpeed = e.speed * (celebLeft > 0 ? 1.06 : 1.18);
        if (rLen > 6) {
          e.x += (rmx / rLen) * strutSpeed * dt;
          e.y += (rmy / rLen) * (strutSpeed * 0.92) * dt;
        } else {
          e.y += e.aiStrafeDir * (strutSpeed * 0.72) * dt;
          if (e.y <= 18 || e.y >= metrics.laneHeight - 14) {
            e.aiStrafeDir = e.aiStrafeDir === 1 ? -1 : 1;
          }
          if (!e.gypsyTrapReady && celebLeft <= 0) {
            e.aiRetreatTimer = Math.min(e.aiRetreatTimer, 0.08);
          }
        }
        e.state = 'walk';
        this.clampEnemyBounds(e, metrics);
        continue;
      }

      // Stick-and-move fast tricycle roaming around the ring looking for an opening to rush in!
      if (isClownBoxer && e.aiRetreatTimer > 0) {
        const bounds = this.getArenaBounds(metrics);
        const camMin = bounds.minX + 6;
        const camMax = bounds.maxX - 6;
        const spaceLeft = p.x - camMin;
        const spaceRight = camMax - p.x;
        // Zip quickly around into open space on either side, weaving lanes to line up his next Power Rush
        const awayDir =
          absDx < 96
            ? spaceRight >= spaceLeft
              ? 1
              : -1
            : e.x >= p.x
            ? 1
            : -1;
        const retreatTargetX = Math.max(
          camMin,
          Math.min(camMax, p.x + awayDir * 142)
        );
        const retreatTargetY = Math.max(
          bounds.minY + 4,
          Math.min(
            bounds.maxY - 4,
            p.y + e.aiStrafeDir * 36
          )
        );
        const rmx = retreatTargetX - e.x;
        const rmy = retreatTargetY - e.y;
        const rLen = Math.hypot(rmx, rmy);
        if (rLen > 8) {
          const fleeSpeed = e.speed * 1.54;
          e.x += (rmx / rLen) * fleeSpeed * dt;
          e.y += (rmy / rLen) * (fleeSpeed * 1.02) * dt;
          if (Math.abs(dx) > 2) {
            e.facing = dx >= 0 ? 1 : -1;
          }
          e.state = 'walk';
          if (Math.random() < 0.4) {
            this.spawnImpactParticles(
              e.x - e.facing * 10,
              e.y,
              2,
              '#cbd5e1',
              1,
              'dust'
            );
          }
        } else {
          e.facing = dx >= 0 ? 1 : -1;
          e.state = 'idle';
          // Reached safe distance — dart right back in for the next stick-and-move strike!
          e.aiRetreatTimer = Math.min(e.aiRetreatTimer, 0.14);
        }
        this.clampEnemyBounds(e, metrics);
        continue;
      }

      // The Greatest (Round 8): Signature Ali float-and-sting rhythm!
      // 1) Dance smoothly in-and-out right at the edge of punching range (54-82px), hard to hit yet always just in Bee-Sting Shuffle Punch range
      // 2) Time his Foot Shuffle sharply against incoming attacks and counter immediately with his rapid 5-fist Bee-Sting Shuffle Punch (hook/flurry5)
      // 3) Throw the rapid Bee-Sting Shuffle Punch often from sweet-spot range, then shuffle right back out!
      if (isGreatest) {
        const bounds = this.getArenaBounds(metrics);
        const phase = e.greatestPhase ?? 'roam_flurry';
        e.facing = dx >= 0 ? 1 : -1;

        const heroThrowingSmoke3 =
          p.palette === 'hero' &&
          p.state === 'attack' &&
          (p.attackKind === 'straight' || p.attackKind === 'super_straight') &&
          (this.heroSuperActiveId ?? this.equippedSuperPunch) === 'smoke_hook';

        // Sharp attack-reading Foot Shuffle: the instant Underdog starts swinging in range, slip straight into a timed Foot Shuffle -> rapid Bee-Sting counter!
        // Against Smoke 3-Hit, take a single slick escape roll per combo to glide out of the way in retreat_shuffle.
        if (
          isEngagedSlot &&
          phase !== 'retreat_shuffle' &&
          p.state === 'attack' &&
          absDx < (heroThrowingSmoke3 ? 108 : 96) &&
          absDy <= (heroThrowingSmoke3 ? 36 : 32)
        ) {
          if (heroThrowingSmoke3) {
            if (e.aiCooldown <= 0) {
              e.aiCooldown = 0.42;
              const smokeDodgeProb = isChamp ? 0.56 : isContender ? 0.42 : 0.28;
              if (Math.random() < smokeDodgeProb) {
                e.facing = p.x >= e.x ? 1 : -1;
                e.state = 'dodge';
                e.greatestPhase = 'retreat_shuffle';
                e.animTimer = 0;
                e.stateTimer = isChamp ? 0.28 : isContender ? 0.3 : 0.32;
                e.invulnTimer = Math.max(e.invulnTimer, 0.24);
                e.comboStep = 0;
                e.aiStrafeDir = e.y >= p.y ? 1 : -1;
                e.vx = 0;
                e.vy = 0;
                arcadeAudio.playWhoosh();
                this.spawnImpactParticles(e.x, e.y, 4, '#f8fafc', 9, 'dust');
                this.spawnFloatingText(e.x, e.y, 54, 'SLICK SHUFFLE!', '#facc15');
                this.clampEnemyBounds(e, metrics);
                continue;
              }
            }
          } else if (e.aiCooldown <= 0) {
            e.aiCooldown = 0.34;
            const reactShuffleProb = isChamp ? 0.62 : isContender ? 0.5 : 0.34;
            if (Math.random() < reactShuffleProb) {
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'dodge';
              e.greatestPhase = 'close_shuffle';
              e.animTimer = 0;
              const minShuf = isChamp ? 0.18 : isContender ? 0.21 : 0.24;
              e.stateTimer = Math.max(minShuf, Math.min(0.3, p.stateTimer + 0.04));
              e.comboStep = 1;
              e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
              e.vx = 0;
              e.vy = 0;
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x, e.y, 4, '#f8fafc', 7, 'dust');
              this.spawnFloatingText(e.x, e.y, 54, 'FOOT SHUFFLE!', '#facc15');
              this.clampEnemyBounds(e, metrics);
              continue;
            }
          }
        }

        if (phase === 'retreat_shuffle') {
          // Glide briskly back to safe circling perimeter (~122px) shuffling his feet!
          e.facing = p.x >= e.x ? 1 : -1;
          e.state = 'dodge';
          e.animTimer = 0;
          e.stateTimer = isChamp ? 0.44 : isContender ? 0.5 : 0.56;
          e.comboStep = 0;
          e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
          e.vx = 0;
          e.vy = 0;
          arcadeAudio.playWhoosh();
          this.spawnImpactParticles(e.x, e.y, 4, '#f8fafc', 7, 'dust');
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        if (phase === 'close_shuffle') {
          // Circle at outside boxing perimeter (~88px), shuffle his feet, then snap his rapid Bee-Sting / Greatest Cross!
          if (isEngagedSlot && absDx <= 102 && absDy <= 28 && e.aiCooldown <= 0) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'dodge';
            e.greatestPhase = 'close_shuffle';
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.24 : isContender ? 0.28 : 0.32;
            e.comboStep = 1;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.vx = 0;
            e.vy = 0;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x, e.y, 4, '#f8fafc', 7, 'dust');
            this.spawnFloatingText(e.x, e.y, 54, 'FOOT SHUFFLE!', '#facc15');
            this.clampEnemyBounds(e, metrics);
            continue;
          }

          // Glide on a curving safe-distance arc (~88px out) while staying off the ropes!
          const closeOrbit = this.computeRingOrbitTarget(
            e,
            p,
            bounds,
            88,
            36,
            2.15,
            dt,
            36,
            0.36
          );
          const cmx = closeOrbit.x - e.x;
          const cmy = closeOrbit.y - e.y;
          const cLen = Math.hypot(cmx, cmy) || 1;
          const closeSpeed = e.speed * 1.62;
          e.x += (cmx / cLen) * closeSpeed * dt;
          e.y += (cmy / cLen) * (closeSpeed * 1.18) * dt;
          e.state = 'walk';
          if (Math.random() < 0.36) {
            this.spawnImpactParticles(e.x, e.y, 2, '#e2e8f0', 1, 'dust');
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        // Signature Ali ring-circling & in-and-out butterfly footwork:
        // Continuously circles Under Dog at a safe perimeter (98..130px) so chasing his movement is the real challenge!
        if ((e.greatestRoamTimer ?? 0) > 0) {
          e.greatestRoamTimer = Math.max(0, (e.greatestRoamTimer ?? 0) - dt);
          const pulseRadX = 114 + Math.sin(this.time * 4.6) * 16;
          const pulseRadY = 46 + Math.cos(this.time * 3.8) * 6;
          const roamOrbit = this.computeRingOrbitTarget(
            e,
            p,
            bounds,
            pulseRadX,
            pulseRadY,
            2.55,
            dt,
            40,
            0.4
          );
          const rmx = roamOrbit.x - e.x;
          const rmy = roamOrbit.y - e.y;
          const rLen = Math.hypot(rmx, rmy) || 1;
          const roamSpeed = e.speed * 1.72;
          e.x += (rmx / rLen) * roamSpeed * dt;
          e.y += (rmy / rLen) * (roamSpeed * 1.2) * dt;
          e.state = 'walk';
          if (Math.random() < 0.42) {
            this.spawnImpactParticles(e.x, e.y, 2, '#e2e8f0', 1, 'dust');
          }
          // If Under Dog rushes in close while he's circling, immediately glide away shuffling his feet instead of touching bodies!
          if (isEngagedSlot && absDx < 74 && absDy <= 32 && e.aiCooldown <= 0) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'dodge';
            e.greatestPhase = 'retreat_shuffle';
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.34 : isContender ? 0.38 : 0.42;
            e.comboStep = 0;
            e.vx = 0;
            e.vy = 0;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x, e.y, 4, '#f8fafc', 7, 'dust');
            this.spawnFloatingText(e.x, e.y, 54, 'FOOT SHUFFLE!', '#facc15');
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        // Outside-perimeter striking decision: shuffle feet -> dart in with Jab/Bee-Sting/Greatest Cross -> immediately circle right back out!
        if (isEngagedSlot && absDx <= 104 && absDy <= 26 && e.aiCooldown <= 0) {
          const opponentHurt =
            p.hp <= Math.round(p.maxHp * 0.36) || (p.dizzyTimer ?? 0) > 0;
          const roll = Math.random();
          if (roll < 0.38) {
            // Signature sequence: lightning jabs -> rapid 2-3x Bee Sting -> THE GREATEST RIGHT CROSS (or straight to Greatest Right Cross when opponent is hurt!)
            const fin: AttackKind =
              opponentHurt && Math.random() < 0.48 ? 'cross' : 'hook';
            this.startChampionJabSetup(e, p, fin, isChamp, isContender);
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (roll < 0.6) {
            // Signature Ali Shuffle right at sweet-spot range -> immediate Bee-Sting chain or Greatest Right Cross counter!
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'dodge';
            e.greatestPhase = 'close_shuffle';
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.22 : isContender ? 0.26 : 0.3;
            e.comboStep = 1;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.vx = 0;
            e.vy = 0;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x, e.y, 4, '#f8fafc', 7, 'dust');
            this.spawnFloatingText(e.x, e.y, 54, 'FOOT SHUFFLE!', '#facc15');
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          const greatestAcc = isChamp ? 0.92 : isContender ? 0.86 : 0.78;
          const isAccurate = Math.random() < greatestAcc;
          if (roll < 0.86 && !(opponentHurt && Math.random() < 0.5)) {
            // Direct rapid 2-3x Bee-Sting chain flowing straight into THE GREATEST RIGHT CROSS!
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'attack';
            e.attackKind = 'hook';
            e.comboStep = isAccurate ? 8 : 9;
            e.greatestStingChainLeft = Math.random() < 0.45 ? 2 : 1;
            e.greatestFinisherQueued = true;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.24 : isContender ? 0.26 : 0.28;
            e.hasHitThisSwing = false;
            const stepInVx = Math.max(82, Math.min(182, Math.max(0, absDx - 32) * 4.4 + 82));
            e.vx = e.facing * (isAccurate ? stepInVx : stepInVx * 0.82);
            e.vy = isAccurate
              ? Math.max(-145, Math.min(145, (p.y - e.y) * 5.2))
              : (e.aiStrafeDir >= 0 ? 1 : -1) * 52;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x - e.facing * 8, e.y, 4, '#f8fafc', 6, 'dust');
            this.spawnImpactParticles(e.x + e.facing * 12, e.y, 30, '#fb923c', 8, 'spark');
            this.spawnImpactParticles(e.x + e.facing * 14, e.y, 30, '#facc15', 6, 'spark');
            this.spawnFloatingText(e.x, e.y, 54, 'BEE STING!', '#facc15');
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          if (opponentHurt || Math.random() < 0.65) {
            // Big Power Shot & Finisher: THE GREATEST RIGHT CROSS!
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'attack';
            e.attackKind = 'cross';
            e.comboStep = isAccurate ? 8 : 9;
            e.greatestStingChainLeft = 0;
            e.greatestFinisherQueued = false;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.3 : isContender ? 0.32 : 0.34;
            e.hasHitThisSwing = false;
            const crossVx = Math.max(115, Math.min(220, Math.max(0, absDx - 28) * 3.8 + 108));
            e.vx = e.facing * (isAccurate ? crossVx : crossVx * 0.82);
            e.vy = isAccurate
              ? Math.max(-145, Math.min(145, (p.y - e.y) * 5.2))
              : (e.aiStrafeDir >= 0 ? 1 : -1) * 48;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x - e.facing * 8, e.y, 4, '#f8fafc', 7, 'dust');
            this.spawnImpactParticles(e.x + e.facing * 14, e.y, 30, '#facc15', 10, 'spark');
            this.spawnImpactParticles(e.x + e.facing * 16, e.y, 30, '#38bdf8', 8, 'spark');
            this.spawnFloatingText(e.x, e.y, 56, 'GREATEST CROSS!', '#facc15');
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          // Classic mix-up: 4-step Slide-In Starburst Sting!
          e.facing = p.x >= e.x ? 1 : -1;
          e.state = 'attack';
          e.attackKind = 'straight';
          e.comboStep = isAccurate ? 8 : 9;
          e.greatestStingChainLeft = 0;
          e.greatestFinisherQueued = false;
          e.animTimer = 0;
          e.stateTimer = 0.42;
          e.hasHitThisSwing = false;
          e.vx = e.facing * (isAccurate ? 82 : 54);
          e.vy = 0;
          arcadeAudio.playWhoosh();
          this.spawnImpactParticles(e.x - e.facing * 8, e.y, 4, '#f8fafc', 7, 'dust');
          this.spawnImpactParticles(e.x + e.facing * 12, e.y, 30, '#facc15', 7, 'spark');
          this.spawnImpactParticles(e.x + e.facing * 14, e.y, 30, '#f97316', 6, 'spark');
          this.spawnFloatingText(e.x, e.y, 54, 'STARBURST STING!', '#fb923c');
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        // Continuously circle around Under Dog at safe perimeter range while looking for a clean outside angle!
        const dartRadX = 96 + Math.sin(this.time * 5.2) * 14;
        const dartOrbit = this.computeRingOrbitTarget(
          e,
          p,
          bounds,
          dartRadX,
          42,
          2.35,
          dt,
          38,
          0.38
        );
        const dmx = dartOrbit.x - e.x;
        const dmy = dartOrbit.y - e.y;
        const dLen = Math.hypot(dmx, dmy) || 1;
        const dartSpeed = e.speed * 1.66;
        e.x += (dmx / dLen) * dartSpeed * dt;
        e.y += (dmy / dLen) * (dartSpeed * 1.18) * dt;
        e.state = 'walk';
        if (Math.random() < 0.4) {
          this.spawnImpactParticles(e.x, e.y, 2, '#e2e8f0', 1, 'dust');
        }
        this.clampEnemyBounds(e, metrics);
        continue;
      }

      // Coach (Round 8 Sub-Boss — The Greatest's Mentor):
      // Slick, versatile outside-to-inside ring craftsman who constantly circles on angles, flashes his Swirl-Shuffle,
      // reads incoming punches with sharp slips or unhittable Ducking Overhands, and chains crisp counters!
      if (isCoach) {
        const bounds = this.getArenaBounds(metrics);
        e.facing = dx >= 0 ? 1 : -1;

        // 1) Sharp attack-reading reaction while moving: slip straight into a Swirl-Shuffle counter or duck right under the punch with his Overhand!
        if (
          isEngagedSlot &&
          p.state === 'attack' &&
          absDx < 90 &&
          absDy <= 32 &&
          e.aiCooldown <= 0.16
        ) {
          const readRoll = Math.random();
          const reactProb = isChamp ? 0.72 : isContender ? 0.64 : 0.38;
          if (readRoll < reactProb) {
            e.aiRetreatTimer = 0;
            if (absDx <= 68 && Math.random() < 0.32) {
              // Duck straight under Under Dog's swing with Coach's unhittable Ducking Overhand -> 3-Hit Combo!
              e.state = 'attack';
              e.attackKind = 'hook';
              e.comboStep = 3;
              e.animTimer = 0;
              e.stateTimer = isChamp ? 0.27 : isContender ? 0.29 : 0.33;
              e.hasHitThisSwing = false;
              e.vx = e.facing * Math.max(122, Math.min(195, absDx * 2.3 + 52));
              e.vy = Math.max(-92, Math.min(92, (p.y - e.y) * 3.4));
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x + e.facing * 10, e.y, 24, '#facc15', 8, 'spark');
              this.spawnFloatingText(e.x, e.y, 54, 'DUCK OVERHAND!', '#facc15');
            } else {
              // Slick Swirl-Shuffle slip right around Under Dog -> versatile counter!
              e.state = 'dodge';
              e.greatestPhase = 'close_shuffle';
              e.animTimer = 0;
              const minShuf = isChamp ? 0.18 : isContender ? 0.21 : 0.25;
              e.stateTimer = Math.max(minShuf, Math.min(0.28, p.stateTimer + 0.04));
              e.invulnTimer = 0.32;
              e.comboStep = 1;
              e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
              e.vx = 0;
              e.vy = 0;
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x, e.y, 4, '#fde047', 7, 'dust');
              this.spawnFloatingText(e.x, e.y, 54, 'SWIRL SHUFFLE!', '#facc15');
            }
            this.clampEnemyBounds(e, metrics);
            continue;
          }
        }

        // 2) Active slick spacing/circling phase after exchanges: orbit smoothly & flash spontaneous shuffles to keep Under Dog off-balance!
        if (e.aiRetreatTimer > 0) {
          // If Under Dog rushes straight at Coach while he's circling, snap into a sharp Swirl-Shuffle counter or feint!
          if (
            isEngagedSlot &&
            absDx <= 86 &&
            absDy <= 28 &&
            e.aiCooldown <= 0 &&
            Math.random() < dt * (isChamp ? 5.2 : isContender ? 4.4 : 2.6)
          ) {
            e.aiRetreatTimer = 0;
            e.state = 'dodge';
            e.greatestPhase = 'close_shuffle';
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.2 : isContender ? 0.23 : 0.27;
            e.invulnTimer = 0.28;
            e.comboStep = 1;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.vx = 0;
            e.vy = 0;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x, e.y, 4, '#fde047', 7, 'dust');
            this.spawnFloatingText(e.x, e.y, 54, 'COACH SHUFFLE!', '#facc15');
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          const orbitRadX = 94 + Math.sin(this.time * 4.4) * 14;
          const orbitRadY = 38 + Math.cos(this.time * 3.6) * 6;
          const roamOrbit = this.computeRingOrbitTarget(
            e,
            p,
            bounds,
            orbitRadX,
            orbitRadY,
            2.35,
            dt,
            36,
            0.36
          );
          const rmx = roamOrbit.x - e.x;
          const rmy = roamOrbit.y - e.y;
          const rLen = Math.hypot(rmx, rmy) || 1;
          const roamSpeed = e.speed * 1.42;
          e.x += (rmx / rLen) * roamSpeed * dt;
          e.y += (rmy / rLen) * (roamSpeed * 1.12) * dt;
          e.state = 'walk';
          if (Math.random() < 0.34) {
            this.spawnImpactParticles(e.x, e.y, 2, '#fde047', 1, 'dust');
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        // 3) Mid-range slick approach & shuffle-feint: when closing in (54..116px), circle on an angle and frequently launch a Swirl-Shuffle right into range!
        if (isEngagedSlot && absDx > 52 && absDx <= 116) {
          if (
            absDy <= 32 &&
            e.aiCooldown <= 0 &&
            Math.random() < dt * (isChamp ? 4.4 : isContender ? 3.8 : 2.1)
          ) {
            e.state = 'dodge';
            e.greatestPhase = 'close_shuffle';
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.21 : isContender ? 0.24 : 0.28;
            e.invulnTimer = 0.28;
            e.comboStep = 1;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.vx = 0;
            e.vy = 0;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x, e.y, 4, '#fde047', 7, 'dust');
            this.spawnFloatingText(e.x, e.y, 54, 'SWIRL SHUFFLE!', '#facc15');
            this.clampEnemyBounds(e, metrics);
            continue;
          }
          // Smooth angled approach instead of walking in a predictable straight line
          const stalkOrbit = this.computeRingOrbitTarget(
            e,
            p,
            bounds,
            46,
            26,
            2.1,
            dt,
            32,
            0.32
          );
          const smx = stalkOrbit.x - e.x;
          const smy = stalkOrbit.y - e.y;
          const sLen = Math.hypot(smx, smy) || 1;
          const stalkSpeed = e.speed * 1.32;
          e.x += (smx / sLen) * stalkSpeed * dt;
          e.y += (smy / sLen) * (stalkSpeed * 1.08) * dt;
          e.state = 'walk';
          if (Math.random() < 0.28) {
            this.spawnImpactParticles(e.x, e.y, 2, '#e2e8f0', 1, 'dust');
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }
      }

      // Monkey Street Fighters: quickly zip around the screen until an opportunity opens to leap from afar
      // and land a massive double-fisted aerial slam on top of Under Dog, or sprint right up for a double-fisted punch!
      if (isMonkey) {
        const camMin = (this.lockedCameraX ?? this.cameraX) + 18;
        const camMax = (this.lockedCameraX ?? this.cameraX) + metrics.viewW - 18;

        // Opportunity to leap from afar in the air and land a double-fisted slam directly on top of Under Dog!
        if (
          isEngagedSlot &&
          e.aiCooldown <= 0 &&
          e.aiRetreatTimer <= 0 &&
          absDx >= 68 &&
          absDx <= 225 &&
          Math.random() < (isChamp ? 0.11 : isContender ? 0.085 : 0.065)
        ) {
          const flightTime = 0.42;
          e.facing = p.x >= e.x ? 1 : -1;
          e.state = 'attack';
          e.attackKind = 'straight';
          e.comboStep = 1;
          e.animTimer = 0;
          e.stateTimer = 0.72;
          e.hasHitThisSwing = false;
          e.z = 2;
          e.vz = 355;
          e.vx = Math.max(-440, Math.min(440, (p.x - e.x) / flightTime));
          e.vy = Math.max(-195, Math.min(195, (p.y - e.y) / flightTime));
          arcadeAudio.playWhoosh();
          this.spawnImpactParticles(e.x, e.y, 4, '#e2e8f0', 7, 'dust');
          if (Math.random() < 0.65) {
            this.spawnFloatingText(e.x, e.y, 52, 'LEAP SLAM!', '#fb923c');
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }

        // Quickly run around the screen between opportunities or when circling/retreating
        if (e.aiRetreatTimer > 0 || !isEngagedSlot || (e.aiCooldown > 0.12 && absDx < 155)) {
          const roamSide = e.aiStrafeDir >= 0 ? 1 : -1;
          const roamTargetX = Math.max(
            camMin,
            Math.min(camMax, p.x + roamSide * (108 + (waitSlot % 2) * 28))
          );
          const laneMid = metrics.laneHeight * 0.5;
          const roamTargetY = Math.max(
            14,
            Math.min(
              metrics.laneHeight - 10,
              laneMid + Math.sin(this.time * 4.4 + (e.x * 0.025)) * (metrics.laneHeight * 0.38)
            )
          );
          const rmx = roamTargetX - e.x;
          const rmy = roamTargetY - e.y;
          const rLen = Math.hypot(rmx, rmy);
          if (rLen > 12) {
            const sprintSpeed = e.speed * 1.32;
            e.x += (rmx / rLen) * sprintSpeed * dt;
            e.y += (rmy / rLen) * (sprintSpeed * 1.05) * dt;
            e.facing = rmx >= 0 ? 1 : -1;
            e.state = 'walk';
          } else {
            // Reached far perch — flip side or snap back into action!
            e.aiStrafeDir = (e.aiStrafeDir === 1 ? -1 : 1) as 1 | -1;
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'walk';
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }
      }

      // Tricycle Fire-Juggling Clown hurls blazing fireballs from mid-range (max 1 throwing at once)
      const anotherClownThrowing =
        isTrikeClown &&
        this.enemies.some(
          (other) =>
            other.id !== e.id &&
            other.palette === 'clown_trike' &&
            other.state === 'attack'
        );
      if (
        isTrikeClown &&
        isEngagedSlot &&
        !anotherClownThrowing &&
        absDx >= 46 &&
        absDx <= 178 &&
        absDy <= 20 &&
        e.aiCooldown <= 0
      ) {
        e.state = 'attack';
        e.attackKind = 'straight';
        e.comboStep = 0;
        e.stateTimer = isChamp ? 0.34 : isContender ? 0.38 : 0.42;
        e.hasHitThisSwing = false;
        e.vx = e.facing * 26;
        arcadeAudio.playWhoosh();
        this.spawnImpactParticles(e.x + e.facing * 14, e.y, 34, '#f97316', 5, 'spark');
        continue;
      }

      // Clown Boxer spots an opening while zooming around the ring and launches his blazing Rushing Power Punch straight through!
      if (
        isClownBoxer &&
        isEngagedSlot &&
        e.aiCooldown <= 0 &&
        absDx >= 62 &&
        absDx <= 190 &&
        absDy <= 42
      ) {
        e.facing = dx >= 0 ? 1 : -1;
        e.state = 'attack';
        e.attackKind = 'straight';
        e.comboStep = 0;
        e.animTimer = 0;
        e.stateTimer = isChamp ? 0.64 : isContender ? 0.68 : 0.72;
        e.hasHitThisSwing = false;
        e.vx = e.facing * 45;
        arcadeAudio.playWhoosh();
        this.spawnImpactParticles(e.x - e.facing * 10, e.y, 28, '#f97316', 8, 'spark');
        this.spawnFloatingText(e.x, e.y, 54, 'POWER RUSH!', '#facc15');
        continue;
      }

      // Southside Scrappy leaps in from mid-range with his Heavy Lunging Bite!
      if (
        isAlleyScrappy &&
        isEngagedSlot &&
        e.aiCooldown <= 0 &&
        absDx >= 54 &&
        absDx <= 138 &&
        absDy <= 24 &&
        Math.random() < (isChamp ? 0.22 : isContender ? 0.18 : 0.14)
      ) {
        e.facing = dx >= 0 ? 1 : -1;
        e.state = 'attack';
        e.attackKind = 'straight';
        e.comboStep = 0;
        e.animTimer = 0;
        e.stateTimer = isChamp ? 0.36 : isContender ? 0.39 : 0.43;
        e.hasHitThisSwing = false;
        e.vx = e.facing * 78;
        arcadeAudio.playWhoosh();
        this.spawnImpactParticles(e.x - e.facing * 8, e.y, 18, '#fb923c', 6, 'spark');
        if (Math.random() < 0.65) {
          this.spawnFloatingText(e.x, e.y, 50, 'LUNGE BITE!', '#f97316');
        }
        continue;
      }

      // THE RUSH TWINS outside Club Sweet Science: high-difficulty opposite-side pincer tag-team!
      // While both twins are alive:
      // - Rear-Flank Twin (RUSH TWIN II) constantly circles around to stay BEHIND Under Dog and rolls under him (Tuck & Roll) from behind.
      // - Front-Circling Twin (RUSH TWIN I) stays on the OPPOSITE side, keeps spacing while circling Under Dog,
      //   launches a simultaneous Shoulder Block right as his brother rolls from behind, and constantly fires Flying Headbutts,
      //   Flying Elbows, Double-Fisted Overhead Smashes & Shoulder Blocks instead of clumping forward!
      if (isTwinGuard) {
        const twinPartner = this.enemies.find(
          (other) =>
            other.id !== e.id &&
            other.palette === 'twin_guard' &&
            other.hp > 0
        );
        const partnerAlive = Boolean(twinPartner && twinPartner.hp > 0);
        const partnerActive = partnerAlive;
        const partnerStanding = Boolean(
          twinPartner && twinPartner.hp > 0 && twinPartner.state !== 'knockdown'
        );
        const partnerUnderPressure = Boolean(
          twinPartner &&
            twinPartner.hp > 0 &&
            (twinPartner.state === 'hit' ||
              twinPartner.state === 'guard' ||
              twinPartner.state === 'knockdown' ||
              (p.state === 'attack' &&
                Math.hypot(p.x - twinPartner.x, p.y - twinPartner.y) <= 86))
        );
        const bounds = this.getArenaBounds(metrics);

        // Persistent tag-team role assignment while both twins are alive:
        // RUSH TWIN I = 360° Front Twin, RUSH TWIN II = Fast Barrel-Roll Flanker!
        const isRearFlankTwin = Boolean(
          twinPartner &&
            (e.name === 'RUSH TWIN II' ||
              (e.name === twinPartner.name && e.id > twinPartner.id))
        );
        const isFrontTwin = !isRearFlankTwin;

        // Check how much room exists behind Under Dog vs in front of him so edge-camping NEVER stalls either twin!
        const playerBackSign: 1 | -1 = p.facing === 1 ? -1 : 1;
        const playerFrontSign: 1 | -1 = p.facing;
        const roomBehind =
          playerBackSign === -1
            ? p.x - (bounds.minX + 18)
            : bounds.maxX - 18 - p.x;
        const roomFront =
          playerFrontSign === -1
            ? p.x - (bounds.minX + 18)
            : bounds.maxX - 18 - p.x;

        // True when there is enough room behind Under Dog for Rear Twin to get behind him at safe roll distance.
        // When Under Dog backs up to the far left/right edge (!canFlankBehind), Front Twin stays on the open front side
        // while Rear Twin takes an ODD DIAGONAL FRONT ANGLE at safe outer distance so he STILL attacks!
        const canFlankBehind = roomBehind >= 92;
        const rearSideSign: 1 | -1 = canFlankBehind ? playerBackSign : playerFrontSign;
        const frontSideSign: 1 | -1 =
          roomFront >= 60 ? playerFrontSign : playerBackSign;

        const myTargetSideSign: 1 | -1 = isRearFlankTwin
          ? rearSideSign
          : twinPartner
          ? frontSideSign
          : e.x >= p.x
          ? 1
          : -1;

        const isBehindPlayer = (p.x - e.x) * p.facing > 14;
        const onAssignedSide = (e.x - p.x) * myTargetSideSign > 16;
        const sameSideAsPartner = Boolean(
          partnerStanding &&
            twinPartner &&
            (e.x - p.x) * (twinPartner.x - p.x) > 0
        );

        const partnerRolling = Boolean(
          partnerStanding &&
            twinPartner &&
            twinPartner.state === 'attack' &&
            twinPartner.attackKind === 'body_blast_cross'
        );
        const partnerAttacking = Boolean(
          partnerStanding && twinPartner && twinPartner.state === 'attack'
        );

        if (partnerAlive) {
          this.twinSoloEnragedAnnounced = false;
        } else if (!this.twinSoloEnragedAnnounced) {
          this.twinSoloEnragedAnnounced = true;
          this.spawnImpactParticles(e.x, e.y, 32, '#ef4444', 16, 'spark');
          this.spawnImpactParticles(e.x, e.y, 28, '#facc15', 12, 'spark');
          this.spawnFloatingText(e.x, e.y, 62, 'SOLO RUSH MODE!!', '#ef4444');
        }

        const launchTwinPunch = (
          punchKind: 'jab' | 'cross' | 'uppercut_left',
          comboStep = 0
        ) => {
          e.facing = dx >= 0 ? 1 : -1;
          e.state = 'attack';
          e.attackKind = punchKind;
          e.comboStep = comboStep;
          e.animTimer = 0;
          e.hasHitThisSwing = false;
          e.stateTimer =
            punchKind === 'jab'
              ? isChamp
                ? 0.21
                : isContender
                ? 0.23
                : 0.25
              : isChamp
              ? 0.26
              : isContender
              ? 0.28
              : 0.3;
          e.vx = e.facing * (punchKind === 'jab' ? 58 : 78);
          arcadeAudio.playWhoosh();
        };

        const launchTwinSpecial = (chosenKind: AttackKind, labelOverride?: string) => {
          e.facing = dx >= 0 ? 1 : -1;
          e.state = 'attack';
          e.comboStep = !partnerActive && chosenKind === 'straight' ? 8 : 0;
          e.animTimer = 0;
          e.hasHitThisSwing = false;
          e.attackKind = chosenKind;
          arcadeAudio.playWhoosh();
          if (chosenKind === 'body_blast_cross') {
            e.stateTimer = isChamp ? 0.6 : isContender ? 0.64 : 0.68;
            e.vx = e.facing * 92;
            this.spawnImpactParticles(e.x - e.facing * 10, e.y, 4, '#f8fafc', 7, 'dust');
            this.spawnFloatingText(
              e.x,
              e.y,
              54,
              labelOverride ?? (isBehindPlayer ? 'BACK ROLL!!' : 'ANGLE ROLL!!'),
              '#fb7185'
            );
          } else if (chosenKind === 'body_blast_jab') {
            e.stateTimer = isChamp ? 0.6 : isContender ? 0.64 : 0.68;
            e.vx = e.facing * 102;
            this.spawnImpactParticles(e.x - e.facing * 10, e.y, 6, '#facc15', 7, 'spark');
            this.spawnFloatingText(e.x, e.y, 56, labelOverride ?? 'DOUBLE SMASH!', '#facc15');
          } else if (chosenKind === 'uppercut_right') {
            e.stateTimer = isChamp ? 0.6 : isContender ? 0.64 : 0.68;
            e.vx = e.facing * 98;
            this.spawnImpactParticles(e.x - e.facing * 10, e.y, 18, '#fb923c', 7, 'spark');
            this.spawnFloatingText(e.x, e.y, 56, labelOverride ?? 'FLYING ELBOW!', '#fb923c');
          } else if (chosenKind === 'hook') {
            e.stateTimer = isChamp ? 0.64 : isContender ? 0.68 : 0.72;
            e.vx = e.facing * 94;
            this.spawnImpactParticles(e.x - e.facing * 10, e.y, 20, '#ef4444', 7, 'spark');
            this.spawnFloatingText(e.x, e.y, 56, labelOverride ?? 'FLYING HEADBUTT!', '#f87171');
          } else if (chosenKind === 'super_straight') {
            e.stateTimer = isChamp ? 0.56 : isContender ? 0.6 : 0.64;
            e.vx = e.facing * 88;
            this.spawnImpactParticles(e.x - e.facing * 10, e.y, 18, '#fde047', 6, 'spark');
            this.spawnFloatingText(e.x, e.y, 54, labelOverride ?? 'RUSH SPIN!', '#fde047');
          } else {
            const isSoloUnblockable = !partnerActive;
            e.stateTimer = isChamp ? 0.56 : isContender ? 0.6 : 0.64;
            e.vx = e.facing * (isSoloUnblockable ? 82 : 64);
            this.spawnImpactParticles(
              e.x - e.facing * 10,
              e.y,
              isSoloUnblockable ? 22 : 4,
              isSoloUnblockable ? '#ef4444' : '#f8fafc',
              isSoloUnblockable ? 12 : 7,
              isSoloUnblockable ? 'spark' : 'dust'
            );
            this.spawnFloatingText(
              e.x,
              e.y,
              54,
              labelOverride ?? (isSoloUnblockable ? 'UNBLOCKABLE RUSH!!' : 'SHOULDER RUSH!'),
              isSoloUnblockable ? '#ef4444' : '#fb7185'
            );
          }
        };

        // 1) SYNCHRONIZED PINCER TRIGGER:
        // The moment Rear Twin rolls (whether from behind OR an odd front angle), Front Twin immediately pressures with his Shoulder Rush
        // (and will snap directly into the mid-air Alley-Oop Shoulder Rush if the Barrel Roll launches Under Dog!).
        if (
          isFrontTwin &&
          partnerRolling &&
          e.aiCooldown <= 0.22 &&
          absDx >= 36 &&
          absDx <= 265 &&
          absDy <= 56
        ) {
          const pincerPick = Math.random();
          if (pincerPick < 0.85) {
            launchTwinSpecial('straight', 'PINCER SHOULDER!!');
          } else if (pincerPick < 0.94) {
            launchTwinSpecial('hook', 'PINCER HEADBUTT!!');
          } else {
            launchTwinSpecial('body_blast_jab', 'PINCER SMASH!!');
          }
          continue;
        }

        // 2) FAST BARREL-ROLL TWIN ATTACK & PARTNER-RESCUE LOGIC (2-on-1 Phase 1):
        // Never waits passively while you beat up Front Twin!
        // - If Under Dog is pressuring Front Twin, accelerates cooldown so Rear Twin immediately jumps in!
        // - Behind Under Dog: fires Barrel Roll from safe rear distance (82–270px, or 56px+ when rescuing brother).
        // - Backed to far left/right edge (!canFlankBehind) OR rescuing brother from open front space:
        //   fires an odd-angle Diagonal Barrel Roll from a safe outer distance (96–280px, up to 74px vertical angle)!
        if (isRearFlankTwin && partnerAlive) {
          if (partnerUnderPressure && e.aiCooldown > 0) {
            e.aiCooldown = Math.max(0, e.aiCooldown - dt * 1.6);
          }
          const readyBehindRoll =
            canFlankBehind &&
            isBehindPlayer &&
            absDx >= (partnerUnderPressure ? 58 : 82) &&
            absDx <= 270 &&
            absDy <= 50;
          const readyOddFrontAngleRoll =
            (!canFlankBehind || partnerUnderPressure) &&
            absDx >= 96 &&
            absDx <= 280 &&
            absDy <= 74;
          if (e.aiCooldown <= 0 && (readyBehindRoll || readyOddFrontAngleRoll)) {
            const label = readyBehindRoll
              ? 'BARREL ROLL!!'
              : !canFlankBehind
              ? 'ANGLE ROLL!!'
              : 'RESCUE ROLL!!';
            const pick = Math.random();
            if (pick < 0.94) {
              launchTwinSpecial('body_blast_cross', label);
            } else {
              launchTwinSpecial('straight');
            }
            continue;
          }
        }

        // 3) FRONT-CIRCLING 360° TWIN (2-on-1) OR SOLO ENRAGED SURVIVOR (Phase 2) ATTACK LOGIC:
        // - 2-on-1 Front Twin: mixes pocket boxing punches with #1 Shoulder Rush (blockable -> counter!), #2 Headbutt, #3 Overhead Smash, #4 Flying Elbow
        // - Solo Phase 2 Survivor (once Front Twin is KO'd): drops rear Barrel Roll and unleashes #1 UNBLOCKABLE Shoulder Rush, #2 Headbutt, #3 Overhead Smash, #4 Flying Elbow + pocket punches!
        if (isFrontTwin || !partnerAlive) {
          const inFrontAttackWindow =
            e.aiCooldown <= 0 &&
            (!partnerAlive || onAssignedSide || !canFlankBehind || !sameSideAsPartner) &&
            absDx >= 42 &&
            absDx <= 245 &&
            absDy <= 48;
          const triggerChance = !partnerAlive
            ? isChamp
              ? 0.42
              : isContender
              ? 0.34
              : 0.27
            : partnerAttacking
            ? isChamp
              ? 0.46
              : isContender
              ? 0.38
              : 0.32
            : isChamp
            ? 0.32
            : isContender
            ? 0.25
            : 0.2;
          if (inFrontAttackWindow && Math.random() < triggerChance) {
            const rollPick = Math.random();
            if (!partnerAlive) {
              // SOLO PHASE 2: Unblockable Shoulder Rush, Flying Headbutt, Double-Fist Overhead Smash, Flying Elbow!
              if (rollPick < 0.40) {
                launchTwinSpecial('straight', 'UNBLOCKABLE RUSH!!');
              } else if (rollPick < 0.64) {
                launchTwinSpecial('hook'); // Flying Headbutt
              } else if (rollPick < 0.84) {
                launchTwinSpecial('body_blast_jab'); // Double-Fist Overhead Smash
              } else {
                launchTwinSpecial('uppercut_right'); // Flying Elbow
              }
            } else {
              // 2-ON-1 FRONT TWIN: #1 Shoulder Rush, #2 Flying Headbutt, #3 Overhead Smash, #4 Flying Elbow!
              if (rollPick < 0.44) {
                launchTwinSpecial('straight'); // #1 Sliding Shoulder Rush (blockable -> counter!)
              } else if (rollPick < 0.68) {
                launchTwinSpecial('hook'); // #2 Flying Headbutt
              } else if (rollPick < 0.86) {
                launchTwinSpecial('body_blast_jab'); // #3 Double-Fist Overhead Smash
              } else if (rollPick < 0.96) {
                launchTwinSpecial('uppercut_right'); // #4 Flying Elbow
              } else {
                launchTwinSpecial('super_straight');
              }
            }
            continue;
          }
          // Close 360° pocket boxing: Front Twin actively punches (1-2 jab-cross / cross / uppercut) mixed with Shoulder Rush & specials!
          if (e.aiCooldown <= 0 && absDx >= 18 && absDx < 58 && absDy <= 28) {
            const closeRoll = Math.random();
            if (closeRoll < 0.34) {
              // Crisp boxing punches right in the 360° pocket!
              if (closeRoll < 0.17) {
                launchTwinPunch('jab', 1); // 1-2 Jab -> Cross combo!
              } else if (closeRoll < 0.27) {
                launchTwinPunch('cross', 0);
              } else {
                launchTwinPunch('uppercut_left', 0);
              }
            } else if (closeRoll < 0.60) {
              launchTwinSpecial('straight'); // #1 Shoulder Rush (Unblockable when solo!)
            } else if (closeRoll < 0.76) {
              launchTwinSpecial('hook'); // #2 Flying Headbutt
            } else if (closeRoll < 0.88) {
              launchTwinSpecial('body_blast_jab'); // #3 Double-Fist Overhead Smash
            } else if (closeRoll < 0.95) {
              launchTwinSpecial('uppercut_right'); // #4 Flying Elbow
            } else {
              e.state = 'guard';
              e.attackKind = null;
              e.animTimer = 0;
              e.stateTimer = isChamp ? 0.24 : isContender ? 0.28 : 0.32;
              e.vx = 0;
              e.vy = 0;
            }
            continue;
          }
        }

        // 4) HIGH-SPEED FLANKING, SAFE-DISTANCE EDGE-ANGLE POSITIONING & 360° CIRCLING:
        e.aiActionTimer -= dt;
        if (e.aiActionTimer <= 0) {
          e.aiActionTimer = 0.65 + Math.random() * 0.6;
          e.aiStrafeDir = e.aiStrafeDir === 1 ? -1 : 1;
        }

        if (isRearFlankTwin && partnerAlive) {
          // Fast Barrel-Roll Twin sprints aggressively to safe roll distance:
          // - If room exists behind Under Dog (canFlankBehind): whips behind his back at 136–150px!
          // - If Under Dog is pinned to the far left/right edge (!canFlankBehind): sprints to a SAFE outer distance in front (152–176px)
          //   on an ODD HIGH OR LOW Y-LANE away from Front Twin so he fires Diagonal Angle Rolls from a safe angle!
          const laneMidY = (bounds.minY + bounds.maxY) * 0.5;
          let desiredX: number;
          let desiredY: number;
          let needsToCross = false;

          if (canFlankBehind) {
            const idealRearDist = isChamp ? 136 : 146;
            const rawTargetX = p.x + playerBackSign * idealRearDist;
            desiredX = Math.max(
              bounds.minX + 16,
              Math.min(bounds.maxX - 16, rawTargetX)
            );
            needsToCross = (e.x - p.x) * playerBackSign < 22;
            if (needsToCross) {
              const arcSign = p.y >= laneMidY ? -1 : 1;
              desiredY = Math.max(
                bounds.minY + 6,
                Math.min(bounds.maxY - 6, p.y + arcSign * 44)
              );
            } else {
              desiredY = Math.max(
                bounds.minY + 6,
                Math.min(bounds.maxY - 6, p.y + Math.sin(this.time * 4.4) * 8)
              );
            }
          } else {
            // Under Dog is backed against the far left or far right wall:
            // Back off to a SAFE outer distance on the open side and take a sharp odd upper/lower diagonal lane!
            const safeOuterDist = isChamp ? 152 : 164;
            const rawTargetX = p.x + playerFrontSign * safeOuterDist;
            desiredX = Math.max(
              bounds.minX + 16,
              Math.min(bounds.maxX - 16, rawTargetX)
            );
            const partnerY = twinPartner ? twinPartner.y : p.y;
            const roomAbove = p.y - (bounds.minY + 6);
            const roomBelow = bounds.maxY - 6 - p.y;
            // Pick the vertical side opposite Front Twin (or whichever vertical half has more room) for an odd diagonal angle!
            const oddSign =
              Math.abs(partnerY - p.y) > 8
                ? partnerY >= p.y
                  ? -1
                  : 1
                : roomAbove >= roomBelow
                ? -1
                : 1;
            desiredY = Math.max(
              bounds.minY + 6,
              Math.min(bounds.maxY - 6, p.y + oddSign * 42)
            );
          }

          const mvX = desiredX - e.x;
          const mvY = desiredY - e.y;
          e.facing = dx >= 0 ? 1 : -1;
          if (Math.abs(mvX) > 6 || Math.abs(mvY) > 5) {
            const moveLen = Math.hypot(mvX, mvY);
            const urgencyBoost = partnerUnderPressure ? 1.18 : 1;
            const flankSpeedMult =
              (needsToCross ? 2.55 : absDx < 90 ? 2.3 : 2.05) * urgencyBoost;
            const ySpeedMult =
              (needsToCross ? 2.45 : 2.15) * urgencyBoost;
            e.x += (mvX / Math.max(1, moveLen)) * e.speed * flankSpeedMult * dt;
            e.y += (mvY / Math.max(1, moveLen)) * e.speed * ySpeedMult * dt;
            e.state = 'walk';
          } else {
            e.state = 'idle';
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        } else {
          // Front-Circling 360° Twin (or Solo Phase 2 Survivor): circles smoothly in front, stepping into punch pocket and rush range!
          const circleWave = Math.sin(this.time * 2.6 + (isFrontTwin ? 0 : 1.7));
          const idealFrontDist = !partnerAlive
            ? (isChamp ? 84 : 92) + Math.round(Math.cos(this.time * 2.2) * 26)
            : (isChamp ? 84 : 94) + Math.round(Math.cos(this.time * 2.1) * 34);
          const rawTargetX = p.x + myTargetSideSign * idealFrontDist;
          const desiredX = Math.max(
            bounds.minX + 16,
            Math.min(bounds.maxX - 16, rawTargetX)
          );
          const needsToCross =
            Boolean(partnerAlive) &&
            canFlankBehind &&
            (e.x - p.x) * myTargetSideSign < 12;
          const orbitYOffset = needsToCross
            ? (p.y >= (bounds.minY + bounds.maxY) * 0.5 ? -34 : 34)
            : circleWave * 24 + e.aiStrafeDir * 10;
          const desiredY = Math.max(
            bounds.minY + 6,
            Math.min(bounds.maxY - 6, p.y + orbitYOffset)
          );

          const mvX = desiredX - e.x;
          const mvY = desiredY - e.y;
          e.facing = dx >= 0 ? 1 : -1;
          if (Math.abs(mvX) > 6 || Math.abs(mvY) > 5) {
            const moveLen = Math.hypot(mvX, mvY);
            const speedMult = !partnerAlive
              ? 1.62
              : needsToCross
              ? 1.55
              : absDx < 50
              ? 1.25
              : 1.32;
            e.x += (mvX / Math.max(1, moveLen)) * e.speed * speedMult * dt;
            e.y += (mvY / Math.max(1, moveLen)) * e.speed * (!partnerAlive ? 1.75 : 1.55) * dt;
            e.state = 'walk';
          } else {
            e.state = 'idle';
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }
      }

      // White Tiger spots Under Dog at mid-range and launches his ferocious Leaping Tiger Pounce -> Tiger Claw Finisher!
      if (
        isWhiteTiger &&
        isEngagedSlot &&
        e.aiCooldown <= 0 &&
        absDx >= 54 &&
        absDx <= 152 &&
        absDy <= 34
      ) {
        e.facing = dx >= 0 ? 1 : -1;
        e.state = 'attack';
        e.attackKind = 'straight';
        e.comboStep = 1; // Chains straight into TIGER CLAW finishing attack if player stays in range!
        e.animTimer = 0;
        e.stateTimer = isChamp ? 0.36 : isContender ? 0.39 : 0.42;
        e.hasHitThisSwing = false;
        e.vx = e.facing * 85;
        arcadeAudio.playWhoosh();
        this.spawnImpactParticles(e.x - e.facing * 8, e.y, 18, '#facc15', 8, 'spark');
        this.spawnFloatingText(e.x, e.y, 56, 'TIGER POUNCE!', '#fde047');
        continue;
      }

      // THE CHAMP KO HUNTING AI: Once the opponent is hurt, he backs out to give them room to run
      // so he can track them across open space and nail them with his Signature Knockout Finisher!
      if (champHuntingKo && isEngagedSlot && e.aiCooldown <= 0) {
        const ringBounds = this.getArenaBounds(metrics);
        const spaceBehind =
          e.facing === 1
            ? e.x - (ringBounds.minX + 10)
            : ringBounds.maxX - 10 - e.x;
        const hasOpenSpace =
          (absDx >= 66 && absDx <= 178 && absDy <= 38) ||
          (spaceBehind <= 16 && absDx >= 50 && absDx <= 178 && absDy <= 38);
        if (hasOpenSpace) {
          e.facing = dx >= 0 ? 1 : -1;
          e.state = 'attack';
          e.attackKind = 'uppercut_right';
          e.comboStep = 2; // Hold back-turned Frame 1 (ko0) for counter window -> rocket across gap into golden KO explosion!
          e.animTimer = 0;
          e.stateTimer = this.getChampKoHoldDuration() + 0.38;
          e.hasHitThisSwing = false;
          e.vx = 0;
          this.spawnImpactParticles(e.x, e.y, 28, '#facc15', 9, 'spark');
          this.spawnFloatingText(e.x, e.y, 58, 'CHAMP KO!', '#facc15');
          continue;
        }
        if (absDx < 74 && spaceBehind > 16 && Math.random() < 0.84) {
          // Go out & give the hurt opponent room to run before firing his Signature Knockout Punch
          e.facing = dx >= 0 ? 1 : -1;
          e.state = 'dodge';
          e.attackKind = null;
          e.comboStep = 5;
          e.animTimer = 0;
          e.stateTimer = 0.27;
          e.invulnTimer = 0.24;
          e.vx = -e.facing * 195;
          e.vy = Math.max(-48, Math.min(48, (p.y - e.y) * 1.8));
          arcadeAudio.playWhoosh();
          this.spawnImpactParticles(e.x + e.facing * 8, e.y, 4, '#f8fafc', 6, 'dust');
          continue;
        }
      }

      const baseAttackReachX = isGhost
        ? 66
        : isTheChamp
        ? 64
        : isWhiteTiger
        ? 58
        : isPopMan
        ? 86
        : isHitman
        ? 66
        : isStone
        ? 112
        : isDragon
        ? 48
        : isMonkey
        ? 46
        : isMaskUp
        ? 44
        : isClownBoxer
        ? 42
        : isTwinGuard
        ? 44
        : isBigG
        ? 58
        : isAlleyDog
        ? 40
        : 34;
      const baseAttackReachY =
        isTheChamp ||
        isWhiteTiger ||
        isPopMan ||
        isHitman ||
        isStone ||
        isBigG ||
        isDragon ||
        isGhost ||
        isMaskUp ||
        isMonkey ||
        isClownBoxer ||
        isTwinGuard
          ? 20
          : isAlleyDog
          ? 16
          : 15;
      const duelAttackReady = isDuelOpponent
        ? this.duelOrbitTimer <= 0.25 &&
          absDx >= 16 &&
          absDy <= Math.max(baseAttackReachY, 24) &&
          Math.hypot(dx, dy * 1.05) <= baseAttackReachX + 10
        : absDx >= 16 && absDx <= baseAttackReachX && absDy <= baseAttackReachY;

      if (isEngagedSlot && duelAttackReady && e.aiCooldown <= 0) {
        if (isTwinGuard) {
          // Heavy bouncer close-quarters punches + tight club security guard
          const roll = Math.random();
          if (roll < 0.24) {
            e.state = 'guard';
            e.attackKind = null;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.34 : isContender ? 0.38 : 0.42;
            e.vx = 0;
            e.vy = 0;
            continue;
          }
          e.state = 'attack';
          e.animTimer = 0;
          e.hasHitThisSwing = false;
          if (roll < 0.56) {
            e.attackKind = 'jab';
            e.comboStep = 1;
            e.stateTimer = isChamp ? 0.19 : isContender ? 0.21 : 0.23;
            e.vx = e.facing * 42;
          } else if (roll < 0.84) {
            e.attackKind = 'cross';
            e.comboStep = 0;
            e.stateTimer = isChamp ? 0.22 : isContender ? 0.24 : 0.26;
            e.vx = e.facing * 52;
          } else {
            e.attackKind = 'uppercut_left';
            e.comboStep = 0;
            e.stateTimer = isChamp ? 0.25 : isContender ? 0.27 : 0.29;
            e.vx = e.facing * 48;
          }
          arcadeAudio.playWhoosh();
          continue;
        }
        if (isMonkey) {
          // Runs up quickly and hits Under Dog with his fierce roaring Double-Fisted Punch (mixed with snappy starburst punches)!
          const roll = Math.random();
          const useDoubleFist = roll < 0.74;
          e.state = 'attack';
          e.attackKind = useDoubleFist ? 'hook' : roll < 0.9 ? 'cross' : 'jab';
          e.comboStep = 0;
          e.animTimer = 0;
          e.stateTimer = useDoubleFist
            ? isChamp
              ? 0.22
              : isContender
              ? 0.24
              : 0.27
            : isChamp
            ? 0.17
            : 0.19;
          e.hasHitThisSwing = false;
          e.vx = e.facing * (useDoubleFist ? 128 : 82);
          arcadeAudio.playWhoosh();
          if (useDoubleFist) {
            this.spawnImpactParticles(
              e.x + e.facing * 12,
              e.y,
              28,
              '#f97316',
              7,
              'spark'
            );
          }
          continue;
        }
        if (isPopMan) {
          // Pop-Man: uses his distance to aggressively rapid-fire his Pop Punch (keeping Under Dog pinned at range),
          // and when Under Dog gets close, shifts immediately into tight defense (guard/slip) and explosive counters!
          const roll = Math.random();
          const inClose = absDx <= 52;
          if (inClose) {
            if (roll < 0.4) {
              // Tight close defensive guard -> immediately pops an explosive counter when attacked or on exit!
              e.state = 'guard';
              e.animTimer = 0;
              e.stateTimer = isChamp ? 0.26 : isContender ? 0.3 : 0.34;
              e.hitmanPostBlockAction = 'counter';
              e.vx = 0;
              e.vy = 0;
              continue;
            }
            if (roll < 0.78) {
              // Very defensive close-range slip-dodge -> immediate explosive counter punch!
              e.state = 'dodge';
              e.animTimer = 0;
              e.stateTimer = 0.18;
              e.invulnTimer = 0.26;
              e.comboStep = 5;
              e.vx = -e.facing * 94;
              e.vy = (dy >= 0 ? -1 : 1) * 44;
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x + e.facing * 6, e.y, 12, '#38bdf8', 7, 'dust');
              continue;
            }
            // Direct short explosive counter punch with impact burst to push Under Dog back out!
            e.state = 'attack';
            e.animTimer = 0;
            e.hasHitThisSwing = false;
            const useUpper = Math.random() < 0.54;
            e.attackKind = useUpper ? 'uppercut_left' : 'cross';
            e.comboStep = Math.random() < 0.52 ? 1 : 0;
            e.stateTimer = isChamp ? 0.19 : isContender ? 0.21 : 0.23;
            e.vx = e.facing * 56;
            this.spawnImpactParticles(e.x + e.facing * 12, e.y, 28, '#fb923c', 8, 'spark');
            this.spawnImpactParticles(e.x + e.facing * 14, e.y, 28, '#38bdf8', 5, 'spark');
            arcadeAudio.playWhoosh();
            continue;
          }

          // Outside Range (> 52px up to 86+px): Aggressively rapid-fire Pop Punch to hold distance & trap Under Dog in punch range!
          if (roll < 0.68) {
            e.state = 'attack';
            e.hasHitThisSwing = false;
            e.attackKind = 'straight';
            const chainRoll = Math.random();
            e.comboStep =
              chainRoll < (isChamp ? 0.34 : isContender ? 0.24 : 0.12)
                ? 11 // 3x Rapid-Fire Pop Punch barrage!
                : chainRoll < (isChamp ? 0.84 : isContender ? 0.74 : 0.54)
                ? 10 // 2x Rapid-Fire Pop Punch barrage!
                : 0;
            e.animTimer = 0.22; // Overdrive multi-fist wall frames!
            e.stateTimer = isChamp ? 0.27 : isContender ? 0.3 : 0.33;
            e.vx = e.facing * (absDx > 78 ? 58 : absDx < 60 ? -22 : 22); // Hold ideal Pop Punch distance!
            this.spawnImpactParticles(e.x + e.facing * 14, e.y, 30, '#facc15', 8, 'spark');
            this.spawnImpactParticles(e.x + e.facing * 18, e.y, 30, '#38bdf8', 6, 'spark');
            if (Math.random() < 0.45) {
              this.spawnFloatingText(
                e.x,
                e.y,
                56,
                e.comboStep >= 10 ? 'RAPID POP!' : 'OVERDRIVE!',
                '#facc15'
              );
            }
            arcadeAudio.playWhoosh();
            continue;
          }
          if (roll < 0.88) {
            // Quick outside check-jab -> immediately chains into Rapid-Fire Pop Punch!
            e.state = 'attack';
            e.hasHitThisSwing = false;
            e.attackKind = 'jab';
            e.comboStep = 3;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.14 : isContender ? 0.16 : 0.18;
            e.vx = e.facing * 30;
            arcadeAudio.playWhoosh();
            continue;
          }
          // Tactical outside setup jabs -> Pop Punch payoff!
          this.startChampionJabSetup(e, p, 'straight', isChamp, isContender);
          continue;
        }
        if (isMaskUp) {
          // Slick street boxer: mixes his untouchable Sliding Phantom Punch & his 2-Punch Body-to-Head Combo (Body Shot -> Ducking Head Shot) A LOT!
          const roll = Math.random();
          if (roll < 0.42) {
            this.startMaskUpPhantomSlide(e, p, metrics, Math.random() < 0.28);
            continue;
          }
          if (roll < 0.82) {
            // Signature 2-Punch Combo: Shot 1 Body Shot -> Shot 2 Ducking Head Power Shot!
            this.startMaskUpBodyHeadCombo(e, p, isChamp, isContender);
            continue;
          }
          // Quick setup jab/cross flowing directly into Body-to-Head Combo!
          e.state = 'attack';
          e.animTimer = 0;
          e.attackKind = Math.random() < 0.65 ? 'jab' : 'cross';
          e.comboStep = 6;
          e.stateTimer = isChamp ? 0.16 : isContender ? 0.18 : 0.2;
          e.vx = e.facing * 64;
          e.hasHitThisSwing = false;
          arcadeAudio.playWhoosh();
          continue;
        }
        if (isGhost) {
          // From mid-range, fire his signature Slide-In Jab (with impact cloud), optionally chaining straight into his automatic 3-hit punch!
          // Up close, unleash his automatic 3-hit transparent-fist punch (or slide-in jab -> 3-hit combo)!
          const useSlideJab = absDx > 44 || Math.random() < 0.44;
          e.state = 'attack';
          e.attackKind = useSlideJab ? 'jab' : 'hook';
          e.animTimer = 0;
          e.comboStep = useSlideJab
            ? Math.random() < 0.65
              ? 1
              : 0
            : Math.random() < 0.35
            ? 1
            : 0;
          e.stateTimer = useSlideJab
            ? isChamp
              ? 0.22
              : isContender
              ? 0.24
              : 0.26
            : isChamp
            ? 0.21
            : isContender
            ? 0.23
            : 0.25;
          e.hasHitThisSwing = false;
          e.vx = e.facing * (useSlideJab ? 195 : 70);
          arcadeAudio.playWhoosh();
          this.spawnImpactParticles(
            e.x + e.facing * (useSlideJab ? 4 : 10),
            e.y,
            useSlideJab ? 4 : 32,
            useSlideJab ? '#e2e8f0' : '#facc15',
            5,
            useSlideJab ? 'dust' : 'spark'
          );
          continue;
        }
        if (isHitman) {
          // HitMan brings high-volume Motor City offense: 3-4 flickering whip jab setups, crisp 2-hit combos,
          // rib-crushing Fiery Body Shots (hook), and his signature knockdown Chopper Right (straight)!
          const roll = Math.random();
          if (roll < 0.24) {
            const fin: AttackKind = Math.random() < 0.5 ? 'hook' : 'straight';
            this.startChampionJabSetup(e, p, fin, isChamp, isContender);
            continue;
          }
          let kind: AttackKind;
          let chainStep = 0;
          if (roll < 0.48) {
            // Signature Knockdown Chopper Right!
            kind = 'straight';
          } else if (roll < 0.72) {
            // Fiery Body Shot (with 35% chance to chain straight up top into his Chopper Right!)
            kind = 'hook';
            chainStep = Math.random() < 0.35 ? 1 : 0;
          } else if (roll < 0.88) {
            // Quick Flicker Jab -> Chopper Right (comboStep 1) or Jab -> Body Shot (comboStep 2)!
            kind = 'jab';
            chainStep = Math.random() < 0.58 ? 1 : 2;
          } else {
            // Sharp Right Cross -> Body Shot / Chopper Right (or snappy single cross)
            kind = 'cross';
            chainStep = Math.random() < 0.65 ? 1 : 0;
          }
          e.state = 'attack';
          e.attackKind = kind;
          e.comboStep = chainStep;
          e.animTimer = 0;
          e.stateTimer =
            kind === 'hook'
              ? isChamp
                ? 0.24
                : isContender
                ? 0.27
                : 0.3
              : kind === 'straight'
              ? isChamp
                ? 0.26
                : isContender
                ? 0.3
                : 0.33
              : isChamp
              ? 0.16
              : isContender
              ? 0.18
              : 0.21;
          e.hasHitThisSwing = false;
          e.vx =
            e.facing *
            (kind === 'straight'
              ? 106
              : kind === 'hook'
              ? 98
              : kind === 'cross'
              ? 74
              : 62);
          arcadeAudio.playWhoosh();
          if (kind === 'hook' || kind === 'straight') {
            this.spawnImpactParticles(
              e.x + e.facing * 10,
              e.y,
              kind === 'hook' ? 22 : 32,
              kind === 'straight' ? '#facc15' : '#fb923c',
              6,
              'spark'
            );
            if (kind === 'straight' && Math.random() < 0.45) {
              this.spawnFloatingText(e.x, e.y, 54, 'CHOPPER RIGHT!', '#facc15');
            }
          }
          continue;
        }
        if (isDragon) {
          // Slick defensive heavyweight: heavy Dragon Straight Rights, frequent rising Dragon Uppercuts, and crisp setup combos!
          const roll = Math.random();
          const inPocket = absDx <= 48;
          const straightChance =
            p.state === 'hit' || !inPocket
              ? isChamp
                ? 0.46
                : isContender
                ? 0.42
                : 0.36
              : isChamp
              ? 0.3
              : isContender
              ? 0.26
              : 0.22;
          const uppercutChance = inPocket
            ? isChamp
              ? 0.38
              : isContender
              ? 0.34
              : 0.3
            : isChamp
            ? 0.28
            : isContender
            ? 0.24
            : 0.2;
          let kind: AttackKind;
          let comboStep = 0;
          if (roll < straightChance) {
            kind = 'straight';
          } else if (roll < straightChance + uppercutChance) {
            // Mix heavy lifting Dragon Uppercut (uppercut_right) with snappy setup Uppercut -> Dragon Straight!
            if (Math.random() < 0.68) {
              kind = 'uppercut_right';
            } else {
              kind = 'uppercut_left';
              comboStep = 1;
            }
          } else if (roll < 0.86) {
            kind = Math.random() < 0.55 ? 'jab' : 'cross';
            comboStep = Math.random() < (isChamp ? 0.78 : isContender ? 0.68 : 0.55) ? 1 : 0;
          } else {
            kind = 'hook';
            comboStep = Math.random() < 0.45 ? 1 : 0;
          }
          e.state = 'attack';
          e.attackKind = kind;
          e.comboStep = comboStep;
          e.animTimer = 0;
          e.stateTimer =
            kind === 'straight'
              ? isChamp
                ? 0.29
                : isContender
                ? 0.32
                : 0.36
              : kind === 'uppercut_right'
              ? isChamp
                ? 0.27
                : isContender
                ? 0.3
                : 0.33
              : kind === 'uppercut_left' || kind === 'hook'
              ? isChamp
                ? 0.22
                : isContender
                ? 0.25
                : 0.28
              : isChamp
              ? 0.18
              : isContender
              ? 0.2
              : 0.22;
          e.hasHitThisSwing = false;
          e.vx =
            e.facing *
            (kind === 'straight'
              ? 94
              : kind === 'uppercut_right'
              ? 76
              : kind === 'uppercut_left'
              ? 64
              : kind === 'hook'
              ? 46
              : 38);
          arcadeAudio.playWhoosh();
          if (kind === 'straight' || kind === 'uppercut_right') {
            this.spawnImpactParticles(
              e.x + e.facing * 12,
              e.y,
              kind === 'uppercut_right' ? 24 : 32,
              '#facc15',
              7,
              'spark'
            );
          }
          continue;
        }
        if (isClownBoxer) {
          // Fast tricycle drive-by Rushing Power Punch (most powerful!) mixed with quick stick-and-move jabs/hooks
          const roll = Math.random();
          if (roll < 0.44) {
            e.state = 'attack';
            e.attackKind = 'straight';
            e.comboStep = 0;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.64 : isContender ? 0.68 : 0.72;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 45;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x - e.facing * 10, e.y, 28, '#f97316', 8, 'spark');
            this.spawnFloatingText(e.x, e.y, 54, 'POWER RUSH!', '#facc15');
            continue;
          }
          const doCombo = (isChamp || isContender) && roll < (isChamp ? 0.72 : 0.64);
          const kind: AttackKind = doCombo
            ? 'jab'
            : roll < 0.84
            ? 'cross'
            : 'hook';
          e.state = 'attack';
          e.attackKind = kind;
          e.comboStep = doCombo ? 1 : 0;
          e.animTimer = 0;
          e.stateTimer =
            kind === 'hook'
              ? isChamp
                ? 0.24
                : isContender
                ? 0.26
                : 0.29
              : isChamp
              ? 0.18
              : isContender
              ? 0.2
              : 0.22;
          e.hasHitThisSwing = false;
          e.vx = e.facing * (kind === 'hook' ? 58 : 44);
          arcadeAudio.playWhoosh();
          continue;
        }
        if (isAlleyDog) {
          // Chasing dogs (Alley Dog & Penthouse Rottweiler) ONLY chase down and bite — faster ferocious chomp lunge on higher difficulties
          e.state = 'attack';
          e.attackKind = 'jab';
          e.comboStep = 0;
          e.stateTimer = isRottweiler
            ? isChamp
              ? 0.22
              : isContender
              ? 0.26
              : 0.3
            : isChamp
            ? 0.23
            : isContender
            ? 0.27
            : 0.31;
          e.hasHitThisSwing = false;
          e.vx =
            e.facing *
            (isRottweiler
              ? isChamp
                ? 162
                : isContender
                ? 136
                : 110
              : isChamp
              ? 148
              : isContender
              ? 124
              : 98);
          arcadeAudio.playWhoosh();
          if (Math.random() < 0.72) {
            this.spawnFloatingText(
              e.x,
              e.y,
              46,
              isRottweiler
                ? Math.random() < 0.5
                  ? 'ROTT BITE!'
                  : 'CHOMP!'
                : Math.random() < 0.5
                ? 'CHOMP!'
                : 'BITE!',
              isRottweiler ? '#facc15' : '#fb923c'
            );
          }
          continue;
        }
        if (isTheChamp) {
          const roll = Math.random();
          const ringBounds = this.getArenaBounds(metrics);
          const spaceBehind =
            e.facing === 1
              ? e.x - (ringBounds.minX + 10)
              : ringBounds.maxX - 10 - e.x;
          if (champHuntingKo) {
            // Once Under Dog is hurt, go out and give space so if they run he can snipe them with his Finisher Punch!
            if (absDx < 74 && spaceBehind > 16 && roll < 0.82) {
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'dodge';
              e.attackKind = null;
              e.comboStep = 5;
              e.animTimer = 0;
              e.stateTimer = 0.27;
              e.invulnTimer = 0.24;
              e.vx = -e.facing * 195;
              e.vy = Math.max(-46, Math.min(46, (p.y - e.y) * 1.8));
              arcadeAudio.playWhoosh();
              this.spawnImpactParticles(e.x + e.facing * 8, e.y, 4, '#f8fafc', 6, 'dust');
              continue;
            }
            if ((absDx >= 64 || spaceBehind <= 16) && roll < 0.9) {
              e.facing = p.x >= e.x ? 1 : -1;
              e.state = 'attack';
              e.attackKind = 'uppercut_right';
              e.comboStep = 2; // Hold back-turned Frame 1 (ko0) for counter window -> blazing speed-dash!
              e.animTimer = 0;
              e.stateTimer = this.getChampKoHoldDuration() + 0.38;
              e.hasHitThisSwing = false;
              e.vx = 0;
              this.spawnImpactParticles(e.x, e.y, 28, '#facc15', 8, 'spark');
              this.spawnFloatingText(e.x, e.y, 58, 'CHAMP KO!', '#facc15');
              continue;
            }
          }
          // Slip & angle IN close toward Under Dog, then fire Arching Golden Punch or Body Shots out of the slip!
          if (roll < 0.24) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'dodge';
            e.animTimer = 0;
            e.stateTimer = 0.26;
            e.invulnTimer = 0.3;
            e.comboStep = 3;
            e.vx = e.facing * 138;
            e.vy = (Math.random() > 0.5 ? 1 : -1) * 52;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x - e.facing * 8, e.y, 10, '#f8fafc', 7, 'dust');
            continue;
          }
          // Main primary punch: Arching Golden Punch right in close!
          if (roll < 0.7 || absDx > 52) {
            e.facing = p.x >= e.x ? 1 : -1;
            e.state = 'attack';
            e.attackKind = 'uppercut_left';
            e.comboStep = 0;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.34 : isContender ? 0.36 : 0.38;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 92;
            e.vy = Math.max(-92, Math.min(92, (p.y - e.y) * 3.4));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x, e.y, 22, '#fde047', 5, 'spark');
            continue;
          }
          // Close-range Body Shots mixed in (1-2 Body Hook -> Heavy Body Rip or single digging Body Rip)
          const doBodyCombo = Math.random() < 0.65;
          e.facing = p.x >= e.x ? 1 : -1;
          e.state = 'attack';
          e.attackKind = doBodyCombo ? 'body_blast_jab' : 'body_blast_cross';
          e.comboStep = doBodyCombo ? 7 : 0;
          e.animTimer = 0;
          e.stateTimer = doBodyCombo
            ? isChamp
              ? 0.21
              : isContender
              ? 0.23
              : 0.25
            : isChamp
            ? 0.25
            : isContender
            ? 0.27
            : 0.29;
          e.hasHitThisSwing = false;
          e.vx = e.facing * (doBodyCombo ? 68 : 76);
          e.vy = Math.max(-84, Math.min(84, (p.y - e.y) * 3.2));
          arcadeAudio.playWhoosh();
          this.spawnImpactParticles(e.x + e.facing * 10, e.y, 18, '#fde047', 5, 'spark');
          continue;
        }

        if (isGypsy) {
          const koIsClose =
            p.hp <= Math.max(Math.round(e.power * 3.2), Math.round(p.maxHp * 0.48));
          const roll = Math.random();
          // Strategic defense first when crowded right in the pocket, or fire 3-4 tactical setup jabs!
          if (absDx <= 48 && roll < 0.18) {
            e.state = 'guard';
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.3 : isContender ? 0.34 : 0.38;
            e.hitmanPostBlockAction = 'dodge_counter';
            continue;
          }
          if (roll < 0.48) {
            // Tactical 3-4 long snapping Gypsy jabs setting up his 2-Hit Exploding Blast or Counter Cross!
            const fin: AttackKind = Math.random() < 0.6 ? 'hook' : 'cross';
            this.startChampionJabSetup(e, p, fin, isChamp, isContender);
            continue;
          }
          if (roll < 0.76) {
            // Signature strategic sequence: crisp Slide-Back Dodge right out of punch range -> rush forward with 2-punch combo!
            const isShortSlide = absDx >= 42 || Math.random() < 0.65;
            e.state = 'dodge';
            e.animTimer = 0;
            e.stateTimer = isShortSlide ? 0.15 : 0.22;
            e.invulnTimer = isShortSlide ? 0.21 : 0.27;
            e.comboStep = 1;
            e.vx = -e.facing * (isShortSlide ? (absDx >= 54 ? 120 : 172) : 265);
            e.vy = 0;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 6, '#f8fafc', 7, 'dust');
            continue;
          }
          if (roll < (koIsClose ? 0.92 : 0.86)) {
            // Direct strategic 2-Hit Exploding Combo (Overhand -> Devastating Exploding Blast)!
            e.state = 'attack';
            e.attackKind = 'hook';
            e.comboStep = 1;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.25 : isContender ? 0.27 : 0.29;
            e.hasHitThisSwing = false;
            e.vx = e.facing * Math.max(150, Math.min(245, absDx * 3.2 + 72));
            e.vy = Math.max(-120, Math.min(120, (p.y - e.y) * 4.4));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x, e.y, 12, '#fb923c', 7, 'spark');
            this.spawnFloatingText(e.x, e.y, 56, koIsClose ? 'KO FINISHER!' : '2-HIT RUSH!', '#fb923c');
            continue;
          }
          // Quick in-and-out Left Jab or fast Sliding Right to keep opponent guessing
          const quickKind: AttackKind = roll < 0.93 ? 'jab' : 'cross';
          e.state = 'attack';
          e.attackKind = quickKind;
          e.comboStep = 0;
          e.animTimer = 0;
          e.stateTimer = quickKind === 'jab' ? 0.19 : 0.24;
          e.hasHitThisSwing = false;
          e.vx = e.facing * (quickKind === 'jab' ? 68 : 245);
          arcadeAudio.playWhoosh();
          continue;
        }

        if (isGreatest) {
          const roll = Math.random();
          if (roll < 0.34) {
            // Tactical 3-4 snapping Ali jabs setting up his Bee-Sting Flurry or Starburst Sting!
            const fin: AttackKind = Math.random() < 0.58 ? 'hook' : 'straight';
            this.startChampionJabSetup(e, p, fin, isChamp, isContender);
            continue;
          }
          if (roll < 0.68) {
            // Pop his untouchable Foot Shuffle right at range -> instant rapid Bee-Sting Shuffle Punch!
            e.state = 'dodge';
            e.greatestPhase = 'close_shuffle';
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.22 : isContender ? 0.26 : 0.3;
            e.comboStep = 1;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.vx = 0;
            e.vy = 0;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x, e.y, 4, '#f8fafc', 7, 'dust');
            this.spawnFloatingText(e.x, e.y, 54, 'FOOT SHUFFLE!', '#facc15');
            continue;
          }
          if (roll < 0.9) {
            // Direct rapid 5-fist Bee-Sting Shuffle Punch!
            e.state = 'attack';
            e.attackKind = 'hook';
            e.comboStep = 8;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.29 : isContender ? 0.31 : 0.33;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 124;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 30, '#fb923c', 7, 'spark');
            this.spawnFloatingText(e.x, e.y, 54, 'BEE STING!', '#facc15');
            continue;
          }
          // Occasional Slide-In Jab mix-up
          e.state = 'attack';
          e.attackKind = 'straight';
          e.comboStep = 8;
          e.animTimer = 0;
          e.stateTimer = 0.42;
          e.hasHitThisSwing = false;
          e.vx = e.facing * 78;
          arcadeAudio.playWhoosh();
          this.spawnImpactParticles(e.x + e.facing * 10, e.y, 30, '#facc15', 6, 'spark');
          continue;
        }

        if (isJoe) {
          // Smoke fights primarily with crisp normal boxing shots (jabs, 1-2s, single crosses) & his hittable 2-hit ducking hook,
          // and saves his untouchable SMOKE 3-HIT! special for dangerous burst moments!
          // Normal shots: ~74% Rookie, ~64% Contender, ~54% Champion; 2-hit ducking (hittable): 12-14%; 3-hit untouchable: 14% / 22% / 32%
          const roll = Math.random();
          const threeHitCut = isChamp ? 0.32 : isContender ? 0.22 : 0.14;
          const twoHitDuckCut = isChamp ? 0.46 : isContender ? 0.36 : 0.26;
          const oneTwoNormalCut = isChamp ? 0.74 : isContender ? 0.66 : 0.58;
          const singleJabCut = isChamp ? 0.87 : isContender ? 0.83 : 0.82;
          if (roll < threeHitCut) {
            // Smoke's Untouchable Special: Power Ducking 3-Hit Punch (cannot be hit while throwing!)
            e.state = 'attack';
            e.attackKind = 'hook';
            e.comboStep = 2;
            e.joeThreeHitActive = true;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.26 : isContender ? 0.29 : 0.33;
            e.hasHitThisSwing = false;
            e.vx = e.facing * (isChamp ? 122 : isContender ? 114 : 102);
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 24, '#facc15', 7, 'spark');
            this.spawnFloatingText(e.x, e.y, 54, 'SMOKE 3-HIT!', '#facc15');
            continue;
          }
          if (roll < twoHitDuckCut) {
            // Other Ducking Punch (2-Hit Ducking Hook -> Cross): tough power, CAN be hit cleanly!
            e.state = 'attack';
            e.attackKind = 'hook';
            e.comboStep = 1;
            e.joeThreeHitActive = false;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.25 : isContender ? 0.28 : 0.32;
            e.hasHitThisSwing = false;
            e.vx = e.facing * (isChamp ? 108 : isContender ? 100 : 90);
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 20, '#fb923c', 6, 'spark');
            continue;
          }
          if (roll < oneTwoNormalCut) {
            // Tactical 3-4 crisp setup jabs into a heavy haymaker or 2-hit ducking hook (or classic 1-2!)
            if (Math.random() < 0.65) {
              const fin: AttackKind = Math.random() < 0.55 ? 'straight' : 'hook';
              this.startChampionJabSetup(e, p, fin, isChamp, isContender);
              continue;
            }
            // Normal crisp upright 1-2 (Jab -> Right Cross, fully hittable!)
            e.state = 'attack';
            e.attackKind = 'jab';
            e.comboStep = 10;
            e.joeThreeHitActive = false;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.21 : isContender ? 0.24 : 0.27;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 60;
            arcadeAudio.playWhoosh();
            continue;
          }
          // Normal single Jab or single Right Cross (fully hittable!)
          const kind: AttackKind = roll < singleJabCut ? 'jab' : 'cross';
          e.state = 'attack';
          e.attackKind = kind;
          e.comboStep = 0;
          e.joeThreeHitActive = false;
          e.animTimer = 0;
          e.stateTimer =
            kind === 'cross'
              ? isChamp
                ? 0.25
                : isContender
                ? 0.28
                : 0.31
              : isChamp
              ? 0.21
              : isContender
              ? 0.24
              : 0.27;
          e.hasHitThisSwing = false;
          e.vx = e.facing * (kind === 'cross' ? 72 : 52);
          arcadeAudio.playWhoosh();
          continue;
        }

        if (isCoach) {
          const roll = Math.random();
          if (roll < 0.24) {
            // Slick Swirl-Shuffle feint right in the pocket -> dances around guard and snaps a versatile counter!
            e.state = 'dodge';
            e.greatestPhase = 'close_shuffle';
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.19 : isContender ? 0.22 : 0.26;
            e.invulnTimer = 0.28;
            e.comboStep = 1;
            e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
            e.vx = 0;
            e.vy = 0;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x, e.y, 4, '#fde047', 7, 'dust');
            this.spawnFloatingText(e.x, e.y, 54, 'COACH SHUFFLE!', '#facc15');
            continue;
          }
          if (roll < 0.52) {
            // Unhittable Ducking Overhand Punch -> chains straight into his Power 3-Hit Jab Combo!
            e.state = 'attack';
            e.attackKind = 'hook';
            e.comboStep = 3;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.27 : isContender ? 0.29 : 0.33;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 134;
            e.vy = Math.max(-84, Math.min(84, (p.y - e.y) * 3.2));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 24, '#facc15', 7, 'spark');
            this.spawnFloatingText(e.x, e.y, 54, 'OVERHAND!', '#facc15');
            continue;
          }
          if (roll < 0.7) {
            // Crisp Stick-and-Move 1-2 (jab -> cross, then immediately swirl-shuffles out!)
            e.state = 'attack';
            e.attackKind = 'jab';
            e.comboStep = 10;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.16 : isContender ? 0.18 : 0.21;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 98;
            e.vy = Math.max(-80, Math.min(80, (p.y - e.y) * 3.0));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 28, '#f8fafc', 5, 'spark');
            continue;
          }
          if (roll < 0.86) {
            // Direct Power 3-Hit Jab Combo mix-up (jab -> cross -> blazing fiery power straight)
            e.state = 'attack';
            e.attackKind = 'jab';
            e.comboStep = 2;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.16 : isContender ? 0.18 : 0.21;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 102;
            e.vy = Math.max(-84, Math.min(84, (p.y - e.y) * 3.2));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 28, '#f8fafc', 5, 'spark');
            continue;
          }
          if (absDx <= 46 && roll < 0.94) {
            // Inside pocket Rising Uppercut!
            e.state = 'attack';
            e.attackKind = 'uppercut_right';
            e.comboStep = 0;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.25 : isContender ? 0.27 : 0.31;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 96;
            e.vy = Math.max(-80, Math.min(80, (p.y - e.y) * 3.2));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 12, e.y, 24, '#facc15', 8, 'spark');
            this.spawnFloatingText(e.x, e.y, 54, 'COACH UPPERCUT!', '#facc15');
            continue;
          }
          // Sudden explosive Fiery Power Straight lunging straight down the pipe!
          e.state = 'attack';
          e.attackKind = 'straight';
          e.comboStep = 0;
          e.animTimer = 0;
          e.stateTimer = isChamp ? 0.26 : isContender ? 0.29 : 0.33;
          e.hasHitThisSwing = false;
          e.vx = e.facing * 154;
          e.vy = Math.max(-86, Math.min(86, (p.y - e.y) * 3.4));
          arcadeAudio.playWhoosh();
          this.spawnImpactParticles(e.x + e.facing * 12, e.y, 28, '#facc15', 9, 'spark');
          this.spawnFloatingText(e.x, e.y, 54, 'POWER STRAIGHT!', '#facc15');
          continue;
        }

        if (isWhiteTiger) {
          // Quick, ferocious White Tiger offense — chains rapid punches straight into his signature TIGER CLAW finishing attack (Image 5)!
          const roll = Math.random();
          const playerInFinishZone = p.hp <= p.maxHp * 0.42 || (p.dizzyTimer ?? 0) > 0;
          if (playerInFinishZone && roll < 0.56) {
            // Immediate TIGER CLAW FINISHING ATTACK when hunting the KO!
            e.state = 'attack';
            e.attackKind = 'uppercut_right';
            e.comboStep = 0;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.34 : isContender ? 0.37 : 0.4;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 182;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 16, e.y, 30, '#f8fafc', 12, 'spark');
            this.spawnFloatingText(e.x, e.y, 58, 'TIGER CLAW!', '#f8fafc');
            continue;
          }
          if (roll < 0.52) {
            // Blazing 4-Hit Tiger Blitz: jab -> hook -> cross -> TIGER CLAW FINISHER!
            e.state = 'attack';
            e.attackKind = 'jab';
            e.comboStep = 3;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.14 : isContender ? 0.16 : 0.18;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 104;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 28, '#f8fafc', 5, 'spark');
            continue;
          }
          if (roll < 0.82) {
            // Fierce 2-Hit Slash: hook -> TIGER CLAW FINISHER!
            e.state = 'attack';
            e.attackKind = 'hook';
            e.comboStep = 1;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.16 : isContender ? 0.18 : 0.2;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 116;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 12, e.y, 26, '#fde047', 6, 'spark');
            continue;
          }
          // Close-range explosive Tiger Pounce -> Tiger Claw Finisher!
          e.state = 'attack';
          e.attackKind = 'straight';
          e.comboStep = 1;
          e.animTimer = 0;
          e.stateTimer = isChamp ? 0.35 : isContender ? 0.38 : 0.41;
          e.hasHitThisSwing = false;
          e.vx = e.facing * 92;
          arcadeAudio.playWhoosh();
          this.spawnImpactParticles(e.x + e.facing * 10, e.y, 26, '#facc15', 8, 'spark');
          this.spawnFloatingText(e.x, e.y, 56, 'TIGER POUNCE!', '#fde047');
          continue;
        }

        if (isStone) {
          const roll = Math.random();
          if (absDx > 54) {
            // Defensive stalker from outside: march in behind his Stone Guard nearly half the time,
            // probe with light setup jabs, and explode with Stone Slide 1-2 to keep the player guessing!
            if (roll < 0.46) {
              e.state = 'guard';
              e.stateTimer = isChamp ? 0.62 : isContender ? 0.68 : 0.76;
              e.aiCooldown = 0.04;
              continue;
            }
            if (roll < 0.62 && absDx <= 82) {
              this.startChampionJabSetup(e, p, 'body_blast_jab', isChamp, isContender);
              continue;
            }
            e.state = 'attack';
            e.attackKind = 'body_blast_jab';
            e.comboStep = Math.random() < 0.62 ? 2 : 1;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.24 : isContender ? 0.26 : 0.29;
            e.hasHitThisSwing = false;
            e.vx = e.facing * Math.max(210, Math.min(315, absDx * 3.1 + 92));
            e.vy = Math.max(-115, Math.min(115, (p.y - e.y) * 4.0));
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x - e.facing * 8, e.y, 6, '#f8fafc', 6, 'dust');
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 24, '#fb923c', 7, 'spark');
            this.spawnFloatingText(e.x, e.y, 54, 'STONE SLIDE 1-2!', '#fb923c');
            continue;
          }
          // Inside pocket: true defensive mix — tight Stone Guard trap, close slip counters,
          // crisp light jabs/1-2s, tactical setup jabs, and heavy power bombs!
          if (roll < 0.22) {
            // High Stone Guard shell trap -> absorbs shots & fires sharp counters!
            e.state = 'guard';
            e.stateTimer = isChamp ? 0.42 : isContender ? 0.48 : 0.54;
            e.hitmanPostBlockAction = 'counter';
            e.aiCooldown = 0.04;
            continue;
          }
          if (roll < 0.38) {
            // Close Slip -> Instant 2-Hit Counter Combination!
            e.state = 'dodge';
            e.animTimer = 0;
            e.stateTimer = 0.19;
            e.invulnTimer = 0.26;
            e.comboStep = 1;
            e.vx = e.facing * (absDx <= 54 ? 95 : 140);
            e.vy = 0;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x - e.facing * 8, e.y, 10, '#f8fafc', 6, 'dust');
            continue;
          }
          if (roll < 0.52) {
            // Crisp Light Jab / Quick 1-2 combo to keep pressure & set up power shots!
            e.state = 'attack';
            e.attackKind = 'jab';
            e.comboStep = Math.random() < 0.6 ? 3 : 1;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.15 : isContender ? 0.17 : 0.19;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 82;
            arcadeAudio.playWhoosh();
            continue;
          }
          if (roll < 0.68) {
            // Tactical 3-4 snapping setup jabs into Stone Slide 1-2 or Stone KO Finisher!
            const fin: AttackKind = Math.random() < 0.56 ? 'body_blast_jab' : 'straight';
            this.startChampionJabSetup(e, p, fin, isChamp, isContender);
            continue;
          }
          if (roll < 0.84) {
            // Hard-Hitting Sliding 2-Hit Uppercut -> Body Smash Combo!
            e.state = 'attack';
            e.attackKind = 'body_blast_jab';
            e.comboStep = Math.random() < 0.6 ? 2 : 1;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.23 : isContender ? 0.25 : 0.28;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 185;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 24, '#fb923c', 7, 'spark');
            this.spawnFloatingText(e.x, e.y, 54, 'STONE SLIDE 1-2!', '#fb923c');
            continue;
          }
          if (roll < 0.93) {
            // Close-Range Body Punch -> Rising Uppercut Power Finisher!
            e.state = 'attack';
            e.attackKind = 'hook';
            e.comboStep = Math.random() < 0.45 ? 2 : 1;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.22 : isContender ? 0.25 : 0.28;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 126;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 20, '#fb923c', 7, 'spark');
            this.spawnFloatingText(e.x, e.y, 54, 'UPPERCUT COMBO!', '#fb923c');
            continue;
          }
          // Close-Range Knockout Power Punch!
          e.state = 'attack';
          e.attackKind = 'straight';
          e.comboStep = 0;
          e.animTimer = 0;
          e.stateTimer = isChamp ? 0.25 : isContender ? 0.28 : 0.31;
          e.hasHitThisSwing = false;
          e.vx = e.facing * 134;
          arcadeAudio.playWhoosh();
          this.spawnImpactParticles(e.x + e.facing * 12, e.y, 32, '#facc15', 8, 'spark');
          continue;
        }

        if (isSweetScience) {
          const roll = Math.random();
          if (roll < 0.34) {
            // Tactical 3-4 lightning setup jabs -> Sweeping Power Hook or Rapid Fiery Flurry!
            const fin: AttackKind = Math.random() < 0.56 ? 'hook' : 'uppercut_left';
            this.startChampionJabSetup(e, p, fin, isChamp, isContender);
            continue;
          }
          if (roll < 0.76) {
            // Main signature consecutive Rapid Fiery Flurry (2, 3, or 4 times in a row!) flashing his speed & agility!
            const repRoll = Math.random();
            const reps = repRoll < 0.25 ? 2 : repRoll < 0.68 ? 3 : 4;
            e.state = 'attack';
            e.attackKind = 'uppercut_left';
            e.comboStep = 10 + (reps - 1);
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.21 : isContender ? 0.23 : 0.25;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 145;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 12, e.y, 30, '#f97316', 7, 'spark');
            continue;
          }
          if (roll < 0.88) {
            // Every now and then, BAM — Sweeping Power Hook knockdown shot to prove he still packs power!
            e.state = 'attack';
            e.attackKind = 'hook';
            e.comboStep = 0;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.25 : isContender ? 0.27 : 0.29;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 172;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 12, e.y, 30, '#facc15', 8, 'spark');
            this.spawnFloatingText(e.x, e.y, 54, 'POWER HOOK!', '#facc15');
            continue;
          }
          if (roll < 0.94) {
            // Mixed-stance Fast 1-2 Speed Flurry: 3 quick hits per hand!
            e.state = 'attack';
            e.attackKind = 'body_blast_jab';
            e.comboStep = 1;
            e.animTimer = 0;
            e.stateTimer = isChamp ? 0.24 : isContender ? 0.26 : 0.28;
            e.hasHitThisSwing = false;
            e.vx = e.facing * 118;
            arcadeAudio.playWhoosh();
            this.spawnImpactParticles(e.x + e.facing * 10, e.y, 28, '#e0f2fe', 6, 'spark');
            continue;
          }
          // Mixed-stance crisp 1-2 fundamentals (with rare hook cap)
          e.state = 'attack';
          e.attackKind = 'jab';
          e.comboStep = Math.random() < 0.16 ? 2 : 1;
          e.animTimer = 0;
          e.stateTimer = isChamp ? 0.2 : isContender ? 0.22 : 0.24;
          e.hasHitThisSwing = false;
          e.vx = e.facing * 92;
          arcadeAudio.playWhoosh();
          continue;
        }

        const roll = Math.random();
        if (isBigG) {
          // Big G marches you down and frequently bombs his Clubbing Power Right (forcing the player to block/parry!),
          // mixed with 3 stiff setup jabs into his Power Right & heavy Right Cross follow-ups!
          if (roll < 0.2) {
            this.startChampionJabSetup(e, p, 'straight', isChamp, isContender, 3);
            continue;
          }
          const powerRightRoll = isChamp ? 0.84 : isContender ? 0.78 : 0.72;
          const kind: AttackKind =
            roll < powerRightRoll
              ? 'straight'
              : roll < powerRightRoll + 0.12
              ? 'cross'
              : 'jab';
          e.state = 'attack';
          e.attackKind = kind;
          e.comboStep =
            kind === 'jab' && Math.random() < 0.78
              ? 1
              : kind === 'cross' && Math.random() < 0.55
              ? 1
              : 0;
          e.animTimer = 0;
          e.stateTimer =
            kind === 'straight'
              ? isChamp
                ? 0.33
                : isContender
                ? 0.36
                : 0.39
              : kind === 'cross'
              ? isChamp
                ? 0.25
                : isContender
                ? 0.27
                : 0.3
              : isChamp
              ? 0.21
              : isContender
              ? 0.23
              : 0.25;
          e.hasHitThisSwing = false;
          e.vx = e.facing * (kind === 'straight' ? 94 : kind === 'cross' ? 58 : 36);
          arcadeAudio.playWhoosh();
          if (kind === 'straight') {
            this.spawnImpactParticles(e.x + e.facing * 12, e.y, 30, '#facc15', 9, 'spark');
            if (Math.random() < 0.42) {
              this.spawnFloatingText(e.x, e.y, 54, 'POWER RIGHT!', '#facc15');
            }
          }
          continue;
        }

        if (isEliteStreetBoxer) {
          // Authentic boxing combinations for Yellow & Purple street boxers:
          // 1-2 (Jab -> Cross), 1-2-Uppercut 3-piece, Cross -> Uppercut, or sharp single Jab/Uppercut!
          let kind: AttackKind;
          let chainSteps = 0;
          if (roll < 0.48) {
            kind = 'jab';
            chainSteps = Math.random() < 0.46 ? 2 : 1; // 1-2-Uppercut or crisp 1-2
          } else if (roll < 0.78) {
            kind = 'cross';
            chainSteps = Math.random() < 0.55 ? 1 : 0; // Cross -> Uppercut or straight right
          } else if (roll < 0.9) {
            kind = 'uppercut_right';
            chainSteps = 0;
          } else {
            kind = 'jab';
            chainSteps = 0;
          }
          e.state = 'attack';
          e.attackKind = kind;
          e.comboStep = chainSteps;
          e.animTimer = 0;
          e.stateTimer =
            kind === 'jab'
              ? isChamp
                ? 0.19
                : isContender
                ? 0.21
                : 0.23
              : kind === 'uppercut_right'
              ? isChamp
                ? 0.26
                : isContender
                ? 0.29
                : 0.32
              : isChamp
              ? 0.23
              : isContender
              ? 0.25
              : 0.28;
          e.hasHitThisSwing = false;
          e.vx = e.facing * (kind === 'jab' ? 52 : kind === 'uppercut_right' ? 64 : 60);
          arcadeAudio.playWhoosh();
          continue;
        }

        if (isAlleyScrappy) {
          // Southside Scrappy: fast snapping punches chained straight into his Heavy Bite finisher!
          let kind: AttackKind;
          let chainSteps = 0;
          if (roll < 0.44) {
            kind = 'jab';
            chainSteps = 2; // Fast Jab -> Cross -> Heavy Standing Bite!
          } else if (roll < 0.74) {
            kind = 'cross';
            chainSteps = 1; // Fast Cross -> Heavy Standing Bite!
          } else if (roll < 0.9) {
            kind = 'hook'; // Direct Heavy Standing Bite!
            chainSteps = 0;
          } else {
            kind = 'uppercut_left';
            chainSteps = 0;
          }
          e.state = 'attack';
          e.attackKind = kind;
          e.comboStep = chainSteps;
          e.animTimer = 0;
          e.stateTimer =
            kind === 'jab'
              ? isChamp
                ? 0.14
                : isContender
                ? 0.16
                : 0.18
              : kind === 'cross'
              ? isChamp
                ? 0.16
                : isContender
                ? 0.18
                : 0.21
              : kind === 'hook'
              ? isChamp
                ? 0.25
                : isContender
                ? 0.28
                : 0.31
              : isChamp
              ? 0.21
              : isContender
              ? 0.24
              : 0.27;
          e.hasHitThisSwing = false;
          e.vx =
            e.facing *
            (kind === 'hook' ? 86 : kind === 'cross' ? 64 : 54);
          arcadeAudio.playWhoosh();
          if (kind === 'hook') {
            this.spawnImpactParticles(e.x + e.facing * 12, e.y, 26, '#fb923c', 7, 'spark');
            if (Math.random() < 0.65) {
              this.spawnFloatingText(e.x, e.y, 50, 'CHOMP!', '#fb923c');
            }
          }
          continue;
        }

        const kind: AttackKind =
          e.isBoss && roll < (isChamp ? 0.48 : isContender ? 0.42 : 0.32)
            ? 'hook'
            : (isChamp && roll < 0.28) || (isContender && roll < 0.2)
            ? 'hook'
            : roll < 0.55
            ? 'jab'
            : 'cross';
        e.state = 'attack';
        e.attackKind = kind;
        e.comboStep = 0;
        e.stateTimer =
          kind === 'hook'
            ? isChamp
              ? 0.31
              : isContender
              ? 0.33
              : 0.36
            : isChamp
            ? 0.24
            : isContender
            ? 0.26
            : 0.29;
        e.hasHitThisSwing = false;
        e.vx = e.facing * (kind === 'hook' ? 38 : 18);
        arcadeAudio.playWhoosh();
        continue;
      }

      if (isDuelOpponent) {
        // Big G does NOT circle around unguarded — he walks straight forward heavily in his 4-frame Iron Guard (unless his guard was just broken by 2 Uppercuts)!
        if (isBigG && !bigGDefenseBroken && e.aiCooldown <= 0.18 && absDx > 32) {
          e.state = 'guard';
          e.stateTimer = 1.45;
          continue;
        }
        // Hitman actively locks up his forward-walking high guard as he stalks in from mid-range!
        if (
          isHitman &&
          e.aiCooldown <= 0.2 &&
          absDx > 48 &&
          absDx <= 170 &&
          Math.random() < dt * (isChamp ? 2.6 : isContender ? 2.1 : 1.4)
        ) {
          e.facing = p.x >= e.x ? 1 : -1;
          e.state = 'guard';
          e.stateTimer = isChamp ? 0.68 : isContender ? 0.76 : 0.84;
          e.hitmanPostBlockAction = 'counter';
          continue;
        }
        // Smoke is a relentless come-forward swarmer: he steps straight IN toward Under Dog without endlessly circling
        // or slipping on the way in, creating real timing windows to tag him stepping in with Under Dog's Right Cross!
        if (isJoe) {
          const bounds = this.getArenaBounds(metrics);
          const desiredJoeDist = e.aiCooldown > 0.16 ? 48 : 30;
          const rawTargetX = p.x - e.facing * desiredJoeDist;
          const rawTargetY = p.y;
          const clampedX = Math.max(
            bounds.minX + 10,
            Math.min(bounds.maxX - 10, rawTargetX)
          );
          const clampedY = Math.max(
            bounds.minY + 6,
            Math.min(bounds.maxY - 6, rawTargetY)
          );
          const mvX = clampedX - e.x;
          const mvY = clampedY - e.y;
          const mvLen = Math.hypot(mvX, mvY);
          if (mvLen > 3) {
            const stepDist = Math.min(mvLen, e.speed * 1.06 * dt);
            e.x += (mvX / mvLen) * stepDist;
            e.y += (mvY / mvLen) * stepDist;
            e.state = 'walk';
          } else {
            e.state = 'idle';
          }
          if (Math.abs(p.x - e.x) > 0.5) {
            e.facing = p.x >= e.x ? 1 : -1;
          }
          this.clampEnemyBounds(e, metrics);
          continue;
        }
        // 1-on-1 Champion / Sub-Boss / Versus circling footwork:
        // Stay locked on, actively circle around Under Dog, and use ringcraft to stay off the ropes & out of corners!
        const bounds = this.getArenaBounds(metrics);
        const isSizingUp = this.duelOrbitTimer > 0 || e.aiCooldown > 0.08;
        const targetRadX = champHuntingKo
          ? 114
          : isTheChamp
          ? isSizingUp
            ? 50
            : 26
          : isPopMan
          ? isSizingUp
            ? 84
            : 74
          : isStone
          ? isSizingUp
            ? 64
            : 36
          : isSizingUp
          ? Math.max(64, desiredDist + 36)
          : Math.max(30, desiredDist + 6);
        const targetRadY = champHuntingKo
          ? 16
          : isTheChamp
          ? isSizingUp
            ? 26
            : 16
          : isStone
          ? isSizingUp
            ? 34
            : 24
          : isSizingUp
          ? 38
          : 24;
        const orbitAngularSpeed = champHuntingKo
          ? 0.55
          : isTheChamp
          ? isSizingUp
            ? 1.55
            : 1.2
          : isStone
          ? isSizingUp
            ? 1.72
            : 1.4
          : isPopMan || isSweetScience || isGypsy || isGhost
          ? isSizingUp
            ? 1.95
            : 1.56
          : isSizingUp
          ? 1.72
          : 1.34;
        const ropeMarginX = isStone ? 36 : isTheChamp ? 26 : 32;
        const centerPull = isStone ? 0.34 : 0.28;
        const orbit = this.computeRingOrbitTarget(
          e,
          p,
          bounds,
          targetRadX,
          targetRadY,
          orbitAngularSpeed,
          dt,
          ropeMarginX,
          centerPull
        );
        // The Champ actively slips & weaves forward while moving in close toward you!
        if (
          isTheChamp &&
          !champHuntingKo &&
          absDx > 36 &&
          absDx <= 118 &&
          Math.random() < dt * 2.5
        ) {
          e.facing = p.x >= e.x ? 1 : -1;
          e.state = 'dodge';
          e.animTimer = 0;
          e.stateTimer = 0.25;
          e.invulnTimer = 0.28;
          e.comboStep = absDx <= 86 && e.aiCooldown <= 0.14 ? 3 : 0;
          e.vx = e.facing * 150;
          e.vy = this.duelOrbitDir * 66;
          arcadeAudio.playWhoosh();
          this.spawnImpactParticles(e.x - e.facing * 8, e.y, 4, '#f8fafc', 5, 'dust');
          this.clampEnemyBounds(e, metrics);
          continue;
        }
        // Sweet Science continuously slips & weaves back and forth while circling around the fighter,
        // popping straight out of his 4-step slip into consecutive 2-4x Rapid Fiery Flurry combinations!
        if (isSweetScience && absDx <= 132 && Math.random() < dt * 3.8) {
          const stepIn = absDx > 68 || Math.random() < 0.56;
          e.facing = p.x >= e.x ? 1 : -1;
          e.state = 'dodge';
          e.animTimer = 0;
          e.stateTimer = 0.27;
          e.invulnTimer = 0.29;
          e.comboStep = stepIn && absDx <= 98 && e.aiCooldown <= 0.16 ? 2 : 6;
          e.vx = (stepIn ? e.facing : -e.facing) * (absDx > 78 ? 175 : 138);
          e.vy = this.duelOrbitDir * 108;
          this.clampEnemyBounds(e, metrics);
          continue;
        }
        const mvX = orbit.x - e.x;
        const mvY = orbit.y - e.y;
        const mvLen = Math.hypot(mvX, mvY);
        if (mvLen > 2) {
          const speedFactor = isGhost
            ? 1.28
            : isPopMan
            ? 1.26
            : isGypsy || isSweetScience
            ? 1.24
            : isClownBoxer
            ? 1.2
            : isStone
            ? 1.08
            : isTheChamp
            ? champHuntingKo
              ? 1.08
              : 1.22
            : 1.04;
          const stepDist = Math.min(mvLen, e.speed * speedFactor * dt);
          e.x += (mvX / mvLen) * stepDist;
          e.y += (mvY / mvLen) * stepDist;
          e.state = 'walk';
        } else {
          e.state = 'idle';
        }
        if (Math.abs(p.x - e.x) > 0.5) {
          e.facing = p.x >= e.x ? 1 : -1;
        }
        this.clampEnemyBounds(e, metrics);
        continue;
      }

      const isTrainedStreetCircler =
        e.palette === 'street_yellow' ||
        isDragon ||
        isMaskUp ||
        isCoach ||
        isWhiteTiger ||
        isClownBoxer;
      let targetX = p.x - e.facing * desiredDist;
      if (!isEngagedSlot && !isAlwaysPursuingPalette(e.palette)) {
        // Hold back on the outsides of the screen (furthest from Under Dog) until Under Dog slips close or a slot opens
        const camLeft =
          (this.lockedCameraX ?? this.cameraX) + 26;
        const camRight =
          (this.lockedCameraX ?? this.cameraX) + metrics.viewW - 26;
        const outerSide: 1 | -1 =
          Math.abs(e.x - p.x) > 12
            ? e.x >= p.x
              ? 1
              : -1
            : waitSlot % 2 === 0
            ? 1
            : -1;
        const outerEdgeX =
          outerSide === 1
            ? Math.max(p.x + desiredDist, camRight - (waitSlot % 2) * 22)
            : Math.min(p.x - desiredDist, camLeft + (waitSlot % 2) * 22);
        targetX = Math.max(camLeft, Math.min(camRight, outerEdgeX));
      } else if (isTrikeClown && this.lockedCameraX !== null) {
        const edgeLeft = this.lockedCameraX + 24;
        const edgeRight = this.lockedCameraX + metrics.viewW - 24;
        if (targetX < edgeLeft || targetX > edgeRight) {
          // Circle to the open side of Under Dog instead of backing into the locked screen wall
          const altX = p.x + e.facing * desiredDist;
          targetX = Math.max(edgeLeft, Math.min(edgeRight, altX));
        }
      }
      const waitLaneOffset = isAlleyDog
        ? 0
        : isEngagedSlot
        ? isTrainedStreetCircler
          ? Math.sin(this.time * 3.4 + (e.aiStrafeDir >= 0 ? 0 : Math.PI)) * 18
          : absDx > 65 && !isTheChamp
          ? e.aiStrafeDir * 12
          : 0
        : (waitSlot % 2 === 0 ? -1 : 1) * (14 + (waitSlot % 3) * 10);
      const currentStage = this.stages[this.stageIndex];
      const laneBounds =
        currentStage?.stageNumber === 9
          ? getStage8LaneBounds(metrics.laneHeight, this.cameraX)
          : { minY: 14, maxY: metrics.laneHeight - 8 };
      const targetY = Math.max(
        laneBounds.minY + 4,
        Math.min(laneBounds.maxY - 4, p.y + waitLaneOffset)
      );
      const moveX = targetX - e.x;
      const moveY = targetY - e.y;

      if (Math.abs(moveX) > 4 || Math.abs(moveY) > 4) {
        const len = Math.hypot(moveX, moveY) || 1;
        const vertMult = isMonkey
          ? 1.18
          : isPopMan
          ? 1.14
          : isTheChamp || isAlleyDog || isClownBoxer || isGhost
          ? 1.12
          : Math.min(
              1.0,
              Math.max(0.7, 0.68 + Math.max(0, metrics.laneHeight - 100) / 500)
            );
        const speedFactor = isEngagedSlot
          ? isMonkey
            ? isChamp
              ? 1.36
              : isContender
              ? 1.28
              : 1.18
            : isGhost
            ? 1.32
            : isPopMan
            ? 1.28
            : isClownBoxer
            ? 1.24
            : isAlleyDog
            ? isChamp
              ? 1.34
              : isContender
              ? 1.24
              : 1.12
            : isTheChamp
            ? absDx > 55
              ? 1.24
              : 1.08
            : 1
          : isMonkey
          ? 1.15
          : isAlleyDog
          ? isChamp
            ? 1.22
            : isContender
            ? 1.12
            : 1.04
          : 0.72;
        e.x += (moveX / len) * e.speed * speedFactor * dt;
        e.y += (moveY / len) * (e.speed * vertMult * speedFactor) * dt;
        e.state = 'walk';
      } else {
        e.state = 'idle';
      }

      this.clampEnemyBounds(e, metrics);
    }

    // Post-movement hard-lock sync: if a 1-on-1 opponent slipped, lunged, or circled past Under Dog
    // this frame, immediately turn BOTH fighters toward each other with zero lag!
    if (
      duelOpp &&
      duelOpp.state !== 'knockdown' &&
      duelOpp.state !== 'victory' &&
      p.state !== 'knockdown' &&
      p.state !== 'victory'
    ) {
      const postDx = duelOpp.x - p.x;
      if (Math.abs(postDx) > 0.5) {
        p.facing = postDx >= 0 ? 1 : -1;
        duelOpp.facing = postDx >= 0 ? -1 : 1;
      }
    }
  }

  private startChampionJabSetup(
    e: Fighter,
    p: Fighter,
    finisher: AttackKind,
    isChamp: boolean,
    isContender: boolean,
    jabs?: number
  ): void {
    const totalJabs = jabs ?? (Math.random() < 0.55 ? 3 : 4);
    e.facing = p.x >= e.x ? 1 : -1;
    e.state = 'attack';
    e.attackKind = 'jab';
    e.comboStep = 0;
    e.joeThreeHitActive = false;
    e.jabSetupLeft = Math.max(2, totalJabs - 1);
    e.jabSetupFinisher = finisher;
    e.animTimer = 0;
    e.stateTimer = isChamp ? 0.145 : isContender ? 0.165 : 0.185;
    e.hasHitThisSwing = false;
    e.vx = e.facing * (isChamp ? 78 : isContender ? 70 : 62);
    e.vy = Math.max(-68, Math.min(68, (p.y - e.y) * 3.0));
    arcadeAudio.playJabSnap(false);
    this.spawnImpactParticles(e.x + e.facing * 10, e.y, 28, '#e2e8f0', 4, 'spark');
  }

  private startMaskUpPhantomSlide(
    e: Fighter,
    p: Fighter,
    metrics: ViewportMetrics,
    preferAway = false
  ): void {
    const dirToP = p.x >= e.x ? 1 : -1;
    const absDx = Math.abs(p.x - e.x);
    const behindX = p.x + dirToP * 44;
    const hasRoomBehind =
      behindX >= this.cameraX + 26 &&
      behindX <= this.cameraX + metrics.viewW - 26;
    const doPassThrough = !preferAway && hasRoomBehind;

    e.facing = dirToP;
    e.state = 'dodge';
    e.animTimer = 0;
    e.hasHitThisSwing = false;
    e.aiRetreatTimer = 0;

    if (doPassThrough) {
      // Untouchable Phantom Slide-Past / Roll-Past: zips past Under Dog, tags him mid-pass, and stops right behind him ready to fight again!
      e.comboStep = dirToP;
      e.stateTimer = 0.42;
      e.invulnTimer = 0.48;
      e.vx = dirToP * Math.max(285, Math.min(365, absDx * 2.5 + 220));
      const rollSign =
        e.y > metrics.laneHeight * 0.58
          ? -1
          : e.y < metrics.laneHeight * 0.34
          ? 1
          : e.aiStrafeDir || (Math.random() < 0.5 ? 1 : -1);
      e.vy = rollSign * 86;
    } else {
      // Untouchable Phantom Slide-Away: hits and glides back to keep Under Dog at distance!
      e.comboStep = 0;
      e.stateTimer = 0.34;
      e.invulnTimer = 0.4;
      e.vx = -dirToP * Math.max(200, Math.min(265, (86 - absDx) * 2.2 + 175));
      e.vy = (p.y >= e.y ? -1 : 1) * 108;
    }

    arcadeAudio.playWhoosh();
    this.spawnImpactParticles(
      e.x,
      e.y,
      8,
      doPassThrough ? '#4ade80' : '#cbd5e1',
      6,
      'dust'
    );
  }

  private startMaskUpBodyHeadCombo(
    e: Fighter,
    p: Fighter,
    isChamp: boolean,
    isContender: boolean
  ): void {
    // Mask Up's Signature 2-Punch Combo:
    // Shot 1 (hook, comboStep = 5) = crouched driving Body Shot -> immediately chains into
    // Shot 2 (straight) = ducking Head Power Shot!
    e.facing = p.x >= e.x ? 1 : -1;
    e.state = 'attack';
    e.attackKind = 'hook';
    e.comboStep = 5;
    e.animTimer = 0;
    e.stateTimer = isChamp ? 0.21 : isContender ? 0.23 : 0.25;
    e.hasHitThisSwing = false;
    e.aiRetreatTimer = 0;
    e.vx = e.facing * 84;
    e.vy = Math.max(-88, Math.min(88, (p.y - e.y) * 3.4));
    arcadeAudio.playWhoosh();
    this.spawnImpactParticles(e.x + e.facing * 12, e.y, 20, '#fef08a', 7, 'spark');
  }

  private resolveEnemyStrike(e: Fighter): void {
    // Tricycle clown launches a blazing fireball projectile when tossing from range
    if (e.palette === 'clown_trike' && e.attackKind === 'straight') {
      const speed =
        this.difficulty === 'CHAMPION'
          ? 162
          : this.difficulty === 'CONTENDER'
          ? 144
          : 124;
      this.fireballs.push({
        id: `fb${this.nextId++}`,
        ownerId: e.id,
        x: e.x + e.facing * 18,
        y: e.y,
        z: 30,
        vx: e.facing * speed,
        vy: 0,
        damage: Math.max(8, Math.round(e.power * 1.15)),
        life: 2.2,
        animTimer: 0,
      });
      this.spawnImpactParticles(
        e.x + e.facing * 18,
        e.y,
        30,
        '#fde047',
        6,
        'spark'
      );
      return;
    }

    const p = this.player;
    // Smoke's 3-hit ducking combo makes Under Dog completely untouchable during all 3 ducking punches!
    if (this.isHeroSmokeDucking()) {
      if (Math.abs(p.x - e.x) <= 78 && Math.abs(p.y - e.y) <= 28) {
        arcadeAudio.playWhoosh();
        this.spawnImpactParticles(p.x, p.y, 18, '#e2e8f0', 6, 'dust');
        this.spawnFloatingText(p.x, p.y, 50, 'DUCKED!!', '#4ade80');
      }
      return;
    }
    const isTwinAirJuggleCatch =
      e.palette === 'twin_guard' &&
      e.attackKind === 'straight' &&
      this.twinAirJuggleTimer > 0 &&
      p.state === 'knockdown' &&
      p.z > 4;
    if (
      !isTwinAirJuggleCatch &&
      (p.invulnTimer > 0 ||
        p.state === 'knockdown' ||
        p.state === 'victory' ||
        p.state === 'dodge' ||
        (p.palette === 'coach' && p.state === 'attack' && p.attackKind === 'hook'))
    ) {
      return;
    }

    const dx = p.x - e.x;
    const dy = Math.abs(p.y - e.y);
    const isTheChamp = e.palette === 'champ_champ';
    const isHitman = e.palette === 'champ_hitman';
    const isBigG = e.palette === 'street_red';
    const isClownBoxer = e.palette === 'clown_boxer';
    const isDragon = e.palette === 'dragon';
    const isGhost = e.palette === 'ghost';
    const isMaskUp = e.palette === 'mask_up';
    const isCoach = e.palette === 'coach';
    const isWhiteTiger = e.palette === 'white_tiger';
    const isTwinGuard = e.palette === 'twin_guard';
    const isAlleyScrappy = e.palette === 'brawler_alley';
    const isPopMan = e.palette === 'champ_pacman';
    const isJoe = e.palette === 'champ_joe';
    const isStone = e.palette === 'champ_stone';
    const isSweetScience = e.palette === 'champ_sugar';
    const isGypsy = e.palette === 'champ_gypsy';
    const isGreatest = e.palette === 'champ_greatest';
    const isMonkey =
      e.palette === 'monkey_red' ||
      e.palette === 'monkey_blue' ||
      e.palette === 'monkey_gold';
    const isUppercutLeft = e.attackKind === 'uppercut_left';
    const isUppercutRight = e.attackKind === 'uppercut_right';
    const isUppercut = isUppercutLeft || isUppercutRight;
    const isBodyBlastJab = e.attackKind === 'body_blast_jab';
    const isBodyBlastCross = e.attackKind === 'body_blast_cross';
    const isSweetFast = isSweetScience && (isBodyBlastJab || isBodyBlastCross);
    const isSweetFinisher = isSweetScience && (isUppercutLeft || isUppercutRight);
    const isStraight = e.attackKind === 'straight';
    const isHook = e.attackKind === 'hook';
    const isCross = e.attackKind === 'cross';
    const isMonkeyAerialSlam = isMonkey && isStraight;
    const isGreatestSlideJab = isGreatest && isStraight;
    const isGreatestFlurry = isGreatest && isHook;
    const isGreatestRightCross = isGreatest && isCross;
    const isWhiteTigerClawHit = isWhiteTiger && isUppercutRight;
    const isMaskUpSlipPunch = isMaskUp && e.state === 'dodge';
    const reach = isMonkeyAerialSlam
      ? 58
      : isGreatestSlideJab
      ? 74
      : isGreatestRightCross
      ? 72
      : isWhiteTigerClawHit
      ? 64
      : isWhiteTiger && isStraight
      ? 60
      : isSweetFinisher
      ? 56
      : isGreatestFlurry
      ? 64
      : isTheChamp && isUppercutRight
      ? 68
      : isGypsy && isStraight
      ? 68
      : isJoe && isStraight
      ? 54
      : isStone && (isBodyBlastJab || isBodyBlastCross)
      ? 60
      : isStone && (isCross || isStraight)
      ? 52
      : isPopMan && e.attackKind === 'jab'
      ? 72
      : isPopMan && isStraight
      ? 84
      : isPopMan && (isCross || isUppercut)
      ? 54
      : isGypsy && isCross
      ? 58
      : isSweetScience && isHook
      ? 58
      : isSweetFast
      ? 50
      : isSweetScience
      ? 46
      : isStone && isHook
      ? 48
      : isJoe && (isCross || isHook)
      ? 50
      : isGypsy && isHook
      ? 60
      : isTheChamp && isUppercutLeft
      ? 56
      : isTheChamp && (isBodyBlastJab || isBodyBlastCross)
      ? 52
      : isTheChamp && isCross
      ? 56
      : isTheChamp && e.attackKind === 'jab'
      ? 52
      : isTheChamp
      ? 48
      : isUppercut
      ? 44
      : isHitman
      ? isStraight
        ? 54
        : isHook
        ? 48
        : 42
      : isDragon && isStraight
      ? 52
      : isDragon && isUppercut
      ? 48
      : isGhost
      ? 46
      : isMonkey && isHook
      ? 46
      : isMaskUpSlipPunch
      ? 72
      : isMaskUp
      ? isStraight
        ? 58
        : isHook
        ? 52
        : 42
      : isCoach
      ? isHook || isStraight
        ? 56
        : isUppercut
        ? 50
        : 48
      : isWhiteTiger
      ? 50
      : isClownBoxer
      ? isStraight
        ? 58
        : 44
      : isTwinGuard
      ? isStraight ||
        isBodyBlastJab ||
        isBodyBlastCross ||
        isUppercutRight ||
        isHook ||
        e.attackKind === 'super_straight'
        ? 60
        : 44
      : isAlleyScrappy
      ? isStraight
        ? 58
        : isHook
        ? 48
        : 42
      : isBigG
      ? isStraight
        ? 60
        : isCross
        ? 48
        : 44
      : isStraight
      ? 40
      : 36;
    const isTwinRushSpecial =
      isTwinGuard &&
      (isStraight ||
        isBodyBlastJab ||
        isBodyBlastCross ||
        isUppercutRight ||
        isHook ||
        e.attackKind === 'super_straight');
    const isTwinTuckRollHit = isTwinGuard && isBodyBlastCross;
    const isTwinShoulderHit = isTwinGuard && isStraight;
    const livingTwinsCount = isTwinGuard
      ? this.enemies.filter((other) => other.palette === 'twin_guard' && other.hp > 0).length
      : 0;
    const isSoloTwinUnblockableShoulder =
      isTwinShoulderHit && (e.comboStep === 8 || livingTwinsCount <= 1);
    const maxDy =
      isMonkeyAerialSlam ||
      isTheChamp ||
      isWhiteTigerClawHit ||
      (isWhiteTiger && isStraight) ||
      (isClownBoxer && isStraight) ||
      isTwinRushSpecial ||
      isGreatestSlideJab ||
      isGreatestRightCross ||
      isMaskUpSlipPunch ||
      (isGypsy && (isHook || isStraight || isCross)) ||
      isGreatestFlurry ||
      (isMaskUp && (isStraight || isHook)) ||
      (isPopMan && isStraight) ||
      (isSweetScience && isHook) ||
      (isStone && (isBodyBlastJab || isBodyBlastCross)) ||
      (isDragon && (isStraight || isUppercut)) ||
      (isCoach && (isHook || isStraight || isUppercut)) ||
      (isAlleyScrappy && (isStraight || isHook))
        ? 24
        : 18;
    const absDx = Math.abs(dx);
    const radialDist = Math.hypot(dx, dy);
    const duelOpp = this.getDuelOpponent();
    const isDuelFighter = duelOpp !== null && e.id === duelOpp.id;
    // Matching 360° radial hit zone for locked-on Duel/Champion/Versus bouts (arrows active)
    // so both fighters connect cleanly on upper, lower, and diagonal angles while preventing
    // dead-center stacked hits (radialDist < 12). Street brawlers keep strict |dx| >= 16.
    const notStacked = isDuelFighter ? radialDist >= 12 : absDx >= 16;
    const inStrikeZone = isTwinAirJuggleCatch
      ? absDx <= 68 && dy <= 34
      : isDuelFighter
      ? notStacked &&
        Math.hypot(dx, dy * (isTheChamp ? 0.92 : 0.96)) <=
          reach + (isTheChamp ? 16 : 12)
      : notStacked &&
        (isMonkeyAerialSlam || isMaskUpSlipPunch || isTwinTuckRollHit || dx * e.facing > 0) &&
        absDx <= reach &&
        dy <= maxDy;
    if (!inStrikeZone) return;

    // The Greatest Foot Shuffle -> follow-up / power punch accuracy gate (6/10 Rookie, 7/10 Contender, 8/10 Champion)
    if (isGreatest && e.comboStep === 9) {
      arcadeAudio.playWhoosh();
      this.spawnFloatingText(p.x, p.y, 46, 'MISS!', '#94a3b8');
      return;
    }

    this.lastActiveEnemy = e;
    // For The Champ: uppercut_left is his frequent golden-burst arc punch,
    // uppercut_right is his devastating golden-explosion KO finisher!
    // for Gypsy King: cross is his white-impact counter straight cross, hook -> straight is his staged overhand into exploding impact punch!
    // for HitMan, his fiery Body Shot (hook) is his most powerful punch;
    // for Big G, Mask Up & Dragon, only their Straight Right is their heavy power attack;
    // for Ghost, each rapid flurry punch lands 3 hard-sounding impacts with very little damage!
    const isRottweiler = e.palette === 'rottweiler';
    const isAlleyDog = e.palette === 'alley_dog' || isRottweiler;
    const isHeavy = isAlleyDog || isGhost
      ? false
      : isAlleyScrappy
      ? isHook || isStraight
      : isClownBoxer
      ? isStraight
      : isTwinGuard
      ? isTwinRushSpecial || isUppercut
      : isGreatest
      ? isGreatestRightCross || isGreatestSlideJab
      : isMonkey
      ? isStraight || isHook
      : isMaskUpSlipPunch
      ? false
      : isMaskUp
      ? isStraight
      : isCoach
      ? isHook || isStraight || isUppercutRight
      : isWhiteTiger
      ? isUppercutRight || isStraight
      : isGypsy
      ? isStraight || isCross
      : isJoe
      ? isStraight
      : isStone
      ? isStraight || isCross
      : isSweetScience
      ? isUppercutRight || isHook
      : isHitman
      ? isHook || isStraight
      : isPopMan
      ? isStraight || isUppercut || isCross
      : isDragon
      ? isStraight || isUppercutRight
      : isTheChamp
      ? isUppercutRight
      : isBigG
      ? isStraight
      : isHook || isStraight || isUppercutRight;
    // Damage scaling (HitMan's Body Shot, Smokin' Joe's 3-Punch Combo, Stone Hands' Body-Head Combo, Sweet Science's Sweeping Power Hook & Fiery KO Cross, Gypsy King's KO Finisher & Sliding Counter Right, The Greatest's Right Cross, and The Champ's KO Finisher are peak power punches!)
    let dmg = isGreatest
      ? isGreatestRightCross
        ? Math.round(e.power * 2.18)
        : isGreatestSlideJab
        ? Math.round(e.power * 1.92)
        : isGreatestFlurry
        ? Math.round(e.power * (e.greatestFinisherQueued ? 0.96 : 1.68))
        : e.power
      : isJoe
      ? isStraight
        ? Math.round(e.power * 1.9)
        : isHook
        ? Math.round(e.power * 1.32)
        : isCross
        ? Math.round(e.power * 1.24)
        : Math.round(e.power * 1.0)
      : isStone
      ? isCross || isStraight
        ? Math.round(e.power * 1.88)
        : isBodyBlastCross
        ? Math.round(e.power * 1.66)
        : isBodyBlastJab
        ? Math.round(e.power * 1.48)
        : isHook
        ? Math.round(e.power * 1.42)
        : Math.round(e.power * 0.72)
      : isSweetScience
      ? isUppercutRight
        ? Math.round(e.power * 2.0)
        : isHook
        ? Math.round(e.power * 1.65)
        : isUppercutLeft
        ? Math.round(e.power * 0.64)
        : isCross
        ? Math.round(e.power * 1.2)
        : isBodyBlastCross
        ? Math.round(e.power * 1.08)
        : isBodyBlastJab
        ? Math.round(e.power * 0.94)
        : Math.round(e.power * 0.88)
      : isHitman
      ? isHook
        ? Math.round(e.power * 2.08)
        : isStraight
        ? Math.round(e.power * 1.82)
        : isCross
        ? Math.round(e.power * 1.15)
        : Math.round(e.power * 0.96)
      : isPopMan
      ? isUppercut
        ? Math.round(e.power * 1.62)
        : isCross
        ? Math.round(e.power * 1.48)
        : Math.round(e.power * 0.78)
      : isGypsy
      ? isStraight
        ? Math.round(e.power * 2.55)
        : isCross
        ? Math.round(e.power * 1.66)
        : isHook
        ? Math.round(e.power * 1.32)
        : Math.round(e.power * 1.05)
      : isMonkey
      ? isStraight
        ? Math.round(e.power * 1.55)
        : isHook
        ? Math.round(e.power * 1.32)
        : Math.round(e.power * 1.0)
      : isMaskUpSlipPunch
      ? Math.max(3, Math.round(e.power * 0.42))
      : isMaskUp
      ? isStraight
        ? Math.round(e.power * 1.48)
        : isUppercut
        ? Math.round(e.power * 1.15)
        : isHook
        ? Math.round(e.power * 1.12)
        : isCross
        ? Math.round(e.power * 0.95)
        : Math.round(e.power * 0.85)
      : isCoach
      ? isStraight
        ? Math.round(e.power * 1.85)
        : isUppercutRight
        ? Math.round(e.power * 1.68)
        : isHook
        ? Math.round(e.power * 1.54)
        : isCross
        ? Math.round(e.power * 1.22)
        : Math.round(e.power * 1.04)
      : isWhiteTiger
      ? isUppercutRight
        ? Math.round(e.power * 2.15)
        : isStraight
        ? Math.round(e.power * 1.68)
        : isCross
        ? Math.round(e.power * 1.24)
        : isHook
        ? Math.round(e.power * 1.16)
        : Math.round(e.power * 0.94)
      : isDragon
      ? isStraight
        ? Math.round(e.power * 1.88)
        : isUppercutRight
        ? Math.round(e.power * 1.78)
        : isUppercutLeft
        ? Math.round(e.power * 1.32)
        : isHook
        ? Math.round(e.power * 1.24)
        : isCross
        ? Math.round(e.power * 1.16)
        : Math.round(e.power * 1.05)
      : isClownBoxer
      ? isStraight
        ? Math.round(e.power * 1.92)
        : Math.max(
            11,
            Math.round(
              e.power * (isHook ? 1.32 : isCross ? 1.18 : 1.08)
            )
          )
      : isTwinGuard
      ? isBodyBlastJab
        ? Math.round(e.power * 1.62)
        : isHook
        ? Math.round(e.power * 1.6)
        : isStraight
        ? Math.round(e.power * 1.58)
        : isUppercutRight
        ? Math.round(e.power * 1.56)
        : e.attackKind === 'super_straight'
        ? Math.round(e.power * 1.5)
        : isBodyBlastCross
        ? Math.round(e.power * 1.38)
        : Math.round(
            e.power * (isUppercut ? 1.24 : isCross ? 1.08 : 0.92)
          )
      : isAlleyScrappy
      ? isStraight
        ? Math.round(e.power * 1.56)
        : isHook
        ? Math.round(e.power * 1.44)
        : isUppercut
        ? Math.round(e.power * 1.12)
        : isCross
        ? Math.round(e.power * 0.96)
        : Math.round(e.power * 0.84)
      : isRottweiler
      ? Math.max(12, Math.round(e.power * 1.38))
      : isAlleyDog
      ? Math.max(10, Math.round(e.power * 1.32))
      : isTheChamp && isUppercutRight
      ? Math.round(e.power * 2.45)
      : isTheChamp && isUppercutLeft
      ? Math.round(e.power * 1.48)
      : isTheChamp && isBodyBlastCross
      ? Math.round(e.power * 1.34)
      : isTheChamp && isBodyBlastJab
      ? Math.round(e.power * 1.08)
      : isUppercutRight
      ? Math.round(e.power * 1.55)
      : isUppercutLeft
      ? Math.round(e.power * 1.15)
      : isTheChamp && isCross
      ? Math.round(e.power * 1.18)
      : isTheChamp
      ? e.power
      : isBigG && isStraight
      ? Math.round(e.power * 1.68)
      : isBigG && isCross
      ? Math.round(e.power * 1.36)
      : isBigG && isHook
      ? Math.round(e.power * 1.3)
      : isStraight
      ? Math.round(e.power * 1.55)
      : isHook
      ? Math.round(e.power * 1.32)
      : e.power;

    // Setup probe jabs in a 3-4 jab sequence deal crisp lighter damage so they build tactical pressure for the big payoff shot
    if (
      e.attackKind === 'jab' &&
      ((e.jabSetupLeft ?? 0) > 0 || Boolean(e.jabSetupFinisher))
    ) {
      dmg = Math.max(3, Math.round(dmg * 0.48));
    }

    // In 2-on-1, BOTH the Barrel Roll and Shoulder Rush are BLOCKABLE so Under Dog can block them and counter the Front Twin!
    // Once only 1 Rush Twin remains (Solo Phase 2), his Unblockable Shoulder Rush shatters straight through Block!
    if (p.state === 'guard' && isSoloTwinUnblockableShoulder) {
      arcadeAudio.playHit(true);
      this.spawnImpactParticles(p.x + p.facing * 8, p.y, 32, '#ef4444', 14, 'spark');
      this.spawnImpactParticles(p.x + p.facing * 6, p.y, 28, '#facc15', 10, 'spark');
      this.spawnFloatingText(p.x, p.y, 58, 'GUARD CRUSH!!', '#ef4444');
    } else if (p.state === 'guard' && !isTwinAirJuggleCatch) {
      const parryWindow = this.time - this.guardStartTime <= 0.24;
      if (parryWindow) {
        arcadeAudio.playBlock();
        p.stamina = Math.min(p.maxStamina, p.stamina + 25);
        p.powerMeter = Math.min(100, p.powerMeter + 20);
        const parryRecovery = isHitman
          ? 0.36
          : isClownBoxer
          ? 0.56
          : isDragon
          ? 0.42
          : isTheChamp
          ? 0.34
          : 0.48;
        // Never switch the opponent into 'hit' damage/stagger frames when Under Dog only tapped block;
        // reset them to a clean off-balance recovery stance open for a real counter-punch instead.
        e.state = 'idle';
        e.attackKind = null;
        e.comboStep = 0;
        e.jabSetupLeft = 0;
        e.jabSetupFinisher = null;
        e.aiRetreatTimer = 0;
        e.flashTimer = 0;
        e.stateTimer = 0;
        e.parryRecoilTimer = parryRecovery;
        e.aiCooldown = Math.max(e.aiCooldown, parryRecovery);
        e.vx = -e.facing * (isHitman || isTheChamp || isDragon ? 28 : 45);
        this.spawnImpactParticles(p.x + p.facing * 8, p.y, 32, '#38bdf8', 9, 'spark');
        this.spawnFloatingText(p.x, p.y, 52, 'PARRY!', '#38bdf8');
        return;
      }
      if ((isPopMan && isStraight) || isGreatestFlurry) {
        // Blocked 5-hit flurry triggers 5 rapid impacts and pushes Under Dog back so Pop-Man holds distance!
        const blockedTotal = Math.max(5, Math.round(dmg * (isGreatestFlurry ? 0.26 : 0.24)));
        p.hp = Math.max(1, p.hp - blockedTotal);
        p.vx = e.facing * (isPopMan ? 76 : 52);
        arcadeAudio.playBlock();
        this.spawnImpactParticles(p.x + p.facing * 6, p.y, 28, '#fb923c', 6, 'spark');
        for (let k = 1; k <= 4; k++) {
          this.ghostMultiHits.push({
            delay: k * 0.042,
            facing: e.facing,
            damage: 0,
            blocked: true,
            isFinalHit: k === 4,
            totalDamage: blockedTotal,
            sparkColor: k === 4 ? '#fb923c' : '#facc15',
          });
        }
        this.spawnFloatingText(p.x, p.y, 48, `5x BLOCK! -${blockedTotal}`, '#cbd5e1');
        return;
      }
      if (isSweetFast) {
        // Blocked Fast 1-2 Combo triggers 3 rapid block impacts per hand!
        const blockedTotal = Math.max(3, Math.round(dmg * 0.2));
        p.hp = Math.max(1, p.hp - blockedTotal);
        p.vx = e.facing * 42;
        arcadeAudio.playBlock();
        this.spawnImpactParticles(p.x + p.facing * 6, p.y, 28, '#e0f2fe', 6, 'spark');
        for (let k = 1; k <= 2; k++) {
          this.ghostMultiHits.push({
            delay: k * 0.048,
            facing: e.facing,
            damage: 0,
            blocked: true,
            isFinalHit: k === 2,
            totalDamage: blockedTotal,
            sparkColor: k === 2 ? '#38bdf8' : '#e0f2fe',
          });
        }
        this.spawnFloatingText(p.x, p.y, 48, `3x BLOCK! -${blockedTotal}`, '#cbd5e1');
        return;
      }
      if (isSweetFinisher) {
        // Blocked Rapid Fiery Flurry (4 crisp rapid blocks) or Heavy KO Cross (4 heavy blocks)!
        const isHeavyFinishCross = isUppercutRight;
        const blockedTotal = Math.max(
          isHeavyFinishCross ? 5 : 3,
          Math.round(dmg * (isHeavyFinishCross ? 0.28 : 0.2))
        );
        p.hp = Math.max(1, p.hp - blockedTotal);
        p.vx = e.facing * (isHeavyFinishCross ? 112 : 52);
        arcadeAudio.playBlock();
        this.spawnImpactParticles(p.x + p.facing * 6, p.y, 28, '#f97316', isHeavyFinishCross ? 9 : 6, 'spark');
        for (let k = 1; k <= 3; k++) {
          this.ghostMultiHits.push({
            delay: k * (isHeavyFinishCross ? 0.052 : 0.042),
            facing: e.facing,
            damage: 0,
            blocked: true,
            isFinalHit: k === 3,
            totalDamage: blockedTotal,
            sparkColor: k === 3 ? '#ef4444' : '#f97316',
          });
        }
        this.spawnFloatingText(
          p.x,
          p.y,
          48,
          isHeavyFinishCross ? `4x HEAVY BLOCK! -${blockedTotal}` : `4x RAPID BLOCK! -${blockedTotal}`,
          '#fdba74'
        );
        return;
      }
      if (isGhost) {
        const isSlideJab = e.attackKind === 'jab';
        p.hp = Math.max(1, p.hp - 1);
        p.vx = e.facing * (isSlideJab ? 30 : 36);
        arcadeAudio.playBlock();
        this.spawnImpactParticles(p.x + p.facing * 6, p.y, 28, '#fde047', 5, 'spark');
        if (!isSlideJab) {
          // Automatic 3-hit punch triggers 3 rapid block impacts with light 1 HP chip!
          this.ghostMultiHits.push(
            { delay: 0.055, facing: e.facing, damage: 0, blocked: true, isFinalHit: false, totalDamage: 1 },
            { delay: 0.11, facing: e.facing, damage: 0, blocked: true, isFinalHit: true, totalDamage: 1 }
          );
          this.spawnFloatingText(p.x, p.y, 46, '3x BLOCK!', '#cbd5e1');
        } else {
          this.spawnFloatingText(p.x, p.y, 46, 'BLOCK!', '#cbd5e1');
        }
        return;
      }
      dmg = Math.max(
        2,
        Math.round(
          dmg *
            (isGypsy && isStraight
              ? 0.34
              : (isHitman && isHook) ||
                (isTheChamp && isUppercutRight) ||
                ((isBigG || isDragon) && isStraight)
              ? 0.28
              : 0.2)
        )
      );
      p.hp = Math.max(1, p.hp - dmg);
      p.vx =
        e.facing *
        (isGypsy && isStraight
          ? 168
          : isGypsy && isCross
          ? 92
          : isTheChamp && isUppercutRight
          ? 152
          : isHitman && isHook
          ? 135
          : isDragon && isStraight
          ? 125
          : isBigG
          ? isStraight
            ? 155
            : 105
          : 20);
      arcadeAudio.playBlock();
      this.spawnImpactParticles(
        p.x + p.facing * 6,
        p.y,
        28,
        isGypsy && isStraight
          ? '#fb923c'
          : isGypsy && isCross
          ? '#ffffff'
          : isTheChamp && isUppercutRight
          ? '#facc15'
          : isBigG && isStraight
          ? '#facc15'
          : '#cbd5e1',
        (isGypsy && (isStraight || isCross)) ||
        (isTheChamp && isUppercutRight) ||
        (isBigG && isStraight)
          ? 10
          : 5,
        'spark'
      );
      if (isTwinShoulderHit || isTwinTuckRollHit) {
        // Blocking the Barrel Roll or 2-on-1 Shoulder Rush recoils the twin and opens a crisp counter window!
        e.vx = -e.facing * (isTwinTuckRollHit ? 68 : 58);
        e.aiCooldown = Math.max(e.aiCooldown, isTwinTuckRollHit ? 0.56 : 0.6);
        this.spawnImpactParticles(p.x + p.facing * 6, p.y, 28, '#38bdf8', 8, 'spark');
        this.spawnFloatingText(
          p.x,
          p.y,
          50,
          isTwinTuckRollHit ? `BLOCKED ROLL! -${dmg}` : `BLOCKED RUSH! -${dmg}`,
          '#38bdf8'
        );
        return;
      }
      this.spawnFloatingText(p.x, p.y, 46, `-${dmg}`, '#cbd5e1');
      return;
    }

    // Under Dog's Iron Chin: absorbs 15% of clean incoming punch damage (scaling up to 22.5% with Lv 3 Iron Chin upgrade in Story Mode) & builds grit meter when eating leather!
    const playerHasStrongChin = this.hasStrongChin(p);
    const ironChinDmgMult = playerHasStrongChin
      ? Math.max(
          0.775,
          0.85 - (this.mode === 'STORY' ? this.upgradeLevels.health * 0.025 : 0)
        )
      : 1;
    if (playerHasStrongChin) {
      dmg = Math.max(1, Math.round(dmg * ironChinDmgMult));
      p.powerMeter = Math.min(100, p.powerMeter + (isHeavy ? 5 : 3));
    }

    if (isGhost) {
      const isChampDiff = this.difficulty === 'CHAMPION';
      const isSlideJab = e.attackKind === 'jab';

      if (isSlideJab) {
        // Slide-In Jab with smoky impact image — crisp snap, light damage!
        const baseJabDmg = isChampDiff ? 4 : 3;
        const jabDmg = playerHasStrongChin
          ? Math.max(2, Math.round(baseJabDmg * 0.85))
          : baseJabDmg;
        p.hp = Math.max(0, p.hp - jabDmg);
        p.flashTimer = 0.15;
        this.comboCount = 0;
        p.vx = e.facing * 52;
        this.spawnStrikeSpray(
          e.palette,
          p,
          e.facing,
          false,
          p.hp <= 0 || (p.dizzyTimer ?? 0) > 0,
          38
        );
        if (this.applyPlayerDizzyCheck(e.facing, 'SLIDE JAB KO!')) return;
        arcadeAudio.playHit(true);
        this.shakeTimer = 0.11;
        this.shakeMagnitude = 2.6;
        this.spawnImpactParticles(p.x, p.y, 34, '#e2e8f0', 7, 'dust');
        this.spawnImpactParticles(p.x, p.y, 34, '#facc15', 5, 'spark');

        if (p.hp <= 0) {
          p.state = 'knockdown';
          p.stateTimer = 1.15;
          p.z = 2;
          p.vz = 135;
          p.vx = e.facing * 95;
          arcadeAudio.playKnockdown();
          this.spawnFloatingText(p.x, p.y, 52, 'DOWN!', '#ef4444');
        } else {
          p.state = 'hit';
          p.stateTimer = 0.19;
          this.spawnFloatingText(p.x, p.y, 48, `SLIDE JAB -${jabDmg}`, '#e2e8f0');
        }
        return;
      }

      // Automatic 3-hit punch (transparent fists above & below): quick automatic 3 hits with 3 hit sounds & light damage!
      const hit1Dmg = isChampDiff ? 2 : 1;
      const hit2Dmg = 1;
      const hit3Dmg = 1;
      const totalBurstDmg = hit1Dmg + hit2Dmg + hit3Dmg;

      p.hp = Math.max(0, p.hp - hit1Dmg);
      p.flashTimer = 0.16;
      this.comboCount = 0;
      p.vx = e.facing * 58;
      this.spawnStrikeSpray(
        e.palette,
        p,
        e.facing,
        false,
        p.hp <= 0 || (p.dizzyTimer ?? 0) > 0,
        38
      );
      if (this.applyPlayerDizzyCheck(e.facing)) return;
      arcadeAudio.playHit(true);
      this.shakeTimer = 0.14;
      this.shakeMagnitude = 3.5;
      this.spawnImpactParticles(p.x, p.y, 34, '#facc15', 8, 'spark');
      this.spawnImpactParticles(p.x, p.y, 32, '#e0f2fe', 7, 'sweat');

      if (p.hp <= 0) {
        p.state = 'knockdown';
        p.stateTimer = 1.15;
        p.z = 2;
        p.vz = 135;
        p.vx = e.facing * 95;
        arcadeAudio.playKnockdown();
        this.spawnFloatingText(p.x, p.y, 52, 'DOWN!', '#ef4444');
        return;
      }

      p.state = 'hit';
      p.stateTimer = 0.2;
      // Schedule hit #2 and hit #3 automatically right behind hit #1 (3 rapid impacts + 3 hit sounds!)
      this.ghostMultiHits.push(
        {
          delay: 0.055,
          facing: e.facing,
          damage: hit2Dmg,
          blocked: false,
          isFinalHit: false,
          totalDamage: totalBurstDmg,
        },
        {
          delay: 0.11,
          facing: e.facing,
          damage: hit3Dmg,
          blocked: false,
          isFinalHit: true,
          totalDamage: totalBurstDmg,
        }
      );
      return;
    }

    if (isPopMan && isStraight) {
      // Pop-Man Special Move: "Punch-Pop" — 5 rapid hits + 5 quick hit sounds!
      // Opening bursts in a Rapid-Fire Pop chain shove Under Dog back to Pop Punch distance without instant knockdown
      // so Pop-Man can aggressively chain follow-up Pop Punches; the finishing Pop Punch knocks Under Dog down!
      const isRapidChainLead = e.comboStep >= 10;
      const rawPopTotal = Math.max(
        8,
        Math.round(e.power * (isRapidChainLead ? 1.02 : 1.54))
      );
      const totalPowerDmg = playerHasStrongChin
        ? Math.max(6, Math.round(rawPopTotal * ironChinDmgMult))
        : rawPopTotal;
      const basePerHit = Math.floor(totalPowerDmg / 5);
      const remainder = totalPowerDmg - basePerHit * 5;
      const hitDmgs = [
        basePerHit,
        basePerHit,
        basePerHit,
        basePerHit + (remainder >= 2 ? 1 : 0),
        basePerHit + Math.max(0, remainder - (remainder >= 2 ? 1 : 0)),
      ];

      p.hp = Math.max(0, p.hp - hitDmgs[0]);
      p.flashTimer = 0.16;
      this.comboCount = 0;
      p.vx = e.facing * (isRapidChainLead ? 88 : 54);
      this.spawnStrikeSpray(
        e.palette,
        p,
        e.facing,
        true,
        p.hp <= 0 || (p.dizzyTimer ?? 0) > 0,
        38
      );
      if (this.applyPlayerDizzyCheck(e.facing, 'PUNCH-POP KO!', '#fb923c')) return;
      arcadeAudio.playHit(false);
      this.shakeTimer = 0.12;
      this.shakeMagnitude = 2.8;
      this.spawnImpactParticles(p.x, p.y, 34, '#fb923c', 6, 'spark');
      this.spawnImpactParticles(p.x, p.y, 32, '#38bdf8', 4, 'spark');

      if (p.hp <= 0) {
        p.state = 'knockdown';
        p.stateTimer = 1.15;
        p.z = 2;
        p.vz = 150;
        p.vx = e.facing * 115;
        arcadeAudio.playKnockdown();
        this.spawnFloatingText(p.x, p.y, 54, 'PUNCH-POP KO!', '#fb923c');
        return;
      }

      p.state = 'hit';
      p.stateTimer = 0.24;
      for (let k = 1; k <= 4; k++) {
        this.ghostMultiHits.push({
          delay: k * 0.045,
          facing: e.facing,
          damage: hitDmgs[k],
          blocked: false,
          isFinalHit: k === 4,
          totalDamage: totalPowerDmg,
          label: isRapidChainLead
            ? `RAPID POP! -${totalPowerDmg}`
            : `PUNCH-POP! -${totalPowerDmg}`,
          knockdownOnFinal: !isRapidChainLead,
          heavySound: k === 4,
          sparkColor: k % 2 === 0 ? '#fb923c' : '#38bdf8',
        });
      }
      return;
    }

    if (isGreatestFlurry) {
      // The Greatest's rapid 5-Hit Bee-Sting Shuffle Punch (crisp rapid stings when chaining 2-3x into The Greatest Right Cross!)
      const rawStingTotal = Math.max(
        10,
        Math.round(e.power * (e.greatestFinisherQueued ? 0.96 : 1.68))
      );
      const totalMidDmg = playerHasStrongChin
        ? Math.max(12, Math.round(rawStingTotal * ironChinDmgMult))
        : rawStingTotal;
      const basePerHit = Math.floor(totalMidDmg / 5);
      const remainder = totalMidDmg - basePerHit * 5;
      const hitDmgs = [
        basePerHit,
        basePerHit,
        basePerHit + (remainder >= 3 ? 1 : 0),
        basePerHit + (remainder >= 2 ? 1 : 0),
        basePerHit + Math.max(0, remainder - (remainder >= 3 ? 2 : remainder >= 2 ? 1 : 0)),
      ];

      p.hp = Math.max(0, p.hp - hitDmgs[0]);
      p.flashTimer = 0.18;
      this.comboCount = 0;
      p.vx = e.facing * 52;
      this.spawnStrikeSpray(
        e.palette,
        p,
        e.facing,
        true,
        p.hp <= 0 || (p.dizzyTimer ?? 0) > 0,
        38
      );
      if (this.applyPlayerDizzyCheck(e.facing, 'BEE STING KO!', '#facc15')) return;
      arcadeAudio.playHit(true);
      this.shakeTimer = 0.16;
      this.shakeMagnitude = 3.8;
      this.spawnImpactParticles(p.x, p.y, 34, '#e0f2fe', 5, 'sweat');
      this.spawnImpactParticles(p.x, p.y, 34, '#fb923c', 9, 'spark');
      this.spawnImpactParticles(p.x, p.y, 32, '#facc15', 7, 'spark');

      if (p.hp <= 0) {
        p.state = 'knockdown';
        p.stateTimer = 1.15;
        p.z = 2;
        p.vz = 155;
        p.vx = e.facing * 125;
        arcadeAudio.playKnockdown();
        this.spawnFloatingText(p.x, p.y, 54, 'BEE STING KO!', '#facc15');
        return;
      }

      p.state = 'hit';
      p.stateTimer = 0.28;
      for (let k = 1; k <= 4; k++) {
        this.ghostMultiHits.push({
          delay: k * 0.042,
          facing: e.facing,
          damage: hitDmgs[k],
          blocked: false,
          isFinalHit: k === 4,
          totalDamage: totalMidDmg,
          label: `BEE STING! -${totalMidDmg}`,
          knockdownOnFinal: false,
          heavySound: k >= 2,
          sparkColor: k % 2 === 0 ? '#fb923c' : '#facc15',
        });
      }
      return;
    }

    if (isSweetFast) {
      // Sweet Science Fast 1-2 Combo: 3 rapid hits with 3 distinct audible impact sounds per hand!
      const totalFastDmg = Math.max(6, dmg);
      const basePerHit = Math.floor(totalFastDmg / 3);
      const rem = totalFastDmg - basePerHit * 3;
      const hitDmgs = [basePerHit, basePerHit + (rem >= 2 ? 1 : 0), basePerHit + (rem >= 1 ? 1 : 0)];

      p.hp = Math.max(0, p.hp - hitDmgs[0]);
      p.flashTimer = 0.14;
      this.comboCount = 0;
      p.vx = e.facing * 32;
      this.spawnStrikeSpray(
        e.palette,
        p,
        e.facing,
        false,
        p.hp <= 0 || (p.dizzyTimer ?? 0) > 0,
        38
      );
      if (this.applyPlayerDizzyCheck(e.facing, 'FAST 1-2 KO!', '#38bdf8')) return;
      arcadeAudio.playHit(false);
      this.shakeTimer = 0.1;
      this.shakeMagnitude = 2.4;
      this.spawnImpactParticles(p.x, p.y, 34, '#e0f2fe', 6, 'spark');
      this.spawnImpactParticles(p.x, p.y, 32, '#38bdf8', 4, 'spark');

      if (p.hp <= 0) {
        p.state = 'knockdown';
        p.stateTimer = 1.15;
        p.z = 2;
        p.vz = 140;
        p.vx = e.facing * 105;
        arcadeAudio.playKnockdown();
        this.spawnFloatingText(p.x, p.y, 54, 'FAST 1-2 KO!', '#38bdf8');
        return;
      }

      p.state = 'hit';
      p.stateTimer = 0.24;
      const label = isBodyBlastCross
        ? `3x FAST CROSS! -${totalFastDmg}`
        : `3x FAST JAB! -${totalFastDmg}`;
      for (let k = 1; k <= 2; k++) {
        this.ghostMultiHits.push({
          delay: k * 0.048,
          facing: e.facing,
          damage: hitDmgs[k],
          blocked: false,
          isFinalHit: k === 2,
          totalDamage: totalFastDmg,
          label,
          knockdownOnFinal: false,
          heavySound: false,
          sparkColor: k === 2 ? '#facc15' : '#38bdf8',
        });
      }
      return;
    }

    if (isSweetFinisher) {
      // Sweet Science Rapid Fiery Flurry (uppercut_left: 4 rapid speed hits, no knockdown)
      // or KO Finisher Fiery Cross (uppercut_right: 4 heavy knockdown hits)!
      const isHeavyFinishCross = isUppercutRight;
      const totalFlurryDmg = Math.max(isHeavyFinishCross ? 12 : 5, dmg);
      const basePerHit = Math.floor(totalFlurryDmg / 4);
      const rem = totalFlurryDmg - basePerHit * 4;
      const hitDmgs = [
        basePerHit,
        basePerHit + (rem >= 3 ? 1 : 0),
        basePerHit + (rem >= 2 ? 1 : 0),
        basePerHit + (rem >= 1 ? 1 : 0),
      ];

      p.hp = Math.max(0, p.hp - hitDmgs[0]);
      p.flashTimer = isHeavyFinishCross ? 0.18 : 0.12;
      this.comboCount = 0;
      p.vx = e.facing * (isHeavyFinishCross ? 58 : 26);
      this.spawnStrikeSpray(
        e.palette,
        p,
        e.facing,
        isHeavyFinishCross,
        p.hp <= 0 || (p.dizzyTimer ?? 0) > 0,
        38
      );
      if (this.applyPlayerDizzyCheck(e.facing, 'SWEET SCIENCE KO!', '#f97316')) return;
      arcadeAudio.playHit(isHeavyFinishCross);
      this.shakeTimer = isHeavyFinishCross ? 0.16 : 0.09;
      this.shakeMagnitude = isHeavyFinishCross ? 4.2 : 2.2;
      this.spawnImpactParticles(p.x, p.y, 34, '#f97316', isHeavyFinishCross ? 9 : 6, 'spark');
      this.spawnImpactParticles(p.x, p.y, 32, '#fde047', isHeavyFinishCross ? 6 : 4, 'spark');

      if (p.hp <= 0) {
        p.state = 'knockdown';
        p.stateTimer = 1.25;
        p.z = 4;
        p.vz = 175;
        p.vx = e.facing * 145;
        arcadeAudio.playKnockdown();
        this.spawnFloatingText(p.x, p.y, 56, 'SWEET SCIENCE KO!', '#f97316');
        return;
      }

      p.state = 'hit';
      p.stateTimer = isHeavyFinishCross ? 0.28 : 0.19;
      const label = isHeavyFinishCross
        ? `4x KO CROSS! -${totalFlurryDmg}`
        : `4x RAPID FLURRY! -${totalFlurryDmg}`;
      for (let k = 1; k <= 3; k++) {
        this.ghostMultiHits.push({
          delay: k * (isHeavyFinishCross ? 0.052 : 0.036),
          facing: e.facing,
          damage: hitDmgs[k],
          blocked: false,
          isFinalHit: k === 3,
          totalDamage: totalFlurryDmg,
          label,
          knockdownOnFinal: isHeavyFinishCross,
          heavySound: isHeavyFinishCross || k === 3,
          sparkColor: k === 3 ? '#ef4444' : k % 2 === 0 ? '#fde047' : '#f97316',
        });
      }
      return;
    }

    p.hp = Math.max(0, p.hp - dmg);
    p.flashTimer = 0.16;
    this.comboCount = 0;
    if (isGypsy) {
      // After getting good punches off, Gypsy King struts away at mid-speed raising one fist in celebration,
      // keeping distance from Under Dog and setting up a sudden rushing-in Power Shot!
      const isGoodPunch = isStraight || isCross || isHook || isUppercut;
      if (isGoodPunch && p.hp > 0) {
        const celebDur =
          this.difficulty === 'CHAMPION'
            ? 1.2
            : this.difficulty === 'CONTENDER'
            ? 1.35
            : 1.5;
        e.gypsyCelebrateTimer = Math.max(e.gypsyCelebrateTimer ?? 0, celebDur);
        e.aiRetreatTimer = Math.max(e.aiRetreatTimer, celebDur);
        e.gypsyTrapReady = true;
        e.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
        if (!isHook && Math.random() < 0.72) {
          const taunts = ['THE KING!', 'TOO EASY!', 'HAHA!', 'CANT TOUCH ME!'];
          this.spawnFloatingText(
            e.x,
            e.y,
            60,
            taunts[Math.floor(Math.random() * taunts.length)],
            '#fde047'
          );
        }
      }
    } else if (isHitman) {
      // Tag Under Dog and immediately dart back out in his signature in-and-out rhythm
      e.aiRetreatTimer = Math.max(
        e.aiRetreatTimer,
        this.difficulty === 'CHAMPION'
          ? 0.5
          : this.difficulty === 'CONTENDER'
          ? 0.58
          : 0.66
      );
    } else if (isDragon) {
      // Careful boxer: lands a crisp shot and steps back cleanly out of counter range
      e.aiRetreatTimer = Math.max(
        e.aiRetreatTimer,
        this.difficulty === 'CHAMPION'
          ? 0.58
          : this.difficulty === 'CONTENDER'
          ? 0.68
          : 0.78
      );
    } else if (isClownBoxer) {
      // Tag Under Dog and immediately trigger his fast stick-and-move retreat!
      e.aiRetreatTimer =
        this.difficulty === 'CHAMPION'
          ? 0.92
          : this.difficulty === 'CONTENDER'
          ? 1.05
          : 1.18;
    }

    this.spawnStrikeSpray(
      e.palette,
      p,
      e.facing,
      isHeavy || isUppercutLeft || isBigG || (isGypsy && (isCross || isHook)),
      p.hp <= 0 || isHeavy || (p.dizzyTimer ?? 0) > 0,
      isHitman && isHook ? 26 : 38
    );

    if (isTwinAirJuggleCatch) {
      // Signature Rush Twins Tag-Team Finisher: Mid-Air Shoulder Rush catches Under Dog before he lands!
      this.twinAirJuggleTimer = 0;
      p.state = 'knockdown';
      p.attackKind = null;
      p.comboStep = 0;
      p.stateTimer = p.hp <= 0 ? 1.25 : 1.05;
      p.vz = Math.max(p.vz, 132);
      p.vx = e.facing * 235;
      this.hitstopTimer = Math.max(this.hitstopTimer, 0.08);
      arcadeAudio.playKnockdown();
      this.shakeTimer = 0.38;
      this.shakeMagnitude = 5.8;
      this.spawnImpactParticles(p.x, p.y, Math.max(30, p.z + 24), '#facc15', 22, 'spark');
      this.spawnImpactParticles(p.x, p.y, Math.max(26, p.z + 20), '#ef4444', 16, 'spark');
      this.spawnImpactParticles(p.x, p.y, Math.max(28, p.z + 22), '#ffffff', 10, 'spark');
      this.spawnFloatingText(
        p.x,
        p.y,
        Math.max(58, p.z + 44),
        p.hp <= 0 ? 'ALLEY-OOP K.O.!!' : `TWIN ALLEY-OOP!! -${dmg}`,
        '#facc15'
      );
      this.applyPlayerDizzyCheck(e.facing, 'ALLEY-OOP K.O.!!');
      return;
    }

    if (this.applyPlayerDizzyCheck(e.facing)) return;

    // Signature Barrel Roll Launch -> Mid-Air Shoulder Rush Alley-Oop when both Rush Twins are standing!
    if (isTwinTuckRollHit && p.hp > 0) {
      const frontPartner = this.enemies.find(
        (other) =>
          other.id !== e.id &&
          other.palette === 'twin_guard' &&
          other.hp > 0 &&
          other.state !== 'knockdown'
      );
      if (frontPartner) {
        p.state = 'knockdown';
        p.attackKind = null;
        p.comboStep = 0;
        p.stateTimer = 1.48;
        p.z = 8;
        p.vz = 282;
        p.vx = e.facing * 52;
        p.invulnTimer = 0;
        this.twinAirJuggleTimer = 1.16;
        arcadeAudio.playKnockdown();
        this.shakeTimer = 0.24;
        this.shakeMagnitude = 4.2;
        this.spawnImpactParticles(p.x, p.y, 26, '#fb7185', 14, 'spark');
        this.spawnImpactParticles(p.x, p.y, 12, '#f8fafc', 10, 'dust');
        this.spawnFloatingText(p.x, p.y, 58, `LAUNCHED!! -${dmg}`, '#fb7185');

        // Front Twin immediately snaps into the high-speed Alley-Oop Shoulder Rush to slam Under Dog mid-air!
        frontPartner.facing = p.x >= frontPartner.x ? 1 : -1;
        frontPartner.state = 'attack';
        frontPartner.attackKind = 'straight';
        frontPartner.comboStep = 7;
        frontPartner.animTimer = 0;
        frontPartner.hasHitThisSwing = false;
        frontPartner.stateTimer = 0.96;
        frontPartner.aiCooldown = 0;
        frontPartner.vx = frontPartner.facing * 125;
        arcadeAudio.playWhoosh();
        this.spawnImpactParticles(frontPartner.x, frontPartner.y, 26, '#facc15', 12, 'spark');
        this.spawnFloatingText(frontPartner.x, frontPartner.y, 58, 'AIR SHOULDER!!', '#facc15');
        return;
      }
    }

    if (p.hp <= 0 || isHeavy) {
      // Under Dog's Iron Chin Grit: while healthy (>22% HP) and off cooldown, Under Dog eats a heavy bomb
      // right on his feet instead of folding to the canvas, firing him up with bonus Power Meter!
      // (Rush Twins Tuck & Roll and Shoulder Rush always bowl Under Dog off his feet, bypassing Iron Chin stand-up!)
      const ironChinAteHeavy = Boolean(
        playerHasStrongChin &&
          p.hp > 0 &&
          isHeavy &&
          !isTwinTuckRollHit &&
          !isTwinShoulderHit &&
          p.hp > Math.round(p.maxHp * 0.22) &&
          (p.ironChinCooldown ?? 0) <= 0
      );
      if (ironChinAteHeavy) {
        p.ironChinCooldown = 4.5;
        p.state = 'hit';
        p.stateTimer = 0.24;
        p.vx = e.facing * 56;
        p.powerMeter = Math.min(100, p.powerMeter + 8);
        arcadeAudio.playHit(true);
        this.shakeTimer = 0.16;
        this.shakeMagnitude = 3.0;
        this.spawnImpactParticles(p.x, p.y, 36, '#fbbf24', 14, 'spark');
        this.spawnImpactParticles(p.x, p.y, 34, '#ffffff', 9, 'spark');
        this.spawnFloatingText(p.x, p.y, 54, `IRON CHIN! -${dmg}`, '#fbbf24');
        return;
      }
      const isChampKoHit = isTheChamp && isUppercutRight;
      const isGypsyBoomHit = isGypsy && isStraight;
      const isSweetHookCounter = isSweetScience && isHook;
      const isGreatestPowerJab = isGreatestSlideJab;
      const isGreatestCrossHit = isGreatestRightCross;
      const chinKdMult = playerHasStrongChin && p.hp > 0 ? 0.86 : 1;
      p.state = 'knockdown';
      p.stateTimer = p.hp <= 0 ? 1.15 : playerHasStrongChin ? 0.52 : 0.65;
      p.z = 2;
      p.vz = Math.round(
        (isGypsyBoomHit
          ? 186
          : isChampKoHit
          ? 176
          : isWhiteTigerClawHit
          ? 174
          : isGreatestCrossHit
          ? 172
          : isGreatestPowerJab
          ? 166
          : isSweetHookCounter
          ? 162
          : isUppercutRight
          ? 155
          : isHitman && isHook
          ? 152
          : isTwinShoulderHit
          ? 152
          : (isBigG || isDragon) && isStraight
          ? 148
          : 130) * chinKdMult
      );
      p.vx = Math.round(
        e.facing *
          (isGypsyBoomHit
            ? 205
            : isGreatestCrossHit
            ? 180
            : isChampKoHit || isWhiteTigerClawHit
            ? 172
            : isGreatestPowerJab
            ? 170
            : isBigG && isStraight
            ? 165
            : isSweetHookCounter
            ? 164
            : isHitman && isHook
            ? 156
            : isTwinShoulderHit
            ? 156
            : isDragon && isStraight
            ? 148
            : isUppercutRight || isStraight
            ? 105
            : 80) *
          chinKdMult
      );
      arcadeAudio.playKnockdown();
      this.shakeTimer =
        isGypsyBoomHit
          ? 0.38
          : isChampKoHit || isWhiteTigerClawHit || isGreatestCrossHit
          ? 0.34
          : isGreatestPowerJab
          ? 0.32
          : isSweetHookCounter
          ? 0.3
          : isUppercutRight || isStraight || (isHitman && isHook)
          ? 0.28
          : 0.2;
      this.shakeMagnitude =
        isGypsyBoomHit
          ? 6.0
          : isChampKoHit || isWhiteTigerClawHit
          ? 5.4
          : isGreatestCrossHit
          ? 5.3
          : isGreatestPowerJab
          ? 5.0
          : isSweetHookCounter
          ? 4.8
          : isHitman && isHook
          ? 4.6
          : (isBigG || isDragon) && isStraight
          ? 4.4
          : isUppercutRight || isStraight
          ? 4.2
          : 3.5;
      if (!isTheChamp) {
        this.spawnImpactParticles(p.x, p.y, 34, '#e0f2fe', 12, 'sweat');
      }
      if (isGypsyBoomHit) {
        // Massive devastating fiery exploding shockwave on Gypsy King's Stage 2 blast!
        this.spawnImpactParticles(p.x, p.y, 30, '#fb923c', 26, 'spark');
        this.spawnImpactParticles(p.x, p.y, 34, '#facc15', 18, 'spark');
        this.spawnImpactParticles(p.x, p.y, 32, '#fef08a', 14, 'spark');
      } else if (isGreatestCrossHit) {
        // Blazing gold & electric-blue lightning explosion matching The Greatest's Right Cross sprite!
        this.spawnImpactParticles(p.x, p.y, 32, '#facc15', 24, 'spark');
        this.spawnImpactParticles(p.x, p.y, 34, '#38bdf8', 18, 'spark');
        this.spawnImpactParticles(p.x, p.y, 30, '#ffffff', 14, 'spark');
      } else if (isGreatestPowerJab) {
        // Blazing orange & gold Starburst Sting knockdown explosion!
        this.spawnImpactParticles(p.x, p.y, 32, '#f97316', 22, 'spark');
        this.spawnImpactParticles(p.x, p.y, 34, '#facc15', 16, 'spark');
        this.spawnImpactParticles(p.x, p.y, 30, '#ffffff', 12, 'spark');
      } else if (isWhiteTigerClawHit) {
        // Explosive slashing white/ice claw burst for White Tiger's Tiger Claw Finishing Attack!
        this.spawnImpactParticles(p.x, p.y, 34, '#ffffff', 22, 'spark');
        this.spawnImpactParticles(p.x, p.y, 30, '#38bdf8', 14, 'spark');
        this.spawnImpactParticles(p.x, p.y, 32, '#fde047', 10, 'spark');
      } else if (isChampKoHit) {
        this.spawnImpactParticles(p.x, p.y, 32, '#facc15', 22, 'spark');
        this.spawnImpactParticles(p.x, p.y, 34, '#fef9c3', 12, 'spark');
      } else if (isSweetHookCounter) {
        // Wide white-and-gold starburst burst matching Sweet Science's Sweeping Power Hook!
        this.spawnImpactParticles(p.x, p.y, 32, '#ffffff', 16, 'spark');
        this.spawnImpactParticles(p.x, p.y, 30, '#facc15', 16, 'spark');
        this.spawnImpactParticles(p.x, p.y, 34, '#c084fc', 10, 'spark');
      } else if (isGypsy && isCross) {
        this.spawnImpactParticles(p.x, p.y, 32, '#ffffff', 16, 'spark');
      } else if (isPopMan && (isCross || isUppercut)) {
        // Dramatic explosive starburst impact burst for Pop-Man's short explosive counter punches!
        this.spawnImpactParticles(p.x, p.y, 32, '#ffffff', 16, 'spark');
        this.spawnImpactParticles(p.x, p.y, 30, '#fb923c', 20, 'spark');
        this.spawnImpactParticles(p.x, p.y, 34, '#facc15', 14, 'spark');
        this.spawnImpactParticles(p.x, p.y, 28, '#38bdf8', 12, 'spark');
      } else if (isTheChamp || isHitman || isBigG || isDragon || isWhiteTiger) {
        this.spawnImpactParticles(
          p.x,
          p.y,
          isHitman && isHook ? 22 : 32,
          isHitman && isHook ? '#fb923c' : '#facc15',
          12,
          'spark'
        );
      }
      this.spawnFloatingText(
        p.x,
        p.y,
        52,
        p.hp <= 0
          ? isChampKoHit
            ? 'CHAMP K.O.!!'
            : isWhiteTigerClawHit
            ? 'TIGER CLAW K.O.!!'
            : isGypsyBoomHit
            ? 'GYPSY K.O.!!'
            : isGreatestCrossHit
            ? 'GREATEST K.O.!!'
            : isGreatestPowerJab
            ? 'STARBURST K.O.!!'
            : isSweetHookCounter
            ? 'SWEET HOOK K.O.!!'
            : isPopMan && (isCross || isUppercut)
            ? 'EXPLOSIVE K.O.!!'
            : 'DOWN!'
          : isWhiteTigerClawHit
          ? `TIGER CLAW -${dmg}!`
          : isWhiteTiger && isStraight
          ? `TIGER POUNCE -${dmg}!`
          : isGreatestCrossHit
          ? `GREATEST CROSS! -${dmg}`
          : isGreatestPowerJab
          ? `STARBURST! -${dmg}`
          : isGypsyBoomHit
          ? `GYPSY BOOM -${dmg}!`
          : isSweetHookCounter
          ? `HOOK COUNTER -${dmg}!`
          : isHitman && isHook
          ? `BODY SHOT -${dmg}!`
          : isPopMan && (isCross || isUppercut)
          ? `EXPLOSIVE -${dmg}!`
          : isChampKoHit
          ? `CHAMP KO -${dmg}!`
          : isDragon && isUppercutRight
          ? `DRAGON UPPERCUT -${dmg}!`
          : isUppercutRight
          ? `UPPERCUT -${dmg}!`
          : isDragon && isStraight
          ? `DRAGON STRAIGHT -${dmg}!`
          : isBigG && isStraight
          ? `CLUBBED -${dmg}!`
          : `-${dmg}`,
        isWhiteTigerClawHit
          ? '#f8fafc'
          : isChampKoHit || isSweetHookCounter
          ? '#facc15'
          : isGypsyBoomHit ||
            (isHitman && isHook) ||
            (isPopMan && (isCross || isUppercut))
          ? '#fb923c'
          : '#ef4444'
      );
    } else {
      const isGypsyCounterHit = isGypsy && isCross;
      const isGypsyOverhandHit = isGypsy && isHook;
      const isStoneSlideHit = isStone && (isBodyBlastJab || isBodyBlastCross);
      p.state = 'hit';
      p.stateTimer = isGypsyOverhandHit
        ? 0.34
        : isStoneSlideHit
        ? isBodyBlastCross
          ? 0.32
          : 0.28
        : isBigG
        ? 0.28
        : isGypsyCounterHit || isUppercutLeft
        ? 0.26
        : 0.22;
      if (isGypsyCounterHit) {
        // Blistering white impact effect on Gypsy King's Countering Straight Cross Right!
        p.vx = e.facing * 118;
        arcadeAudio.playHit(true);
        this.shakeTimer = 0.16;
        this.shakeMagnitude = 3.2;
        this.spawnImpactParticles(p.x, p.y, 34, '#ffffff', 14, 'spark');
        this.spawnImpactParticles(p.x, p.y, 32, '#e0f2fe', 8, 'spark');
      } else if (isGypsyOverhandHit) {
        // Stuns Underdog cleanly right in range so Gypsy King's Stage 2 Devastating Blast lands flush!
        p.vx = e.facing * 20;
        arcadeAudio.playHit(true);
        this.shakeTimer = 0.14;
        this.shakeMagnitude = 2.6;
        this.spawnImpactParticles(p.x, p.y, 36, '#f8fafc', 10, 'spark');
      } else if (isStoneSlideHit) {
        // Hard-hitting fiery 2-hit sliding combo: big impact & stagger right in close so Stone Hands can hunt the KO!
        p.vx = e.facing * (isBodyBlastCross ? 22 : 16);
        arcadeAudio.playHit(true);
        this.shakeTimer = isBodyBlastCross ? 0.18 : 0.14;
        this.shakeMagnitude = isBodyBlastCross ? 3.8 : 2.9;
        this.spawnImpactParticles(p.x, p.y, isBodyBlastCross ? 24 : 36, '#fb923c', isBodyBlastCross ? 16 : 12, 'spark');
        this.spawnImpactParticles(p.x, p.y, isBodyBlastCross ? 26 : 34, '#facc15', isBodyBlastCross ? 12 : 8, 'spark');
      } else if (isTheChamp && (isBodyBlastJab || isBodyBlastCross)) {
        // Close-range digging body shots: sap stamina & keep Under Dog right in the pocket
        p.vx = e.facing * (isBodyBlastCross ? 42 : 24);
        p.stamina = Math.max(0, p.stamina - (isBodyBlastCross ? 10 : 6));
        arcadeAudio.playHit(isBodyBlastCross);
        this.shakeTimer = isBodyBlastCross ? 0.14 : 0.1;
        this.shakeMagnitude = isBodyBlastCross ? 2.5 : 1.9;
        this.spawnImpactParticles(p.x, p.y, 20, '#facc15', isBodyBlastCross ? 10 : 7, 'spark');
      } else if (isUppercutLeft) {
        p.vx = e.facing * (isTheChamp ? 54 : 28);
        arcadeAudio.playHit(true);
        this.shakeTimer = 0.14;
        this.shakeMagnitude = isTheChamp ? 2.6 : 2.2;
        this.spawnImpactParticles(p.x, p.y, 34, '#facc15', 11, 'spark');
      } else {
        p.vx = e.facing * (isBigG ? 155 : 40);
        arcadeAudio.playHit(isBigG);
        this.shakeTimer = isBigG ? 0.14 : 0.08;
        this.shakeMagnitude = isBigG ? 2.4 : 1.6;
      }
      if (playerHasStrongChin) {
        p.stateTimer = Number((p.stateTimer * 0.78).toFixed(2));
        p.vx = Math.round(p.vx * 0.78);
      }
      if (!isTheChamp) {
        this.spawnImpactParticles(p.x, p.y, 34, '#e0f2fe', isBigG || isStoneSlideHit ? 10 : 7, 'sweat');
      } else {
        this.spawnImpactParticles(p.x, p.y, 34, '#facc15', 8, 'spark');
      }
      this.spawnFloatingText(
        p.x,
        p.y,
        48,
        isGypsyCounterHit
          ? `COUNTER CROSS -${dmg}!`
          : isGypsyOverhandHit
          ? `OVERHAND -${dmg}!`
          : isStoneSlideHit
          ? isBodyBlastCross
            ? `STONE GUT SMASH -${dmg}!`
            : `STONE UPPERCUT -${dmg}!`
          : `-${dmg}`,
        isGypsyCounterHit
          ? '#f8fafc'
          : isStoneSlideHit
          ? isBodyBlastCross
            ? '#facc15'
            : '#fb923c'
          : isGypsyOverhandHit || isUppercutLeft
          ? '#facc15'
          : isBigG
          ? '#fb923c'
          : '#f87171'
      );
    }
  }

  private updateGhostMultiHits(dt: number): void {
    if (this.ghostMultiHits.length === 0) return;
    const p = this.player;
    for (let i = this.ghostMultiHits.length - 1; i >= 0; i--) {
      const h = this.ghostMultiHits[i];
      h.delay -= dt;
      if (h.delay > 0) continue;
      this.ghostMultiHits.splice(i, 1);

      if (p.state === 'knockdown' || p.state === 'victory') continue;
      if (this.isHeroSmokeDucking()) {
        arcadeAudio.playWhoosh();
        this.spawnImpactParticles(p.x, p.y, 18, '#e2e8f0', 4, 'dust');
        continue;
      }

      if (h.blocked) {
        arcadeAudio.playBlock();
        p.vx = h.facing * 24;
        this.spawnImpactParticles(
          p.x + p.facing * 6,
          p.y,
          28,
          h.sparkColor ?? '#fde047',
          4,
          'spark'
        );
        continue;
      }

      p.hp = Math.max(0, p.hp - h.damage);
      p.flashTimer = 0.14;
      p.vx = h.facing * (h.isFinalHit ? (h.knockdownOnFinal ? 108 : 74) : 44);
      if (h.isFinalHit || p.hp <= 0 || (p.dizzyTimer ?? 0) > 0) {
        this.spawnStrikeSpray(
          'ghost',
          p,
          h.facing,
          Boolean(h.heavySound || h.knockdownOnFinal),
          p.hp <= 0 || Boolean(h.isFinalHit && h.knockdownOnFinal) || (p.dizzyTimer ?? 0) > 0,
          36
        );
      }
      if (this.applyPlayerDizzyCheck(h.facing)) continue;
      arcadeAudio.playHit(h.heavySound ?? true);
      this.shakeTimer = h.isFinalHit ? (h.knockdownOnFinal ? 0.2 : 0.14) : 0.1;
      this.shakeMagnitude = h.isFinalHit ? (h.knockdownOnFinal ? 5.2 : 3.8) : 2.8;
      this.spawnImpactParticles(p.x, p.y, 34, h.sparkColor ?? '#facc15', h.isFinalHit ? 10 : 6, 'spark');
      this.spawnImpactParticles(p.x, p.y, 30, '#e0f2fe', 5, 'sweat');

      if (p.hp <= 0) {
        p.state = 'knockdown';
        p.stateTimer = 1.15;
        p.z = 2;
        p.vz = 148;
        p.vx = h.facing * 110;
        arcadeAudio.playKnockdown();
        this.spawnFloatingText(p.x, p.y, 52, 'DOWN!', '#ef4444');
      } else if (h.isFinalHit && h.knockdownOnFinal) {
        if (
          this.hasStrongChin(p) &&
          p.hp > Math.round(p.maxHp * 0.22) &&
          (p.ironChinCooldown ?? 0) <= 0
        ) {
          p.ironChinCooldown = 4.5;
          p.state = 'hit';
          p.stateTimer = 0.22;
          p.vx = h.facing * 56;
          p.powerMeter = Math.min(100, p.powerMeter + 6);
          arcadeAudio.playHit(true);
          this.spawnImpactParticles(p.x, p.y, 36, '#fbbf24', 14, 'spark');
          this.spawnImpactParticles(p.x, p.y, 34, '#ffffff', 8, 'spark');
          this.spawnFloatingText(
            p.x,
            p.y,
            54,
            `IRON CHIN! -${h.totalDamage}`,
            '#fbbf24'
          );
        } else {
          p.state = 'knockdown';
          p.stateTimer = this.hasStrongChin(p) ? 0.72 : 0.9;
          p.z = 2;
          p.vz = this.hasStrongChin(p) ? 116 : 135;
          p.vx = h.facing * (this.hasStrongChin(p) ? 98 : 115);
          p.invulnTimer = 0.45;
          arcadeAudio.playKnockdown();
          this.spawnFloatingText(
            p.x,
            p.y,
            54,
            h.label ?? `PUNCH-POP! -${h.totalDamage}`,
            '#fb923c'
          );
        }
      } else {
        p.state = 'hit';
        p.stateTimer = Math.max(p.stateTimer, this.hasStrongChin(p) ? 0.14 : 0.18);
        if (h.isFinalHit) {
          this.spawnFloatingText(
            p.x,
            p.y,
            50,
            h.label ?? `3-HIT! -${h.totalDamage}`,
            '#facc15'
          );
        }
      }
    }
  }

  private updateHeroMultiHits(dt: number): void {
    if (this.heroMultiHits.length === 0) return;
    for (let i = this.heroMultiHits.length - 1; i >= 0; i--) {
      const h = this.heroMultiHits[i];
      h.delay -= dt;
      if (h.delay > 0) continue;
      this.heroMultiHits.splice(i, 1);

      const e = this.enemies.find((en) => en.id === h.targetId);
      if (!e || e.state === 'knockdown' || e.hp <= 0) continue;

      const floorHp = h.nonLethalFloorHp ?? 0;
      if (floorHp > 0) {
        const cappedNextHp =
          e.hp > floorHp ? Math.max(floorHp, e.hp - h.damage) : Math.max(1, e.hp);
        const applied = Math.max(0, e.hp - cappedNextHp);
        e.hp = cappedNextHp;
        this.score += applied * 10 + this.comboCount * 15;
      } else {
        e.hp -= h.damage;
        this.score += h.damage * 10 + this.comboCount * 15;
      }
      e.flashTimer = 0.14;
      this.comboCount++;
      this.comboResetTimer = 2.2;
      this.spawnImpactParticles(
        e.x,
        e.y,
        h.impactZ - 4,
        h.sparkColor,
        h.isFinalHit ? 16 : 8,
        'spark'
      );
      this.spawnImpactParticles(
        e.x,
        e.y,
        h.impactZ - 2,
        h.secondaryColor,
        h.isFinalHit ? 12 : 5,
        'spark'
      );

      const willDie = e.hp <= 0;
      const enemyDizzyOutcome =
        floorHp > 0 ? 'none' : this.evaluateDizzyAfterCleanHit(e, h.facing);
      const wasDizzyKo = enemyDizzyOutcome === 'ko';
      const shouldKnockDown =
        willDie || wasDizzyKo || (h.isFinalHit && h.knockdownOnFinal);

      if (shouldKnockDown) {
        this.spawnStrikeSpray(
          this.player.palette,
          e,
          h.facing,
          true,
          true,
          h.impactZ
        );
        if (
          (willDie || wasDizzyKo) &&
          this.isBoutFight() &&
          this.playerBoutWins >= 1 &&
          this.startFinalKoSlowMo('enemy', h.facing)
        ) {
          continue;
        }
        e.state = 'knockdown';
        e.attackKind = null;
        e.comboStep = 0;
        if (e.palette === 'street_red') {
          e.bigGUppercutHits = 0;
          e.bigGUppercutDecayTimer = 0;
          e.bigGGuardBrokenTimer = 0;
          e.bigGUppercutLockTimer = 0;
        }
        e.stateTimer = willDie ? 0.85 : 1.05;
        e.z = 2;
        e.vz = h.launchVz;
        e.vx = h.facing * h.launchVx;
        arcadeAudio.playKnockdown();
        this.hitstopTimer = 0.075;
        this.shakeTimer = 0.22;
        this.shakeMagnitude = h.shakeMag;
        this.spawnFloatingText(
          e.x,
          e.y,
          54,
          wasDizzyKo
            ? 'DIZZY K.O.!'
            : willDie
            ? h.isWeakness
              ? 'WEAKNESS K.O.!'
              : 'SUPER K.O.!'
            : h.label,
          h.isWeakness ? '#38bdf8' : '#fde047'
        );
      } else {
        e.state = 'hit';
        e.attackKind = null;
        e.comboStep = 0;
        e.stateTimer = Math.max(e.stateTimer, h.isWeakness ? 0.48 : 0.28);
        e.vx = h.facing * 24;
        arcadeAudio.playHit(h.isFinalHit || Boolean(h.isWeakness));
        this.shakeTimer = h.isFinalHit ? 0.18 : 0.09;
        this.shakeMagnitude = (h.isFinalHit ? 4.0 : 2.6) + (h.isWeakness ? 0.8 : 0);
        if (h.isFinalHit) {
          this.spawnFloatingText(
            e.x,
            e.y,
            52,
            h.label,
            h.isWeakness ? '#38bdf8' : '#fde047'
          );
        }
      }
    }
  }

  private updateRideThroughClowns(dt: number, metrics: ViewportMetrics): void {
    const stage = this.stages[this.stageIndex];
    if (
      this.mode === 'VS' ||
      this.getDuelOpponent() !== null ||
      (stage?.stageNumber === 6 && this.enteredCarnivalTent)
    ) {
      this.rideThroughClowns = [];
      return;
    }
    const isRound6 =
      this.mode === 'STORY' &&
      stage?.stageNumber === 6 &&
      !this.stageTransitionQueued;

    // Parade clowns on tricycles riding strictly left-to-right along the top and bottom
    // edges of the Round 6 carnival screen, juggling fireballs (never throwing them).
    if (isRound6) {
      this.rideThroughSpawnTimer -= dt;
      const hasTop = this.rideThroughClowns.some((c) => c.band === 'top');
      const hasBottom = this.rideThroughClowns.some((c) => c.band === 'bottom');
      if (this.rideThroughSpawnTimer <= 0 && (!hasTop || !hasBottom)) {
        const band: 'top' | 'bottom' = !hasTop && !hasBottom
          ? Math.random() < 0.5
            ? 'top'
            : 'bottom'
          : !hasTop
          ? 'top'
          : 'bottom';
        const speed = band === 'top' ? 50 + Math.random() * 14 : 62 + Math.random() * 16;
        this.rideThroughClowns.push({
          id: `rc${this.nextId++}`,
          band,
          x: this.cameraX - 38,
          y: band === 'top' ? -2 : metrics.laneHeight + 16,
          z: 0,
          vx: speed,
          vy: 0,
          vz: 0,
          facing: 1,
          state: 'ride',
          stateTimer: 0,
          animTimer: Math.random() * 3,
          throwsRemaining: 0,
          throwCooldown: 99,
          hasThrownThisPose: false,
          flashTimer: 0,
        });
        this.rideThroughSpawnTimer = 2.6 + Math.random() * 2.2;
      }
    }

    const despawnRight = this.cameraX + metrics.viewW + 64;

    for (let i = this.rideThroughClowns.length - 1; i >= 0; i--) {
      const rc = this.rideThroughClowns[i];
      rc.animTimer += dt;
      rc.facing = 1;
      rc.state = 'ride';
      rc.x += rc.vx * dt;
      rc.y = rc.band === 'top' ? -2 : metrics.laneHeight + 16;

      if (rc.x > despawnRight) {
        this.rideThroughClowns.splice(i, 1);
      }
    }
  }

  private updateFireballs(dt: number, metrics: ViewportMetrics): void {
    const p = this.player;
    const minX = this.cameraX - 48;
    const maxX = this.cameraX + metrics.viewW + 48;

    for (let i = this.fireballs.length - 1; i >= 0; i--) {
      const fb = this.fireballs[i];
      fb.animTimer += dt;
      fb.life -= dt;
      fb.x += fb.vx * dt;
      fb.y += fb.vy * dt;
      fb.z = 28 + Math.sin(fb.animTimer * 18) * 2.5;

      if (Math.random() < 0.45) {
        this.spawnImpactParticles(
          fb.x - Math.sign(fb.vx) * 6,
          fb.y,
          fb.z,
          Math.random() < 0.5 ? '#f97316' : '#fde047',
          1,
          'spark'
        );
      }

      if (fb.life <= 0 || fb.x < minX || fb.x > maxX) {
        this.fireballs.splice(i, 1);
        continue;
      }

      if (
        this.isHeroSmokeDucking() &&
        Math.abs(fb.x - p.x) <= 18 &&
        Math.abs(fb.y - p.y) <= 16
      ) {
        arcadeAudio.playWhoosh();
        this.spawnImpactParticles(p.x, p.y, 18, '#e2e8f0', 4, 'dust');
        this.spawnFloatingText(p.x, p.y, 48, 'DUCKED!!', '#4ade80');
        continue;
      }

      if (
        p.invulnTimer <= 0 &&
        p.state !== 'dodge' &&
        p.state !== 'knockdown' &&
        p.state !== 'victory' &&
        Math.abs(fb.x - p.x) <= 16 &&
        Math.abs(fb.y - p.y) <= 14
      ) {
        const hitDir = fb.vx >= 0 ? 1 : -1;
        this.fireballs.splice(i, 1);
        this.spawnImpactParticles(p.x, p.y, 28, '#f97316', 10, 'spark');
        this.spawnImpactParticles(p.x, p.y, 30, '#fde047', 6, 'spark');

        if (p.state === 'guard') {
          const chip = Math.max(2, Math.round(fb.damage * 0.25));
          p.hp = Math.max(1, p.hp - chip);
          p.stamina = Math.max(0, p.stamina - 10);
          p.vx = hitDir * 42;
          arcadeAudio.playBlock();
          this.spawnFloatingText(p.x, p.y, 48, 'BLOCKED!', '#38bdf8');
          continue;
        }

        p.hp = Math.max(0, p.hp - fb.damage);
        p.flashTimer = 0.24;
        this.comboCount = 0;
        this.hitstopTimer = 0.045;
        this.shakeTimer = 0.14;
        this.shakeMagnitude = 4;
        if (this.applyPlayerDizzyCheck(hitDir, 'FIREBALL KO!', '#fb923c')) continue;

        if (p.hp <= 0) {
          p.state = 'knockdown';
          p.stateTimer = 1.0;
          p.vx = hitDir * 125;
          p.vz = 155;
          arcadeAudio.playKnockdown();
          this.spawnFloatingText(p.x, p.y, 52, 'KO!', '#ef4444');
        } else {
          p.state = 'hit';
          p.stateTimer = 0.24;
          p.vx = hitDir * 85;
          p.invulnTimer = 0.28;
          arcadeAudio.playHit(false);
          this.spawnFloatingText(p.x, p.y, 48, `-${fb.damage} BURN!`, '#fb923c');
        }
      }
    }
  }

  private updateGhostOpeningBrick(dt: number): void {
    if (!this.ghostOpeningBrickPending) return;
    if (this.mode !== 'STORY' || this.cutscene !== null) return;
    const ghost = this.enemies.find((e) => e.palette === 'ghost' && e.hp > 0);
    if (!ghost) {
      this.ghostOpeningBrickPending = false;
      this.ghostOpeningBrickTimer = 0;
      return;
    }
    const p = this.player;
    ghost.facing = p.x >= ghost.x ? 1 : -1;
    this.ghostOpeningBrickTimer -= dt;
    if (this.ghostOpeningBrickTimer > 0) {
      ghost.vx = 0;
      ghost.vy = 0;
      return;
    }

    this.ghostOpeningBrickPending = false;
    this.ghostOpeningBrickTimer = 0;

    // Ghost whips a red brick straight at Under Dog right as the fight kicks off!
    ghost.state = 'attack';
    ghost.attackKind = 'straight';
    ghost.stateTimer = 0.34;
    ghost.animTimer = 0;
    ghost.hasHitThisSwing = true;
    ghost.vx = 0;
    ghost.vy = 0;
    ghost.aiCooldown = 0.45;
    arcadeAudio.playWhoosh();
    this.spawnFloatingText(ghost.x, ghost.y, 62, 'WATCH OUT!', '#facc15');

    const isChamp = this.difficulty === 'CHAMPION';
    const isContender = this.difficulty === 'CONTENDER';
    const brickSpeed = isChamp ? 226 : isContender ? 204 : 184;
    const dxShot = p.x - ghost.x;
    const dyShot = p.y - ghost.y;
    const travelTime = Math.max(0.28, Math.abs(dxShot) / brickSpeed);
    const brickVy = Math.max(-56, Math.min(56, dyShot / travelTime));
    const brickDmg = isChamp ? 34 : isContender ? 28 : 24;

    this.bricks.push({
      id: `brk${this.nextId++}`,
      ownerId: ghost.id,
      variant: 'rd3_runner',
      x: ghost.x + ghost.facing * 16,
      y: ghost.y,
      z: 34,
      vx: ghost.facing * brickSpeed,
      vy: brickVy,
      vz: 34,
      damage: brickDmg,
      isHighDamage: true,
      life: 2.4,
      animTimer: 0,
    });
    this.spawnImpactParticles(
      ghost.x + ghost.facing * 16,
      ghost.y,
      34,
      '#ef4444',
      8,
      'dust'
    );
  }

  private updateBrickThrowers(dt: number, metrics: ViewportMetrics): void {
    const duelOpp = this.getDuelOpponent();
    if (this.mode === 'VS' || duelOpp !== null) {
      this.brickThrowers = [];
      // Preserve bricks thrown directly by Ghost in his opening throw!
      if (duelOpp?.palette !== 'ghost') {
        this.bricks = [];
      }
      return;
    }
    const stage = this.stages[this.stageIndex];
    const isStage1 =
      stage?.stageNumber === 1 &&
      this.mode === 'STORY' &&
      !this.stageTransitionQueued;
    const isStage3 =
      stage?.stageNumber === 3 &&
      this.mode === 'STORY' &&
      !this.stageTransitionQueued;
    const hasStreetSwarm = this.enemies.some(
      (e) => !e.isBoss && e.palette !== 'ghost' && e.palette !== 'mask_up'
    );
    const p = this.player;
    const isChamp = this.difficulty === 'CHAMPION';
    const isContender = this.difficulty === 'CONTENDER';

    if (
      (isStage1 && hasStreetSwarm && this.brickThrowers.length === 0) ||
      (isStage3 && hasStreetSwarm && this.brickThrowers.length === 0)
    ) {
      this.brickThrowerSpawnTimer -= dt;
      if (this.brickThrowerSpawnTimer <= 0) {
        const playerScreenX = p.x - this.cameraX;
        // Enter from the far side of the viewport opposite Under Dog
        const entrySide: 'left' | 'right' =
          playerScreenX < metrics.viewW * 0.5 ? 'right' : 'left';
        const spawnX =
          entrySide === 'right'
            ? this.cameraX + metrics.viewW + 24
            : this.cameraX - 24;
        const spawnY = Math.max(
          20,
          Math.min(metrics.laneHeight - 12, p.y + (Math.random() - 0.5) * 26)
        );
        this.brickThrowers.push({
          id: `bt${this.nextId++}`,
          variant: isStage3 ? 'rd3_runner' : 'stage1',
          x: spawnX,
          y: spawnY,
          z: 0,
          vx: 0,
          vy: 0,
          vz: 0,
          facing: entrySide === 'right' ? -1 : 1,
          entrySide,
          state: 'enter',
          stateTimer: 0,
          waitTimer: 0,
          animTimer: Math.random() * 2,
          hasThrown: false,
          flashTimer: 0,
          tauntedHit: false,
        });
        this.brickThrowerSpawnTimer = isStage3
          ? isChamp
            ? 4.6 + Math.random() * 1.6
            : isContender
            ? 5.6 + Math.random() * 1.8
            : 6.6 + Math.random() * 2.0
          : isChamp
          ? 6.2 + Math.random() * 2.4
          : isContender
          ? 7.8 + Math.random() * 2.6
          : 9.5 + Math.random() * 3.0;
      }
    }

    const leftEdgeX = this.cameraX + 26;
    const rightEdgeX = this.cameraX + metrics.viewW - 26;
    const despawnLeft = this.cameraX - 68;
    const despawnRight = this.cameraX + metrics.viewW + 68;
    const jogSpeed = 42; // Stage 1: doesn't run fast
    const fleeSpeed = 56; // Stage 1: purposeful getaway, still doesn't run fast

    for (let i = this.brickThrowers.length - 1; i >= 0; i--) {
      const bt = this.brickThrowers[i];
      bt.animTimer += dt;
      if (bt.flashTimer > 0) bt.flashTimer = Math.max(0, bt.flashTimer - dt);

      if (bt.variant === 'rd3_runner') {
        const rd3LeftX = this.cameraX + 18;
        const rd3RightX = this.cameraX + metrics.viewW - 18;
        const prevX = bt.x;
        const prevY = bt.y;

        if (bt.state === 'enter') {
          const farSide: 'left' | 'right' =
            p.x - this.cameraX < metrics.viewW * 0.5 ? 'right' : 'left';
          const targetX = bt.entrySide === 'right' ? rd3RightX : rd3LeftX;
          const dx = targetX - bt.x;
          bt.facing = Math.abs(dx) > 4 ? (dx >= 0 ? 1 : -1) : p.x >= bt.x ? 1 : -1;
          if (Math.abs(dx) <= 6) {
            bt.x = targetX;
            bt.state = 'wait';
            bt.waitTimer = 0;
            bt.entrySide = farSide;
          } else {
            bt.x += Math.sign(dx) * 185 * dt;
            if (Math.random() < 0.25) {
              this.spawnImpactParticles(bt.x, bt.y, 4, '#cbd5e1', 1, 'dust');
            }
          }
          const dy = p.y - bt.y;
          if (Math.abs(dy) > 4) {
            bt.y += Math.sign(dy) * 90 * dt;
          }
          bt.y = Math.max(16, Math.min(metrics.laneHeight - 10, bt.y));
          bt.vx = (bt.x - prevX) / Math.max(0.001, dt);
          bt.vy = (bt.y - prevY) / Math.max(0.001, dt);
          continue;
        }

        if (bt.state === 'wait') {
          bt.waitTimer += dt;
          const distToPlayerX = Math.abs(p.x - bt.x);
          const distToPlayerY = Math.abs(p.y - bt.y);

          // Stay as far as possible from Under Dog; if chased/cornered, sprint around to opposite far edge
          const playerOnLeft = p.x - this.cameraX < metrics.viewW * 0.5;
          const farTargetSide: 'left' | 'right' = playerOnLeft ? 'right' : 'left';
          if (distToPlayerX < 122) {
            bt.entrySide = farTargetSide;
          }
          const targetX = bt.entrySide === 'right' ? rd3RightX : rd3LeftX;
          const dxTarget = targetX - bt.x;

          if (distToPlayerX < 116) {
            // Untouchable evasive burst: dodge vertically clear of Under Dog and sprint away fast
            const safeLaneY =
              p.y > metrics.laneHeight * 0.5 ? 16 : metrics.laneHeight - 12;
            const dyEvade = safeLaneY - bt.y;
            if (Math.abs(dyEvade) > 3) {
              bt.y += Math.sign(dyEvade) * 190 * dt;
            }
            const evadeDir =
              Math.abs(dxTarget) > 14 ? Math.sign(dxTarget) : bt.x >= p.x ? 1 : -1;
            bt.x = Math.max(
              rd3LeftX,
              Math.min(rd3RightX, bt.x + evadeDir * 265 * dt)
            );
            bt.facing = evadeDir >= 0 ? 1 : -1;
            if (Math.random() < 0.35) {
              this.spawnImpactParticles(bt.x, bt.y, 4, '#cbd5e1', 1, 'dust');
            }
          } else if (Math.abs(dxTarget) > 6) {
            // Glide quickly to the farthest edge from Under Dog
            const stepX = Math.sign(dxTarget) * Math.min(Math.abs(dxTarget), 225 * dt);
            bt.x = Math.max(rd3LeftX, Math.min(rd3RightX, bt.x + stepX));
            bt.facing = stepX >= 0 ? 1 : -1;
            const dy = p.y - bt.y;
            if (Math.abs(dy) > 4) {
              bt.y += Math.sign(dy) * 120 * dt;
            }
          } else {
            // Planted at max distance — face Under Dog and track his lane for the best opening
            bt.x = Math.max(rd3LeftX, Math.min(rd3RightX, bt.x));
            bt.facing = p.x >= bt.x ? 1 : -1;
            const dy = p.y - bt.y;
            if (Math.abs(dy) > 4) {
              bt.y += Math.sign(dy) * 115 * dt;
            }
          }
          bt.y = Math.max(16, Math.min(metrics.laneHeight - 10, bt.y));
          bt.vx = (bt.x - prevX) / Math.max(0.001, dt);
          bt.vy = (bt.y - prevY) / Math.max(0.001, dt);

          // Wait for the best opportunity while keeping safe distance, then throw the Red Brick quickly
          const minWait = isChamp ? 0.5 : isContender ? 0.65 : 0.8;
          const goodOpening =
            bt.waitTimer >= minWait &&
            distToPlayerX >= 104 &&
            distToPlayerY <= 18 &&
            p.state !== 'knockdown' &&
            p.state !== 'dodge';
          const timedOut =
            bt.waitTimer >= 2.3 && distToPlayerX >= 88 && p.state !== 'knockdown';

          if (goodOpening || timedOut) {
            bt.state = 'throw';
            bt.stateTimer = 0.28;
            bt.hasThrown = false;
            bt.facing = p.x >= bt.x ? 1 : -1;
            bt.vx = 0;
            bt.vy = 0;
          }
          continue;
        }

        if (bt.state === 'throw') {
          bt.stateTimer -= dt;
          // Slide away if Under Dog charges mid-throw so he can never be hit
          const distToPlayerX = Math.abs(p.x - bt.x);
          if (distToPlayerX < 84) {
            const awayDir = bt.x >= p.x ? 1 : -1;
            bt.x = Math.max(
              rd3LeftX,
              Math.min(rd3RightX, bt.x + awayDir * 155 * dt)
            );
          }

          // Launch the Red Brick right on the release frame
          if (!bt.hasThrown && bt.stateTimer <= 0.14) {
            bt.hasThrown = true;
            bt.facing = p.x >= bt.x ? 1 : -1;
            arcadeAudio.playWhoosh();

            const brickSpeed = isChamp ? 228 : isContender ? 202 : 180;
            const dxShot = p.x - bt.x;
            const dyShot = p.y - bt.y;
            const travelTime = Math.max(0.28, Math.abs(dxShot) / brickSpeed);
            const brickVy = Math.max(-54, Math.min(54, dyShot / travelTime));
            // Ghost's Red Brick hits with HIGH impact damage!
            const brickDmg = isChamp ? 36 : isContender ? 30 : 26;

            this.bricks.push({
              id: `brk${this.nextId++}`,
              ownerId: bt.id,
              variant: 'rd3_runner',
              x: bt.x + bt.facing * 16,
              y: bt.y,
              z: 34,
              vx: bt.facing * brickSpeed,
              vy: brickVy,
              vz: 24,
              damage: brickDmg,
              isHighDamage: true,
              life: 2.4,
              animTimer: 0,
            });
            this.spawnImpactParticles(
              bt.x + bt.facing * 16,
              bt.y,
              34,
              '#ef4444',
              6,
              'dust'
            );
          }

          if (bt.stateTimer <= 0) {
            bt.state = 'flee';
            const distLeft = Math.abs(bt.x - this.cameraX);
            const distRight = Math.abs(this.cameraX + metrics.viewW - bt.x);
            bt.facing = distRight <= distLeft ? 1 : -1;
          }
          bt.vx = (bt.x - prevX) / Math.max(0.001, dt);
          bt.vy = (bt.y - prevY) / Math.max(0.001, dt);
          continue;
        }

        // Flee state: sprint off screen very fast empty-handed!
        bt.x += bt.facing * 275 * dt;
        bt.vx = bt.facing * 275;
        bt.vy = 0;
        if (Math.random() < 0.45) {
          this.spawnImpactParticles(
            bt.x - bt.facing * 10,
            bt.y,
            4,
            '#e2e8f0',
            1,
            'dust'
          );
        }
        if (bt.x < despawnLeft || bt.x > despawnRight) {
          this.brickThrowers.splice(i, 1);
        }
        continue;
      }

      if (bt.state === 'hit') {
        bt.stateTimer -= dt;
        bt.x += bt.vx * dt;
        bt.vx *= Math.pow(0.06, dt);
        if (bt.stateTimer <= 0) {
          bt.state = 'flee';
          bt.hasThrown = true;
          const distLeft = Math.abs(bt.x - this.cameraX);
          const distRight = Math.abs(this.cameraX + metrics.viewW - bt.x);
          bt.facing = distRight <= distLeft ? 1 : -1;
        }
        continue;
      }

      if (bt.state === 'enter') {
        // Jog slowly into frame staying near the far edge away from Under Dog
        const targetX =
          bt.entrySide === 'right'
            ? this.cameraX + metrics.viewW - 34
            : this.cameraX + 34;
        const dx = targetX - bt.x;
        bt.facing = p.x >= bt.x ? 1 : -1;
        if (Math.abs(dx) <= 4) {
          bt.x = targetX;
          bt.state = 'wait';
          bt.waitTimer = 0;
        } else {
          bt.x += Math.sign(dx) * jogSpeed * dt;
        }
        // Gently match Under Dog's lane as he enters
        const dy = p.y - bt.y;
        if (Math.abs(dy) > 4) {
          bt.y += Math.sign(dy) * 26 * dt;
        }
        bt.y = Math.max(16, Math.min(metrics.laneHeight - 10, bt.y));
        continue;
      }

      if (bt.state === 'wait') {
        bt.waitTimer += dt;
        bt.facing = p.x >= bt.x ? 1 : -1;
        const distToPlayerX = Math.abs(p.x - bt.x);
        const dy = p.y - bt.y;

        // Keep staying far away from Under Dog while lining up his shot
        if (distToPlayerX < 126) {
          const retreatDir = bt.x >= p.x ? 1 : -1;
          bt.x = Math.max(
            leftEdgeX,
            Math.min(rightEdgeX, bt.x + retreatDir * 36 * dt)
          );
        } else {
          // Keep anchored inside the far frame edge if camera shifts
          bt.x = Math.max(leftEdgeX, Math.min(rightEdgeX, bt.x));
        }

        if (Math.abs(dy) > 4) {
          bt.y += Math.sign(dy) * 32 * dt;
        }
        bt.y = Math.max(16, Math.min(metrics.laneHeight - 10, bt.y));

        // Wait for a good opportunity to throw a red brick at Under Dog
        const minWait = isChamp ? 0.7 : isContender ? 0.9 : 1.1;
        const goodOpening =
          bt.waitTimer >= minWait &&
          Math.abs(p.y - bt.y) <= 16 &&
          distToPlayerX >= 68 &&
          p.state !== 'knockdown' &&
          p.state !== 'dodge';
        const timedOut = bt.waitTimer >= 2.8 && p.state !== 'knockdown';

        if (goodOpening || timedOut) {
          bt.state = 'throw';
          bt.stateTimer = 0.38;
          bt.hasThrown = true;
          bt.facing = p.x >= bt.x ? 1 : -1;

          // Shout "Chump!" and hurl the red brick toward Under Dog
          this.spawnFloatingText(bt.x, bt.y, 58, 'Chump!', '#facc15');
          arcadeAudio.playWhoosh();

          const brickSpeed = isChamp ? 186 : isContender ? 162 : 142;
          const dxShot = p.x - bt.x;
          const dyShot = p.y - bt.y;
          const travelTime = Math.max(0.35, Math.abs(dxShot) / brickSpeed);
          const brickVy = Math.max(-44, Math.min(44, dyShot / travelTime));

          // High impact damage on brick hits
          const brickDmg = isChamp ? 32 : isContender ? 26 : 22;

          this.bricks.push({
            id: `brk${this.nextId++}`,
            ownerId: bt.id,
            variant: 'stage1',
            x: bt.x + bt.facing * 16,
            y: bt.y,
            z: 34,
            vx: bt.facing * brickSpeed,
            vy: brickVy,
            vz: 26,
            damage: brickDmg,
            isHighDamage: true,
            life: 2.6,
            animTimer: 0,
          });
          this.spawnImpactParticles(
            bt.x + bt.facing * 16,
            bt.y,
            34,
            '#ef4444',
            5,
            'dust'
          );
        }
        continue;
      }

      if (bt.state === 'throw') {
        bt.stateTimer -= dt;
        if (bt.stateTimer <= 0) {
          bt.state = 'flee';
          // Turn toward the nearest screen edge to quickly run off out of frame
          const distLeft = Math.abs(bt.x - this.cameraX);
          const distRight = Math.abs(this.cameraX + metrics.viewW - bt.x);
          bt.facing = distRight <= distLeft ? 1 : -1;
        }
        continue;
      }

      // Flee state: immediately jog off out of frame empty-handed (doesn't run fast)
      bt.x += bt.facing * fleeSpeed * dt;
      if (bt.x < despawnLeft || bt.x > despawnRight) {
        this.brickThrowers.splice(i, 1);
      }
    }
  }

  private updateBricks(dt: number, metrics: ViewportMetrics): void {
    const p = this.player;
    const minX = this.cameraX - 48;
    const maxX = this.cameraX + metrics.viewW + 48;

    for (let i = this.bricks.length - 1; i >= 0; i--) {
      const brk = this.bricks[i];
      brk.animTimer += dt;
      brk.life -= dt;
      brk.x += brk.vx * dt;
      brk.y += brk.vy * dt;
      brk.vz -= 68 * dt;
      brk.z = Math.max(8, brk.z + brk.vz * dt);

      if (Math.random() < 0.35) {
        this.spawnImpactParticles(
          brk.x - Math.sign(brk.vx) * 5,
          brk.y,
          brk.z,
          '#dc2626',
          1,
          'dust'
        );
      }

      if (brk.life <= 0 || brk.x < minX || brk.x > maxX || brk.z <= 8.5) {
        if (brk.z <= 8.5) {
          this.spawnImpactParticles(brk.x, brk.y, 8, '#b91c1c', 6, 'dust');
        }
        this.bricks.splice(i, 1);
        continue;
      }

      if (
        p.invulnTimer <= 0 &&
        p.state !== 'dodge' &&
        p.state !== 'knockdown' &&
        p.state !== 'victory' &&
        Math.abs(brk.x - p.x) <= 16 &&
        Math.abs(brk.y - p.y) <= 14
      ) {
        const hitDir = brk.vx >= 0 ? 1 : -1;
        this.bricks.splice(i, 1);
        this.spawnImpactParticles(p.x, p.y, 32, '#dc2626', 12, 'dust');
        this.spawnImpactParticles(p.x, p.y, 34, '#fde047', 6, 'spark');

        if (p.state === 'guard') {
          const chip = Math.max(
            3,
            Math.round(brk.damage * (brk.isHighDamage ? 0.3 : 0.25))
          );
          p.hp = Math.max(1, p.hp - chip);
          p.stamina = Math.max(0, p.stamina - (brk.isHighDamage ? 16 : 12));
          p.vx = hitDir * (brk.isHighDamage ? 56 : 44);
          arcadeAudio.playBlock();
          this.spawnFloatingText(p.x, p.y, 48, 'BLOCKED!', '#38bdf8');
          continue;
        }

        p.hp = Math.max(0, p.hp - brk.damage);
        p.flashTimer = 0.28;
        this.comboCount = 0;
        this.hitstopTimer = brk.isHighDamage ? 0.065 : 0.045;
        this.shakeTimer = brk.isHighDamage ? 0.2 : 0.14;
        this.shakeMagnitude = brk.isHighDamage ? 5.2 : 3.8;

        if (brk.variant === 'rd3_runner') {
          const runner = this.brickThrowers.find((b) => b.id === brk.ownerId);
          const enemyThrower = runner
            ? undefined
            : this.enemies.find((e) => e.id === brk.ownerId);
          const tauntX = runner
            ? Math.max(
                this.cameraX + 44,
                Math.min(this.cameraX + metrics.viewW - 44, runner.x)
              )
            : enemyThrower
            ? Math.max(
                this.cameraX + 44,
                Math.min(this.cameraX + metrics.viewW - 44, enemyThrower.x)
              )
            : brk.vx > 0
            ? this.cameraX + 48
            : this.cameraX + metrics.viewW - 48;
          const tauntY = runner ? runner.y : enemyThrower ? enemyThrower.y : p.y;
          if (runner) {
            runner.tauntedHit = true;
          }
          this.spawnFloatingText(tauntX, tauntY, 62, "Got'um!!!", '#fde047');
        }

        if (this.applyPlayerDizzyCheck(hitDir, 'BRICK KO!', '#ef4444')) continue;

        if (p.hp <= 0 || brk.isHighDamage) {
          p.state = 'knockdown';
          p.stateTimer = p.hp <= 0 ? 1.0 : 0.78;
          p.vx = hitDir * (brk.isHighDamage ? 132 : 120);
          p.vz = brk.isHighDamage ? 148 : 140;
          p.invulnTimer = p.hp <= 0 ? 1.0 : 0.55;
          arcadeAudio.playKnockdown();
          this.spawnFloatingText(
            p.x,
            p.y,
            52,
            p.hp <= 0 ? 'KO!' : `-${brk.damage} BRICK!`,
            '#ef4444'
          );
        } else {
          p.state = 'hit';
          p.stateTimer = 0.28;
          p.vx = hitDir * 94;
          p.invulnTimer = 0.3;
          arcadeAudio.playHit(true);
          this.spawnFloatingText(p.x, p.y, 48, `-${brk.damage} BRICK!`, '#fb923c');
        }
      }
    }
  }

  private updatePickups(dt: number, metrics: ViewportMetrics): void {
    const p = this.player;
    const stage = this.stages[this.stageIndex];

    const tossRingTape = (bannerText: string) => {
      const bounds = this.getArenaBounds(metrics);
      const fromLeft = p.x <= (bounds.minX + bounds.maxX) * 0.5;
      const startX = fromLeft ? bounds.minX - 24 : bounds.maxX + 24;
      const targetX = fromLeft
        ? bounds.minX +
          42 +
          Math.random() * Math.max(24, (bounds.maxX - bounds.minX) * 0.32)
        : bounds.maxX -
          42 -
          Math.random() * Math.max(24, (bounds.maxX - bounds.minX) * 0.32);
      const targetY =
        bounds.minY +
        18 +
        Math.random() * Math.max(12, bounds.maxY - bounds.minY - 36);
      const startY = Math.max(bounds.minY, targetY - 14);
      const flightTime = 0.68;
      this.props.push({
        id: `p${this.nextId++}`,
        kind: 'tape',
        x: startX,
        y: startY,
        z: 28,
        vx: (targetX - startX) / flightTime,
        vy: (targetY - startY) / flightTime,
        vz: 145,
        tossBounceDone: false,
        hp: 1,
        bobOffset: Math.random() * 4,
      });
      arcadeAudio.playWhoosh();
      this.spawnImpactParticles(startX, startY, 32, '#facc15', 8, 'spark');
      this.spawnFloatingText(targetX, targetY, 56, bannerText, '#facc15');
    };

    const hasTapeOnMat = this.props.some((pr) => pr.kind === 'tape');

    // Rookie Mode Weakness Refill Toss: while in the ring with any Champion who has a weakness Super Punch,
    // once Under Dog runs out of that Champion's weakness Super Punch, his corner tosses tape into the ring!
    const inRookieChampionRing =
      this.difficulty === 'ROOKIE' &&
      p.palette === 'hero' &&
      p.hp > 0 &&
      this.isBoutFight() &&
      !this.boutReset &&
      !this.cutscene;
    const activeChampOpp = inRookieChampionRing
      ? this.enemies.find((en) => en.isBoss && en.hp > 0) ??
        (this.mode === 'VS' ? this.enemies.find((en) => en.hp > 0) : null)
      : null;
    const champWeaknessId = activeChampOpp
      ? getChampionWeaknessPunchId(activeChampOpp.palette)
      : null;
    const hasUnlockedWeakness =
      champWeaknessId !== null &&
      getUnlockedSuperPunches(this.unlockedChampions).some(
        (sp) => sp.id === champWeaknessId
      );
    const weaknessDepleted =
      hasUnlockedWeakness &&
      champWeaknessId !== null &&
      (this.superPunchUses[champWeaknessId] ?? 0) <= 0;

    if (inRookieChampionRing && weaknessDepleted && !hasTapeOnMat) {
      if (this.rookieWeaknessTapeTimer <= 0) {
        this.rookieWeaknessTapeTimer = 1.6;
      } else {
        this.rookieWeaknessTapeTimer -= dt;
        if (this.rookieWeaknessTapeTimer <= 0) {
          this.rookieWeaknessTapeTimer = 0;
          tossRingTape('CORNER TOSS: TAPE REFILL!');
        }
      }
    } else if (!weaknessDepleted || hasTapeOnMat || !inRookieChampionRing) {
      this.rookieWeaknessTapeTimer = 0;
    }

    // Rookie Mode Ring Toss: in the later/final rounds against The Greatest (Stage 8) or The Champ (Stage 9),
    // Under Dog's corner also sometimes tosses a roll of stamina hand-wrap tape over the ropes into the ring!
    const inLegendRookieRing =
      this.difficulty === 'ROOKIE' &&
      this.isBoutFight() &&
      !this.boutReset &&
      !this.cutscene &&
      this.boutRound >= 2 &&
      ((stage?.stageNumber === 8 &&
        this.enteredLouisvilleRing &&
        this.enemies.some((en) => en.palette === 'champ_greatest' && en.hp > 0)) ||
        (stage?.stageNumber === 9 &&
          this.enteredPenthouseRing &&
          this.enemies.some((en) => en.palette === 'champ_champ' && en.hp > 0)));
    if (inLegendRookieRing) {
      if (this.ringTapeTossCheckedRound !== this.boutRound) {
        this.ringTapeTossCheckedRound = this.boutRound;
        // "Sometimes" tossed in the later rounds: ~55% in Round 2, ~78% in the final Round 3
        const tossChance = this.boutRound >= 3 ? 0.78 : 0.55;
        this.ringTapeTossPending = Math.random() < tossChance;
        this.ringTapeTossTimer = 5.5 + Math.random() * 5.0;
      }
      if (
        this.ringTapeTossPending &&
        !this.props.some((pr) => pr.kind === 'tape')
      ) {
        this.ringTapeTossTimer -= dt;
        const playerLowStamina = p.stamina <= p.maxStamina * 0.55;
        if (
          this.ringTapeTossTimer <= 0 ||
          (playerLowStamina && this.ringTapeTossTimer <= 3.2)
        ) {
          this.ringTapeTossPending = false;
          tossRingTape('CORNER TOSS: STAMINA TAPE!');
        }
      }
    }

    for (let i = this.props.length - 1; i >= 0; i--) {
      const prop = this.props[i];
      if (prop.kind === 'crate') {
        if ((prop.hitFlashTimer ?? 0) > 0) {
          prop.hitFlashTimer = Math.max(0, (prop.hitFlashTimer ?? 0) - dt);
        }
        if ((prop.breakTimer ?? 0) > 0) {
          prop.breakTimer = (prop.breakTimer ?? 0) - dt;
          if (prop.breakTimer <= 0) {
            this.props.splice(i, 1);
          }
        }
        continue;
      }
      // Integrate parabolic arc for corner-tossed ring pickups (e.g. Stamina Tape)
      if ((prop.z ?? 0) > 0 || (prop.vz ?? 0) !== 0) {
        prop.x += (prop.vx ?? 0) * dt;
        prop.y += (prop.vy ?? 0) * dt;
        prop.z = (prop.z ?? 0) + (prop.vz ?? 0) * dt;
        prop.vz = (prop.vz ?? 0) - 520 * dt;
        if (Math.random() < 0.45) {
          this.spawnImpactParticles(
            prop.x,
            prop.y,
            Math.max(4, prop.z ?? 0),
            '#fde047',
            1,
            'spark'
          );
        }
        if ((prop.z ?? 0) <= 0) {
          prop.z = 0;
          if (!prop.tossBounceDone) {
            prop.tossBounceDone = true;
            prop.vz = 58;
            prop.vx = (prop.vx ?? 0) * 0.24;
            prop.vy = (prop.vy ?? 0) * 0.24;
            this.spawnImpactParticles(prop.x, prop.y, 2, '#f8fafc', 5, 'dust');
          } else {
            prop.vx = 0;
            prop.vy = 0;
            prop.vz = 0;
          }
        }
      }
      if (
        (prop.z ?? 0) <= 10 &&
        Math.abs(prop.x - p.x) < 22 &&
        Math.abs(prop.y - p.y) < 18
      ) {
        arcadeAudio.playPickup();
        if (prop.kind === 'powerbar') {
          p.hp = Math.min(p.maxHp, p.hp + 100);
          p.stamina = Math.min(p.maxStamina, p.stamina + 25);
          this.spawnFloatingText(p.x, p.y, 52, 'POWER WATER +100', '#38bdf8');
        } else if (prop.kind === 'water') {
          p.hp = Math.min(p.maxHp, p.hp + 115);
          this.spawnFloatingText(p.x, p.y, 50, 'POWER WATER +115', '#38bdf8');
        } else {
          p.stamina = p.maxStamina;
          this.resetSuperPunchUses();
          this.rookieWeaknessTapeTimer = 0;
          this.spawnImpactParticles(p.x, p.y, 28, '#facc15', 10, 'spark');
          this.spawnImpactParticles(p.x, p.y, 32, '#38bdf8', 8, 'spark');
          this.spawnFloatingText(p.x, p.y, 52, 'FULL STAMINA + SUPERS!', '#facc15');
        }
        this.props.splice(i, 1);
      }
    }
  }

  private clampFighterBounds(f: Fighter, metrics: ViewportMetrics): void {
    const stage = this.stages[this.stageIndex];
    const inSmokesRing = stage.stageNumber === 1 && this.enteredSmokesGym;
    const inStoneHandsRing =
      stage.stageNumber === 2 && this.enteredStoneHandsGym;
    const inHitmanRing = stage.stageNumber === 3 && this.enteredHitmanGym;
    const inPopManRing = stage.stageNumber === 4 && this.enteredPopManGym;
    const inSweetScienceRing =
      stage.stageNumber === 5 && this.enteredSweetScienceGym;
    const inCarnivalRing = stage.stageNumber === 6 && this.enteredCarnivalTent;
    const inBackyardRing =
      stage.stageNumber === 7 && this.bigGBackyardCutscenePlayed;
    const inLouisvilleRing =
      stage.stageNumber === 8 && this.enteredLouisvilleRing;
    const inPenthouseRing =
      stage.stageNumber === 9 && this.enteredPenthouseRing;
    if (inSmokesRing) {
      const sm = getStage1SmokesRingBounds(f.y, metrics.laneHeight);
      f.y = Math.max(sm.minY, Math.min(sm.maxY, f.y));
      const smAtY = getStage1SmokesRingBounds(f.y, metrics.laneHeight);
      f.x = Math.max(smAtY.minX, Math.min(smAtY.maxX, f.x));
      return;
    }
    if (inSweetScienceRing) {
      const sb = getStage5SweetScienceRingBounds(f.y, metrics.laneHeight);
      f.y = Math.max(sb.minY, Math.min(sb.maxY, f.y));
      const sbAtY = getStage5SweetScienceRingBounds(f.y, metrics.laneHeight);
      f.x = Math.max(sbAtY.minX, Math.min(sbAtY.maxX, f.x));
      return;
    }
    if (inCarnivalRing) {
      const gb = getStage6GypsyRingBounds(f.y, metrics.laneHeight);
      f.y = Math.max(gb.minY, Math.min(gb.maxY, f.y));
      const gbAtY = getStage6GypsyRingBounds(f.y, metrics.laneHeight);
      f.x = Math.max(gbAtY.minX, Math.min(gbAtY.maxX, f.x));
      return;
    }
    if (inBackyardRing) {
      const bb = getStage7BackyardRingBounds(f.y, metrics.laneHeight);
      f.y = Math.max(bb.minY, Math.min(bb.maxY, f.y));
      const bbAtY = getStage7BackyardRingBounds(f.y, metrics.laneHeight);
      f.x = Math.max(bbAtY.minX, Math.min(bbAtY.maxX, f.x));
      return;
    }
    if (inLouisvilleRing) {
      const cb = getStage8ColiseumRingBounds(f.y, metrics.laneHeight);
      f.y = Math.max(cb.minY, Math.min(cb.maxY, f.y));
      const cbAtY = getStage8ColiseumRingBounds(f.y, metrics.laneHeight);
      f.x = Math.max(cbAtY.minX, Math.min(cbAtY.maxX, f.x));
      return;
    }
    if (this.isStage9ChampRooftopActive()) {
      const rb = getStage9RooftopRingBounds(f.y, metrics);
      f.y = Math.max(rb.minY, Math.min(rb.maxY, f.y));
      const rbAtY = getStage9RooftopRingBounds(f.y, metrics);
      f.x = Math.max(rbAtY.minX, Math.min(rbAtY.maxX, f.x));
      return;
    }
    const minZoneCam = this.getStage9MinCameraX();
    const baseMinX = Math.max(minZoneCam, this.lockedCameraX ?? this.cameraX) + 18;
    const minX = inSmokesRing
      ? STAGE1_RING_LEFT + 16
      : inStoneHandsRing
      ? STAGE2_RING_LEFT + 16
      : inHitmanRing
      ? STAGE3_RING_LEFT + 18
      : inPopManRing
      ? STAGE4_RING_LEFT + 18
      : inSweetScienceRing
      ? STAGE5_RING_LEFT + 16
      : inCarnivalRing
      ? STAGE6_RING_LEFT + 18
      : inPenthouseRing
      ? STAGE8_PENTHOUSE_RING_LEFT + 18
      : inLouisvilleRing
      ? STAGE7_RING_LEFT + 16
      : baseMinX;
    const baseMaxX =
      this.lockedCameraX !== null
        ? this.lockedCameraX + metrics.viewW - 18
        : stage.length - 18;
    const maxX = inSmokesRing
      ? STAGE1_RING_RIGHT - 16
      : inStoneHandsRing
      ? STAGE2_RING_RIGHT - 16
      : inHitmanRing
      ? STAGE3_RING_RIGHT - 18
      : inPopManRing
      ? STAGE4_RING_RIGHT - 18
      : inSweetScienceRing
      ? STAGE5_RING_RIGHT - 16
      : inCarnivalRing
      ? STAGE6_RING_RIGHT - 18
      : inPenthouseRing
      ? STAGE8_PENTHOUSE_RING_RIGHT - 18
      : inLouisvilleRing
      ? STAGE7_RING_RIGHT - 16
      : baseMaxX;
    const yBounds =
      stage.stageNumber === 9
        ? getStage8LaneBounds(metrics.laneHeight, this.cameraX)
        : inSmokesRing ||
          inStoneHandsRing ||
          inHitmanRing ||
          inPopManRing ||
          inSweetScienceRing ||
          inCarnivalRing
        ? { minY: 14, maxY: metrics.laneHeight - 12 }
        : inLouisvilleRing
        ? { minY: 10, maxY: metrics.laneHeight - 8 }
        : { minY: 4, maxY: metrics.laneHeight };
    f.x = Math.max(minX, Math.min(maxX, f.x));
    f.y = Math.max(yBounds.minY, Math.min(yBounds.maxY, f.y));
  }

  private getArenaBounds(metrics: ViewportMetrics): {
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  } {
    const stage = this.stages[this.stageIndex];
    const inSmokesRing = stage.stageNumber === 1 && this.enteredSmokesGym;
    const inStoneHandsRing =
      stage.stageNumber === 2 && this.enteredStoneHandsGym;
    const inHitmanRing = stage.stageNumber === 3 && this.enteredHitmanGym;
    const inPopManRing = stage.stageNumber === 4 && this.enteredPopManGym;
    const inSweetScienceRing =
      stage.stageNumber === 5 && this.enteredSweetScienceGym;
    const inCarnivalRing = stage.stageNumber === 6 && this.enteredCarnivalTent;
    const inBackyardRing =
      stage.stageNumber === 7 && this.bigGBackyardCutscenePlayed;
    const inLouisvilleRing =
      stage.stageNumber === 8 && this.enteredLouisvilleRing;
    const inPenthouseRing =
      stage.stageNumber === 9 && this.enteredPenthouseRing;
    if (inSmokesRing) {
      return getStage1SmokesRingBounds(0, metrics.laneHeight);
    }
    if (inSweetScienceRing) {
      return getStage5SweetScienceRingBounds(0, metrics.laneHeight);
    }
    if (inCarnivalRing) {
      // Conservative inner ring rectangle (safe at all depths including the narrow back corners)
      return getStage6GypsyRingBounds(0, metrics.laneHeight);
    }
    if (inBackyardRing) {
      // Conservative inner ring rectangle (safe at all depths including the narrow back corners)
      return getStage7BackyardRingBounds(0, metrics.laneHeight);
    }
    if (inLouisvilleRing) {
      // Conservative inner Coliseum ring rectangle (safe at all depths including the narrow back corners)
      return getStage8ColiseumRingBounds(0, metrics.laneHeight);
    }
    if (this.isStage9ChampRooftopActive()) {
      return getStage9RooftopRingBounds(0, metrics);
    }
    const minX = inSmokesRing
      ? STAGE1_RING_LEFT + 16
      : inStoneHandsRing
      ? STAGE2_RING_LEFT + 16
      : inHitmanRing
      ? STAGE3_RING_LEFT + 18
      : inPopManRing
      ? STAGE4_RING_LEFT + 18
      : inSweetScienceRing
      ? STAGE5_RING_LEFT + 16
      : inCarnivalRing
      ? STAGE6_RING_LEFT + 18
      : inPenthouseRing
      ? STAGE8_PENTHOUSE_RING_LEFT + 18
      : inLouisvilleRing
      ? STAGE7_RING_LEFT + 16
      : Math.max(this.getStage9MinCameraX(), this.lockedCameraX ?? this.cameraX) + 18;
    const maxX = inSmokesRing
      ? STAGE1_RING_RIGHT - 16
      : inStoneHandsRing
      ? STAGE2_RING_RIGHT - 16
      : inHitmanRing
      ? STAGE3_RING_RIGHT - 18
      : inPopManRing
      ? STAGE4_RING_RIGHT - 18
      : inSweetScienceRing
      ? STAGE5_RING_RIGHT - 16
      : inCarnivalRing
      ? STAGE6_RING_RIGHT - 18
      : inPenthouseRing
      ? STAGE8_PENTHOUSE_RING_RIGHT - 18
      : inLouisvilleRing
      ? STAGE7_RING_RIGHT - 16
      : (this.lockedCameraX ?? this.cameraX) + metrics.viewW - 18;
    const yBounds =
      stage.stageNumber === 9
        ? getStage8LaneBounds(metrics.laneHeight, this.cameraX)
        : inSmokesRing ||
          inStoneHandsRing ||
          inHitmanRing ||
          inPopManRing ||
          inSweetScienceRing ||
          inCarnivalRing
        ? { minY: 14, maxY: metrics.laneHeight - 12 }
        : inLouisvilleRing
        ? { minY: 10, maxY: metrics.laneHeight - 8 }
        : { minY: 4, maxY: metrics.laneHeight };
    return { minX, maxX, minY: yBounds.minY, maxY: yBounds.maxY };
  }

  private computeRingOrbitTarget(
    e: Fighter,
    p: Fighter,
    bounds: { minX: number; maxX: number; minY: number; maxY: number },
    targetRadX: number,
    targetRadY: number,
    angularSpeed: number,
    dt: number,
    ropeMarginX = 30,
    centerPull = 0.28
  ): { x: number; y: number } {
    void dt;
    const ringW = Math.max(80, bounds.maxX - bounds.minX);
    const ringH = Math.max(36, bounds.maxY - bounds.minY);
    const centerX = (bounds.minX + bounds.maxX) * 0.5;
    const centerY = (bounds.minY + bounds.maxY) * 0.5;
    const safeMinX = bounds.minX + Math.min(ropeMarginX, ringW * 0.22);
    const safeMaxX = bounds.maxX - Math.min(ropeMarginX, ringW * 0.22);
    const safeMinY = bounds.minY + Math.min(10, ringH * 0.16);
    const safeMaxY = bounds.maxY - Math.min(10, ringH * 0.16);

    // Fit the vertical orbit radius comfortably inside the ring depth so boxers glide smoothly
    // all the way around Under Dog (left -> top -> right -> bottom) without stalling on top/bottom ropes!
    const effRadY = Math.min(targetRadY, Math.max(18, (safeMaxY - safeMinY) * 0.48));
    const rx = e.x - p.x;
    const ry = e.y - p.y;
    const curTheta = Math.atan2(ry / Math.max(0.35, effRadY / Math.max(24, targetRadX)), rx);
    const leadAngle = Math.max(0.28, Math.min(0.62, angularSpeed * 0.24));

    // Evaluate both clockwise & counter-clockwise orbit candidates so if one pushes into the ropes/corner,
    // the boxer smartly pivots around Under Dog back toward the open center of the ring!
    const evalCandidate = (dir: 1 | -1) => {
      const nextTheta = curTheta + dir * leadAngle;
      let tx = p.x + Math.cos(nextTheta) * targetRadX;
      let ty = p.y + Math.sin(nextTheta) * effRadY;

      const nearLeft = e.x < safeMinX || tx < safeMinX;
      const nearRight = e.x > safeMaxX || tx > safeMaxX;
      const nearTop = e.y < safeMinY || ty < safeMinY;
      const nearBottom = e.y > safeMaxY || ty > safeMaxY;
      const inCorner = (nearLeft || nearRight) && (nearTop || nearBottom);

      if (nearLeft || nearRight) {
        const pull = inCorner ? Math.min(0.72, centerPull + 0.36) : centerPull;
        tx += (centerX - tx) * pull;
        ty += (centerY - ty) * (pull * 0.72);
      } else if (nearTop || nearBottom) {
        ty += (centerY - ty) * (centerPull * 0.45);
      }

      const cx = Math.max(bounds.minX + 10, Math.min(bounds.maxX - 10, tx));
      const cy = Math.max(bounds.minY + 6, Math.min(bounds.maxY - 6, ty));
      const clampPenalty = Math.abs(tx - cx) * 2.6 + Math.abs(ty - cy) * 1.4;
      const ropePenalty =
        Math.max(0, safeMinX - cx) * 1.8 +
        Math.max(0, cx - safeMaxX) * 1.8 +
        Math.max(0, safeMinY - cy) * 0.8 +
        Math.max(0, cy - safeMaxY) * 0.8;
      return { x: cx, y: cy, penalty: clampPenalty + ropePenalty };
    };

    const curDir = this.duelOrbitDir;
    const altDir = (curDir * -1) as 1 | -1;
    const primary = evalCandidate(curDir);
    if (primary.penalty > 10) {
      const alternate = evalCandidate(altDir);
      if (alternate.penalty + 4 < primary.penalty) {
        this.duelOrbitDir = altDir;
        e.aiStrafeDir = altDir;
        return { x: alternate.x, y: alternate.y };
      }
    }
    return { x: primary.x, y: primary.y };
  }

  private clampEnemyBounds(e: Fighter, metrics: ViewportMetrics): void {
    const stage = this.stages[this.stageIndex];
    const inSmokesRing = stage.stageNumber === 1 && this.enteredSmokesGym;
    const inStoneHandsRing =
      stage.stageNumber === 2 && this.enteredStoneHandsGym;
    const inHitmanRing = stage.stageNumber === 3 && this.enteredHitmanGym;
    const inPopManRing = stage.stageNumber === 4 && this.enteredPopManGym;
    const inSweetScienceRing =
      stage.stageNumber === 5 && this.enteredSweetScienceGym;
    const inCarnivalRing = stage.stageNumber === 6 && this.enteredCarnivalTent;
    const inBackyardRing =
      stage.stageNumber === 7 && this.bigGBackyardCutscenePlayed;
    const inLouisvilleRing =
      stage.stageNumber === 8 && this.enteredLouisvilleRing;
    const inPenthouseRing =
      stage.stageNumber === 9 && this.enteredPenthouseRing;
    if (inSmokesRing) {
      const sm = getStage1SmokesRingBounds(e.y, metrics.laneHeight);
      e.y = Math.max(sm.minY, Math.min(sm.maxY, e.y));
      const smAtY = getStage1SmokesRingBounds(e.y, metrics.laneHeight);
      e.x = Math.max(smAtY.minX, Math.min(smAtY.maxX, e.x));
      return;
    }
    if (inSweetScienceRing) {
      const sb = getStage5SweetScienceRingBounds(e.y, metrics.laneHeight);
      e.y = Math.max(sb.minY, Math.min(sb.maxY, e.y));
      const sbAtY = getStage5SweetScienceRingBounds(e.y, metrics.laneHeight);
      e.x = Math.max(sbAtY.minX, Math.min(sbAtY.maxX, e.x));
      return;
    }
    if (inCarnivalRing) {
      const gb = getStage6GypsyRingBounds(e.y, metrics.laneHeight);
      e.y = Math.max(gb.minY, Math.min(gb.maxY, e.y));
      const gbAtY = getStage6GypsyRingBounds(e.y, metrics.laneHeight);
      e.x = Math.max(gbAtY.minX, Math.min(gbAtY.maxX, e.x));
      return;
    }
    if (inBackyardRing) {
      const bb = getStage7BackyardRingBounds(e.y, metrics.laneHeight);
      e.y = Math.max(bb.minY, Math.min(bb.maxY, e.y));
      const bbAtY = getStage7BackyardRingBounds(e.y, metrics.laneHeight);
      e.x = Math.max(bbAtY.minX, Math.min(bbAtY.maxX, e.x));
      return;
    }
    if (inLouisvilleRing) {
      const cb = getStage8ColiseumRingBounds(e.y, metrics.laneHeight);
      e.y = Math.max(cb.minY, Math.min(cb.maxY, e.y));
      const cbAtY = getStage8ColiseumRingBounds(e.y, metrics.laneHeight);
      e.x = Math.max(cbAtY.minX, Math.min(cbAtY.maxX, e.x));
      return;
    }
    const viewBase = this.lockedCameraX ?? this.cameraX;
    // Keep enemies in locked street waves inside the reachable playfield so kiting/ranged foes never get trapped off-screen
    const viewMin =
      this.lockedCameraX !== null ? viewBase + 14 : viewBase - 26;
    if (this.isStage9ChampRooftopActive()) {
      const rb = getStage9RooftopRingBounds(e.y, metrics);
      e.y = Math.max(rb.minY, Math.min(rb.maxY, e.y));
      const rbAtY = getStage9RooftopRingBounds(e.y, metrics);
      e.x = Math.max(rbAtY.minX, Math.min(rbAtY.maxX, e.x));
      return;
    }
    const viewMax =
      this.lockedCameraX !== null
        ? viewBase + metrics.viewW - 14
        : viewBase + metrics.viewW + 26;
    const minX = inSmokesRing
      ? STAGE1_RING_LEFT + 16
      : inStoneHandsRing
      ? STAGE2_RING_LEFT + 16
      : inHitmanRing
      ? STAGE3_RING_LEFT + 18
      : inPopManRing
      ? STAGE4_RING_LEFT + 18
      : inSweetScienceRing
      ? STAGE5_RING_LEFT + 16
      : inCarnivalRing
      ? STAGE6_RING_LEFT + 18
      : inPenthouseRing
      ? STAGE8_PENTHOUSE_RING_LEFT + 18
      : inLouisvilleRing
      ? STAGE7_RING_LEFT + 16
      : viewMin;
    const maxX = inSmokesRing
      ? STAGE1_RING_RIGHT - 16
      : inStoneHandsRing
      ? STAGE2_RING_RIGHT - 16
      : inHitmanRing
      ? STAGE3_RING_RIGHT - 18
      : inPopManRing
      ? STAGE4_RING_RIGHT - 18
      : inSweetScienceRing
      ? STAGE5_RING_RIGHT - 16
      : inCarnivalRing
      ? STAGE6_RING_RIGHT - 18
      : inPenthouseRing
      ? STAGE8_PENTHOUSE_RING_RIGHT - 18
      : inLouisvilleRing
      ? STAGE7_RING_RIGHT - 16
      : viewMax;
    const yBounds =
      stage.stageNumber === 9
        ? getStage8LaneBounds(metrics.laneHeight, this.cameraX)
        : inSmokesRing ||
          inStoneHandsRing ||
          inHitmanRing ||
          inPopManRing ||
          inSweetScienceRing ||
          inCarnivalRing
        ? { minY: 14, maxY: metrics.laneHeight - 12 }
        : inLouisvilleRing
        ? { minY: 10, maxY: metrics.laneHeight - 8 }
        : { minY: 4, maxY: metrics.laneHeight };
    e.x = Math.max(minX, Math.min(maxX, e.x));
    e.y = Math.max(yBounds.minY, Math.min(yBounds.maxY, e.y));
  }

  private updateCamera(dt: number, metrics: ViewportMetrics): void {
    const stage = this.stages[this.stageIndex];
    if (stage.stageNumber === 1 && this.enteredSmokesGym) {
      const smokesRingTarget = Math.max(
        STAGE1_GYM_CAMERA_THRESHOLD,
        Math.min(
          stage.length - metrics.viewW,
          STAGE1_RING_CENTER - Math.round(metrics.viewW / 2)
        )
      );
      this.cameraX += (smokesRingTarget - this.cameraX) * Math.min(1, dt * 10);
      return;
    }
    if (stage.stageNumber === 2 && this.enteredStoneHandsGym) {
      const stoneHandsRingTarget = Math.max(
        STAGE2_GYM_CAMERA_THRESHOLD,
        Math.min(
          stage.length - metrics.viewW,
          STAGE2_RING_CENTER - Math.round(metrics.viewW / 2)
        )
      );
      this.cameraX +=
        (stoneHandsRingTarget - this.cameraX) * Math.min(1, dt * 10);
      return;
    }
    if (stage.stageNumber === 3 && this.enteredHitmanGym) {
      const hitmanRingTarget = Math.max(
        STAGE3_GYM_CAMERA_THRESHOLD,
        Math.min(
          stage.length - metrics.viewW,
          STAGE3_RING_CENTER - Math.round(metrics.viewW / 2)
        )
      );
      this.cameraX += (hitmanRingTarget - this.cameraX) * Math.min(1, dt * 10);
      return;
    }
    if (stage.stageNumber === 4 && this.enteredPopManGym) {
      const gymRingTarget = Math.max(
        STAGE4_GYM_CAMERA_THRESHOLD,
        Math.min(
          stage.length - metrics.viewW,
          STAGE4_RING_CENTER - Math.round(metrics.viewW / 2)
        )
      );
      this.cameraX += (gymRingTarget - this.cameraX) * Math.min(1, dt * 10);
      return;
    }
    if (stage.stageNumber === 5 && this.enteredSweetScienceGym) {
      const sweetGymTarget = Math.max(
        STAGE5_GYM_CAMERA_THRESHOLD,
        Math.min(
          stage.length - metrics.viewW,
          STAGE5_RING_CENTER - Math.round(metrics.viewW / 2)
        )
      );
      this.cameraX += (sweetGymTarget - this.cameraX) * Math.min(1, dt * 10);
      return;
    }
    if (stage.stageNumber === 6 && this.enteredCarnivalTent) {
      const carnivalRingTarget = Math.max(
        STAGE6_TENT_CAMERA_THRESHOLD,
        Math.min(
          stage.length - metrics.viewW,
          STAGE6_RING_CENTER - Math.round(metrics.viewW / 2)
        )
      );
      this.cameraX += (carnivalRingTarget - this.cameraX) * Math.min(1, dt * 10);
      return;
    }
    if (stage.stageNumber === 7 && this.bigGBackyardCutscenePlayed) {
      const backyardTarget = Math.max(
        STAGE7_BACKYARD_CAMERA_THRESHOLD,
        Math.min(
          stage.length - metrics.viewW,
          STAGE7_BACKYARD_RING_CENTER - Math.round(metrics.viewW / 2)
        )
      );
      this.cameraX += (backyardTarget - this.cameraX) * Math.min(1, dt * 10);
      return;
    }
    if (stage.stageNumber === 8 && this.enteredLouisvilleRing) {
      const louisvilleRingTarget = Math.max(
        STAGE8_COLISEUM_CAMERA_THRESHOLD,
        Math.min(
          stage.length - metrics.viewW,
          STAGE7_RING_CENTER - Math.round(metrics.viewW / 2)
        )
      );
      this.cameraX +=
        (louisvilleRingTarget - this.cameraX) * Math.min(1, dt * 10);
      return;
    }
    if (stage.stageNumber === 9 && this.enteredPenthouseRing) {
      const penthouseTarget = Math.max(
        STAGE8_ROOFTOP_CAMERA_THRESHOLD,
        Math.min(
          stage.length - metrics.viewW,
          STAGE8_PENTHOUSE_RING_CENTER - Math.round(metrics.viewW / 2)
        )
      );
      this.cameraX += (penthouseTarget - this.cameraX) * Math.min(1, dt * 10);
      return;
    }
    if (this.lockedCameraX !== null) {
      this.cameraX += (this.lockedCameraX - this.cameraX) * Math.min(1, dt * 8);
      return;
    }
    // Never let the free-scrolling street camera cross into a gym/arena/ring background
    // before the boss wave & pre-fight cutscene actually trigger!
    const preRingCameraCap =
      stage.stageNumber === 1 && !this.enteredSmokesGym
        ? STAGE1_GYM_CAMERA_THRESHOLD - 2
        : stage.stageNumber === 2 && !this.enteredStoneHandsGym
        ? STAGE2_GYM_CAMERA_THRESHOLD - 2
        : stage.stageNumber === 3 && !this.enteredHitmanGym
        ? STAGE3_GYM_CAMERA_THRESHOLD - 2
        : stage.stageNumber === 4 && !this.enteredPopManGym
        ? STAGE4_GYM_CAMERA_THRESHOLD - 2
        : stage.stageNumber === 5 && !this.enteredSweetScienceGym
        ? STAGE5_GYM_CAMERA_THRESHOLD - 2
        : stage.stageNumber === 6 && !this.enteredCarnivalTent
        ? STAGE6_TENT_CAMERA_THRESHOLD - 2
        : stage.stageNumber === 7 && !this.bigGBackyardCutscenePlayed
        ? STAGE7_BACKYARD_CAMERA_THRESHOLD - 2
        : stage.stageNumber === 8 && !this.enteredLouisvilleRing
        ? STAGE8_COLISEUM_CAMERA_THRESHOLD - 2
        : stage.stageNumber === 9 && this.stage8ZoneReached < 1
        ? STAGE8_STATION_CAMERA_THRESHOLD - 2
        : stage.stageNumber === 9 && this.stage8ZoneReached < 2
        ? STAGE8_STAIRS_CAMERA_THRESHOLD - 2
        : stage.stageNumber === 9 && this.stage8ZoneReached < 3
        ? STAGE8_SKYSCRAPER_CAMERA_THRESHOLD - 2
        : stage.stageNumber === 9 && !this.enteredPenthouseRing
        ? STAGE8_ROOFTOP_CAMERA_THRESHOLD - 2
        : stage.length - metrics.viewW;
    const minStreetCam = this.getStage9MinCameraX();
    const maxStreetCam = Math.max(
      minStreetCam,
      Math.min(stage.length - metrics.viewW, preRingCameraCap)
    );
    const target = Math.max(
      minStreetCam,
      Math.min(maxStreetCam, this.player.x - metrics.viewW * 0.36)
    );
    this.cameraX = Math.max(
      minStreetCam,
      Math.min(maxStreetCam, this.cameraX + (target - this.cameraX) * Math.min(1, dt * 6))
    );
  }

  private getStage9MinCameraX(): number {
    const stage = this.stages[this.stageIndex];
    if (!stage || stage.stageNumber !== 9) return 0;
    if (this.stage8ZoneReached >= 4 || this.enteredPenthouseRing) {
      return STAGE8_ROOFTOP_CAMERA_THRESHOLD;
    }
    if (this.stage8ZoneReached >= 3) {
      return STAGE8_SKYSCRAPER_CAMERA_THRESHOLD + 2;
    }
    if (this.stage8ZoneReached >= 2) {
      return STAGE8_STAIRS_CAMERA_THRESHOLD + 2;
    }
    if (this.stage8ZoneReached >= 1) {
      return STAGE8_STATION_CAMERA_THRESHOLD + 2;
    }
    return 0;
  }

  private spawnImpactParticles(
    x: number,
    y: number,
    z: number,
    color: string,
    count: number,
    kind: Particle['kind']
  ): void {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = 25 + Math.random() * 80;
      this.particles.push({
        x,
        y,
        z,
        vx: Math.cos(angle) * spd,
        vy: (Math.random() - 0.5) * 16,
        vz: 35 + Math.random() * 90,
        color,
        size: kind === 'sweat' ? 2 : kind === 'star' ? 3 : 2,
        life: 0.25 + Math.random() * 0.28,
        maxLife: 0.5,
        kind,
      });
    }
  }

  private spawnImpactSpray(
    kind: ImpactSprayKind,
    x: number,
    y: number,
    z: number,
    dir: 1 | -1,
    scale: number,
    duration: number,
    offsetY = 0
  ): void {
    this.impactSprays.push({
      kind,
      x,
      y,
      z,
      dir,
      age: 0,
      duration,
      scale,
      offsetY,
    });
    if (this.impactSprays.length > 16) {
      this.impactSprays.shift();
    }
  }

  private spawnStrikeSpray(
    attackerPalette: FighterPaletteId,
    target: Fighter,
    dir: 1 | -1,
    isHeavy: boolean,
    isKnockdown: boolean,
    impactZ = 38
  ): void {
    const sx = target.x + dir * 4;
    const sy = target.y;
    const sz = target.z + impactZ;

    // The Champ's signature Gold Impact spray — appears ONLY when The Champ hits an opponent cleanly
    if (attackerPalette === 'champ_champ') {
      this.spawnImpactSpray(
        'gold',
        sx,
        sy,
        sz,
        dir,
        isKnockdown ? 1.3 : isHeavy ? 1.12 : 0.94,
        isKnockdown ? 0.3 : 0.24,
        0
      );
      return;
    }

    const hpRatio = target.maxHp > 0 ? target.hp / target.maxHp : 1;
    if (isKnockdown) {
      // Heavy knockdowns and KOs burst with Blood Splatter + Sweat Splash
      this.spawnImpactSpray('blood', sx, sy, sz, dir, 1.24, 0.3, 0);
      this.spawnImpactSpray('sweat', sx - dir * 3, sy, sz + 3, dir, 0.94, 0.25, -4);
      return;
    }

    if (isHeavy) {
      if (hpRatio <= 0.68) {
        this.spawnImpactSpray('blood', sx, sy, sz, dir, 1.08, 0.26, 0);
      } else {
        this.spawnImpactSpray('sweat', sx, sy, sz, dir, 1.06, 0.25, -2);
        this.spawnImpactSpray('blood', sx + dir * 2, sy, sz - 2, dir, 0.86, 0.24, 2);
      }
      return;
    }

    // Standard / quick punches: crisp Sweat Splash when fresh, mixing in Blood Splatter once battered
    if (hpRatio <= 0.45 && Math.random() < 0.55) {
      this.spawnImpactSpray('blood', sx, sy, sz, dir, 0.88, 0.22, 0);
    } else {
      this.spawnImpactSpray('sweat', sx, sy, sz, dir, 0.92, 0.22, -1);
    }
  }

  private spawnFloatingText(
    _x: number,
    _y: number,
    _zOffset: number,
    _text: string,
    _color: string
  ): void {
    // Floating combat reaction words disabled for clean arcade visuals during fights
  }

  private updateParticles(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.z += pt.vz * dt;
      pt.vz -= 280 * dt;
      if (pt.z < 0) pt.z = 0;
    }
    for (let i = this.impactSprays.length - 1; i >= 0; i--) {
      const sp = this.impactSprays[i];
      sp.age += dt;
      if (sp.age >= sp.duration) {
        this.impactSprays.splice(i, 1);
      }
    }
  }

  private updateFloatingTexts(dt: number): void {
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.life -= dt;
      ft.zOffset += 18 * dt;
      if (ft.life <= 0) {
        this.floatingTexts.splice(i, 1);
      }
    }
  }

  private getPoseForFighter(f: Fighter): FighterPose {
    const isStreetClownBrawler =
      f.palette === 'brawler_dock' ||
      f.palette === 'brawler_carnie' ||
      f.palette === 'brawler_club';
    if (f.state === 'knockdown') {
      // During Best 2-of-3 corner reset, the knocked-out fighter stays in their getting-up pose
      // while the standing fighter walks to the furthest corner, then finishes getting up!
      if (this.boutReset) {
        const isBoutLoser =
          (this.boutReset.loser === 'player' && f.isPlayer) ||
          (this.boutReset.loser === 'enemy' && !f.isPlayer);
        if (isBoutLoser) {
          if (this.boutReset.phase === 'winner_to_corner') {
            return this.boutReset.timer < 0.28 ? 'down' : 'kneel';
          }
          if (this.boutReset.phase === 'loser_to_corner') {
            return f.palette === 'champ_greatest' || f.palette === 'white_tiger'
              ? 'getup'
              : 'kneel';
          }
        }
      }
      // Stay flat on the mat during settled final KO or while match winner celebrates
      if (
        f.hp <= 0 &&
        ((this.finalKoSlowMo !== null && this.finalKoSlowMo.settled) ||
          this.postFightAction !== null ||
          this.stageTransitionQueued ||
          this.gameOverTriggered)
      ) {
        return 'down';
      }
      // Pop-Man, Sweet Science, White Tiger, Twin Security Guards, Southside Scrappy, Rottweiler, Ghost & Tricycle Clown show their airborne falling-back sprite while launched in the air
      if (
        (f.palette === 'champ_pacman' ||
          f.palette === 'champ_sugar' ||
          f.palette === 'white_tiger' ||
          f.palette === 'twin_guard' ||
          f.palette === 'brawler_alley' ||
          f.palette === 'rottweiler' ||
          f.palette === 'ghost' ||
          f.palette === 'clown_trike') &&
        f.z > 2
      ) {
        return 'fall';
      }
      // Stage 7 Suburban Street Brawlers show their shocked recoil pose while flying back from a one-punch KO
      if (
        (f.palette === 'suburban_polo' ||
          f.palette === 'suburban_plaid' ||
          f.palette === 'suburban_grill') &&
        f.z > 2
      ) {
        return 'hit';
      }
      // Yellow, Purple & Black street boxers show their airborne stars-knockback sprite while flying through the air
      if (
        (f.palette === 'street_yellow' ||
          f.palette === 'street_purple' ||
          f.palette === 'street_black') &&
        f.z > 2
      ) {
        return 'stagger';
      }
      // White Tiger, Rush Twins, Southside Scrappy & Rottweiler play their full multi-stage Knocked Down -> Getting Up -> One-Knee Recovery sequence
      if (
        (f.palette === 'white_tiger' ||
          f.palette === 'twin_guard' ||
          f.palette === 'brawler_alley' ||
          f.palette === 'rottweiler') &&
        f.z === 0 &&
        (f.hp > 0 || f.knockdownsLeft > 0)
      ) {
        if (f.stateTimer < 0.34) {
          return 'kneel';
        }
        if (f.stateTimer < 0.68) {
          return 'getup';
        }
      }
      if (
        (f.palette === 'monkey_red' ||
          f.palette === 'monkey_blue' ||
          f.palette === 'monkey_gold') &&
        f.z === 0 &&
        (f.hp > 0 || f.knockdownsLeft > 0)
      ) {
        if (f.stateTimer < 0.22) {
          return 'getup';
        }
        if (f.stateTimer < 0.48) {
          return 'kneel';
        }
      }
      if (
        f.palette === 'champ_greatest' &&
        f.z === 0 &&
        (f.hp > 0 || f.knockdownsLeft > 0)
      ) {
        if (f.stateTimer < 0.22) {
          return 'getup';
        }
        if (f.stateTimer < 0.56) {
          return 'kneel';
        }
      }
      // Pop-Man, Smoke, Stone Hands, Sweet Science, The Champ, Dragon, Street Boxing Clowns & Elite Street Boxers push up right before getting back up
      if (
        (f.palette === 'hero' ||
          f.palette === 'champ_joe' ||
          f.palette === 'champ_stone' ||
          f.palette === 'champ_sugar' ||
          f.palette === 'champ_champ' ||
          f.palette === 'champ_pacman' ||
          f.palette === 'champ_hitman' ||
          f.palette === 'dragon' ||
          f.palette === 'ghost' ||
          f.palette === 'mask_up' ||
          f.palette === 'coach' ||
          f.palette === 'white_tiger' ||
          f.palette === 'street_red' ||
          f.palette === 'street_yellow' ||
          f.palette === 'street_purple' ||
          f.palette === 'street_black' ||
          isStreetClownBrawler) &&
        f.z === 0 &&
        f.stateTimer <
          (f.palette === 'champ_joe' ||
          f.palette === 'champ_stone' ||
          f.palette === 'champ_champ' ||
          f.palette === 'coach' ||
          f.palette === 'white_tiger' ||
          f.palette === 'street_red'
            ? 0.48
            : f.palette === 'street_yellow' ||
              f.palette === 'street_purple' ||
              f.palette === 'street_black'
            ? 0.34
            : 0.4) &&
        (f.hp > 0 || f.knockdownsLeft > 0)
      ) {
        return 'kneel';
      }
      // Clown Boxer gets up onto all fours right before jumping back on his tricycle
      if (
        f.palette === 'clown_boxer' &&
        f.z === 0 &&
        f.stateTimer < 0.38 &&
        (f.hp > 0 || f.knockdownsLeft > 0)
      ) {
        return 'kneel';
      }
      return 'down';
    }
    if (
      this.finalKoSlowMo &&
      !this.finalKoSlowMo.settled &&
      ((this.finalKoSlowMo.loser === 'player' && f.isPlayer) ||
        (this.finalKoSlowMo.loser === 'enemy' && !f.isPlayer && f === this.enemies[0]))
    ) {
      const progress = Math.min(
        1,
        this.finalKoSlowMo.elapsed / Math.max(0.01, this.finalKoSlowMo.slideDuration)
      );
      return this.getFinalKoImpactPose(f, progress);
    }
    if (f.state === 'hit') {
      if (
        (f.palette === 'clown_boxer' ||
          f.palette === 'clown_trike' ||
          f.palette === 'twin_guard' ||
          f.palette === 'champ_pacman' ||
          f.palette === 'champ_hitman' ||
          f.palette === 'champ_gypsy' ||
          f.palette === 'champ_greatest' ||
          f.palette === 'champ_champ' ||
          f.palette === 'dragon' ||
          f.palette === 'ghost' ||
          f.palette === 'mask_up' ||
          f.palette === 'white_tiger' ||
          f.palette === 'street_yellow' ||
          f.palette === 'street_purple' ||
          f.palette === 'street_black' ||
          f.palette === 'brawler_alley' ||
          f.palette === 'alley_dog' ||
          f.palette === 'rottweiler' ||
          isStreetClownBrawler) &&
        f.stateTimer >
          (f.palette === 'champ_greatest'
            ? 0.22
            : f.palette === 'champ_champ'
            ? 0.24
            : 0.34)
      ) {
        return 'stagger';
      }
      return f.palette === 'street_red' && f.flashTimer <= 0 ? 'stagger' : 'hit';
    }
    if (f.state === 'guard') return 'guard';
    if (f.state === 'dodge') return 'dodge';
    if (f.state === 'victory') return 'victory';
    if (f.state === 'attack') {
      if (f.attackKind === 'jab') return 'jab';
      if (f.attackKind === 'cross') return 'cross';
      if (f.attackKind === 'hook') return 'hook';
      if (f.attackKind === 'uppercut_left') return 'uppercut_left';
      if (f.attackKind === 'uppercut_right') return 'uppercut_right';
      if (f.attackKind === 'body_blast_jab') return 'body_blast_jab';
      if (f.attackKind === 'body_blast_cross') return 'body_blast_cross';
      if (f.attackKind === 'super_straight' && f.palette === 'white_tiger') {
        return 'uppercut_right';
      }
      if (f.attackKind === 'super_straight' && f.palette === 'twin_guard') {
        return 'twin_spin';
      }
      if (f.attackKind === 'straight' || f.attackKind === 'super_straight') {
        if (f.isPlayer && f.palette === 'hero') {
          const activeId = this.heroSuperActiveId ?? this.equippedSuperPunch;
          if (activeId === 'smoke_hook') {
            return this.heroSuperStage >= 3
              ? 'hero_smoke_3'
              : this.heroSuperStage === 2
              ? 'hero_smoke_2'
              : 'hero_smoke_1';
          }
          if (activeId === 'stone_breaker') {
            return this.heroSuperStage >= 2 ? 'hero_stone_2' : 'hero_stone_1';
          }
          if (activeId === 'gypsy_boom') {
            return this.heroSuperStage >= 2 ? 'hero_gypsy_2' : 'hero_gypsy_1';
          }
          if (activeId === 'hitman_body') {
            return this.heroSuperStage >= 2 ? 'hero_hitman_2' : 'hero_hitman_1';
          }
          if (activeId === 'popman_pop') {
            return 'hero_popman_flurry';
          }
          if (activeId === 'sweet_flurry') {
            return 'hero_sweet_cross';
          }
          if (activeId === 'greatest_sting') {
            return 'hero_greatest_sting';
          }
          if (activeId === 'champ_gold') {
            return 'hero_champ_gold';
          }
          if (activeId === 'bigg_club') {
            return 'hero_bigg_slam';
          }
          return getSuperPunchSpec(activeId).pose;
        }
        return 'straight';
      }
    }
    if (
      this.hasCustomDizzySprites(f.palette) &&
      (f.dizzyTimer ?? 0) > 0 &&
      (f.state === 'idle' || f.state === 'walk')
    ) {
      return 'dizzy';
    }
    if (f.state === 'walk') {
      if (f.palette === 'champ_gypsy' && (f.gypsyCelebrateTimer ?? 0) > 0) {
        return 'victory';
      }
      const isMonkeyPal =
        f.palette === 'monkey_red' ||
        f.palette === 'monkey_blue' ||
        f.palette === 'monkey_gold';
      const frame =
        Math.floor(
          f.animTimer *
            (f.palette === 'white_tiger'
              ? 13
              : f.palette === 'ghost'
              ? 11
              : isMonkeyPal
              ? 14
              : f.palette === 'mask_up'
              ? 12
              : 9)
        ) % 4;
      return `walk${frame}` as FighterPose;
    }
    return Math.floor(f.animTimer * 4) % 2 === 0 ? 'idle0' : 'idle1';
  }

  public render(ctx: CanvasRenderingContext2D, metrics: ViewportMetrics): void {
    ctx.imageSmoothingEnabled = false;
    const stage = this.stages[this.stageIndex];
    const shakeX =
      this.shakeTimer > 0
        ? Math.round((Math.random() - 0.5) * this.shakeMagnitude * 2)
        : 0;
    const shakeY =
      this.shakeTimer > 0
        ? Math.round((Math.random() - 0.5) * this.shakeMagnitude * 2)
        : 0;

    ctx.save();
    ctx.translate(shakeX, shakeY);

    const useChampRooftop = this.isStage9ChampRooftopActive();
    let stage9CheerMood: PenthouseCheerMood = 'cheering';
    let stage9ShowGirlfriend = false;
    if (stage.stageNumber === 9) {
      const champIsPlayer = this.player.palette === 'champ_champ';
      const champEnemy =
        this.enemies.find((e) => e.palette === 'champ_champ') ?? null;
      stage9ShowGirlfriend =
        this.mode === 'VS'
          ? champIsPlayer || this.vsConfig?.opponentPalette === 'champ_champ'
          : this.enteredChampRooftop ||
            champEnemy !== null ||
            this.lastActiveEnemy?.palette === 'champ_champ';
      const champFighter = champIsPlayer ? this.player : champEnemy;
      const champLost = champIsPlayer
        ? this.gameOverTriggered ||
          this.postFightAction === 'game_over' ||
          this.player.hp <= 0 ||
          this.finalKoSlowMo?.loser === 'player' ||
          this.boutReset?.loser === 'player'
        : (this.champPenthouseCutscenePlayed &&
            this.enteredPenthouseRing &&
            stage9ShowGirlfriend &&
            !champEnemy) ||
          (champEnemy !== null && champEnemy.hp <= 0) ||
          this.finalKoSlowMo?.loser === 'enemy' ||
          this.boutReset?.loser === 'enemy' ||
          this.stageTransitionQueued ||
          this.postFightAction === 'victory' ||
          this.postFightAction === 'stage_clear';
      const champWon = champIsPlayer
        ? this.stageTransitionQueued ||
          this.postFightAction === 'victory' ||
          this.finalKoSlowMo?.loser === 'enemy' ||
          this.boutReset?.loser === 'enemy' ||
          this.player.state === 'victory'
        : this.gameOverTriggered ||
          this.postFightAction === 'game_over' ||
          this.player.hp <= 0 ||
          this.finalKoSlowMo?.loser === 'player' ||
          this.boutReset?.loser === 'player' ||
          champEnemy?.state === 'victory';

      if (champLost) {
        stage9CheerMood = 'crying';
      } else if (champWon) {
        stage9CheerMood = 'celebrating';
      } else if (
        champFighter?.state === 'hit' &&
        champFighter.hp <= champFighter.maxHp * 0.45
      ) {
        stage9CheerMood = 'shocked';
      } else if (
        (champIsPlayer ? this.enemies[0]?.state === 'hit' : this.player.state === 'hit') ||
        champFighter?.state === 'attack'
      ) {
        stage9CheerMood = 'hype';
      }
    }

    renderStreetBackground(
      ctx,
      this.cameraX,
      this.time,
      stage.stageNumber,
      stage.skyTop,
      stage.skyMid,
      stage.skyTint,
      metrics,
      useChampRooftop,
      stage9CheerMood,
      stage9ShowGirlfriend
    );

    type DrawItem = {
      y: number;
      draw: () => void;
    };
    const drawList: DrawItem[] = [];

    const getElev = (worldX: number) =>
      stage.stageNumber === 9 ? getStage8StairElevation(worldX, this.cameraX) : 0;

    for (const prop of this.props) {
      const sx = prop.x - this.cameraX;
      if (sx < -36 || sx > metrics.viewW + 36) continue;
      const screenY = metrics.laneTop + prop.y - getElev(prop.x);
      drawList.push({
        y: prop.kind === 'crate' && (prop.breakTimer ?? 0) > 0 ? prop.y - 1 : prop.y,
        draw: () => {
          const bob =
            prop.kind !== 'crate'
              ? Math.sin(this.time * 5 + prop.bobOffset) * 2
              : 0;
          if (prop.kind === 'crate') {
            const bt = prop.breakTimer ?? 0;
            const maxHp = prop.maxHp ?? 20;
            const crateStage: 0 | 1 | 2 | 3 =
              bt > 0.25
                ? 2
                : bt > 0
                ? 3
                : prop.hp < maxHp
                ? 1
                : 0;
            const alpha = bt > 0 && bt < 0.14 ? bt / 0.14 : 1;
            const hf = prop.hitFlashTimer ?? 0;
            const shakeX =
              hf > 0 && bt <= 0 ? Math.round(Math.sin(hf * 90) * 2.5) : 0;
            drawPropSprite(ctx, prop.kind, sx, screenY, 0, {
              crateStage,
              alpha,
              shakeX,
            });
          } else {
            const airZ = prop.z ?? 0;
            if (airZ > 1) {
              ctx.save();
              ctx.fillStyle = 'rgba(2, 6, 23, 0.35)';
              ctx.beginPath();
              ctx.ellipse(
                sx,
                screenY,
                Math.max(4, 9 - airZ * 0.08),
                Math.max(1.5, 3 - airZ * 0.03),
                0,
                0,
                Math.PI * 2
              );
              ctx.fill();
              ctx.restore();
            }
            drawPropSprite(ctx, prop.kind, sx, screenY - airZ, airZ > 0 ? 0 : bob);
          }
        },
      });
    }

    const duelOpp = this.getDuelOpponent();
    const showDuelLockOn =
      duelOpp !== null &&
      this.boutReset === null &&
      this.preSubBossFade === null &&
      this.finalKoSlowMo === null &&
      duelOpp.state !== 'knockdown' &&
      this.player.state !== 'knockdown' &&
      this.player.state !== 'victory';

    // Faint floor lock-on sightline connecting the two circling 1-on-1 fighters
    if (showDuelLockOn && duelOpp) {
      const pSx = this.player.x - this.cameraX;
      const pSy = metrics.laneTop + this.player.y - getElev(this.player.x);
      const oSx = duelOpp.x - this.cameraX;
      const oSy = metrics.laneTop + duelOpp.y - getElev(duelOpp.x);
      drawList.push({
        y: -5,
        draw: () => {
          ctx.save();
          ctx.strokeStyle = 'rgba(250, 204, 21, 0.24)';
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 4]);
          ctx.beginPath();
          ctx.moveTo(Math.round(pSx), Math.round(pSy));
          ctx.lineTo(Math.round(oSx), Math.round(oSy));
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        },
      });
    }

    const allFighters = [this.player, ...this.enemies];
    for (const f of allFighters) {
      const sx = f.x - this.cameraX;
      if (sx < -72 || sx > metrics.viewW + 72) continue;
      const screenY = metrics.laneTop + f.y - getElev(f.x);
      const lockTarget =
        showDuelLockOn && duelOpp
          ? f.isPlayer
            ? duelOpp
            : f.id === duelOpp.id
            ? this.player
            : null
          : null;
      const isMonkeySlamming =
        (f.palette === 'monkey_red' ||
          f.palette === 'monkey_blue' ||
          f.palette === 'monkey_gold') &&
        f.state === 'attack' &&
        f.attackKind === 'straight';
      drawList.push({
        y: isMonkeySlamming ? f.y + 4 : f.y,
        draw: () => {
          const shadowScale = Math.max(0.5, 1 - f.z / 80);
          ctx.fillStyle = 'rgba(0,0,0,0.42)';
          ctx.fillRect(
            Math.round(sx - 14 * shadowScale),
            Math.round(screenY - 2),
            Math.round(28 * shadowScale),
            4
          );

          // Floor 1-on-1 lock-on ring + directional facing wedge aimed directly at the opponent at any 360° angle
          if (lockTarget) {
            const ldx = lockTarget.x - f.x;
            const ldy = lockTarget.y - f.y;
            const ang = Math.atan2(ldy, ldx);
            const isAtk = f.state === 'attack';
            const ringColor = f.isPlayer ? '#38bdf8' : '#facc15';
            ctx.save();
            ctx.strokeStyle = f.isPlayer
              ? isAtk
                ? 'rgba(56, 189, 248, 0.85)'
                : 'rgba(56, 189, 248, 0.55)'
              : isAtk
              ? 'rgba(250, 204, 21, 0.85)'
              : 'rgba(250, 204, 21, 0.55)';
            ctx.lineWidth = isAtk ? 1.5 : 1;
            ctx.beginPath();
            ctx.ellipse(Math.round(sx), Math.round(screenY), 18, 6.5, 0, 0, Math.PI * 2);
            ctx.stroke();

            // Bright facing chevron right on the ring edge aimed straight at lockTarget (extends on punches!)
            const tipReachX = isAtk ? 27 : 23;
            const tipReachY = isAtk ? 11 : 9;
            const tipX = sx + Math.cos(ang) * tipReachX;
            const tipY = screenY + Math.sin(ang) * tipReachY;
            const leftX = sx + Math.cos(ang - 0.35) * 16.5;
            const leftY = screenY + Math.sin(ang - 0.35) * 6.2;
            const rightX = sx + Math.cos(ang + 0.35) * 16.5;
            const rightY = screenY + Math.sin(ang + 0.35) * 6.2;
            ctx.fillStyle = ringColor;
            ctx.beginPath();
            ctx.moveTo(tipX, tipY);
            ctx.lineTo(leftX, leftY);
            ctx.lineTo(rightX, rightY);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          }

          const isRecoveryBlink =
            f.invulnTimer > 0.28 &&
            f.state !== 'dodge' &&
            f.state !== 'attack' &&
            Math.floor(this.time * 12) % 2 === 0;

          const pose = this.getPoseForFighter(f);
          const isDizzyActive =
            (f.dizzyTimer ?? 0) > 0 &&
            f.state !== 'knockdown' &&
            f.state !== 'victory';
          const hasCustomDizzy = this.hasCustomDizzySprites(f.palette);
          const dizzyWobbleX =
            isDizzyActive && !hasCustomDizzy
              ? Math.round(Math.sin(this.time * 13 + (f.isPlayer ? 0 : 1.7)) * 1.5)
              : 0;

          // Slow-Motion Final KO translucent impact afterimages trailing behind the sliding fighter
          if (
            this.finalKoSlowMo &&
            !this.finalKoSlowMo.settled &&
            ((this.finalKoSlowMo.loser === 'player' && f.isPlayer) ||
              (this.finalKoSlowMo.loser === 'enemy' && !f.isPlayer && f === this.enemies[0]))
          ) {
            for (const tr of this.finalKoSlowMo.trail) {
              if (tr.alpha <= 0.02) continue;
              const tsx = tr.x - this.cameraX;
              const tsy = metrics.laneTop + tr.y - getElev(tr.x);
              ctx.save();
              ctx.translate(Math.round(tsx), Math.round(tsy));
              if (tr.facing === -1) {
                ctx.scale(-1, 1);
              }
              ctx.globalAlpha = tr.alpha;
              drawFighterToCanvas(ctx, f.palette, tr.pose, f.animTimer, f.isBoss);
              ctx.restore();
            }
          }

          ctx.save();
          ctx.translate(Math.round(sx) + dizzyWobbleX, Math.round(screenY - f.z));
          if (f.facing === -1) {
            ctx.scale(-1, 1);
          }

          // Dynamic 360° angled sprite manipulation (strictly for 1-on-1 bouts: Sub-Bosses, Champions, Versus):
          // turns torso into a 3/4 perspective stance and pitches/leans the sprite directly along any degree toward the opponent!
          let punchAimAngle = 0;
          let punchAbsVert = 0;
          if (lockTarget && f.state !== 'knockdown' && f.state !== 'victory') {
            const toX = lockTarget.x - f.x;
            const toY = lockTarget.y - f.y;
            const toDist = Math.hypot(toX, toY) || 1;
            const vertSin = Math.max(-1, Math.min(1, toY / Math.max(16, toDist)));
            const absVert = Math.abs(vertSin);
            const isPunching = f.state === 'attack';
            punchAimAngle = Math.atan2(toY, toX);
            punchAbsVert = absVert;

            // Smooth 3/4 torso foreshortening + subtle 2.5D depth scaling + directional shear & lean
            const bodyTilt = vertSin * (isPunching ? 0.15 : 0.06);
            const pitchSkewY = vertSin * (isPunching ? 0.44 : 0.28);
            const stanceSkewX = -vertSin * (isPunching ? 0.09 : 0.05);
            const scaleX = 1 - absVert * (isPunching ? 0.16 : 0.22);
            const scaleY = 1 + vertSin * 0.055;

            ctx.rotate(bodyTilt);
            ctx.transform(1, pitchSkewY, stanceSkewX, 1, 0, 0);
            ctx.scale(scaleX, scaleY);
          }

          if (f.flashTimer > 0 || f.state === 'dodge' || isRecoveryBlink) {
            ctx.globalAlpha = isRecoveryBlink ? 0.68 : 0.78;
          }
          let drawAnimTimer = f.animTimer;
          if (
            f.palette === 'champ_champ' &&
            f.state === 'attack' &&
            f.attackKind === 'uppercut_right'
          ) {
            const koHold = this.getChampKoHoldDuration();
            drawAnimTimer =
              f.animTimer < koHold ? 0.05 : 0.13 + (f.animTimer - koHold);
          }
          drawFighterToCanvas(ctx, f.palette, pose, drawAnimTimer, f.isBoss);
          ctx.restore();

          // Crisp angled punch speed-line swoosh along the exact 360° firing line when punching on an angle in 1-on-1 bouts
          if (
            lockTarget &&
            f.state === 'attack' &&
            punchAbsVert >= 0.2 &&
            f.animTimer < 0.22
          ) {
            const alpha = Math.max(0, 1 - f.animTimer / 0.22) * 0.72;
            const originX = Math.round(sx);
            const originY = Math.round(screenY - f.z - 32);
            const dirX = Math.cos(punchAimAngle);
            const dirY = Math.sin(punchAimAngle) * 0.82;
            const perpX = -dirY;
            const perpY = dirX;
            const len = f.attackKind === 'jab' || f.attackKind === 'cross' ? 24 : 32;
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.strokeStyle = f.isPlayer ? '#7dd3fc' : '#fde047';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(originX + dirX * 10, originY + dirY * 10);
            ctx.lineTo(originX + dirX * len, originY + dirY * len);
            ctx.stroke();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(originX + dirX * 12 + perpX * 3, originY + dirY * 12 + perpY * 3);
            ctx.lineTo(originX + dirX * (len - 4) + perpX * 2, originY + dirY * (len - 4) + perpY * 2);
            ctx.moveTo(originX + dirX * 12 - perpX * 3, originY + dirY * 12 - perpY * 3);
            ctx.lineTo(originX + dirX * (len - 4) - perpX * 2, originY + dirY * (len - 4) - perpY * 2);
            ctx.stroke();
            ctx.restore();
          }

          if (isDizzyActive) {
            const headX = Math.round(sx);
            const headY = Math.round(screenY - f.z - 70);
            if (!hasCustomDizzy) {
              for (let s = 0; s < 3; s++) {
                const ang = this.time * 6.5 + (s * Math.PI * 2) / 3;
                const starX = Math.round(headX + Math.cos(ang) * 13);
                const starY = Math.round(headY + Math.sin(ang) * 3.5);
                ctx.fillStyle = '#0f172a';
                ctx.fillRect(starX - 2, starY - 2, 5, 5);
                ctx.fillStyle = '#fde047';
                ctx.fillRect(starX - 1, starY - 1, 3, 3);
                ctx.fillRect(starX, starY - 2, 1, 5);
                ctx.fillRect(starX - 2, starY, 5, 1);
              }
            }
            const frac = Math.max(0, Math.min(1, (f.dizzyTimer ?? 0) / 3.0));
            const barW = 30;
            const barX = headX - Math.floor(barW / 2);
            const barY = headY - 10;
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(barX - 1, barY - 1, barW + 2, 5);
            ctx.fillStyle = '#334155';
            ctx.fillRect(barX, barY, barW, 3);
            ctx.fillStyle = frac < 0.35 ? '#38bdf8' : '#facc15';
            ctx.fillRect(barX, barY, Math.round(barW * frac), 3);
            ctx.font = 'bold 7px monospace';
            ctx.textAlign = 'center';
            const label = `DIZZY ${(f.dizzyTimer ?? 0).toFixed(1)}s`;
            ctx.fillStyle = '#0f172a';
            ctx.fillText(label, headX + 1, barY - 2);
            ctx.fillStyle = '#fde047';
            ctx.fillText(label, headX, barY - 3);
          }
        },
      });
    }

    // Top-band parade clowns ride left-to-right behind the active fighters along the upper curb
    for (const rc of this.rideThroughClowns) {
      if (rc.band !== 'top') continue;
      const sx = rc.x - this.cameraX;
      if (sx < -60 || sx > metrics.viewW + 60) continue;
      const screenY = metrics.laneTop + 4;
      drawList.push({
        y: -10,
        draw: () => {
          ctx.fillStyle = 'rgba(0,0,0,0.34)';
          ctx.fillRect(Math.round(sx - 10), Math.round(screenY - 2), 20, 3);
          const walkFrames: FighterPose[] = ['walk0', 'walk1', 'walk2', 'walk3'];
          const pose = walkFrames[Math.floor(rc.animTimer * 8) % 4];
          ctx.save();
          ctx.translate(Math.round(sx), Math.round(screenY));
          ctx.scale(0.76, 0.76);
          drawFighterToCanvas(ctx, 'clown_trike', pose, rc.animTimer, false);
          ctx.restore();
        },
      });
    }

    for (const fb of this.fireballs) {
      const sx = fb.x - this.cameraX;
      if (sx < -24 || sx > metrics.viewW + 24) continue;
      const screenY = metrics.laneTop + fb.y - getElev(fb.x);
      drawList.push({
        y: fb.y + 1,
        draw: () => {
          ctx.fillStyle = 'rgba(249, 115, 22, 0.32)';
          ctx.fillRect(Math.round(sx - 6), Math.round(screenY - 2), 12, 3);
          drawFireballSprite(ctx, sx, screenY - fb.z, fb.animTimer, fb.vx);
        },
      });
    }

    for (const bt of this.brickThrowers) {
      const sx = bt.x - this.cameraX;
      if (sx < -60 || sx > metrics.viewW + 60) continue;
      const screenY = metrics.laneTop + bt.y - getElev(bt.x);
      drawList.push({
        y: bt.y,
        draw: () => {
          ctx.fillStyle = 'rgba(0,0,0,0.42)';
          ctx.fillRect(Math.round(sx - 12), Math.round(screenY - 2), 24, 4);
          ctx.save();
          ctx.translate(Math.round(sx), Math.round(screenY - bt.z));
          if (bt.facing === -1) {
            ctx.scale(-1, 1);
          }
          if (bt.flashTimer > 0) {
            ctx.globalAlpha = 0.72;
          }
          drawBrickThrowerSprite(
            ctx,
            bt.state,
            bt.hasThrown,
            bt.animTimer,
            bt.variant,
            bt.stateTimer,
            Math.abs(bt.vx) > 8 || Math.abs(bt.vy) > 8
          );
          ctx.restore();
        },
      });
    }

    for (const brk of this.bricks) {
      const sx = brk.x - this.cameraX;
      if (sx < -24 || sx > metrics.viewW + 24) continue;
      const screenY = metrics.laneTop + brk.y - getElev(brk.x);
      drawList.push({
        y: brk.y + 1,
        draw: () => {
          ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
          ctx.fillRect(Math.round(sx - 5), Math.round(screenY - 2), 10, 3);
          drawBrickProjectileSprite(
            ctx,
            sx,
            screenY - brk.z,
            brk.animTimer,
            brk.vx,
            brk.variant
          );
        },
      });
    }

    drawList.sort((a, b) => a.y - b.y);
    for (const item of drawList) {
      item.draw();
    }

    if (stage.stageNumber === 1) {
      renderStage1SmokesGymForeground(ctx, this.cameraX, this.time, metrics);
    } else if (stage.stageNumber === 2) {
      renderStage2StoneHandsGymForeground(ctx, this.cameraX, this.time, metrics);
    } else if (stage.stageNumber === 3) {
      renderStage3HitmanGymForeground(ctx, this.cameraX, this.time, metrics);
    } else if (stage.stageNumber === 4) {
      renderStage4GymForeground(ctx, this.cameraX, this.time, metrics);
    } else if (stage.stageNumber === 5) {
      renderStage5SweetScienceGymForeground(ctx, this.cameraX, this.time, metrics);
    } else if (stage.stageNumber === 6) {
      renderStage6CarnivalForeground(ctx, this.cameraX, this.time, metrics);
      // Bottom-band parade clowns ride left-to-right across the foreground bottom of the screen
      for (const rc of this.rideThroughClowns) {
        if (rc.band !== 'bottom') continue;
        const sx = rc.x - this.cameraX;
        if (sx < -60 || sx > metrics.viewW + 60) continue;
        const screenY = metrics.viewH - 2;
        ctx.fillStyle = 'rgba(0,0,0,0.42)';
        ctx.fillRect(Math.round(sx - 12), Math.round(screenY - 3), 24, 3);
        const walkFrames: FighterPose[] = ['walk0', 'walk1', 'walk2', 'walk3'];
        const pose = walkFrames[Math.floor(rc.animTimer * 8) % 4];
        ctx.save();
        ctx.translate(Math.round(sx), Math.round(screenY));
        ctx.scale(0.84, 0.84);
        drawFighterToCanvas(ctx, 'clown_trike', pose, rc.animTimer, false);
        ctx.restore();
      }
    } else if (stage.stageNumber === 7) {
      renderStage7BackyardForeground(ctx, this.cameraX, this.time, metrics);
    } else if (stage.stageNumber === 8) {
      renderStage7RingForeground(ctx, this.cameraX, metrics);
    } else if (stage.stageNumber === 9) {
      renderStage8NycForeground(
        ctx,
        this.cameraX,
        this.time,
        metrics,
        stage9CheerMood,
        stage9ShowGirlfriend,
        useChampRooftop
      );
    }

    for (const pt of this.particles) {
      const sx = Math.round(pt.x - this.cameraX);
      const sy = Math.round(metrics.laneTop + pt.y - pt.z - getElev(pt.x));
      ctx.fillStyle = pt.color;
      ctx.fillRect(sx, sy, pt.size, pt.size);
    }

    for (const sp of this.impactSprays) {
      const sx = Math.round(sp.x - this.cameraX);
      const sy = Math.round(metrics.laneTop + sp.y - sp.z - getElev(sp.x));
      drawImpactSpray(ctx, sp, sx, sy);
    }

    ctx.font = 'bold 8px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    for (const ft of this.floatingTexts) {
      const sx = Math.round(ft.x - this.cameraX);
      const sy = Math.round(metrics.laneTop + ft.y - ft.zOffset - getElev(ft.x));
      ctx.fillStyle = '#09090b';
      ctx.fillText(ft.text, sx + 1, sy + 1);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, sx, sy);
    }

    // Dramatic arcade impact flash & ring vignette while Slow-Motion Final Knock Out slide is active
    if (this.finalKoSlowMo && !this.finalKoSlowMo.settled) {
      const s = this.finalKoSlowMo;
      if (s.elapsed < 0.24) {
        const flashAlpha = (1 - s.elapsed / 0.24) * 0.36;
        ctx.fillStyle = `rgba(255, 248, 214, ${flashAlpha.toFixed(3)})`;
        ctx.fillRect(0, 0, metrics.viewW, metrics.viewH);
      }
      const vig = ctx.createRadialGradient(
        metrics.viewW * 0.5,
        metrics.viewH * 0.52,
        metrics.viewW * 0.2,
        metrics.viewW * 0.5,
        metrics.viewH * 0.52,
        metrics.viewW * 0.7
      );
      vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vig.addColorStop(1, 'rgba(18, 6, 4, 0.42)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, metrics.viewW, metrics.viewH);
    }

    if (
      !(stage.stageNumber === 1 && this.enteredSmokesGym) &&
      !(stage.stageNumber === 2 && this.enteredStoneHandsGym) &&
      !(stage.stageNumber === 3 && this.enteredHitmanGym) &&
      !(stage.stageNumber === 4 && this.enteredPopManGym) &&
      !(stage.stageNumber === 5 && this.enteredSweetScienceGym) &&
      !(stage.stageNumber === 6 && this.enteredCarnivalTent) &&
      !(stage.stageNumber === 7 && this.bigGBackyardCutscenePlayed) &&
      !(stage.stageNumber === 8 && this.enteredLouisvilleRing) &&
      !(stage.stageNumber === 9 && this.enteredPenthouseRing) &&
      this.lockedCameraX === null &&
      this.enemies.length === 0 &&
      !this.stageTransitionQueued &&
      this.preSubBossFade === null &&
      Math.floor(this.time * 4) % 2 === 0
    ) {
      ctx.fillStyle = '#09090b';
      ctx.fillRect(metrics.viewW - 52, metrics.laneTop - 42, 42, 18);
      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 9px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('GO >', metrics.viewW - 31, metrics.laneTop - 29);
    }

    ctx.restore();

    const effectiveFadeAlpha = this.cutscene !== null ? 1 : this.screenFadeAlpha;
    if (effectiveFadeAlpha > 0.004) {
      ctx.save();
      ctx.fillStyle = `rgba(0, 0, 0, ${Math.min(1, Math.max(0, effectiveFadeAlpha))})`;
      ctx.fillRect(0, 0, metrics.viewW, metrics.viewH);
      ctx.restore();
    }
  }

  public getHudSnapshot(): HudSnapshot {
    const stage = this.stages[this.stageIndex];
    const enemyTarget =
      this.lastActiveEnemy &&
      this.enemies.some((e) => e.id === this.lastActiveEnemy?.id)
        ? this.lastActiveEnemy
        : this.enemies[0] ?? null;

    return {
      mode: this.mode,
      playerName: this.player.name,
      playerPalette: this.player.palette,
      hp: this.player.hp,
      maxHp: this.player.maxHp,
      stamina: Math.round(this.player.stamina),
      maxStamina: this.player.maxStamina,
      powerMeter: Math.round(this.player.powerMeter),
      score: this.score,
      comboCount: this.comboCount,
      stageNumber: stage.stageNumber,
      totalStages: this.stages.length,
      stageTitle:
        this.mode === 'VS'
          ? `VS · ${
              stage.stageNumber === 1
                ? "SMOKE'S BOXING GYM"
                : stage.stageNumber === 2
                ? 'STONE HANDS GYM'
                : stage.stageNumber === 3
                ? 'HITMAN GYM'
                : stage.stageNumber === 4
                ? 'POP-MAN GYM'
                : stage.stageNumber === 5
                ? 'SWEET SCIENCE GYM'
                : stage.stageNumber === 6
                ? 'CARNIVAL TENT'
                : stage.stageNumber === 7
                ? 'BACKYARD RING'
                : stage.stageNumber === 8
                ? 'THE COLISEUM'
                : stage.stageNumber === 9
                ? this.isStage9ChampRooftopActive()
                  ? 'CHAMP ROOFTOP'
                  : 'CHAMP PENTHOUSE'
                : stage.title
            }`
          : stage.stageNumber === 1 && this.enteredSmokesGym
          ? "SMOKE'S BOXING GYM"
          : stage.stageNumber === 2 && this.enteredStoneHandsGym
          ? 'STONE HANDS GYM'
          : stage.stageNumber === 3 && this.enteredHitmanGym
          ? 'HITMAN GYM'
          : stage.stageNumber === 4
          ? this.cameraX >= STAGE4_GYM_CAMERA_THRESHOLD
            ? 'POP-MAN GYM'
            : 'ASIAN MARKET'
          : stage.stageNumber === 5 && this.enteredSweetScienceGym
          ? 'SWEET SCIENCE GYM'
          : stage.stageNumber === 6 && this.cameraX >= STAGE6_TENT_CAMERA_THRESHOLD
          ? 'CARNIVAL TENT'
          : stage.stageNumber === 7
          ? this.cameraX >= STAGE7_BACKYARD_CAMERA_THRESHOLD
            ? "BIG G'S BACKYARD"
            : 'SUBURBAN STREET'
          : stage.stageNumber === 8
          ? this.enteredLouisvilleRing
            ? 'THE COLISEUM'
            : 'LOUISVILLE SQUARE'
          : stage.stageNumber === 9
          ? getStage8Zone(this.cameraX) === 'nyc_rooftop'
            ? this.isStage9ChampRooftopActive()
              ? 'CHAMP ROOFTOP'
              : 'CHAMP PENTHOUSE'
            : getStage8Zone(this.cameraX) === 'skyscraper_hall'
            ? 'SKYSCRAPER TOWER'
            : getStage8Zone(this.cameraX) === 'subway_stairs'
            ? 'SUBWAY STEPS'
            : getStage8Zone(this.cameraX) === 'subway_station'
            ? 'SUBWAY STATION'
            : 'NYC SUBWAY CAR'
          : stage.title,
      championName: stage.championName,
      goArrowVisible:
        !(stage.stageNumber === 1 && this.enteredSmokesGym) &&
        !(stage.stageNumber === 2 && this.enteredStoneHandsGym) &&
        !(stage.stageNumber === 3 && this.enteredHitmanGym) &&
        !(stage.stageNumber === 4 && this.enteredPopManGym) &&
        !(stage.stageNumber === 5 && this.enteredSweetScienceGym) &&
        !(stage.stageNumber === 6 && this.enteredCarnivalTent) &&
        !(stage.stageNumber === 7 && this.bigGBackyardCutscenePlayed) &&
        !(stage.stageNumber === 8 && this.enteredLouisvilleRing) &&
        !(stage.stageNumber === 9 && this.enteredPenthouseRing) &&
        this.lockedCameraX === null &&
        this.enemies.length === 0 &&
        !this.stageTransitionQueued &&
        this.preSubBossFade === null,
      activeEnemy: enemyTarget
        ? {
            name: enemyTarget.name,
            hp: Math.max(0, enemyTarget.hp),
            maxHp: enemyTarget.maxHp,
            palette: enemyTarget.palette,
            isBoss: enemyTarget.isBoss,
          }
        : null,
      announcement: this.screenFadeAlpha < 0.72 ? this.announcement : null,
      cutscene: this.cutscene,
      bodyBlastUnlocked: this.bodyBlastUnlocked,
      equippedSuperPunch: this.equippedSuperPunch,
      unlockedSuperPunches: getUnlockedSuperPunches(this.unlockedChampions).map(
        (sp) => sp.id
      ),
      superPunchUses: { ...this.superPunchUses },
      bout: this.boutActive
        ? {
            round: this.boutRound,
            playerWins: this.playerBoutWins,
            enemyWins: this.enemyBoutWins,
          }
        : null,
      canRetryChampion: this.canRetryChampion(),
      storyRematchKind: this.getStoryRematchTarget()?.kind ?? null,
      storyRematchLabel: this.getStoryRematchTarget()?.label ?? null,
      upgradeLevels: { ...this.upgradeLevels },
    };
  }
}
