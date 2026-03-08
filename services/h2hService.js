import api from './api';
import { API_CONFIG, SPORT_MAPPING } from '../constants/config';

/**
 * Get today's H2H feed.
 *
 * @param {Object} params
 * @param {string} params.sport - internal sport id (nba, nfl, mlb, nhl)
 * @param {number} params.limitPlayers - max number of players
 * @returns {Promise<any>} backend response
 */
export const getTodayH2H = async ({
  sport = 'nba',
  limitPlayers = 50,
} = {}) => {
  try {
    const mapping = SPORT_MAPPING[sport] || SPORT_MAPPING.nba;

    const params = {
      sportID: mapping.sportID,
      leagueID: mapping.leagueID,
      limitPlayers,
    };

    const { data } = await api.get(
      API_CONFIG.ENDPOINTS.H2H_TODAY,
      { params }
    );

    // API returns raw H2H data; no grading/EV here.
    return data;
  } catch (error) {
    console.error('[H2H Service] Error:', error);
    throw error;
  }
};

export default {
  getTodayH2H,
}; 