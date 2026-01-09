/**
 * Input Validation Utilities
 *
 * Provides functions for validating user input before API calls.
 */

import { ValidationResult } from '../types/weather';

/**
 * Validate city name input
 * Checks if the input is non-empty after trimming whitespace
 *
 * @param city - The city name to validate
 * @returns Validation result with isValid flag and error message
 */
export const validateCityInput = (city: string): ValidationResult => {
  // Trim whitespace from input
  const trimmedCity = String(city || '').trim();

  // Check if empty
  if (!trimmedCity) {
    return {
      isValid: false,
      error: 'Please enter a city name'
    };
  }

  return {
    isValid: true,
    error: null
  };
};

/**
 * Trim whitespace from string input
 * Safe wrapper that handles null/undefined values
 *
 * @param value - The value to trim
 * @returns Trimmed string
 */
export const trimInput = (value: string | null | undefined): string => {
  return String(value || '').trim();
};
