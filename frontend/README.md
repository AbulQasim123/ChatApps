# Chat App (React + Vite)

Migrated from jQuery + Tailwind CDN to a proper React/Vite SPA.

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
`http://localhost:5000` (your existing backend) — see `vite.config.js`.
Update the `target` there if your backend runs elsewhere.

## Build

```bash
npm run build
```

Outputs static files to `dist/`, ready to be served by your backend or any
static host.

## Notes / things to verify against your backend

- Backend response shapes assumed identical to the original jQuery app
  (`{ success, message, errors, token, user, users, messages }`).
- `react-toastify` replaces `toastr` (same purpose, React-friendly).
- `lucide-react` replaces the inline SVG icons (paperclip / send).
- Default avatar path assumed at `/uploads/default-avatar.png`, same as before.
