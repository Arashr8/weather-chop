import SearchForm from "./components/SearchForm";
import WeatherDisplay from "./components/WeatherDisplay";
import LoadingSpinner from "./components/LoadingSpinner";
import RecentSearches from "./components/RecentSearches";
import useWeatherSearch from "./hooks/useWeatherSearch";
import useLocalStorage from "./hooks/useLocalStorage";
import useRecentSearches from "./hooks/useRecentSearches";
import { useEffect } from "react";

function App() {
  const { searchState, searchWeather } = useWeatherSearch();
  const [lastCity, setLastCity] = useLocalStorage<string>("lastCity", "");
  const { searches, addSearch } = useRecentSearches();

  useEffect(() => {
    if (searchState.status === "success" && searchState.data) {
      const cityName = searchState.data.city;
      setLastCity(cityName);
      addSearch(cityName);
    }
  }, [searchState, setLastCity, addSearch]);

  const handleSearch = (city: string) => {
    searchWeather(city);
  };

  const handleRecentSearchClick = (city: string) => {
    searchWeather(city);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900" />

      {/* Main content - centered vertically and horizontally */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-xl">
          {/* Header */}
          <header className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 mb-5 rounded-full bg-white/20 backdrop-blur-sm">
              <svg
                className="w-12 h-12 text-white drop-shadow-lg"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-3 tracking-tight drop-shadow-lg">
              Weather
            </h1>
            <p className="text-lg text-white/80">
              Check the weather anywhere in the world
            </p>
          </header>

          {/* Search Form */}
          <div className="mb-6 mt-10">
            <SearchForm
              onSubmit={handleSearch}
              isLoading={searchState.status === "loading"}
              initialValue={lastCity}
            />
          </div>

          {/* Recent Searches */}
          {searches.length > 0 && (
            <div className="mb-10">
              <RecentSearches
                searches={searches}
                onCityClick={handleRecentSearchClick}
              />
            </div>
          )}

          {/* Content Area - more spacing from search */}
          <div className="flex flex-col items-center mt-4">
            {searchState.status === "loading" && <LoadingSpinner />}

            {searchState.status === "success" && searchState.data && (
              <WeatherDisplay data={searchState.data} />
            )}

            {searchState.status === "error" && searchState.error && (
              <div className="w-full">
                <div className="backdrop-blur-md bg-red-500/20 border border-red-400/30 rounded-2xl p-5">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-red-500/30">
                      <svg
                        className="h-6 w-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        Something went wrong
                      </h3>
                      <p className="text-sm text-white/80 mt-1">
                        {searchState.error}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {searchState.status === "idle" && (
              <div className="text-center py-10">
                <div className="inline-flex items-center justify-center w-24 h-24 mb-5 rounded-full bg-white/10 backdrop-blur-sm">
                  <svg
                    className="w-12 h-12 text-white/50"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <p className="text-xl text-white/70 font-medium">
                  Search for a city to see the weather
                </p>
                <p className="text-sm text-white/50 mt-3">
                  Try "London", "Tokyo", or "New York"
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
