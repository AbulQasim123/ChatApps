# Chat App (React + Vite)


## Structure

```
src/
  api/             axios instance + grouped API modules (authApi, chatApi)
  components/      presentational, reusable UI pieces
  context/         AuthContext — single source of truth for session state
  pages/           route-level screens (AuthPage, Dashboard)
  routes/          ProtectedRoute guard
  utils/           socket.js (singleton), formatTime.js, validators.js
```

## Why this layout

- **api/**: all HTTP calls live here, never inline in components. `axiosInstance.js`
  attaches the bearer token automatically and force-logs-out on a 401.
- **context/AuthContext**: replaces scattered `localStorage` reads with `useAuth()`.
- **utils/socket.js**: one shared socket connection instead of re-creating it.
- **components vs pages**: pages compose components and own data-fetching/state;
  components stay dumb/reusable (ContactList, ChatWindow, MessageBubble, etc.)

## Setup

```bash
npm install
npm run dev
```

Vite dev server proxies `/api`, `/socket.io`, and `/uploads` to
`http://localhost:3000` (your existing backend) — see `vite.config.js`.
Update the `target` there if your backend runs elsewhere.

## Build

```bash
npm run build
```
