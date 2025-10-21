# 🕐 Weather API Wrapper (Lite)

**Tech Stack:** NestJS + In-Memory Cache + Visual Crossing API

A minimal NestJS application that fetches and caches current weather data for any city using the [Visual Crossing Weather API](https://www.visualcrossing.com/weather-api).

## 🎯 Features

- ✅ Input validation for city parameter
- ✅ API key validation at startup
- ✅ 30-minute in-memory caching
- ✅ Comprehensive error handling
- ✅ Clean RESTful API endpoint

## 📁 Project Structure

```
src/
├─ main.ts                 # App bootstrap with ValidationPipe
├─ app.module.ts           # Root module
├─ config/
│  └─ configuration.ts     # Loads environment variables
├─ cache/
│  └─ memory-cache.service.ts # Simple in-memory TTL cache
└─ weather/
   ├─ weather.module.ts
   ├─ weather.controller.ts
   └─ weather.service.ts
```

## 🚀 Setup & Run Instructions

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd weather-api-wrapper
```

### 2. Configure Environment
```bash
cp .env.example .env
```

**Edit `.env` file and set your API key:**
```env
VC_API_KEY=ABENMAY3PFZXS2FLCEJNESMJG
PORT=3000
CACHE_TTL=1800  # 30 minutes in seconds (optional)
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run the Application
```bash
npm run start:dev
```

**Application will start at:** `http://localhost:3000`

## 🧪 Testing the API

### Get Current Weather
```bash
curl "http://localhost:3000/weather?city=Stockholm"
```

**Example Response:**
```json
{
  "city": "Stockholm",
  "temperature": 8.2,
  "description": "Partly cloudy",
  "humidity": 72,
  "windSpeed": 12.5,
  "timestamp": "2025-10-21T10:30:00Z"
}
```

### Test Different Cities
```bash
curl "http://localhost:3000/weather?city=London"
curl "http://localhost:3000/weather?city=New York"
curl "http://localhost:3000/weather?city=Tokyo"
```

### Error Cases
- **Missing city:** `GET /weather` → `400 Bad Request`
- **Invalid city:** `GET /weather?city=InvalidCity123` → `400 Bad Request`
- **Missing API key:** App fails to start with clear error

## 🛡️ Error Handling

| HTTP Status | Scenario | Response Message |
|-------------|----------|------------------|
| `400` | Missing/invalid city | `City parameter is required` |
| `400` | City not found | `City not found` |
| `503` | API unavailable | `Weather provider unavailable` |

## ⏱️ Caching

- **Default TTL:** 30 minutes (1800 seconds)
- **In-memory storage** (resets on restart)
- **Cache key:** `weather:<city-name-lowercase>`
- **Cache hit response:** Served instantly from memory

**Check cache status in logs:**
```
[WeatherService] Cache HIT for city: stockholm
[WeatherService] Cache MISS for city: tokyo - fetching from API
```

## 🔧 Configuration

| Variable | Default | Description |
|----------|---------|-------------|
| `VC_API_KEY` | Required | Visual Crossing API Key |
| `PORT` | `3000` | Server port |
| `CACHE_TTL` | `1800` | Cache TTL in seconds |

## 🧠 Optional: Redis Caching

For production, replace in-memory cache with Redis:

1. Install Redis server
2. Add dependencies:
   ```bash
   npm i cache-manager-redis-store @liaoliaots/nestjs-redis
   ```
3. Update `MemoryCacheService` to use Redis store

## 📚 API Documentation

**Endpoint:** `GET /weather`

**Query Parameters:**
- `city` (string, required) - City name (e.g., "Stockholm", "London")

**Response:**
```ts
{
  city: string;
  temperature: number;      // °C
  description: string;
  humidity: number;         // %
  windSpeed: number;        // km/h
  timestamp: string;        // ISO date
}
```

## 🧪 Development Scripts

```bash
npm run start        # Production build
npm run start:dev    # Development with hot-reload
npm run build        # Build for production
npm run test         # Run tests (if implemented)
```

## 🎉 Success Criteria

- [ ] App starts without errors
- [ ] API key validation works
- [ ] Weather data returns correctly
- [ ] Cache works (2nd request is instant)
- [ ] Input validation prevents bad requests
- [ ] Errors are handled gracefully

---

**Estimated Setup Time:** 10 minutes  
**Estimated Development Time:** 60 minutes

**Questions?** Open an issue or contact the team!
