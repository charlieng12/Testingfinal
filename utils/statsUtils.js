import { mean, median, stdDev } from './calculations';
import { calculateHitRate } from './hitRateUtils';

export const buildStatsSummary = (games = [], line = 0) => {
  if (!games || !games.length) {
    return {
      average: 0,
      median: 0,
      stdDev: 0,
      min: 0,
      max: 0,
      differential: 0,
      hit: calculateHitRate([], line),
    };
  }

  const avg = mean(games);
  return {
    average: avg,
    median: median(games),
    stdDev: stdDev(games),
    min: Math.min(...games),
    max: Math.max(...games),
    differential: avg - line,
    hit: calculateHitRate(games, line),
  };
};

export default {
  buildStatsSummary,
};