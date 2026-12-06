# Mr.Opportunity

Discover. Participate. Grow.

A cybersecurity opportunity discovery platform for students (India first, worldwide later).
Stack: Next.js (App Router), React, TypeScript, Tailwind CSS. Supabase and Vercel come in later phases.

## Status

Phase 1 (foundation) is complete: project setup, homepage, navigation, responsive design, opportunity cards.

All listings are **fictional demonstration data** (`src/lib/data/demo-opportunities.ts`), labelled "Demo data" in the UI.
They have no application links. Statistics on the homepage are computed from those records.

## Run locally

Requires Node.js 18.18 or newer.

```bash
cd opportunity-radar
npm install
npm run dev
```

Open http://localhost:3000. Production check: `npm run build && npm start`.

## Structure

- `src/app/` routes: `/`, `/explore`, `/categories`, `/about`, `/opportunities/[slug]`, `/login`, `/signup`
- `src/components/` UI (Navbar, Hero, OpportunityCard, CategoryCard, StatsSection, ...)
- `src/lib/opportunities.ts` data access layer; Phase 2 replaces its internals with Supabase queries
- `src/lib/status.ts` Open / Closing Soon / Closed / Upcoming logic (closed is never shown as open)
- `.env.example` variables needed from Phase 2

## Roadmap

Phase 2 database, filters and details; 3 auth and dashboard; 4 matching, saved items, notifications; 5 admin; 6 testing and deployment.
