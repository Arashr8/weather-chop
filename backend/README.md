# Weather API Wrapper (Lite) - Backend

This is the NestJS starter API for the assignment. It wraps the Visual Crossing Weather API and caches responses in memory.

## Prerequisites
- Node.js 18+ and npm
- Visual Crossing API key

## Get an API Key
1. Create a free account at https://www.visualcrossing.com/weather-api
2. Sign in and open your Dashboard or Account → API Keys
3. Copy the key and set it as `VC_API_KEY` in `.env`

## Setup

From repo root:

```bash
cd backend
cp .env.example .env
```

Edit `.env` and set your API key:

```env
VC_API_KEY=your_key_here
VC_UNIT_GROUP=metric
PORT=3000
CACHE_TTL_SECONDS=1800
```

Install dependencies and run the server:

```bash
npm install
npm run start:dev
```

The API runs at `http://localhost:3000`.

## API

`GET /weather?city=Stockholm`

### Response Format

The API returns a normalized response with exactly 8 fields:

```json
{
  "city": "Stockholm",
  "temperature": 5.2,
  "description": "Partly cloudy",
  "humidity": 75,
  "windSpeed": 12.5,
  "timestamp": "2026-01-09T14:30:00.000Z",
  "unitGroup": "metric",
  "source": "cache"
}
```

**Field Descriptions:**
- `city`: City name (as provided in request)
- `temperature`: Current temperature (°C for metric, °F for us)
- `description`: Weather conditions description
- `humidity`: Humidity percentage (0-100)
- `windSpeed`: Wind speed (km/h for metric, mph for us)
- `timestamp`: ISO 8601 timestamp when response was generated
- `unitGroup`: Unit system used ("metric" or "us")
- `source`: Data source ("cache" if from cache, "live" if fresh from API)

## Configuration
- `PORT` (default: `3000`)
- `VC_API_KEY` (required) - Application will exit immediately at startup if not set
- `VC_UNIT_GROUP` (`metric` or `us`)
- `CACHE_TTL_SECONDS` (default: `1800`)

## Caching

The API caches weather responses in memory to reduce external API calls and improve performance.

- **TTL**: Configured via `CACHE_TTL_SECONDS` (default: 1800 seconds / 30 minutes)
- **Cache Keys**: Normalized by city name (case-insensitive) and unit group
- **Observability**: Cache hits and misses are logged for every request
- **Example**: Requesting "Stockholm" and "stockholm" will use the same cache entry

### Verifying Cache Behavior

1. Make a request: `curl "http://localhost:3000/weather?city=Stockholm"`
2. Check logs for "Cache miss" message
3. Make the same request again within 30 minutes
4. Check logs for "Cache hit" message
5. Response will be faster (typically <10ms vs 100ms+)

## API Testing Examples

### Valid Request
```bash
curl "http://localhost:3000/weather?city=Stockholm"
# Returns 200 with normalized weather data
```

### Invalid Requests
```bash
# Missing city parameter
curl "http://localhost:3000/weather"
# Returns 400: {"statusCode":400,"message":["City parameter is required"],"error":"Bad Request"}

# Empty city
curl "http://localhost:3000/weather?city="
# Returns 400: {"statusCode":400,"message":["City parameter is required"],"error":"Bad Request"}

# City too long (>200 characters)
curl "http://localhost:3000/weather?city=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
# Returns 400: {"statusCode":400,"message":["City name must be between 1 and 200 characters"],"error":"Bad Request"}

# City not found
curl "http://localhost:3000/weather?city=InvalidCity123"
# Returns 400: {"statusCode":400,"message":"City not found","error":"Bad Request"}
```

### Unicode Support
```bash
# Cities with special characters are supported
curl "http://localhost:3000/weather?city=São%20Paulo"
curl "http://localhost:3000/weather?city=Zürich"
# Both return 200 with weather data
```

## Scripts

```bash
npm run start
npm run start:dev
npm run build
npm run test
```
