import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Home,
  Layers,
  Lightbulb,
  Lock,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  RotateCw,
} from 'lucide-react';
import { arcadeAudio, getBgmTrackForRound } from '../game/audio';
import {
  computeViewportMetrics,
  getStageBackgroundLoadProgress,
  preloadStageBackground,
  ViewportMetrics,
  waitForStageBackgroundReady,
} from '../game/background';
import {
  BoxingGameEngine,
  MAX_UPGRADE_LEVEL,
  UPGRADE_CHOICES,
} from '../game/engine';
import {
  areFightersReady,
  ensureFighterSpritesLoaded,
  getFighterGroupsLoadProgress,
  getStageCoreFighterPalettes,
  preloadStageFighters,
  preloadVsFighters,
  waitForFightersReady,
} from '../game/sprites';
import {
  getChampionByRound,
  getDefeatedOpenChampionCount,
  getDefeatedPreChampCount,
  getVsFighterSpec,
  isVsStreetSubBossMatch,
} from '../game/champions';
import {
  createInitialSuperPunchUses,
  getSuperPunchByChampion,
  getSuperPunchSpec,
  SUPER_PUNCHES,
} from '../game/superPunches';
import {
  ChampionPaletteId,
  Difficulty,
  FighterPaletteId,
  GamePhase,
  HudSnapshot,
  InputState,
  SuperPunchId,
  UpgradeChoice,
  VsMatchConfig,
} from '../game/types';
import {
  isImageUrlReady,
  preloadImageUrls,
  preloadSingleImageUrl,
} from '../game/preload';
import { CutsceneOverlay, preloadCutsceneImages } from './CutsceneOverlay';
import { HintsModal } from './HintsModal';
import { KipLoadingScreen } from './LoadingScreen';
import { TouchControls } from './TouchControls';

interface GameCanvasProps {
  difficulty: Difficulty;
  startRound: number;
  startAtChampion?: boolean;
  vsConfig: VsMatchConfig | null;
  bodyBlastUnlocked: boolean;
  unlockedChampions: ChampionPaletteId[];
  upgradeLevels: Record<UpgradeChoice['id'], number>;
  phase: GamePhase;
  setPhase: React.Dispatch<React.SetStateAction<GamePhase>>;
  onExitToTitle: () => void;
  onExitToStoryGlobe: () => void;
  onConfirmStoryUpgrade: (upgradeId: UpgradeChoice['id'] | null) => void;
  onOpenVsSelect: () => void;
  onUpdateHighScore: (score: number) => void;
  onPersistSnapshot: (score: number) => void;
  onUnlockChampion: (championPalette: ChampionPaletteId) => boolean;
  onUnlockSubBoss?: (subBossPalette: FighterPaletteId) => boolean;
  onBoardPassed?: (stageNumber: number) => void;
  onVsWin: (
    score: number,
    opponentPalette?: FighterPaletteId
  ) => 'greatest' | 'champ' | null | void;
  runKey: number;
}

const EQUIPPED_SUPER_KEY = 'box_city_equipped_super_v1';
const CHAMP_WINS_COMIC_URL =
  '/assets/cutscenes/champ_wins_rooftop.jpg?v=1';
const CHAMP_DEFEATED_1_COMIC_URL =
  '/assets/cutscenes/champ_defeated_story.jpg?v=1';
const SMOKE_UNDERDOG_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_004222_Google_9c405318.jpg';
const SMOKE_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_004209_Google_6b1e385f.jpg';
const STONE_UNDERDOG_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261220_093318_Google_0ed553c6.jpg';
const STONE_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_165059_Google_1b031f66.jpg';
const HITMAN_UNDERDOG_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_123915_Google_e405312e.jpg';
const HITMAN_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_123143_Google_f4a12399.jpg';
const POP_MAN_UNDERDOG_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_120130_Google_88dd6033.jpg';
const POP_MAN_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_120413_Google_7c52a686.jpg';
const SWEET_SCIENCE_UNDERDOG_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_201942_ee2c2963.jpg';
const SWEET_SCIENCE_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_200852_bd222312.jpg';
const GYPSY_UNDERDOG_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261206_015624_Google_6d148fa8.jpg';
const GYPSY_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261206_015052_Google_ed7c59fc.jpg';
const BIG_G_UNDERDOG_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_190454_eefb9043.jpg';
const BIG_G_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261219_184650_2b92f652.jpg';
const GREATEST_UNDERDOG_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261218_211458_Google_6a37db06.jpg';
const GREATEST_WINS_COMIC_URL =
  '/assets/aistudio/Screenshot_20261218_210949_Gallery_5bacccfd.jpg';

type PostFightComicKind =
  | 'champ_wins'
  | 'champ_defeated_1'
  | 'smoke_underdog_wins'
  | 'smoke_wins'
  | 'stone_underdog_wins'
  | 'stone_wins'
  | 'hitman_underdog_wins'
  | 'hitman_wins'
  | 'pop_man_underdog_wins'
  | 'pop_man_wins'
  | 'sweet_science_underdog_wins'
  | 'sweet_science_wins'
  | 'gypsy_underdog_wins'
  | 'gypsy_wins'
  | 'big_g_underdog_wins'
  | 'big_g_wins'
  | 'greatest_underdog_wins'
  | 'greatest_wins';
type PostFightNextPhase = 'STAGE_CLEAR' | 'GAME_OVER' | 'VICTORY';

const POST_FIGHT_COMIC_URL_MAP: Record<PostFightComicKind, string> = {
  champ_wins: CHAMP_WINS_COMIC_URL,
  champ_defeated_1: CHAMP_DEFEATED_1_COMIC_URL,
  smoke_underdog_wins: SMOKE_UNDERDOG_WINS_COMIC_URL,
  smoke_wins: SMOKE_WINS_COMIC_URL,
  stone_underdog_wins: STONE_UNDERDOG_WINS_COMIC_URL,
  stone_wins: STONE_WINS_COMIC_URL,
  hitman_underdog_wins: HITMAN_UNDERDOG_WINS_COMIC_URL,
  hitman_wins: HITMAN_WINS_COMIC_URL,
  pop_man_underdog_wins: POP_MAN_UNDERDOG_WINS_COMIC_URL,
  pop_man_wins: POP_MAN_WINS_COMIC_URL,
  sweet_science_underdog_wins: SWEET_SCIENCE_UNDERDOG_WINS_COMIC_URL,
  sweet_science_wins: SWEET_SCIENCE_WINS_COMIC_URL,
  gypsy_underdog_wins: GYPSY_UNDERDOG_WINS_COMIC_URL,
  gypsy_wins: GYPSY_WINS_COMIC_URL,
  big_g_underdog_wins: BIG_G_UNDERDOG_WINS_COMIC_URL,
  big_g_wins: BIG_G_WINS_COMIC_URL,
  greatest_underdog_wins: GREATEST_UNDERDOG_WINS_COMIC_URL,
  greatest_wins: GREATEST_WINS_COMIC_URL,
};

const STAGE_POST_FIGHT_COMIC_URLS: Record<number, string[]> = {
  1: [SMOKE_UNDERDOG_WINS_COMIC_URL, SMOKE_WINS_COMIC_URL],
  2: [STONE_UNDERDOG_WINS_COMIC_URL, STONE_WINS_COMIC_URL],
  3: [HITMAN_UNDERDOG_WINS_COMIC_URL, HITMAN_WINS_COMIC_URL],
  4: [POP_MAN_UNDERDOG_WINS_COMIC_URL, POP_MAN_WINS_COMIC_URL],
  5: [SWEET_SCIENCE_UNDERDOG_WINS_COMIC_URL, SWEET_SCIENCE_WINS_COMIC_URL],
  6: [GYPSY_UNDERDOG_WINS_COMIC_URL, GYPSY_WINS_COMIC_URL],
  7: [BIG_G_UNDERDOG_WINS_COMIC_URL, BIG_G_WINS_COMIC_URL],
  8: [GREATEST_UNDERDOG_WINS_COMIC_URL, GREATEST_WINS_COMIC_URL],
  9: [CHAMP_DEFEATED_1_COMIC_URL, CHAMP_WINS_COMIC_URL],
};

const EMPTY_GAMEPAD_STATE = Object.freeze({
  left: false,
  right: false,
  up: false,
  down: false,
  block: false,
  light: false,
  hook: false,
  straight: false,
  bodyBlast: false,
  dodge: false,
  swap: false,
  pause: false,
});

export const GameCanvas: React.FC<GameCanvasProps> = ({
  difficulty,
  startRound,
  startAtChampion = false,
  vsConfig,
  bodyBlastUnlocked,
  unlockedChampions,
  upgradeLevels,
  phase,
  setPhase,
  onExitToTitle,
  onExitToStoryGlobe,
  onConfirmStoryUpgrade,
  onOpenVsSelect,
  onUpdateHighScore,
  onPersistSnapshot,
  onUnlockChampion,
  onUnlockSubBoss,
  onBoardPassed,
  onVsWin,
  runKey,
}) => {
  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<BoxingGameEngine | null>(null);
  const [hintsOpen, setHintsOpen] = useState(false);
  const hintsOpenRef = useRef(false);
  hintsOpenRef.current = hintsOpen;
  const [selectedUpgrade, setSelectedUpgrade] =
    useState<UpgradeChoice['id']>('power');
  const [quickPunchOpen, setQuickPunchOpen] = useState(false);
  const quickPunchOpenRef = useRef(false);
  quickPunchOpenRef.current = quickPunchOpen;
  const [readyLoadSignature, setReadyLoadSignature] = useState<string | null>(
    null
  );
  const [stageLoadPct, setStageLoadPct] = useState(12);
  const [loadEpoch, setLoadEpoch] = useState(0);
  const stageAssetsReadyRef = useRef(false);
  const [postFightComicLoading, setPostFightComicLoading] = useState(false);
  const postComicLoadSeqRef = useRef(0);
  const canvasCtxRef = useRef<{
    canvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
  } | null>(null);
  const hasGamepadRef = useRef(false);
  const [newlyUnlockedChamp, setNewlyUnlockedChamp] =
    useState<ChampionPaletteId | null>(null);
  const [vsEndgameUnlock, setVsEndgameUnlock] = useState<
    'greatest' | 'champ' | null
  >(null);
  const bodyBlastUnlockedRef = useRef(bodyBlastUnlocked);
  bodyBlastUnlockedRef.current = bodyBlastUnlocked;
  const unlockedChampionsRef = useRef(unlockedChampions);
  unlockedChampionsRef.current = unlockedChampions;
  const upgradeLevelsRef = useRef(upgradeLevels);
  upgradeLevelsRef.current = upgradeLevels;

  const [showTouchPad, setShowTouchPad] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return (
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.innerWidth < 1024
    );
  });
  const [isLandscapeViewport, setIsLandscapeViewport] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth > window.innerHeight;
  });
  // 'auto' automatically switches to full-screen transparent overlay when turned sideways (landscape)
  // and keeps the docked fightstick deck in portrait; tapping the HUD toggles lets you preview Side View,
  // enter true Fullscreen, or switch back to the classic deck anytime.
  const [padStyleOverride, setPadStyleOverride] = useState<
    'auto' | 'overlay' | 'deck'
  >('auto');
  const [sideViewMode, setSideViewMode] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return Boolean(document.fullscreenElement);
  });
  const isRotatedSideView = sideViewMode && !isLandscapeViewport;
  const isOverlayControls =
    showTouchPad &&
    (isRotatedSideView ||
      padStyleOverride === 'overlay' ||
      (padStyleOverride === 'auto' && isLandscapeViewport));

  const landscapeSettledAtRef = useRef<number>(0);
  const landscapeFsTriedRef = useRef<boolean>(false);
  const wasLandscapeRef = useRef<boolean>(isLandscapeViewport);

  const isStandaloneDisplay = useCallback((): boolean => {
    if (typeof window === 'undefined') return false;
    const nav = navigator as Navigator & { standalone?: boolean };
    return Boolean(
      nav.standalone ||
        window.matchMedia?.('(display-mode: standalone)').matches ||
        window.matchMedia?.('(display-mode: fullscreen)').matches
    );
  }, []);

  const canUseFullscreenApi = useCallback((): boolean => {
    if (typeof document === 'undefined') return false;
    const docEl = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };
    return Boolean(docEl.requestFullscreen || docEl.webkitRequestFullscreen);
  }, []);

  const enterFullscreenSafely = useCallback(async (): Promise<boolean> => {
    if (typeof document === 'undefined') return false;
    const docEl = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };
    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
    };
    if (document.fullscreenElement || doc.webkitFullscreenElement) {
      return true;
    }
    try {
      if (docEl.requestFullscreen) {
        try {
          await docEl.requestFullscreen({ navigationUI: 'hide' });
        } catch {
          await docEl.requestFullscreen();
        }
        return true;
      }
      if (docEl.webkitRequestFullscreen) {
        await Promise.resolve(docEl.webkitRequestFullscreen());
        return true;
      }
    } catch {
      // Fullscreen may be restricted inside some embedded preview iframes or iOS Safari
    }
    return false;
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    if (typeof document === 'undefined') return;
    try {
      const doc = document as Document & {
        webkitFullscreenElement?: Element | null;
        webkitExitFullscreen?: () => Promise<void> | void;
      };
      const activeFs = Boolean(
        document.fullscreenElement || doc.webkitFullscreenElement
      );
      if (!activeFs) {
        await enterFullscreenSafely();
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        }
        try {
          screen.orientation?.unlock?.();
        } catch {
          // Ignore orientation unlock errors
        }
      }
    } catch {
      // Fullscreen may be restricted inside some embedded preview iframes
    }
  }, [enterFullscreenSafely]);

  const handleToggleSideView = useCallback(() => {
    if (isRotatedSideView) {
      setSideViewMode(false);
      return;
    }
    if (!isLandscapeViewport) {
      setShowTouchPad(true);
      setPadStyleOverride('overlay');
      setSideViewMode(true);
      return;
    }
    // Already in landscape: ensure overlay controls are on and toggle true fullscreen to clear browser bars
    setShowTouchPad(true);
    setPadStyleOverride('overlay');
    void handleToggleFullscreen();
  }, [handleToggleFullscreen, isLandscapeViewport, isRotatedSideView]);

  // Smoothly hide mobile browser bars when rotated into horizontal gameplay without crashing:
  // - Never call requestFullscreen() mid-rotation (wait 450ms for orientation layout to settle).
  // - Trigger at most ONE requestFullscreen({ navigationUI: 'hide' }) on the first tap after rotation settles.
  // - When rotating back to portrait, restore default portrait layout and exit fullscreen cleanly.
  useEffect(() => {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;

    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => Promise<void> | void;
    };

    const wasLandscape = wasLandscapeRef.current;
    wasLandscapeRef.current = isLandscapeViewport;

    if (!isLandscapeViewport) {
      landscapeFsTriedRef.current = false;
      if (!sideViewMode) {
        setPadStyleOverride('auto');
      }
      if (
        wasLandscape &&
        (document.fullscreenElement || doc.webkitFullscreenElement)
      ) {
        try {
          if (document.exitFullscreen) {
            void Promise.resolve(document.exitFullscreen()).catch(() => undefined);
          } else if (doc.webkitExitFullscreen) {
            void Promise.resolve(doc.webkitExitFullscreen()).catch(() => undefined);
          }
        } catch {
          // Ignore exit errors
        }
      }
      return;
    }

    // Entered or settled in horizontal mode
    if (!wasLandscape) {
      landscapeFsTriedRef.current = false;
      landscapeSettledAtRef.current = performance.now() + 450;
    }

    if (
      isFullscreen ||
      landscapeFsTriedRef.current ||
      isStandaloneDisplay() ||
      !canUseFullscreenApi()
    ) {
      return;
    }

    const onFirstSettledTap = () => {
      if (landscapeFsTriedRef.current) return;
      if (performance.now() < landscapeSettledAtRef.current) return;
      landscapeFsTriedRef.current = true;
      window.removeEventListener('pointerdown', onFirstSettledTap, true);
      void enterFullscreenSafely();
    };

    window.addEventListener('pointerdown', onFirstSettledTap, {
      capture: true,
      passive: true,
    });
    return () => {
      window.removeEventListener('pointerdown', onFirstSettledTap, true);
    };
  }, [
    canUseFullscreenApi,
    enterFullscreenSafely,
    isFullscreen,
    isLandscapeViewport,
    isStandaloneDisplay,
    sideViewMode,
  ]);

  const metricsRef = useRef<ViewportMetrics>(
    computeViewportMetrics(
      typeof window !== 'undefined' ? window.innerWidth : 390,
      typeof window !== 'undefined' ? window.innerHeight : 760,
      showTouchPad
    )
  );
  const [postFightComicPhase, setPostFightComicPhase] = useState<
    'hidden' | 'entering' | 'visible' | 'exiting'
  >('hidden');
  const [postFightComicKind, setPostFightComicKind] =
    useState<PostFightComicKind | null>(null);
  const [postFightNextPhase, setPostFightNextPhase] =
    useState<PostFightNextPhase | null>(null);
  const [postComicBlackFade, setPostComicBlackFade] = useState(false);
  const postComicTimerRef = useRef<number | null>(null);
  const postComicFadeTimerRef = useRef<number | null>(null);
  const postFightComicPhaseRef = useRef(postFightComicPhase);
  postFightComicPhaseRef.current = postFightComicPhase;
  const postFightComicKindRef = useRef(postFightComicKind);
  postFightComicKindRef.current = postFightComicKind;
  const postFightNextPhaseRef = useRef(postFightNextPhase);
  postFightNextPhaseRef.current = postFightNextPhase;
  const [canvasDims, setCanvasDims] = useState<{ w: number; h: number }>({
    w: metricsRef.current.viewW,
    h: metricsRef.current.viewH,
  });

  const keyInputRef = useRef({
    left: false,
    right: false,
    up: false,
    down: false,
    block: false,
  });
  const touchInputRef = useRef({
    left: false,
    right: false,
    up: false,
    down: false,
    block: false,
  });
  const queuedActionsRef = useRef({
    light: false,
    hook: false,
    straight: false,
    bodyBlast: false,
    dodge: false,
  });
  const prevGamepadButtonsRef = useRef<Record<string, boolean>>({});
  const playerPaletteRef = useRef<FighterPaletteId>(
    vsConfig ? vsConfig.playerPalette : 'hero'
  );

  const [hud, setHud] = useState<HudSnapshot>({
    mode: vsConfig ? 'VS' : 'STORY',
    playerName: vsConfig ? vsConfig.playerName : 'UNDER DOG',
    playerPalette: vsConfig ? vsConfig.playerPalette : 'hero',
    hp: 130,
    maxHp: 130,
    stamina: 100,
    maxStamina: 100,
    powerMeter: 40,
    score: 0,
    comboCount: 0,
    stageNumber: vsConfig ? vsConfig.arenaRound : startRound,
    totalStages: 9,
    stageTitle: 'SOUTHSIDE ALLEY',
    championName: 'SMOKE',
    goArrowVisible: false,
    activeEnemy: null,
    announcement: null,
    cutscene: null,
    bodyBlastUnlocked,
    equippedSuperPunch: 'underdog_cross',
    unlockedSuperPunches: ['underdog_cross'],
    superPunchUses: createInitialSuperPunchUses(),
    bout: null,
    canRetryChampion: false,
    storyRematchKind: null,
    storyRematchLabel: null,
    upgradeLevels: { power: 0, stamina: 0, health: 0 },
  });

  const showTouchPadRef = useRef(showTouchPad);
  showTouchPadRef.current = showTouchPad;

  // Dynamically size internal 16-bit pixel buffer to fill 100% of play area with street background.
  // Coalesces rapid rotation/resize events through rAF + settle timers so mobile orientation changes
  // never thrash GPU canvas allocations or trigger ResizeObserver loops.
  useEffect(() => {
    const el = stageContainerRef.current;
    if (!el) return;

    let scheduledRaf = 0;
    let settleTimer1: number | null = null;
    let settleTimer2: number | null = null;

    const measureNow = () => {
      scheduledRaf = 0;
      try {
        if (typeof window !== 'undefined') {
          if (window.scrollX !== 0 || window.scrollY !== 0) {
            window.scrollTo(0, 0);
          }
          const vw = window.visualViewport?.width ?? window.innerWidth;
          const vh = window.visualViewport?.height ?? window.innerHeight;
          if (Number.isFinite(vw) && Number.isFinite(vh) && vw > 0 && vh > 0) {
            const nextLandscape = vw > vh;
            setIsLandscapeViewport((prev) =>
              prev === nextLandscape ? prev : nextLandscape
            );
          }
        }
        if (typeof document !== 'undefined') {
          const doc = document as Document & {
            webkitFullscreenElement?: Element | null;
          };
          const nextFs = Boolean(
            document.fullscreenElement || doc.webkitFullscreenElement
          );
          setIsFullscreen((prev) => (prev === nextFs ? prev : nextFs));
        }
        const rect = el.getBoundingClientRect();
        const measuredW = el.clientWidth > 0 ? el.clientWidth : rect.width;
        const measuredH = el.clientHeight > 0 ? el.clientHeight : rect.height;
        if (
          !Number.isFinite(measuredW) ||
          !Number.isFinite(measuredH) ||
          measuredW < 48 ||
          measuredH < 48
        ) {
          return;
        }
        const next = computeViewportMetrics(
          measuredW,
          measuredH,
          showTouchPadRef.current
        );
        if (
          !Number.isFinite(next.viewW) ||
          !Number.isFinite(next.viewH) ||
          next.viewW < 64 ||
          next.viewH < 64
        ) {
          return;
        }
        metricsRef.current = next;
        setCanvasDims((prev) =>
          prev.w === next.viewW && prev.h === next.viewH
            ? prev
            : { w: next.viewW, h: next.viewH }
        );
      } catch {
        // Guard against transient layout measurement errors mid-rotation
      }
    };

    const scheduleMeasure = () => {
      if (scheduledRaf !== 0) return;
      scheduledRaf = window.requestAnimationFrame(measureNow);
    };

    const handleOrientationChange = () => {
      // Clear any held touch directions/block immediately when the phone rotates
      touchInputRef.current.left = false;
      touchInputRef.current.right = false;
      touchInputRef.current.up = false;
      touchInputRef.current.down = false;
      touchInputRef.current.block = false;
      scheduleMeasure();
      if (settleTimer1 !== null) window.clearTimeout(settleTimer1);
      if (settleTimer2 !== null) window.clearTimeout(settleTimer2);
      settleTimer1 = window.setTimeout(scheduleMeasure, 180);
      settleTimer2 = window.setTimeout(scheduleMeasure, 380);
    };

    measureNow();
    scheduleMeasure();
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => scheduleMeasure())
        : null;
    ro?.observe(el);
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    window.addEventListener('orientationchange', handleOrientationChange, {
      passive: true,
    });
    const vv = window.visualViewport;
    vv?.addEventListener('resize', scheduleMeasure);
    document.addEventListener('fullscreenchange', scheduleMeasure);
    document.addEventListener('webkitfullscreenchange', scheduleMeasure);
    return () => {
      if (scheduledRaf !== 0) window.cancelAnimationFrame(scheduledRaf);
      if (settleTimer1 !== null) window.clearTimeout(settleTimer1);
      if (settleTimer2 !== null) window.clearTimeout(settleTimer2);
      ro?.disconnect();
      window.removeEventListener('resize', scheduleMeasure);
      window.removeEventListener('orientationchange', handleOrientationChange);
      vv?.removeEventListener('resize', scheduleMeasure);
      document.removeEventListener('fullscreenchange', scheduleMeasure);
      document.removeEventListener('webkitfullscreenchange', scheduleMeasure);
    };
  }, []);

  // Re-measure cleanly on the next frame whenever layout mode (deck vs overlay / side view) toggles
  useEffect(() => {
    const el = stageContainerRef.current;
    if (!el) return;
    const rafId = window.requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const measuredW = el.clientWidth > 0 ? el.clientWidth : rect.width;
      const measuredH = el.clientHeight > 0 ? el.clientHeight : rect.height;
      if (
        !Number.isFinite(measuredW) ||
        !Number.isFinite(measuredH) ||
        measuredW < 48 ||
        measuredH < 48
      ) {
        return;
      }
      const next = computeViewportMetrics(measuredW, measuredH, showTouchPad);
      metricsRef.current = next;
      setCanvasDims((prev) =>
        prev.w === next.viewW && prev.h === next.viewH
          ? prev
          : { w: next.viewW, h: next.viewH }
      );
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [showTouchPad, isRotatedSideView, isOverlayControls]);

  const callbacksRef = useRef({
    onPersistSnapshot,
    onUnlockChampion,
    onUnlockSubBoss,
    onBoardPassed,
    onVsWin,
  });
  callbacksRef.current = {
    onPersistSnapshot,
    onUnlockChampion,
    onUnlockSubBoss,
    onBoardPassed,
    onVsWin,
  };

  const openPostFightComic = useCallback(
    (kind: PostFightComicKind, nextPhase: PostFightNextPhase) => {
      if (postComicTimerRef.current !== null) {
        window.clearTimeout(postComicTimerRef.current);
        postComicTimerRef.current = null;
      }
      if (postComicFadeTimerRef.current !== null) {
        window.clearTimeout(postComicFadeTimerRef.current);
        postComicFadeTimerRef.current = null;
      }
      const seq = (postComicLoadSeqRef.current += 1);
      const reveal = () => {
        if (postComicLoadSeqRef.current !== seq) return;
        setPostFightComicLoading(false);
        setPostComicBlackFade(false);
        setPostFightComicKind(kind);
        setPostFightNextPhase(nextPhase);
        setPostFightComicPhase('entering');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (postComicLoadSeqRef.current !== seq) return;
            setPostFightComicPhase('visible');
          });
        });
      };

      const comicUrl = POST_FIGHT_COMIC_URL_MAP[kind];
      if (!comicUrl || isImageUrlReady(comicUrl)) {
        reveal();
        return;
      }

      // Hold behind KIP loading screen until the post-fight comic image is fully decoded
      setPostFightComicLoading(true);
      void preloadSingleImageUrl(comicUrl, 'high').then(reveal);
    },
    []
  );

  const transitionToMenuPhase = useCallback(
    (targetPhase: PostFightNextPhase) => {
      if (postComicFadeTimerRef.current !== null) {
        window.clearTimeout(postComicFadeTimerRef.current);
        postComicFadeTimerRef.current = null;
      }
      // Match the faded-out black canvas immediately, mount the next menu underneath, then fade in gently
      setPostComicBlackFade(true);
      setPhase(targetPhase);
      postComicFadeTimerRef.current = window.setTimeout(() => {
        postComicFadeTimerRef.current = null;
        setPostComicBlackFade(false);
      }, 60);
    },
    [setPhase]
  );

  const handlePostFightComicNext = useCallback(() => {
    if (postFightComicPhaseRef.current !== 'visible') return;
    const targetPhase = postFightNextPhaseRef.current ?? 'GAME_OVER';
    setPostFightComicPhase('exiting');
    if (postComicTimerRef.current !== null) {
      window.clearTimeout(postComicTimerRef.current);
    }
    postComicTimerRef.current = window.setTimeout(() => {
      postComicTimerRef.current = null;
      setPostFightComicPhase('hidden');
      setPostFightComicKind(null);
      setPostFightNextPhase(null);
      transitionToMenuPhase(targetPhase);
    }, 580);
  }, [transitionToMenuPhase]);

  // Initialize / reset engine
  useEffect(() => {
    postComicLoadSeqRef.current += 1;
    setPostFightComicLoading(false);
    setNewlyUnlockedChamp(null);
    setVsEndgameUnlock(null);
    setPostFightComicPhase('hidden');
    setPostFightComicKind(null);
    setPostFightNextPhase(null);
    setPostComicBlackFade(false);
    const engine = new BoxingGameEngine({
      onStageClear: () => {
        callbacksRef.current.onPersistSnapshot(engine.score);
        const snap = engine.getHudSnapshot();
        if (!vsConfig && snap.stageNumber === 1) {
          openPostFightComic('smoke_underdog_wins', 'STAGE_CLEAR');
        } else if (!vsConfig && snap.stageNumber === 2) {
          openPostFightComic('stone_underdog_wins', 'STAGE_CLEAR');
        } else if (!vsConfig && snap.stageNumber === 3) {
          openPostFightComic('hitman_underdog_wins', 'STAGE_CLEAR');
        } else if (!vsConfig && snap.stageNumber === 4) {
          openPostFightComic('pop_man_underdog_wins', 'STAGE_CLEAR');
        } else if (!vsConfig && snap.stageNumber === 5) {
          openPostFightComic('sweet_science_underdog_wins', 'STAGE_CLEAR');
        } else if (!vsConfig && snap.stageNumber === 6) {
          openPostFightComic('gypsy_underdog_wins', 'STAGE_CLEAR');
        } else if (!vsConfig && snap.stageNumber === 7) {
          openPostFightComic('big_g_underdog_wins', 'STAGE_CLEAR');
        } else if (!vsConfig && snap.stageNumber === 8) {
          openPostFightComic('greatest_underdog_wins', 'STAGE_CLEAR');
        } else {
          transitionToMenuPhase('STAGE_CLEAR');
        }
      },
      onVictory: () => {
        if (vsConfig) {
          const unlockedEndgame = callbacksRef.current.onVsWin(
            engine.score,
            vsConfig.opponentPalette
          );
          if (unlockedEndgame) {
            setVsEndgameUnlock(unlockedEndgame);
          }
          // Versus Mode skips Story Mode comic cutscenes and fades smoothly into the Victory menu
          transitionToMenuPhase('VICTORY');
          return;
        }
        callbacksRef.current.onPersistSnapshot(engine.score);
        openPostFightComic('champ_defeated_1', 'VICTORY');
      },
      onGameOver: () => {
        callbacksRef.current.onPersistSnapshot(engine.score);
        const snap = engine.getHudSnapshot();
        setHud(snap);
        if (vsConfig) {
          // Versus Mode skips Story Mode comic cutscenes and fades smoothly into the Game Over menu
          transitionToMenuPhase('GAME_OVER');
          return;
        }
        const lostToWhiteTiger =
          snap.activeEnemy?.palette === 'white_tiger' ||
          (snap.stageNumber === 9 && snap.stageTitle.includes('PENTHOUSE'));
        const lostToTheChamp =
          !lostToWhiteTiger &&
          (snap.activeEnemy?.palette === 'champ_champ' ||
            (snap.stageNumber === 9 && snap.stageTitle.includes('ROOFTOP')));
        const lostToSmoke =
          snap.activeEnemy?.palette === 'champ_joe' ||
          (snap.stageNumber === 1 && snap.stageTitle.includes("SMOKE'S"));
        const lostToStoneHands =
          snap.activeEnemy?.palette === 'champ_stone' ||
          (snap.stageNumber === 2 && snap.stageTitle.includes('STONE HANDS'));
        const lostToHitman =
          snap.activeEnemy?.palette === 'champ_hitman' ||
          (snap.stageNumber === 3 && snap.stageTitle.includes('HITMAN GYM'));
        const lostToPopMan =
          snap.activeEnemy?.palette === 'champ_pacman' ||
          (snap.stageNumber === 4 && snap.stageTitle.includes('POP-MAN GYM'));
        const lostToSweetScience =
          snap.activeEnemy?.palette === 'champ_sugar' ||
          (snap.stageNumber === 5 && snap.stageTitle.includes('SWEET SCIENCE'));
        const lostToGypsyKing =
          snap.activeEnemy?.palette === 'champ_gypsy' ||
          (snap.stageNumber === 6 && snap.stageTitle.includes('CARNIVAL TENT'));
        const lostToBigG =
          snap.stageNumber === 7 &&
          (snap.activeEnemy?.palette === 'street_red' ||
            snap.stageTitle.includes('BACKYARD'));
        const lostToTheGreatest =
          snap.activeEnemy?.palette === 'champ_greatest' ||
          (snap.stageNumber === 8 && snap.stageTitle.includes('COLISEUM'));
        if (lostToTheChamp) {
          openPostFightComic('champ_wins', 'GAME_OVER');
        } else if (lostToSmoke) {
          openPostFightComic('smoke_wins', 'GAME_OVER');
        } else if (lostToStoneHands) {
          openPostFightComic('stone_wins', 'GAME_OVER');
        } else if (lostToHitman) {
          openPostFightComic('hitman_wins', 'GAME_OVER');
        } else if (lostToPopMan) {
          openPostFightComic('pop_man_wins', 'GAME_OVER');
        } else if (lostToSweetScience) {
          openPostFightComic('sweet_science_wins', 'GAME_OVER');
        } else if (lostToGypsyKing) {
          openPostFightComic('gypsy_wins', 'GAME_OVER');
        } else if (lostToBigG) {
          openPostFightComic('big_g_wins', 'GAME_OVER');
        } else if (lostToTheGreatest) {
          openPostFightComic('greatest_wins', 'GAME_OVER');
        } else {
          transitionToMenuPhase('GAME_OVER');
        }
      },
      onChampionDefeated: (_roundNumber, championPalette) => {
        // Super Punches & Story Mode progression are strictly Story Mode only.
        if (vsConfig) return;
        const unlockedNow = callbacksRef.current.onUnlockChampion(championPalette);
        if (unlockedNow) {
          setNewlyUnlockedChamp(championPalette);
        }
      },
      onSubBossDefeated: (_roundNumber, subBossPalette) => {
        // Sub-bosses unlock for VS Mode strictly by defeating them in Story Mode.
        if (vsConfig) return;
        callbacksRef.current.onUnlockSubBoss?.(subBossPalette);
      },
      onBoardPassed: (stageNumber) => {
        callbacksRef.current.onBoardPassed?.(stageNumber);
      },
    });
    engine.resetRun(
      difficulty,
      metricsRef.current.laneHeight,
      startRound,
      vsConfig,
      bodyBlastUnlockedRef.current,
      upgradeLevelsRef.current
    );
    engine.setUnlockedChampions(unlockedChampionsRef.current);
    try {
      const savedSuper = localStorage.getItem(
        EQUIPPED_SUPER_KEY
      ) as SuperPunchId | null;
      if (savedSuper) {
        engine.setEquippedSuperPunch(savedSuper, false);
      }
    } catch {
      // Ignore localStorage restrictions
    }
    if (!vsConfig && startAtChampion) {
      engine.startAtChampionFight(metricsRef.current);
    }
    engineRef.current = engine;
    setHud(engine.getHudSnapshot());
    return () => {
      if (postComicTimerRef.current !== null) {
        window.clearTimeout(postComicTimerRef.current);
        postComicTimerRef.current = null;
      }
      if (postComicFadeTimerRef.current !== null) {
        window.clearTimeout(postComicFadeTimerRef.current);
        postComicFadeTimerRef.current = null;
      }
      engine.dispose();
    };
  }, [
    difficulty,
    startRound,
    startAtChampion,
    vsConfig,
    runKey,
    setPhase,
    openPostFightComic,
    transitionToMenuPhase,
  ]);

  useEffect(() => {
    if (engineRef.current && bodyBlastUnlocked) {
      engineRef.current.setBodyBlastUnlocked(true);
    }
  }, [bodyBlastUnlocked]);

  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.setUnlockedChampions(unlockedChampions);
      setHud(engineRef.current.getHudSnapshot());
    }
  }, [unlockedChampions]);

  const handleCycleSuperPunch = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    const nextId = engine.cycleSuperPunch();
    try {
      localStorage.setItem(EQUIPPED_SUPER_KEY, nextId);
    } catch {
      // Ignore localStorage restrictions
    }
    setHud(engine.getHudSnapshot());
  }, []);

  const handleSelectSuperPunch = useCallback((id: SuperPunchId) => {
    const engine = engineRef.current;
    if (!engine) return;
    engine.setEquippedSuperPunch(id, true);
    arcadeAudio.playPickup();
    try {
      localStorage.setItem(EQUIPPED_SUPER_KEY, id);
    } catch {
      // Ignore localStorage restrictions
    }
    setHud(engine.getHudSnapshot());
  }, []);

  const handleToggleQuickPunchPause = useCallback(() => {
    if (phase !== 'PLAYING') return;
    if (postFightComicPhaseRef.current !== 'hidden') return;
    keyInputRef.current.left = false;
    keyInputRef.current.right = false;
    keyInputRef.current.up = false;
    keyInputRef.current.down = false;
    keyInputRef.current.block = false;
    touchInputRef.current.left = false;
    touchInputRef.current.right = false;
    touchInputRef.current.up = false;
    touchInputRef.current.down = false;
    touchInputRef.current.block = false;
    queuedActionsRef.current.light = false;
    queuedActionsRef.current.hook = false;
    queuedActionsRef.current.straight = false;
    queuedActionsRef.current.bodyBlast = false;
    queuedActionsRef.current.dodge = false;
    // Only open the Super Punch selector overlay when playing as Under Dog;
    // otherwise toggle standard PAUSED so the menu is always visible and resumable.
    if (playerPaletteRef.current !== 'hero') {
      setQuickPunchOpen(false);
      setPhase('PAUSED');
      return;
    }
    setQuickPunchOpen((prev) => !prev);
  }, [phase, setPhase]);

  useEffect(() => {
    if (phase !== 'PLAYING' && quickPunchOpen) {
      setQuickPunchOpen(false);
    }
  }, [phase, quickPunchOpen]);

  useEffect(() => {
    if (phase === 'STAGE_CLEAR') {
      const levels = upgradeLevelsRef.current;
      const firstAvailable = UPGRADE_CHOICES.find(
        (u) => (levels[u.id] ?? 0) < MAX_UPGRADE_LEVEL
      );
      setSelectedUpgrade(firstAvailable ? firstAvailable.id : 'power');
    }
  }, [phase]);

  useEffect(() => {
    onUpdateHighScore(hud.score);
  }, [hud.score, onUpdateHighScore]);

  const isStoryArenaFight =
    !vsConfig && Boolean(hud.activeEnemy?.isBoss) && !hud.cutscene;
  const activeBossPalette: FighterPaletteId | null =
    isStoryArenaFight && hud.activeEnemy ? hud.activeEnemy.palette : null;
  const isArenaLoad =
    (Boolean(vsConfig) && !isVsStreetSubBossMatch(vsConfig)) ||
    isStoryArenaFight;
  const isDuelFullLoad = Boolean(vsConfig) || isStoryArenaFight;
  const activeStage = vsConfig ? vsConfig.arenaRound : hud.stageNumber;
  const corePalettes: FighterPaletteId[] = vsConfig
    ? [vsConfig.playerPalette, vsConfig.opponentPalette]
    : isStoryArenaFight && activeBossPalette
    ? ['hero', activeBossPalette]
    : getStageCoreFighterPalettes(activeStage);
  const loadSignature = `${runKey}:${loadEpoch}:${activeStage}:${
    isArenaLoad ? 'arena' : 'street'
  }:${
    vsConfig
      ? `${vsConfig.playerPalette}-${vsConfig.opponentPalette}`
      : activeBossPalette ?? 'street'
  }`;

  // Synchronous readiness check eliminates any 1-frame flash of an unloaded stage or arena
  const stageAssetsReady =
    readyLoadSignature === loadSignature ||
    (getStageBackgroundLoadProgress(activeStage, isArenaLoad).ready &&
      areFightersReady(corePalettes, isDuelFullLoad));
  stageAssetsReadyRef.current = stageAssetsReady;

  useEffect(() => {
    let cancelled = false;

    const warmUpcomingStoryAssets = () => {
      if (vsConfig || typeof window === 'undefined') return;
      preloadCutsceneImages(activeStage);
      const stageComics = STAGE_POST_FIGHT_COMIC_URLS[activeStage];
      if (stageComics && stageComics.length > 0) {
        void preloadImageUrls(stageComics, undefined, 18000, 'low');
      }
      if (!isStoryArenaFight) {
        preloadStageBackground(activeStage, 'arena');
        const champ = getChampionByRound(activeStage);
        if (champ) {
          ensureFighterSpritesLoaded(champ.palette, true);
        }
      }
    };

    // Fast path: if background & all required fighter sheets are already decoded, start with zero flicker!
    const bgNow = getStageBackgroundLoadProgress(activeStage, isArenaLoad);
    const fightersNowReady = areFightersReady(corePalettes, isDuelFullLoad);
    if (bgNow.ready && fightersNowReady) {
      setStageLoadPct(100);
      setReadyLoadSignature(loadSignature);
      preloadStageBackground(activeStage, isArenaLoad ? 'arena' : 'street');
      if (vsConfig) {
        preloadVsFighters(vsConfig.playerPalette, vsConfig.opponentPalette);
      } else if (isStoryArenaFight && activeBossPalette) {
        preloadVsFighters('hero', activeBossPalette);
      } else {
        preloadStageFighters(activeStage);
      }
      warmUpcomingStoryAssets();
      return;
    }

    // Hold match simulation behind full-screen KIP loading screen until stage, ring, and all fighter sheets decode
    setStageLoadPct(12);

    // Clear any held/queued inputs while loading so nothing fires before the bell
    touchInputRef.current.left = false;
    touchInputRef.current.right = false;
    touchInputRef.current.up = false;
    touchInputRef.current.down = false;
    touchInputRef.current.block = false;
    queuedActionsRef.current.light = false;
    queuedActionsRef.current.hook = false;
    queuedActionsRef.current.straight = false;
    queuedActionsRef.current.bodyBlast = false;
    queuedActionsRef.current.dodge = false;

    const figNow = getFighterGroupsLoadProgress(corePalettes, isDuelFullLoad);
    let bgLoaded = bgNow.loaded;
    let bgTotal = Math.max(1, bgNow.total);
    let figLoaded = figNow.loaded;
    let figTotal = Math.max(1, figNow.total);

    const updatePct = () => {
      if (cancelled) return;
      const bgFrac = Math.min(1, bgLoaded / bgTotal);
      const figFrac = Math.min(1, figLoaded / figTotal);
      const pct = Math.min(
        99,
        Math.max(12, Math.round((bgFrac * 0.5 + figFrac * 0.5) * 100))
      );
      setStageLoadPct(pct);
    };

    // Dispatch high-priority stage background & fighter sheets in parallel immediately
    const bgPromise = waitForStageBackgroundReady(
      activeStage,
      isArenaLoad,
      (loaded, total) => {
        bgLoaded = loaded;
        bgTotal = Math.max(1, total);
        updatePct();
      },
      16000
    );

    if (vsConfig) {
      preloadVsFighters(vsConfig.playerPalette, vsConfig.opponentPalette);
    } else if (isStoryArenaFight && activeBossPalette) {
      preloadVsFighters('hero', activeBossPalette);
    } else {
      preloadStageFighters(activeStage);
    }

    const fighterPromise = waitForFightersReady(
      corePalettes,
      (loaded, total) => {
        figLoaded = loaded;
        figTotal = Math.max(1, total);
        updatePct();
      },
      16000,
      isDuelFullLoad
    );

    // Reveal the fight ONLY after both background and core fighter sheets are decoded and ready!
    let warmTimer: number | null = null;
    void Promise.all([bgPromise, fighterPromise]).then(() => {
      if (cancelled) return;
      setStageLoadPct(100);
      setReadyLoadSignature(loadSignature);
      if (!vsConfig && typeof window !== 'undefined') {
        warmTimer = window.setTimeout(() => {
          if (cancelled) return;
          warmUpcomingStoryAssets();
        }, 1800);
      }
    });

    return () => {
      cancelled = true;
      if (warmTimer !== null) window.clearTimeout(warmTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadSignature]);

  // Keyboard bindings
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Tab'].includes(
          e.key
        )
      ) {
        e.preventDefault();
      }
      const k = e.key.toLowerCase();
      if (k === 'p' || k === 'escape') {
        if (postFightComicPhaseRef.current !== 'hidden') return;
        if (hintsOpenRef.current) return;
        if (quickPunchOpenRef.current) {
          setQuickPunchOpen(false);
          return;
        }
        setPhase((prev) =>
          prev === 'PLAYING' ? 'PAUSED' : prev === 'PAUSED' ? 'PLAYING' : prev
        );
        return;
      }
      if (k === 'a' || e.key === 'ArrowLeft') keyInputRef.current.left = true;
      if (k === 'd' || e.key === 'ArrowRight') keyInputRef.current.right = true;
      if (k === 'w' || e.key === 'ArrowUp') keyInputRef.current.up = true;
      if (k === 's' || e.key === 'ArrowDown') keyInputRef.current.down = true;
      if (k === 'l' || k === 'shift') keyInputRef.current.block = true;

      if (!e.repeat) {
        if (
          e.key === 'Enter' &&
          postFightComicPhaseRef.current === 'visible'
        ) {
          handlePostFightComicNext();
          return;
        }
        if (e.key === 'Enter' && engineRef.current?.getHudSnapshot().cutscene) {
          return;
        }
        if (k === 'q' || e.key === 'Tab') {
          handleCycleSuperPunch();
          return;
        }
        if (k === 'j' || k === 'z') queuedActionsRef.current.light = true;
        if (k === 'k' || k === 'x') queuedActionsRef.current.hook = true;
        if (k === 'u' || k === 'e') queuedActionsRef.current.straight = true;
        if (k === 'b' || k === 'i') queuedActionsRef.current.bodyBlast = true;
        if (k === ' ' || k === 'c') queuedActionsRef.current.dodge = true;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === 'a' || e.key === 'ArrowLeft') keyInputRef.current.left = false;
      if (k === 'd' || e.key === 'ArrowRight') keyInputRef.current.right = false;
      if (k === 'w' || e.key === 'ArrowUp') keyInputRef.current.up = false;
      if (k === 's' || e.key === 'ArrowDown') keyInputRef.current.down = false;
      if (k === 'l' || k === 'shift') keyInputRef.current.block = false;
    };

    const clearAllInputs = () => {
      keyInputRef.current.left = false;
      keyInputRef.current.right = false;
      keyInputRef.current.up = false;
      keyInputRef.current.down = false;
      keyInputRef.current.block = false;
      touchInputRef.current.left = false;
      touchInputRef.current.right = false;
      touchInputRef.current.up = false;
      touchInputRef.current.down = false;
      touchInputRef.current.block = false;
    };

    const onVisibilityChange = () => {
      if (document.hidden) clearAllInputs();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearAllInputs);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearAllInputs);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [setPhase, handlePostFightComicNext, handleCycleSuperPunch]);

  playerPaletteRef.current = hud.playerPalette;

  const gamepadHelpersRef = useRef({
    handleCycleSuperPunch,
    handlePostFightComicNext,
    setPhase,
  });
  gamepadHelpersRef.current = {
    handleCycleSuperPunch,
    handlePostFightComicNext,
    setPhase,
  };

  // Track connected physical gamepads so zero-gamepad devices skip per-frame polling & allocations
  useEffect(() => {
    const syncGamepadPresence = () => {
      if (
        typeof navigator === 'undefined' ||
        typeof navigator.getGamepads !== 'function'
      ) {
        hasGamepadRef.current = false;
        return;
      }
      try {
        const pads = navigator.getGamepads();
        let found = false;
        if (pads) {
          for (let i = 0; i < pads.length; i += 1) {
            if (pads[i]?.connected) {
              found = true;
              break;
            }
          }
        }
        hasGamepadRef.current = found;
      } catch {
        hasGamepadRef.current = false;
      }
    };
    syncGamepadPresence();
    window.addEventListener('gamepadconnected', syncGamepadPresence);
    window.addEventListener('gamepaddisconnected', syncGamepadPresence);
    return () => {
      window.removeEventListener('gamepadconnected', syncGamepadPresence);
      window.removeEventListener('gamepaddisconnected', syncGamepadPresence);
    };
  }, []);

  // 60fps Game Loop (with Keyboard + Touch Deck + Physical Gamepad / Remote polling)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let hudAccumulator = 0;
    let lastCutsceneActive = false;
    let frozenFrameRendered = false;
    let lastRenderW = 0;
    let lastRenderH = 0;

    const pollGamepads = () => {
      if (
        !hasGamepadRef.current ||
        typeof navigator === 'undefined' ||
        typeof navigator.getGamepads !== 'function'
      ) {
        return EMPTY_GAMEPAD_STATE;
      }

      let gpLeft = false;
      let gpRight = false;
      let gpUp = false;
      let gpDown = false;
      let gpBlock = false;
      let gpLight = false;
      let gpHook = false;
      let gpStraight = false;
      let gpBodyBlast = false;
      let gpDodge = false;
      let gpSwap = false;
      let gpPause = false;

      let pads: (Gamepad | null)[] = [];
      try {
        const rawPads = navigator.getGamepads();
        if (rawPads) {
          for (let i = 0; i < rawPads.length; i += 1) {
            if (rawPads[i]) pads.push(rawPads[i]);
          }
        }
      } catch {
        pads = [];
      }
      if (pads.length === 0) {
        return EMPTY_GAMEPAD_STATE;
      }

      const prev = prevGamepadButtonsRef.current;
      const nextPressed: Record<string, boolean> = {};
      const deadzone = 0.28;

      for (let p = 0; p < pads.length; p += 1) {
        const gp = pads[p];
        if (!gp || !gp.connected) continue;
        const axX = gp.axes[0] ?? 0;
        const axY = gp.axes[1] ?? 0;
        const btn = (idx: number) =>
          Boolean(gp.buttons[idx]?.pressed || (gp.buttons[idx]?.value ?? 0) > 0.45);

        if (axX < -deadzone || btn(14)) gpLeft = true;
        if (axX > deadzone || btn(15)) gpRight = true;
        if (axY < -deadzone || btn(12)) gpUp = true;
        if (axY > deadzone || btn(13)) gpDown = true;

        // L1/LB (4) or L2/LT (6) = Block (held)
        if (btn(4) || btn(6)) gpBlock = true;

        const edge = (key: string, isDown: boolean): boolean => {
          if (isDown) nextPressed[key] = true;
          return isDown && !prev[key];
        };

        const idPrefix = `${gp.index}:`;
        // A / Cross (0) = Jab Light
        if (edge(`${idPrefix}0`, btn(0))) gpLight = true;
        // B / Circle (1) = Uppercut / Hook
        if (edge(`${idPrefix}1`, btn(1))) gpHook = true;
        // X / Square (2) = Super Punch / Straight Right
        if (edge(`${idPrefix}2`, btn(2))) gpStraight = true;
        // Y / Triangle (3) = Hook Combo
        if (edge(`${idPrefix}3`, btn(3))) gpBodyBlast = true;
        // R1/RB (5) or R2/RT (7) = Slip / Dodge
        if (edge(`${idPrefix}5`, btn(5)) || edge(`${idPrefix}7`, btn(7))) {
          gpDodge = true;
        }
        // Select / Back (8) = Swap Super Punch
        if (edge(`${idPrefix}8`, btn(8))) gpSwap = true;
        // Start / Options (9) = Pause / Resume
        if (edge(`${idPrefix}9`, btn(9))) gpPause = true;
      }
      prevGamepadButtonsRef.current = nextPressed;

      return {
        left: gpLeft,
        right: gpRight,
        up: gpUp,
        down: gpDown,
        block: gpBlock,
        light: gpLight,
        hook: gpHook,
        straight: gpStraight,
        bodyBlast: gpBodyBlast,
        dodge: gpDodge,
        swap: gpSwap,
        pause: gpPause,
      };
    };

    const getCanvasContext = (
      canvas: HTMLCanvasElement
    ): CanvasRenderingContext2D | null => {
      const cached = canvasCtxRef.current;
      if (cached && cached.canvas === canvas) return cached.ctx;
      const ctx =
        canvas.getContext('2d', { alpha: false }) ?? canvas.getContext('2d');
      if (ctx) {
        canvasCtxRef.current = { canvas, ctx };
      }
      return ctx;
    };

    const loop = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
      lastTime = now;

      const engine = engineRef.current;
      const canvas = canvasRef.current;
      const metrics = metricsRef.current;
      const gp = pollGamepads();

      if (
        gp !== EMPTY_GAMEPAD_STATE &&
        (gp.left ||
          gp.right ||
          gp.up ||
          gp.down ||
          gp.light ||
          gp.hook ||
          gp.straight ||
          gp.dodge)
      ) {
        arcadeAudio.unlock();
      }

      if (gp.pause) {
        if (postFightComicPhaseRef.current === 'visible') {
          gamepadHelpersRef.current.handlePostFightComicNext();
        } else if (engine && engine.hasActiveCutscene()) {
          engine.advanceCutscene();
          setHud(engine.getHudSnapshot());
        } else if (quickPunchOpenRef.current) {
          setQuickPunchOpen(false);
        } else if (!hintsOpenRef.current) {
          gamepadHelpersRef.current.setPhase((prev) =>
            prev === 'PLAYING' ? 'PAUSED' : prev === 'PAUSED' ? 'PLAYING' : prev
          );
        }
      } else if (gp.light && postFightComicPhaseRef.current === 'visible') {
        gamepadHelpersRef.current.handlePostFightComicNext();
      } else if (gp.light && engine && engine.hasActiveCutscene()) {
        engine.advanceCutscene();
        setHud(engine.getHudSnapshot());
      } else if (gp.swap && phase === 'PLAYING') {
        gamepadHelpersRef.current.handleCycleSuperPunch();
      }

      if (engine && canvas && stageAssetsReadyRef.current) {
        try {
          const isActivelyPlaying =
            phase === 'PLAYING' &&
            !quickPunchOpenRef.current &&
            postFightComicPhaseRef.current === 'hidden';

          if (isActivelyPlaying) {
            frozenFrameRendered = false;
            const input: InputState = {
              left:
                keyInputRef.current.left ||
                touchInputRef.current.left ||
                gp.left,
              right:
                keyInputRef.current.right ||
                touchInputRef.current.right ||
                gp.right,
              up: keyInputRef.current.up || touchInputRef.current.up || gp.up,
              down:
                keyInputRef.current.down ||
                touchInputRef.current.down ||
                gp.down,
              blockHeld:
                keyInputRef.current.block ||
                touchInputRef.current.block ||
                gp.block,
              lightPressed: queuedActionsRef.current.light || gp.light,
              hookPressed: queuedActionsRef.current.hook || gp.hook,
              straightPressed: queuedActionsRef.current.straight || gp.straight,
              bodyBlastPressed:
                queuedActionsRef.current.bodyBlast || gp.bodyBlast,
              dodgePressed: queuedActionsRef.current.dodge || gp.dodge,
            };
            queuedActionsRef.current.light = false;
            queuedActionsRef.current.hook = false;
            queuedActionsRef.current.straight = false;
            queuedActionsRef.current.bodyBlast = false;
            queuedActionsRef.current.dodge = false;

            engine.update(dt, input, metrics);
          }

          const sizeChanged =
            metrics.viewW !== lastRenderW || metrics.viewH !== lastRenderH;
          if (sizeChanged) {
            frozenFrameRendered = false;
          }

          // While actively playing, render at 60fps. While paused/modal/comic is open,
          // render a single frozen backdrop frame (and re-render on resize) to save GPU & battery.
          if (isActivelyPlaying || !frozenFrameRendered) {
            const ctx = getCanvasContext(canvas);
            if (ctx && metrics.viewW > 0 && metrics.viewH > 0) {
              if (
                canvas.width !== metrics.viewW ||
                canvas.height !== metrics.viewH
              ) {
                canvas.width = metrics.viewW;
                canvas.height = metrics.viewH;
              }
              lastRenderW = metrics.viewW;
              lastRenderH = metrics.viewH;
              ctx.setTransform(1, 0, 0, 1, 0, 0);
              ctx.save();
              try {
                engine.render(ctx, metrics);
              } finally {
                ctx.restore();
              }
              if (!isActivelyPlaying) {
                frozenFrameRendered = true;
              }
            }
          }

          if (isActivelyPlaying) {
            const cutsceneActiveNow = engine.hasActiveCutscene();
            hudAccumulator += dt;
            if (
              hudAccumulator >= 0.1 ||
              cutsceneActiveNow !== lastCutsceneActive
            ) {
              hudAccumulator = 0;
              lastCutsceneActive = cutsceneActiveNow;
              setHud(engine.getHudSnapshot());
            }
          }
        } catch (err) {
          console.error('Game loop frame error:', err);
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [phase]);

  const defeatedOpenCount = getDefeatedOpenChampionCount(unlockedChampions);
  const defeatedPreChampCount = getDefeatedPreChampCount(unlockedChampions);

  const handleRetryStoryFight = () => {
    const engine = engineRef.current;
    if (!engine) return;
    setNewlyUnlockedChamp(null);
    queuedActionsRef.current.light = false;
    queuedActionsRef.current.hook = false;
    queuedActionsRef.current.straight = false;
    queuedActionsRef.current.bodyBlast = false;
    queuedActionsRef.current.dodge = false;
    const result = engine.retryCurrentStoryFight(metricsRef.current);
    if (!result.ok) {
      handleRestart();
      return;
    }
    setHud(engine.getHudSnapshot());
    setLoadEpoch((n) => n + 1);
    arcadeAudio.setMuted(false);
    arcadeAudio.unlock();
    arcadeAudio.startMusic(
      getBgmTrackForRound(hud.stageNumber, result.kind === 'champion')
    );
    setPhase('PLAYING');
  };

  const handleRestart = () => {
    const engine = engineRef.current;
    if (!engine) return;
    setNewlyUnlockedChamp(null);
    setVsEndgameUnlock(null);
    const restartRound = vsConfig ? vsConfig.arenaRound : hud.stageNumber;
    engine.resetRun(
      difficulty,
      metricsRef.current.laneHeight,
      restartRound,
      vsConfig,
      bodyBlastUnlockedRef.current,
      upgradeLevelsRef.current
    );
    engine.setUnlockedChampions(unlockedChampionsRef.current);
    try {
      const savedSuper = localStorage.getItem(
        EQUIPPED_SUPER_KEY
      ) as SuperPunchId | null;
      if (savedSuper) {
        engine.setEquippedSuperPunch(savedSuper, false);
      }
    } catch {
      // Ignore localStorage restrictions
    }
    setHud(engine.getHudSnapshot());
    setLoadEpoch((n) => n + 1);
    arcadeAudio.setMuted(false);
    arcadeAudio.unlock();
    const isChampionVs = Boolean(
      vsConfig &&
        !isVsStreetSubBossMatch(vsConfig) &&
        vsConfig.opponentPalette !== 'white_tiger'
    );
    arcadeAudio.startMusic(getBgmTrackForRound(restartRound, isChampionVs));
    setPhase('PLAYING');
  };

  const hpPercent = Math.max(0, Math.min(100, (hud.hp / hud.maxHp) * 100));
  const stmPercent = Math.max(
    0,
    Math.min(100, (hud.stamina / hud.maxStamina) * 100)
  );
  const enemyHpPercent = hud.activeEnemy
    ? Math.max(
        0,
        Math.min(100, (hud.activeEnemy.hp / hud.activeEnemy.maxHp) * 100)
      )
    : 0;
  const activeSuperSpec = getSuperPunchSpec(hud.equippedSuperPunch);
  const activeSuperUsesLeft =
    hud.superPunchUses[hud.equippedSuperPunch] ?? activeSuperSpec.maxUsesPerRound;
  const activeSuperUsesMax = activeSuperSpec.maxUsesPerRound;
  const unlockedSuperIds = hud.unlockedSuperPunches;
  const activeSuperIndex = Math.max(
    0,
    unlockedSuperIds.indexOf(hud.equippedSuperPunch)
  );
  const newlyUnlockedSuperSpec = newlyUnlockedChamp
    ? getSuperPunchByChampion(newlyUnlockedChamp)
    : null;

  return (
    <div
      className={
        isRotatedSideView
          ? 'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 w-[100dvh] h-[100vw] z-50 bg-[#0b0d14] text-slate-100 overflow-hidden select-none flex flex-col'
          : 'fixed inset-0 w-full h-full bg-[#0b0d14] text-slate-100 overflow-hidden select-none flex flex-col'
      }
    >
      {/* Top Arcade HUD — pure transparent floating bars in horizontal Side-Screen mode (no dark top bar or extra chrome); full HUD restores in vertical mode */}
      <header
        style={
          isOverlayControls
            ? {
                paddingTop: isRotatedSideView
                  ? '4px'
                  : 'max(4px, env(safe-area-inset-top))',
                paddingLeft: isRotatedSideView
                  ? '10px'
                  : 'max(10px, env(safe-area-inset-left))',
                paddingRight: isRotatedSideView
                  ? '10px'
                  : 'max(10px, env(safe-area-inset-right))',
              }
            : undefined
        }
        className={
          isOverlayControls
            ? `pointer-events-none absolute top-0 inset-x-0 z-20 w-full bg-transparent px-2.5 transition-opacity ${
                !stageAssetsReady && phase === 'PLAYING'
                  ? 'opacity-0'
                  : 'opacity-100'
              }`
            : 'relative z-10 shrink-0 w-full bg-slate-950/95 border-b border-slate-800 px-3 py-1.5 sm:px-5 sm:py-2'
        }
      >
        {isOverlayControls ? (
          <div className="max-w-7xl mx-auto flex items-start justify-between gap-2">
            {/* Compact Floating Player Meters */}
            <div className="flex-1 min-w-0 max-w-[210px]">
              <div className="flex items-center justify-between text-[8.5px] font-pixel leading-none mb-0.5 gap-1">
                <div className="flex items-center gap-1 min-w-0">
                  <span className="text-blue-300 truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
                    {hud.playerName}
                  </span>
                  {hud.bout && (
                    <span
                      className="inline-flex items-center gap-0.5 shrink-0"
                      aria-label={`${hud.bout.playerWins} of 2 knockouts`}
                    >
                      {[0, 1].map((idx) => (
                        <span
                          key={idx}
                          className={`w-1.5 h-1.5 rounded-full border ${
                            idx < hud.bout!.playerWins
                              ? 'bg-amber-400 border-amber-200'
                              : 'bg-slate-900/80 border-slate-500'
                          }`}
                        />
                      ))}
                    </span>
                  )}
                </div>
                <span className="text-white/95 tabular-nums shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
                  {hud.hp}/{hud.maxHp}
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-950/65 border border-white/25 rounded-sm overflow-hidden">
                <div
                  style={{ width: `${hpPercent}%` }}
                  className={`h-full transition-all duration-75 ${
                    hpPercent > 45
                      ? 'bg-emerald-500'
                      : hpPercent > 22
                      ? 'bg-amber-400'
                      : 'bg-red-500'
                  }`}
                />
              </div>
              <div className="flex items-center gap-1 mt-0.5">
                <div className="flex-1 h-1 bg-slate-950/65 border border-white/15 rounded-sm overflow-hidden">
                  <div
                    style={{ width: `${stmPercent}%` }}
                    className="h-full bg-sky-400"
                  />
                </div>
                <div className="flex-1 h-1 bg-slate-950/65 border border-white/15 rounded-sm overflow-hidden">
                  <div
                    style={{ width: `${hud.powerMeter}%` }}
                    className={`h-full ${
                      hud.powerMeter >= 100 ? 'bg-yellow-400' : 'bg-amber-500'
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Compact Score & Round */}
            <div className="flex flex-col items-center shrink-0 px-1 leading-tight">
              <span className="font-pixel text-[8.5px] text-amber-300 tabular-nums drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
                {hud.score.toString().padStart(6, '0')}
              </span>
              <span className="font-arcade text-[9.5px] text-white/90 font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
                {hud.bout
                  ? `RD ${hud.bout.round}`
                  : hud.mode === 'VS'
                  ? 'VS'
                  : `LVL ${hud.stageNumber}/${hud.totalStages}`}
                {hud.comboCount > 1 ? ` · ${hud.comboCount}H` : ''}
              </span>
            </div>

            {/* Floating Enemy HP + Single Minimal Pause Button */}
            <div className="flex items-start gap-1.5 flex-1 justify-end min-w-0 max-w-[210px]">
              {hud.activeEnemy ? (
                <div className="flex-1 min-w-[70px] max-w-[165px]">
                  <div className="flex items-center justify-between text-[8.5px] font-pixel leading-none mb-0.5 gap-1">
                    <span className="text-red-400 truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
                      {hud.activeEnemy.name}
                    </span>
                    {hud.bout && (
                      <span
                        className="inline-flex items-center gap-0.5 shrink-0"
                        aria-label={`${hud.bout.enemyWins} of 2 knockouts`}
                      >
                        {[0, 1].map((idx) => (
                          <span
                            key={idx}
                            className={`w-1.5 h-1.5 rounded-full border ${
                              idx < hud.bout!.enemyWins
                                ? 'bg-red-500 border-red-200'
                                : 'bg-slate-900/80 border-slate-500'
                            }`}
                          />
                        ))}
                      </span>
                    )}
                  </div>
                  <div className="w-full h-1.5 bg-slate-950/65 border border-white/25 rounded-sm overflow-hidden">
                    <div
                      style={{ width: `${enemyHpPercent}%` }}
                      className="h-full bg-red-500 transition-all duration-75"
                    />
                  </div>
                </div>
              ) : null}

              {canUseFullscreenApi() && !isStandaloneDisplay() ? (
                <button
                  type="button"
                  onClick={() => void handleToggleFullscreen()}
                  title={
                    isFullscreen
                      ? 'Exit Full Screen'
                      : 'Full Screen (Hide Browser Bars)'
                  }
                  aria-label={isFullscreen ? 'Exit Full Screen' : 'Full Screen'}
                  className={`pointer-events-auto h-6 shrink-0 inline-flex items-center justify-center gap-1 rounded-full cursor-pointer border transition-colors ${
                    isFullscreen
                      ? 'w-6 bg-slate-950/35 hover:bg-slate-950/65 text-white/85 border-white/25'
                      : 'px-2 bg-amber-500/85 hover:bg-amber-400 text-slate-950 border-amber-200 font-arcade text-[9px] font-extrabold tracking-wide shadow-[0_0_8px_rgba(245,158,11,0.55)]'
                  }`}
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-3 h-3" />
                  ) : (
                    <>
                      <Maximize2 className="w-3 h-3 shrink-0" />
                      <span>FULL</span>
                    </>
                  )}
                </button>
              ) : null}

              <button
                type="button"
                onClick={() =>
                  setPhase((p) =>
                    p === 'PLAYING' ? 'PAUSED' : p === 'PAUSED' ? 'PLAYING' : p
                  )
                }
                aria-label={phase === 'PAUSED' ? 'Resume game' : 'Pause game'}
                className="pointer-events-auto h-6 w-6 shrink-0 inline-flex items-center justify-center rounded-full bg-slate-950/35 hover:bg-slate-950/65 text-white/85 cursor-pointer border border-white/25"
              >
                {phase === 'PAUSED' ? (
                  <Play className="w-3 h-3" />
                ) : (
                  <Pause className="w-3 h-3" />
                )}
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-1.5 sm:gap-4">
              {/* Player Meters */}
              <div className="flex-1 min-w-0 max-w-xs">
                <div className="flex items-center justify-between text-[10px] sm:text-xs font-pixel mb-0.5 gap-1.5">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-blue-400 truncate">
                      {hud.playerName}
                    </span>
                    {hud.bout && (
                      <span
                        className="inline-flex items-center gap-1 shrink-0"
                        aria-label={`${hud.bout.playerWins} of 2 knockouts`}
                      >
                        {[0, 1].map((idx) => (
                          <span
                            key={idx}
                            className={`w-2 h-2 rounded-full border ${
                              idx < hud.bout!.playerWins
                                ? 'bg-amber-400 border-amber-200 shadow-[0_0_5px_rgba(251,191,36,0.9)]'
                                : 'bg-slate-900 border-slate-600'
                            }`}
                          />
                        ))}
                      </span>
                    )}
                  </div>
                  <span className="text-slate-100 tabular-nums shrink-0">
                    HP {hud.hp}/{hud.maxHp}
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-950/90 border border-slate-700 rounded-sm overflow-hidden">
                  <div
                    style={{ width: `${hpPercent}%` }}
                    className={`h-full transition-all duration-75 ${
                      hpPercent > 45
                        ? 'bg-emerald-500'
                        : hpPercent > 22
                        ? 'bg-amber-400'
                        : 'bg-red-500'
                    }`}
                  />
                </div>
                <div className="grid grid-cols-2 gap-1.5 mt-1">
                  <div className="h-1.5 bg-slate-950/90 border border-slate-800 rounded-sm overflow-hidden">
                    <div
                      style={{ width: `${stmPercent}%` }}
                      className="h-full bg-sky-400"
                    />
                  </div>
                  <div className="h-1.5 bg-slate-950/90 border border-slate-800 rounded-sm overflow-hidden">
                    <div
                      style={{ width: `${hud.powerMeter}%` }}
                      className={`h-full ${
                        hud.powerMeter >= 100 ? 'bg-yellow-400' : 'bg-amber-500'
                      }`}
                    />
                  </div>
                </div>
                {hud.playerPalette === 'hero' ? (
                  <div className="mt-1 flex items-center gap-1.5">
                    <span
                      className="font-arcade text-[9px] font-bold tracking-wide uppercase truncate max-w-[78px] shrink-0"
                      style={{
                        color:
                          activeSuperSpec.unlimitedUses ||
                          activeSuperUsesLeft > 0
                            ? activeSuperSpec.accentHex
                            : '#f87171',
                      }}
                    >
                      {activeSuperSpec.name}
                    </span>
                    {activeSuperSpec.unlimitedUses ? (
                      <div
                        className="flex-1 h-1.5 rounded-[1px] border border-white/40"
                        style={{ backgroundColor: activeSuperSpec.accentHex }}
                        aria-label={`${activeSuperSpec.name}: unlimited uses`}
                      />
                    ) : (
                      <div
                        className="flex-1 flex items-center gap-0.5 h-1.5"
                        aria-label={`${activeSuperSpec.name} uses remaining: ${activeSuperUsesLeft} of ${activeSuperUsesMax}`}
                      >
                        {Array.from({ length: activeSuperUsesMax }).map(
                          (_, idx) => {
                            const filled = idx < activeSuperUsesLeft;
                            return (
                              <span
                                key={idx}
                                style={{
                                  backgroundColor: filled
                                    ? activeSuperSpec.accentHex
                                    : undefined,
                                }}
                                className={`flex-1 h-full rounded-[1px] border ${
                                  filled
                                    ? 'border-white/40'
                                    : 'bg-slate-900 border-slate-700/80'
                                }`}
                              />
                            );
                          }
                        )}
                      </div>
                    )}
                    <span
                      className={`font-pixel text-[8px] tabular-nums shrink-0 ${
                        activeSuperSpec.unlimitedUses
                          ? 'text-amber-300'
                          : activeSuperUsesLeft > 0
                          ? 'text-slate-200'
                          : 'text-red-400'
                      }`}
                    >
                      {activeSuperSpec.unlimitedUses
                        ? '∞'
                        : `${activeSuperUsesLeft}/${activeSuperUsesMax}`}
                    </span>
                  </div>
                ) : null}
              </div>

              {/* Score & Round */}
              <div className="flex flex-col items-center shrink-0 px-0.5 sm:px-1">
                <span className="font-pixel text-[9px] sm:text-xs text-amber-400 tabular-nums">
                  {hud.score.toString().padStart(6, '0')}
                </span>
                <span className="font-arcade text-[10px] sm:text-xs text-slate-300 font-bold whitespace-nowrap">
                  {hud.bout
                    ? `ROUND ${hud.bout.round}`
                    : hud.mode === 'VS'
                    ? 'VS MODE'
                    : `LVL ${hud.stageNumber}/${hud.totalStages}`}{' '}
                  {hud.comboCount > 1 ? `· ${hud.comboCount} HIT` : ''}
                </span>
              </div>

              {/* Enemy Target Health + Quick Controls */}
              <div className="flex items-center gap-1 sm:gap-2 shrink-0 sm:flex-1 justify-end sm:min-w-0 max-w-xs">
                {hud.activeEnemy ? (
                  <div className="flex-1 min-w-0 max-w-[150px] hidden sm:block">
                    <div className="flex items-center justify-between text-[10px] font-pixel mb-0.5 gap-1">
                      <span className="text-red-400 truncate">
                        {hud.activeEnemy.name}
                      </span>
                      {hud.bout && (
                        <span
                          className="inline-flex items-center gap-1 shrink-0"
                          aria-label={`${hud.bout.enemyWins} of 2 knockouts`}
                        >
                          {[0, 1].map((idx) => (
                            <span
                              key={idx}
                              className={`w-2 h-2 rounded-full border ${
                                idx < hud.bout!.enemyWins
                                  ? 'bg-red-500 border-red-200 shadow-[0_0_5px_rgba(239,68,68,0.9)]'
                                  : 'bg-slate-900 border-slate-600'
                              }`}
                            />
                          ))}
                        </span>
                      )}
                    </div>
                    <div className="w-full h-2.5 bg-slate-950/90 border border-slate-700 rounded-sm overflow-hidden">
                      <div
                        style={{ width: `${enemyHpPercent}%` }}
                        className="h-full bg-red-500 transition-all duration-75"
                      />
                    </div>
                  </div>
                ) : null}

                <button
                  type="button"
                  onClick={handleToggleSideView}
                  title="Preview Full-Screen Sideways Gameplay with Transparent Controls"
                  aria-label="Side Screen View"
                  className="inline-flex min-h-[32px] min-w-[32px] px-1.5 sm:min-h-[36px] sm:min-w-0 sm:px-2.5 items-center justify-center gap-1 rounded bg-amber-500/20 hover:bg-amber-500/35 text-[11px] sm:text-xs font-arcade font-bold text-amber-300 cursor-pointer whitespace-nowrap border border-amber-400/70"
                >
                  <RotateCw className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">Side</span>
                </button>

                <button
                  type="button"
                  onClick={() => void handleToggleFullscreen()}
                  title={
                    isFullscreen
                      ? 'Exit Full Screen'
                      : 'Full Screen (Hide Browser Bars)'
                  }
                  aria-label={isFullscreen ? 'Exit Full Screen' : 'Full Screen'}
                  className="min-h-[32px] min-w-[32px] sm:min-h-[36px] sm:min-w-[36px] flex items-center justify-center rounded bg-slate-900/80 hover:bg-slate-800 text-slate-100 cursor-pointer border border-slate-700"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowTouchPad((v) => !v)}
                  className="hidden lg:inline-flex min-h-[36px] px-2.5 items-center justify-center rounded bg-slate-900/80 hover:bg-slate-800 text-xs font-arcade text-slate-200 cursor-pointer whitespace-nowrap border border-slate-700"
                >
                  {showTouchPad ? 'Hide Pad' : 'Show Pad'}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setPhase((p) =>
                      p === 'PLAYING' ? 'PAUSED' : p === 'PAUSED' ? 'PLAYING' : p
                    )
                  }
                  aria-label={phase === 'PAUSED' ? 'Resume game' : 'Pause game'}
                  className="min-h-[32px] min-w-[32px] sm:min-h-[36px] sm:min-w-[36px] flex items-center justify-center rounded bg-slate-900/80 hover:bg-slate-800 text-slate-100 cursor-pointer border border-slate-700"
                >
                  {phase === 'PAUSED' ? (
                    <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  ) : (
                    <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={onExitToTitle}
                  aria-label="Back to homepage"
                  className="min-h-[32px] min-w-[32px] sm:min-h-[36px] sm:min-w-[36px] flex items-center justify-center rounded bg-slate-900/80 hover:bg-slate-800 text-slate-100 cursor-pointer border border-slate-700"
                >
                  <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>

            {hud.activeEnemy ? (
              <div className="sm:hidden mt-1 flex items-center gap-2">
                <span className="font-pixel text-[9px] text-red-400 truncate max-w-[150px]">
                  {hud.activeEnemy.name}
                </span>
                <div className="flex-1 h-2 bg-slate-950/90 border border-slate-700 rounded-sm overflow-hidden">
                  <div
                    style={{ width: `${enemyHpPercent}%` }}
                    className="h-full bg-red-500"
                  />
                </div>
              </div>
            ) : null}
          </>
        )}
      </header>

      {/* Balanced Center Play Area (Backdrop + Blacktop Street) */}
      <div
        ref={stageContainerRef}
        className="relative flex-1 min-h-0 w-full overflow-hidden"
      >
        <canvas
          ref={canvasRef}
          width={canvasDims.w}
          height={canvasDims.h}
          className="pixelated w-full h-full block"
        />

        {/* Stage / Boss Announcement */}
        {hud.announcement && phase === 'PLAYING' && !hud.cutscene ? (
          <div
            className={`pointer-events-none absolute left-1/2 -translate-x-1/2 z-10 px-4 py-1 rounded bg-slate-950/85 border border-amber-400 text-center shadow-lg ${
              isOverlayControls ? 'top-10' : 'top-3'
            }`}
          >
            <p className="font-pixel text-[10px] sm:text-xs text-amber-400 whitespace-nowrap">
              {hud.announcement}
            </p>
          </div>
        ) : null}

        {/* Round 7 Louisville Street Ring Close-Up Cutscene */}
        {hud.cutscene && phase === 'PLAYING' ? (
          <CutsceneOverlay
            cutscene={hud.cutscene}
            onAdvance={() => {
              const engine = engineRef.current;
              if (!engine) return;
              engine.advanceCutscene();
              setHud(engine.getHudSnapshot());
            }}
            onSkip={() => {
              const engine = engineRef.current;
              if (!engine) return;
              engine.skipCutscene();
              setHud(engine.getHudSnapshot());
            }}
          />
        ) : null}

        {/* Quick-Pause Super Punch Toggle Overlay (triggered from button between BLOCK & HOOK) */}
        {quickPunchOpen && phase === 'PLAYING' && hud.playerPalette === 'hero' ? (
          <div
            onClick={() => setQuickPunchOpen(false)}
            className="absolute inset-0 z-20 bg-slate-950/75 backdrop-blur-[2px] flex items-center justify-center p-2.5 sm:p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-[#12172a]/95 border-2 border-amber-400/90 rounded-xl p-3 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="font-pixel text-[9.5px] text-amber-400 truncate">
                    PAUSED · PUNCHES ({unlockedSuperIds.length}/
                    {SUPER_PUNCHES.length})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCycleSuperPunch}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-amber-400/70 text-amber-300 font-arcade text-[10px] font-bold shrink-0 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>NEXT</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1.5 max-h-44 overflow-y-auto pr-0.5">
                {SUPER_PUNCHES.map((sp) => {
                  const isUnlocked = unlockedSuperIds.includes(sp.id);
                  const isEquipped = hud.equippedSuperPunch === sp.id;
                  const spUsesLeft =
                    hud.superPunchUses[sp.id] ?? sp.maxUsesPerRound;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      disabled={!isUnlocked}
                      onClick={() => {
                        if (isEquipped) {
                          setQuickPunchOpen(false);
                        } else {
                          handleSelectSuperPunch(sp.id);
                        }
                      }}
                      className={`rounded-md border px-2 py-1.5 text-left transition-colors ${
                        isEquipped
                          ? 'bg-amber-500/25 border-amber-400 text-white cursor-pointer'
                          : isUnlocked
                          ? 'bg-slate-900 hover:bg-slate-800 border-slate-600 text-slate-100 cursor-pointer'
                          : 'bg-slate-950/70 border-slate-800 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-pixel text-[8px] truncate">
                          {isUnlocked ? sp.name : 'LOCKED'}
                        </span>
                        {!isUnlocked ? (
                          <Lock className="w-3 h-3 shrink-0 text-slate-500" />
                        ) : (
                          <span
                            className={`font-arcade text-[9px] font-bold shrink-0 tabular-nums ${
                              sp.unlimitedUses
                                ? 'text-amber-300'
                                : spUsesLeft <= 0
                                ? 'text-red-400'
                                : isEquipped
                                ? 'text-amber-300'
                                : 'text-slate-300'
                            }`}
                          >
                            {sp.unlimitedUses
                              ? '∞'
                              : `${spUsesLeft}/${sp.maxUsesPerRound}`}
                          </span>
                        )}
                      </div>
                      <div className="font-arcade text-[9.5px] text-slate-400 truncate mt-0.5">
                        {isUnlocked
                          ? `${sp.championName} · STM ${sp.staminaCost}`
                          : `Story: Beat ${sp.championName}`}
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="font-arcade text-[10.5px] text-amber-200/90 mt-2 leading-snug">
                <span className="font-bold text-amber-300">
                  {activeSuperSpec.name}:
                </span>{' '}
                {activeSuperSpec.summary}
              </p>

              <button
                type="button"
                onClick={() => setQuickPunchOpen(false)}
                className="mt-2.5 w-full min-h-[38px] rounded-lg bg-amber-500 hover:bg-amber-400 active:scale-[0.99] text-slate-950 font-pixel text-[10.5px] cursor-pointer"
              >
                RESUME FIGHT
              </button>
            </div>
          </div>
        ) : null}
      </div>

      {/* Controls: Transparent Floating Side-by-Side Overlay (Landscape / Overlay Mode) OR Docked Bottom Deck (Portrait / Classic) */}
      {showTouchPad && isOverlayControls ? (
        phase === 'PLAYING' &&
        stageAssetsReady &&
        !hud.cutscene &&
        !quickPunchOpen &&
        postFightComicPhase === 'hidden' ? (
          <TouchControls
            variant="overlay"
            rotated90={isRotatedSideView}
            superStraightReady={hud.powerMeter >= 100}
            bodyBlastUnlocked={
              hud.bodyBlastUnlocked && hud.playerPalette === 'hero'
            }
            isUnderDog={hud.playerPalette === 'hero'}
            activeSuperPunch={activeSuperSpec}
            unlockedSuperCount={unlockedSuperIds.length}
            activeSuperIndex={activeSuperIndex}
            superUsesLeft={activeSuperUsesLeft}
            superUsesMax={activeSuperUsesMax}
            quickPunchPaused={quickPunchOpen}
            onCycleSuper={handleCycleSuperPunch}
            onQuickPausePunches={handleToggleQuickPunchPause}
            onMoveChange={(dir) => {
              touchInputRef.current.left = dir.left;
              touchInputRef.current.right = dir.right;
              touchInputRef.current.up = dir.up;
              touchInputRef.current.down = dir.down;
            }}
            onLight={() => {
              queuedActionsRef.current.light = true;
            }}
            onHook={() => {
              queuedActionsRef.current.hook = true;
            }}
            onStraight={() => {
              queuedActionsRef.current.straight = true;
            }}
            onBodyBlast={() => {
              queuedActionsRef.current.bodyBlast = true;
            }}
            onDodge={() => {
              queuedActionsRef.current.dodge = true;
            }}
            onBlockChange={(held) => {
              touchInputRef.current.block = held;
            }}
          />
        ) : null
      ) : showTouchPad ? (
        <footer className="relative z-10 shrink-0 w-full bg-[#07090f] border-t border-slate-800/90">
          <TouchControls
            variant="deck"
            superStraightReady={hud.powerMeter >= 100}
            bodyBlastUnlocked={
              hud.bodyBlastUnlocked && hud.playerPalette === 'hero'
            }
            isUnderDog={hud.playerPalette === 'hero'}
            activeSuperPunch={activeSuperSpec}
            unlockedSuperCount={unlockedSuperIds.length}
            activeSuperIndex={activeSuperIndex}
            superUsesLeft={activeSuperUsesLeft}
            superUsesMax={activeSuperUsesMax}
            quickPunchPaused={quickPunchOpen}
            onCycleSuper={handleCycleSuperPunch}
            onQuickPausePunches={handleToggleQuickPunchPause}
            onMoveChange={(dir) => {
              touchInputRef.current.left = dir.left;
              touchInputRef.current.right = dir.right;
              touchInputRef.current.up = dir.up;
              touchInputRef.current.down = dir.down;
            }}
            onLight={() => {
              queuedActionsRef.current.light = true;
            }}
            onHook={() => {
              queuedActionsRef.current.hook = true;
            }}
            onStraight={() => {
              queuedActionsRef.current.straight = true;
            }}
            onBodyBlast={() => {
              queuedActionsRef.current.bodyBlast = true;
            }}
            onDodge={() => {
              queuedActionsRef.current.dodge = true;
            }}
            onBlockChange={(held) => {
              touchInputRef.current.block = held;
            }}
          />
        </footer>
      ) : (
        <footer className="relative z-10 shrink-0 w-full bg-[#0b0d14] border-t border-slate-800 px-4 py-2 flex items-center justify-between gap-3 text-xs font-arcade text-slate-300">
          <span className="truncate font-bold text-amber-400">
            LVL {hud.stageNumber} · {hud.stageTitle}
          </span>
          <span className="hidden md:inline text-slate-400 truncate">
            MOVE: WASD/ARROWS · JAB: J ·{' '}
            {hud.playerPalette === 'hero' ? 'UPPERCUT' : 'HOOK'}: K · SUPER (
            {hud.playerPalette === 'hero' ? activeSuperSpec.name : 'RIGHT CROSS'}
            ): U{hud.playerPalette === 'hero' ? ' · SWAP SUPER: Q' : ''}
            {hud.bodyBlastUnlocked && hud.playerPalette === 'hero'
              ? ' · HOOK COMBO: B'
              : ''}{' '}
            · BLOCK: L · SLIP: SPACE
          </span>
          <div className="flex items-center gap-2 shrink-0">
            {hud.playerPalette === 'hero' ? (
              <button
                type="button"
                onClick={handleCycleSuperPunch}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-amber-400/80 text-amber-300 font-bold cursor-pointer"
                title="Cycle unlocked Super Punches (Q or Tab)"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{activeSuperSpec.name}</span>
                <span className="text-[10px] text-slate-300 tabular-nums">
                  ({activeSuperIndex + 1}/{unlockedSuperIds.length})
                </span>
              </button>
            ) : null}
          </div>
        </footer>
      )}

      {/* Dedicated Post-Round Upgrade Choice Screen — confirms choice & returns straight to Story Globe */}
      {phase === 'STAGE_CLEAR' && (() => {
        const hasAvailableUpgrade = UPGRADE_CHOICES.some(
          (u) => (upgradeLevels[u.id] ?? 0) < MAX_UPGRADE_LEVEL
        );
        const pickedUpgradeAvailable =
          (upgradeLevels[selectedUpgrade] ?? 0) < MAX_UPGRADE_LEVEL;
        const canConfirm = !hasAvailableUpgrade || pickedUpgradeAvailable;
        return (
          <div className="absolute inset-0 bg-[#05070e]/95 backdrop-blur-sm flex items-center justify-center p-4 z-20 overflow-y-auto">
            <div className="w-full max-w-lg bg-[#131829] border-2 border-amber-400 rounded-xl p-5 sm:p-6 text-center shadow-2xl my-auto max-h-[94dvh] overflow-y-auto">
              <p className="font-pixel text-[11px] sm:text-xs text-amber-400 tracking-wide">
                {hud.championName} DEFEATED!
              </p>
              <h2 className="font-arcade text-xl sm:text-2xl font-bold text-white mt-1">
                CHOOSE YOUR UPGRADE
              </h2>
              <p className="font-arcade text-xs sm:text-sm text-slate-300 mt-1 mb-4">
                {hasAvailableUpgrade
                  ? 'Pick one Cornerman upgrade for Under Dog, then hit OK to return to the Story Globe.'
                  : 'All three Cornerman upgrades are maxed at Lv 3/3. Hit OK to return to the Story Globe.'}
              </p>

              {!vsConfig && defeatedPreChampCount >= 8 ? (
                <div className="mb-4 rounded-lg border border-yellow-400/75 bg-amber-950/55 px-3 py-2 text-left">
                  <div className="font-pixel text-[10px] text-yellow-300">
                    THE CHAMP UNLOCKED!
                  </div>
                  <div className="font-arcade text-xs font-bold text-white mt-0.5">
                    White Tiger &amp; The Champ are now open on the Story Globe!
                  </div>
                </div>
              ) : !vsConfig && defeatedOpenCount >= 7 ? (
                <div className="mb-4 rounded-lg border border-emerald-400/75 bg-emerald-950/60 px-3 py-2 text-left">
                  <div className="font-pixel text-[10px] text-emerald-300">
                    ALL 7 CHAMPIONS DEFEATED — THE GREATEST UNLOCKED!
                  </div>
                  <div className="font-arcade text-xs font-bold text-white mt-0.5">
                    Louisville Coliseum is now open on the Story Globe!
                  </div>
                </div>
              ) : null}

              {newlyUnlockedChamp ? (
                <div className="mb-4 rounded-lg border border-amber-400/70 bg-amber-500/15 px-3 py-2.5 text-left">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={`/assets/sprites/heads/${newlyUnlockedChamp}.png?v=2`}
                      alt={getVsFighterSpec(newlyUnlockedChamp).name}
                      className="w-9 h-9 object-contain shrink-0 [image-rendering:pixelated]"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-pixel text-[9.5px] text-amber-300">
                        SPECIAL PUNCH EARNED!
                      </div>
                      <div className="font-arcade text-xs font-bold text-white truncate">
                        {`${getVsFighterSpec(newlyUnlockedChamp).name} beaten (${unlockedChampions.length}/9 Champions)`}
                      </div>
                    </div>
                  </div>
                  {newlyUnlockedSuperSpec ? (
                    <div className="mt-2 pt-2 border-t border-amber-400/30 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-pixel text-[9px] text-yellow-300">
                          {newlyUnlockedSuperSpec.name}
                        </div>
                        <div className="font-arcade text-[11px] text-slate-200 leading-snug mt-0.5">
                          {newlyUnlockedSuperSpec.summary}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectSuperPunch(newlyUnlockedSuperSpec.id)
                        }
                        className={`shrink-0 px-2.5 py-1.5 rounded font-pixel text-[9px] cursor-pointer border ${
                          hud.equippedSuperPunch === newlyUnlockedSuperSpec.id
                            ? 'bg-emerald-500 border-emerald-200 text-slate-950'
                            : 'bg-amber-400 hover:bg-amber-300 border-yellow-100 text-slate-950'
                        }`}
                      >
                        {hud.equippedSuperPunch === newlyUnlockedSuperSpec.id
                          ? 'EQUIPPED'
                          : 'EQUIP'}
                      </button>
                    </div>
                  ) : null}
                </div>
              ) : null}

              {/* 3 Cornerman Upgrade Choices */}
              <div className="mb-5 text-left">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-arcade text-xs font-bold text-slate-300">
                    CORNERMAN TRAINING BOOSTS
                  </span>
                  <span className="font-pixel text-[8px] text-amber-300/90">
                    CAP: LV {MAX_UPGRADE_LEVEL} EACH
                  </span>
                </div>
                <div className="space-y-2.5">
                  {UPGRADE_CHOICES.map((u) => {
                    const lv = upgradeLevels[u.id] ?? 0;
                    const isMaxed = lv >= MAX_UPGRADE_LEVEL;
                    const isPicked = !isMaxed && selectedUpgrade === u.id;
                    return (
                      <button
                        key={u.id}
                        type="button"
                        disabled={isMaxed}
                        onClick={() => {
                          if (!isMaxed) setSelectedUpgrade(u.id);
                        }}
                        className={`w-full rounded-xl border-2 px-3.5 py-3 text-left transition-all flex items-center justify-between gap-3 ${
                          isMaxed
                            ? 'bg-slate-900/75 border-slate-800 text-slate-500 cursor-not-allowed opacity-70'
                            : isPicked
                            ? 'bg-blue-700/90 border-amber-400 text-white shadow-md shadow-amber-500/15 cursor-pointer'
                            : 'bg-[#1a2138] hover:bg-[#222b48] border-slate-700 text-slate-200 cursor-pointer'
                        }`}
                      >
                        <div className="min-w-0">
                          <div
                            className={`font-pixel text-[10px] sm:text-[11px] leading-tight ${
                              isMaxed ? 'text-emerald-400/80' : 'text-amber-300'
                            }`}
                          >
                            {u.title}
                          </div>
                          <div className="font-arcade text-xs sm:text-sm text-slate-200 mt-1 leading-snug">
                            {u.detail}
                          </div>
                        </div>
                        <div className="shrink-0 flex flex-col items-end gap-1.5">
                          <span
                            className={`font-pixel text-[8.5px] ${
                              isMaxed
                                ? 'text-emerald-400'
                                : isPicked
                                ? 'text-amber-300'
                                : 'text-slate-300'
                            }`}
                          >
                            {isMaxed ? 'MAX' : `${lv}/${MAX_UPGRADE_LEVEL}`}
                          </span>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: MAX_UPGRADE_LEVEL }).map(
                              (_, pipIdx) => (
                                <span
                                  key={pipIdx}
                                  className={`h-2 w-4 rounded-sm ${
                                    pipIdx < lv
                                      ? isMaxed
                                        ? 'bg-emerald-400'
                                        : 'bg-amber-400'
                                      : isPicked && pipIdx === lv
                                      ? 'bg-amber-300/60 ring-1 ring-amber-200'
                                      : 'bg-slate-700/90'
                                  }`}
                                />
                              )
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                disabled={!canConfirm}
                onClick={() => {
                  setNewlyUnlockedChamp(null);
                  onConfirmStoryUpgrade(
                    hasAvailableUpgrade && pickedUpgradeAvailable
                      ? selectedUpgrade
                      : null
                  );
                }}
                className={`w-full min-h-[50px] rounded-xl font-pixel text-sm tracking-wider transition-all ${
                  canConfirm
                    ? 'bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-slate-950 shadow-lg shadow-amber-500/25 cursor-pointer'
                    : 'bg-slate-800/90 border border-slate-700 text-slate-400 cursor-not-allowed'
                }`}
              >
                OK
              </button>
            </div>
          </div>
        );
      })()}

      {/* Pause Overlay with Super Punch Selector */}
      {phase === 'PAUSED' && (
        <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 z-20 overflow-y-auto">
          <div className="w-full max-w-md bg-[#131829] border-2 border-slate-600 rounded-xl p-4 sm:p-5 text-center shadow-2xl my-auto">
            <h2 className="font-pixel text-base text-white mb-3">PAUSED</h2>

            {hud.playerPalette === 'hero' ? (
              <div className="mb-4 text-left bg-slate-950/75 border border-slate-700 rounded-lg p-3">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-pixel text-[10px] text-amber-400">
                    SUPER PUNCHES ({unlockedSuperIds.length}/
                    {SUPER_PUNCHES.length})
                  </span>
                  <span className="font-arcade text-[11px] text-slate-400">
                    SWAP IN-FIGHT: Q
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 max-h-44 overflow-y-auto pr-0.5">
                  {SUPER_PUNCHES.map((sp) => {
                    const isUnlocked = unlockedSuperIds.includes(sp.id);
                    const isEquipped = hud.equippedSuperPunch === sp.id;
                    const spUsesLeft =
                      hud.superPunchUses[sp.id] ?? sp.maxUsesPerRound;
                    return (
                      <button
                        key={sp.id}
                        type="button"
                        disabled={!isUnlocked}
                        onClick={() => handleSelectSuperPunch(sp.id)}
                        className={`rounded-md border px-2 py-1.5 text-left transition-colors ${
                          isEquipped
                            ? 'bg-amber-500/25 border-amber-400 text-white cursor-pointer'
                            : isUnlocked
                            ? 'bg-slate-900 hover:bg-slate-800 border-slate-600 text-slate-100 cursor-pointer'
                            : 'bg-slate-950/70 border-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-pixel text-[8.5px] truncate">
                            {isUnlocked ? sp.name : 'LOCKED'}
                          </span>
                          {!isUnlocked ? (
                            <Lock className="w-3 h-3 shrink-0 text-slate-500" />
                          ) : (
                            <span
                              className={`font-arcade text-[9px] font-bold shrink-0 tabular-nums ${
                                sp.unlimitedUses
                                  ? 'text-amber-300'
                                  : spUsesLeft <= 0
                                  ? 'text-red-400'
                                  : isEquipped
                                  ? 'text-amber-300'
                                  : 'text-slate-300'
                              }`}
                            >
                              {sp.unlimitedUses
                                ? '∞'
                                : `${spUsesLeft}/${sp.maxUsesPerRound}`}
                            </span>
                          )}
                        </div>
                        <div className="font-arcade text-[10px] text-slate-400 truncate mt-0.5">
                          {isUnlocked
                            ? `${sp.championName} · STM ${sp.staminaCost}`
                            : `Story: Beat ${sp.championName}`}
                        </div>
                      </button>
                    );
                  })}
                </div>
                <p className="font-arcade text-[11px] text-amber-200/90 mt-2 leading-snug">
                  <span className="font-bold text-amber-300">
                    {activeSuperSpec.name}:
                  </span>{' '}
                  {activeSuperSpec.summary}
                </p>
              </div>
            ) : null}

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setPhase('PLAYING')}
                className="w-full min-h-[46px] rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-pixel text-xs cursor-pointer"
              >
                RESUME FIGHT
              </button>
              <button
                type="button"
                onClick={() => setHintsOpen(true)}
                className="w-full min-h-[42px] rounded-lg bg-slate-800 hover:bg-slate-700 border border-amber-500/40 text-amber-300 font-arcade text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Lightbulb className="w-4 h-4 shrink-0" />
                <span>HINTS &amp; WEAKNESS SHEETS (SPOILER ALERT)</span>
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => void handleToggleFullscreen()}
                  className="w-full min-h-[38px] rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-100 font-arcade text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{isFullscreen ? 'EXIT FULLSCREEN' : 'FULL SCREEN'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (isOverlayControls) {
                      setSideViewMode(false);
                      setPadStyleOverride('deck');
                    } else {
                      setPadStyleOverride('overlay');
                    }
                    setPhase('PLAYING');
                  }}
                  className="w-full min-h-[38px] rounded-lg bg-slate-800 hover:bg-slate-700 border border-amber-400/40 text-amber-300 font-arcade text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {isRotatedSideView
                      ? 'EXIT SIDE VIEW'
                      : isOverlayControls
                      ? 'CLASSIC DECK'
                      : 'OVERLAY PAD'}
                  </span>
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="w-full min-h-[42px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-arcade text-xs font-bold cursor-pointer"
                >
                  RESTART RUN
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSideViewMode(false);
                    onExitToTitle();
                  }}
                  className="w-full min-h-[42px] rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 font-arcade text-xs cursor-pointer"
                >
                  CHALLENGE ANOTHER
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Post-Fight Comic Page (Smoke, Stone Hands & The Champ Win/Loss/Ending) with Smooth Fade-In/Fade-Out & NEXT Button */}
      {postFightComicPhase !== 'hidden' && postFightComicKind && (
        <div
          className="fixed inset-0 z-50 bg-black flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={
            postFightComicKind === 'smoke_underdog_wins'
              ? 'Under Dog defeats Smoke comic page'
              : postFightComicKind === 'smoke_wins'
              ? 'Smoke defeats Under Dog comic page'
              : postFightComicKind === 'stone_underdog_wins'
              ? 'Under Dog defeats Stone Hands comic page'
              : postFightComicKind === 'stone_wins'
              ? 'Stone Hands defeats Under Dog comic page'
              : postFightComicKind === 'hitman_underdog_wins'
              ? 'Under Dog defeats Hitman comic page'
              : postFightComicKind === 'hitman_wins'
              ? 'Hitman defeats Under Dog comic page'
              : postFightComicKind === 'pop_man_underdog_wins'
              ? 'Under Dog defeats Pop-Man comic page'
              : postFightComicKind === 'pop_man_wins'
              ? 'Pop-Man defeats Under Dog comic page'
              : postFightComicKind === 'sweet_science_underdog_wins'
              ? 'Under Dog defeats Sweet Science comic page'
              : postFightComicKind === 'sweet_science_wins'
              ? 'Sweet Science defeats Under Dog comic page'
              : postFightComicKind === 'gypsy_underdog_wins'
              ? 'Under Dog defeats Gypsy King comic page'
              : postFightComicKind === 'gypsy_wins'
              ? 'Gypsy King defeats Under Dog comic page'
              : postFightComicKind === 'big_g_underdog_wins'
              ? 'Under Dog defeats Big G comic page'
              : postFightComicKind === 'big_g_wins'
              ? 'Big G defeats Under Dog comic page'
              : postFightComicKind === 'greatest_underdog_wins'
              ? 'Under Dog defeats The Greatest comic page'
              : postFightComicKind === 'greatest_wins'
              ? 'The Greatest defeats Under Dog comic page'
              : postFightComicKind === 'champ_defeated_1'
              ? 'Under Dog defeats The Champ on the rooftop and becomes Box City Champion comic page'
              : 'The Champ victory comic page'
          }
        >
          <div
            className={`w-full ${
              postFightComicKind === 'sweet_science_underdog_wins' ||
              postFightComicKind === 'sweet_science_wins' ||
              postFightComicKind === 'big_g_underdog_wins' ||
              postFightComicKind === 'big_g_wins'
                ? 'max-w-lg'
                : postFightComicKind === 'smoke_underdog_wins' ||
                  postFightComicKind === 'stone_underdog_wins' ||
                  postFightComicKind === 'stone_wins' ||
                  postFightComicKind === 'pop_man_underdog_wins' ||
                  postFightComicKind === 'pop_man_wins' ||
                  postFightComicKind === 'gypsy_underdog_wins' ||
                  postFightComicKind === 'gypsy_wins' ||
                  postFightComicKind === 'greatest_underdog_wins' ||
                  postFightComicKind === 'greatest_wins' ||
                  postFightComicKind === 'champ_wins' ||
                  postFightComicKind === 'champ_defeated_1'
                ? 'max-w-2xl'
                : 'max-w-4xl'
            } flex flex-col bg-[#0c0f1a] border-2 ${
              postFightComicKind === 'smoke_wins' ||
              postFightComicKind === 'stone_wins' ||
              postFightComicKind === 'hitman_wins' ||
              postFightComicKind === 'pop_man_wins' ||
              postFightComicKind === 'sweet_science_wins' ||
              postFightComicKind === 'gypsy_wins' ||
              postFightComicKind === 'big_g_wins' ||
              postFightComicKind === 'greatest_wins' ||
              postFightComicKind === 'champ_wins'
                ? 'border-red-500'
                : 'border-amber-400'
            } rounded-xl overflow-hidden shadow-2xl transition-opacity duration-500 ease-out ${
              postFightComicPhase === 'visible' ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="relative w-full bg-black flex items-center justify-center overflow-hidden">
              {postFightComicKind === 'hitman_underdog_wins' ? (
                <svg
                  viewBox="0 578 1080 666"
                  preserveAspectRatio="xMidYMid meet"
                  role="img"
                  aria-label="Under Dog standing over knocked-out Hitman in Hitman Boxing Gym saying: Nice workout!"
                  className="w-full h-auto max-h-[78dvh] block"
                >
                  <image
                    href={HITMAN_UNDERDOG_WINS_COMIC_URL}
                    x="0"
                    y="0"
                    width="1080"
                    height="2340"
                    preserveAspectRatio="none"
                  />
                </svg>
              ) : postFightComicKind === 'hitman_wins' ? (
                <img
                  src={HITMAN_WINS_COMIC_URL}
                  alt="Hitman doing one-arm pushups over knocked-out Under Dog in Hitman Boxing Gym saying: Man, this fool just wasted my time. I ain't even break no sweat."
                  className="w-full h-auto max-h-[78dvh] object-contain block"
                />
              ) : postFightComicKind === 'pop_man_underdog_wins' ? (
                <svg
                  viewBox="0 248 1080 1440"
                  preserveAspectRatio="xMidYMid meet"
                  role="img"
                  aria-label="Under Dog leaning on the ropes over knocked-out Pop-Man in Pop-Man Gym telling Pop-Man's girlfriend: Don't worry, he won't remember a thing."
                  className="w-full h-auto max-h-[78dvh] block"
                >
                  <image
                    href={POP_MAN_UNDERDOG_WINS_COMIC_URL}
                    x="0"
                    y="0"
                    width="1080"
                    height="2340"
                    preserveAspectRatio="none"
                  />
                </svg>
              ) : postFightComicKind === 'pop_man_wins' ? (
                <svg
                  viewBox="0 35 1080 1440"
                  preserveAspectRatio="xMidYMid meet"
                  role="img"
                  aria-label="Pop-Man leaning against the ropes with arms crossed over knocked-out Under Dog in Pop-Man Gym saying: Give it up, old man. It's way past time you take that tape off your hands."
                  className="w-full h-auto max-h-[78dvh] block"
                >
                  <image
                    href={POP_MAN_WINS_COMIC_URL}
                    x="0"
                    y="0"
                    width="1080"
                    height="1484"
                    preserveAspectRatio="none"
                  />
                </svg>
              ) : postFightComicKind === 'sweet_science_underdog_wins' ? (
                <img
                  src={SWEET_SCIENCE_UNDERDOG_WINS_COMIC_URL}
                  alt="Under Dog standing over knocked-out Sweet Science in Sweet Science Boxing Gym saying: Scientifically I'm better"
                  className="w-full h-auto max-h-[78dvh] object-contain block"
                />
              ) : postFightComicKind === 'sweet_science_wins' ? (
                <img
                  src={SWEET_SCIENCE_WINS_COMIC_URL}
                  alt="Sweet Science standing over knocked-out Under Dog in Sweet Science Boxing Gym laughing: That knuckle taste pretty damn sweet didn't it! Ha Haaaa!!!"
                  className="w-full h-auto max-h-[78dvh] object-contain block"
                />
              ) : postFightComicKind === 'gypsy_underdog_wins' ? (
                <svg
                  viewBox="0 2 1080 1443"
                  preserveAspectRatio="xMidYMid meet"
                  role="img"
                  aria-label="Under Dog standing over knocked-out Gypsy King in the Carnival ring saying: I think I'll get some popcorn. After knocking out all these people I'm a bit famished."
                  className="w-full h-auto max-h-[78dvh] block"
                >
                  <image
                    href={GYPSY_UNDERDOG_WINS_COMIC_URL}
                    x="0"
                    y="0"
                    width="1080"
                    height="1455"
                    preserveAspectRatio="none"
                  />
                </svg>
              ) : postFightComicKind === 'gypsy_wins' ? (
                <svg
                  viewBox="0 18 1073 1445"
                  preserveAspectRatio="xMidYMid meet"
                  role="img"
                  aria-label="Gypsy King standing over knocked-out Under Dog in the Carnival ring shouting: I told you! I told you! This was the one that knocks you out!"
                  className="w-full h-auto max-h-[78dvh] block"
                >
                  <image
                    href={GYPSY_WINS_COMIC_URL}
                    x="0"
                    y="0"
                    width="1073"
                    height="1477"
                    preserveAspectRatio="none"
                  />
                </svg>
              ) : postFightComicKind === 'greatest_underdog_wins' ? (
                <img
                  src={GREATEST_UNDERDOG_WINS_COMIC_URL}
                  alt="Under Dog standing over knocked-out The Greatest in the Coliseum ring saying: Not even the greatest thing I knocked out this week."
                  className="w-full h-auto max-h-[78dvh] object-contain block"
                />
              ) : postFightComicKind === 'greatest_wins' ? (
                <img
                  src={GREATEST_WINS_COMIC_URL}
                  alt="The Greatest holding a microphone over knocked-out Under Dog in the Coliseum ring saying: Was that not just entertaining watching this dog get put to sleep?"
                  className="w-full h-auto max-h-[78dvh] object-contain block"
                />
              ) : postFightComicKind === 'champ_wins' ? (
                <img
                  src={CHAMP_WINS_COMIC_URL}
                  alt="The Champ standing over knocked-out Under Dog in the rooftop ring with his girlfriend cheering and news helicopters overhead saying: Well, you came out, gave it your best shot, but it just didn't work out for you. Now get out of my house before I hit you for real!!!"
                  className="w-full h-auto max-h-[82dvh] object-contain block"
                />
              ) : postFightComicKind === 'champ_defeated_1' ? (
                <img
                  src={CHAMP_DEFEATED_1_COMIC_URL}
                  alt="Under Dog standing victorious over knocked-out Champ in the rooftop ring on live broadcast declaring: Now that I am Champ, I will bring honor back to our way of life. A new day has come for Box City."
                  className="w-full h-auto max-h-[82dvh] object-contain block"
                />
              ) : postFightComicKind === 'stone_underdog_wins' ? (
                <svg
                  viewBox="0 248 1080 1440"
                  preserveAspectRatio="xMidYMid meet"
                  role="img"
                  aria-label="Under Dog standing over knocked-out Stone Hands in Stone Hands Gym saying: Well, I didn't break your face like you said, but I definitely broke that jaw."
                  className="w-full h-auto max-h-[78dvh] block"
                >
                  <image
                    href={STONE_UNDERDOG_WINS_COMIC_URL}
                    x="0"
                    y="0"
                    width="1080"
                    height="2340"
                    preserveAspectRatio="none"
                  />
                </svg>
              ) : postFightComicKind === 'stone_wins' ? (
                <svg
                  viewBox="0 248 1080 1440"
                  preserveAspectRatio="xMidYMid meet"
                  role="img"
                  aria-label="Stone Hands standing over knocked-out Under Dog in Stone Hands Gym saying: You are going to need to see a dentist now. Next time I will break your face."
                  className="w-full h-auto max-h-[78dvh] block"
                >
                  <image
                    href={STONE_WINS_COMIC_URL}
                    x="0"
                    y="0"
                    width="1080"
                    height="2340"
                    preserveAspectRatio="none"
                  />
                </svg>
              ) : postFightComicKind === 'big_g_underdog_wins' ? (
                <img
                  src={BIG_G_UNDERDOG_WINS_COMIC_URL}
                  alt="Under Dog standing over knocked-out Big G in Big G's backyard boxing ring saying: Defense like a tank, but I broke through, lowercased yo ass."
                  className="w-full h-auto max-h-[78dvh] object-contain block"
                />
              ) : postFightComicKind === 'big_g_wins' ? (
                <img
                  src={BIG_G_WINS_COMIC_URL}
                  alt="Big G raising his fist over knocked-out Under Dog in his backyard boxing ring shouting: Somebody call him an ambulance!"
                  className="w-full h-auto max-h-[78dvh] object-contain block"
                />
              ) : postFightComicKind === 'smoke_underdog_wins' ? (
                <svg
                  viewBox="0 6 1080 1440"
                  preserveAspectRatio="xMidYMid meet"
                  role="img"
                  aria-label="Under Dog standing over knocked-out Smoke in Smoke's Boxing Gym saying: I found that chin, didn't I?"
                  className="w-full h-auto max-h-[78dvh] block"
                >
                  <image
                    href={SMOKE_UNDERDOG_WINS_COMIC_URL}
                    x="0"
                    y="0"
                    width="1080"
                    height="1451"
                    preserveAspectRatio="none"
                  />
                </svg>
              ) : (
                <svg
                  viewBox="0 15 1080 595"
                  preserveAspectRatio="xMidYMid meet"
                  role="img"
                  aria-label="Smoke standing over knocked-out Under Dog in Smoke's Boxing Gym as Mask Up says: He got smoked."
                  className="w-full h-auto max-h-[78dvh] block"
                >
                  <image
                    href={SMOKE_WINS_COMIC_URL}
                    x="0"
                    y="0"
                    width="1080"
                    height="610"
                    preserveAspectRatio="none"
                  />
                </svg>
              )}
            </div>
            <div className="shrink-0 px-4 py-3 sm:px-5 sm:py-3.5 bg-[#0e1322] border-t-2 border-slate-800 flex items-center justify-between gap-3">
              <div
                className={`font-pixel text-[10px] sm:text-xs tracking-wide ${
                  postFightComicKind === 'smoke_wins' ||
                  postFightComicKind === 'stone_wins' ||
                  postFightComicKind === 'hitman_wins' ||
                  postFightComicKind === 'pop_man_wins' ||
                  postFightComicKind === 'sweet_science_wins' ||
                  postFightComicKind === 'gypsy_wins' ||
                  postFightComicKind === 'big_g_wins' ||
                  postFightComicKind === 'greatest_wins' ||
                  postFightComicKind === 'champ_wins'
                    ? 'text-red-400'
                    : 'text-amber-400'
                }`}
              >
                {postFightComicKind === 'smoke_underdog_wins'
                  ? 'LEVEL 1 · UNDER DOG WINS!'
                  : postFightComicKind === 'smoke_wins'
                  ? 'LEVEL 1 · SMOKE WINS!'
                  : postFightComicKind === 'stone_underdog_wins'
                  ? 'LEVEL 2 · UNDER DOG WINS!'
                  : postFightComicKind === 'stone_wins'
                  ? 'LEVEL 2 · STONE HANDS WINS!'
                  : postFightComicKind === 'hitman_underdog_wins'
                  ? 'LEVEL 3 · UNDER DOG WINS!'
                  : postFightComicKind === 'hitman_wins'
                  ? 'LEVEL 3 · HITMAN WINS!'
                  : postFightComicKind === 'pop_man_underdog_wins'
                  ? 'LEVEL 4 · UNDER DOG WINS!'
                  : postFightComicKind === 'pop_man_wins'
                  ? 'LEVEL 4 · POP-MAN WINS!'
                  : postFightComicKind === 'sweet_science_underdog_wins'
                  ? 'LEVEL 5 · UNDER DOG WINS!'
                  : postFightComicKind === 'sweet_science_wins'
                  ? 'LEVEL 5 · SWEET SCIENCE WINS!'
                  : postFightComicKind === 'gypsy_underdog_wins'
                  ? 'LEVEL 6 · UNDER DOG WINS!'
                  : postFightComicKind === 'gypsy_wins'
                  ? 'LEVEL 6 · GYPSY KING WINS!'
                  : postFightComicKind === 'big_g_underdog_wins'
                  ? 'LEVEL 7 · UNDER DOG WINS!'
                  : postFightComicKind === 'big_g_wins'
                  ? 'LEVEL 7 · BIG G WINS!'
                  : postFightComicKind === 'greatest_underdog_wins'
                  ? 'LEVEL 8 · UNDER DOG WINS!'
                  : postFightComicKind === 'greatest_wins'
                  ? 'LEVEL 8 · THE GREATEST WINS!'
                  : postFightComicKind === 'champ_defeated_1'
                  ? 'NEW BOX CITY CHAMPION · UNDER DOG WINS!'
                  : 'LEVEL 9 · THE CHAMP WINS!'}
              </div>
              <button
                type="button"
                onClick={handlePostFightComicNext}
                disabled={postFightComicPhase !== 'visible'}
                className="min-h-[44px] sm:min-h-[48px] px-7 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 active:scale-[0.98] disabled:opacity-60 text-slate-950 font-pixel text-xs sm:text-sm tracking-wide cursor-pointer focus-visible:outline-2 focus-visible:outline-white whitespace-nowrap shadow-lg shadow-amber-500/25 transition-transform"
              >
                NEXT &gt;
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Smooth black fade veil when easing from a finished fight or comic page into the next menu */}
      <div
        className={`pointer-events-none fixed inset-0 z-40 bg-black ${
          postComicBlackFade
            ? 'opacity-100 transition-none'
            : 'opacity-0 transition-opacity duration-700 ease-out'
        }`}
      />

      {/* Victory / Game Over Modal */}
      {(phase === 'VICTORY' || phase === 'GAME_OVER') && (() => {
        const isChampPenthouseLoss =
          phase === 'GAME_OVER' &&
          hud.mode === 'STORY' &&
          hud.playerPalette === 'hero' &&
          hud.activeEnemy?.palette !== 'white_tiger' &&
          (hud.stageTitle.includes('ROOFTOP') ||
            hud.activeEnemy?.palette === 'champ_champ');
        const isSmokeGymLoss =
          phase === 'GAME_OVER' &&
          hud.mode === 'STORY' &&
          hud.playerPalette === 'hero' &&
          (hud.stageTitle.includes("SMOKE'S") ||
            hud.activeEnemy?.palette === 'champ_joe');
        const isStoneGymLoss =
          phase === 'GAME_OVER' &&
          hud.mode === 'STORY' &&
          hud.playerPalette === 'hero' &&
          (hud.stageTitle.includes('STONE HANDS') ||
            hud.activeEnemy?.palette === 'champ_stone');
        const isHitmanGymLoss =
          phase === 'GAME_OVER' &&
          hud.mode === 'STORY' &&
          hud.playerPalette === 'hero' &&
          (hud.stageTitle.includes('HITMAN GYM') ||
            hud.activeEnemy?.palette === 'champ_hitman');
        const isPopManGymLoss =
          phase === 'GAME_OVER' &&
          hud.mode === 'STORY' &&
          hud.playerPalette === 'hero' &&
          (hud.stageTitle.includes('POP-MAN GYM') ||
            hud.activeEnemy?.palette === 'champ_pacman');
        const isSweetScienceGymLoss =
          phase === 'GAME_OVER' &&
          hud.mode === 'STORY' &&
          hud.playerPalette === 'hero' &&
          (hud.stageTitle.includes('SWEET SCIENCE') ||
            hud.activeEnemy?.palette === 'champ_sugar');
        const isGypsyCarnivalLoss =
          phase === 'GAME_OVER' &&
          hud.mode === 'STORY' &&
          hud.playerPalette === 'hero' &&
          (hud.stageTitle.includes('CARNIVAL TENT') ||
            hud.activeEnemy?.palette === 'champ_gypsy');
        const isBigGBackyardLoss =
          phase === 'GAME_OVER' &&
          hud.mode === 'STORY' &&
          hud.playerPalette === 'hero' &&
          hud.stageNumber === 7 &&
          (hud.stageTitle.includes('BACKYARD') ||
            hud.activeEnemy?.palette === 'street_red');
        const isGreatestColiseumLoss =
          phase === 'GAME_OVER' &&
          hud.mode === 'STORY' &&
          hud.playerPalette === 'hero' &&
          (hud.stageTitle.includes('COLISEUM') ||
            hud.activeEnemy?.palette === 'champ_greatest');
        const canRetryStoryChampion =
          phase === 'GAME_OVER' &&
          hud.mode === 'STORY' &&
          hud.storyRematchKind === 'champion';
        const canRetryStorySubBoss =
          phase === 'GAME_OVER' &&
          hud.mode === 'STORY' &&
          hud.storyRematchKind === 'sub_boss';
        const canRematchStoryFight =
          phase === 'GAME_OVER' &&
          hud.mode === 'STORY' &&
          hud.storyRematchKind !== null;
        const storyRematchTargetLabel =
          hud.storyRematchLabel ?? hud.championName;
        return (
        <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 z-20 overflow-y-auto">
          <div
            className={`w-full max-w-sm bg-[#131829] border-2 ${
              isChampPenthouseLoss ||
              isSmokeGymLoss ||
              isStoneGymLoss ||
              isHitmanGymLoss ||
              isPopManGymLoss ||
              isSweetScienceGymLoss ||
              isGypsyCarnivalLoss ||
              isBigGBackyardLoss ||
              isGreatestColiseumLoss ||
              canRetryStoryChampion ||
              canRetryStorySubBoss
                ? 'border-red-500'
                : 'border-amber-400'
            } rounded-xl p-4 sm:p-6 text-center shadow-2xl my-auto`}
          >
            <h2
              className={`font-pixel text-lg mb-2 ${
                phase === 'VICTORY' ? 'text-amber-400' : 'text-red-500'
              }`}
            >
              {phase === 'VICTORY'
                ? hud.mode === 'VS'
                  ? 'VS VICTORY!'
                  : 'BOX CITY CHAMP!'
                : 'KNOCKED OUT'}
            </h2>
            <p className="font-arcade text-sm text-slate-300 mb-4">
              {phase === 'VICTORY'
                ? hud.mode === 'VS'
                  ? `${hud.playerName} won the 1-on-1 Championship bout!`
                  : 'Under Dog defeated all 9 Champions of Box City!'
                : isChampPenthouseLoss
                ? 'The Champ kept his crown on the rooftop—board passed! Step right back in for a rematch!'
                : isSmokeGymLoss
                ? "Smoke defended his gym—board passed! Step right back into the ring for a rematch!"
                : isStoneGymLoss
                ? 'Stone Hands defended his gym—board passed! Step right back into the ring for a rematch!'
                : isHitmanGymLoss
                ? "Hitman defended his gym—board passed! Step right back into the ring for a rematch!"
                : isPopManGymLoss
                ? 'Pop-Man defended his gym—board passed! Step right back into the ring for a rematch!'
                : isSweetScienceGymLoss
                ? 'Sweet Science defended his gym—board passed! Step right back into the ring for a rematch!'
                : isGypsyCarnivalLoss
                ? 'Gypsy King ruled the Big Top—board passed! Step right back into the ring for a rematch!'
                : isBigGBackyardLoss
                ? 'Big G defended his backyard ring—board passed! Step right back in for a rematch!'
                : isGreatestColiseumLoss
                ? 'The Greatest kept the Coliseum roaring—board passed! Step right back in for a rematch!'
                : canRetryStoryChampion
                ? `${hud.championName} took the bout—board passed! Step right back into the ring for a rematch!`
                : canRetryStorySubBoss
                ? `${storyRematchTargetLabel} stopped you—shake it off and jump straight into a rematch!`
                : canRematchStoryFight
                ? 'Tape up your hands and jump right back into the fight for a rematch!'
                : 'Tape up your hands and get back in the street.'}
            </p>
            {newlyUnlockedChamp && phase === 'VICTORY' && hud.mode === 'STORY' ? (
              <div className="mb-4 flex items-center gap-3 rounded-lg border border-amber-400/70 bg-amber-500/15 px-3 py-2.5 text-left">
                <img
                  src={`/assets/sprites/heads/${newlyUnlockedChamp}.png?v=2`}
                  alt={getVsFighterSpec(newlyUnlockedChamp).name}
                  className="w-10 h-10 object-contain shrink-0 [image-rendering:pixelated]"
                />
                <div className="min-w-0">
                  <div className="font-pixel text-[10px] text-amber-300">
                    VS FIGHTER UNLOCKED!
                  </div>
                  <div className="font-arcade text-sm font-bold text-white truncate">
                    {getVsFighterSpec(newlyUnlockedChamp).name} added to VS Mode
                  </div>
                </div>
              </div>
            ) : null}
            {vsEndgameUnlock && phase === 'VICTORY' && hud.mode === 'VS' ? (
              <div className="mb-4 flex items-center gap-3 rounded-lg border border-amber-400/70 bg-amber-500/15 px-3 py-2.5 text-left">
                <img
                  src={`/assets/sprites/heads/${
                    vsEndgameUnlock === 'greatest'
                      ? 'champ_greatest'
                      : 'champ_champ'
                  }.png?v=2`}
                  alt={
                    vsEndgameUnlock === 'greatest'
                      ? 'THE GREATEST'
                      : 'THE CHAMP'
                  }
                  className="w-10 h-10 object-contain shrink-0 [image-rendering:pixelated]"
                />
                <div className="min-w-0">
                  <div className="font-pixel text-[10px] text-amber-300">
                    VERSUS MODE UNLOCKED!
                  </div>
                  <div className="font-arcade text-sm font-bold text-white">
                    {vsEndgameUnlock === 'greatest'
                      ? 'THE GREATEST is now open in VS Mode!'
                      : 'THE CHAMP is now open in VS Mode!'}
                  </div>
                </div>
              </div>
            ) : null}
            {phase === 'VICTORY' && hud.mode === 'VS' ? (
              <p className="font-arcade text-xs text-slate-400 mb-3">
                Play Story Mode to earn Super Punches &amp; Power / Stamina / Chin upgrades.
              </p>
            ) : null}
            <div className="bg-[#0b0e18] border border-slate-800 rounded-lg p-3 mb-4">
              <div className="text-xs font-arcade text-slate-400">
                FINAL SCORE
              </div>
              <div className="font-pixel text-base text-amber-400 mt-1 tabular-nums">
                {hud.score.toString().padStart(6, '0')}
              </div>
            </div>
            <div className="flex flex-col gap-2.5">
              {canRematchStoryFight ? (
                <>
                  <button
                    type="button"
                    onClick={handleRetryStoryFight}
                    className="w-full min-h-[48px] rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-pixel text-xs flex items-center justify-center gap-2 cursor-pointer px-3"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" />
                    <span className="truncate">
                      REMATCH · {storyRematchTargetLabel}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="w-full min-h-[44px] rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-100 font-arcade text-sm font-bold cursor-pointer"
                  >
                    RESTART BOARD
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleRestart}
                  className="w-full min-h-[48px] rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-pixel text-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{hud.mode === 'VS' ? 'REMATCH' : 'PLAY AGAIN'}</span>
                </button>
              )}
              {hud.mode === 'VS' ? (
                <button
                  type="button"
                  onClick={onOpenVsSelect}
                  className="w-full min-h-[44px] rounded-lg bg-blue-700 hover:bg-blue-600 text-white font-arcade text-sm font-bold cursor-pointer"
                >
                  CHANGE VS FIGHTERS
                </button>
              ) : null}
              <button
                type="button"
                onClick={hud.mode === 'STORY' ? onExitToStoryGlobe : onExitToTitle}
                className="w-full min-h-[44px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-arcade text-sm font-bold cursor-pointer"
              >
                {hud.mode === 'STORY' ? 'STORY GLOBE' : 'TITLE SCREEN'}
              </button>
            </div>
          </div>
        </div>
        );
      })()}

      <HintsModal
        open={hintsOpen}
        onClose={() => setHintsOpen(false)}
        unlockedChampions={unlockedChampions}
      />

      {/* Full-Viewport Asset Loading Gate (covers HUD, canvas, touch controls & post-fight comics until 100% decoded) */}
      {(!stageAssetsReady && phase === 'PLAYING') || postFightComicLoading ? (
        <KipLoadingScreen
          progress={postFightComicLoading ? null : stageLoadPct}
        />
      ) : null}
    </div>
  );
};
