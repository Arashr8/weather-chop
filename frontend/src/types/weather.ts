/**
 * TypeScript Type Definitions for Weather App
 *
 * This file contains all TypeScript interfaces and types used throughout the application.
 */

/**
 * Weather data returned from the backend API
 */
export interface WeatherData {
  /** City name as returned by backend */
  city: string;
  /** Temperature value (unit included in unitGroup) */
  temperature: number;
  /** Weather condition description (e.g., "Partly cloudy") */
  description: string;
  /** Humidity percentage (0-100) */
  humidity: number;
  /** Wind speed value (unit included in unitGroup) */
  windSpeed: number;
  /** ISO 8601 timestamp or Unix timestamp */
  timestamp: string;
  /** Unit system: "metric" or "us" */
  unitGroup: 'metric' | 'us';
  /** Optional data source identifier (e.g., "Visual Crossing") */
  source?: string;
}

/**
 * Search state status values
 */
export type SearchStatus = 'idle' | 'loading' | 'success' | 'error';

/**
 * State object for weather search operations
 */
export interface SearchState {
  /** Current search state */
  status: SearchStatus;
  /** Weather data when status === 'success' */
  data: WeatherData | null;
  /** Error message when status === 'error' */
  error: string | null;
}

/**
 * Validation result for input validation
 */
export interface ValidationResult {
  /** Whether the input is valid */
  isValid: boolean;
  /** Error message if validation fails */
  error: string | null;
}

/**
 * API error object
 */
export interface ApiError {
  /** HTTP status code */
  status: number;
  /** User-friendly error message */
  message: string;
}
