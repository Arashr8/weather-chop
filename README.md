# Weather API Wrapper Lite (NestJS + In-Memory Cache)

A minimal NestJS service exposing `/weather?city=Stockholm` using the Visual Crossing API, with a tiny in-memory TTL cache.

## Quick Start

```bash
cp .env.example .env
# Edit .env and set VC_API_KEY

npm install
npm run start:dev
```

Open: `http://localhost:3000/weather?city=Stockholm`

## Config
- `VC_API_KEY` (required)
- `VC_UNIT_GROUP` (default `metric`)
- `CACHE_TTL_SECONDS` (default `1800` / 30 minutes)

## Notes
- In-memory cache resets when the process restarts.
- This is a lightweight starter tailored for a ~1 hour take-home task.
