export const toNumber = (value, fallback = 0) => {
  const n = Number(value);
  return Number.isNaN(n) ? fallback : n;
};

export const roundTo = (value, decimals = 0) => {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
};

export const clamp = (value, min, max) =>
  Math.min(max, Math.max(min, value));

export default {
  toNumber,
  roundTo,
  clamp,
};