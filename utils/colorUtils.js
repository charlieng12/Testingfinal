import { colors } from '../theme';

const clamp = (v, min = 0, max = 255) => Math.min(max, Math.max(min, v));

const hexToRgb = (hex) => {
  if (!hex) return null;
  let clean = hex.replace('#', '');
  if (clean.length === 3) {
    clean = clean
      .split('')
      .map((c) => c + c)
      .join('');
  }
  const num = parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
};

export const withAlpha = (hex, alpha = 1) => {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
};

export const lighten = (hex, amount = 0.1) => {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const factor = 1 + amount;
  return `#${[
    clamp(Math.round(rgb.r * factor)).toString(16).padStart(2, '0'),
    clamp(Math.round(rgb.g * factor)).toString(16).padStart(2, '0'),
    clamp(Math.round(rgb.b * factor)).toString(16).padStart(2, '0'),
  ].join('')}`;
};

export const darken = (hex, amount = 0.1) => lighten(hex, -amount);

/**
 * Choose a contrasting text color (light/dark) for a given background.
 */
export const getContrastTextColor = (hex) => {
  const rgb = hexToRgb(hex);
  if (!rgb) return colors.textPrimary;
  // Luminance formula
  const luminance =
    (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
  return luminance > 0.6 ? colors.textInverse : colors.textPrimary;
};

export default {
  withAlpha,
  lighten,
  darken,
  getContrastTextColor,
}; 