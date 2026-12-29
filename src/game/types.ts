export type GamePhase =
  | 'TITLE_MENU'
  | 'STORY_INTRO'
  | 'PLAYING'
  | 'STAGE_CLEAR'
  | 'PAUSED'
  | 'VICTORY'
  | 'GAME_OVER';

export type Difficulty = 'ROOKIE' | 'CONTENDER' | 'CHAMPION';

export type GameMode = 'STORY' | 'VS';

export type ChampionPaletteId =
  | 'champ_joe' // Smoke (Green/white trunks)
  | 'champ_stone' // Stone Hands (White/red trunks, dark beard)
  | 'champ_hitman' // Hitman (Curly afro, dark gold-trim trunks)
  | 'champ_pacman' // Pop-Man (Blue/red trunks, Pop-Man Gym champion)
  | 'champ_sugar' // Sweet Science (Purple/gold trunks, flat-top)
  | 'champ_gypsy' // Gypsy King (Bald, thick brown beard, Union Jack trunks)
  | 'street_red' // Big G - Bald muscular dark-brown champion, red/white trunks
  | 'champ_greatest' // The Greatest (White/black trunks)
  | 'champ_champ'; // The Champ (Black/gold trunks, sparkling gold wraps)

export type FighterPaletteId =
  | 'hero' // Under Dog (Dark blue trunks, grey beard, white wraps)
  // Top-row street fighters
  | 'street_black' // Bald tan brawler, black/gold trunks
  | 'street_purple' // Flattop brown brawler, purple/gold trunks
  | 'street_yellow' // Curly hair + mustache brawler, yellow/red trunks
  // Boxer Monkeys
  | 'monkey_red' // Circus Boxer Monkey (Chestnut fur, red/gold trunks & gloves)
  | 'monkey_blue' // Midnight Boxer Monkey (Dark fur, blue/gold trunks & gloves)
  | 'monkey_gold' // Golden Boxer Monkey (Tawny fur, emerald/gold trunks & gloves)
  // Round-specific added street/carnival/club brawlers
  | 'brawler_alley' // Southside Scrappy (Bull Terrier dog boxer — fast punches, heavy biting attacks & 2-knockdown grit)
  | 'brawler_dock' // Dockside Barnacle (Knit cap, dark beard, navy/white trunks)
  | 'brawler_carnie' // Carnival Harlequin Brawler (Facepaint grin, crimson/purple trunks)
  | 'clown_trike' // Round 6 Midway Carnival Tricycle Fire-Juggling Clown
  | 'clown_boxer' // Round 6 Pre-Gypsy King Stick-and-Move Tricycle Boxing Clown
  | 'dragon' // Round 4 Pre-Pop-Man Gym Heavyweight Boxer "The Dragon"
  | 'ghost' // Round 3 Pre-HitMan Gym Ultra-Fast Flurry Boxer "Ghost"
  | 'mask_up' // Round 1 Pre-Smoking Joe Gym Sub-Boss "Mask Up"
  | 'coach' // Veteran Coach (Yellow track jacket, ducking overhand & power 3-hit jab combo)
  | 'white_tiger' // Round 9 Hallway Sub-Boss for The Champ (White Tiger, rapid blitz & Tiger Claw finisher)
  | 'twin_guard' // Round 5 Club Sweet Science Rush Twins Sub-Bosses (Double-Fisted Smash, Tuck & Roll Knockdown, Flying Elbow, Flying Headbutt, Spinning Backfist & Shoulder Block)
  | 'alley_dog' // Stage 1 Southside Alley Attacking Stray Dog
  | 'rottweiler' // Round 9 Penthouse & Neighborhood Guard Rottweiler Boxer Dog (chases down & bites Under Dog)
  | 'brawler_club' // VIP Club Bouncer (Shades, goatee, black/crimson gold-trim trunks)
  | 'suburban_polo' // Stage 7 Suburban Street Brawler (Glasses, light-blue polo, khaki shorts)
  | 'suburban_plaid' // Stage 7 Suburban Street Brawler (Glasses, beard, plaid shirt, jeans)
  | 'suburban_grill' // Stage 7 Suburban Street Brawler (Blonde comb-over, striped shirt, cargo shorts)
  | ChampionPaletteId;

export interface VsMatchConfig {
  playerPalette: FighterPaletteId;
  playerName: string;
  opponentPalette: FighterPaletteId;
  opponentName: string;
  arenaRound: number;
}

export type FighterPose =
  | 'idle0'
  | 'idle1'
  | 'walk0'
  | 'walk1'
  | 'walk2'
  | 'walk3'
  | 'jab'
  | 'cross'
  | 'hook'
  | 'straight'
  | 'uppercut'
  | 'uppercut_left'
  | 'uppercut_right'
  | 'body_blast_jab'
  | 'body_blast_cross'
  | 'guard'
  | 'dodge'
  | 'hit'
  | 'stagger'
  | 'dizzy'
  | 'kneel'
  | 'getup'
  | 'fall'
  | 'down'
  | 'victory'
  | 'hero_smoke_1'
  | 'hero_smoke_2'
  | 'hero_smoke_3'
  | 'hero_stone_1'
  | 'hero_stone_2'
  | 'hero_hitman_1'
  | 'hero_hitman_2'
  | 'hero_popman_flurry'
  | 'hero_sweet_cross'
  | 'hero_gypsy_1'
  | 'hero_gypsy_2'
  | 'hero_greatest_sting'
  | 'hero_champ_gold'
  | 'hero_bigg_slam'
  | 'twin_spin';

export type AttackKind =
  | 'jab'
  | 'cross'
  | 'hook'
  | 'straight'
  | 'super_straight'
  | 'uppercut_left'
  | 'uppercut_right'
  | 'body_blast_jab'
  | 'body_blast_cross';

export type SuperPunchId =
  | 'underdog_cross'
  | 'smoke_hook'
  | 'stone_breaker'
  | 'hitman_body'
  | 'popman_pop'
  | 'sweet_flurry'
  | 'gypsy_boom'
  | 'bigg_club'
  | 'greatest_sting'
  | 'champ_gold';

export interface InputState {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  lightPressed: boolean;
  hookPressed: boolean;
  straightPressed: boolean;
  bodyBlastPressed: boolean;
  dodgePressed: boolean;
  blockHeld: boolean;
}

export interface Fighter {
  id: string;
  name: string;
  isPlayer: boolean;
  isBoss: boolean;
  palette: FighterPaletteId;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  facing: 1 | -1;
  hp: number;
  maxHp: number;
  stamina: number;
  maxStamina: number;
  powerMeter: number;
  power: number;
  speed: number;
  state:
    | 'idle'
    | 'walk'
    | 'attack'
    | 'guard'
    | 'dodge'
    | 'hit'
    | 'knockdown'
    | 'victory';
  attackKind: AttackKind | null;
  comboStep: number;
  comboWindowTimer: number;
  stateTimer: number;
  animTimer: number;
  hasHitThisSwing: boolean;
  invulnTimer: number;
  flashTimer: number;
  aiCooldown: number;
  aiActionTimer: number;
  aiStrafeDir: 1 | -1;
  aiRetreatTimer: number;
  knockdownsLeft: number;
  hitmanNoHitTimer?: number;
  hitmanRegenRemaining?: number;
  hitmanRegenCarry?: number;
  hitmanPostBlockAction?: 'dodge_counter' | 'counter' | null;
  gypsyCelebrateTimer?: number;
  gypsyTrapReady?: boolean;
  greatestPhase?: 'roam_flurry' | 'close_shuffle' | 'retreat_shuffle';
  greatestRoamTimer?: number;
  greatestStingChainLeft?: number;
  greatestFinisherQueued?: boolean;
  dizzyTimer?: number;
  dizzyCooldown?: number;
  bigGUppercutHits?: number;
  bigGUppercutDecayTimer?: number;
  bigGGuardBrokenTimer?: number;
  bigGUppercutLockTimer?: number;
  heroHookComboCount?: number;
  lightHitComboCount?: number;
  lightHitComboDecayTimer?: number;
  joeThreeHitActive?: boolean;
  jabSetupLeft?: number;
  jabSetupFinisher?: AttackKind | null;
  koHuntTellShown?: boolean;
  ironChinCooldown?: number;
  parryRecoilTimer?: number;
}

export interface PropItem {
  id: string;
  kind: 'crate' | 'powerbar' | 'water' | 'tape';
  x: number;
  y: number;
  z?: number;
  vx?: number;
  vy?: number;
  vz?: number;
  tossBounceDone?: boolean;
  hp: number;
  maxHp?: number;
  bobOffset: number;
  breakTimer?: number;
  hitFlashTimer?: number;
}

export interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  color: string;
  size: number;
  life: number;
  maxLife: number;
  kind: 'sweat' | 'spark' | 'dust' | 'star';
}

export type ImpactSprayKind = 'sweat' | 'blood' | 'gold';

export interface ImpactSpray {
  kind: ImpactSprayKind;
  x: number;
  y: number;
  z: number;
  dir: 1 | -1;
  age: number;
  duration: number;
  scale: number;
  offsetY: number;
}

export interface FloatingText {
  x: number;
  y: number;
  zOffset: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

export interface FireballProjectile {
  id: string;
  ownerId: string;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  damage: number;
  life: number;
  animTimer: number;
}

export interface RideThroughClown {
  id: string;
  band: 'top' | 'bottom';
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  facing: 1 | -1;
  state: 'ride' | 'throw' | 'down';
  stateTimer: number;
  animTimer: number;
  throwsRemaining: number;
  throwCooldown: number;
  hasThrownThisPose: boolean;
  flashTimer: number;
}

export interface BrickThrower {
  id: string;
  variant?: 'stage1' | 'rd3_runner';
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  facing: 1 | -1;
  entrySide: 'left' | 'right';
  state: 'enter' | 'wait' | 'throw' | 'flee' | 'hit';
  stateTimer: number;
  waitTimer: number;
  animTimer: number;
  hasThrown: boolean;
  flashTimer: number;
  tauntedHit?: boolean;
}

export interface BrickProjectile {
  id: string;
  ownerId: string;
  variant?: 'stage1' | 'rd3_runner';
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  damage: number;
  isHighDamage: boolean;
  life: number;
  animTimer: number;
}

export interface WaveDefinition {
  triggerX: number;
  lockCameraX: number;
  enemies: Array<{
    palette: FighterPaletteId;
    name: string;
    offsetX: number;
    y: number;
    isBoss?: boolean;
  }>;
  spawned: boolean;
  cleared: boolean;
}

export interface StageDefinition {
  stageNumber: number;
  title: string;
  championName: string;
  championPalette: FighterPaletteId;
  length: number;
  skyTop: string;
  skyMid: string;
  skyTint: string;
  waves: WaveDefinition[];
}

export const MAX_UPGRADE_LEVEL = 3;

export interface UpgradeChoice {
  id: 'power' | 'stamina' | 'health';
  title: string;
  detail: string;
}

export interface CutsceneSnapshot {
  id:
    | 'smokes_gym_intro'
    | 'stone_hands_gym_intro'
    | 'ghost_intro'
    | 'hitman_gym_intro'
    | 'dragon_intro'
    | 'greatest_ring_intro'
    | 'big_g_backyard_intro'
    | 'gypsy_king_intro'
    | 'clown_boxer_intro'
    | 'pop_man_gym_intro'
    | 'rush_twins_intro'
    | 'sweet_science_gym_intro'
    | 'subway_station_exit'
    | 'subway_stairs_ambush'
    | 'champ_tower_entrance'
    | 'white_tiger_intro'
    | 'champ_penthouse_intro';
  step: 1 | 2;
  speaker: string;
  caption: string;
}

export type StoryRematchKind = 'champion' | 'sub_boss' | 'wave';

export interface HudSnapshot {
  mode: GameMode;
  playerName: string;
  playerPalette: FighterPaletteId;
  hp: number;
  maxHp: number;
  stamina: number;
  maxStamina: number;
  powerMeter: number;
  score: number;
  comboCount: number;
  stageNumber: number;
  totalStages: number;
  stageTitle: string;
  championName: string;
  goArrowVisible: boolean;
  activeEnemy: {
    name: string;
    hp: number;
    maxHp: number;
    palette: FighterPaletteId;
    isBoss: boolean;
  } | null;
  announcement: string | null;
  cutscene: CutsceneSnapshot | null;
  bodyBlastUnlocked: boolean;
  equippedSuperPunch: SuperPunchId;
  unlockedSuperPunches: SuperPunchId[];
  superPunchUses: Record<SuperPunchId, number>;
  bout: {
    round: number;
    playerWins: number;
    enemyWins: number;
  } | null;
  canRetryChampion: boolean;
  storyRematchKind: StoryRematchKind | null;
  storyRematchLabel: string | null;
  upgradeLevels: Record<UpgradeChoice['id'], number>;
}
