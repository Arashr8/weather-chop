/**
 * API Configuration
 *
 * Provides the base URL for the weather API backend.
 * Uses environment variable with fallback to localhost for development.
 */

/**
 * Get the API base URL from environment variables
 * @returns The base URL for API requests
 */
export const getApiBaseUrl = (): string => {
  return import.meta.env.VITE_API_URL || 'http://localhost:3000';
};

/**
 * API base URL constant
 * Can be imported directly for convenience
 */
export const API_BASE_URL: string = getApiBaseUrl();
