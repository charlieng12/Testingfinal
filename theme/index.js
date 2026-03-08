import colors from './colors';
import typography, {
  fontFamily,
  fontSize,
  lineHeight,
  fontWeight,
  letterSpacing,
} from './typography';
import spacingModule, {
  spacing,
  layout,
  borderRadius,
  sizes,
  hitArea,
} from './spacing';
import shadows from './shadows';
import globalStyles from './globalStyles';

// Named exports
export {
  colors,
  typography,
  fontFamily,
  fontSize,
  lineHeight,
  fontWeight,
  letterSpacing,
  spacing,
  layout,
  borderRadius,
  sizes,
  hitArea,
  shadows,
  globalStyles,
};

// Default theme object (if someone imports default)
const theme = {
  colors,
  typography,
  fontFamily,
  fontSize,
  lineHeight,
  fontWeight,
  letterSpacing,
  spacing,
  layout,
  borderRadius,
  sizes,
  hitArea,
  shadows,
  globalStyles,
};

export default theme; 