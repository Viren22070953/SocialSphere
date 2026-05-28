# SocialSphere Frontend

A Vite + React frontend for the existing Express/MongoDB SocialSphere API.

## Start locally

```bash
npm install
npm run dev
```

Run the backend separately on `http://localhost:3000`. During development, Vite proxies browser requests from `/api` to that backend so the current cookie authentication works without backend changes.

For a deployed frontend, set `VITE_API_URL` to the deployed API origin only after that backend is configured to permit credentialed CORS from the frontend origin.

## Source layout

- `src/api/`: Axios client and backend endpoint modules.
- `src/components/`: Reusable layout, modal, post, and UI components.
- `src/pages/`: Routed authentication and application screens.
- `src/routes/`: Guest/protected route guards and route map.
- `src/store/`: Redux Toolkit authentication and UI state.
- `src/hooks/`: Shared auth and toast hooks.
- `src/utils/`: Errors, formatting, and fallback image helpers.
- `src/assets/`: Place local brand/static assets here when needed.

## API alignment notes

The frontend integrates the endpoints currently exposed by the backend. The existing API does not expose post caption editing, an all-posts/user-posts list, or comment retrieval. Therefore, profile grids show matching available explore posts and the comment UI submits and displays newly added comments in-session.

No backend source files were changed for this frontend implementation.
