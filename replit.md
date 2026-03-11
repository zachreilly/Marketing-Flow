# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains the Autopilot Systems marketing agency website.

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
│   ├── web/                # Autopilot Systems marketing website (React + Vite)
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

### `artifacts/web` — Autopilot Systems Website

Multi-page marketing agency website. Frontend-only React + Vite SPA.

**Pages:**
- `/` — Home (hero, features, how it works, testimonials, CTA)
- `/services` — Services grid (6 service cards with detail)
- `/about` — Company story, values, team, timeline
- `/contact` — Contact form, FAQs, contact info

**Key files:**
- `src/App.tsx` — Routing with wouter, wraps Navbar + Footer
- `src/components/Navbar.tsx` — Sticky navbar, mobile-responsive hamburger menu
- `src/components/Footer.tsx` — Footer with links and social icons
- `src/pages/Home.tsx` — Landing page
- `src/pages/Services.tsx` — Services page
- `src/pages/About.tsx` — About page
- `src/pages/Contact.tsx` — Contact page with working form
- `src/index.css` — Dark navy theme CSS variables, custom animations

**Design:**
- Dark navy/charcoal backgrounds (#080d1a / #050a14)
- Electric blue (#3b82f6) and teal/cyan (#06b6d4) accents
- Inter font (Google Fonts)
- Gradient text, card glow effects, grid background pattern

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references
