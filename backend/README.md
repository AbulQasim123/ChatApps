# ChatApps — Backend

This repository contains the backend for ChatApps. This README covers local setup, configuration, common commands, and troubleshooting.

## Prerequisites

- Node.js (v16+)
- npm or yarn
- MongoDB
- Git

## Install

1. Clone the repo:
	```bash
	git clone <repo-url> && cd ChatApps/backend
	```
2. Install dependencies:
	```bash
	npm install
	# or
	yarn install
	```

## Configuration

Create a `.env` file in the backend root (copy from `.env.example` if present) and set these required variables:

- PORT=3000
- DATABASE_URL=mongodb://USER:PASS@HOST:PORT/DBNAME
- JWT_SECRET=your_jwt_secret
- NODE_ENV=development



## Running Locally

- Development:
  ```bash
  npm run dev
  ```
- Production build & start:
  ```bash
  npm run build
  npm start
  ```

## Testing

Run unit and integration tests:
```bash
npm test
```

## Linting & Formatting

```bash
npm run lint
npm run format
```

## Common Commands

- Install deps: `npm install`
- Start dev server: `nodemon server.js`

## Troubleshooting

- DB connection errors: verify DATABASE_URL and that the DB accepts connections.
- Port in use: change PORT in `.env` or stop the occupying process.
- Missing env vars: ensure `.env` exists and all required keys are set.


