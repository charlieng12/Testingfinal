const LOG_LEVELS = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

const CURRENT_LEVEL = __DEV__ ? LOG_LEVELS.debug : LOG_LEVELS.info;

const shouldLog = (level) => level >= CURRENT_LEVEL;

export const debug = (...args) => {
  if (shouldLog(LOG_LEVELS.debug)) {
    // eslint-disable-next-line no-console
    console.log('[DEBUG]', ...args);
  }
};

export const info = (...args) => {
  if (shouldLog(LOG_LEVELS.info)) {
    // eslint-disable-next-line no-console
    console.log('[INFO]', ...args);
  }
};

export const warn = (...args) => {
  if (shouldLog(LOG_LEVELS.warn)) {
    // eslint-disable-next-line no-console
    console.warn('[WARN]', ...args);
  }
};

export const error = (...args) => {
  if (shouldLog(LOG_LEVELS.error)) {
    // eslint-disable-next-line no-console
    console.error('[ERROR]', ...args);
  }
};

export default {
  debug,
  info,
  warn,
  error,
}; 