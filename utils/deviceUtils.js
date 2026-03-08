import { Dimensions, PixelRatio } from 'react-native';

const { width, height } = Dimensions.get('window');

export const deviceWidth = width;
export const deviceHeight = height;

export const isSmallDevice = width < 360;
export const isLargeDevice = width > 414;

export const scaleFont = (size) => {
  const scale = width / 375; // base iPhone width
  const newSize = size * scale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

export default {
  deviceWidth,
  deviceHeight,
  isSmallDevice,
  isLargeDevice,
  scaleFont,
}; 