import api from './api';
import { API_CONFIG, SPORT_MAPPING } from '../constants/config';

/**
 * Get graded props feed (Home / Leaderboard / Streaking).
 *
 * @param {Object} params
 * @param {string} params.sport - internal sport id (nba, nfl, mlb, nhl)
 * @param {string} [params.sort] - optional sort key (e.g. 'L25')
 * @param {number} [params.limit] - optional limit for number of props
 * @returns {Promise<Object>} backend response (message, count, data[])
 */
export const getPropsFeed = async ({
  sport = 'nba',
  sort,
  limit,
} = {}) => {
  const mapping = SPORT_MAPPING[sport] || SPORT_MAPPING.nba;

  const params = {
    sportID: mapping.sportID,
    leagueID: mapping.leagueID,
  };

  if (sort) {
    params.sort = sort;
  }
  if (typeof limit === 'number') {
    params.limit = limit;
  }

  // Final URL: https://crashoutbets.com/api/grading/props?sportID=...&leagueID=...
  const { data } = await api.get(
    API_CONFIG.ENDPOINTS.GRADING_PROPS,
    { params }
  );

  return data;
};

/**
 * Convenience: Home Page feed (no explicit sort).
 */
export const getHomeFeed = async (options = {}) =>
  getPropsFeed({ ...options, sort: undefined });

/**
 * Convenience: Leaderboard/Streaking feed sorted by L25 hit rate.
 */
export const getL25Leaderboard = async (options = {}) =>
  getPropsFeed({ ...options, sort: 'L25' });

export default {
  getPropsFeed,
  getHomeFeed,
  getL25Leaderboard,
}; 