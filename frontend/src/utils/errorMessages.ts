/**
 * Error Message Mapping Utility
 *
 * Maps HTTP status codes and error types to user-friendly messages.
 */

/**
 * Get user-friendly error message based on HTTP status code
 *
 * @param statusCode - HTTP status code from API response
 * @returns User-friendly error message
 */
export const getErrorMessageByStatus = (statusCode: number): string => {
  switch (statusCode) {
    case 400:
      return 'Invalid city name. Please try again.';
    case 404:
      return 'City not found. Please check the spelling.';
    case 503:
      return 'Weather service is temporarily unavailable. Please try again later.';
    case 500:
      return 'Unable to load weather data. Please try again.';
    default:
      return 'Unable to load weather data. Please try again.';
  }
};

/**
 * Get user-friendly error message based on error type
 * Handles timeout errors, network errors, and validation errors
 *
 * @param error - The error object
 * @param statusCode - HTTP status code if available
 * @returns User-friendly error message
 */
export const getErrorMessage = (error: Error, statusCode?: number): string => {
  // Handle AbortError (timeout)
  if (error.name === 'AbortError') {
    return 'Request timed out. Please check your connection and try again.';
  }

  // Handle TypeError (network errors)
  if (error instanceof TypeError && error.message.includes('fetch')) {
    return 'Network error. Please check your connection.';
  }

  // Handle validation errors
  if (error.message === 'Invalid response data') {
    return 'Unable to load weather data. Please try again.';
  }

  // Handle HTTP status code errors
  if (statusCode !== undefined) {
    return getErrorMessageByStatus(statusCode);
  }

  // Generic fallback
  return 'Unable to load weather data. Please try again.';
};

/**
 * Check if error is a network error
 *
 * @param error - The error object
 * @returns True if network error, false otherwise
 */
export const isNetworkError = (error: Error): boolean => {
  return (
    error instanceof TypeError ||
    error.message.includes('network') ||
    error.message.includes('fetch')
  );
};

/**
 * Check if error is a timeout error
 *
 * @param error - The error object
 * @returns True if timeout error, false otherwise
 */
export const isTimeoutError = (error: Error): boolean => {
  return error.name === 'AbortError';
};
