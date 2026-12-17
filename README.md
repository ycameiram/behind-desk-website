# BehindDesk Global website

Next.js (App Router) site for [behinddeskglobal.com](https://behinddeskglobal.com), deployed on Vercel.

> The repository is **public**. Never commit secrets. Use `.env.local` (git-ignored) and Vercel environment variables.

## Requirements

- Node 20.9+ (`.nvmrc` pins 24 LTS)
- pnpm 10 (`corepack enable`)

## Getting started

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

## Scripts

| Script           | What it does                                   |
| ---------------- | ---------------------------------------------- |
| `pnpm dev`       | Dev server (Turbopack)                         |
| `pnpm build`     | Production build                               |
| `pnpm start`     | Serve the production build                     |
| `pnpm lint`      | ESLint, zero warnings allowed                  |
| `pnpm typecheck` | Generate Next route types, then `tsc --noEmit` |
| `pnpm format`    | Prettier (with Tailwind class sorting)         |
| `pnpm test`      | Vitest unit tests                              |
| `pnpm test:e2e`  | Playwright smoke + axe accessibility tests     |

First e2e run: `pnpm exec playwright install chromium`.

## Environment variables

| Name                       | Exposure    | Purpose                                                                    |
| -------------------------- | ----------- | -------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`     | public      | Canonical URL, `metadataBase`, sitemap                                     |
| `NEXT_PUBLIC_CALENDLY_URL` | public      | Booking link                                                               |
| `GHL_WEBHOOK_URL`          | server only | Lead webhook. Never prefix with `NEXT_PUBLIC_`, only read from server code |

## Where things live

- `src/config/`: site details, pricing (not shown on the site since v2; all rates **pending payroll verification**), seasonal banner messages (Asia/Manila time)
- `src/lib/calculator.ts`: EOR cost calculator (pure functions, tested; not used by a page since v2)
- `src/app/globals.css`: design tokens (Tailwind v4 `@theme`); preview them at `/styleguide`
- `content/insights/`: MDX articles with typed frontmatter (see its README)
- `legacy/`: the previous static site, kept as content reference only (not built or served)
