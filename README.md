# FRAME — Every story, beautifully framed.

FRAME is a premium cinematic movie discovery experience built with React, Vite and the TMDB API.

## Features
- Dynamic TMDB trending, popular, top-rated, upcoming, search, genres and movie details
- Fallback movie dataset for resilient UI when the API is unavailable
- Cinematic editorial homepage and movie details
- Genre browsing, filters and sorting
- Persistent local favorites
- Dark/light themes with localStorage persistence
- Responsive mobile navigation and touch-friendly rails
- Trailer, cast and similar movie sections
- Skeleton loading, empty and error states

## Tech stack
React, Vite, JavaScript, CSS, React Router, React Icons, TMDB API.

## Setup
1. Install Node.js 18+.
2. Copy `.env.example` to `.env`.
3. Add a TMDB API Read Access Token:
   `VITE_TMDB_ACCESS_TOKEN=your_token_here`
4. Run `npm install`.
5. Run `npm run dev`.

## Build
`npm run build`

## Deployment
Deploy the project to Vercel. Add `VITE_TMDB_ACCESS_TOKEN` in the project's environment variables. Vercel's SPA fallback should serve `index.html` for client-side routes; if your deployment configuration requires it, add a rewrite from `/(.*)` to `/`.

## Attribution
Movie data and imagery are provided by TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.

Do not commit `.env` or real credentials.
