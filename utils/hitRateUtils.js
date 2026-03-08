import { colors } from '../theme';
import { HIT_RATE_THRESHOLDS } from '../constants/sports';

/**
 * Get color based on hit rate percentage
 */
export const getHitRateColor = (percentage = 0) => {
  if (percentage >= HIT_RATE_THRESHOLDS.excellent) {
    return colors.hitRateExcellent;
  }
  if (percentage >= HIT_RATE_THRESHOLDS.good) {
    return colors.hitRateGood;
  }
  if (percentage >= HIT_RATE_THRESHOLDS.average) {
    return colors.hitRateAverage;
  }
  return colors.hitRatePoor;
};

/**
 * Get bg color based on hit rate percentage
 */
export const getHitRateBgColor = (percentage = 0) => {
  if (percentage >= HIT_RATE_THRESHOLDS.excellent) {
    return colors.hitRateExcellentBg;
  }
  if (percentage >= HIT_RATE_THRESHOLDS.good) {
    return colors.hitRateGoodBg;
  }
  if (percentage >= HIT_RATE_THRESHOLDS.average) {
    return colors.hitRateAverageBg;
  }
  return colors.hitRatePoorBg;
};

/**
 * Get label based on hit rate percentage
 */
export const getHitRateLabel = (percentage = 0) => {
  if (percentage >= HIT_RATE_THRESHOLDS.excellent) return 'Excellent';
  if (percentage >= HIT_RATE_THRESHOLDS.good) return 'Good';
  if (percentage >= HIT_RATE_THRESHOLDS.average) return 'Average';
  return 'Poor';
};

/**
 * Calculate basic hit rate stats
 */
export const calculateHitRate = (games = [], line = 0) => {
  if (!games || games.length === 0) {
    return { hits: 0, total: 0, percentage: 0 };
  }
  const total = games.length;
  // Handle both raw numbers and objects with 'value'
  const hits = games.filter((g) => {
    const val = typeof g === 'object' ? g.value : g;
    return val > line;
  }).length;
  const percentage = Math.round((hits / total) * 100);
  return { hits, total, percentage };
};

/**
 * Calculate L5, L10, L25 hit rates
 */
export const calculateAllHitRates = (games = [], line = 0) => ({
  l5: calculateHitRate(games.slice(0, 5), line),
  l10: calculateHitRate(games.slice(0, 10), line),
  l25: calculateHitRate(games.slice(0, 25), line),
});

export const formatHitRate = (hits, total) => `${hits || 0}/${total || 0}`;

export const getTrend = (games = [], line = 0) => {
  if (!games || games.length < 6) return 'neutral';
  const recent = games.slice(0, 3);
  const older = games.slice(3, 6);
  if (older.length === 0) return 'neutral';
  const avg = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;
  const recentAvg = avg(recent);
  const olderAvg = avg(older);
  const threshold = Math.max(1, line * 0.05);
  if (recentAvg > olderAvg + threshold) return 'up';
  if (recentAvg < olderAvg - threshold) return 'down';
  return 'neutral';
};

export const calculateAverage = (games = []) => {
  if (!games || !games.length) return 0;
  return games.reduce((a, b) => a + b, 0) / games.length;
};

export const calculateDifferential = (games = [], line = 0) => {
  const avg = calculateAverage(games);
  return avg - line;
};

export const checkHotStreak = (games = [], line = 0, minStreak = 3) => {
  if (!games || !games.length) return { isHot: false, streakCount: 0 };
  let streak = 0;
  for (let i = 0; i < games.length; i += 1) {
    if (games[i] > line) streak += 1;
    else break;
  }
  return { isHot: streak >= minStreak, streakCount: streak };
};

export default {
  getHitRateColor,
  getHitRateBgColor,
  getHitRateLabel,
  calculateHitRate,
  calculateAllHitRates,
  formatHitRate,
  getTrend,
  calculateAverage,
  calculateDifferential,
  checkHotStreak,
}; 