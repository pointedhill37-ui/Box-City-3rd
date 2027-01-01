import React, { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import boxCitySkyBackdropUrl from '../assets/images/box_city_sky_backdrop_1797789652530.jpg';
import boxCityFactionsMapUrl from '../assets/images/box_city_factions_map_1797787096125.jpg';
import {
  ArrowLeft,
  Check,
  Cloud,
  Copy,
  Download,
  Eye,
  EyeOff,
  Film,
  Gamepad2,
  Globe,
  Lightbulb,
  Lock,
  LogOut,
  Map as MapIcon,
  Menu,
  Music,
  QrCode,
  RotateCcw,
  Share2,
  Swords,
  Trophy,
  VolumeX,
  X,
} from 'lucide-react';
import {
  getChampionByRound,
  getDefeatedOpenChampionCount,
  getDefeatedPreChampCount,
  isFinalBossFighterLocked,
  isStoryRoundLocked,
  isVsStreetSubBossMatch,
  type VsFighterSpec,
} from '../game/champions';
import {
  ChampionPaletteId,
  Difficulty,
  FighterPaletteId,
  GameMode,
  MAX_UPGRADE_LEVEL,
  VsMatchConfig,
} from '../game/types';
import { arcadeAudio } from '../game/audio';
import {
  areFontsReady,
  areImageUrlsReady,
  preloadImageUrls,
  waitForFontsReady,
} from '../game/preload';
import {
  BOX_CITY_FACTIONS,
  InteractiveMapCanvas,
} from './BoxCityFactionMap';
import { BoxCityGlobeWheel } from './BoxCityGlobeWheel';
import {
  UNDERDOG_COMIC_URL,
  VS_OPPONENT_ROSTER,
  VsFighterGlobeWheel,
  type VsWheelFilter,
} from './VsFighterGlobeWheel';
import { KipLoadingScreen } from './LoadingScreen';
import { PWAInstallButton } from './PWAInstallButton';
import { TipJarButton } from './TipJarButton';
import {
  FACEBOOK_SHARE_URL,
  PUBLIC_GAME_URL,
  TIKTOK_SHARE_CAPTION,
  TIKTOK_UPLOAD_URL,
} from '../game/shareLinks';

const HintsModal = lazy(() =>
  import('./HintsModal').then((m) => ({ default: m.HintsModal }))
);
const PromoTrailerModal = lazy(() =>
  import('./PromoTrailerModal').then((m) => ({ default: m.PromoTrailerModal }))
);

export type TitleMenuView = 'HUB' | 'STORY' | 'VS';

const MAIN_PAGE_POSTER_URL =
  '/assets/aistudio/1000006680_a77718a1.jpg';

const HUB_IMAGE_URLS: string[] = [MAIN_PAGE_POSTER_URL];

const STORY_GLOBE_BASE_URLS: string[] = [
  boxCitySkyBackdropUrl,
  '/assets/city/story_sky_knockout.png?v=1',
  '/assets/versus/vs_city_skyline_ring.png?v=1',
  '/assets/city/globe_sidewalk_ring.png?v=1',
  '/assets/city/globe_road_ring.png?v=1',
];

const STORY_GLOBE_GYM_URLS: string[] = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(
  (round) => `/assets/city/gym_${round}.png?v=15`
);

const STORY_GLOBE_IMAGE_URLS: string[] = [
  ...STORY_GLOBE_BASE_URLS,
  ...STORY_GLOBE_GYM_URLS,
];

const STORY_MAP_IMAGE_URLS: string[] = [boxCityFactionsMapUrl];

const VS_BASE_URLS: string[] = [
  '/assets/versus/vs_city_skyline_ring.png?v=1',
  '/assets/city/globe_road_ring.png?v=1',
  UNDERDOG_COMIC_URL,
];

const VS_IMAGE_URLS: string[] = [
  ...VS_BASE_URLS,
  ...VS_OPPONENT_ROSTER.map((entry) => entry.imageUrl),
];

interface TitleScreenProps {
  initialMenuView?: TitleMenuView;
  titleMode: GameMode;
  onSelectTitleMode: (m: GameMode) => void;
  difficulty: Difficulty;
  onSelectDifficulty: (d: Difficulty) => void;
  startRound: number | null;
  onSelectStartRound: (round: number) => void;
  onStartGame: (round?: number, options?: { startAtChampion?: boolean }) => void;
  vsConfig: VsMatchConfig;
  onChangeVsConfig: (cfg: VsMatchConfig) => void;
  onStartVsMatch: (cfg: VsMatchConfig) => void;
  vsWins: number;
  unlockedChampions: ChampionPaletteId[];
  vsUnlockedChampions?: ChampionPaletteId[];
  unlockedSubBosses?: FighterPaletteId[];
  passedBoards?: number[];
  upgradeLevels: Record<'power' | 'stamina' | 'health', number>;
  highScore: number;
  user: User | null;
  cloudStatus: 'idle' | 'syncing' | 'synced' | 'error';
  authError: string | null;
  onSignIn: () => void;
  onSignOut: () => void;
  onResetUpgrades: () => Promise<void> | void;
  onResetStoryProgress: () => Promise<void> | void;
}

const DIFFICULTIES: Array<{ id: Difficulty; label: string }> = [
  { id: 'ROOKIE', label: 'ROOKIE' },
  { id: 'CONTENDER', label: 'CONTENDER' },
  { id: 'CHAMPION', label: 'CHAMPION' },
];

const ROUNDS: Array<{ round: number; label: string; shortLabel: string }> = [
  { round: 1, label: 'SOUTHSIDE ALLEY · SMOKE', shortLabel: 'SOUTHSIDE ALLEY' },
  { round: 2, label: 'DOCKSIDE BLOCK · STONE HANDS', shortLabel: 'DOCKSIDE BLOCK' },
  { round: 3, label: 'MIDTOWN CORRIDOR · HITMAN', shortLabel: 'HITMAN GYM' },
  { round: 4, label: 'ASIAN MARKET · POP-MAN', shortLabel: 'POP-MAN GYM' },
  { round: 5, label: 'VELVET AVENUE · SWEET SCIENCE', shortLabel: 'VELVET AVENUE' },
  { round: 6, label: 'MIDWAY CARNIVAL · GYPSY KING', shortLabel: 'CARNIVAL TENT' },
  { round: 7, label: "BIG G'S BACKYARD · BIG G", shortLabel: 'BACKYARD RING' },
  { round: 8, label: 'LOUISVILLE COLISEUM · THE GREATEST', shortLabel: 'COLISEUM RING' },
  { round: 9, label: 'NYC SUBWAY TO PENTHOUSE · THE CHAMP', shortLabel: 'CHAMP ROOFTOP' },
];

export const TitleScreen: React.FC<TitleScreenProps> = ({
  initialMenuView = 'HUB',
  titleMode,
  onSelectTitleMode,
  difficulty,
  onSelectDifficulty,
  startRound,
  onSelectStartRound,
  onStartGame,
  vsConfig,
  onChangeVsConfig,
  onStartVsMatch,
  vsWins,
  unlockedChampions,
  vsUnlockedChampions,
  unlockedSubBosses = [],
  passedBoards = [],
  upgradeLevels,
  highScore,
  user,
  cloudStatus,
  authError,
  onSignIn,
  onSignOut,
  onResetUpgrades,
  onResetStoryProgress,
}) => {
  const [menuView, setMenuView] = useState<TitleMenuView>(initialMenuView);
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmResetMode, setConfirmResetMode] = useState<
    null | 'upgrades' | 'story'
  >(null);
  const [resetBusy, setResetBusy] = useState(false);
  const [resetNotice, setResetNotice] = useState<string | null>(null);
  const [promoOpen, setPromoOpen] = useState(false);
  const [promoMuted, setPromoMuted] = useState(false);
  const [hintsOpen, setHintsOpen] = useState(false);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [storyViewMode, setStoryViewMode] = useState<'globe' | 'map'>('globe');
  const [hoveredMapRound, setHoveredMapRound] = useState<number | null>(null);
  const [showMapLabels, setShowMapLabels] = useState(true);
  const [vsFilter, setVsFilter] = useState<VsWheelFilter>('all');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedTikTok, setCopiedTikTok] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [itchDownloadPct, setItchDownloadPct] = useState<number | null>(null);
  const [itchDownloadStage, setItchDownloadStage] = useState<string | null>(null);
  const [itchDownloadError, setItchDownloadError] = useState<string | null>(null);
  const [itchReadyDownload, setItchReadyDownload] = useState<{
    url: string;
    filename: string;
    sizeMb: string;
  } | null>(null);
  const [storeImgStatus, setStoreImgStatus] = useState<string | null>(null);
  const [storeImgReady, setStoreImgReady] = useState<{
    url: string;
    filename: string;
    label: string;
  } | null>(null);
  const [titleMusicMuted, setTitleMusicMuted] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('box_city_title_music_muted') === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    setMenuView(initialMenuView);
    if (initialMenuView === 'STORY') {
      setStoryViewMode('globe');
    }
  }, [initialMenuView]);

  useEffect(() => {
    if (!menuOpen) {
      setConfirmResetMode(null);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const effectiveVsUnlocks = vsUnlockedChampions ?? unlockedChampions;
  const vsDefeatedOpenCount = getDefeatedOpenChampionCount(effectiveVsUnlocks);
  const vsDefeatedPreChampCount = getDefeatedPreChampCount(effectiveVsUnlocks);
  const effectiveStoryRound = startRound ?? 1;
  const selectedChampion = getChampionByRound(effectiveStoryRound) ?? null;
  const selectedFaction =
    BOX_CITY_FACTIONS.find((f) => f.round === effectiveStoryRound) ??
    BOX_CITY_FACTIONS[0];
  const selectedStoryLocked = isStoryRoundLocked(
    effectiveStoryRound,
    unlockedChampions
  );

  const activeVsOpponentEntry =
    VS_OPPONENT_ROSTER.find(
      (entry) => entry.spec.palette === vsConfig.opponentPalette
    ) ?? VS_OPPONENT_ROSTER[0];
  const activeVsOpponentLocked = isFinalBossFighterLocked(
    activeVsOpponentEntry.spec.palette,
    effectiveVsUnlocks,
    unlockedSubBosses
  );

  const isTitleMusicMuted = titleMusicMuted;
  const [titleMusicAwaitingUnlock, setTitleMusicAwaitingUnlock] =
    useState<boolean>(() => arcadeAudio.isTitleMusicAwaitingUnlock());

  useEffect(() => {
    const sync = () => {
      setTitleMusicAwaitingUnlock(arcadeAudio.isTitleMusicAwaitingUnlock());
    };
    sync();
    return arcadeAudio.subscribeTitleMusicState(sync);
  }, []);

  const handleToggleTitleMusic = () => {
    // If browser autoplay is currently blocking title audio, tapping the music
    // button should immediately unlock and start playback rather than muting it.
    if (!titleMusicMuted && arcadeAudio.isTitleMusicAwaitingUnlock()) {
      arcadeAudio.unlock();
      arcadeAudio.startTitleMusic();
      setTitleMusicAwaitingUnlock(arcadeAudio.isTitleMusicAwaitingUnlock());
      return;
    }
    setTitleMusicMuted((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('box_city_title_music_muted', next ? '1' : '0');
      } catch {
        // Ignore storage errors
      }
      if (!next) {
        arcadeAudio.unlock();
        arcadeAudio.startTitleMusic();
      }
      return next;
    });
  };

  // Play the balanced Box City title theme while browsing the Title Menu
  useEffect(() => {
    if (isTitleMusicMuted || promoOpen) {
      arcadeAudio.stopTitleMusic(0.2);
      return;
    }
    arcadeAudio.startTitleMusic();
    setTitleMusicAwaitingUnlock(arcadeAudio.isTitleMusicAwaitingUnlock());
    return () => {
      arcadeAudio.stopTitleMusic(0.25);
    };
  }, [isTitleMusicMuted, promoOpen]);

  // Gate every menu screen on ALL artwork required for that screen so switching
  // views or spinning the globe/wheel immediately never reveals unloaded images.
  const viewKey = `${menuView}:${storyViewMode}`;
  const activeViewUrls = useMemo(() => {
    if (menuView === 'HUB') return HUB_IMAGE_URLS;
    if (menuView === 'STORY') {
      return storyViewMode === 'globe'
        ? STORY_GLOBE_IMAGE_URLS
        : STORY_MAP_IMAGE_URLS;
    }
    return VS_IMAGE_URLS;
  }, [menuView, storyViewMode]);

  const [readyViewKey, setReadyViewKey] = useState<string | null>(() =>
    areImageUrlsReady(activeViewUrls) && areFontsReady() ? viewKey : null
  );
  const [viewLoadPct, setViewLoadPct] = useState<number>(() =>
    areImageUrlsReady(activeViewUrls) && areFontsReady() ? 100 : 12
  );

  // Synchronous readiness check prevents any 1-frame flash of an unloaded screen
  // between changing menuView/storyViewMode and the loading effect running.
  const viewReady =
    readyViewKey === viewKey ||
    (areImageUrlsReady(activeViewUrls) && areFontsReady());

  // Gate every menu screen behind the KIP loading screen until ALL artwork & fonts decode
  useEffect(() => {
    let cancelled = false;
    if (areImageUrlsReady(activeViewUrls) && areFontsReady()) {
      setViewLoadPct(100);
      setReadyViewKey(viewKey);
      return;
    }

    setViewLoadPct(12);

    const imagesPromise = preloadImageUrls(
      activeViewUrls,
      (loaded, total) => {
        if (cancelled) return;
        const pct = total > 0 ? Math.round((loaded / total) * 100) : 100;
        setViewLoadPct(Math.max(12, Math.min(99, pct)));
      },
      15000,
      'high'
    );
    const fontsPromise = waitForFontsReady(1500);

    void Promise.all([imagesPromise, fontsPromise]).then(() => {
      if (cancelled) return;
      setViewLoadPct(100);
      setReadyViewKey(viewKey);
    });

    return () => {
      cancelled = true;
    };
  }, [activeViewUrls, viewKey]);

  // Quietly pre-warm sibling menus & selected fight assets ONLY after the active
  // screen is 100% ready, using low priority so active navigation is never starved.
  useEffect(() => {
    if (!viewReady) return;
    if (menuView === 'HUB') {
      const timer = window.setTimeout(() => {
        void preloadImageUrls(
          [...STORY_GLOBE_IMAGE_URLS, ...VS_IMAGE_URLS],
          undefined,
          20000,
          'low'
        );
      }, 300);
      return () => window.clearTimeout(timer);
    }

    if (menuView === 'STORY') {
      const thumbTimer = window.setTimeout(() => {
        void preloadImageUrls(
          storyViewMode === 'globe'
            ? STORY_MAP_IMAGE_URLS
            : STORY_GLOBE_IMAGE_URLS,
          undefined,
          15000,
          'low'
        );
      }, 160);
      // Warm selected stage's street background & hero once settled on a gym
      const stageTimer = window.setTimeout(() => {
        void import('../game/background')
          .then((m) =>
            m.preloadStageBackground(effectiveStoryRound, 'street', true)
          )
          .catch(() => undefined);
        void import('../game/sprites')
          .then((m) => m.ensureFighterSpritesLoaded('hero'))
          .catch(() => undefined);
      }, 650);
      return () => {
        window.clearTimeout(thumbTimer);
        window.clearTimeout(stageTimer);
      };
    }

    // VS view: warm selected matchup arena & fighters when settled on an opponent
    const vsWarmTimer = window.setTimeout(() => {
      const mode = isVsStreetSubBossMatch(vsConfig) ? 'street' : 'arena';
      void import('../game/background')
        .then((m) => m.preloadStageBackground(vsConfig.arenaRound, mode, true))
        .catch(() => undefined);
      void import('../game/sprites')
        .then((m) =>
          m.preloadVsFighters(vsConfig.playerPalette, vsConfig.opponentPalette)
        )
        .catch(() => undefined);
    }, 650);
    return () => {
      window.clearTimeout(vsWarmTimer);
    };
  }, [
    viewReady,
    menuView,
    storyViewMode,
    effectiveStoryRound,
    vsConfig.arenaRound,
    vsConfig.playerPalette,
    vsConfig.opponentPalette,
  ]);

  useEffect(() => {
    const url = itchReadyDownload?.url;
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [itchReadyDownload?.url]);

  const handleDownloadItchZip = async () => {
    if (itchDownloadPct !== null) return;
    setItchDownloadError(null);
    setItchDownloadStage('Building ZIP...');
    setItchDownloadPct(1);
    try {
      const manifestRes = await fetch('/itch-downloads/itch-manifest.json', {
        cache: 'no-store',
      });
      if (!manifestRes.ok) {
        throw new Error('Could not load ZIP package manifest.');
      }
      const manifest = (await manifestRes.json()) as {
        filename: string;
        totalBytes: number;
        parts: Array<{ url: string; bytes: number }>;
      };
      if (!manifest.parts || manifest.parts.length === 0) {
        throw new Error('ZIP package has no parts.');
      }
      const chunks: ArrayBuffer[] = [];
      let loadedBytes = 0;
      setItchDownloadStage('Downloading...');
      for (let i = 0; i < manifest.parts.length; i++) {
        const part = manifest.parts[i];
        let buf: ArrayBuffer | null = null;
        let lastErr: unknown = null;
        for (let attempt = 0; attempt < 3; attempt++) {
          try {
            const res = await fetch(part.url, { cache: 'no-store' });
            if (!res.ok) {
              throw new Error(`Chunk ${i + 1} returned ${res.status}`);
            }
            const ab = await res.arrayBuffer();
            if (part.bytes > 0 && ab.byteLength !== part.bytes) {
              throw new Error(`Chunk ${i + 1} truncated`);
            }
            buf = ab;
            break;
          } catch (err) {
            lastErr = err;
            await new Promise((r) => window.setTimeout(r, 400 * (attempt + 1)));
          }
        }
        if (!buf) {
          throw lastErr instanceof Error ? lastErr : new Error(`Chunk ${i + 1} failed`);
        }
        chunks.push(buf);
        loadedBytes += buf.byteLength;
        const pct = Math.min(
          99,
          Math.max(1, Math.round((loadedBytes / manifest.totalBytes) * 100))
        );
        setItchDownloadPct(pct);
      }
      const blob = new Blob(chunks, { type: 'application/zip' });
      const blobUrl = URL.createObjectURL(blob);
      const filename = manifest.filename || 'box-city-itch-html5.zip';
      const sizeMb = (blob.size / (1024 * 1024)).toFixed(1);
      setItchReadyDownload({ url: blobUrl, filename, sizeMb });
      setItchDownloadPct(null);
      setItchDownloadStage(null);
      // Try automatic save immediately; the emerald Save button also stays visible
      // in case the browser requires a fresh tap after the download completes.
      try {
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = filename;
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        a.remove();
      } catch {
        // User can tap the green Save ZIP button directly
      }
    } catch {
      setItchDownloadPct(null);
      setItchDownloadStage(null);
      setItchDownloadError('Download interrupted — tap again to retry.');
    }
  };

  useEffect(() => {
    const url = storeImgReady?.url;
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [storeImgReady?.url]);

  const handleDownloadStorePng = async (
    assetPath: string,
    filename: string,
    label: string
  ) => {
    setStoreImgStatus(`Saving ${label}...`);
    try {
      const res = await fetch(`${assetPath}?t=${Date.now()}`, {
        cache: 'no-store',
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const ab = await res.arrayBuffer();
      const bytes = new Uint8Array(ab);
      // Verify real PNG magic header (89 50 4E 47) so we never save HTML by mistake
      if (
        bytes.length < 1024 ||
        bytes[0] !== 0x89 ||
        bytes[1] !== 0x50 ||
        bytes[2] !== 0x4e ||
        bytes[3] !== 0x47
      ) {
        throw new Error('Invalid PNG payload');
      }
      const blob = new Blob([ab], { type: 'image/png' });
      const blobUrl = URL.createObjectURL(blob);
      setStoreImgReady({ url: blobUrl, filename, label });
      setStoreImgStatus(`${label} ready (${(blob.size / (1024 * 1024)).toFixed(1)} MB PNG)`);
      try {
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = filename;
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        a.remove();
      } catch {
        // Fallback Save button below handles manual tap
      }
    } catch {
      setStoreImgStatus(`Could not download ${label} — refresh preview & retry.`);
    }
  };

  const handleCopyPostLink = async () => {
    try {
      await navigator.clipboard.writeText(PUBLIC_GAME_URL);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted frames
    }
  };

  const handleShareTikTok = async () => {
    try {
      await navigator.clipboard.writeText(TIKTOK_SHARE_CAPTION);
      setCopiedTikTok(true);
      window.setTimeout(() => setCopiedTikTok(false), 2600);
    } catch {
      // Ignore clipboard failures in restricted frames
    }
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'Box City – 16-Bit Street Boxing Game',
          text: TIKTOK_SHARE_CAPTION,
          url: PUBLIC_GAME_URL,
        });
        return;
      } catch {
        // User canceled native share or unsupported; user still has caption copied
      }
    }
  };

  const buildLockedHeroVsConfig = (
    fighter: VsFighterSpec,
    overrideArena?: number
  ): VsMatchConfig => {
    const nextArena =
      overrideArena !== undefined
        ? overrideArena
        : fighter.round > 0 && !isStoryRoundLocked(fighter.round, effectiveVsUnlocks)
        ? fighter.round
        : vsConfig.arenaRound;
    return {
      playerPalette: 'hero',
      playerName: 'UNDER DOG',
      opponentPalette: fighter.palette,
      opponentName: fighter.name,
      arenaRound: nextArena,
    };
  };

  const handleSelectVsOpponent = (fighter: VsFighterSpec) => {
    if (
      isFinalBossFighterLocked(
        fighter.palette,
        effectiveVsUnlocks,
        unlockedSubBosses
      )
    )
      return;
    const nextCfg = buildLockedHeroVsConfig(fighter);
    onChangeVsConfig(nextCfg);
  };

  const handleFightVsOpponent = (fighter: VsFighterSpec) => {
    if (
      isFinalBossFighterLocked(
        fighter.palette,
        effectiveVsUnlocks,
        unlockedSubBosses
      )
    )
      return;
    const nextCfg = buildLockedHeroVsConfig(fighter);
    onChangeVsConfig(nextCfg);
    onStartVsMatch(nextCfg);
  };

  const handleOpenStory = () => {
    onSelectTitleMode('STORY');
    setMenuView('STORY');
  };

  const handleOpenVersus = () => {
    onSelectTitleMode('VS');
    setMenuView('VS');
  };

  const userFirstName = user?.displayName?.split(' ')[0] || 'Player';

  const showTapForMusic = !isTitleMusicMuted && titleMusicAwaitingUnlock;

  const musicButton = (
    <button
      type="button"
      onClick={handleToggleTitleMusic}
      aria-pressed={isTitleMusicMuted}
      aria-label={
        showTapForMusic
          ? 'Tap to enable title screen music'
          : isTitleMusicMuted
          ? 'Unmute title screen music'
          : 'Mute title screen music'
      }
      title={
        showTapForMusic
          ? 'Tap to enable title screen music'
          : isTitleMusicMuted
          ? 'Unmute title screen music'
          : 'Mute title screen music'
      }
      className={`min-h-[36px] px-2.5 flex items-center gap-1.5 rounded-lg border font-arcade text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
        isTitleMusicMuted
          ? 'bg-slate-800/90 border-slate-700 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
          : showTapForMusic
          ? 'bg-amber-500/25 border-amber-400 text-amber-200 hover:bg-amber-500/35 animate-pulse'
          : 'bg-amber-500/15 border-amber-400/50 text-amber-300 hover:bg-amber-500/25'
      }`}
    >
      {isTitleMusicMuted ? (
        <VolumeX className="w-3.5 h-3.5 shrink-0" />
      ) : (
        <Music className="w-3.5 h-3.5 shrink-0" />
      )}
      <span className={showTapForMusic ? 'inline' : 'hidden sm:inline'}>
        {showTapForMusic
          ? 'TAP MUSIC'
          : isTitleMusicMuted
          ? 'MUSIC OFF'
          : 'MUSIC ON'}
      </span>
    </button>
  );

  const menuButton = (
    <button
      type="button"
      onClick={() => setMenuOpen(true)}
      aria-expanded={menuOpen}
      aria-haspopup="dialog"
      aria-label="Open menu"
      className="min-h-[36px] px-2.5 sm:px-3 flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/95 hover:bg-slate-700 text-slate-100 font-arcade text-xs font-bold whitespace-nowrap transition-colors cursor-pointer"
    >
      <Menu className="w-4 h-4 text-amber-300 shrink-0" />
      <span>Menu</span>
    </button>
  );

  if (!viewReady) {
    return <KipLoadingScreen progress={viewLoadPct} />;
  }

  return (
    <div className="relative flex flex-col w-full h-[100dvh] bg-[#05070e] text-slate-100 overflow-hidden">
      {/* =====================================================================
          VIEW 1: MAIN SCREEN (HUB) — Box City Thumbnail Hero + Story / Versus + Difficulty
         ===================================================================== */}
      {menuView === 'HUB' ? (
        <>
          {/* Slim Top Utility Header */}
          <header className="flex items-center justify-between gap-2 px-3 sm:px-5 py-2 border-b border-slate-800/70 bg-[#090d17]/95 shrink-0 z-20">
            <div className="flex items-center gap-2 font-arcade text-xs text-slate-300 min-w-0 truncate">
              <span className="font-pixel text-[10px] text-amber-400 tabular-nums whitespace-nowrap">
                HI {highScore.toString().padStart(6, '0')}
              </span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="text-emerald-400 font-bold tabular-nums whitespace-nowrap">
                {unlockedChampions.length}/9 Cleared
              </span>
              {vsWins > 0 ? (
                <>
                  <span aria-hidden="true" className="text-slate-600 hidden sm:inline">
                    ·
                  </span>
                  <span className="text-amber-300 font-bold hidden sm:inline-flex items-center gap-1 whitespace-nowrap">
                    <Trophy className="w-3 h-3" />
                    {vsWins} VS
                  </span>
                </>
              ) : null}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <TipJarButton variant="header" />
              <PWAInstallButton variant="header" />
              {musicButton}
              {menuButton}
            </div>
          </header>

          {authError ? (
            <div className="bg-amber-950/70 border-b border-amber-500/40 px-4 py-1 text-center font-arcade text-xs text-amber-200 shrink-0">
              {authError}
            </div>
          ) : null}

          {/* Centered Box City Cover Poster with Transparent Story Mode, Versus Mode, and Difficulty Lettering */}
          <main className="relative flex-1 min-h-0 flex items-center justify-center p-2 sm:p-3 overflow-hidden bg-[radial-gradient(ellipse_at_50%_42%,rgba(185,28,28,0.22)_0%,rgba(15,23,42,0.55)_45%,#05070e_82%)]">
            <div className="relative w-full max-w-[min(96vw,calc((100dvh-72px)*1080/864))] max-h-[calc(100dvh-72px)] aspect-[1080/864] rounded-2xl overflow-hidden border-2 border-red-900/70 shadow-[0_24px_72px_rgba(0,0,0,0.94)] bg-[#070a12]">
              <img
                src={MAIN_PAGE_POSTER_URL}
                alt="Box City Mobile Game"
                draggable={false}
                className="w-full h-full object-cover select-none"
              />

              {/* See-through outlined arcade lettering docked cleanly at the bottom — zero opaque blocks or dark scrim hiding the artwork */}
              <div className="absolute inset-x-0 bottom-2 sm:bottom-3.5 px-3 sm:px-6 flex flex-col items-center gap-1 sm:gap-1.5">
                {/* Primary Mode Lettering: Story Mode & Versus Mode */}
                <div className="w-full flex items-center justify-center gap-4 sm:gap-8">
                  <button
                    type="button"
                    onClick={handleOpenStory}
                    className="min-h-[42px] px-2.5 sm:px-3.5 py-1 rounded-lg bg-transparent hover:bg-black/25 active:scale-[0.97] border-b-2 border-amber-400/85 hover:border-amber-200 font-pixel text-[11px] sm:text-sm tracking-wider text-amber-300 hover:text-amber-100 [text-shadow:0_2px_0_#000,0_-2px_0_#000,2px_0_0_#000,-2px_0_0_#000,2px_2px_0_#000,-2px_2px_0_#000,0_4px_12px_rgba(0,0,0,0.98)] flex items-center justify-center gap-1.5 whitespace-nowrap transition-all cursor-pointer"
                  >
                    <span>STORY MODE</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleOpenVersus}
                    className="min-h-[42px] px-2.5 sm:px-3.5 py-1 rounded-lg bg-transparent hover:bg-black/25 active:scale-[0.97] border-b-2 border-sky-400/85 hover:border-sky-200 font-pixel text-[11px] sm:text-sm tracking-wider text-sky-300 hover:text-sky-100 [text-shadow:0_2px_0_#000,0_-2px_0_#000,2px_0_0_#000,-2px_0_0_#000,2px_2px_0_#000,-2px_2px_0_#000,0_4px_12px_rgba(0,0,0,0.98)] flex items-center justify-center gap-1.5 whitespace-nowrap transition-all cursor-pointer"
                  >
                    <span>VERSUS MODE</span>
                  </button>
                </div>

                {/* Difficulty Heading + Transparent Options Directly Underneath: Rookie · Contender · Champion */}
                <div className="flex flex-col items-center gap-0.5 mt-0.5">
                  <span
                    id="main-difficulty-label"
                    className="font-pixel text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-slate-200 [text-shadow:0_1.5px_0_#000,0_-1.5px_0_#000,1.5px_0_0_#000,-1.5px_0_0_#000,0_3px_8px_rgba(0,0,0,0.98)] select-none"
                  >
                    DIFFICULTY
                  </span>
                  <div
                    role="radiogroup"
                    aria-labelledby="main-difficulty-label"
                    className="flex items-center justify-center gap-3 sm:gap-6"
                  >
                    {DIFFICULTIES.map((d) => {
                      const active = difficulty === d.id;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => onSelectDifficulty(d.id)}
                          className={`min-h-[36px] px-2 py-0.5 bg-transparent hover:bg-black/20 rounded-md font-arcade text-xs sm:text-sm font-extrabold tracking-widest whitespace-nowrap transition-all cursor-pointer [text-shadow:0_2px_0_#000,0_-1.5px_0_#000,2px_0_0_#000,-2px_0_0_#000,0_3px_10px_rgba(0,0,0,0.98)] ${
                            active
                              ? 'text-white border-b-2 border-red-500 scale-105'
                              : 'text-slate-200/75 hover:text-white border-b-2 border-transparent'
                          }`}
                        >
                          {d.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </main>
        </>
      ) : menuView === 'STORY' ? (
        /* ===================================================================
           VIEW 2: FULL-SCREEN STORY MODE — Giant Scrollable Building Showcase
           =================================================================== */
        <>
          <header className="shrink-0 flex items-center justify-between gap-2 px-2.5 sm:px-4 py-1.5 border-b border-slate-800/80 bg-[#090d17] z-30">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setMenuView('HUB')}
                className="min-h-[36px] px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 font-arcade text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors shrink-0"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span>Main</span>
              </button>
              <div className="min-w-0 flex items-center gap-1.5 truncate">
                <span className="font-pixel text-[10px] sm:text-xs text-amber-400 tracking-wide whitespace-nowrap">
                  STORY MODE
                </span>
                <span aria-hidden="true" className="text-slate-600 hidden sm:inline">
                  ·
                </span>
                <span className="font-arcade text-xs font-bold text-slate-300 hidden sm:inline whitespace-nowrap">
                  {difficulty}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <div className="flex items-center gap-0.5 p-0.5 rounded-lg bg-[#05070e] border border-slate-800">
                <button
                  type="button"
                  onClick={() => setStoryViewMode('globe')}
                  className={`min-h-[32px] px-2.5 rounded-md font-arcade text-xs font-bold flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors ${
                    storyViewMode === 'globe'
                      ? 'bg-amber-400 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5 shrink-0" />
                  <span>Globe</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStoryViewMode('map')}
                  className={`min-h-[32px] px-2.5 rounded-md font-arcade text-xs font-bold flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors ${
                    storyViewMode === 'map'
                      ? 'bg-amber-400 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <MapIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>Map</span>
                </button>
              </div>

              {storyViewMode === 'map' ? (
                <button
                  type="button"
                  onClick={() => setShowMapLabels((prev) => !prev)}
                  aria-pressed={showMapLabels}
                  className="min-h-[36px] px-2 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-200 font-arcade text-xs font-bold flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors"
                >
                  {showMapLabels ? (
                    <EyeOff className="w-3.5 h-3.5 text-amber-300" />
                  ) : (
                    <Eye className="w-3.5 h-3.5 text-amber-300" />
                  )}
                  <span className="hidden sm:inline">
                    {showMapLabels ? 'Hide Names' : 'Show Names'}
                  </span>
                </button>
              ) : null}

              {musicButton}
              {menuButton}
            </div>
          </header>

          {/* Maximum Full-Screen Story Location Showcase */}
          <main className="relative flex-1 min-h-0 w-full overflow-hidden bg-[#05070e]">
            {storyViewMode === 'globe' ? (
              <BoxCityGlobeWheel
                selectedRound={effectiveStoryRound}
                unlockedChampions={unlockedChampions}
                passedBoards={passedBoards}
                onSelectRound={onSelectStartRound}
                onEnterGym={(round) => {
                  onSelectStartRound(round);
                  onStartGame(round, { startAtChampion: false });
                }}
                fullScreen
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-2 sm:p-4 bg-[radial-gradient(circle_at_50%_40%,#11192e_0%,#05070e_78%)]">
                <div className="w-full max-w-[min(1260px,calc((100dvh-132px)*4/3))]">
                  <InteractiveMapCanvas
                    selectedRound={effectiveStoryRound}
                    hoveredRound={hoveredMapRound}
                    unlockedChampions={unlockedChampions}
                    showLabels={showMapLabels}
                    onSelectRound={onSelectStartRound}
                    onHoverRound={setHoveredMapRound}
                    onQuickStartRound={(round) => {
                      onSelectStartRound(round);
                      onStartGame(round, { startAtChampion: false });
                    }}
                    fullScreen
                  />
                </div>
              </div>
            )}
          </main>

          {/* Ultra-Slim Docked Bottom Action Bar */}
          {(() => {
            const selectedBoardPassed = Boolean(
              selectedChampion && passedBoards.includes(selectedChampion.round)
            );
            const selectedChampDefeated = Boolean(
              selectedChampion &&
                unlockedChampions.includes(selectedChampion.palette)
            );
            return (
              <footer className="shrink-0 border-t border-slate-800/90 bg-[#0b0e18] px-3 sm:px-5 py-2 flex items-center justify-center gap-2 z-30">
                {selectedStoryLocked || !selectedChampion ? (
                  <button
                    type="button"
                    disabled
                    className="w-full max-w-2xl min-h-[46px] px-4 rounded-xl font-pixel text-[10px] sm:text-xs tracking-wide transition-all flex items-center justify-center gap-2 bg-slate-800 border border-slate-700 text-slate-400 cursor-not-allowed"
                  >
                    <Lock className="w-4 h-4 shrink-0" />
                    <span>{selectedFaction.gymName.toUpperCase()} LOCKED</span>
                  </button>
                ) : selectedBoardPassed ? (
                  <div className="w-full max-w-2xl flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onStartGame(selectedChampion.round, {
                          startAtChampion: false,
                        })
                      }
                      className="flex-1 min-h-[46px] px-3 sm:px-4 rounded-xl font-pixel text-[9px] sm:text-xs tracking-wide transition-all flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-slate-950 shadow-lg shadow-amber-500/20 cursor-pointer"
                    >
                      <span className="truncate">
                        PLAY {selectedFaction.gymName.toUpperCase()}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onStartGame(selectedChampion.round, {
                          startAtChampion: true,
                        })
                      }
                      className="shrink-0 min-h-[46px] px-3 sm:px-4 rounded-xl font-arcade text-xs sm:text-sm font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 cursor-pointer transition-colors whitespace-nowrap"
                    >
                      {selectedChampDefeated
                        ? `REMATCH ${selectedFaction.champName.toUpperCase()}`
                        : `SKIP TO ${selectedFaction.champName.toUpperCase()}`}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onStartGame(selectedChampion.round, {
                        startAtChampion: false,
                      })
                    }
                    className="w-full max-w-2xl min-h-[46px] px-4 rounded-xl font-pixel text-[10px] sm:text-xs tracking-wide transition-all flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-slate-950 shadow-lg shadow-amber-500/20 cursor-pointer"
                  >
                    <span>{selectedFaction.gymName.toUpperCase()}</span>
                  </button>
                )}
              </footer>
            );
          })()}
        </>
      ) : (
        /* ===================================================================
           VIEW 3: FULL-SCREEN VERSUS MODE — Giant Scrollable Full-Body Fighters
           =================================================================== */
        <>
          <header className="shrink-0 flex items-center justify-between gap-2 px-2.5 sm:px-4 py-1.5 border-b border-slate-800/80 bg-[#090d17] z-30">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setMenuView('HUB')}
                className="min-h-[36px] px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 font-arcade text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors shrink-0"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span>Main</span>
              </button>
              <div className="min-w-0 flex items-center gap-1.5 truncate">
                <span className="font-pixel text-[10px] sm:text-xs text-blue-400 tracking-wide whitespace-nowrap">
                  VERSUS
                </span>
                <span aria-hidden="true" className="text-slate-600 hidden sm:inline">
                  ·
                </span>
                <span className="font-arcade text-xs font-bold text-slate-300 hidden sm:inline whitespace-nowrap">
                  {difficulty}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <div className="flex items-center gap-0.5 p-0.5 rounded-lg bg-[#05070e] border border-slate-800">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'champions', label: 'Champs' },
                    { id: 'sub_bosses', label: 'Sub-Boss' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={`top-vs-${tab.id}`}
                    type="button"
                    onClick={() => setVsFilter(tab.id)}
                    className={`min-h-[32px] px-2 sm:px-2.5 rounded-md font-arcade text-[11px] sm:text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                      vsFilter === tab.id
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {musicButton}
              {menuButton}
            </div>
          </header>

          {/* Maximum Full-Screen Scrollable Full-Body Fighter Showcase */}
          <main className="relative flex-1 min-h-0 w-full overflow-hidden bg-[#05070e]">
            <VsFighterGlobeWheel
              selectedPalette={activeVsOpponentEntry.spec.palette}
              unlockedChampions={effectiveVsUnlocks}
              unlockedSubBosses={unlockedSubBosses}
              filter={vsFilter}
              onSelectOpponent={handleSelectVsOpponent}
              onFightOpponent={handleFightVsOpponent}
              fullScreen
            />
          </main>

          {/* Slim Docked Bottom Bar: Arena Picker + Big Fight CTA */}
          <footer className="shrink-0 border-t border-slate-800/90 bg-[#0b0e18] px-3 sm:px-5 py-2 flex flex-col sm:flex-row items-center justify-between gap-2 z-30">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full">
              <span className="font-arcade text-[11px] text-slate-400 font-bold whitespace-nowrap">
                ARENA
              </span>
              <div className="flex items-center gap-1 bg-[#05070e] p-0.5 rounded-lg border border-slate-800">
                {ROUNDS.map((r) => {
                  const isLocked = isStoryRoundLocked(r.round, effectiveVsUnlocks);
                  const active = !isLocked && vsConfig.arenaRound === r.round;
                  return (
                    <button
                      key={`vs-arena-${r.round}`}
                      type="button"
                      disabled={isLocked}
                      onClick={() => {
                        if (!isLocked) {
                          onChangeVsConfig({
                            ...vsConfig,
                            playerPalette: 'hero',
                            playerName: 'UNDER DOG',
                            arenaRound: r.round,
                          });
                        }
                      }}
                      title={
                        isLocked
                          ? r.round === 8
                            ? `Locked — Beat all 7 Champions in VS or Story Mode (${vsDefeatedOpenCount}/7)`
                            : `Locked — Beat all 7 Champions & The Greatest in VS or Story Mode (${vsDefeatedPreChampCount}/8)`
                          : r.shortLabel
                      }
                      className={`min-h-[32px] min-w-[28px] px-1.5 rounded font-arcade text-xs font-bold transition-colors flex items-center justify-center ${
                        isLocked
                          ? 'bg-slate-900/90 text-slate-600 cursor-not-allowed opacity-70'
                          : active
                          ? 'bg-blue-600 text-white shadow-sm cursor-pointer'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer'
                      }`}
                    >
                      {isLocked ? <Lock className="w-3 h-3" /> : r.round}
                    </button>
                  );
                })}
              </div>
              <span className="hidden lg:inline font-arcade text-xs text-amber-300 font-bold whitespace-nowrap">
                {ROUNDS[vsConfig.arenaRound - 1]?.shortLabel}
              </span>
            </div>

            <button
              type="button"
              disabled={activeVsOpponentLocked}
              onClick={() =>
                onStartVsMatch({
                  ...vsConfig,
                  playerPalette: 'hero',
                  playerName: 'UNDER DOG',
                  opponentPalette: activeVsOpponentEntry.spec.palette,
                  opponentName: activeVsOpponentEntry.spec.name,
                })
              }
              className={`w-full sm:w-auto sm:min-w-[260px] min-h-[46px] px-5 rounded-xl font-pixel text-[10px] sm:text-xs tracking-wide transition-all flex items-center justify-center gap-2 ${
                !activeVsOpponentLocked
                  ? 'bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white shadow-lg shadow-blue-600/25 cursor-pointer'
                  : 'bg-slate-800 border border-slate-700 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Swords className="w-4 h-4 shrink-0" />
              <span>
                {activeVsOpponentLocked
                  ? 'OPPONENT LOCKED'
                  : `FIGHT ${activeVsOpponentEntry.spec.name}`}
              </span>
            </button>
          </footer>
        </>
      )}

      {/* Slide-Over Menu Drawer */}
      {menuOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Box City Menu"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[300px] h-full bg-[#0d111d] border-l border-slate-800 shadow-2xl flex flex-col overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <img
                  src="/pwa-192x192.png?v=6"
                  alt="Box City"
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="font-pixel text-xs text-amber-400 tracking-wide">
                  MENU
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close Menu"
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 space-y-4 flex-1">
              {/* Quick Navigation */}
              <div className="space-y-1.5">
                <div className="px-1 font-arcade text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Navigate
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMenuView('HUB');
                    setMenuOpen(false);
                  }}
                  className={`w-full min-h-[42px] px-3 rounded-lg font-arcade text-sm font-bold flex items-center gap-2.5 transition-colors cursor-pointer ${
                    menuView === 'HUB'
                      ? 'bg-red-600/90 text-white'
                      : 'bg-slate-800/80 hover:bg-slate-700 text-slate-100'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                  <span>Main Screen</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleOpenStory();
                    setMenuOpen(false);
                  }}
                  className={`w-full min-h-[42px] px-3 rounded-lg font-arcade text-sm font-bold flex items-center gap-2.5 transition-colors cursor-pointer ${
                    menuView === 'STORY'
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-800/80 hover:bg-slate-700 text-slate-100'
                  }`}
                >
                  <Globe className="w-4 h-4 shrink-0" />
                  <span>Story Mode</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleOpenVersus();
                    setMenuOpen(false);
                  }}
                  className={`w-full min-h-[42px] px-3 rounded-lg font-arcade text-sm font-bold flex items-center gap-2.5 transition-colors cursor-pointer ${
                    menuView === 'VS'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800/80 hover:bg-slate-700 text-slate-100'
                  }`}
                >
                  <Swords className="w-4 h-4 shrink-0" />
                  <span>Versus Mode</span>
                </button>
              </div>

              {/* Game Options & Guides */}
              <div className="space-y-1.5">
                <div className="px-1 font-arcade text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Game &amp; Guides
                </div>
                <PWAInstallButton
                  variant="menu"
                  onAfterAction={() => setMenuOpen(false)}
                />
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setHintsOpen(true);
                  }}
                  className="w-full min-h-[42px] px-3 rounded-lg bg-amber-600/90 hover:bg-amber-500 text-slate-950 font-arcade text-sm font-bold flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <Lightbulb className="w-4 h-4 shrink-0" />
                  <span>Hints &amp; Fighter Sheets</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setControlsOpen(true);
                  }}
                  className="w-full min-h-[42px] px-3 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-100 font-arcade text-sm font-bold flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <Gamepad2 className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>Boxing Controls</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setPromoOpen(true);
                  }}
                  className="w-full min-h-[42px] px-3 rounded-lg bg-red-600/85 hover:bg-red-500 text-white font-arcade text-sm font-bold flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <Film className="w-4 h-4 shrink-0" />
                  <span>Watch Promo</span>
                </button>
                <button
                  type="button"
                  onClick={handleToggleTitleMusic}
                  className="w-full min-h-[42px] px-3 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-100 font-arcade text-sm font-bold flex items-center justify-between gap-2 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    {isTitleMusicMuted ? (
                      <VolumeX className="w-4 h-4 text-slate-400 shrink-0" />
                    ) : (
                      <Music className="w-4 h-4 text-amber-300 shrink-0" />
                    )}
                    <span>Title Music</span>
                  </span>
                  <span
                    className={`text-xs font-bold ${
                      isTitleMusicMuted ? 'text-slate-400' : 'text-amber-300'
                    }`}
                  >
                    {isTitleMusicMuted ? 'OFF' : 'ON'}
                  </span>
                </button>
              </div>

              {/* Under Dog Upgrades & Reset */}
              <div className="space-y-2 rounded-lg border border-slate-800 bg-[#090c16] p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-arcade text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    Under Dog Upgrades
                  </span>
                  <span className="font-pixel text-[8px] text-slate-400">
                    MAX {MAX_UPGRADE_LEVEL}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 text-center">
                  <div className="rounded bg-[#121728] border border-slate-800 px-1.5 py-1.5">
                    <div className="font-arcade text-[10px] text-slate-400">
                      Tape
                    </div>
                    <div className="font-pixel text-[9px] text-amber-300 mt-0.5">
                      {upgradeLevels.power}/{MAX_UPGRADE_LEVEL}
                    </div>
                  </div>
                  <div className="rounded bg-[#121728] border border-slate-800 px-1.5 py-1.5">
                    <div className="font-arcade text-[10px] text-slate-400">
                      Cardio
                    </div>
                    <div className="font-pixel text-[9px] text-amber-300 mt-0.5">
                      {upgradeLevels.stamina}/{MAX_UPGRADE_LEVEL}
                    </div>
                  </div>
                  <div className="rounded bg-[#121728] border border-slate-800 px-1.5 py-1.5">
                    <div className="font-arcade text-[10px] text-slate-400">
                      Chin
                    </div>
                    <div className="font-pixel text-[9px] text-amber-300 mt-0.5">
                      {upgradeLevels.health}/{MAX_UPGRADE_LEVEL}
                    </div>
                  </div>
                </div>

                {confirmResetMode === 'upgrades' ? (
                  <div className="rounded-lg border border-amber-500/50 bg-amber-950/35 p-2.5 space-y-2">
                    <p className="font-arcade text-xs text-amber-100 leading-snug">
                      Reset Tape, Cardio, and Chin bonuses back to 0/{MAX_UPGRADE_LEVEL}?
                    </p>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={resetBusy}
                        onClick={async () => {
                          setResetBusy(true);
                          try {
                            await onResetUpgrades();
                            setResetNotice('Upgrades reset to 0/3.');
                            setConfirmResetMode(null);
                          } finally {
                            setResetBusy(false);
                          }
                        }}
                        className="flex-1 min-h-[36px] px-2.5 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-arcade text-xs font-bold cursor-pointer disabled:opacity-60"
                      >
                        {resetBusy ? 'Resetting...' : 'Yes, Reset'}
                      </button>
                      <button
                        type="button"
                        disabled={resetBusy}
                        onClick={() => setConfirmResetMode(null)}
                        className="min-h-[36px] px-3 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 font-arcade text-xs font-bold cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : confirmResetMode === 'story' ? (
                  <div className="rounded-lg border border-red-500/50 bg-red-950/35 p-2.5 space-y-2">
                    <p className="font-arcade text-xs text-red-100 leading-snug">
                      Reset all upgrades AND clear all completed gyms for a fresh start?
                    </p>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={resetBusy}
                        onClick={async () => {
                          setResetBusy(true);
                          try {
                            await onResetStoryProgress();
                            setResetNotice('Fresh start ready — upgrades & gyms reset.');
                            setConfirmResetMode(null);
                          } finally {
                            setResetBusy(false);
                          }
                        }}
                        className="flex-1 min-h-[36px] px-2.5 rounded-md bg-red-600 hover:bg-red-500 text-white font-arcade text-xs font-bold cursor-pointer disabled:opacity-60"
                      >
                        {resetBusy ? 'Resetting...' : 'Yes, Fresh Start'}
                      </button>
                      <button
                        type="button"
                        disabled={resetBusy}
                        onClick={() => setConfirmResetMode(null)}
                        className="min-h-[36px] px-3 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 font-arcade text-xs font-bold cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setResetNotice(null);
                        setConfirmResetMode('upgrades');
                      }}
                      className="w-full min-h-[38px] px-3 rounded-lg bg-slate-800/90 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-400/70 text-amber-200 font-arcade text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                      <span>Reset Upgrades (Tape · Cardio · Chin)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setResetNotice(null);
                        setConfirmResetMode('story');
                      }}
                      className="w-full min-h-[38px] px-3 rounded-lg bg-slate-900/90 hover:bg-red-950/70 border border-slate-800 hover:border-red-500/60 text-red-300 font-arcade text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                      <span>Reset All Story Progress</span>
                    </button>
                  </div>
                )}

                {resetNotice ? (
                  <p className="font-arcade text-[11px] font-bold text-emerald-400 pt-0.5">
                    {resetNotice}
                  </p>
                ) : null}
              </div>

              {/* Cloud Save */}
              <div className="space-y-1.5">
                <div className="px-1 font-arcade text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Cloud Save
                </div>
                {user ? (
                  <div className="flex items-center gap-1.5">
                    <div
                      title={user.email ?? 'Cloud Save Active'}
                      className="flex-1 min-h-[42px] px-3 rounded-lg bg-sky-950/70 border border-sky-500/40 text-sky-200 font-arcade text-sm font-bold flex items-center gap-2 truncate"
                    >
                      <Cloud className="w-4 h-4 text-sky-400 shrink-0" />
                      <span className="truncate">
                        {cloudStatus === 'syncing' ? 'Syncing...' : userFirstName}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onSignOut();
                      }}
                      title="Sign out of Cloud Save"
                      aria-label="Sign out"
                      className="min-h-[42px] px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-arcade text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onSignIn();
                    }}
                    className="w-full min-h-[42px] px-3 rounded-lg bg-sky-700 hover:bg-sky-600 text-white font-arcade text-sm font-bold flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <Cloud className="w-4 h-4 shrink-0" />
                    <span>Sign In for Cloud Save</span>
                  </button>
                )}
              </div>

              {/* Tip Jar / Support */}
              <div className="space-y-1.5">
                <div className="px-1 font-arcade text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Support
                </div>
                <TipJarButton variant="menu" />
              </div>

              {/* Share */}
              <div className="space-y-1.5">
                <div className="px-1 font-arcade text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Share
                </div>
                <a
                  href={FACEBOOK_SHARE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[42px] px-3 rounded-lg bg-[#1877F2]/90 hover:bg-[#166fe5] text-white font-arcade text-sm font-bold flex items-center gap-2.5 transition-colors"
                >
                  <Share2 className="w-4 h-4 shrink-0" />
                  <span>Share on Facebook</span>
                </a>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => void handleShareTikTok()}
                    className="flex-1 min-h-[42px] px-3 rounded-lg bg-[#111319] hover:bg-[#1b1f2a] text-white border border-pink-500/60 font-arcade text-sm font-bold flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    {copiedTikTok ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>TikTok Caption Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-4 h-4 text-cyan-300 shrink-0" />
                        <span>Share on TikTok</span>
                      </>
                    )}
                  </button>
                  <a
                    href={TIKTOK_UPLOAD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open TikTok Upload"
                    title="Open TikTok Upload"
                    className="min-h-[42px] px-3 rounded-lg bg-pink-600/85 hover:bg-pink-500 text-white font-arcade text-xs font-bold flex items-center justify-center transition-colors whitespace-nowrap"
                  >
                    Open
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setQrOpen(true);
                  }}
                  className="w-full min-h-[42px] px-3 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/50 text-amber-200 font-arcade text-sm font-bold flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <QrCode className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>Game QR Code</span>
                </button>
                {typeof window !== 'undefined' &&
                (window.location.hostname.endsWith('.run.app') ||
                  window.location.hostname === 'localhost') ? (
                  <div className="space-y-1.5">
                    {itchReadyDownload ? (
                      <>
                        <a
                          href={itchReadyDownload.url}
                          download={itchReadyDownload.filename}
                          className="w-full min-h-[42px] px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-arcade text-sm font-bold flex items-center justify-between gap-2.5 transition-colors shadow-[0_0_14px_rgba(16,185,129,0.45)]"
                        >
                          <span className="flex items-center gap-2.5">
                            <Download className="w-4 h-4 shrink-0" />
                            <span>Save itch.io ZIP ({itchReadyDownload.sizeMb} MB)</span>
                          </span>
                          <Check className="w-4 h-4 shrink-0" />
                        </a>
                        <p className="px-1 font-arcade text-[11px] text-emerald-300/90 leading-snug">
                          ZIP ready! If it didn&apos;t save automatically, tap the green button above.
                        </p>
                      </>
                    ) : (
                      <button
                        type="button"
                        disabled={itchDownloadPct !== null}
                        onClick={() => void handleDownloadItchZip()}
                        className="w-full min-h-[42px] px-3 rounded-lg bg-rose-600/90 hover:bg-rose-500 disabled:opacity-80 text-white font-arcade text-sm font-bold flex items-center justify-between gap-2.5 transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5">
                          <Download className="w-4 h-4 shrink-0" />
                          <span>
                            {itchDownloadPct === null
                              ? 'Download itch.io ZIP'
                              : `${itchDownloadStage || 'Preparing ZIP...'} ${itchDownloadPct}%`}
                          </span>
                        </span>
                        {itchDownloadPct !== null ? (
                          <span className="font-pixel text-[9px] tabular-nums">
                            {itchDownloadPct}%
                          </span>
                        ) : null}
                      </button>
                    )}
                    {itchDownloadError ? (
                      <p className="px-1 font-arcade text-[11px] text-rose-300">
                        {itchDownloadError}
                      </p>
                    ) : null}
                    <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                      <button
                        type="button"
                        onClick={() =>
                          void handleDownloadStorePng(
                            '/src/assets/gamejolt/box-city-gamejolt-header-2000x500.png',
                            'box-city-gamejolt-header-2000x500.png',
                            'GJ Header 2000×500'
                          )
                        }
                        className="min-h-[38px] px-2 rounded-lg bg-indigo-600/90 hover:bg-indigo-500 text-white font-arcade text-xs font-bold flex items-center justify-center gap-1.5 text-center transition-colors cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5 shrink-0" />
                        <span>GJ Header PNG</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          void handleDownloadStorePng(
                            '/src/assets/gamejolt/box-city-cover-1280x720.png',
                            'box-city-cover-1280x720.png',
                            'Cover 1280×720'
                          )
                        }
                        className="min-h-[38px] px-2 rounded-lg bg-sky-600/90 hover:bg-sky-500 text-white font-arcade text-xs font-bold flex items-center justify-center gap-1.5 text-center transition-colors cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5 shrink-0" />
                        <span>1280×720 PNG</span>
                      </button>
                    </div>
                    {storeImgReady ? (
                      <a
                        href={storeImgReady.url}
                        download={storeImgReady.filename}
                        className="w-full min-h-[36px] px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-arcade text-xs font-bold flex items-center justify-between gap-2 transition-colors"
                      >
                        <span className="flex items-center gap-1.5 truncate">
                          <Download className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">Save {storeImgReady.label}</span>
                        </span>
                        <Check className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    ) : null}
                    {storeImgStatus ? (
                      <p className="px-1 font-arcade text-[11px] text-sky-300/90 leading-snug">
                        {storeImgStatus}
                      </p>
                    ) : null}
                  </div>
                ) : null}
                <button
                  type="button"
                  onClick={handleCopyPostLink}
                  className="w-full min-h-[42px] px-3 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-100 font-arcade text-sm font-bold flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" />
                      <span>Copy Game Link</span>
                    </>
                  )}
                </button>
              </div>

              {/* Site Info & Policies (Player Guide, About, Privacy Policy) */}
              <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-arcade text-xs text-slate-400">
                <a
                  href="/guide.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-300 transition-colors"
                >
                  Player Guide
                </a>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <a
                  href="/about.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-300 transition-colors"
                >
                  About
                </a>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <a
                  href="/privacy.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-300 transition-colors"
                >
                  Privacy Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Controls Modal */}
      {controlsOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Boxing Controls"
          onClick={() => setControlsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-xl border border-slate-700 bg-[#121624] p-4 sm:p-5 shadow-2xl space-y-3"
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-2">
                <Gamepad2 className="w-4 h-4 text-amber-400" />
                <h2 className="font-pixel text-xs text-amber-400 tracking-wide">
                  BOXING CONTROLS
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setControlsOpen(false)}
                aria-label="Close Controls"
                className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs sm:text-sm font-arcade text-slate-200">
              <div className="flex justify-between gap-2">
                <span className="text-amber-400 font-bold">LIGHT ATTACK (JAB)</span>
                <span className="text-slate-300">Fast 1-2 · J / Z</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-amber-400 font-bold">UPPERCUT</span>
                <span className="text-slate-300">2-Hit Guard Break · K / X</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-orange-400 font-bold">HOOK COMBO</span>
                <span className="text-slate-300">2-Hit Power Hooks · B / I</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-yellow-300 font-bold">RIGHT CROSS</span>
                <span className="text-slate-300">Max Power · U / E</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-sky-400 font-bold">BLOCK / PARRY</span>
                <span className="text-slate-300">Hold / Timed · L / Shift</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-emerald-400 font-bold">DODGE / SLIP</span>
                <span className="text-slate-300">Evade i-Frames · Space</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {qrOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Box City QR Code"
          onClick={() => setQrOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-xl border border-amber-400/40 bg-[#121624] p-4 shadow-2xl space-y-3"
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-2">
                <QrCode className="w-4 h-4 text-amber-400" />
                <h2 className="font-pixel text-xs text-amber-400 tracking-wide">
                  BOX CITY QR CODE
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setQrOpen(false)}
                aria-label="Close QR Code"
                className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-lg overflow-hidden border border-slate-700 bg-black flex items-center justify-center">
              <img
                src="/box-city-qr.png"
                alt="QR code linking directly to kipdigitalarcade.com"
                className="w-full max-h-[55vh] object-contain"
              />
            </div>

            <p className="text-center font-arcade text-xs text-slate-300">
              Scan with any phone camera to open{' '}
              <span className="text-sky-400 font-bold">kipdigitalarcade.com</span>
            </p>

            <div className="grid grid-cols-2 gap-2">
              <a
                href="/box-city-qr.png"
                download="box-city-qr-card.png"
                className="min-h-[40px] px-3 rounded-lg bg-red-600 hover:bg-red-500 text-white font-arcade text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>QR Card PNG</span>
              </a>
              <a
                href="/box-city-qr-clean.png"
                download="box-city-qr-plain.png"
                className="min-h-[40px] px-3 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-100 font-arcade text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>Plain QR PNG</span>
              </a>
            </div>
          </div>
        </div>
      ) : null}

      {hintsOpen && (
        <Suspense fallback={null}>
          <HintsModal
            open={hintsOpen}
            onClose={() => setHintsOpen(false)}
            unlockedChampions={unlockedChampions}
          />
        </Suspense>
      )}
      {promoOpen && (
        <Suspense fallback={null}>
          <PromoTrailerModal
            open={promoOpen}
            onClose={() => {
              setPromoOpen(false);
              setPromoMuted(false);
              arcadeAudio.setMuted(false);
            }}
            muted={promoMuted}
            onToggleMute={() => {
              setPromoMuted((prev) => {
                const next = !prev;
                arcadeAudio.setMuted(next);
                return next;
              });
            }}
          />
        </Suspense>
      )}
    </div>
  );
};
