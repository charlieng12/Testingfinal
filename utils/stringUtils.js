export const capitalize = (str = '') =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : '';

export const toTitleCase = (str = '') =>
  str
    .toLowerCase()
    .split(' ')
    .filter(Boolean)
    .map((w) => capitalize(w))
    .join(' ');

export const truncate = (str = '', maxLength = 40) =>
  str.length > maxLength ? `${str.slice(0, maxLength - 1)}…` : str;

export const slugify = (str = '') =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-');

export default {
  capitalize,
  toTitleCase,
  truncate,
  slugify,
};