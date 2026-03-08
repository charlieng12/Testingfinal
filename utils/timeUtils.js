export const secondsToMinutes = (seconds = 0) =>
  Math.round(seconds / 60);

export const formatMinutes = (minutes) => `${minutes} min`;

export const parseGameTime = (timeStr) => timeStr || '--';

export default {
  secondsToMinutes,
  formatMinutes,
  parseGameTime,
}; 