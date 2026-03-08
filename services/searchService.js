import api from './api';
import { API_CONFIG } from '../constants';
import { dummyPlayers, dummyProps } from '../data';

export const search = async (query, { sport = 'nba', useMock = __DEV__ } = {}) => {
  if (!query) return { players: [], props: [] };

  if (useMock) {
    const q = query.toLowerCase();
    const players = dummyPlayers.filter(
      (p) =>
        p.sport === sport &&
        (p.name.toLowerCase().includes(q) ||
          p.team.toLowerCase().includes(q))
    );

    const props = dummyProps.filter(
      (p) =>
        p.player?.sport === sport &&
        (p.player?.name.toLowerCase().includes(q) ||
          p.prop?.type.toLowerCase().includes(q))
    );

    return { players, props };
  }

  const { data } = await api.get(API_CONFIG.ENDPOINTS.PLAYER_SEARCH, {
    params: { q: query, sport, includeProps: true },
  });
  return data;
};

export default {
  search,
}; 