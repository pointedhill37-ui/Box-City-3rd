import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { KipLoadingScreen } from './components/LoadingScreen';
import { StoryIntroCutscene } from './components/StoryIntroCutscene';
import { TitleScreen } from './components/TitleScreen';
import {
  ensureLaunchCleanReset,
  isCloudSaveAuthorized,
  loadCloudProgress,
  loadLocalProgress,
  loadUnlockedSubBosses,
  loadVsDefeatedChampions,
  mergeProgress,
  type PlayerProgressSave,
  progressEquals,
  resetCloudStoryProgress,
  resetCloudUpgrades,
  sanitizeChampionList,
  sanitizeSubBossList,
  saveCloudProgress,
  saveLocalProgress,
  saveUnlockedSubBosses,
  saveVsDefeatedChampions,
  signInWithGoogle,
  signOutCloud,
  subscribeToAuth,
  ZERO_UPGRADE_LEVELS,
} from './firebase';
import { initH5GameAds, triggerPostMatchAdBreak } from './game/ads';
import { arcadeAudio, getBgmTrackForRound } from './game/audio';
import {
  getChampionByRound,
  getSubBossesForStoryChampions,
  isChampionPaletteId,
  isFinalBossFighterLocked,
  isRound8Unlocked,
  isRound9Unlocked,
  isStoryRoundLocked,
  isSubBossPaletteId,
  isVsStreetSubBossMatch,
} from './game/champions';
import {
  ChampionPaletteId,
  Difficulty,
  FighterPaletteId,
  GameMode,
  GamePhase,
  MAX_UPGRADE_LEVEL,
  UpgradeChoice,
  VsMatchConfig,
} from './game/types';

const loadGameCanvasModule = async (retries = 3) => {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await import('./components/GameCanvas');
    } catch (err) {
      lastError = err;
      if (attempt < retries) {
        await new Promise((r) => window.setTimeout(r, 300 * (attempt + 1)));
      }
    }
  }
  throw lastError;
};

const GameCanvas = lazy(() =>
  loadGameCanvasModule().then((m) => ({ default: m.GameCanvas }))
);

const PASSED_BOARDS_STORAGE_KEY = 'box_city_passed_boards_v1';

function loadPassedBoards(): number[] {
  ensureLaunchCleanReset();
  try {
    const raw = localStorage.getItem(PASSED_BOARDS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (n): n is number => typeof n === 'number' && n >= 1 && n <= 9
    );
  } catch {
    return [];
  }
}

function savePassedBoards(boards: number[]): void {
  try {
    localStorage.setItem(PASSED_BOARDS_STORAGE_KEY, JSON.stringify(boards));
  } catch {
    // Ignore storage restrictions
  }
}

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [titleMode, setTitleMode] = useState<GameMode>('STORY');
  const [titleMenuView, setTitleMenuView] = useState<'HUB' | 'STORY' | 'VS'>('HUB');
  const [difficulty, setDifficulty] = useState<Difficulty>('CONTENDER');
  const [selectedStartRound, setSelectedStartRound] = useState<number | null>(null);
  const [activeStoryRound, setActiveStoryRound] = useState<number>(1);
  const [startAtChampion, setStartAtChampion] = useState<boolean>(false);
  const [passedBoards, setPassedBoards] = useState<number[]>(() =>
    loadPassedBoards()
  );
  const passedBoardsRef = useRef<number[]>(passedBoards);
  useEffect(() => {
    passedBoardsRef.current = passedBoards;
  }, [passedBoards]);
  const storyIntroSeenRef = useRef(false);
  const [vsConfig, setVsConfig] = useState<VsMatchConfig>({
    playerPalette: 'hero',
    playerName: 'UNDER DOG',
    opponentPalette: 'champ_joe',
    opponentName: 'SMOKE',
    arenaRound: 1,
  });
  const [activeVsConfig, setActiveVsConfig] = useState<VsMatchConfig | null>(null);
  const [runKey, setRunKey] = useState(1);

  const [progress, setProgress] = useState<PlayerProgressSave>(() =>
    loadLocalProgress()
  );
  const progressRef = useRef<PlayerProgressSave>(progress);
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  // Champions defeated in Versus Mode unlock The Greatest & The Champ in VS Mode ONLY
  // (never unlocking Story Mode gyms, Super Punches, or Cornerman upgrades).
  const [vsDefeatedChampions, setVsDefeatedChampions] = useState<
    ChampionPaletteId[]
  >(() => loadVsDefeatedChampions());
  const vsDefeatedChampionsRef = useRef<ChampionPaletteId[]>(vsDefeatedChampions);
  useEffect(() => {
    vsDefeatedChampionsRef.current = vsDefeatedChampions;
  }, [vsDefeatedChampions]);

  const vsUnlockedChampions = sanitizeChampionList([
    ...progress.unlockedChampions,
    ...vsDefeatedChampions,
  ]);
  const vsUnlockedChampionsRef = useRef<ChampionPaletteId[]>(vsUnlockedChampions);
  useEffect(() => {
    vsUnlockedChampionsRef.current = vsUnlockedChampions;
  }, [vsUnlockedChampions]);

  // Sub-bosses unlock in Versus Mode strictly by defeating them in Story Mode.
  const [storyDefeatedSubBosses, setStoryDefeatedSubBosses] = useState<
    FighterPaletteId[]
  >(() => loadUnlockedSubBosses());
  const storyDefeatedSubBossesRef = useRef<FighterPaletteId[]>(
    storyDefeatedSubBosses
  );
  useEffect(() => {
    storyDefeatedSubBossesRef.current = storyDefeatedSubBosses;
  }, [storyDefeatedSubBosses]);

  const unlockedSubBosses = sanitizeSubBossList([
    ...storyDefeatedSubBosses,
    ...getSubBossesForStoryChampions(progress.unlockedChampions),
  ]);
  const unlockedSubBossesRef = useRef<FighterPaletteId[]>(unlockedSubBosses);
  useEffect(() => {
    unlockedSubBossesRef.current = unlockedSubBosses;
  }, [unlockedSubBosses]);

  const [user, setUser] = useState<User | null>(null);
  const [cloudStatus, setCloudStatus] = useState<
    'idle' | 'syncing' | 'synced' | 'error'
  >('idle');
  const [authError, setAuthError] = useState<string | null>(null);

  const cloudAuthorized = isCloudSaveAuthorized(user);

  // Initialize Google AdSense / H5 Games Ad Placement API safely on mount
  useEffect(() => {
    initH5GameAds();
  }, []);

  // Quietly warm the gameplay bundle after the title menu is up so entering a fight is instant
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadGameCanvasModule(1).catch(() => undefined);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  const syncProgressToCloud = useCallback(
    async (targetUser: User | null, nextSave: PlayerProgressSave) => {
      if (!isCloudSaveAuthorized(targetUser) || !targetUser) return;
      setCloudStatus('syncing');
      try {
        const result = await saveCloudProgress(targetUser.uid, nextSave);
        saveLocalProgress(result.data);
        setProgress(result.data);
        setCloudStatus(result.offline ? 'idle' : 'synced');
        setAuthError(null);
      } catch (err) {
        console.error(err);
        setCloudStatus('error');
        setAuthError('Cloud save failed — saved locally.');
      }
    },
    []
  );

  useEffect(() => {
    const unsubscribe = subscribeToAuth(async (nextUser) => {
      setUser(nextUser);
      if (!nextUser || !isCloudSaveAuthorized(nextUser)) {
        setCloudStatus('idle');
        return;
      }
      setCloudStatus('syncing');
      setAuthError(null);
      try {
        const cloud = await loadCloudProgress(nextUser.uid);
        const merged = mergeProgress(progressRef.current, cloud.data);
        saveLocalProgress(merged);
        setProgress(merged);
        if (cloud.offline) {
          setCloudStatus('idle');
          return;
        }
        if (!cloud.exists || !progressEquals(cloud.data, merged)) {
          const saved = await saveCloudProgress(nextUser.uid, merged);
          saveLocalProgress(saved.data);
          setProgress(saved.data);
          setCloudStatus(saved.offline ? 'idle' : 'synced');
          return;
        }
        setCloudStatus('synced');
      } catch (err) {
        console.error(err);
        setCloudStatus('error');
        setAuthError('Could not load cloud save — using local save.');
      }
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!user || !cloudAuthorized) return;
    const handleOnline = () => {
      void syncProgressToCloud(user, progressRef.current);
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [cloudAuthorized, syncProgressToCloud, user]);

  const handleSignIn = useCallback(async () => {
    setAuthError(null);
    setCloudStatus('syncing');
    try {
      const signedInUser = await signInWithGoogle();
      if (!isCloudSaveAuthorized(signedInUser)) {
        setCloudStatus('idle');
      }
    } catch (err) {
      console.error(err);
      setCloudStatus('idle');
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      if (code === 'auth/popup-blocked') {
        setAuthError(
          'Pop-up was blocked by your browser. Allow pop-ups for this site and try again.'
        );
      } else {
        setAuthError('Sign-in was canceled or blocked.');
      }
    }
  }, []);

  const handleSignOut = useCallback(async () => {
    setAuthError(null);
    try {
      arcadeAudio.stopMusic();
      arcadeAudio.stopTitleMusic(0);
      setPhase('TITLE_MENU');
      await signOutCloud();
      setCloudStatus('idle');
    } catch (err) {
      console.error(err);
    }
  }, []);

  const handleSelectStartRound = useCallback((round: number) => {
    if (isStoryRoundLocked(round, progressRef.current.unlockedChampions)) {
      return;
    }
    setSelectedStartRound(round);
  }, []);

  const handleBoardPassed = useCallback((stageNumber: number) => {
    setPassedBoards((prev) => {
      if (prev.includes(stageNumber)) return prev;
      const next = [...prev, stageNumber].sort((a, b) => a - b);
      savePassedBoards(next);
      return next;
    });
  }, []);

  const handleStartStory = useCallback(
    (overrideRound?: number, options?: { startAtChampion?: boolean }) => {
      const targetRound = overrideRound ?? selectedStartRound;
      if (targetRound === null) return;
      if (
        isStoryRoundLocked(
          targetRound,
          progressRef.current.unlockedChampions
        )
      ) {
        return;
      }
      const shouldStartAtChamp = options?.startAtChampion === true;

      setSelectedStartRound(targetRound);
      setActiveStoryRound(targetRound);
      setStartAtChampion(shouldStartAtChamp);
      arcadeAudio.setMuted(false);
      arcadeAudio.unlock();
      setActiveVsConfig(null);
      setTitleMode('STORY');
      setRunKey((k) => k + 1);
      if (
        !shouldStartAtChamp &&
        progressRef.current.unlockedChampions.length === 0 &&
        !storyIntroSeenRef.current
      ) {
        storyIntroSeenRef.current = true;
        arcadeAudio.stopMusic();
        arcadeAudio.stopTitleMusic(0.25);
        setPhase('STORY_INTRO');
      } else {
        arcadeAudio.startMusic(
          getBgmTrackForRound(targetRound, shouldStartAtChamp)
        );
        setPhase('PLAYING');
      }
    },
    [selectedStartRound]
  );

  const handleStoryIntroComplete = useCallback(() => {
    arcadeAudio.setMuted(false);
    arcadeAudio.unlock();
    arcadeAudio.startMusic(
      getBgmTrackForRound(activeStoryRound, startAtChampion)
    );
    setPhase('PLAYING');
  }, [activeStoryRound, startAtChampion]);

  const handleStartVsMatch = useCallback((config: VsMatchConfig) => {
    const champs = vsUnlockedChampionsRef.current;
    const subBosses = unlockedSubBossesRef.current;
    const lockedHeroConfig: VsMatchConfig = {
      ...config,
      playerPalette: 'hero',
      playerName: 'UNDER DOG',
    };
    if (
      isFinalBossFighterLocked(
        lockedHeroConfig.opponentPalette,
        champs,
        subBosses
      ) ||
      isStoryRoundLocked(lockedHeroConfig.arenaRound, champs)
    ) {
      return;
    }
    arcadeAudio.setMuted(false);
    arcadeAudio.unlock();
    const isChampionVs =
      !isVsStreetSubBossMatch(lockedHeroConfig) &&
      lockedHeroConfig.opponentPalette !== 'white_tiger';
    arcadeAudio.startMusic(
      getBgmTrackForRound(lockedHeroConfig.arenaRound, isChampionVs)
    );
    setVsConfig(lockedHeroConfig);
    setActiveVsConfig(lockedHeroConfig);
    setTitleMode('VS');
    setRunKey((k) => k + 1);
    setPhase('PLAYING');
  }, []);

  const handleExitToTitle = useCallback(() => {
    arcadeAudio.stopMusic();
    setSelectedStartRound(null);
    setTitleMenuView('HUB');
    setPhase('TITLE_MENU');
  }, []);

  const handleExitToStoryGlobe = useCallback(() => {
    arcadeAudio.stopMusic();
    setSelectedStartRound(activeStoryRound);
    setTitleMode('STORY');
    setTitleMenuView('STORY');
    setPhase('TITLE_MENU');
  }, [activeStoryRound]);

  const handleConfirmStoryUpgrade = useCallback(
    (upgradeId: UpgradeChoice['id'] | null) => {
      const current = progressRef.current;
      let next = current;
      if (upgradeId) {
        const curLv = current.upgradeLevels[upgradeId] ?? 0;
        const nextLv = Math.min(MAX_UPGRADE_LEVEL, curLv + 1);
        if (nextLv !== curLv) {
          next = {
            ...current,
            upgradeLevels: {
              ...current.upgradeLevels,
              [upgradeId]: nextLv,
            },
          };
          saveLocalProgress(next);
          setProgress(next);
          void syncProgressToCloud(user, next);
        }
      }
      arcadeAudio.stopMusic();
      setSelectedStartRound(activeStoryRound);
      setTitleMode('STORY');
      setTitleMenuView('STORY');
      setPhase('TITLE_MENU');
      triggerPostMatchAdBreak('post_match_menu');
    },
    [activeStoryRound, syncProgressToCloud, user]
  );

  const handleResetUpgrades = useCallback(async () => {
    const current = progressRef.current;
    const nextLocal: PlayerProgressSave = {
      ...current,
      upgradeLevels: { ...ZERO_UPGRADE_LEVELS },
    };
    saveLocalProgress(nextLocal);
    setProgress(nextLocal);
    if (isCloudSaveAuthorized(user) && user) {
      setCloudStatus('syncing');
      try {
        const result = await resetCloudUpgrades(user.uid, nextLocal);
        saveLocalProgress(result.data);
        setProgress(result.data);
        setCloudStatus(result.offline ? 'idle' : 'synced');
        setAuthError(null);
      } catch (err) {
        console.error(err);
        setCloudStatus('error');
        setAuthError('Cloud reset failed — upgrades reset locally.');
      }
    }
  }, [user]);

  const handleResetStoryProgress = useCallback(async () => {
    const current = progressRef.current;
    const nextLocal: PlayerProgressSave = {
      ...current,
      unlockedChampions: [],
      upgradeLevels: { ...ZERO_UPGRADE_LEVELS },
    };
    storyIntroSeenRef.current = false;
    setSelectedStartRound(null);
    setStartAtChampion(false);
    setPassedBoards([]);
    setVsDefeatedChampions([]);
    saveVsDefeatedChampions([]);
    setStoryDefeatedSubBosses([]);
    saveUnlockedSubBosses([]);
    setVsConfig((prev) => ({
      ...prev,
      playerPalette: 'hero',
      playerName: 'UNDER DOG',
      opponentPalette: isFinalBossFighterLocked(prev.opponentPalette, [], [])
        ? 'champ_joe'
        : prev.opponentPalette,
      opponentName: isFinalBossFighterLocked(prev.opponentPalette, [], [])
        ? 'SMOKE'
        : prev.opponentName,
      arenaRound: isStoryRoundLocked(prev.arenaRound, []) ? 1 : prev.arenaRound,
    }));
    try {
      localStorage.removeItem('box_city_equipped_super_v1');
      localStorage.removeItem(PASSED_BOARDS_STORAGE_KEY);
    } catch {
      // Ignore storage restrictions
    }
    saveLocalProgress(nextLocal);
    setProgress(nextLocal);
    if (isCloudSaveAuthorized(user) && user) {
      setCloudStatus('syncing');
      try {
        const result = await resetCloudStoryProgress(user.uid, nextLocal);
        saveLocalProgress(result.data);
        setProgress(result.data);
        setCloudStatus(result.offline ? 'idle' : 'synced');
        setAuthError(null);
      } catch (err) {
        console.error(err);
        setCloudStatus('error');
        setAuthError('Cloud reset failed — progress reset locally.');
      }
    }
  }, [user]);

  const handleOpenVsSelect = useCallback(() => {
    arcadeAudio.stopMusic();
    setTitleMode('VS');
    setTitleMenuView('VS');
    setPhase('TITLE_MENU');
  }, []);

  const handleUpdateHighScore = useCallback((score: number) => {
    setProgress((prev) => {
      if (score <= prev.highScore) return prev;
      const next: PlayerProgressSave = {
        ...prev,
        highScore: score,
      };
      saveLocalProgress(next);
      return next;
    });
  }, []);

  const handlePersistSnapshot = useCallback(
    (score: number) => {
      const next: PlayerProgressSave = {
        ...progressRef.current,
        highScore: Math.max(progressRef.current.highScore, score),
      };
      saveLocalProgress(next);
      setProgress(next);
      void syncProgressToCloud(user, next);
    },
    [syncProgressToCloud, user]
  );

  const handleUnlockChampion = useCallback(
    (championPalette: ChampionPaletteId) => {
      const current = progressRef.current;
      if (current.unlockedChampions.includes(championPalette)) {
        return false;
      }
      const next: PlayerProgressSave = {
        ...current,
        unlockedChampions: [...current.unlockedChampions, championPalette],
      };
      saveLocalProgress(next);
      setProgress(next);
      void syncProgressToCloud(user, next);
      return true;
    },
    [syncProgressToCloud, user]
  );

  const handleUnlockSubBoss = useCallback((subBossPalette: FighterPaletteId) => {
    if (!isSubBossPaletteId(subBossPalette)) return false;
    const prev = storyDefeatedSubBossesRef.current;
    if (prev.includes(subBossPalette)) return false;
    const next = sanitizeSubBossList([...prev, subBossPalette]);
    storyDefeatedSubBossesRef.current = next;
    setStoryDefeatedSubBosses(next);
    saveUnlockedSubBosses(next);
    return true;
  }, []);

  const handleVsWin = useCallback(
    (
      score: number,
      opponentPalette?: FighterPaletteId
    ): 'greatest' | 'champ' | null => {
      const current = progressRef.current;
      const next: PlayerProgressSave = {
        ...current,
        highScore: Math.max(current.highScore, score),
        vsWins: current.vsWins + 1,
      };
      saveLocalProgress(next);
      setProgress(next);
      void syncProgressToCloud(user, next);

      // Record Champion victories in Versus Mode separately so beating all 7 open Champions
      // unlocks The Greatest (and beating all 8 unlocks The Champ) in VS Mode without
      // granting Story Mode Super Punches, upgrades, or Story gym unlocks.
      if (opponentPalette && isChampionPaletteId(opponentPalette)) {
        const prevVsDefeated = vsDefeatedChampionsRef.current;
        const prevVsUnlocks = sanitizeChampionList([
          ...current.unlockedChampions,
          ...prevVsDefeated,
        ]);
        const nextVsDefeated = prevVsDefeated.includes(opponentPalette)
          ? prevVsDefeated
          : sanitizeChampionList([...prevVsDefeated, opponentPalette]);
        if (nextVsDefeated !== prevVsDefeated) {
          vsDefeatedChampionsRef.current = nextVsDefeated;
          setVsDefeatedChampions(nextVsDefeated);
          saveVsDefeatedChampions(nextVsDefeated);
        }
        const nextVsUnlocks = sanitizeChampionList([
          ...current.unlockedChampions,
          ...nextVsDefeated,
        ]);
        vsUnlockedChampionsRef.current = nextVsUnlocks;
        if (!isRound9Unlocked(prevVsUnlocks) && isRound9Unlocked(nextVsUnlocks)) {
          return 'champ';
        }
        if (!isRound8Unlocked(prevVsUnlocks) && isRound8Unlocked(nextVsUnlocks)) {
          return 'greatest';
        }
      }
      return null;
    },
    [syncProgressToCloud, user]
  );

  if (phase === 'TITLE_MENU') {
    const safeStartRound =
      selectedStartRound !== null &&
      isStoryRoundLocked(selectedStartRound, progress.unlockedChampions)
        ? null
        : selectedStartRound;
    const effectivePassedBoards = Array.from(
      new Set([
        ...passedBoards,
        ...[1, 2, 3, 4, 5, 6, 7, 8, 9].filter((r) => {
          const c = getChampionByRound(r);
          return Boolean(c && progress.unlockedChampions.includes(c.palette));
        }),
      ])
    ).sort((a, b) => a - b);
    return (
      <TitleScreen
        initialMenuView={titleMenuView}
        titleMode={titleMode}
        onSelectTitleMode={setTitleMode}
        difficulty={difficulty}
        onSelectDifficulty={setDifficulty}
        startRound={safeStartRound}
        onSelectStartRound={handleSelectStartRound}
        onStartGame={handleStartStory}
        vsConfig={vsConfig}
        onChangeVsConfig={setVsConfig}
        onStartVsMatch={handleStartVsMatch}
        vsWins={progress.vsWins}
        unlockedChampions={progress.unlockedChampions}
        vsUnlockedChampions={vsUnlockedChampions}
        unlockedSubBosses={unlockedSubBosses}
        passedBoards={effectivePassedBoards}
        upgradeLevels={progress.upgradeLevels}
        highScore={progress.highScore}
        user={user}
        cloudStatus={cloudStatus}
        authError={authError}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
        onResetUpgrades={handleResetUpgrades}
        onResetStoryProgress={handleResetStoryProgress}
      />
    );
  }

  if (phase === 'STORY_INTRO') {
    return (
      <StoryIntroCutscene
        onComplete={handleStoryIntroComplete}
        targetChampionName={getChampionByRound(activeStoryRound)?.name}
      />
    );
  }

  const bodyBlastUnlocked = true;

  return (
    <Suspense fallback={<KipLoadingScreen progress={28} />}>
      <GameCanvas
        difficulty={difficulty}
        startRound={activeStoryRound}
        startAtChampion={startAtChampion}
        vsConfig={activeVsConfig}
        bodyBlastUnlocked={bodyBlastUnlocked}
        unlockedChampions={progress.unlockedChampions}
        upgradeLevels={progress.upgradeLevels}
        phase={phase}
        setPhase={setPhase}
        onExitToTitle={handleExitToTitle}
        onExitToStoryGlobe={handleExitToStoryGlobe}
        onConfirmStoryUpgrade={handleConfirmStoryUpgrade}
        onOpenVsSelect={handleOpenVsSelect}
        onUpdateHighScore={handleUpdateHighScore}
        onPersistSnapshot={handlePersistSnapshot}
        onUnlockChampion={handleUnlockChampion}
        onUnlockSubBoss={handleUnlockSubBoss}
        onBoardPassed={handleBoardPassed}
        onVsWin={handleVsWin}
        runKey={runKey}
      />
    </Suspense>
  );
}
