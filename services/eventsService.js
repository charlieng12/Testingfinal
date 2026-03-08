import api from './api';
import { API_CONFIG, SPORT_MAPPING } from '../constants/config';
import storage from './storage';

/**
 * Get upcoming events
 * @param {Object} params - Request parameters
 * @param {string} params.sport - Internal sport ID (e.g., 'nba')
 * @param {number} params.limit - Max number of events
 * @returns {Promise<Array>} Array of upcoming events
 */
export const getUpcomingEvents = async ({ 
  sport = 'nba', 
  limit = 10 
} = {}) => {
  try {
    // Check cache first
    const cacheKey = `events_${sport}_${limit}`;
    const cached = await storage.getJSON(cacheKey);
    
    if (cached && cached.timestamp) {
      const age = Date.now() - cached.timestamp;
      const MAX_AGE = 15 * 60 * 1000; // 15 minutes
      
      if (age < MAX_AGE) {
        console.log('[Events] Using cached data');
        return cached.data;
      }
    }

    // Map internal sport ID to API format
    const sportMapping = SPORT_MAPPING[sport] || SPORT_MAPPING.nba;
    
    // Make API call
    const { data } = await api.get(API_CONFIG.ENDPOINTS.EVENTS_UPCOMING, {
      params: {
        sportID: sportMapping.sportID,
        leagueID: sportMapping.leagueID,
        limit,
      },
    });

    // Cache the response
    await storage.setJSON(cacheKey, {
      data,
      timestamp: Date.now(),
    });

    return data;
  } catch (error) {
    console.error('[Events] Error fetching upcoming events:', error);
    
    // Return cached data if available on error
    const cacheKey = `events_${sport}_${limit}`;
    const cached = await storage.getJSON(cacheKey);
    if (cached?.data) {
      console.log('[Events] Returning stale cache due to error');
      return cached.data;
    }
    
    throw error;
  }
};

/**
 * Get single event by ID
 * @param {string} eventId - Event ID
 * @returns {Promise<Object>} Event details
 */
export const getEventById = async (eventId) => {
  try {
    if (!eventId) {
      throw new Error('Event ID is required');
    }

    // Check cache
    const cacheKey = `event_${eventId}`;
    const cached = await storage.getJSON(cacheKey);
    
    if (cached && cached.timestamp) {
      const age = Date.now() - cached.timestamp;
      const MAX_AGE = 5 * 60 * 1000; // 5 minutes
      
      if (age < MAX_AGE) {
        console.log('[Events] Using cached event details');
        return cached.data;
      }
    }

    // Make API call
    const url = API_CONFIG.ENDPOINTS.EVENT_BY_ID.replace(':eventId', eventId);
    const { data } = await api.get(url);

    // Cache the response
    await storage.setJSON(cacheKey, {
      data,
      timestamp: Date.now(),
    });

    return data;
  } catch (error) {
    console.error('[Events] Error fetching event by ID:', error);
    
    // Return cached data if available
    const cacheKey = `event_${eventId}`;
    const cached = await storage.getJSON(cacheKey);
    if (cached?.data) {
      console.log('[Events] Returning stale cache due to error');
      return cached.data;
    }
    
    throw error;
  }
};

/**
 * Get props for a specific event and player
 * @param {string} eventId - Event ID
 * @param {string} playerId - Player ID
 * @returns {Promise<Array>} Array of props
 */
export const getEventProps = async (eventId, playerId) => {
  try {
    if (!eventId) {
      throw new Error('Event ID is required');
    }

    // Build cache key
    const cacheKey = playerId 
      ? `props_${eventId}_${playerId}` 
      : `props_${eventId}_all`;
    
    // Check cache
    const cached = await storage.getJSON(cacheKey);
    if (cached && cached.timestamp) {
      const age = Date.now() - cached.timestamp;
      const MAX_AGE = 5 * 60 * 1000; // 5 minutes
      
      if (age < MAX_AGE) {
        console.log('[Events] Using cached props');
        return cached.data;
      }
    }

    // Make API call
    const url = API_CONFIG.ENDPOINTS.EVENT_PROPS.replace(':eventId', eventId);
    const params = playerId ? { playerID: playerId } : {};
    
    const { data } = await api.get(url, { params });

    // Cache the response
    await storage.setJSON(cacheKey, {
      data,
      timestamp: Date.now(),
    });

    return data;
  } catch (error) {
    console.error('[Events] Error fetching event props:', error);
    
    // Return cached data if available
    const cacheKey = playerId 
      ? `props_${eventId}_${playerId}` 
      : `props_${eventId}_all`;
    const cached = await storage.getJSON(cacheKey);
    if (cached?.data) {
      console.log('[Events] Returning stale cache due to error');
      return cached.data;
    }
    
    throw error;
  }
};

/**
 * Clear events cache
 * @param {string} type - Cache type ('events', 'props', or 'all')
 */
export const clearEventsCache = async (type = 'all') => {
  try {
    if (type === 'all' || type === 'events') {
      // Clear event caches
      await storage.removeItem('events_*');
      await storage.removeItem('event_*');
    }
    
    if (type === 'all' || type === 'props') {
      // Clear props caches
      await storage.removeItem('props_*');
    }
    
    console.log('[Events] Cache cleared');
  } catch (error) {
    console.error('[Events] Error clearing cache:', error);
  }
};

export default {
  getUpcomingEvents,
  getEventById,
  getEventProps,
  clearEventsCache,
};