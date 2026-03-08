export const noop = () => {};

export const sleep = (ms = 0) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const isNil = (v) => v === null || v === undefined;

export const isEmpty = (v) => {
  if (isNil(v)) return true;
  if (typeof v === 'string') return v.trim().length === 0;
  if (Array.isArray(v)) return v.length === 0;
  if (typeof v === 'object') return Object.keys(v).length === 0;
  return false;
};

export const clone = (obj) => JSON.parse(JSON.stringify(obj));

export const debounce = (fn, delay = 300) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
};

export const throttle = (fn, limit = 200) => {
  let inThrottle = false;
  let lastArgs;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
        if (lastArgs) {
          fn(...lastArgs);
          lastArgs = null;
        }
      }, limit);
    } else {
      lastArgs = args;
    }
  };
};

export default {
  noop,
  sleep,
  isNil,
  isEmpty,
  clone,
  debounce,
  throttle,
}; 