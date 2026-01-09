/**
 * WeatherDisplay Component
 *
 * Displays weather data in a card format.
 * Shows city, temperature, description, humidity, wind speed, and timestamp.
 */

import { WeatherData } from '../types/weather';
import {
  formatTimestamp,
  formatTemperature,
  formatWindSpeed,
  formatHumidity
} from '../utils/formatters';

interface WeatherDisplayProps {
  data: WeatherData;
}

/**
 * Get weather icon based on description
 */
function getWeatherIcon(description: string): JSX.Element {
  const desc = description.toLowerCase();

  // Sunny/Clear
  if (desc.includes('clear') || desc.includes('sunny')) {
    return (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <circle cx="12" cy="12" r="5" strokeWidth="1.5" fill="currentColor" opacity="0.2" />
        <circle cx="12" cy="12" r="5" strokeWidth="1.5" />
        <path strokeLinecap="round" strokeWidth="1.5" d="M12 2v2m0 16v2M2 12h2m16 0h2m-4.22-5.78l1.42-1.42m-12.02 0l1.42 1.42m0 11.32l-1.42 1.42m12.02 0l-1.42-1.42" />
      </svg>
    );
  }

  // Cloudy
  if (desc.includes('cloud') || desc.includes('overcast')) {
    return (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" fill="currentColor" opacity="0.2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    );
  }

  // Rain
  if (desc.includes('rain') || desc.includes('drizzle') || desc.includes('shower')) {
    return (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 13a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 13z" />
        <path strokeLinecap="round" strokeWidth="1.5" d="M8 19v2m4-3v2m4-1v2" />
      </svg>
    );
  }

  // Snow
  if (desc.includes('snow') || desc.includes('sleet') || desc.includes('ice')) {
    return (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 13a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 13z" />
        <path strokeLinecap="round" strokeWidth="1.5" d="M8 19l.5.5m-.5-.5l-.5.5m.5-.5v1m4-2l.5.5m-.5-.5l-.5.5m.5-.5v1m4-1l.5.5m-.5-.5l-.5.5m.5-.5v1" />
      </svg>
    );
  }

  // Storm/Thunder
  if (desc.includes('storm') || desc.includes('thunder') || desc.includes('lightning')) {
    return (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 13a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 13z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 17l-2 4 1-2h-2l2-4" />
      </svg>
    );
  }

  // Fog/Mist
  if (desc.includes('fog') || desc.includes('mist') || desc.includes('haze')) {
    return (
      <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeWidth="1.5" d="M4 12h16M6 16h12M8 8h8M5 20h14" />
      </svg>
    );
  }

  // Default - partly cloudy
  return (
    <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" fill="currentColor" opacity="0.2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    </svg>
  );
}

function WeatherDisplay({ data }: WeatherDisplayProps) {
  return (
    <div className="w-full">
      <div className="backdrop-blur-md bg-white/20 dark:bg-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/30">
        {/* City and timestamp header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white drop-shadow-lg">
            {data.city}
          </h2>
          <p className="text-sm text-white/70 mt-1">
            {formatTimestamp(data.timestamp)}
          </p>
        </div>

        {/* Main weather display */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 mb-8">
          {/* Weather icon */}
          <div className="w-24 h-24 sm:w-32 sm:h-32 text-white drop-shadow-lg">
            {getWeatherIcon(data.description)}
          </div>

          {/* Temperature */}
          <div className="text-center sm:text-left">
            <div className="text-6xl sm:text-7xl font-bold text-white drop-shadow-lg tracking-tight">
              {formatTemperature(data.temperature, data.unitGroup)}
            </div>
            <p className="text-lg sm:text-xl text-white/90 mt-1 capitalize">
              {data.description}
            </p>
          </div>
        </div>

        {/* Weather stats */}
        <div className="grid grid-cols-2 gap-4">
          {/* Humidity */}
          <div className="backdrop-blur-sm bg-white/10 rounded-2xl p-4 text-center">
            <div className="w-8 h-8 mx-auto mb-2 text-cyan-200">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21.5c-3.5 0-6.5-2.5-6.5-6.5 0-4 6.5-12 6.5-12s6.5 8 6.5 12c0 4-3 6.5-6.5 6.5z" />
                <path strokeLinecap="round" d="M12 18c-1.5 0-3-1-3-3" />
              </svg>
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-white">
              {formatHumidity(data.humidity)}
            </p>
            <p className="text-xs sm:text-sm text-white/70 mt-1">Humidity</p>
          </div>

          {/* Wind Speed */}
          <div className="backdrop-blur-sm bg-white/10 rounded-2xl p-4 text-center">
            <div className="w-8 h-8 mx-auto mb-2 text-cyan-200">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.59 4.59A2 2 0 1111 8H2m10.59 11.41A2 2 0 1014 16H2m15.73-8.27A2.5 2.5 0 1119.5 12H2" />
              </svg>
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-white">
              {formatWindSpeed(data.windSpeed, data.unitGroup)}
            </p>
            <p className="text-xs sm:text-sm text-white/70 mt-1">Wind Speed</p>
          </div>
        </div>

        {/* Source attribution */}
        {data.source && (
          <p className="text-xs text-white/50 text-center mt-6">
            Data from {data.source}
          </p>
        )}
      </div>
    </div>
  );
}

export default WeatherDisplay;
