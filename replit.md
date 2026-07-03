# KantiTech

## Overview

KantiTech is a premium marketing site for a software engineering company that
also runs a global developer network. The homepage is a single long-scroll
landing page with a hero, animated stats, services, process timeline, tech
stack marquee, portfolio, developer network signup, testimonials, team, FAQ,
and contact sections, plus a lightweight "Kanti AI" chat widget.

## Tech Stack

- **Frontend**: React 19 + Vite (TypeScript), Tailwind CSS v4, Framer Motion,
  lucide-react icons. Lives in `client/`.
- **Backend**: Express (TypeScript, run via `tsx`) in `server/`, exposing a
  small JSON API under `/api`.
- **Database**: Replit-managed PostgreSQL, accessed via Drizzle ORM. Schema in
  `server/src/db/schema.ts` (`developers`, `contact_messages` tables).

## Project Layout

- `client/` — Vite React app (dev server on port 5000, proxies `/api` to the
  backend).
- `server/` — Express API (listens on `localhost:8000`, never exposed
  directly to the user; only reachable through the Vite proxy).
- Root `package.json` runs both via `concurrently` under the `npm run dev`
  script, which is what the `Start application` workflow executes.

## Key Notes

- lucide-react is pinned to `0.462.0` — the newer `1.x` line removed brand
  icons (Github, Twitter, Linkedin, etc.) that this UI relies on.
- The developer registration form (`DeveloperNetworkSection`) and the contact
  form (`ContactSection`) both persist to Postgres through the Express API.
- The "Kanti AI" chat widget currently uses simple rule-based canned replies,
  not a real LLM integration.

## Current Scope / Not Yet Built

The original brief described a very large platform (recruiter portal, AI job
matching, skill verification badges, community forums, blog CMS, admin
dashboard, full auth with dashboards, etc.). This first pass focused on the
polished marketing site plus a working developer signup flow. These larger
platform features are natural next phases if the user wants to continue
building them out.

## User Preferences

None recorded yet.
