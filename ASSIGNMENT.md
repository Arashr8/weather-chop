# ⚡ 1-Hour Candidate Task — Weather API Wrapper (Lite)
**Tech Stack:** NestJS + In-Memory Cache + Visual Crossing API

## 🧠 Goal
Enhance this minimal Nest app to reliably fetch and cache current weather for a city.

## ✅ Tasks (Target: ~60 minutes)

1. **Input Validation**
   - Add a DTO for `/weather` with `city: string` (required).
   - Enable global `ValidationPipe` (already present — tweak as needed).

2. **API Key Check**
   - Ensure the app clearly fails fast at startup if `VC_API_KEY` is missing (throw or log + exit).

3. **Error Handling**
   - Map upstream errors:
     - `404` → `BadRequestException("City not found")`
     - other failures → `ServiceUnavailableException("Weather provider unavailable")`

4. **README Update**
   - Add simple instructions: how to run locally, and how to test the endpoint.
   - Mention the caching approach and TTL.

## 🕒 Submission
- GitHub link or ZIP file
- Updated `README.md`

## 💡 Evaluation Focus
- Works as specified (returns JSON for `/weather?city=...`)
- Clean NestJS structure, DTO usage, and exceptions
- Clear README
