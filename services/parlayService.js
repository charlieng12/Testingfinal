import api from './api';
import storage from './storage';
import { API_CONFIG, SPORT_MAPPING, STORAGE_KEYS } from '../constants/config';

/**
 * Get parlay candidates
 * @param {Object} params - Request parameters
 * @param {string} params.sport - Internal sport ID (e.g., 'nba')
 * @param {number} params.limitPlayers - Max number of players
 * @param {string} params.minGrade - Minimum grade (e.g., 'B+')
 * @param {boolean} params.forceRefresh - Force refresh data
 * @returns {Promise<Object>} Parlay candidates data (API response)
 */
export const getCandidates = async ({
  sport = 'nba',
  limitPlayers = 10,
  minGrade = 'B+',
  forceRefresh = false,
} = {}) => {
  try {
    // Check cache unless force refresh
    if (!forceRefresh) {
      const cacheKey = `candidates_${sport}_${limitPlayers}_${minGrade}`;
      const cached = await storage.getJSON(cacheKey);

      if (cached && cached.timestamp) {
        const age = Date.now() - cached.timestamp;
        const MAX_AGE = 10 * 60 * 1000; // 10 minutes

        if (age < MAX_AGE) {
          console.log('[Parlay] Using cached candidates');
          return cached.data;
        }
      }
    }

    // Map internal sport ID to API format
    const sportMapping = SPORT_MAPPING[sport] || SPORT_MAPPING.nba;

    // Make API call
    const { data } = await api.get(API_CONFIG.ENDPOINTS.PARLAY_CANDIDATES, {
      params: {
        sportID: sportMapping.sportID,
        leagueID: sportMapping.leagueID,
        limitPlayers,
        minGrade,
        forceRefresh: forceRefresh ? 'true' : 'false',
      },
    });

    // Cache the response
    const cacheKey = `candidates_${sport}_${limitPlayers}_${minGrade}`;
    await storage.setJSON(cacheKey, {
      data,
      timestamp: Date.now(),
    });

    return data;
  } catch (error) {
    console.error('[Parlay] Error fetching candidates:', error);

    // Return cached data if available on error
    const cacheKey = `candidates_${sport}_${limitPlayers}_${minGrade}`;
    const cached = await storage.getJSON(cacheKey);
    if (cached?.data) {
      console.log('[Parlay] Returning stale cache due to error');
      return cached.data;
    }

    throw error;
  }
};

/**
 * Optimize parlay selections (legacy optimizer)
 * Uses /parlay/optimize endpoint.
 *
 * @param {Object} params - Request parameters
 * @param {string} params.sport - Internal sport ID
 * @param {Array} params.legs - Array of player selections ({ playerID })
 * @returns {Promise<Object>} Optimized parlay data (API response)
 */
export const optimizeParlay = async ({
  sport = 'nba',
  legs = [],
} = {}) => {
  try {
    if (legs.length < 2) {
      throw new Error('Minimum 2 legs required for optimization');
    }

    const sportMapping = SPORT_MAPPING[sport] || SPORT_MAPPING.nba;

    // Format legs for API
    const formattedLegs = legs.map((leg) => ({
      playerID: leg.playerID || leg.playerId || leg.player_id,
    }));

    const { data } = await api.post(
      API_CONFIG.ENDPOINTS.PARLAY_OPTIMIZE,
      {
        legs: formattedLegs,
      },
      {
        params: {
          sportID: sportMapping.sportID,
          leagueID: sportMapping.leagueID,
        },
      }
    );

    return data;
  } catch (error) {
    console.error('[Parlay] Error optimizing parlay:', error);
    throw error;
  }
};

/**
 * Grade parlay using /grading/parlay
 * Backend calculates combined probability and fair odds.
 *
 * @param {Object} params
 * @param {string} params.sport - internal sport id (nba, nfl, mlb, nhl)
 * @param {Array} params.selections - array of legs:
 *   { playerID, statID, line, side } or compatible shape
 *
 * @returns {Promise<Object>} backend response:
 *   {
 *     legs: [...],
 *     parlay: {
 *       combinedProbability,
 *       fairOddsDecimal,
 *       fairOddsAmerican
 *     }
 *   }
 */
export const gradeParlay = async ({
  sport = 'nba',
  selections = [],
} = {}) => {
  if (!Array.isArray(selections) || selections.length === 0) {
    throw new Error('At least one selection is required');
  }

  const sportMapping = SPORT_MAPPING[sport] || SPORT_MAPPING.nba;

  // Normalize selection payload shape
  const normalizedSelections = selections.map((s) => ({
    playerID: s.playerID || s.playerId || s.player_id,
    statID: s.statID || s.statId || s.stat || s.propID || s.propId,
    line: s.line,
    side: s.side || s.overUnder,
  }));

  const payload = {
    sportID: sportMapping.sportID,
    leagueID: sportMapping.leagueID,
    selections: normalizedSelections,
  };

  const { data } = await api.post(API_CONFIG.ENDPOINTS.PARLAY_GRADE, payload);
  return data;
};

/**
 * Get suggested parlays (client-side grouping based on candidates)
 * Uses candidates API internally.
 *
 * @param {Object} params
 * @param {string} params.sport
 * @param {boolean} params.forceRefresh
 * @returns {Promise<Array>} Array of suggested parlay objects
 */
export const getSuggestedParlays = async ({
  sport = 'nba',
  forceRefresh = false,
} = {}) => {
  try {
    // Get top candidates
    const candidates = await getCandidates({
      sport,
      limitPlayers: 20,
      minGrade: 'A-',
      forceRefresh,
    });

    const suggested = [];

    if (candidates && Array.isArray(candidates)) {
      // High confidence 3-leg parlay
      if (candidates.length >= 3) {
        suggested.push({
          id: 'suggested_high_confidence',
          category: 'High Confidence',
          legs: candidates.slice(0, 3),
          combinedOdds: '+650',
          confidence: 85,
        });
      }

      // Balanced 4-leg parlay
      if (candidates.length >= 7) {
        suggested.push({
          id: 'suggested_balanced',
          category: 'Balanced Risk',
          legs: candidates.slice(3, 7),
          combinedOdds: '+1200',
          confidence: 72,
        });
      }

      // Long shot 5-leg parlay
      if (candidates.length >= 12) {
        suggested.push({
          id: 'suggested_longshot',
          category: 'Long Shot',
          legs: candidates.slice(7, 12),
          combinedOdds: '+2500',
          confidence: 58,
        });
      }
    }

    return suggested;
  } catch (error) {
    console.error('[Parlay] Error getting suggested parlays:', error);
    return [];
  }
};

/**
 * Save parlay to local storage
 * @param {Object} parlay - Parlay data to save
 * @returns {Promise<Object>} Saved parlay with ID
 */
export const saveParlay = async (parlay) => {
  try {
    const saved = (await storage.getJSON(STORAGE_KEYS.SAVED_PARLAYS)) || [];

    const newParlay = {
      ...parlay,
      id: parlay.id || `parlay_${Date.now()}`,
      createdAt: parlay.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    saved.unshift(newParlay);
    if (saved.length > 50) {
      saved.pop();
    }

    await storage.setJSON(STORAGE_KEYS.SAVED_PARLAYS, saved);

    return {
      success: true,
      parlay: newParlay,
      message: 'Parlay saved successfully',
    };
  } catch (error) {
    console.error('[Parlay] Error saving parlay:', error);
    return {
      success: false,
      error: 'Failed to save parlay',
    };
  }
};

/**
 * Get saved parlays from local storage
 * @returns {Promise<Array>} Array of saved parlays
 */
export const getSavedParlays = async () => {
  try {
    const saved = (await storage.getJSON(STORAGE_KEYS.SAVED_PARLAYS)) || [];
    return saved;
  } catch (error) {
    console.error('[Parlay] Error getting saved parlays:', error);
    return [];
  }
};

/**
 * Delete saved parlay
 * @param {string} id - Parlay ID to delete
 * @returns {Promise<Object>} Delete result
 */
export const deleteParlay = async (id) => {
  try {
    const saved = (await storage.getJSON(STORAGE_KEYS.SAVED_PARLAYS)) || [];
    const filtered = saved.filter((p) => p.id !== id);

    await storage.setJSON(STORAGE_KEYS.SAVED_PARLAYS, filtered);

    return {
      success: true,
      message: 'Parlay deleted successfully',
    };
  } catch (error) {
    console.error('[Parlay] Error deleting parlay:', error);
    return {
      success: false,
      error: 'Failed to delete parlay',
    };
  }
};

/**
 * Calculate parlay odds and payout (local / fallback)
 * @param {Array} legs - Array of parlay legs with odds
 * @param {number} stake - Bet amount
 * @returns {Object} Calculated odds and payout
 */
export const calculateParlayOdds = (legs = [], stake = 10) => {
  if (legs.length === 0) {
    return {
      odds: 0,
      payout: 0,
      profit: 0,
      americanOdds: '+0',
    };
  }

  // Convert American odds to decimal and multiply
  const decimalOdds = legs.reduce((total, leg) => {
    const odds = leg.odds || 100;
    let decimal;

    if (typeof odds === 'string') {
      const numOdds = parseInt(odds.replace(/[+-]/g, ''), 10);
      if (odds.startsWith('+')) {
        decimal = numOdds / 100 + 1;
      } else {
        decimal = 100 / numOdds + 1;
      }
    } else if (odds > 0) {
      decimal = odds / 100 + 1;
    } else {
      decimal = 100 / Math.abs(odds) + 1;
    }

    return total * decimal;
  }, 1);

  const payout = stake * decimalOdds;
  const profit = payout - stake;

  let americanOdds;
  if (decimalOdds >= 2) {
    americanOdds = `+${Math.round((decimalOdds - 1) * 100)}`;
  } else {
    americanOdds = `-${Math.round(100 / (decimalOdds - 1))}`;
  }

  return {
    odds: Math.round((decimalOdds - 1) * 100) / 100,
    decimal: Math.round(decimalOdds * 100) / 100,
    payout: Math.round(payout * 100) / 100,
    profit: Math.round(profit * 100) / 100,
    americanOdds,
  };
};

/**
 * Clear parlay cache
 * @param {string} sport - Sport ID or 'all'
 */
export const clearParlayCache = async (sport = 'all') => {
  try {
    if (sport === 'all') {
      const sports = ['nba', 'nfl', 'mlb', 'nhl', 'mls'];
      for (const s of sports) {
        const cacheKey = `candidates_${s}_`;
        // NOTE: requires storage.removePattern implementation
        await storage.removePattern?.(cacheKey);
      }
    } else {
      const cacheKey = `candidates_${sport}_`;
      await storage.removePattern?.(cacheKey);
    }
    console.log('[Parlay] Cache cleared');
  } catch (error) {
    console.error('[Parlay] Error clearing cache:', error);
  }
};

export default {
  getCandidates,
  optimizeParlay,
  gradeParlay,
  getSuggestedParlays,
  saveParlay,
  getSavedParlays,
  deleteParlay,
  calculateParlayOdds,
  clearParlayCache,
}; 