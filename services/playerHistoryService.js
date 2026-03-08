import api from './api';
import { API_CONFIG, SPORT_MAPPING } from '../constants/config';
import storage from './storage';

/**
 * Get player history for a specific stat
 * @param {Object} params - Request parameters
 * @param {string} params.sport - Internal sport ID (e.g., 'nba')
 * @param {string} params.playerId - Player ID
 * @param {string} params.statId - Stat ID (e.g., 'points', 'rebounds')
 * @param {number} params.games - Number of games to fetch
 * @param {number} params.days - Max days to look back
 * @param {boolean} params.forceRefresh - Force refresh data
 * @returns {Promise<Object>} Player history data
 */
export const getPlayerHistory = async ({ 
  sport = 'nba',
  playerId,
  statId = 'points',
  games = 15,
  days = 120,
  forceRefresh = false,
} = {}) => {
  try {
    if (!playerId) {
      throw new Error('Player ID is required');
    }

    // Check cache unless force refresh
    const cacheKey = `history_${playerId}_${statId}_${games}`;
    if (!forceRefresh) {
      const cached = await storage.getJSON(cacheKey);
      
      if (cached && cached.timestamp) {
        const age = Date.now() - cached.timestamp;
        const MAX_AGE = 30 * 60 * 1000; // 30 minutes
        
        if (age < MAX_AGE) {
          console.log('[History] Using cached data');
          return cached.data;
        }
      }
    }

    // Map internal sport ID to API format
    const sportMapping = SPORT_MAPPING[sport] || SPORT_MAPPING.nba;
    
    // Make API call
    const { data } = await api.get(API_CONFIG.ENDPOINTS.PLAYER_HISTORY, {
      params: {
        sportID: sportMapping.sportID,
        leagueID: sportMapping.leagueID,
        playerID: playerId,
        statID: statId,
        games,
        days,
        forceRefresh: forceRefresh ? 'true' : 'false',
      },
    });

    // Cache the response
    await storage.setJSON(cacheKey, {
      data,
      timestamp: Date.now(),
    });

    return data;
  } catch (error) {
    console.error('[History] Error fetching player history:', error);
    
    // Return cached data if available on error
    const cacheKey = `history_${playerId}_${statId}_${games}`;
    const cached = await storage.getJSON(cacheKey);
    if (cached?.data) {
      console.log('[History] Returning stale cache due to error');
      return cached.data;
    }
    
    throw error;
  }
};

/**
 * Get multiple stats history for a player
 * @param {Object} params - Request parameters
 * @param {Array<string>} params.statIds - Array of stat IDs
 * @returns {Promise<Object>} Combined history data
 */
export const getPlayerMultiStats = async ({
  sport = 'nba',
  playerId,
  statIds = ['points', 'rebounds', 'assists'],
  games = 15,
  days = 120,
  forceRefresh = false,
} = {}) => {
  try {
    if (!playerId) {
      throw new Error('Player ID is required');
    }

    // Fetch all stats in parallel
    const promises = statIds.map(statId =>
      getPlayerHistory({
        sport,
        playerId,
        statId,
        games,
        days,
        forceRefresh,
      })
    );

    const results = await Promise.all(promises);

    // Combine results
    const combined = {
      playerId,
      stats: {},
    };

    statIds.forEach((statId, index) => {
      combined.stats[statId] = results[index];
    });

    return combined;
  } catch (error) {
    console.error('[History] Error fetching multi stats:', error);
    throw error;
  }
};

/**
 * Calculate hit rate for a stat over line
 * @param {Array} games - Array of game values
 * @param {number} line - Line to compare against
 * @returns {Object} Hit rate statistics
 */
export const calculateHitRate = (games = [], line = 0) => {
  if (!games || games.length === 0) {
    return {
      hits: 0,
      misses: 0,
      total: 0,
      percentage: 0,
      average: 0,
      median: 0,
      min: 0,
      max: 0,
    };
  }

  const hits = games.filter(value => value > line).length;
  const total = games.length;
  const percentage = Math.round((hits / total) * 100);
  
  // Calculate additional stats
  const sum = games.reduce((acc, val) => acc + val, 0);
  const average = sum / total;
  
  const sorted = [...games].sort((a, b) => a - b);
  const median = sorted.length % 2 === 0
    ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
    : sorted[Math.floor(sorted.length / 2)];
  
  return {
    hits,
    misses: total - hits,
    total,
    percentage,
    average: Math.round(average * 10) / 10,
    median: Math.round(median * 10) / 10,
    min: Math.min(...games),
    max: Math.max(...games),
    differential: Math.round((average - line) * 10) / 10,
  };
};

/**
 * Clear player history cache
 * @param {string} playerId - Player ID or 'all'
 */
export const clearHistoryCache = async (playerId = 'all') => {
  try {
    if (playerId === 'all') {
      await storage.removeItem('history_*');
    } else {
      await storage.removeItem(`history_${playerId}_*`);
    }
    console.log('[History] Cache cleared');
  } catch (error) {
    console.error('[History] Error clearing cache:', error);
  }
};

export default {
  getPlayerHistory,
  getPlayerMultiStats,
  calculateHitRate,
  clearHistoryCache,
}; 