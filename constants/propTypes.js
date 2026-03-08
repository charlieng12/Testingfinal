import { colors } from '../theme';

// NBA PROP TYPES

export const NBA_PROP_TYPES = [
  {
    id: 'pts',
    label: 'Points',
    shortLabel: 'PTS',
    description: 'Total points scored by the player',
    icon: 'basketball-outline',
    category: 'scoring',
    popular: true,
    averageRange: { min: 5, max: 35 },
    lineIncrement: 0.5,
  },
  {
    id: 'reb',
    label: 'Rebounds',
    shortLabel: 'REB',
    description: 'Total rebounds (offensive + defensive)',
    icon: 'resize-outline',
    category: 'rebounding',
    popular: true,
    averageRange: { min: 2, max: 15 },
    lineIncrement: 0.5,
  },
  {
    id: 'ast',
    label: 'Assists',
    shortLabel: 'AST',
    description: 'Total assists',
    icon: 'git-network-outline',
    category: 'playmaking',
    popular: true,
    averageRange: { min: 1, max: 12 },
    lineIncrement: 0.5,
  },
  {
    id: '3pm',
    label: '3-Pointers Made',
    shortLabel: '3PM',
    description: 'Three-point field goals made',
    icon: 'locate-outline',
    category: 'scoring',
    popular: true,
    averageRange: { min: 0, max: 6 },
    lineIncrement: 0.5,
  },
  {
    id: 'stl',
    label: 'Steals',
    shortLabel: 'STL',
    description: 'Total steals',
    icon: 'hand-left-outline',
    category: 'defense',
    popular: false,
    averageRange: { min: 0, max: 3 },
    lineIncrement: 0.5,
  },
  {
    id: 'blk',
    label: 'Blocks',
    shortLabel: 'BLK',
    description: 'Total blocks',
    icon: 'shield-outline',
    category: 'defense',
    popular: false,
    averageRange: { min: 0, max: 4 },
    lineIncrement: 0.5,
  },
  {
    id: 'to',
    label: 'Turnovers',
    shortLabel: 'TO',
    description: 'Total turnovers',
    icon: 'refresh-outline',
    category: 'other',
    popular: false,
    averageRange: { min: 0, max: 5 },
    lineIncrement: 0.5,
  },
  {
    id: 'min',
    label: 'Minutes',
    shortLabel: 'MIN',
    description: 'Total minutes played',
    icon: 'time-outline',
    category: 'other',
    popular: false,
    averageRange: { min: 15, max: 40 },
    lineIncrement: 0.5,
  },
  {
    id: 'fgm',
    label: 'Field Goals Made',
    shortLabel: 'FGM',
    description: 'Total field goals made',
    icon: 'checkmark-circle-outline',
    category: 'scoring',
    popular: false,
    averageRange: { min: 2, max: 15 },
    lineIncrement: 0.5,
  },
  {
    id: 'ftm',
    label: 'Free Throws Made',
    shortLabel: 'FTM',
    description: 'Total free throws made',
    icon: 'trophy-outline',
    category: 'scoring',
    popular: false,
    averageRange: { min: 0, max: 12 },
    lineIncrement: 0.5,
  },
  // Combo Props
  {
    id: 'pra',
    label: 'Pts + Reb + Ast',
    shortLabel: 'PRA',
    description: 'Combined points, rebounds, and assists',
    icon: 'stats-chart-outline',
    category: 'combo',
    popular: true,
    averageRange: { min: 10, max: 55 },
    lineIncrement: 0.5,
    isCombo: true,
    comboParts: ['pts', 'reb', 'ast'],
  },
  {
    id: 'pr',
    label: 'Pts + Reb',
    shortLabel: 'P+R',
    description: 'Combined points and rebounds',
    icon: 'add-circle-outline',
    category: 'combo',
    popular: false,
    averageRange: { min: 8, max: 45 },
    lineIncrement: 0.5,
    isCombo: true,
    comboParts: ['pts', 'reb'],
  },
  {
    id: 'pa',
    label: 'Pts + Ast',
    shortLabel: 'P+A',
    description: 'Combined points and assists',
    icon: 'add-circle-outline',
    category: 'combo',
    popular: false,
    averageRange: { min: 6, max: 45 },
    lineIncrement: 0.5,
    isCombo: true,
    comboParts: ['pts', 'ast'],
  },
  {
    id: 'ra',
    label: 'Reb + Ast',
    shortLabel: 'R+A',
    description: 'Combined rebounds and assists',
    icon: 'add-circle-outline',
    category: 'combo',
    popular: false,
    averageRange: { min: 3, max: 25 },
    lineIncrement: 0.5,
    isCombo: true,
    comboParts: ['reb', 'ast'],
  },
  {
    id: 'sb',
    label: 'Stl + Blk',
    shortLabel: 'S+B',
    description: 'Combined steals and blocks',
    icon: 'shield-checkmark-outline',
    category: 'combo',
    popular: false,
    averageRange: { min: 0, max: 6 },
    lineIncrement: 0.5,
    isCombo: true,
    comboParts: ['stl', 'blk'],
  },
  // Special Props
  {
    id: 'dd',
    label: 'Double Double',
    shortLabel: 'DD',
    description: 'Achieve double digits in two stat categories',
    icon: 'duplicate-outline',
    category: 'special',
    popular: false,
    isSpecial: true,
    isBinary: true,
  },
  {
    id: 'td',
    label: 'Triple Double',
    shortLabel: 'TD',
    description: 'Achieve double digits in three stat categories',
    icon: 'apps-outline',
    category: 'special',
    popular: false,
    isSpecial: true,
    isBinary: true,
  },
];

// NFL PROP TYPES

export const NFL_PROP_TYPES = [
  // Passing
  {
    id: 'pass_yds',
    label: 'Passing Yards',
    shortLabel: 'PASS YDS',
    description: 'Total passing yards',
    icon: 'american-football-outline',
    category: 'passing',
    popular: true,
    averageRange: { min: 150, max: 350 },
    lineIncrement: 0.5,
    position: ['QB'],
  },
  {
    id: 'pass_td',
    label: 'Passing TDs',
    shortLabel: 'PASS TD',
    description: 'Passing touchdowns thrown',
    icon: 'flag-outline',
    category: 'passing',
    popular: true,
    averageRange: { min: 0, max: 4 },
    lineIncrement: 0.5,
    position: ['QB'],
  },
  {
    id: 'pass_att',
    label: 'Pass Attempts',
    shortLabel: 'ATT',
    description: 'Total pass attempts',
    icon: 'arrow-forward-outline',
    category: 'passing',
    popular: false,
    averageRange: { min: 20, max: 45 },
    lineIncrement: 0.5,
    position: ['QB'],
  },
  {
    id: 'pass_comp',
    label: 'Completions',
    shortLabel: 'COMP',
    description: 'Total pass completions',
    icon: 'checkmark-outline',
    category: 'passing',
    popular: true,
    averageRange: { min: 15, max: 35 },
    lineIncrement: 0.5,
    position: ['QB'],
  },
  {
    id: 'int',
    label: 'Interceptions Thrown',
    shortLabel: 'INT',
    description: 'Interceptions thrown by QB',
    icon: 'close-circle-outline',
    category: 'passing',
    popular: false,
    averageRange: { min: 0, max: 2 },
    lineIncrement: 0.5,
    position: ['QB'],
  },
  // Rushing
  {
    id: 'rush_yds',
    label: 'Rushing Yards',
    shortLabel: 'RUSH YDS',
    description: 'Total rushing yards',
    icon: 'walk-outline',
    category: 'rushing',
    popular: true,
    averageRange: { min: 20, max: 120 },
    lineIncrement: 0.5,
    position: ['RB', 'QB', 'WR'],
  },
  {
    id: 'rush_td',
    label: 'Rushing TDs',
    shortLabel: 'RUSH TD',
    description: 'Rushing touchdowns',
    icon: 'flag-outline',
    category: 'rushing',
    popular: true,
    averageRange: { min: 0, max: 2 },
    lineIncrement: 0.5,
    position: ['RB', 'QB'],
  },
  {
    id: 'rush_att',
    label: 'Rush Attempts',
    shortLabel: 'CARRY',
    description: 'Total rushing attempts',
    icon: 'repeat-outline',
    category: 'rushing',
    popular: false,
    averageRange: { min: 5, max: 25 },
    lineIncrement: 0.5,
    position: ['RB', 'QB'],
  },
  // Receiving
  {
    id: 'rec',
    label: 'Receptions',
    shortLabel: 'REC',
    description: 'Total receptions',
    icon: 'hand-right-outline',
    category: 'receiving',
    popular: true,
    averageRange: { min: 2, max: 10 },
    lineIncrement: 0.5,
    position: ['WR', 'TE', 'RB'],
  },
  {
    id: 'rec_yds',
    label: 'Receiving Yards',
    shortLabel: 'REC YDS',
    description: 'Total receiving yards',
    icon: 'analytics-outline',
    category: 'receiving',
    popular: true,
    averageRange: { min: 20, max: 120 },
    lineIncrement: 0.5,
    position: ['WR', 'TE', 'RB'],
  },
  {
    id: 'rec_td',
    label: 'Receiving TDs',
    shortLabel: 'REC TD',
    description: 'Receiving touchdowns',
    icon: 'flag-outline',
    category: 'receiving',
    popular: true,
    averageRange: { min: 0, max: 2 },
    lineIncrement: 0.5,
    position: ['WR', 'TE', 'RB'],
  },
  {
    id: 'targets',
    label: 'Targets',
    shortLabel: 'TGT',
    description: 'Total targets',
    icon: 'locate-outline',
    category: 'receiving',
    popular: false,
    averageRange: { min: 3, max: 15 },
    lineIncrement: 0.5,
    position: ['WR', 'TE', 'RB'],
  },
  // Defense
  {
    id: 'tackles',
    label: 'Tackles',
    shortLabel: 'TCKL',
    description: 'Total tackles',
    icon: 'body-outline',
    category: 'defense',
    popular: false,
    averageRange: { min: 2, max: 12 },
    lineIncrement: 0.5,
    position: ['LB', 'DB', 'DL'],
  },
  {
    id: 'sacks',
    label: 'Sacks',
    shortLabel: 'SACK',
    description: 'Total sacks',
    icon: 'flash-outline',
    category: 'defense',
    popular: false,
    averageRange: { min: 0, max: 2 },
    lineIncrement: 0.5,
    position: ['DL', 'LB'],
  },
  // Kicking
  {
    id: 'fg',
    label: 'Field Goals Made',
    shortLabel: 'FG',
    description: 'Total field goals made',
    icon: 'trophy-outline',
    category: 'kicking',
    popular: false,
    averageRange: { min: 0, max: 3 },
    lineIncrement: 0.5,
    position: ['K'],
  },
  {
    id: 'kicking_pts',
    label: 'Kicking Points',
    shortLabel: 'K PTS',
    description: 'Total kicking points',
    icon: 'football-outline',
    category: 'kicking',
    popular: false,
    averageRange: { min: 0, max: 15 },
    lineIncrement: 0.5,
    position: ['K'],
  },
  // Combo
  {
    id: 'anytime_td',
    label: 'Anytime TD',
    shortLabel: 'ANYTD',
    description: 'Score a touchdown by any means',
    icon: 'star-outline',
    category: 'special',
    popular: true,
    isSpecial: true,
    isBinary: true,
  },
];


// MLB PROP TYPES


export const MLB_PROP_TYPES = [
  // Hitting
  {
    id: 'hits',
    label: 'Hits',
    shortLabel: 'H',
    description: 'Total hits',
    icon: 'baseball-outline',
    category: 'hitting',
    popular: true,
    averageRange: { min: 0, max: 4 },
    lineIncrement: 0.5,
    position: ['hitter'],
  },
  {
    id: 'runs',
    label: 'Runs',
    shortLabel: 'R',
    description: 'Total runs scored',
    icon: 'walk-outline',
    category: 'hitting',
    popular: true,
    averageRange: { min: 0, max: 2 },
    lineIncrement: 0.5,
    position: ['hitter'],
  },
  {
    id: 'rbi',
    label: 'RBIs',
    shortLabel: 'RBI',
    description: 'Runs batted in',
    icon: 'people-outline',
    category: 'hitting',
    popular: true,
    averageRange: { min: 0, max: 3 },
    lineIncrement: 0.5,
    position: ['hitter'],
  },
  {
    id: 'hr',
    label: 'Home Runs',
    shortLabel: 'HR',
    description: 'Total home runs',
    icon: 'home-outline',
    category: 'hitting',
    popular: true,
    averageRange: { min: 0, max: 1 },
    lineIncrement: 0.5,
    position: ['hitter'],
  },
  {
    id: 'tb',
    label: 'Total Bases',
    shortLabel: 'TB',
    description: 'Total bases (1B=1, 2B=2, 3B=3, HR=4)',
    icon: 'apps-outline',
    category: 'hitting',
    popular: true,
    averageRange: { min: 0, max: 5 },
    lineIncrement: 0.5,
    position: ['hitter'],
  },
  {
    id: 'sb',
    label: 'Stolen Bases',
    shortLabel: 'SB',
    description: 'Total stolen bases',
    icon: 'flash-outline',
    category: 'hitting',
    popular: false,
    averageRange: { min: 0, max: 2 },
    lineIncrement: 0.5,
    position: ['hitter'],
  },
  {
    id: 'walks',
    label: 'Walks',
    shortLabel: 'BB',
    description: 'Total walks (bases on balls)',
    icon: 'walk-outline',
    category: 'hitting',
    popular: false,
    averageRange: { min: 0, max: 2 },
    lineIncrement: 0.5,
    position: ['hitter'],
  },
  {
    id: 'hbb',
    label: 'Hits + Runs + RBIs',
    shortLabel: 'H+R+RBI',
    description: 'Combined hits, runs, and RBIs',
    icon: 'stats-chart-outline',
    category: 'combo',
    popular: true,
    averageRange: { min: 0, max: 6 },
    lineIncrement: 0.5,
    isCombo: true,
    comboParts: ['hits', 'runs', 'rbi'],
  },
  // Pitching
  {
    id: 'strikeouts',
    label: 'Strikeouts',
    shortLabel: 'K',
    description: 'Total strikeouts (pitcher)',
    icon: 'close-outline',
    category: 'pitching',
    popular: true,
    averageRange: { min: 3, max: 12 },
    lineIncrement: 0.5,
    position: ['pitcher'],
  },
  {
    id: 'hits_allowed',
    label: 'Hits Allowed',
    shortLabel: 'HA',
    description: 'Total hits allowed (pitcher)',
    icon: 'remove-circle-outline',
    category: 'pitching',
    popular: false,
    averageRange: { min: 3, max: 10 },
    lineIncrement: 0.5,
    position: ['pitcher'],
  },
  {
    id: 'earned_runs',
    label: 'Earned Runs',
    shortLabel: 'ER',
    description: 'Total earned runs allowed',
    icon: 'trending-down-outline',
    category: 'pitching',
    popular: false,
    averageRange: { min: 0, max: 5 },
    lineIncrement: 0.5,
    position: ['pitcher'],
  },
  {
    id: 'outs',
    label: 'Pitching Outs',
    shortLabel: 'OUTS',
    description: 'Total outs recorded (innings × 3)',
    icon: 'stopwatch-outline',
    category: 'pitching',
    popular: true,
    averageRange: { min: 12, max: 21 },
    lineIncrement: 0.5,
    position: ['pitcher'],
  },
  {
    id: 'walks_allowed',
    label: 'Walks Allowed',
    shortLabel: 'BB',
    description: 'Total walks allowed (pitcher)',
    icon: 'walk-outline',
    category: 'pitching',
    popular: false,
    averageRange: { min: 0, max: 4 },
    lineIncrement: 0.5,
    position: ['pitcher'],
  },
  // Special
  {
    id: 'record_hit',
    label: 'To Record a Hit',
    shortLabel: 'HIT',
    description: 'Player records at least 1 hit',
    icon: 'checkmark-circle-outline',
    category: 'special',
    popular: true,
    isSpecial: true,
    isBinary: true,
  },
  {
    id: 'record_rbi',
    label: 'To Record an RBI',
    shortLabel: 'RBI',
    description: 'Player records at least 1 RBI',
    icon: 'checkmark-circle-outline',
    category: 'special',
    popular: false,
    isSpecial: true,
    isBinary: true,
  },
];

// NHL PROP TYPES
 

export const NHL_PROP_TYPES = [
  // Skaters
  {
    id: 'goals',
    label: 'Goals',
    shortLabel: 'G',
    description: 'Total goals scored',
    icon: 'disc-outline',
    category: 'scoring',
    popular: true,
    averageRange: { min: 0, max: 2 },
    lineIncrement: 0.5,
    position: ['F', 'D'],
  },
  {
    id: 'assists',
    label: 'Assists',
    shortLabel: 'A',
    description: 'Total assists',
    icon: 'git-branch-outline',
    category: 'scoring',
    popular: true,
    averageRange: { min: 0, max: 2 },
    lineIncrement: 0.5,
    position: ['F', 'D'],
  },
  {
    id: 'points',
    label: 'Points',
    shortLabel: 'PTS',
    description: 'Total points (goals + assists)',
    icon: 'add-circle-outline',
    category: 'scoring',
    popular: true,
    averageRange: { min: 0, max: 3 },
    lineIncrement: 0.5,
    position: ['F', 'D'],
    isCombo: true,
    comboParts: ['goals', 'assists'],
  },
  {
    id: 'sog',
    label: 'Shots on Goal',
    shortLabel: 'SOG',
    description: 'Total shots on goal',
    icon: 'locate-outline',
    category: 'shooting',
    popular: true,
    averageRange: { min: 1, max: 6 },
    lineIncrement: 0.5,
    position: ['F', 'D'],
  },
  {
    id: 'blocked',
    label: 'Blocked Shots',
    shortLabel: 'BLK',
    description: 'Total shots blocked',
    icon: 'shield-outline',
    category: 'defense',
    popular: false,
    averageRange: { min: 0, max: 4 },
    lineIncrement: 0.5,
    position: ['D', 'F'],
  },
  {
    id: 'hits',
    label: 'Hits',
    shortLabel: 'HIT',
    description: 'Total hits',
    icon: 'body-outline',
    category: 'physical',
    popular: false,
    averageRange: { min: 0, max: 6 },
    lineIncrement: 0.5,
    position: ['F', 'D'],
  },
  {
    id: 'pim',
    label: 'Penalty Minutes',
    shortLabel: 'PIM',
    description: 'Total penalty minutes',
    icon: 'time-outline',
    category: 'other',
    popular: false,
    averageRange: { min: 0, max: 4 },
    lineIncrement: 0.5,
    position: ['F', 'D'],
  },
  {
    id: 'pp_points',
    label: 'Power Play Points',
    shortLabel: 'PPP',
    description: 'Points scored on power play',
    icon: 'flash-outline',
    category: 'scoring',
    popular: false,
    averageRange: { min: 0, max: 2 },
    lineIncrement: 0.5,
    position: ['F', 'D'],
  },
  // Goalies
  {
    id: 'saves',
    label: 'Saves',
    shortLabel: 'SV',
    description: 'Total saves',
    icon: 'shield-checkmark-outline',
    category: 'goaltending',
    popular: true,
    averageRange: { min: 20, max: 40 },
    lineIncrement: 0.5,
    position: ['G'],
  },
  {
    id: 'goals_against',
    label: 'Goals Against',
    shortLabel: 'GA',
    description: 'Total goals allowed',
    icon: 'trending-down-outline',
    category: 'goaltending',
    popular: false,
    averageRange: { min: 1, max: 5 },
    lineIncrement: 0.5,
    position: ['G'],
  },
  // Special
  {
    id: 'anytime_goal',
    label: 'Anytime Goalscorer',
    shortLabel: 'ATG',
    description: 'Player scores at least 1 goal',
    icon: 'star-outline',
    category: 'special',
    popular: true,
    isSpecial: true,
    isBinary: true,
  },
  {
    id: 'first_goal',
    label: 'First Goalscorer',
    shortLabel: 'FG',
    description: 'Player scores the first goal',
    icon: 'ribbon-outline',
    category: 'special',
    popular: false,
    isSpecial: true,
    isBinary: true,
  },
];


// ALL PROP TYPES BY SPORT


export const PROP_TYPES_BY_SPORT = {
  nba: NBA_PROP_TYPES,
  nfl: NFL_PROP_TYPES,
  mlb: MLB_PROP_TYPES,
  nhl: NHL_PROP_TYPES,
};


// PROP CATEGORIES


export const PROP_CATEGORIES = {
  nba: [
    { id: 'scoring', label: 'Scoring', icon: 'basketball-outline' },
    { id: 'rebounding', label: 'Rebounding', icon: 'resize-outline' },
    { id: 'playmaking', label: 'Playmaking', icon: 'git-network-outline' },
    { id: 'defense', label: 'Defense', icon: 'shield-outline' },
    { id: 'combo', label: 'Combo', icon: 'add-circle-outline' },
    { id: 'special', label: 'Special', icon: 'star-outline' },
    { id: 'other', label: 'Other', icon: 'ellipsis-horizontal-outline' },
  ],
  nfl: [
    { id: 'passing', label: 'Passing', icon: 'american-football-outline' },
    { id: 'rushing', label: 'Rushing', icon: 'walk-outline' },
    { id: 'receiving', label: 'Receiving', icon: 'hand-right-outline' },
    { id: 'defense', label: 'Defense', icon: 'shield-outline' },
    { id: 'kicking', label: 'Kicking', icon: 'football-outline' },
    { id: 'special', label: 'Special', icon: 'star-outline' },
  ],
  mlb: [
    { id: 'hitting', label: 'Hitting', icon: 'baseball-outline' },
    { id: 'pitching', label: 'Pitching', icon: 'flash-outline' },
    { id: 'combo', label: 'Combo', icon: 'add-circle-outline' },
    { id: 'special', label: 'Special', icon: 'star-outline' },
  ],
  nhl: [
    { id: 'scoring', label: 'Scoring', icon: 'disc-outline' },
    { id: 'shooting', label: 'Shooting', icon: 'locate-outline' },
    { id: 'defense', label: 'Defense', icon: 'shield-outline' },
    { id: 'physical', label: 'Physical', icon: 'body-outline' },
    { id: 'goaltending', label: 'Goaltending', icon: 'shield-checkmark-outline' },
    { id: 'special', label: 'Special', icon: 'star-outline' },
    { id: 'other', label: 'Other', icon: 'ellipsis-horizontal-outline' },
  ],
};

// HELPER FUNCTIONS


/**
 * Get prop types for a sport
 * @param {string} sportId - Sport ID (e.g., 'nba')
 * @returns {array} Array of prop types
 */
export const getPropTypesBySport = (sportId) => {
  return PROP_TYPES_BY_SPORT[sportId] || [];
};

/**
 * Get popular prop types for a sport
 * @param {string} sportId - Sport ID
 * @returns {array} Array of popular prop types
 */
export const getPopularPropTypes = (sportId) => {
  const propTypes = PROP_TYPES_BY_SPORT[sportId] || [];
  return propTypes.filter(prop => prop.popular);
};

/**
 * Get prop type by ID
 * @param {string} sportId - Sport ID
 * @param {string} propId - Prop type ID
 * @returns {object|undefined} Prop type object
 */
export const getPropTypeById = (sportId, propId) => {
  const propTypes = PROP_TYPES_BY_SPORT[sportId] || [];
  return propTypes.find(prop => prop.id === propId);
};

/**
 * Get prop types by category
 * @param {string} sportId - Sport ID
 * @param {string} categoryId - Category ID
 * @returns {array} Array of prop types in category
 */
export const getPropTypesByCategory = (sportId, categoryId) => {
  const propTypes = PROP_TYPES_BY_SPORT[sportId] || [];
  return propTypes.filter(prop => prop.category === categoryId);
};

/**
 * Get categories for a sport
 * @param {string} sportId - Sport ID
 * @returns {array} Array of categories
 */
export const getCategoriesBySport = (sportId) => {
  return PROP_CATEGORIES[sportId] || [];
};

/**
 * Check if prop is a combo prop
 * @param {string} sportId - Sport ID
 * @param {string} propId - Prop type ID
 * @returns {boolean}
 */
export const isComboStat = (sportId, propId) => {
  const prop = getPropTypeById(sportId, propId);
  return prop?.isCombo || false;
};

/**
 * Check if prop is a binary/special prop
 * @param {string} sportId - Sport ID
 * @param {string} propId - Prop type ID
 * @returns {boolean}
 */
export const isBinaryProp = (sportId, propId) => {
  const prop = getPropTypeById(sportId, propId);
  return prop?.isBinary || false;
};

/**
 * Get combo parts
 * @param {string} sportId - Sport ID
 * @param {string} propId - Prop type ID
 * @returns {array} Array of prop IDs that make up the combo
 */
export const getComboParts = (sportId, propId) => {
  const prop = getPropTypeById(sportId, propId);
  return prop?.comboParts || [];
};

// DEFAULT EXPORT

export default {
  NBA: NBA_PROP_TYPES,
  NFL: NFL_PROP_TYPES,
  MLB: MLB_PROP_TYPES,
  NHL: NHL_PROP_TYPES,
  BY_SPORT: PROP_TYPES_BY_SPORT,
  CATEGORIES: PROP_CATEGORIES,
  getPropTypesBySport,
  getPopularPropTypes,
  getPropTypeById,
  getPropTypesByCategory,
  getCategoriesBySport,
  isComboStat,
  isBinaryProp,
  getComboParts,
}; 