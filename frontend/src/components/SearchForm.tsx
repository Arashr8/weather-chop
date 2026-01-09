/**
 * SearchForm Component
 *
 * Provides a form for users to search for weather by city name.
 * Includes input validation and error display.
 */

import { useState, useEffect, FormEvent } from "react";
import { Input, Button } from "@heroui/react";
import { validateCityInput } from "../utils/validation";

interface SearchFormProps {
  onSubmit: (city: string) => void;
  isLoading?: boolean;
  initialValue?: string;
}

function SearchForm({
  onSubmit,
  isLoading = false,
  initialValue = "",
}: SearchFormProps) {
  const [city, setCity] = useState<string>(initialValue);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    setCity(initialValue);
  }, [initialValue]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateCityInput(city);

    if (!validation.isValid) {
      setValidationError(validation.error);
      return;
    }

    setValidationError(null);
    onSubmit(city.trim());
  };

  const handleChange = (value: string) => {
    setCity(value);
    if (validationError) {
      setValidationError(null);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex flex-col sm:flex-row w-full">
        <Input
          type="text"
          placeholder="Enter a city name..."
          value={city}
          onValueChange={handleChange}
          isInvalid={!!validationError}
          errorMessage={validationError}
          disabled={isLoading}
          size="lg"
          radius="none"
          classNames={{
            base: "flex-1",
            inputWrapper:
              "bg-white dark:bg-gray-800 shadow-lg h-14 rounded-t-xl sm:rounded-t-none sm:rounded-l-xl",
            input: "text-base",
          }}
          startContent={
            <svg
              className="w-5 h-5 text-gray-400 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          }
          aria-label="City name"
        />
        <Button
          type="submit"
          size="lg"
          radius="none"
          isLoading={isLoading}
          disabled={isLoading}
          className="h-14 px-10 bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg transition-all rounded-b-xl sm:rounded-b-none sm:rounded-r-xl"
        >
          {isLoading ? (
            "Searching..."
          ) : (
            <span className="flex items-center gap-2">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              Search
            </span>
          )}
        </Button>
      </div>
    </form>
  );
}

export default SearchForm;
