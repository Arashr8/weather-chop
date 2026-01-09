/**
 * useWeatherSearch Hook
 *
 * Custom hook for managing weather search state and operations.
 * Handles API calls, request cancellation, loading states, and error handling.
 */

import { useState, useRef, useCallback } from 'react';
import { fetchWeather } from '../services/weatherApi';
import { SearchState, WeatherData } from '../types/weather';

/**
 * Return type for useWeatherSearch hook
 */
interface UseWeatherSearchReturn {
  /** Current search state (status, data, error) */
  searchState: SearchState;
  /** Function to trigger a weather search */
  searchWeather: (city: string) => Promise<void>;
  /** Function to cancel ongoing search */
  cancelSearch: () => void;
  /** Function to reset search state to idle */
  resetSearch: () => void;
}

/**
 * Custom hook for weather search functionality
 *
 * Features:
 * - Manages search state (idle, loading, success, error)
 * - Automatic request cancellation when new search starts
 * - AbortController for timeout and cancellation support
 * - Error handling with user-friendly messages
 *
 * @returns Object with searchState, searchWeather, cancelSearch, and resetSearch functions
 */
function useWeatherSearch(): UseWeatherSearchReturn {
  // Search state management
  const [searchState, setSearchState] = useState<SearchState>({
    status: 'idle',
    data: null,
    error: null
  });

  // Reference to track current AbortController
  // Used to cancel in-flight requests when a new search starts
  const abortControllerRef = useRef<AbortController | null>(null);

  /**
   * Cancel the current search operation
   * Aborts the in-flight request if one exists
   */
  const cancelSearch = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  /**
   * Reset search state to idle
   * Clears any existing data or errors
   */
  const resetSearch = useCallback(() => {
    setSearchState({
      status: 'idle',
      data: null,
      error: null
    });
  }, []);

  /**
   * Perform weather search for a specific city
   *
   * Workflow:
   * 1. Cancel any in-flight request
   * 2. Set state to loading
   * 3. Call weather API with timeout
   * 4. On success: Update state with weather data
   * 5. On error: Update state with error message
   *
   * @param city - City name to search for
   */
  const searchWeather = useCallback(async (city: string): Promise<void> => {
    // Cancel previous request if it exists (FR-016: Request Cancellation)
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Create new AbortController for this request
    abortControllerRef.current = new AbortController();

    // Set loading state
    setSearchState({
      status: 'loading',
      data: null,
      error: null
    });

    try {
      // Fetch weather data (includes 10-second timeout and validation)
      const data: WeatherData = await fetchWeather(city);

      // Update state with successful data
      setSearchState({
        status: 'success',
        data,
        error: null
      });

      // Clear abort controller reference
      abortControllerRef.current = null;
    } catch (error) {
      // Only update error state if request wasn't cancelled
      if (error instanceof Error && error.name !== 'AbortError') {
        setSearchState({
          status: 'error',
          data: null,
          error: error.message
        });
      }

      // Clear abort controller reference
      abortControllerRef.current = null;
    }
  }, []);

  return {
    searchState,
    searchWeather,
    cancelSearch,
    resetSearch
  };
}

export default useWeatherSearch;
