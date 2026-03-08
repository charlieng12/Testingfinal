import api from './api';
import { API_CONFIG, SPORT_MAPPING } from '../constants/config';

export const getDFSProps = async ({
  sport = 'nba',
  basePlatform = 'prizepicks',
  limit,
} = {}) => {
  const mapping = SPORT_MAPPING[sport] || SPORT_MAPPING.nba;

  const params = {
    sportID: mapping.sportID,
    leagueID: mapping.leagueID,
    basePlatform,
  };

  if (typeof limit === 'number') {
    params.limit = limit;
  }

  const { data } = await api.get(API_CONFIG.ENDPOINTS.DFS_EV, {
    params,
  });

  return data;
};

export default {
  getDFSProps,
}; 