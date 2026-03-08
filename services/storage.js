import AsyncStorage from '@react-native-async-storage/async-storage';

export const setItem = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, String(value));
  } catch (error) {
    console.warn('Storage setItem error:', key, error?.message || error);
  }
};

export const getItem = async (key) => {
  try {
    const v = await AsyncStorage.getItem(key);
    return v;
  } catch (error) {
    console.warn('Storage getItem error:', key, error?.message || error);
    return null;
  }
};

export const setJSON = async (key, value) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (error) {
    if (error.message && error.message.includes('CursorWindow')) {
      console.warn('Storage setJSON error: Data too large for AsyncStorage (2MB limit). Skipping cache for:', key);
    } else {
      console.warn('Storage setJSON error:', key, error?.message || error);
    }
  }
};

export const getJSON = async (key) => {
  try {
    const v = await AsyncStorage.getItem(key);
    return v ? JSON.parse(v) : null;
  } catch (error) {
    if (error.message && error.message.includes('CursorWindow')) {
      console.warn('Storage getJSON error: Data too large to retrieve.', key);
      await removeItem(key);
    } else {
      console.warn('Storage getJSON error:', key, error?.message || error);
    }
    return null;
  }
};

export const removeItem = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.warn('Storage removeItem error:', key, error?.message || error);
  }
};

export const removePattern = async (pattern) => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const keysToRemove = keys.filter(key => key.includes(pattern));
    if (keysToRemove.length > 0) {
      await AsyncStorage.multiRemove(keysToRemove);
    }
  } catch (error) {
    console.warn('Storage removePattern error:', error?.message || error);
  }
};

export const clearAll = async () => {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.warn('Storage clearAll error:', error?.message || error);
  }
};

export default {
  setItem,
  getItem,
  setJSON,
  getJSON,
  removeItem,
  removePattern,
  clearAll,
}; 