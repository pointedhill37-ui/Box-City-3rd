import type { ChampionPaletteId } from './types';

export interface BoxCityFaction {
  round: number;
  gymName: string;
  shortName: string;
  district: string;
  champName: string;
  champPalette: ChampionPaletteId;
  tier: 'street' | 'greatest' | 'champ';
  /** Percentage position at the base/entrance curb of each landmark on the overhead city map */
  x: number;
  y: number;
  accentHex: string;
}

export const BOX_CITY_FACTIONS: BoxCityFaction[] = [
  {
    round: 1,
    gymName: "Smoke's Gym",
    shortName: "Smoke's",
    district: 'Southside Alley',
    champName: 'Smoke',
    champPalette: 'champ_joe',
    tier: 'street',
    x: 53,
    y: 91,
    accentHex: '#f59e0b',
  },
  {
    round: 2,
    gymName: 'Stone Hands Gym',
    shortName: 'Stone Hands',
    district: 'Dockside Block',
    champName: 'Stone Hands',
    champPalette: 'champ_stone',
    tier: 'street',
    x: 24,
    y: 88,
    accentHex: '#38bdf8',
  },
  {
    round: 3,
    gymName: "Hitman's Gym",
    shortName: "Hitman's",
    district: 'Midtown Corridor',
    champName: 'Hitman',
    champPalette: 'champ_hitman',
    tier: 'street',
    x: 31,
    y: 66,
    accentHex: '#cbd5e1',
  },
  {
    round: 4,
    gymName: 'Pop-Man Gym',
    shortName: 'Pop-Man',
    district: 'Asian Market',
    champName: 'Pop-Man',
    champPalette: 'champ_pacman',
    tier: 'street',
    x: 52,
    y: 61,
    accentHex: '#fb7185',
  },
  {
    round: 5,
    gymName: 'Club Sweet Science',
    shortName: 'Club Sweet Science',
    district: 'Velvet Avenue',
    champName: 'Sweet Science',
    champPalette: 'champ_sugar',
    tier: 'street',
    x: 84,
    y: 91,
    accentHex: '#fb7185',
  },
  {
    round: 6,
    gymName: 'Midway Carnival',
    shortName: 'Carnival',
    district: 'Big-Top Grounds',
    champName: 'Gypsy King',
    champPalette: 'champ_gypsy',
    tier: 'street',
    x: 83,
    y: 62,
    accentHex: '#facc15',
  },
  {
    round: 7,
    gymName: "Big G's Backyard",
    shortName: "Big G's",
    district: 'Westside Estate',
    champName: 'Big G',
    champPalette: 'street_red',
    tier: 'street',
    x: 25,
    y: 40,
    accentHex: '#f87171',
  },
  {
    round: 8,
    gymName: 'Louisville Coliseum',
    shortName: 'Coliseum',
    district: 'Uptown Heights',
    champName: 'The Greatest',
    champPalette: 'champ_greatest',
    tier: 'greatest',
    x: 55,
    y: 35,
    accentHex: '#fde047',
  },
  {
    round: 9,
    gymName: 'Champ Penthouse',
    shortName: 'Penthouse',
    district: 'Skyline Peak',
    champName: 'The Champ',
    champPalette: 'champ_champ',
    tier: 'champ',
    x: 82,
    y: 38,
    accentHex: '#fbbf24',
  },
];
