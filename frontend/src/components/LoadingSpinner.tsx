/**
 * LoadingSpinner Component
 *
 * Displays a loading indicator with animated weather icon.
 * Used to show loading state during weather data fetch operations.
 */

function LoadingSpinner() {
  return (
    <div className="flex flex-col justify-center items-center py-12 sm:py-16">
      {/*  weather icon */}
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 mb-4">
        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            className="w-10 h-10 sm:w-12 sm:h-12 text-white animate-pulse"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
            />
          </svg>
        </div>
      </div>
      <p className="text-white/80 text-sm sm:text-base font-medium">
        Fetching weather data...
      </p>
      <p className="text-white/50 text-xs mt-1">Please wait a moment</p>
    </div>
  );
}

export default LoadingSpinner;
