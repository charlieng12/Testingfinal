export const calculateCombinedHitRate = (picks = []) => {
  if (!picks.length) return 0;

  const combined = picks.reduce((acc, pick) => {
    const rate =
      (pick.hitRate ||
        pick.stats?.hitRate?.l10?.percentage ||
        pick.stats?.l10?.percentage ||
        50) / 100;
    return acc * rate;
  }, 1);

  return Math.round(combined * 100);
};

/**
 * Naive correlation level: based on how many picks share same team.
 * Returns: 'low' | 'medium' | 'high'
 *
 * Uses only player.team strings – backend parlay grading
 */
export const estimateCorrelation = (picks = []) => {
  if (picks.length <= 1) return 'low';

  const teamCounts = {};
  picks.forEach((p) => {
    const team = p.player?.team;
    if (!team) return;
    teamCounts[team] = (teamCounts[team] || 0) + 1;
  });

  const maxOnSameTeam = Math.max(
    0,
    ...Object.values(teamCounts)
  );
  if (maxOnSameTeam <= 1) return 'low';
  if (maxOnSameTeam === 2) return 'medium';
  return 'high';
};

/**
 * Basic risk score 1–5 (higher = more risky).
 * - More legs => higher risk
 * - Lower average leg hit rate => higher risk
 * - Higher correlation => higher risk
 */
export const calculateRiskScore = (picks = []) => {
  if (!picks.length) return 0;

  const lenFactor = Math.min(3, picks.length / 2); 

  const avgRate =
    picks.reduce(
      (acc, p) =>
        acc +
        (p.hitRate ||
          p.stats?.hitRate?.l10?.percentage ||
          p.stats?.l10?.percentage ||
          50),
      0
    ) / picks.length;

  const rateFactor =
    avgRate >= 70 ? 1 : avgRate >= 60 ? 2 : 3;
  const corr = estimateCorrelation(picks);
  const corrFactor =
    corr === 'low' ? 1 : corr === 'medium' ? 2 : 3;

  const score = lenFactor + rateFactor + corrFactor; 
  return Math.min(
    5,
    Math.max(1, Math.round((score / 9) * 5))
  );
};

export default {
  calculateCombinedHitRate,
  estimateCorrelation,
  calculateRiskScore,
}; 