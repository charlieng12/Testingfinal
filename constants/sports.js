import { colors } from '../theme';

// SPORTS LIST

/**
 * Supported sports with metadata
 */
export const SPORTS = [
  {
    id: 'nba',
    name: 'NBA',
    fullName: 'National Basketball Association',
    icon: 'basketball',
    emoji: '🏀',
    color: colors.sports.nba,
    season: 'Oct - Jun',
    active: true,
  },
  {
    id: 'nfl',
    name: 'NFL',
    fullName: 'National Football League',
    icon: 'american-football',
    emoji: '🏈',
    color: colors.sports.nfl,
    season: 'Sep - Feb',
    active: true,
  },
  {
    id: 'mlb',
    name: 'MLB',
    fullName: 'Major League Baseball',
    icon: 'baseball',
    emoji: '⚾',
    color: colors.sports.mlb,
    season: 'Mar - Oct',
    active: true,
  },
  {
    id: 'nhl',
    name: 'NHL',
    fullName: 'National Hockey League',
    icon: 'hockey-puck',
    emoji: '🏒',
    color: colors.sports.nhl,
    season: 'Oct - Jun',
    active: true,
  },
];


// SPORT IDs (Quick Access)

export const SPORT_IDS = {
  NBA: 'nba',
  NFL: 'nfl',
  MLB: 'mlb',
  NHL: 'nhl',
};


// PROP TYPES BY SPORT


/**
 * Available prop types for each sport
 */
export const PROP_TYPES = {
  nba: [
    { id: 'pts', label: 'Points', shortLabel: 'PTS', icon: 'basketball' },
    { id: 'reb', label: 'Rebounds', shortLabel: 'REB', icon: 'resize' },
    { id: 'ast', label: 'Assists', shortLabel: 'AST', icon: 'hand-right' },
    { id: '3pm', label: '3-Pointers Made', shortLabel: '3PM', icon: 'locate' },
    { id: 'stl', label: 'Steals', shortLabel: 'STL', icon: 'hand-left' },
    { id: 'blk', label: 'Blocks', shortLabel: 'BLK', icon: 'shield' },
    { id: 'to', label: 'Turnovers', shortLabel: 'TO', icon: 'refresh' },
    { id: 'pra', label: 'Pts+Reb+Ast', shortLabel: 'PRA', icon: 'stats-chart' },
    { id: 'pr', label: 'Pts+Reb', shortLabel: 'P+R', icon: 'add' },
    { id: 'pa', label: 'Pts+Ast', shortLabel: 'P+A', icon: 'add' },
    { id: 'ra', label: 'Reb+Ast', shortLabel: 'R+A', icon: 'add' },
    { id: 'dd', label: 'Double Double', shortLabel: 'DD', icon: 'duplicate' },
    { id: 'td', label: 'Triple Double', shortLabel: 'TD', icon: 'apps' },
  ],
  
  nfl: [
    { id: 'pass_yds', label: 'Passing Yards', shortLabel: 'PASS', icon: 'american-football' },
    { id: 'pass_td', label: 'Passing TDs', shortLabel: 'PTD', icon: 'flag' },
    { id: 'rush_yds', label: 'Rushing Yards', shortLabel: 'RUSH', icon: 'walk' },
    { id: 'rush_td', label: 'Rushing TDs', shortLabel: 'RTD', icon: 'flag' },
    { id: 'rec', label: 'Receptions', shortLabel: 'REC', icon: 'hand-right' },
    { id: 'rec_yds', label: 'Receiving Yards', shortLabel: 'RYDS', icon: 'analytics' },
    { id: 'rec_td', label: 'Receiving TDs', shortLabel: 'RECTD', icon: 'flag' },
    { id: 'int', label: 'Interceptions', shortLabel: 'INT', icon: 'close-circle' },
    { id: 'sacks', label: 'Sacks', shortLabel: 'SACK', icon: 'body' },
  ],
  
  mlb: [
    { id: 'hits', label: 'Hits', shortLabel: 'H', icon: 'baseball' },
    { id: 'runs', label: 'Runs', shortLabel: 'R', icon: 'walk' },
    { id: 'rbi', label: 'RBIs', shortLabel: 'RBI', icon: 'people' },
    { id: 'hr', label: 'Home Runs', shortLabel: 'HR', icon: 'home' },
    { id: 'sb', label: 'Stolen Bases', shortLabel: 'SB', icon: 'flash' },
    { id: 'so', label: 'Strikeouts (Pitcher)', shortLabel: 'K', icon: 'close' },
    { id: 'era', label: 'ERA', shortLabel: 'ERA', icon: 'trending-down' },
    { id: 'tb', label: 'Total Bases', shortLabel: 'TB', icon: 'apps' },
  ],
  
  nhl: [
    { id: 'goals', label: 'Goals', shortLabel: 'G', icon: 'disc' },
    { id: 'assists', label: 'Assists', shortLabel: 'A', icon: 'git-branch' },
    { id: 'points', label: 'Points', shortLabel: 'PTS', icon: 'add-circle' },
    { id: 'sog', label: 'Shots on Goal', shortLabel: 'SOG', icon: 'locate' },
    { id: 'saves', label: 'Saves', shortLabel: 'SV', icon: 'shield-checkmark' },
    { id: 'blocks', label: 'Blocked Shots', shortLabel: 'BLK', icon: 'hand-right' },
    { id: 'pim', label: 'Penalty Minutes', shortLabel: 'PIM', icon: 'time' },
  ],
};


// TIME RANGE OPTIONS

/**
 * Time ranges for filtering stats
 */
export const TIME_RANGES = [
  { id: 'l5', label: 'L5', fullLabel: 'Last 5 Games', games: 5 },
  { id: 'l10', label: 'L10', fullLabel: 'Last 10 Games', games: 10 },
  { id: 'l15', label: 'L15', fullLabel: 'Last 15 Games', games: 15 },
  { id: 'l25', label: 'L25', fullLabel: 'Last 25 Games', games: 25 },
  { id: 'season', label: 'Season', fullLabel: 'Full Season', games: null },
];


// HIT RATE THRESHOLDS

/**
 * Hit rate color thresholds
 * Used for color-coding hit rate percentages
 */
export const HIT_RATE_THRESHOLDS = {
  excellent: 80,  // 80%+ = Green (Excellent)
  good: 65,       // 65-79% = Gold (Good)
  average: 50,    // 50-64% = Orange (Average)
  // Below 50% = Red (Poor)
};


// OVER/UNDER OPTIONS


export const OVER_UNDER = {
  OVER: 'over',
  UNDER: 'under',
};

export const OVER_UNDER_OPTIONS = [
  { id: 'over', label: 'Over', shortLabel: 'O' },
  { id: 'under', label: 'Under', shortLabel: 'U' },
];


// DEFAULT VALUES

export const DEFAULTS = {
  sport: SPORT_IDS.NBA,
  timeRange: 'l10',
  propType: 'pts',
};


// HELPER FUNCTIONS

/**
 * Get sport by ID
 * @param {string} sportId - Sport ID (e.g., 'nba')
 * @returns {object|undefined} Sport object
 */
export const getSportById = (sportId) => {
  return SPORTS.find(sport => sport.id === sportId);
};

/**
 * Get prop types for a sport
 * @param {string} sportId - Sport ID
 * @returns {array} Array of prop types
 */
export const getPropTypesBySport = (sportId) => {
  return PROP_TYPES[sportId] || [];
};

/**
 * Get prop type by ID
 * @param {string} sportId - Sport ID
 * @param {string} propId - Prop type ID
 * @returns {object|undefined} Prop type object
 */
export const getPropTypeById = (sportId, propId) => {
  const propTypes = PROP_TYPES[sportId] || [];
  return propTypes.find(prop => prop.id === propId);
};

/**
 * Get time range by ID
 * @param {string} rangeId - Time range ID (e.g., 'l10')
 * @returns {object|undefined} Time range object
 */
export const getTimeRangeById = (rangeId) => {
  return TIME_RANGES.find(range => range.id === rangeId);
};

export default {
  SPORTS,
  SPORT_IDS,
  PROP_TYPES,
  TIME_RANGES,
  HIT_RATE_THRESHOLDS,
  OVER_UNDER,
  OVER_UNDER_OPTIONS,
  DEFAULTS,
  getSportById,
  getPropTypesBySport,
  getPropTypeById,
  getTimeRangeById,
}; 