import api from './api';
import { API_CONFIG, SPORT_MAPPING } from '../constants/config';
import storage from './storage';

/**
 * Get parlay candidates
 * @param {Object} params - Request parameters
 * @param {string} params.sport - Internal sport ID (e.g., 'nba')
 * @param {number} params.limitPlayers - Max number of players
 * @param {string} params.minGrade - Minimum grade (e.g., 'B+')
 * @param {boolean} params.forceRefresh - Force refresh data
 * @returns {Promise<Object>} Parlay candidates data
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
 * Optimize parlay selections
 * @param {Object} params - Request parameters
 * @param {string} params.sport - Internal sport ID
 * @param {Array} params.legs - Array of player selections
 * @returns {Promise<Object>} Optimized parlay data
 */
export const optimizeParlay = async ({ 
  sport = 'nba', 
  legs = [] 
} = {}) => {
  try {
    if (legs.length < 2) {
      throw new Error('Minimum 2 legs required for optimization');
    }

    // Map internal sport ID to API format
    const sportMapping = SPORT_MAPPING[sport] || SPORT_MAPPING.nba;
    
    // Make API call
    const { data } = await api.post(
      API_CONFIG.ENDPOINTS.PARLAY_OPTIMIZE,
      {
        legs: legs.map(leg => ({
          playerID: leg.playerID || leg.playerId,
        })),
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
 * Calculate parlay odds and payout
 * @param {Array} legs - Array of parlay legs with odds
 * @param {number} stake - Bet amount
 * @returns {Object} Calculated odds and payout
 */
export const calculateParlayOdds = (legs = [], stake = 10) => {
  if (legs.length === 0) {
    return { odds: 0, payout: 0, profit: 0 };
  }

  // Convert American odds to decimal and multiply
  const decimalOdds = legs.reduce((total, leg) => {
    const odds = leg.odds || 100;
    let decimal;
    
    if (odds > 0) {
      // Positive American odds
      decimal = (odds / 100) + 1;
    } else {
      // Negative American odds
      decimal = (100 / Math.abs(odds)) + 1;
    }
    
    return total * decimal;
  }, 1);

  // Calculate payout and profit
  const payout = stake * decimalOdds;
  const profit = payout - stake;

  // Convert back to American odds
  let americanOdds;
  if (decimalOdds >= 2) {
    americanOdds = Math.round((decimalOdds - 1) * 100);
  } else {
    americanOdds = Math.round(-100 / (decimalOdds - 1));
  }

  return {
    odds: americanOdds,
    decimal: decimalOdds,
    payout: Math.round(payout * 100) / 100,
    profit: Math.round(profit * 100) / 100,
  };
};

/**
 * Clear parlay cache
 * @param {string} sport - Sport ID or 'all'
 */
export const clearParlayCache = async (sport = 'all') => {
  try {
    if (sport === 'all') {
      // Clear all parlay caches
      const sports = ['nba', 'nfl', 'mlb', 'nhl', 'mls'];
      for (const s of sports) {
        const cacheKey = `candidates_${s}_*`;
        await storage.removeItem(cacheKey);
      }
    } else {
      const cacheKey = `candidates_${sport}_*`;
      await storage.removeItem(cacheKey);
    }
    console.log('[Parlay] Cache cleared');
  } catch (error) {
    console.error('[Parlay] Error clearing cache:', error);
  }
};

export default {
  getCandidates,
  optimizeParlay,
  calculateParlayOdds,
  clearParlayCache,
}; 