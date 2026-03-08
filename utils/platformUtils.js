import { Platform } from 'react-native';

export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';
export const isWeb = Platform.OS === 'web';

export const platformSelect = (map) => Platform.select(map);

export default {
  isIOS,
  isAndroid,
  isWeb,
  platformSelect,
}; 