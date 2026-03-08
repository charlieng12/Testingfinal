export const toDate = (value) => {
  if (!value) return null;
  if (value instanceof Date) return value;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
};

export const format = (value, pattern = 'MMM d, yyyy') => {
  const d = toDate(value);
  if (!d) return '--';

  const day = d.getDate();
  const month = d.toLocaleString('en-US', { month: 'short' });
  const year = d.getFullYear();

  switch (pattern) {
    case 'MMM d':
      return `${month} ${day}`;
    case 'MMM d, yyyy':
    default:
      return `${month} ${day}, ${year}`;
  }
};

export const isToday = (value) => {
  const d = toDate(value);
  if (!d) return false;
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
};

export const differenceInDays = (a, b) => {
  const d1 = toDate(a);
  const d2 = toDate(b);
  if (!d1 || !d2) return 0;
  const diffMs = d2.getTime() - d1.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
};

export default {
  toDate,
  format,
  isToday,
  differenceInDays,
}; 