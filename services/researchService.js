import api from './api';
import { API_CONFIG, getSportLeagueParams, FEATURES, LIMITS } from '../constants';

/**
 * Get Upcoming Events
 * @param {Object} params
 * @param {string} params.sport - Sport ID
 * @param {number} params.limit - Number of events
 * @param {boolean} params.useMock - Use mock data
 * @returns {Promise<Array>}
 */
export const getUpcomingEvents = async ({ 
  sport = 'nba',
  limit = LIMITS.DEFAULT_EVENTS_LIMIT,
  useMock = FEATURES.USE_MOCK_DATA,
} = {}) => {
  if (useMock) {
    console.log('[Research] Using mock events');
    return getMockEvents(sport);
  }

  try {
    const { sportID, leagueID } = getSportLeagueParams(sport);
    
    console.log('[Research] Fetching events:', { sportID, leagueID, limit });
    
    const { data } = await api.get(API_CONFIG.ENDPOINTS.EVENTS_UPCOMING, {
      params: { sportID, leagueID, limit },
    });
    
    console.log('[Research] Events received:', data?.length || 0);
    
    return data || [];
  } catch (error) {
    console.error('[Research] Events Error:', error?.response?.data || error.message);
    
    if (__DEV__) {
      return getMockEvents(sport);
    }
    
    throw error;
  }
};

/**
 * Get Single Event by ID
 * @param {string} eventId
 * @param {Object} params
 * @returns {Promise<Object|null>}
 */
export const getEventById = async (eventId, { 
  useMock = FEATURES.USE_MOCK_DATA,
} = {}) => {
  if (!eventId) {
    console.warn('[Research] getEventById: eventId required');
    return null;
  }

  if (useMock) {
    return getMockEventById(eventId);
  }

  try {
    console.log('[Research] Fetching event:', eventId);
    
    const { data } = await api.get(`${API_CONFIG.ENDPOINTS.EVENT_BY_ID}/${eventId}`);
    
    return data || null;
  } catch (error) {
    console.error('[Research] Event Error:', error?.response?.data || error.message);
    return null;
  }
};

/**
 * Get Props for Event + Player
 * @param {string} eventId
 * @param {string} playerID
 * @param {Object} params
 * @returns {Promise<Array>}
 */
export const getEventProps = async (eventId, playerID, { 
  useMock = FEATURES.USE_MOCK_DATA,
} = {}) => {
  if (!eventId) {
    console.warn('[Research] getEventProps: eventId required');
    return [];
  }

  if (useMock) {
    return getMockProps(playerID);
  }

  try {
    console.log('[Research] Fetching props:', { eventId, playerID });
    
    const { data } = await api.get(
      `${API_CONFIG.ENDPOINTS.EVENT_PROPS}/${eventId}/props`,
      { params: { playerID } }
    );
    
    console.log('[Research] Props received:', data?.length || 0);
    
    return data || [];
  } catch (error) {
    console.error('[Research] Props Error:', error?.response?.data || error.message);
    return [];
  }
};

/**
 * Get Player History (Stats over games)
 * @param {Object} params
 * @returns {Promise<Array>}
 */
export const getPlayerHistory = async ({ 
  sport = 'nba',
  playerID,
  statID = 'points',
  games = 15,
  days = 120,
  forceRefresh = false,
  useMock = FEATURES.USE_MOCK_DATA,
} = {}) => {
  if (!playerID) {
    console.warn('[Research] getPlayerHistory: playerID required');
    return [];
  }

  if (useMock) {
    return getMockHistory(games);
  }

  try {
    const { sportID, leagueID } = getSportLeagueParams(sport);
    
    console.log('[Research] Fetching history:', { playerID, statID, games });
    
    const { data } = await api.get(API_CONFIG.ENDPOINTS.PLAYER_HISTORY, {
      params: { 
        sportID, 
        leagueID, 
        playerID, 
        statID, 
        games, 
        days, 
        forceRefresh,
      },
    });
    
    console.log('[Research] History received:', data?.length || 0, 'games');
    
    return data || [];
  } catch (error) {
    console.error('[Research] History Error:', error?.response?.data || error.message);
    return getMockHistory(games);
  }
};

// MOCK DATA HELPERS

const getMockEvents = (sport) => {
  return [
    {
      id: 'event_1',
      eventID: 'event_1',
      homeTeam: 'Lakers',
      awayTeam: 'Warriors',
      homeAbbr: 'LAL',
      awayAbbr: 'GSW',
      gameTime: '7:30 PM',
      gameDate: new Date().toISOString(),
      sport: sport,
    },
    {
      id: 'event_2',
      eventID: 'event_2',
      homeTeam: 'Celtics',
      awayTeam: 'Heat',
      homeAbbr: 'BOS',
      awayAbbr: 'MIA',
      gameTime: '8:00 PM',
      gameDate: new Date().toISOString(),
      sport: sport,
    },
  ];
};

const getMockEventById = (eventId) => {
  return {
    id: eventId,
    eventID: eventId,
    homeTeam: 'Lakers',
    awayTeam: 'Warriors',
    homeAbbr: 'LAL',
    awayAbbr: 'GSW',
    gameTime: '7:30 PM',
    venue: 'Crypto.com Arena',
    players: [],
  };
};

const getMockProps = (playerID) => {
  return [
    {
      propID: 'prop_1',
      playerID: playerID,
      statType: 'Points',
      line: 25.5,
      overUnder: 'Over',
      odds: '-110',
      hitRate: 75,
    },
    {
      propID: 'prop_2',
      playerID: playerID,
      statType: 'Rebounds',
      line: 8.5,
      overUnder: 'Over',
      odds: '-115',
      hitRate: 68,
    },
  ];
};

const getMockHistory = (games = 15) => {
  return Array.from({ length: games }, (_, i) => ({
    gameNumber: i + 1,
    value: Math.floor(Math.random() * 15) + 18,
    date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    opponent: ['GSW', 'BOS', 'MIA', 'DEN', 'PHX'][i % 5],
    isHome: i % 2 === 0,
    hit: Math.random() > 0.3,
  }));
};

/**
 * Transform event data from API
 */
export const transformEvent = (apiEvent) => {
  if (!apiEvent) return null;
  
  return {
    id: apiEvent.eventID || apiEvent.id,
    homeTeam: {
      name: apiEvent.homeTeam || apiEvent.homeTeamName,
      abbr: apiEvent.homeAbbr || apiEvent.homeTeamAbbreviation,
    },
    awayTeam: {
      name: apiEvent.awayTeam || apiEvent.awayTeamName,
      abbr: apiEvent.awayAbbr || apiEvent.awayTeamAbbreviation,
    },
    gameTime: apiEvent.gameTime || apiEvent.eventTime,
    gameDate: apiEvent.gameDate,
    venue: apiEvent.venue || '',
    status: apiEvent.status || 'scheduled',
  };
};

export default {
  getUpcomingEvents,
  getEventById,
  getEventProps,
  getPlayerHistory,
  transformEvent,
}; 