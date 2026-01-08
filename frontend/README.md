# Weather UI - Frontend

This folder is reserved for the React app in the assignment.

## Requirements (summary)
- City input + submit
- Fetch `GET /weather?city=...` from the backend
- Show loading and error states
- Display key fields: `city`, `temperature`, `description`, `humidity`, `windSpeed`, `timestamp` (plus `source` if desired)
- Responsive layout for mobile and desktop
- Any UI library or CSS approach is allowed

## Setup (candidate to fill)
- Initialize a React app in this folder (Vite/CRA or similar)
- Install dependencies
- Run the dev server

## API Notes
The backend returns a payload with the Visual Crossing response in `data`. Useful fields usually live under `data.currentConditions`, such as `temp`, `humidity`, `windspeed`, and `conditions`.
