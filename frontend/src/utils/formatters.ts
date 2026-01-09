/**
 * Formatting Utilities
 *
 * Provides functions for formatting dates, times, and other values for display.
 */

/**
 * Format timestamp into a readable date and time string
 * Uses the browser's locale for formatting
 *
 * @param timestamp - ISO 8601 string or Unix timestamp
 * @returns Formatted date string (e.g., "Jan 9, 3:45 PM")
 */
export const formatTimestamp = (timestamp: string | number): string => {
  try {
    const date = new Date(timestamp);

    // Check if date is valid
    if (isNaN(date.getTime())) {
      return 'Invalid date';
    }

    // Format using Intl.DateTimeFormat
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).format(date);
  } catch (error) {
    return 'Invalid date';
  }
};

/**
 * Format temperature with unit symbol
 *
 * @param temperature - Temperature value
 * @param unitGroup - Unit system ("metric" or "us")
 * @returns Formatted temperature (e.g., "18°C" or "65°F")
 */
export const formatTemperature = (temperature: number, unitGroup: 'metric' | 'us'): string => {
  const unit = unitGroup === 'metric' ? '°C' : '°F';
  return `${Math.round(temperature)}${unit}`;
};

/**
 * Format wind speed with unit
 *
 * @param windSpeed - Wind speed value
 * @param unitGroup - Unit system ("metric" or "us")
 * @returns Formatted wind speed (e.g., "12 km/h" or "8 mph")
 */
export const formatWindSpeed = (windSpeed: number, unitGroup: 'metric' | 'us'): string => {
  const unit = unitGroup === 'metric' ? 'km/h' : 'mph';
  return `${Math.round(windSpeed)} ${unit}`;
};

/**
 * Format humidity percentage
 *
 * @param humidity - Humidity value (0-100)
 * @returns Formatted humidity (e.g., "65%")
 */
export const formatHumidity = (humidity: number): string => {
  return `${Math.round(humidity)}%`;
};
