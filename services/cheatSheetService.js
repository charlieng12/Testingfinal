import api from './api';
import { API_CONFIG } from '../constants';
import { bestOvers, bestUnders, propsToAvoid } from '../data';

export const getCheatSheet = async ({ sport = 'nba', useMock = __DEV__ } = {}) => {
  if (useMock) {
    return {
      bestOvers,
      bestUnders,
      propsToAvoid,
    };
  }

  const { data } = await api.get(API_CONFIG.ENDPOINTS.CHEAT_SHEET, {
    params: { sport },
  });
  return data;
};

export const getBestOvers = async (params) => {
  const data = await getCheatSheet(params);
  return data.bestOvers || [];
};

export const getBestUnders = async (params) => {
  const data = await getCheatSheet(params);
  return data.bestUnders || [];
};

export const getPropsToAvoid = async (params) => {
  const data = await getCheatSheet(params);
  return data.propsToAvoid || [];
};

export default {
  getCheatSheet,
  getBestOvers,
  getBestUnders,
  getPropsToAvoid,
}; 