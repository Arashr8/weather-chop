/**
 * Weather API Service
 *
 * Handles communication with the backend weather API.
 * Includes timeout handling, request cancellation, and response validation.
 */

import { API_BASE_URL } from '../config/api';
import { getErrorMessage } from '../utils/errorMessages';
import { WeatherData } from '../types/weather';

/**
 * Fetch wrapper with timeout support using AbortController
 * Automatically aborts the request if it exceeds the specified timeout
 *
 * @param url - The URL to fetch
 * @param options - Fetch options (headers, method, etc.)
 * @param timeout - Timeout in milliseconds (default: 10000ms)
 * @returns The fetch response
 * @throws Error with name 'AbortError' if timeout is reached
 */
export const fetchWithTimeout = async (
  url: string,
  options: RequestInit = {},
  timeout: number = 10000
): Promise<Response> => {
  // Create AbortController for timeout handling
  const controller = new AbortController();

  // Set timeout to abort the request
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, timeout);

  try {
    // Perform fetch with abort signal
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });

    // Clear timeout on successful response
    clearTimeout(timeoutId);

    return response;
  } catch (error) {
    // Clear timeout on error
    clearTimeout(timeoutId);

    // Re-throw the error (could be AbortError or network error)
    throw error;
  }
};

/**
 * Validate weather data structure from API response
 * Ensures all required fields exist and have correct types
 * Uses TypeScript type guard pattern
 *
 * @param data - The weather data object to validate
 * @returns True if data is valid WeatherData, false otherwise
 */
export const validateWeatherData = (data: any): data is WeatherData => {
  // Check if data is an object
  if (!data || typeof data !== 'object') {
    return false;
  }

  // List of required fields
  const requiredFields: (keyof WeatherData)[] = [
    'city',
    'temperature',
    'description',
    'humidity',
    'windSpeed',
    'timestamp',
    'unitGroup'
  ];

  // Check all required fields exist and are not null/undefined
  for (const field of requiredFields) {
    if (data[field] === undefined || data[field] === null) {
      return false;
    }
  }

  // Type validation
  if (typeof data.city !== 'string' || data.city.trim() === '') {
    return false;
  }

  if (typeof data.temperature !== 'number') {
    return false;
  }

  if (typeof data.description !== 'string' || data.description.trim() === '') {
    return false;
  }

  if (typeof data.humidity !== 'number' || data.humidity < 0 || data.humidity > 100) {
    return false;
  }

  if (typeof data.windSpeed !== 'number' || data.windSpeed < 0) {
    return false;
  }

  if (typeof data.unitGroup !== 'string' ||
      (data.unitGroup !== 'metric' && data.unitGroup !== 'us')) {
    return false;
  }

  // Validate timestamp is a valid date
  const timestamp = new Date(data.timestamp);
  if (isNaN(timestamp.getTime())) {
    return false;
  }

  return true;
};

/**
 * Fetch weather data for a specific city
 * Includes URL encoding, timeout handling, and error mapping
 *
 * @param city - The city name to search
 * @returns Weather data object
 * @throws Error with user-friendly message on failure
 */
export const fetchWeather = async (city: string): Promise<WeatherData> => {
  try {
    // Build API URL with encoded city parameter
    const url = `${API_BASE_URL}/weather?city=${encodeURIComponent(city)}`;

    // Fetch with 10-second timeout
    const response = await fetchWithTimeout(url, {}, 10000);

    // Handle HTTP error responses
    if (!response.ok) {
      const errorMessage = getErrorMessage(new Error(), response.status);
      throw new Error(errorMessage);
    }

    // Parse JSON response
    let data: any;
    try {
      data = await response.json();
    } catch (parseError) {
      // Invalid JSON response
      throw new Error('Unable to load weather data. Please try again.');
    }

    // Validate response data structure
    if (!validateWeatherData(data)) {
      throw new Error('Unable to load weather data. Please try again.');
    }

    return data;
  } catch (error) {
    // If error already has a user-friendly message, use it
    if (error instanceof Error && error.message.includes('Please')) {
      throw error;
    }

    // Map error to user-friendly message
    const errorMessage = getErrorMessage(error as Error);
    throw new Error(errorMessage);
  }
};
