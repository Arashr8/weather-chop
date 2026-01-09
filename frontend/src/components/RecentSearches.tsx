/**
 * RecentSearches Component
 *
 * Displays a list of recent city searches as clickable chips.
 * Allows users to quickly re-run previous searches.
 */

interface RecentSearchesProps {
  searches: string[];
  onCityClick: (city: string) => void;
}

function RecentSearches({ searches, onCityClick }: RecentSearchesProps) {
  if (searches.length === 0) {
    return null;
  }

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-3">
        <svg
          className="w-4 h-4 text-white/60"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span className="text-xs sm:text-sm font-medium text-white/70">
          Recent searches
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {searches.map((city, index) => (
          <button
            key={`${city}-${index}`}
            onClick={() => onCityClick(city)}
            className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/20 text-white text-xs sm:text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95"
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}

export default RecentSearches;
