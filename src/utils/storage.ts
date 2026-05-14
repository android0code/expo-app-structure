import AsyncStorage from '@react-native-async-storage/async-storage';

// ─── Keys ────────────────────────────────────────────────────────────────────

export const STORAGE_KEYS = {
  USER: 'app_user',
  THEME: 'app_theme',
  IS_AUTHENTICATED: 'app_is_authenticated',
};

// ─── Helpers (Async) ──────────────────────────────────────────────────────────

/**
 * Save an object to storage
 */
export const saveObject = async (key: string, value: any) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Error saving to storage:', e);
  }
};

/**
 * Get an object from storage
 */
export const getObject = async <T>(key: string): T | null => {
  try {
    const data = await AsyncStorage.getItem(key);
    if (!data) return null;
    return JSON.parse(data) as T;
  } catch (e) {
    console.error('Error reading from storage:', e);
    return null;
  }
};

/**
 * Save a string
 */
export const saveString = async (key: string, value: string) => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (e) {
    console.error('Error saving string to storage:', e);
  }
};

/**
 * Get a string
 */
export const getString = async (key: string): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(key);
  } catch (e) {
    console.error('Error reading string from storage:', e);
    return null;
  }
};

/**
 * Remove a key
 */
export const removeKey = async (key: string) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
    console.error('Error removing from storage:', e);
  }
};

/**
 * Clear all storage
 */
export const clearStorage = async () => {
  try {
    await AsyncStorage.clear();
  } catch (e) {
    console.error('Error clearing storage:', e);
  }
};
