/**
 * useRecentSearches Hook
 *
 * Custom hook for managing recent search history.
 * Maintains a list of up to 5 recent searches with deduplication.
 *
 * Features:
 * - Maximum 5 recent searches
 * - Case-insensitive deduplication
 * - Moves duplicate searches to the top
 * - Persists to localStorage
 * - Graceful degradation when localStorage unavailable
 */

import { useCallback } from 'react';
import useLocalStorage from './useLocalStorage';

/**
 * Return type for useRecentSearches hook
 */
interface UseRecentSearchesReturn {
  /** Array of recent search city names (most recent first) */
  searches: string[];
  /** Function to add a new search to the list */
  addSearch: (city: string) => void;
  /** Function to clear all recent searches */
  clearSearches: () => void;
}

/**
 * Custom hook for managing recent searches
 *
 * Deduplication algorithm:
 * 1. Filter out any existing occurrence of the city (case-insensitive)
 * 2. Add the new city to the front of the array
 * 3. Limit the array to 5 items (keep most recent)
 *
 * Example:
 * - Initial: ["Paris", "London", "Tokyo"]
 * - Add "paris" → ["Paris", "London", "Tokyo"] (case-insensitive, moved to top)
 * - Add "Madrid" → ["Madrid", "Paris", "London", "Tokyo"]
 * - Add 2 more → ["City6", "City5", "Madrid", "Paris", "London"] (max 5)
 *
 * @returns Object with searches array, addSearch, and clearSearches functions
 */
function useRecentSearches(): UseRecentSearchesReturn {
  // Use localStorage to persist recent searches
  const [searches, setSearches] = useLocalStorage<string[]>('recentSearches', []);

  /**
   * Add a new search to the recent searches list
   *
   * Algorithm:
   * 1. Remove existing occurrence (case-insensitive comparison)
   * 2. Add new city to the front
   * 3. Limit to 5 items
   *
   * @param city - City name to add to recent searches
   */
  const addSearch = useCallback((city: string) => {
    setSearches((prevSearches) => {
      // Filter out existing occurrence (case-insensitive)
      // This ensures duplicates move to top instead of appearing twice
      const filtered = prevSearches.filter(
        (search) => search.toLowerCase() !== city.toLowerCase()
      );

      // Add new city to front
      const updated = [city, ...filtered];

      // Limit to 5 items (keep most recent)
      return updated.slice(0, 5);
    });
  }, [setSearches]);

  /**
   * Clear all recent searches
   * Useful for privacy or testing purposes
   */
  const clearSearches = useCallback(() => {
    setSearches([]);
  }, [setSearches]);

  return {
    searches,
    addSearch,
    clearSearches
  };
}

export default useRecentSearches;
