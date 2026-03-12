# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains the Autopilot Growth marketing agency website.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── web/                # Autopilot Growth marketing website (React + Vite)
│   └── api-server/         # Express API server
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml     # pnpm workspace
├── tsconfig.base.json      # Shared TS options
├── tsconfig.json           # Root TS project references
└── package.json            # Root package
```

## Artifacts

### `artifacts/web` — Autopilot Growth Website

Multi-page marketing agency website. Frontend-only React + Vite SPA.

**Pages:**
- `/` — Home (hero, features, how it works, CTA)
- `/services` — Services grid (Lead Generation, Lead Reviver, Review Generation, Reputation Management)
- `/about` — Company story, mission, values
- `/contact` — Contact form (wired to POST /api/contact), FAQs, contact info
- `/privacy-policy` — Privacy Policy (UK GDPR compliant)
- `/terms` — Terms of Service
- `/cookie-policy` — Cookie Policy
- `/admin/login` — Admin login page (password auth via ADMIN_PASSWORD env var)
- `/admin` — Admin dashboard (protected, requires auth token)

**Key files:**
- `src/App.tsx` — Routing with wouter, wraps Navbar + Footer + CookieBanner
- `src/components/Navbar.tsx` — Sticky navbar, mobile-responsive hamburger menu
- `src/components/Footer.tsx` — Footer with links, social icons, Cookie Settings button, and tiny Admin link
- `src/components/CookieBanner.tsx` — Cookie consent banner with accept/decline, localStorage persistence, reopenable via footer
- `src/pages/Home.tsx` — Landing page
- `src/pages/Services.tsx` — Services page (4 services in 2×2 grid)
- `src/pages/About.tsx` — About page
- `src/pages/Contact.tsx` — Contact page with working form (saves to DB via API)
- `src/pages/AdminLogin.tsx` — Admin login page
- `src/pages/AdminDashboard.tsx` — Admin analytics dashboard with stat cards, bar chart (service interest), line chart (30-day trend), and recent leads table with expandable rows
- `src/pages/PrivacyPolicy.tsx` — Privacy Policy page
- `src/pages/TermsOfService.tsx` — Terms of Service page
- `src/pages/CookiePolicy.tsx` — Cookie Policy page
- `src/index.css` — Dark navy theme CSS variables, custom animations

**Design:**
- Dark navy/charcoal backgrounds (#080d1a / #050a14)
- Electric blue (#3b82f6) and teal/cyan (#06b6d4) accents
- Inter font (Google Fonts)
- Gradient text, card glow effects, grid background pattern

### `artifacts/api-server` — Express API Server

**API Endpoints:**
- `GET /api/healthz` — Health check
- `POST /api/contact` — Save contact form submission to database
- `POST /api/admin/login` — Authenticate with ADMIN_PASSWORD env var, returns session token
- `POST /api/admin/logout` — Invalidate session token
- `GET /api/admin/analytics` — Dashboard analytics (total/week/month leads, service breakdown, daily trend) — requires auth
- `GET /api/admin/submissions` — Paginated list of contact submissions — requires auth

**Key files:**
- `src/app.ts` — Express app setup with CORS and JSON parsing
- `src/routes/index.ts` — Route aggregation
- `src/routes/health.ts` — Health check endpoint
- `src/routes/contact.ts` — Contact form submission endpoint
- `src/routes/admin.ts` — Admin authentication and dashboard endpoints

### Database Schema

**Tables:**
- `contact_submissions` — Stores contact form submissions (name, email, company, service, message, created_at)

**Key files:**
- `lib/db/src/schema/contact-submissions.ts` — Table definition + Zod insert schema
- `lib/db/src/schema/index.ts` — Schema exports
- `lib/db/src/index.ts` — DB connection + re-exports

**Schema push:** `pnpm --filter @workspace/db run push`

## Admin Panel

- Accessible via tiny "Admin" link in the footer (not in main navbar)
- Login requires ADMIN_PASSWORD environment variable
- Session managed via localStorage token + in-memory Set on server
- Dashboard shows: stat cards (total/week/month leads), service interest bar chart, 30-day submission trend line chart, paginated recent leads table with expandable rows
- Charts use recharts library

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

## Deployment

- Deployment target: `autoscale`
- Build command: `pnpm build` (runs typecheck then builds all packages)
- Post-build: `pnpm store prune`
- Vite configs (web + mockup-sandbox) default PORT to 3000 and BASE_PATH to "/" during build mode so `vite build` works without those env vars
- The web frontend builds to `artifacts/web/dist/public/`
- The API server bundles to `artifacts/api-server/dist/index.cjs`

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references
