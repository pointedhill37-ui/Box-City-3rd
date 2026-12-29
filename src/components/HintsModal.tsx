import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  Eye,
  EyeOff,
  FileDown,
  Layers,
  Lightbulb,
  Lock,
  Shield,
  X,
} from 'lucide-react';
import {
  CHAMPION_ROSTER,
  getDefeatedOpenChampionCount,
  isRound8Unlocked,
  isRound9Unlocked,
} from '../game/champions';
import {
  CHAMPION_WEAKNESS_MAP,
  getSuperPunchByChampion,
  getSuperPunchSpec,
} from '../game/superPunches';
import { ChampionPaletteId } from '../game/types';
import { FighterInfoSheetModal } from './FighterInfoSheetModal';
import { UnderdogMoveSheetModal } from './UnderdogMoveSheetModal';

interface HintsModalProps {
  open: boolean;
  onClose: () => void;
  unlockedChampions: ChampionPaletteId[];
}

interface WeaknessChainEntry {
  step: number;
  championPalette: ChampionPaletteId;
  whyItWorks: string;
}

// Open 7 Champions weakness order — every row displays THAT Champion's own weakness
// directly from CHAMPION_WEAKNESS_MAP plus the Special Punch you earn by beating them.
// Big G is the ONLY Champion with NO Super Punch weakness — break his Iron Guard with 2 Uppercuts!
const MAIN_WEAKNESS_CHAIN: WeaknessChainEntry[] = [
  {
    step: 1,
    championPalette: 'street_red',
    whyItWorks:
      'NO Super Punch weakness — every Special Punch bounces off his Iron Guard! Land 2 Uppercuts (K / X) to break his defense open, then smash him with a Super Punch.',
  },
  {
    step: 2,
    championPalette: 'champ_stone',
    whyItWorks:
      'Big G Slam’s heavy overhead club smashes straight through Stone Hands’ tight high stone shell.',
  },
  {
    step: 3,
    championPalette: 'champ_joe',
    whyItWorks:
      'Stone Combo’s sliding rising fiery uppercut catches Smoke right out of his low bob-and-weave and 3-hit special.',
  },
  {
    step: 4,
    championPalette: 'champ_hitman',
    whyItWorks:
      'Smoke 3-Hit ducks straight under Hit-Man’s long sniper jabs and punishes his shell.',
  },
  {
    step: 5,
    championPalette: 'champ_pacman',
    whyItWorks:
      'Hitman Rip snipes Pop-Man right out of his high-speed outside rush.',
  },
  {
    step: 6,
    championPalette: 'champ_sugar',
    whyItWorks:
      'Punch Pop’s rapid multi-fist flurry overwhelms Sweet Science’s single-slip timing.',
  },
  {
    step: 7,
    championPalette: 'champ_gypsy',
    whyItWorks:
      'Sweet Cross’s lightning 3-fist burst catches Gypsy King before he can slide back.',
  },
];

const ENDGAME_WEAKNESS_ENTRIES: Array<{
  championPalette: ChampionPaletteId;
  unlockRequirement: string;
  whyItWorks: string;
}> = [
  {
    championPalette: 'champ_greatest',
    unlockRequirement: 'Defeat all 7 open Champions',
    whyItWorks:
      'Smoke 3-Hit shuts down The Greatest’s Foot Shuffle and stops him from floating away.',
  },
  {
    championPalette: 'champ_champ',
    unlockRequirement: 'Defeat all 7 open Champions and The Greatest',
    whyItWorks:
      'Bee Sting’s blistering 5-hit flurry cracks The Champ’s iron chin and guard.',
  },
];

export const HintsModal: React.FC<HintsModalProps> = ({
  open,
  onClose,
  unlockedChampions,
}) => {
  const [revealed, setRevealed] = useState(false);
  const [activeTab, setActiveTab] = useState<'weakness' | 'sheets' | 'tactics'>(
    'weakness'
  );
  const [fighterSheetsOpen, setFighterSheetsOpen] = useState(false);
  const [underdogSheetOpen, setUnderdogSheetOpen] = useState(false);

  // Reset back to the Spoiler Alert gate whenever the modal closes so players never get spoiled by mistake
  useEffect(() => {
    if (!open) {
      setRevealed(false);
      setFighterSheetsOpen(false);
      setUnderdogSheetOpen(false);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !fighterSheetsOpen && !underdogSheetOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, fighterSheetsOpen, underdogSheetOpen, onClose]);

  if (!open) return null;

  const defeatedSet = new Set<string>(unlockedChampions);
  const defeatedOpenCount = getDefeatedOpenChampionCount(unlockedChampions);
  const greatestUnlocked = isRound8Unlocked(unlockedChampions);
  const champUnlocked = isRound9Unlocked(unlockedChampions);

  const getChampName = (palette: ChampionPaletteId) =>
    CHAMPION_ROSTER.find((c) => c.palette === palette)?.name ?? palette;

  const getChampArena = (palette: ChampionPaletteId) =>
    CHAMPION_ROSTER.find((c) => c.palette === palette)?.arenaTitle ?? '';

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Hints and Strategy Guide"
        onClick={onClose}
      >
        <div
          className="w-full max-w-3xl max-h-[90dvh] bg-[#0d1220] border border-amber-500/60 rounded-xl shadow-2xl flex flex-col overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 bg-[#12182b] border-b border-slate-800 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <Lightbulb className="w-5 h-5 text-amber-400 shrink-0" />
              <div className="min-w-0">
                <h2 className="font-pixel text-xs sm:text-sm text-amber-400 truncate">
                  {revealed ? 'HINTS & STRATEGY SHEETS' : 'SPOILER ALERT · HINTS'}
                </h2>
                <p className="font-arcade text-xs text-slate-400 truncate">
                  {revealed
                    ? 'Special Punch weakness chain, fighter move sheets & printable guides'
                    : 'Optional guide — reveals boss order, weaknesses & all fighter sheets'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {revealed ? (
                <button
                  type="button"
                  onClick={() => setRevealed(false)}
                  className="min-h-[38px] px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-arcade text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
                >
                  <EyeOff className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">Hide Spoilers</span>
                </button>
              ) : null}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Hints"
                className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {!revealed ? (
            /* Spoiler Alert Gate */
            <div className="p-5 sm:p-8 flex flex-col items-center text-center overflow-y-auto">
              <div className="w-14 h-14 rounded-xl bg-amber-500/15 border border-amber-400/50 flex items-center justify-center mb-4">
                <AlertTriangle className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="font-pixel text-sm sm:text-base text-amber-400 tracking-wide">
                SPOILER ALERT
              </h3>
              <p className="font-arcade text-sm sm:text-base text-slate-100 font-bold mt-3 max-w-lg leading-relaxed">
                Knowing this will make the game significantly easier.
              </p>
              <p className="font-arcade text-xs sm:text-sm text-slate-300 mt-2.5 max-w-lg leading-relaxed">
                Inside Hints you will find the full Special Punch weakness order, which
                Champion counters which fighter, and every Champion, Sub-Boss, and Under
                Dog move sheet. Part of the challenge is discovering the matchup order
                yourself — but if you want to know, you can reveal everything below.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 w-full max-w-md">
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="flex-1 min-h-[46px] px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-pixel text-[11px] sm:text-xs flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer transition-colors"
                >
                  <Eye className="w-4 h-4 shrink-0" />
                  <span>REVEAL HINTS</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 min-h-[46px] px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-arcade text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors"
                >
                  Keep It a Surprise
                </button>
              </div>
            </div>
          ) : (
            /* Revealed Hints & Sheets Content */
            <>
              {/* Segmented Tab Controls */}
              <div className="px-4 sm:px-5 pt-3 pb-2.5 bg-[#0f1628] border-b border-slate-800 shrink-0">
                <div className="grid grid-cols-3 gap-1.5 bg-[#090d18] p-1 rounded-lg border border-slate-800">
                  <button
                    type="button"
                    onClick={() => setActiveTab('weakness')}
                    className={`min-h-[40px] px-2.5 rounded-md font-arcade text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      activeTab === 'weakness'
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                    }`}
                  >
                    Weakness Order
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('sheets')}
                    className={`min-h-[40px] px-2.5 rounded-md font-arcade text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      activeTab === 'sheets'
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                    }`}
                  >
                    All Fighter Sheets
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('tactics')}
                    className={`min-h-[40px] px-2.5 rounded-md font-arcade text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      activeTab === 'tactics'
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                    }`}
                  >
                    Combat Tips
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
                {activeTab === 'weakness' && (
                  <>
                    {/* 7-Champion Weakness Loop */}
                    <section>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                        <h3 className="font-pixel text-[11px] sm:text-xs text-amber-400">
                          7-CHAMPION SPECIAL PUNCH CHAIN
                        </h3>
                        <span className="font-arcade text-xs text-slate-400 tabular-nums">
                          {defeatedOpenCount}/7 Open Champions Beaten
                        </span>
                      </div>
                      <p className="font-arcade text-xs sm:text-sm text-slate-300 mb-3 leading-relaxed">
                        Each row shows <strong className="text-white">that Champion’s weakness</strong>{' '}
                        and the Special Punch you earn by beating them.{' '}
                        <strong className="text-amber-300">Big G</strong> is the only
                        Champion with no Super Punch weakness — beat him first with{' '}
                        <strong className="text-white">2 Uppercuts</strong> to earn{' '}
                        <strong className="text-white">Big G Slam</strong>, then follow
                        1 through 7 straight down the chain.
                      </p>

                      <div className="divide-y divide-slate-800/90 border border-slate-800 rounded-lg bg-[#111728] overflow-hidden">
                        {MAIN_WEAKNESS_CHAIN.map((entry) => {
                          const weaknessId =
                            CHAMPION_WEAKNESS_MAP[entry.championPalette];
                          const weaknessSpec = weaknessId
                            ? getSuperPunchSpec(weaknessId)
                            : null;
                          const weaknessOwner = weaknessSpec?.unlockChampion ?? null;
                          const earnedPunch = getSuperPunchByChampion(
                            entry.championPalette
                          );
                          const isBeaten = defeatedSet.has(entry.championPalette);
                          return (
                            <div
                              key={entry.championPalette}
                              className="p-3 sm:p-3.5 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3"
                            >
                              <div className="flex items-center gap-2.5 min-w-0 sm:w-[215px] shrink-0">
                                <span className="font-pixel text-[10px] text-amber-400 w-5 shrink-0 tabular-nums">
                                  0{entry.step}
                                </span>
                                <img
                                  src={`/assets/sprites/heads/${entry.championPalette}.png?v=2`}
                                  alt={getChampName(entry.championPalette)}
                                  className="w-9 h-9 object-contain shrink-0 [image-rendering:pixelated]"
                                />
                                <div className="min-w-0">
                                  <div className="font-arcade text-xs sm:text-sm font-bold text-white truncate">
                                    {getChampName(entry.championPalette)}
                                  </div>
                                  <div className="font-arcade text-[11px] text-slate-400 truncate">
                                    {isBeaten ? (
                                      <span className="text-emerald-400 font-bold">
                                        Beaten · Punch Unlocked
                                      </span>
                                    ) : (
                                      getChampArena(entry.championPalette)
                                    )}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 flex-1 min-w-0">
                                <ArrowRight className="w-4 h-4 text-slate-500 shrink-0 hidden sm:block" />
                                <div className="min-w-0 flex-1">
                                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-arcade text-xs">
                                    <span className="text-slate-400">Weak to:</span>
                                    {weaknessSpec ? (
                                      <span
                                        className="font-bold"
                                        style={{
                                          color: weaknessSpec.accentHex,
                                        }}
                                      >
                                        {weaknessSpec.name}
                                      </span>
                                    ) : (
                                      <span className="font-bold text-amber-300">
                                        NONE (2 Uppercuts Break Guard)
                                      </span>
                                    )}
                                    {earnedPunch ? (
                                      <>
                                        <span className="text-slate-500">·</span>
                                        <span className="text-slate-300">
                                          Rewards{' '}
                                          <strong
                                            style={{
                                              color: earnedPunch.accentHex,
                                            }}
                                          >
                                            {earnedPunch.name}
                                          </strong>
                                        </span>
                                      </>
                                    ) : null}
                                  </div>
                                  <p className="font-arcade text-xs text-slate-400 mt-0.5 leading-snug">
                                    {entry.whyItWorks}
                                  </p>
                                </div>
                                {weaknessOwner ? (
                                  <img
                                    src={`/assets/sprites/heads/${weaknessOwner}.png?v=2`}
                                    alt={getChampName(weaknessOwner)}
                                    title={`Earned from ${getChampName(weaknessOwner)}`}
                                    className="w-8 h-8 object-contain shrink-0 [image-rendering:pixelated] opacity-90"
                                  />
                                ) : null}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </section>

                    {/* Locked Endgame Legends */}
                    <section>
                      <h3 className="font-pixel text-[11px] sm:text-xs text-amber-400 mb-2.5">
                        LOCKED ENDGAME CHAMPIONS
                      </h3>
                      <div className="divide-y divide-slate-800/90 border border-amber-500/35 rounded-lg bg-[#141726] overflow-hidden">
                        {ENDGAME_WEAKNESS_ENTRIES.map((endgame) => {
                          const weaknessId =
                            CHAMPION_WEAKNESS_MAP[endgame.championPalette];
                          const weaknessSpec = weaknessId
                            ? getSuperPunchSpec(weaknessId)
                            : null;
                          const rewardSpec = getSuperPunchByChampion(
                            endgame.championPalette
                          );
                          const isUnlocked =
                            endgame.championPalette === 'champ_greatest'
                              ? greatestUnlocked
                              : champUnlocked;
                          const isBeaten = defeatedSet.has(endgame.championPalette);
                          return (
                            <div
                              key={endgame.championPalette}
                              className="p-3 sm:p-3.5 flex flex-col sm:flex-row sm:items-center gap-3"
                            >
                              <div className="flex items-center gap-2.5 sm:w-[215px] shrink-0">
                                <img
                                  src={`/assets/sprites/heads/${endgame.championPalette}.png?v=2`}
                                  alt={getChampName(endgame.championPalette)}
                                  className={`w-10 h-10 object-contain shrink-0 [image-rendering:pixelated] ${
                                    !isUnlocked ? 'grayscale opacity-70' : ''
                                  }`}
                                />
                                <div className="min-w-0">
                                  <div className="font-arcade text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                                    <span className="truncate">
                                      {getChampName(endgame.championPalette)}
                                    </span>
                                    {isBeaten ? (
                                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                    ) : !isUnlocked ? (
                                      <Lock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                                    ) : null}
                                  </div>
                                  <div className="font-arcade text-[11px] text-amber-300/90">
                                    {isBeaten
                                      ? 'Defeated'
                                      : isUnlocked
                                      ? 'Unlocked Now'
                                      : endgame.unlockRequirement}
                                  </div>
                                </div>
                              </div>

                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-arcade text-xs">
                                  <span className="text-slate-400">Weak to:</span>
                                  <span
                                    className="font-bold"
                                    style={{
                                      color: weaknessSpec?.accentHex ?? '#facc15',
                                    }}
                                  >
                                    {weaknessSpec?.name ?? 'NONE'}
                                  </span>
                                  {rewardSpec ? (
                                    <>
                                      <span className="text-slate-500">·</span>
                                      <span className="text-slate-300">
                                        Rewards{' '}
                                        <strong className="text-amber-300">
                                          {rewardSpec.name}
                                        </strong>
                                      </span>
                                    </>
                                  ) : null}
                                </div>
                                <p className="font-arcade text-xs text-slate-400 mt-0.5 leading-snug">
                                  {endgame.whyItWorks}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  </>
                )}

                {activeTab === 'sheets' && (
                  <section className="space-y-3">
                    <p className="font-arcade text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Inspect every Champion, Sub-Boss, and Under Dog punch sprite frame
                      sheet, or download the complete printable guides.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setFighterSheetsOpen(true)}
                        className="p-4 rounded-lg bg-[#121a30] hover:bg-[#17213d] border border-slate-700 hover:border-amber-400/70 text-left transition-colors cursor-pointer flex flex-col gap-1.5"
                      >
                        <div className="flex items-center gap-2 text-amber-400 font-pixel text-[11px]">
                          <BookOpen className="w-4 h-4 shrink-0" />
                          <span>FIGHTER MOVE SHEETS</span>
                        </div>
                        <p className="font-arcade text-xs text-slate-300 leading-snug">
                          Full animated punch sprite frame sheets, attack ranges, and
                          counters for all 9 Champions and 7 Sub-Bosses.
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setUnderdogSheetOpen(true)}
                        className="p-4 rounded-lg bg-[#121a30] hover:bg-[#17213d] border border-slate-700 hover:border-amber-400/70 text-left transition-colors cursor-pointer flex flex-col gap-1.5"
                      >
                        <div className="flex items-center gap-2 text-sky-400 font-pixel text-[11px]">
                          <Layers className="w-4 h-4 shrink-0" />
                          <span>UNDER DOG MOVE SHEET</span>
                        </div>
                        <p className="font-arcade text-xs text-slate-300 leading-snug">
                          Complete breakdown of Under Dog’s jabs, hooks, uppercuts,
                          parries, slips, and all Special Punches.
                        </p>
                      </button>

                      <a
                        href="/box-city-weakness-guide.pdf"
                        download="Box-City-Weakness-Guide.pdf"
                        className="p-4 rounded-lg bg-[#121a30] hover:bg-[#17213d] border border-slate-700 hover:border-amber-400/70 text-left transition-colors flex flex-col gap-1.5"
                      >
                        <div className="flex items-center gap-2 text-emerald-400 font-pixel text-[11px]">
                          <FileDown className="w-4 h-4 shrink-0" />
                          <span>WEAKNESS GUIDE PDF</span>
                        </div>
                        <p className="font-arcade text-xs text-slate-300 leading-snug">
                          Download the full printable Champion Weakness &amp; Combat
                          Tuning reference sheet.
                        </p>
                      </a>

                      <a
                        href="/box-city-sprite-checklist.pdf"
                        download="Box-City-Sprite-And-Polish-Checklist.pdf"
                        className="p-4 rounded-lg bg-[#121a30] hover:bg-[#17213d] border border-slate-700 hover:border-amber-400/70 text-left transition-colors flex flex-col gap-1.5"
                      >
                        <div className="flex items-center gap-2 text-amber-300 font-pixel text-[11px]">
                          <FileDown className="w-4 h-4 shrink-0" />
                          <span>SPRITE CHECKLIST PDF</span>
                        </div>
                        <p className="font-arcade text-xs text-slate-300 leading-snug">
                          Download the Box City fighter sprite, arena, and polish
                          reference checklist.
                        </p>
                      </a>
                    </div>
                  </section>
                )}

                {activeTab === 'tactics' && (
                  <section className="space-y-3 font-arcade text-xs sm:text-sm text-slate-300">
                    <div className="p-3.5 rounded-lg bg-[#111728] border border-slate-800 space-y-1.5">
                      <div className="flex items-center gap-2 text-amber-400 font-pixel text-[10px]">
                        <Shield className="w-4 h-4 shrink-0" />
                        <span>HOW BOSS WEAKNESSES WORK</span>
                      </div>
                      <p className="leading-relaxed">
                        Landing a Champion’s Weakness Special Punch cuts straight
                        through their guard and slips, deals heavy bonus damage, and
                        opens them up for knockdowns. Press <strong className="text-white">Q</strong>{' '}
                        or <strong className="text-white">Tab</strong> (or tap the{' '}
                        <strong className="text-white">PUNCHES</strong> button on touch)
                        at any time to swap between unlocked Special Punches.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-[#111728] border border-slate-800 space-y-1.5">
                      <div className="text-amber-400 font-pixel text-[10px]">
                        BREAKING BIG G’S IRON GUARD (NO SUPER WEAKNESS)
                      </div>
                      <p className="leading-relaxed">
                        <strong className="text-white">Big G</strong> is the ONLY
                        Champion with no Super Punch weakness — every Special Punch
                        bounces straight off his Iron Guard. Hit him with{' '}
                        <strong className="text-white">2 Uppercuts (K / X)</strong> to
                        crack his defense wide open, then unleash a Super Punch or
                        power follow-up while his guard is broken.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-[#111728] border border-slate-800 space-y-1.5">
                      <div className="text-amber-400 font-pixel text-[10px]">
                        UNLOCKING THE GREATEST &amp; THE CHAMP
                      </div>
                      <p className="leading-relaxed">
                        Beat all <strong className="text-white">7 open Champions</strong>{' '}
                        in any order to unlock <strong className="text-white">The Greatest</strong>.
                        Beat The Greatest to earn <strong className="text-white">Bee Sting</strong>{' '}
                        and unlock the final showdown against{' '}
                        <strong className="text-white">White Tiger &amp; The Champ</strong>.
                      </p>
                    </div>
                  </section>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {fighterSheetsOpen && (
        <FighterInfoSheetModal
          open={fighterSheetsOpen}
          onClose={() => setFighterSheetsOpen(false)}
        />
      )}
      {underdogSheetOpen && (
        <UnderdogMoveSheetModal
          open={underdogSheetOpen}
          onClose={() => setUnderdogSheetOpen(false)}
        />
      )}
    </>
  );
};
