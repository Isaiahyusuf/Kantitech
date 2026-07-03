---
name: Railway single-service deploy pattern
description: How the Express+React app is set up to deploy as one service on Railway (vs Replit's split dev proxy setup)
---

This app runs as two dev servers on Replit (Vite on 5000 proxying `/api` to
Express on 8000), but Railway deployment is intentionally a single Express
service that also serves the built frontend.

**Why:** Railway doesn't give a free reverse proxy setup like Replit's dev
iframe workflow — the simplest, most robust option for a small marketing
site is one process that serves both the API and the static SPA bundle.

**How to apply:**
- Root `package.json` is an npm workspaces root (`client`, `server`) so a
  single `npm install` at the root sets up both packages' dependencies.
- Server behavior branches on `NODE_ENV`: in production it binds to
  `0.0.0.0:$PORT` and serves `client/dist` as static files with a catch-all
  SPA fallback (excluding `/api/*`); in development it stays on `localhost`
  and lets Vite handle the frontend as before. Don't remove this branch —
  removing it will break either the Replit dev workflow or the Railway
  deploy.
- The Postgres pool only sets `ssl: { rejectUnauthorized: false }` when
  `NODE_ENV=production`. Replit's local Postgres doesn't need/support that
  SSL mode, but Railway's typically requires it. Keep this conditional in
  sync if the DB client is ever refactored.
- If new required env vars are added, keep `.env.example` and the
  `railway.json` config in sync, and update the Deployment section of
  `replit.md`.
