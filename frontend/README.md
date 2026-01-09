# Weather App Frontend

A modern, responsive weather application built with React, TypeScript, and HeroUI. Search for current weather in any city worldwide with persistent search history.

## Features

✅ **Real-time Weather Search** - Get instant weather data for any city
✅ **Loading States** - Visual feedback during API calls
✅ **Error Handling** - User-friendly error messages
✅ **Last Search Persistence** - Auto-fill with your most recent search
✅ **Recent Searches** - Quick access to your last 5 searched cities
✅ **Responsive Design** - Works perfectly on mobile, tablet, and desktop
✅ **Type-Safe** - Built with TypeScript for reliability
✅ **Graceful Degradation** - Works even when localStorage is unavailable

## Tech Stack

- **React 18.x** - UI framework
- **TypeScript 5.4+** - Type safety
- **Hero UI** - Component library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Fetch API** - HTTP requests

## Prerequisites

- Node.js 20.x or higher
- npm 10.x or higher
- Weather backend API running on port 3000

## Getting Started

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure Environment

Create a `.env` file in the `frontend/` directory:

```env
VITE_API_URL=http://localhost:3000
```

### 3. Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm test` - Run tests

## Project Structure

```
frontend/
├── src/
│   ├── components/          # React components
│   │   ├── App.tsx          # Main app component
│   │   ├── SearchForm.tsx   # City search input
│   │   ├── WeatherDisplay.tsx  # Weather data display
│   │   ├── RecentSearches.tsx  # Recent searches list
│   │   └── LoadingSpinner.tsx  # Loading indicator
│   ├── hooks/               # Custom React hooks
│   │   ├── useWeatherSearch.ts    # Weather search logic
│   │   ├── useLocalStorage.ts     # localStorage wrapper
│   │   └── useRecentSearches.ts   # Recent searches management
│   ├── services/            # API and storage services
│   │   ├── weatherApi.ts    # Weather API client
│   │   └── storageService.ts  # localStorage abstraction
│   ├── utils/               # Utility functions
│   │   ├── validation.ts    # Input validation
│   │   ├── formatters.ts    # Data formatters
│   │   └── errorMessages.ts  # Error message mapping
│   ├── types/               # TypeScript types
│   │   └── weather.ts       # Type definitions
│   ├── config/              # Configuration
│   │   └── api.ts           # API configuration
│   └── main.tsx             # Application entry point
├── public/                  # Static assets
├── .env                     # Environment variables
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
├── vite.config.ts           # Vite config
└── tailwind.config.js       # Tailwind config
```

## Usage

### Searching for Weather

1. Enter a city name in the search box (e.g., "London", "Paris", "Tokyo")
2. Click the "Search" button or press Enter
3. View current weather information including:
   - Temperature
   - Weather description
   - Humidity
   - Wind speed
   - Last updated timestamp

### Using Recent Searches

- After searching, cities appear as clickable chips below the search bar
- Click any chip to instantly search that city again
- Up to 5 most recent searches are shown
- Recent searches persist across browser sessions

### Last Search Prefill

- The last successful search automatically fills the input field
- Refreshing the page restores your last search
- Works even after closing and reopening the browser

## Environment Variables

| Variable       | Default                 | Description          |
| -------------- | ----------------------- | -------------------- |
| `VITE_API_URL` | `http://localhost:3000` | Backend API base URL |

**Note**: Restart the dev server after changing environment variables.

## Browser Compatibility

Supports modern browsers:

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Required browser features:

- ES6+ JavaScript
- Fetch API
- AbortController
- localStorage (optional, gracefully degrades)

## Key Features Explained

### Request Cancellation

When you start a new search while one is in progress, the previous request is automatically cancelled to prevent race conditions.

### 10-Second Timeout

All API requests timeout after 10 seconds to prevent the app from hanging on slow networks.

### localStorage Graceful Degradation

If localStorage is unavailable (private browsing, disabled, quota exceeded):

- The app continues to function normally
- Recent searches and last search work during the session only
- No error messages are shown to the user

### Responsive Design

The app adapts to all screen sizes:

- **Mobile** (320px-767px): Single column layout
- **Tablet** (768px-1023px): Optimized two-column layout
- **Desktop** (1024px+): Full-width layout with max constraints

All interactive elements meet the 44px minimum touch target size on mobile.

## Error Handling

User-friendly error messages for:

- **Invalid city**: "City not found. Please check the spelling."
- **Network errors**: "Network error. Please check your connection."
- **Timeout**: "Request timed out. Please check your connection and try again."
- **Service unavailable**: "Weather service is temporarily unavailable. Please try again later."
- **Malformed data**: "Unable to load weather data. Please try again."

## Development

### Adding New Components

1. Create file in `src/components/`:

   ```tsx
   // MyComponent.tsx
   interface MyComponentProps {
     propName: string;
   }

   function MyComponent({ propName }: MyComponentProps) {
     return <div>{propName}</div>;
   }

   export default MyComponent;
   ```

2. Import and use in parent component

### Adding New Hooks

1. Create file in `src/hooks/`:

   ```ts
   // useMyHook.ts
   function useMyHook() {
     // Hook implementation
     return {
       /* values */
     };
   }

   export default useMyHook;
   ```

2. Import and use in components

## Troubleshooting

### Backend Connection Issues

If you see "Network error" messages:

1. Verify backend is running: `curl http://localhost:3000/weather?city=London`
2. Check `.env` file has correct `VITE_API_URL`
3. Restart dev server after changing `.env`
4. Check browser console for CORS errors

### localStorage Not Working

If recent searches don't persist:

1. Check if you're in private/incognito mode
2. Verify localStorage is enabled in browser settings
3. Check browser console for quota exceeded errors
4. Note: App still works without localStorage (in-memory only)

### Build Errors

If `npm run build` fails:

1. Delete `node_modules/` and run `npm install`
2. Check TypeScript errors: `npx tsc --noEmit`
3. Verify Node version: `node --version` (should be 20+)

## Performance

- **Initial Load**: < 100KB gzipped
- **Time to Interactive**: < 2 seconds
- **API Response Time**: < 3 seconds (including network)
- **UI Feedback**: < 500ms for all interactions

## License

This project is part of a coding interview assignment.

## Support

For issues or questions, please check:

- Backend API documentation in `../backend/README.md`
- Specification in `../specs/002-weather-frontend/spec.md`
- Technical plan in `../specs/002-weather-frontend/plan.md`
