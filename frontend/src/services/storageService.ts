/**
 * localStorage Abstraction Service
 *
 * Provides a safe wrapper around localStorage with graceful degradation
 * when localStorage is unavailable (e.g., in private browsing mode).
 */

/**
 * Check if localStorage is available and accessible
 * Tests by attempting to write and read a test value
 *
 * @returns True if localStorage is available, false otherwise
 */
export const isStorageAvailable = (): boolean => {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (error) {
    return false;
  }
};

/**
 * Get an item from localStorage with JSON parsing
 * Returns default value if storage is unavailable or item doesn't exist
 *
 * @param key - The storage key
 * @param defaultValue - Default value to return if item not found
 * @returns The parsed value or default value
 */
export const getItem = <T>(key: string, defaultValue: T): T => {
  // Check if localStorage is available
  if (!isStorageAvailable()) {
    return defaultValue;
  }

  try {
    const item = localStorage.getItem(key);

    // Return default if item doesn't exist
    if (item === null) {
      return defaultValue;
    }

    // Parse and return JSON
    return JSON.parse(item) as T;
  } catch (error) {
    // Silent failure - return default value
    return defaultValue;
  }
};

/**
 * Set an item in localStorage with JSON serialization
 * Silently fails if storage is unavailable
 *
 * @param key - The storage key
 * @param value - The value to store (will be JSON serialized)
 * @returns True if successful, false otherwise
 */
export const setItem = <T>(key: string, value: T): boolean => {
  // Check if localStorage is available
  if (!isStorageAvailable()) {
    return false;
  }

  try {
    // Serialize and store value
    const serialized = JSON.stringify(value);
    localStorage.setItem(key, serialized);
    return true;
  } catch (error) {
    // Silent failure - might be quota exceeded
    return false;
  }
};

/**
 * Remove an item from localStorage
 * Silently fails if storage is unavailable
 *
 * @param key - The storage key to remove
 * @returns True if successful, false otherwise
 */
export const removeItem = (key: string): boolean => {
  if (!isStorageAvailable()) {
    return false;
  }

  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    return false;
  }
};

/**
 * Clear all items from localStorage
 * Silently fails if storage is unavailable
 *
 * @returns True if successful, false otherwise
 */
export const clear = (): boolean => {
  if (!isStorageAvailable()) {
    return false;
  }

  try {
    localStorage.clear();
    return true;
  } catch (error) {
    return false;
  }
};
