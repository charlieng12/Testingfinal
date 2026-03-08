import api from './api';
import storage from './storage';
import { API_CONFIG, SPORT_MAPPING } from '../constants/config';
import { getHomeFeed } from './gradingService';

const normalizeStatId = (statId) => {
  if (!statId) return 'points';
  const lower = statId.toLowerCase().trim();
  if (lower.includes('3pm') || lower.includes('3-pointers') || lower.includes('three pointers')) return 'threePointersMade';

  if (lower.includes('fieldgoalsattempted') || lower === 'fga') return 'fieldGoalsAttempted';
  return lower;
};

const cleanPlayerID = (id) => {
  if (!id) return '';
  if (id.includes('-') && id.includes('_NBA')) {
    const match = id.match(/([A-Z]+_[A-Z]+_\d+_[A-Z]+)/);
    if (match) return match[0];
  }
  return id;
};


export const getPlayerHistory = async ({
  sport = 'nba',
  playerId,
  statId = 'points',
  games = 15,
  days = 120,
  line,
  forceRefresh = false,
}) => {
  try {
    if (!playerId) throw new Error('Player ID is required');

    const finalPlayerId = cleanPlayerID(playerId);
    const cleanStatId = normalizeStatId(statId);

    const cacheKey = `player_history_${finalPlayerId}_${cleanStatId}_${games}_${line || 'noline'}`;
    
    if (!forceRefresh) {
      const cached = await storage.getJSON(cacheKey);
      if (cached && cached.timestamp) {
        const age = Date.now() - cached.timestamp;
        const MAX_AGE = 15 * 60 * 1000; 
        if (age < MAX_AGE) return cached.data;
      }
    }

    const sportMapping = SPORT_MAPPING[sport] || SPORT_MAPPING.nba;

    const params = {
      sportID: sportMapping.sportID,
      leagueID: sportMapping.leagueID,
      playerID: finalPlayerId,
      statID: cleanStatId,
      games,
      days,
      forceRefresh: forceRefresh ? 'true' : 'false',
    };

    if (line !== undefined && line !== null) {
      params.line = line;
    }

    const { data } = await api.get(API_CONFIG.ENDPOINTS.PLAYER_HISTORY, { params });

    if (data && data.success) {
      await storage.setJSON(cacheKey, {
        data,
        timestamp: Date.now(),
      });
    }

    return data;
  } catch (error) {
    console.error('[PlayerService] Error fetching history:', error);
    const finalPlayerId = cleanPlayerID(playerId);
    const cacheKey = `player_history_${finalPlayerId}_${normalizeStatId(statId)}_${games}_${line || 'noline'}`;
    const cached = await storage.getJSON(cacheKey);
    if (cached?.data) return cached.data;
    
    throw error;
  }
};

export const getPlayerMultiStats = async ({
  sport = 'nba',
  playerId,
  statIds = ['points', 'rebounds', 'assists'],
  games = 15,
  days = 120,
  forceRefresh = false,
}) => {

  return {};
};

/**
 * Search Players
 */
export const searchPlayers = async (query, { sport = 'nba', limit = 20 } = {}) => {
  try {
    if (!query || query.length < 2) return [];

    const cacheKey = `grading_feed_${sport}_lite`; 
    let allPlayers = [];

    const cachedFeed = await storage.getJSON(cacheKey);
    
    if (cachedFeed && cachedFeed.data && cachedFeed.timestamp) {
      const age = Date.now() - cachedFeed.timestamp;
      if (age < 30 * 60 * 1000) {
        allPlayers = cachedFeed.data;
      }
    }

    if (allPlayers.length === 0) {
      try {
        
        const homeFeed = await getHomeFeed({ sport, limit: 50 });
        const props = Array.isArray(homeFeed?.data) ? homeFeed.data : [];
        
        const uniqueMap = new Map();
        props.forEach((item) => {
          const pid = cleanPlayerID(item.playerID || item.id);
          if (pid && !uniqueMap.has(pid)) {
            uniqueMap.set(pid, {
              playerID: pid,
              name: item.playerName,
              team: item.team || '',
              image: item.playerImage || null,
              sport: sport.toUpperCase(),
            });
          }
        });

        allPlayers = Array.from(uniqueMap.values());
        
        if (allPlayers.length > 0) {
          await storage.setJSON(cacheKey, { 
            data: allPlayers, 
            timestamp: Date.now() 
          });
        }
      } catch (err) {
        if (cachedFeed && cachedFeed.data) {
          allPlayers = cachedFeed.data;
        } else {
          throw err;
        }
      }
    }

    const q = query.toLowerCase();
    const results = allPlayers.filter(
      (item) => item.name && item.name.toLowerCase().includes(q)
    );

    return results.slice(0, limit);

  } catch (error) {
    console.error('[PlayerService] Search error:', error);
    return [];
  }
};


export const getPlayerById = async (playerId, { sport = 'nba' } = {}) => null;
export const getPlayerStats = async (playerId, { sport = 'nba', season = '2024' } = {}) => null;
export const getPlayers = async ({ sport = 'nba', limit = 50 } = {}) => [];

export const clearPlayerCache = async (type = 'all') => {
  try {
    if (type === 'all' || type === 'search') await storage.removePattern('player_search_');
    if (type === 'all' || type === 'history') await storage.removePattern('player_history_');
    if (type === 'all') {
      await storage.removePattern('grading_feed_');
    }
    console.log('[PlayerService] Cache cleared');
  } catch (error) {
    console.error('[PlayerService] Error clearing cache:', error);
  }
};

export default {
  getPlayerHistory,
  getPlayerMultiStats,
  searchPlayers,
  getPlayerById,
  getPlayerStats,
  getPlayers,
  clearPlayerCache,
}; 