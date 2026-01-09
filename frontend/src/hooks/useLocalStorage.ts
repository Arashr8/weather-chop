/**
 * useLocalStorage Hook
 *
 * Custom hook for managing localStorage with automatic JSON serialization
 * and graceful degradation when localStorage is unavailable.
 *
 * Features:
 * - Generic type support for type-safe storage
 * - Automatic JSON serialization/deserialization
 * - Silent failure when localStorage is unavailable (private browsing, disabled, quota exceeded)
 * - React state synchronization
 */

import { useState, useEffect, useCallback } from 'react';
import { getItem, setItem } from '../services/storageService';

/**
 * Return type for useLocalStorage hook
 */
type UseLocalStorageReturn<T> = [
  T,
  (value: T | ((prev: T) => T)) => void
];

/**
 * Custom hook for localStorage with graceful degradation
 *
 * When localStorage is unavailable:
 * - Falls back to in-memory state (works during session only)
 * - No errors thrown, app continues to function
 * - Data is not persisted across page reloads
 *
 * @param key - The localStorage key
 * @param initialValue - Default value if key doesn't exist
 * @returns Tuple of [value, setValue] similar to useState
 *
 * @example
 * ```typescript
 * const [lastCity, setLastCity] = useLocalStorage<string>('lastCity', '');
 * const [searches, setSearches] = useLocalStorage<string[]>('recentSearches', []);
 * ```
 */
function useLocalStorage<T>(key: string, initialValue: T): UseLocalStorageReturn<T> {
  // Initialize state with value from localStorage or default
  const [storedValue, setStoredValue] = useState<T>(() => {
    return getItem<T>(key, initialValue);
  });

  /**
   * Update both state and localStorage
   * Supports both direct values and updater functions (like useState)
   *
   * @param value - New value or updater function
   */
  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    setStoredValue((prev) => {
      // Calculate new value (support updater function pattern)
      const newValue = value instanceof Function ? value(prev) : value;

      // Attempt to save to localStorage (silently fails if unavailable)
      setItem<T>(key, newValue);

      return newValue;
    });
  }, [key]);

  // Sync state with localStorage when key changes
  useEffect(() => {
    const currentValue = getItem<T>(key, initialValue);
    setStoredValue(currentValue);
  }, [key, initialValue]);

  return [storedValue, setValue];
}

export default useLocalStorage;
