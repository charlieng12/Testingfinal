import api from './api';
import { API_CONFIG } from '../constants';
import { dummyProps } from '../data';

export const getPlayerProps = async (playerId, { useMock = __DEV__ } = {}) => {
  if (useMock) {
    return dummyProps.filter((p) => p.playerId === playerId);
  }

  const { data } = await api.get(API_CONFIG.ENDPOINTS.PROPS, {
    params: { playerId },
  });
  return data;
};

export const getPropHistory = async (playerId, propId, { useMock = __DEV__ } = {}) => {
  if (useMock) {
    const match = dummyProps.find(
      (p) => p.playerId === playerId && p.prop.id === propId
    );
    return match?.stats?.lastGames || [];
  }

  const url = `${API_CONFIG.ENDPOINTS.PROPS}/${playerId}/${propId}/history`;
  const { data } = await api.get(url);
  return data;
};

export default {
  getPlayerProps,
  getPropHistory,
}; 