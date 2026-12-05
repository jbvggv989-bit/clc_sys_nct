# Clean Starter Shell

A clean Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 + shadcn/ui + Supabase starter repository, ready to build from scratch while preserving the project framework configuration, Sentry instrumentation, and Supabase database schema/helpers.

## Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript (strict)
- **Styling:** Tailwind CSS v4 + `tw-animate-css` + `shadcn/ui` (`components.json`)
- **Database & Auth:** Supabase (`@supabase/supabase-js`) with schema migrations in `supabase/`
- **Observability:** Sentry (`@sentry/nextjs`)
- **Testing & Tooling:** Vitest, ESLint 9

## Prerequisites

- **Node.js >= 24** (`nvm use` reads `.nvmrc`)

## Getting Started

```bash
npm install
npm run dev
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint check |
| `npm run typecheck` | TypeScript type check |
| `npm run test` | Vitest test runner |
| `npm run check` | Lint + typecheck + test + build |

## Preserved Structure

```text
src/
  app/
    globals.css          # Tailwind v4 + shadcn theme tokens
    global-error.tsx     # Global error boundary (Sentry)
    layout.tsx           # Root layout with Marcellus & Sora fonts
    page.tsx             # Clean blank home page
  lib/
    stallGuardFetch.ts   # Fetch retry guard for Supabase server reads
    supabaseClient.ts    # Browser Supabase client
    supabaseServer.ts    # Server service-role Supabase client
    utils.ts             # cn() class helper for shadcn/ui
    verifyToken.ts       # JWT / JWKS token verification helper
  instrumentation.ts
  instrumentation-client.ts
  sentry.edge.config.ts
  sentry.server.config.ts
supabase/
  complete_schema.sql    # Full consolidated PostgreSQL schema
  migrations/            # Incremental SQL migration history
```
