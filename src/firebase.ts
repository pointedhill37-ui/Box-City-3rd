import { getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import {
  browserLocalPersistence,
  browserPopupRedirectResolver,
  browserSessionPersistence,
  getAuth,
  GoogleAuthProvider,
  indexedDBLocalPersistence,
  initializeAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type Auth,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
  memoryLocalCache,
  persistentLocalCache,
  persistentMultipleTabManager,
  serverTimestamp,
  setDoc,
  setLogLevel,
  updateDoc,
  type Firestore,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import { isChampionPaletteId, isSubBossPaletteId } from './game/champions';
import { ChampionPaletteId, FighterPaletteId } from './game/types';

// Suppress noisy internal SDK transport retry logs during brief mobile offline blips;
// real permission and write errors are still explicitly logged via handleFirestoreError.
setLogLevel('silent');

const app: FirebaseApp =
  getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);

function createSafeFirestore(firebaseApp: FirebaseApp): Firestore {
  try {
    // Auto-detect long polling for mobile carriers/proxies and enable persistent local cache
    // so brief offline blips resolve smoothly without dropping reads or stalling streams.
    return initializeFirestore(
      firebaseApp,
      {
        experimentalAutoDetectLongPolling: true,
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager(),
        }),
      },
      firebaseConfig.firestoreDatabaseId
    );
  } catch {
    try {
      return initializeFirestore(
        firebaseApp,
        {
          experimentalAutoDetectLongPolling: true,
          localCache: memoryLocalCache(),
        },
        firebaseConfig.firestoreDatabaseId
      );
    } catch {
      return getFirestore(firebaseApp, firebaseConfig.firestoreDatabaseId);
    }
  }
}

export const db = createSafeFirestore(app);

function createSafeAuth(firebaseApp: FirebaseApp): Auth {
  try {
    // Omit popupRedirectResolver at startup so mobile browsers / Safari do not
    // proactively inject cross-origin apis.google.com gapi scripts inside iframes.
    return initializeAuth(firebaseApp, {
      persistence: [
        indexedDBLocalPersistence,
        browserLocalPersistence,
        browserSessionPersistence,
      ],
    });
  } catch {
    return getAuth(firebaseApp);
  }
}

export const auth = createSafeAuth(app);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export function isFirestoreOfflineError(error: unknown): boolean {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return true;
  }
  if (!error || typeof error !== 'object') {
    const text = String(error ?? '').toLowerCase();
    return (
      text.includes('client is offline') ||
      text.includes('could not reach cloud firestore backend')
    );
  }
  const code =
    'code' in error && typeof (error as { code?: unknown }).code === 'string'
      ? (error as { code: string }).code.toLowerCase()
      : '';
  if (code === 'unavailable' || code === 'failed-precondition') {
    return true;
  }
  const message =
    error instanceof Error
      ? error.message.toLowerCase()
      : 'message' in error && typeof (error as { message?: unknown }).message === 'string'
        ? (error as { message: string }).message.toLowerCase()
        : '';
  return (
    message.includes('client is offline') ||
    message.includes('could not reach cloud firestore backend') ||
    message.includes('network error') ||
    message.includes('failed to fetch')
  );
}

let connectionTested = false;

export async function testConnection(): Promise<boolean> {
  if (connectionTested) return true;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return false;
  }
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    connectionTested = true;
    return true;
  } catch (error) {
    if (isFirestoreOfflineError(error)) {
      return false;
    }
    // A permission-denied response proves the backend is reachable
    connectionTested = true;
    return true;
  }
}

void testConnection();

export interface UpgradeLevelsSave {
  power: number;
  stamina: number;
  health: number;
}

export const ZERO_UPGRADE_LEVELS: UpgradeLevelsSave = {
  power: 0,
  stamina: 0,
  health: 0,
};

export interface PlayerProgressSave {
  unlockedChampions: ChampionPaletteId[];
  highScore: number;
  vsWins: number;
  upgradeLevels: UpgradeLevelsSave;
}

const HIGH_SCORE_KEY = 'iron_fist_boxing_city_hi';
const UNLOCKED_CHAMPS_KEY = 'box_city_unlocked_champions_v1';
const UNLOCKED_SUB_BOSSES_KEY = 'box_city_unlocked_sub_bosses_v1';
const VS_DEFEATED_CHAMPS_KEY = 'box_city_vs_defeated_champions_v1';
const VS_WINS_KEY = 'box_city_vs_wins_v1';
const UPGRADE_LEVELS_KEY = 'box_city_upgrade_levels_v1';
const PASSED_BOARDS_KEY = 'box_city_passed_boards_v1';
const EQUIPPED_SUPER_KEY = 'box_city_equipped_super_v1';
const LAUNCH_CLEAN_RESET_KEY = 'box_city_launch_v1_clean';

/**
 * One-time launch migration that clears any pre-launch testing progress on
 * existing devices so Under Dog starts as a brand-new first-time player.
 * Never wipes progress saved after launch.
 */
export function ensureLaunchCleanReset(): void {
  try {
    if (localStorage.getItem(LAUNCH_CLEAN_RESET_KEY) === '1') return;
    localStorage.removeItem(HIGH_SCORE_KEY);
    localStorage.removeItem(UNLOCKED_CHAMPS_KEY);
    localStorage.removeItem(UNLOCKED_SUB_BOSSES_KEY);
    localStorage.removeItem(VS_DEFEATED_CHAMPS_KEY);
    localStorage.removeItem(VS_WINS_KEY);
    localStorage.removeItem(UPGRADE_LEVELS_KEY);
    localStorage.removeItem(PASSED_BOARDS_KEY);
    localStorage.removeItem(EQUIPPED_SUPER_KEY);
    localStorage.setItem(LAUNCH_CLEAN_RESET_KEY, '1');
  } catch {
    // Ignore storage restrictions
  }
}

export function sanitizeUpgradeLevels(raw: unknown): UpgradeLevelsSave {
  if (!raw || typeof raw !== 'object') {
    return { ...ZERO_UPGRADE_LEVELS };
  }
  const obj = raw as Record<string, unknown>;
  const clamp = (val: unknown): number => {
    if (typeof val !== 'number' || !Number.isFinite(val)) return 0;
    return Math.max(0, Math.min(3, Math.floor(val)));
  };
  return {
    power: clamp(obj.power),
    stamina: clamp(obj.stamina),
    health: clamp(obj.health),
  };
}

export function sanitizeChampionList(raw: unknown): ChampionPaletteId[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<ChampionPaletteId>();
  for (const item of raw) {
    if (typeof item === 'string' && isChampionPaletteId(item)) {
      seen.add(item);
    }
  }
  return Array.from(seen).slice(0, 9);
}

export function loadLocalProgress(): PlayerProgressSave {
  ensureLaunchCleanReset();
  let highScore = 0;
  let unlockedChampions: ChampionPaletteId[] = [];
  let vsWins = 0;
  let upgradeLevels: UpgradeLevelsSave = { ...ZERO_UPGRADE_LEVELS };
  try {
    const hsRaw = localStorage.getItem(HIGH_SCORE_KEY);
    highScore = hsRaw ? Math.max(0, parseInt(hsRaw, 10) || 0) : 0;
    const champsRaw = localStorage.getItem(UNLOCKED_CHAMPS_KEY);
    if (champsRaw) {
      unlockedChampions = sanitizeChampionList(JSON.parse(champsRaw));
    }
    const winsRaw = localStorage.getItem(VS_WINS_KEY);
    vsWins = winsRaw ? Math.max(0, parseInt(winsRaw, 10) || 0) : 0;
    const upgradesRaw = localStorage.getItem(UPGRADE_LEVELS_KEY);
    if (upgradesRaw) {
      upgradeLevels = sanitizeUpgradeLevels(JSON.parse(upgradesRaw));
    }
  } catch {
    // Ignore localStorage failures in restricted frames
  }
  return { unlockedChampions, highScore, vsWins, upgradeLevels };
}

export function saveLocalProgress(progress: PlayerProgressSave): void {
  try {
    localStorage.setItem(HIGH_SCORE_KEY, String(Math.max(0, Math.floor(progress.highScore))));
    localStorage.setItem(
      UNLOCKED_CHAMPS_KEY,
      JSON.stringify(sanitizeChampionList(progress.unlockedChampions))
    );
    localStorage.setItem(VS_WINS_KEY, String(Math.max(0, Math.floor(progress.vsWins))));
    localStorage.setItem(
      UPGRADE_LEVELS_KEY,
      JSON.stringify(sanitizeUpgradeLevels(progress.upgradeLevels))
    );
  } catch {
    // Ignore localStorage failures in restricted frames
  }
}

export function sanitizeSubBossList(raw: unknown): FighterPaletteId[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<FighterPaletteId>();
  for (const item of raw) {
    if (typeof item === 'string' && isSubBossPaletteId(item)) {
      seen.add(item);
    }
  }
  return Array.from(seen);
}

export function loadUnlockedSubBosses(): FighterPaletteId[] {
  ensureLaunchCleanReset();
  try {
    const raw = localStorage.getItem(UNLOCKED_SUB_BOSSES_KEY);
    if (!raw) return [];
    return sanitizeSubBossList(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function saveUnlockedSubBosses(subBosses: FighterPaletteId[]): void {
  try {
    localStorage.setItem(
      UNLOCKED_SUB_BOSSES_KEY,
      JSON.stringify(sanitizeSubBossList(subBosses))
    );
  } catch {
    // Ignore localStorage failures in restricted frames
  }
}

export function loadVsDefeatedChampions(): ChampionPaletteId[] {
  ensureLaunchCleanReset();
  try {
    const raw = localStorage.getItem(VS_DEFEATED_CHAMPS_KEY);
    if (!raw) return [];
    return sanitizeChampionList(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function saveVsDefeatedChampions(champions: ChampionPaletteId[]): void {
  try {
    localStorage.setItem(
      VS_DEFEATED_CHAMPS_KEY,
      JSON.stringify(sanitizeChampionList(champions))
    );
  } catch {
    // Ignore localStorage failures in restricted frames
  }
}

export function mergeProgress(
  a: PlayerProgressSave,
  b: PlayerProgressSave
): PlayerProgressSave {
  const mergedChamps = sanitizeChampionList([
    ...a.unlockedChampions,
    ...b.unlockedChampions,
  ]);
  const uA = sanitizeUpgradeLevels(a.upgradeLevels);
  const uB = sanitizeUpgradeLevels(b.upgradeLevels);
  return {
    unlockedChampions: mergedChamps,
    highScore: Math.min(99999999, Math.max(0, Math.floor(a.highScore), Math.floor(b.highScore))),
    vsWins: Math.min(999999, Math.max(0, Math.floor(a.vsWins), Math.floor(b.vsWins))),
    upgradeLevels: {
      power: Math.max(uA.power, uB.power),
      stamina: Math.max(uA.stamina, uB.stamina),
      health: Math.max(uA.health, uB.health),
    },
  };
}

export function progressEquals(a: PlayerProgressSave, b: PlayerProgressSave): boolean {
  if (a.highScore !== b.highScore || a.vsWins !== b.vsWins) return false;
  const uA = sanitizeUpgradeLevels(a.upgradeLevels);
  const uB = sanitizeUpgradeLevels(b.upgradeLevels);
  if (
    uA.power !== uB.power ||
    uA.stamina !== uB.stamina ||
    uA.health !== uB.health
  ) {
    return false;
  }
  if (a.unlockedChampions.length !== b.unlockedChampions.length) return false;
  const setA = new Set(a.unlockedChampions);
  return b.unlockedChampions.every((c) => setA.has(c));
}

export async function loadCloudProgress(
  uid: string
): Promise<{ exists: boolean; data: PlayerProgressSave; offline: boolean }> {
  const path = `players/${uid}`;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { exists: false, data: loadLocalProgress(), offline: true };
  }
  try {
    const snap = await getDoc(doc(db, 'players', uid));
    if (!snap.exists()) {
      return {
        exists: false,
        data: {
          unlockedChampions: [],
          highScore: 0,
          vsWins: 0,
          upgradeLevels: { ...ZERO_UPGRADE_LEVELS },
        },
        offline: false,
      };
    }
    const raw = snap.data();
    return {
      exists: true,
      data: {
        unlockedChampions: sanitizeChampionList(raw.unlockedChampions),
        highScore: typeof raw.highScore === 'number' ? Math.max(0, Math.floor(raw.highScore)) : 0,
        vsWins: typeof raw.vsWins === 'number' ? Math.max(0, Math.floor(raw.vsWins)) : 0,
        upgradeLevels: sanitizeUpgradeLevels(raw.upgradeLevels),
      },
      offline: false,
    };
  } catch (error) {
    if (isFirestoreOfflineError(error)) {
      return { exists: false, data: loadLocalProgress(), offline: true };
    }
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveCloudProgress(
  uid: string,
  nextProgress: PlayerProgressSave
): Promise<{ data: PlayerProgressSave; offline: boolean }> {
  const path = `players/${uid}`;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { data: nextProgress, offline: true };
  }
  const docRef = doc(db, 'players', uid);
  const current = await loadCloudProgress(uid);
  const merged = mergeProgress(current.data, nextProgress);

  if (current.offline) {
    return { data: merged, offline: true };
  }

  if (current.exists && progressEquals(current.data, merged)) {
    return { data: merged, offline: false };
  }

  try {
    if (!current.exists) {
      await setDoc(docRef, {
        ownerId: uid,
        unlockedChampions: merged.unlockedChampions,
        highScore: merged.highScore,
        vsWins: merged.vsWins,
        upgradeLevels: sanitizeUpgradeLevels(merged.upgradeLevels),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(docRef, {
        unlockedChampions: merged.unlockedChampions,
        highScore: merged.highScore,
        vsWins: merged.vsWins,
        upgradeLevels: sanitizeUpgradeLevels(merged.upgradeLevels),
        updatedAt: serverTimestamp(),
      });
    }
    return { data: merged, offline: false };
  } catch (error) {
    if (isFirestoreOfflineError(error)) {
      return { data: merged, offline: true };
    }
    handleFirestoreError(
      error,
      current.exists ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function resetCloudUpgrades(
  uid: string,
  localFallback: PlayerProgressSave
): Promise<{ data: PlayerProgressSave; offline: boolean }> {
  const path = `players/${uid}`;
  const zeroUpgrades: UpgradeLevelsSave = { ...ZERO_UPGRADE_LEVELS };
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      data: { ...localFallback, upgradeLevels: zeroUpgrades },
      offline: true,
    };
  }
  const docRef = doc(db, 'players', uid);
  const current = await loadCloudProgress(uid);
  if (current.offline) {
    return {
      data: { ...localFallback, upgradeLevels: zeroUpgrades },
      offline: true,
    };
  }

  const nextData: PlayerProgressSave = {
    unlockedChampions: current.exists
      ? current.data.unlockedChampions
      : sanitizeChampionList(localFallback.unlockedChampions),
    highScore: current.exists
      ? current.data.highScore
      : Math.max(0, Math.floor(localFallback.highScore)),
    vsWins: current.exists
      ? current.data.vsWins
      : Math.max(0, Math.floor(localFallback.vsWins)),
    upgradeLevels: zeroUpgrades,
  };

  try {
    if (!current.exists) {
      await setDoc(docRef, {
        ownerId: uid,
        unlockedChampions: nextData.unlockedChampions,
        highScore: nextData.highScore,
        vsWins: nextData.vsWins,
        upgradeLevels: zeroUpgrades,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(docRef, {
        upgradeLevels: zeroUpgrades,
        updatedAt: serverTimestamp(),
      });
    }
    return { data: nextData, offline: false };
  } catch (error) {
    if (isFirestoreOfflineError(error)) {
      return { data: nextData, offline: true };
    }
    handleFirestoreError(
      error,
      current.exists ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function resetCloudStoryProgress(
  uid: string,
  localFallback: PlayerProgressSave
): Promise<{ data: PlayerProgressSave; offline: boolean }> {
  const path = `players/${uid}`;
  const zeroUpgrades: UpgradeLevelsSave = { ...ZERO_UPGRADE_LEVELS };
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      data: {
        ...localFallback,
        unlockedChampions: [],
        upgradeLevels: zeroUpgrades,
      },
      offline: true,
    };
  }
  const docRef = doc(db, 'players', uid);
  const current = await loadCloudProgress(uid);
  if (current.offline) {
    return {
      data: {
        ...localFallback,
        unlockedChampions: [],
        upgradeLevels: zeroUpgrades,
      },
      offline: true,
    };
  }

  const nextData: PlayerProgressSave = {
    unlockedChampions: [],
    highScore: current.exists
      ? current.data.highScore
      : Math.max(0, Math.floor(localFallback.highScore)),
    vsWins: current.exists
      ? current.data.vsWins
      : Math.max(0, Math.floor(localFallback.vsWins)),
    upgradeLevels: zeroUpgrades,
  };

  try {
    if (!current.exists) {
      await setDoc(docRef, {
        ownerId: uid,
        unlockedChampions: [],
        highScore: nextData.highScore,
        vsWins: nextData.vsWins,
        upgradeLevels: zeroUpgrades,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(docRef, {
        unlockedChampions: [],
        upgradeLevels: zeroUpgrades,
        updatedAt: serverTimestamp(),
      });
    }
    return { data: nextData, offline: false };
  } catch (error) {
    if (isFirestoreOfflineError(error)) {
      return { data: nextData, offline: true };
    }
    handleFirestoreError(
      error,
      current.exists ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export function isCloudSaveAuthorized(user: User | null): boolean {
  return Boolean(user && user.emailVerified);
}

export async function signInWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const result = await signInWithPopup(
    auth,
    provider,
    browserPopupRedirectResolver
  );
  return result.user;
}

export async function signOutCloud(): Promise<void> {
  await signOut(auth);
}

export function subscribeToAuth(
  callback: (user: User | null) => void
): () => void {
  try {
    return onAuthStateChanged(
      auth,
      callback,
      (error) => {
        console.warn('Auth observer unavailable, falling back to local save:', error);
        callback(null);
      }
    );
  } catch (error) {
    console.warn('Auth initialization unavailable, falling back to local save:', error);
    callback(null);
    return () => {};
  }
}
