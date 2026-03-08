import { format as formatDateFn } from './dateUtils';

export const formatPercentage = (value, { decimals = 0 } = {}) => {
  if (value === null || value === undefined || Number.isNaN(value)) return '--';
  return `${value.toFixed(decimals)}%`;
};

export const formatLine = (overUnder = 'over', line) => {
  if (line === null || line === undefined) return '--';
  const prefix = overUnder?.toUpperCase()?.startsWith('U') ? 'U' : 'O';
  return `${prefix} ${line}`;
};

export const formatGameTime = (timeStr) => timeStr || '--';

export const formatShortDate = (dateStr) => {
  if (!dateStr) return '--';
  return formatDateFn(dateStr, 'MMM d');
};

export const formatCurrency = (value, currency = 'USD') => {
  if (value === null || value === undefined || Number.isNaN(value)) return '--';
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `$${value}`;
  }
};

export const formatNameShort = (name = '') => {
  const parts = name.split(' ');
  if (parts.length === 1) return name;
  return `${parts[0][0]}. ${parts[1]}`;
};

export default {
  formatPercentage,
  formatLine,
  formatGameTime,
  formatShortDate,
  formatCurrency,
  formatNameShort,
}; 