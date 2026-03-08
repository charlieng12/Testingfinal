import api from './api';
import { API_CONFIG } from '../constants';
import { trendingProps, hotStreaks } from '../data';

export const getTrendingProps = async ({ sport = 'nba', useMock = __DEV__ } = {}) => {
  if (useMock) {
    return trendingProps.filter((t) => t.player?.sport === sport);
  }

  const { data } = await api.get(API_CONFIG.ENDPOINTS.TRENDING_PROPS, {
    params: { sport },
  });
  return data;
};

export const getHotStreaks = async ({ sport = 'nba', useMock = __DEV__ } = {}) => {
  if (useMock) {
    return hotStreaks.filter((h) => h.player?.sport === sport);
  }

  const { data } = await api.get(API_CONFIG.ENDPOINTS.HOT_STREAKS, {
    params: { sport },
  });
  return data;
};

export default {
  getTrendingProps,
  getHotStreaks,
}; 