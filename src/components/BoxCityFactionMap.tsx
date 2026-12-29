import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Crown,
  Eye,
  EyeOff,
  Globe,
  Lock,
  Map as MapIcon,
  Maximize2,
  X,
} from 'lucide-react';
import boxCityFactionsMapUrl from '../assets/images/box_city_factions_map_1797787096125.jpg';
import {
  getChampionByRound,
  getDefeatedOpenChampionCount,
  getDefeatedPreChampCount,
  isRound8Unlocked,
  isStoryRoundLocked,
  LOCK_ENDGAME_CHAMPIONS,
} from '../game/champions';
import type { ChampionPaletteId } from '../game/types';
import { BOX_CITY_FACTIONS, type BoxCityFaction } from '../game/factions';
import { BoxCityGlobeWheel } from './BoxCityGlobeWheel';

export { BOX_CITY_FACTIONS, type BoxCityFaction };

interface InteractiveMapCanvasProps {
  selectedRound: number | null;
  hoveredRound: number | null;
  unlockedChampions: ChampionPaletteId[];
  showLabels: boolean;
  onSelectRound: (round: number) => void;
  onHoverRound: (round: number | null) => void;
  onQuickStartRound?: (round: number) => void;
  /** Larger label scale for the dedicated full-screen map view */
  fullScreen?: boolean;
  onRequestExpand?: () => void;
}

export const InteractiveMapCanvas: React.FC<InteractiveMapCanvasProps> = ({
  selectedRound,
  hoveredRound,
  unlockedChampions,
  showLabels,
  onSelectRound,
  onHoverRound,
  onQuickStartRound,
  fullScreen = false,
  onRequestExpand,
}) => {
  const [mapError, setMapError] = useState(false);
  const defeatedSet = new Set<string>(unlockedChampions);
  const defeatedOpenCount = getDefeatedOpenChampionCount(unlockedChampions);
  const defeatedPreChampCount = getDefeatedPreChampCount(unlockedChampions);
  const round8Unlocked = isRound8Unlocked(unlockedChampions);

  const getLockTooltip = (faction: BoxCityFaction): string => {
    if (faction.tier === 'greatest') {
      return `Locked — Clear all 7 faction gyms (${defeatedOpenCount}/7) to unlock ${faction.gymName}.`;
    }
    if (faction.tier === 'champ') {
      return round8Unlocked
        ? `Locked — Beat The Greatest at Louisville Coliseum to unlock ${faction.gymName}.`
        : `Locked — Clear all 7 faction gyms & The Greatest (${defeatedPreChampCount}/8) to unlock ${faction.gymName}.`;
    }
    return `${faction.gymName} · ${faction.district}`;
  };

  return (
    <div
      className={`relative w-full aspect-[4/3] overflow-hidden rounded-lg border-2 border-[#05070c] bg-[#090d18] shadow-[0_18px_46px_rgba(0,0,0,0.85)] ${
        fullScreen ? 'max-h-full max-w-full' : ''
      }`}
    >
      {!mapError ? (
        <img
          src={boxCityFactionsMapUrl}
          alt="Box City dark comic faction map showing all nine boxing gyms across the city"
          referrerPolicy="no-referrer"
          onError={() => setMapError(true)}
          className="w-full h-full object-cover select-none pointer-events-none"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-b from-[#0b1020] via-[#13192c] to-[#0a1622] flex items-center justify-center">
          <span className="font-pixel text-xs text-slate-400">BOX CITY MAP</span>
        </div>
      )}

      {/* Ultra-subtle edge vignette only (keeps center buildings bright and crisp) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_68%,rgba(3,5,10,0.52)_100%)]"
      />

      {/* Expand-to-full-screen action on inline map */}
      {onRequestExpand ? (
        <button
          type="button"
          onClick={onRequestExpand}
          title="Open Full-Screen Box City Map"
          className="absolute top-2.5 right-2.5 z-30 min-h-[36px] px-2.5 py-1.5 rounded-md bg-[#070a12]/80 hover:bg-amber-400 text-slate-100 hover:text-slate-950 border border-slate-600/80 hover:border-amber-200 font-arcade text-xs font-bold flex items-center gap-1.5 backdrop-blur-[2px] shadow-[0_4px_12px_rgba(0,0,0,0.65)] transition-colors cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5 shrink-0" />
          <span>Full City Map</span>
        </button>
      ) : null}

      {/* Minimalist, non-obstructive comic beacons positioned at each gym's street entrance */}
      {BOX_CITY_FACTIONS.map((faction) => {
        const isLocked = isStoryRoundLocked(faction.round, unlockedChampions);
        const isDefeated = defeatedSet.has(faction.champPalette);
        const isSelected = selectedRound === faction.round;
        const isHovered = hoveredRound === faction.round;
        const isApex = faction.tier !== 'street';
        const showThisLabel = showLabels || isSelected || isHovered;

        return (
          <button
            key={faction.champPalette}
            type="button"
            disabled={isLocked}
            aria-pressed={isSelected}
            aria-label={
              isLocked
                ? `${faction.gymName} (${faction.champName}) — Locked`
                : `${faction.gymName}, ${faction.district}, Champion ${faction.champName}${
                    isDefeated ? ', Cleared' : ''
                  }`
            }
            title={
              isLocked
                ? getLockTooltip(faction)
                : `${faction.gymName} · ${faction.district} · ${faction.champName}`
            }
            onClick={() => {
              if (!isLocked) onSelectRound(faction.round);
            }}
            onDoubleClick={() => {
              if (!isLocked && onQuickStartRound) {
                onSelectRound(faction.round);
                onQuickStartRound(faction.round);
              }
            }}
            onMouseEnter={() => onHoverRound(faction.round)}
            onMouseLeave={() =>
              onHoverRound(hoveredRound === faction.round ? null : hoveredRound)
            }
            onFocus={() => onHoverRound(faction.round)}
            onBlur={() =>
              onHoverRound(hoveredRound === faction.round ? null : hoveredRound)
            }
            style={{ left: `${faction.x}%`, top: `${faction.y}%` }}
            className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-sm transition-transform duration-150 ${
              isLocked
                ? 'cursor-not-allowed z-10'
                : isSelected
                ? 'cursor-pointer z-30 scale-110'
                : isHovered
                ? 'cursor-pointer z-25 scale-105'
                : 'cursor-pointer z-20 hover:scale-105'
            }`}
          >
            {/* Compact comic beacon — leaves 100% of the building facade unobstructed */}
            <span className="relative flex items-center justify-center">
              <span
                aria-hidden="true"
                className={`flex items-center justify-center rounded-full border-2 border-[#05070c] shadow-[0_2px_6px_rgba(0,0,0,0.95)] transition-colors ${
                  fullScreen ? 'w-5 h-5 sm:w-6 sm:h-6' : 'w-4 h-4 sm:w-5 sm:h-5'
                } ${
                  isLocked
                    ? 'bg-slate-800/95 text-slate-300'
                    : isSelected
                    ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-200/80'
                    : isDefeated
                    ? 'bg-emerald-400 text-slate-950'
                    : isApex
                    ? 'bg-yellow-300 text-slate-950'
                    : 'bg-amber-400/95 text-slate-950 group-hover:bg-white'
                }`}
              >
                {isLocked ? (
                  <Lock className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                ) : isDefeated ? (
                  <Check className="w-3 h-3 stroke-[3]" />
                ) : isApex ? (
                  <Crown className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#05070c]" />
                )}
              </span>
            </span>

            {/* Floating ink-outlined gym name — NO heavy dark box covering the city! */}
            {showThisLabel ? (
              <span
                className={`mt-0.5 px-1.5 py-[1px] rounded font-arcade font-bold whitespace-nowrap leading-tight transition-colors ${
                  fullScreen
                    ? 'text-[10.5px] sm:text-xs md:text-[13px]'
                    : 'text-[9.5px] sm:text-[11px]'
                } ${
                  isSelected
                    ? 'bg-amber-400 text-slate-950 shadow-[0_2px_0_#000]'
                    : isHovered
                    ? 'bg-[#070a12]/85 text-amber-200 shadow-[0_2px_0_#000]'
                    : isLocked
                    ? 'text-slate-300/90 [text-shadow:0_1.5px_0_#000,1px_1px_0_#000,-1px_-1px_0_#000,0_2px_6px_rgba(0,0,0,1)]'
                    : isDefeated
                    ? 'text-emerald-300 [text-shadow:0_1.5px_0_#000,1px_1px_0_#000,-1px_-1px_0_#000,0_2px_6px_rgba(0,0,0,1)]'
                    : isApex
                    ? 'text-yellow-200 [text-shadow:0_1.5px_0_#000,1px_1px_0_#000,-1px_-1px_0_#000,0_2px_6px_rgba(0,0,0,1)]'
                    : 'text-white [text-shadow:0_1.5px_0_#000,1px_1px_0_#000,-1px_-1px_0_#000,0_2px_6px_rgba(0,0,0,1)]'
                }`}
              >
                {fullScreen ? faction.gymName : faction.shortName}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
};

interface BoxCityFullMapModalProps {
  open: boolean;
  selectedRound: number | null;
  unlockedChampions: ChampionPaletteId[];
  onSelectRound: (round: number) => void;
  onEnterGym: (round: number) => void;
  onClose: () => void;
  actionLabelPrefix?: string;
}

/**
 * Dedicated full-screen dark comic Box City Factions Map view so players can
 * admire the entire illustrated city unobstructed, tour every neighborhood,
 * inspect each faction gym, and launch straight into their chosen bout.
 */
export const BoxCityFullMapModal: React.FC<BoxCityFullMapModalProps> = ({
  open,
  selectedRound,
  unlockedChampions,
  onSelectRound,
  onEnterGym,
  onClose,
  actionLabelPrefix = '',
}) => {
  const [hoveredRound, setHoveredRound] = useState<number | null>(null);
  const [showLabels, setShowLabels] = useState(true);
  const [viewMode, setViewMode] = useState<'globe' | 'map'>('globe');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const defeatedSet = new Set<string>(unlockedChampions);
  const defeatedOpenCount = getDefeatedOpenChampionCount(unlockedChampions);
  const defeatedPreChampCount = getDefeatedPreChampCount(unlockedChampions);
  const round8Unlocked = isRound8Unlocked(unlockedChampions);

  const inspectedRound = hoveredRound ?? selectedRound;
  const inspectedFaction =
    inspectedRound !== null
      ? BOX_CITY_FACTIONS.find((f) => f.round === inspectedRound) ?? null
      : null;
  const inspectedChamp =
    inspectedRound !== null ? getChampionByRound(inspectedRound) ?? null : null;
  const inspectedLocked =
    inspectedRound !== null
      ? isStoryRoundLocked(inspectedRound, unlockedChampions)
      : false;
  const inspectedDefeated = inspectedFaction
    ? defeatedSet.has(inspectedFaction.champPalette)
    : false;

  const selectedFaction =
    selectedRound !== null
      ? BOX_CITY_FACTIONS.find((f) => f.round === selectedRound) ?? null
      : null;
  const selectedLocked =
    selectedRound !== null
      ? isStoryRoundLocked(selectedRound, unlockedChampions)
      : false;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Box City Factions Globe & Map"
      className="fixed inset-0 z-50 flex flex-col bg-[#05070e] text-slate-100 overflow-hidden"
    >
      {/* Slim top navigation strip — never crowds the city artwork */}
      <header className="shrink-0 flex items-center justify-between gap-2 sm:gap-3 px-3 sm:px-5 py-2.5 border-b border-slate-800/80 bg-[#0b0e18]">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-2.5 sm:px-3 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-100 font-arcade text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Back</span>
          </button>
          <div className="min-w-0">
            <h2 className="font-pixel text-[10px] sm:text-xs text-amber-400 tracking-wide truncate">
              BOX CITY FACTIONS
            </h2>
            <div className="flex items-center gap-2 font-arcade text-[11px] sm:text-xs text-slate-400 leading-none mt-0.5 truncate">
              <span>9 Territory Gyms</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400 font-bold tabular-nums">
                {round8Unlocked
                  ? `${defeatedPreChampCount}/8 Cleared`
                  : `${defeatedOpenCount}/7 Cleared`}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Segmented Globe Wheel / Overhead City Map switcher */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#05070e] border border-slate-800">
            <button
              type="button"
              onClick={() => setViewMode('globe')}
              className={`min-h-[34px] px-2.5 rounded-md font-arcade text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                viewMode === 'globe'
                  ? 'bg-amber-400 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>Globe</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`min-h-[34px] px-2.5 rounded-md font-arcade text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                viewMode === 'map'
                  ? 'bg-amber-400 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Map</span>
            </button>
          </div>

          {viewMode === 'map' ? (
            <button
              type="button"
              onClick={() => setShowLabels((prev) => !prev)}
              aria-pressed={showLabels}
              className="min-h-[40px] px-2.5 sm:px-3 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-200 font-arcade text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
            >
              {showLabels ? (
                <>
                  <EyeOff className="w-4 h-4 shrink-0 text-amber-300" />
                  <span className="hidden sm:inline">Hide Names</span>
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 shrink-0 text-amber-300" />
                  <span className="hidden sm:inline">Show Names</span>
                </>
              )}
            </button>
          ) : null}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Box City View"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-200 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Center hero viewport: Rotating Curved Skyline Globe Wheel OR Overhead City Map */}
      <div className="flex-1 min-h-0 flex items-center justify-center p-2 sm:p-4 lg:p-5 overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#11192e_0%,#05070e_78%)]">
        {viewMode === 'globe' ? (
          <div className="w-full h-full max-w-[1260px]">
            <BoxCityGlobeWheel
              selectedRound={selectedRound}
              unlockedChampions={unlockedChampions}
              onSelectRound={onSelectRound}
              onEnterGym={(round) => {
                onSelectRound(round);
                onEnterGym(round);
              }}
              fullScreen
            />
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-full max-w-[min(1160px,calc((100dvh-215px)*4/3))]">
              <InteractiveMapCanvas
                selectedRound={selectedRound}
                hoveredRound={hoveredRound}
                unlockedChampions={unlockedChampions}
                showLabels={showLabels}
                onSelectRound={onSelectRound}
                onHoverRound={setHoveredRound}
                onQuickStartRound={(round) => {
                  onSelectRound(round);
                  onEnterGym(round);
                }}
                fullScreen
              />
            </div>
          </div>
        )}
      </div>

      {/* Clean bottom territory selector + selected faction dossier & primary CTA */}
      <footer className="shrink-0 border-t border-slate-800/90 bg-[#0b0e18] px-3 sm:px-5 py-2.5 space-y-2">
        {/* Single-line scrollable gym selector bar so every gym is effortless to tap on any screen */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
          {BOX_CITY_FACTIONS.map((faction) => {
            const isLocked = isStoryRoundLocked(faction.round, unlockedChampions);
            const isDefeated = defeatedSet.has(faction.champPalette);
            const isSelected = selectedRound === faction.round;
            const isApex = faction.tier !== 'street';
            return (
              <button
                key={`bar-${faction.champPalette}`}
                type="button"
                disabled={isLocked}
                onClick={() => {
                  if (!isLocked) onSelectRound(faction.round);
                }}
                onMouseEnter={() => setHoveredRound(faction.round)}
                onMouseLeave={() =>
                  setHoveredRound((cur) => (cur === faction.round ? null : cur))
                }
                className={`min-h-[36px] px-2.5 py-1 rounded-md border font-arcade text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors ${
                  isLocked
                    ? 'border-slate-800 bg-slate-950/80 text-slate-500 cursor-not-allowed'
                    : isSelected
                    ? 'border-amber-300 bg-amber-400 text-slate-950 cursor-pointer'
                    : isDefeated
                    ? 'border-emerald-500/50 bg-emerald-950/40 text-emerald-200 hover:border-emerald-400 cursor-pointer'
                    : isApex
                    ? 'border-yellow-500/50 bg-[#1a1408] text-yellow-200 hover:border-yellow-300 cursor-pointer'
                    : 'border-slate-700/80 bg-[#121728] text-slate-200 hover:border-amber-400/70 cursor-pointer'
                }`}
              >
                {isLocked ? (
                  <Lock className="w-3 h-3 shrink-0 text-amber-400/80" />
                ) : isDefeated ? (
                  <Check className="w-3 h-3 shrink-0" />
                ) : isApex ? (
                  <Crown className="w-3 h-3 shrink-0" />
                ) : null}
                <span>{faction.gymName}</span>
              </button>
            );
          })}
        </div>

        {/* Selected faction details + action button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="min-w-0">
            {inspectedFaction && inspectedChamp ? (
              <>
                <div className="flex items-center gap-2 font-arcade text-sm sm:text-base font-bold text-white leading-tight truncate">
                  <span>{inspectedFaction.gymName}</span>
                  <span className="text-slate-500 font-normal" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-amber-300 truncate">
                    {inspectedFaction.champName}
                  </span>
                  <span className="text-slate-500 font-normal hidden sm:inline" aria-hidden="true">
                    ·
                  </span>
                  <span
                    className={`hidden sm:inline text-xs font-bold ${
                      inspectedLocked
                        ? 'text-amber-400'
                        : inspectedDefeated
                        ? 'text-emerald-400'
                        : inspectedFaction.tier !== 'street'
                        ? 'text-yellow-300'
                        : 'text-slate-300'
                    }`}
                  >
                    {inspectedLocked
                      ? 'Locked'
                      : inspectedDefeated
                      ? 'Cleared'
                      : inspectedFaction.tier === 'champ'
                      ? 'Final Faction'
                      : inspectedFaction.tier === 'greatest'
                      ? 'Apex Faction'
                      : 'Open Territory'}
                  </span>
                </div>
                <p className="font-arcade text-xs text-slate-400 mt-0.5 truncate">
                  {inspectedFaction.district} · {inspectedChamp.tagline}
                  {LOCK_ENDGAME_CHAMPIONS && inspectedLocked
                    ? inspectedFaction.tier === 'greatest'
                      ? ` · Clear all 7 open gyms (${defeatedOpenCount}/7)`
                      : ` · Clear all 7 gyms & The Greatest (${defeatedPreChampCount}/8)`
                    : ''}
                </p>
              </>
            ) : (
              <p className="font-arcade text-xs sm:text-sm text-slate-300">
                Tap any neighborhood gym on the Box City map or bar above to choose your next fight.
              </p>
            )}
          </div>

          <button
            type="button"
            disabled={selectedFaction === null || selectedLocked}
            onClick={() => {
              if (selectedFaction && !selectedLocked) {
                onEnterGym(selectedFaction.round);
              }
            }}
            className={`shrink-0 min-h-[46px] px-5 rounded-lg font-pixel text-[10px] sm:text-xs tracking-wide whitespace-nowrap transition-all ${
              selectedFaction && !selectedLocked
                ? 'bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-slate-950 shadow-lg shadow-amber-500/20 cursor-pointer'
                : 'bg-slate-800 border border-slate-700 text-slate-400 cursor-not-allowed'
            }`}
          >
            {selectedFaction && !selectedLocked
              ? `${actionLabelPrefix ? `${actionLabelPrefix} ` : ''}${selectedFaction.gymName.toUpperCase()}`
              : 'SELECT A GYM'}
          </button>
        </div>
      </footer>
    </div>
  );
};

interface BoxCityFactionMapProps {
  selectedRound: number | null;
  unlockedChampions: ChampionPaletteId[];
  onSelectRound: (round: number) => void;
  onQuickStartRound?: (round: number) => void;
  /** Compact variant for post-victory modal */
  compact?: boolean;
  /** Show top caption strip inside the map frame */
  showHeader?: boolean;
  /** Optional handler to open the dedicated full-screen map view */
  onOpenFullMap?: () => void;
}

export const BoxCityFactionMap: React.FC<BoxCityFactionMapProps> = ({
  selectedRound,
  unlockedChampions,
  onSelectRound,
  onQuickStartRound,
  compact = false,
  showHeader = true,
  onOpenFullMap,
}) => {
  const [hoveredRound, setHoveredRound] = useState<number | null>(null);
  const [showLabels, setShowLabels] = useState(true);
  const [viewMode, setViewMode] = useState<'globe' | 'map'>('globe');

  const defeatedSet = new Set<string>(unlockedChampions);
  const defeatedOpenCount = getDefeatedOpenChampionCount(unlockedChampions);
  const defeatedPreChampCount = getDefeatedPreChampCount(unlockedChampions);
  const round8Unlocked = isRound8Unlocked(unlockedChampions);

  const inspectedRound = hoveredRound ?? selectedRound;
  const inspectedFaction =
    inspectedRound !== null
      ? BOX_CITY_FACTIONS.find((f) => f.round === inspectedRound) ?? null
      : null;
  const inspectedChamp =
    inspectedRound !== null ? getChampionByRound(inspectedRound) ?? null : null;
  const inspectedLocked =
    inspectedRound !== null
      ? isStoryRoundLocked(inspectedRound, unlockedChampions)
      : false;
  const inspectedDefeated = inspectedFaction
    ? defeatedSet.has(inspectedFaction.champPalette)
    : false;

  return (
    <div className="w-full flex flex-col gap-2">
      {showHeader ? (
        <div className="flex items-end justify-between gap-3 px-0.5">
          <div className="min-w-0">
            <h2 className="font-pixel text-[11px] sm:text-xs text-amber-400 tracking-wide">
              BOX CITY FACTIONS
            </h2>
            <p className="font-arcade text-xs text-slate-300 mt-0.5 leading-snug">
              {viewMode === 'globe'
                ? 'Spin the dark comic skyline globe to magnify and enter any faction gym.'
                : 'Pick a gym across town or switch back to the rotating city globe.'}
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-2">
            <div className="flex items-center gap-0.5 p-0.5 rounded-md bg-[#0b0e18] border border-slate-800">
              <button
                type="button"
                onClick={() => setViewMode('globe')}
                className={`px-2 py-1 rounded font-arcade text-xs font-bold flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors ${
                  viewMode === 'globe'
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Globe className="w-3.5 h-3.5 shrink-0" />
                <span>Globe</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`px-2 py-1 rounded font-arcade text-xs font-bold flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors ${
                  viewMode === 'map'
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5 shrink-0" />
                <span>Map</span>
              </button>
            </div>
            {viewMode === 'map' ? (
              <button
                type="button"
                onClick={() => setShowLabels((prev) => !prev)}
                className="font-arcade text-xs text-slate-300 hover:text-amber-300 font-bold flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors"
              >
                {showLabels ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Hide</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>Names</span>
                  </>
                )}
              </button>
            ) : null}
            <span className="font-arcade text-xs text-emerald-400 font-bold tabular-nums whitespace-nowrap">
              {round8Unlocked
                ? `${defeatedPreChampCount}/8 Cleared`
                : `${defeatedOpenCount}/7 Cleared`}
            </span>
          </div>
        </div>
      ) : null}

      {viewMode === 'globe' ? (
        <BoxCityGlobeWheel
          selectedRound={selectedRound}
          unlockedChampions={unlockedChampions}
          onSelectRound={onSelectRound}
          onEnterGym={onQuickStartRound}
          onRequestExpand={onOpenFullMap}
          compact={compact}
        />
      ) : (
        <>
          <div className={compact ? 'max-h-[46dvh] flex justify-center' : ''}>
            <div className={compact ? 'w-full max-w-[540px]' : 'w-full'}>
              <InteractiveMapCanvas
                selectedRound={selectedRound}
                hoveredRound={hoveredRound}
                unlockedChampions={unlockedChampions}
                showLabels={showLabels}
                onSelectRound={onSelectRound}
                onHoverRound={setHoveredRound}
                onQuickStartRound={onQuickStartRound}
                onRequestExpand={onOpenFullMap}
              />
            </div>
          </div>

          {/* Selected / hovered faction dossier line for Map mode */}
          <div className="flex items-center justify-between gap-3 px-2.5 py-2 rounded-md bg-[#0b0e18] border border-slate-800">
            {inspectedFaction && inspectedChamp ? (
              <>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-arcade font-bold text-white leading-tight truncate">
                    <span>{inspectedFaction.gymName}</span>
                    <span className="text-slate-500 font-normal" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-amber-300 truncate">
                      {inspectedFaction.champName}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-arcade text-slate-400 leading-snug mt-0.5 truncate">
                    <span>{inspectedFaction.district}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{inspectedChamp.tagline}</span>
                  </div>
                </div>
                <div className="shrink-0 font-arcade text-xs font-bold whitespace-nowrap">
                  {inspectedLocked ? (
                    <span className="text-amber-400 flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5" />
                      <span>Locked</span>
                    </span>
                  ) : inspectedDefeated ? (
                    <span className="text-emerald-400 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      <span>Cleared</span>
                    </span>
                  ) : inspectedFaction.tier === 'champ' ? (
                    <span className="text-yellow-300">Final Faction</span>
                  ) : inspectedFaction.tier === 'greatest' ? (
                    <span className="text-yellow-300">Apex Faction</span>
                  ) : (
                    <span className="text-slate-300">Open</span>
                  )}
                </div>
              </>
            ) : (
              <p className="font-arcade text-xs text-slate-400">
                Select a faction gym on the Box City map to inspect its territory.
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
};
