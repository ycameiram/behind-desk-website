@AGENTS.md

# BehindDesk Global website: working rules

## The design is locked

- The approved design lives in `docs/design/`. Read `docs/design/README.md` first.
- Build exactly what the spec and reference files show. Do not invent sections, copy, stats, testimonials, logos, badges or claims.
- Copy is verbatim. If something looks wrong, ask in the phase's `PROGRESS.md` and keep the original.
- If the spec and a reference file disagree, the spec wins. If neither covers something, ask, then choose the plainest option and log it under Decisions.

## One phase at a time

- Work only on the phase you were asked to do. Do not start the next one.
- Branch from `develop` as `feature/<page>-p<n>-<name>`. Open a PR into `develop`. Never push to `main`.
- At the end of a phase: update `PROGRESS.md`, run `pnpm lint && pnpm typecheck && pnpm test && pnpm build`, take screenshots at 1440px and 390px, open the PR, then stop and report.

## Code conventions

- Next.js 16 App Router. Read `node_modules/next/dist/docs/` for anything version-specific (see AGENTS.md) instead of relying on memory.
- Server Components by default. `"use client"` only for real interactivity (roadmap, accordion, mobile menu, calculator, filters), kept as small leaf components.
- Tailwind v4 tokens from `src/app/globals.css`. No raw hex values in components: add a token first.
- Sections live in `src/components/sections/<page>/`, shared UI in `src/components/ui/`, page copy and data in `src/content/<page>.ts`.
- Layering: `src/components/ui/` holds primitives (no business copy; variants via cva where useful). `src/components/patterns/` holds composite, page-agnostic building blocks (typed props, no copy, never imports from `src/content`). `src/components/sections/<page>/` are thin compositions that pull copy from content and pass it into patterns/ui. Copy shared by pages lives in `src/content/shared/*.ts`; all content files are typed with `as const`. Hooks in `src/lib/hooks/`, JSON-LD builders in `src/lib/seo/`, URL-param parsing in `src/lib/*-params.ts` (zod, unit-tested). `src/app/<route>/page.tsx` contains only metadata, JSON-LD and the section composition.
- Named exports. No `any`. Keep components under ~150 lines. If two pages need the same shape, it belongs in `patterns/`, not copied.
- Motion: shared presets only from `src/lib/motion.ts`; animate transform and opacity only; instant under `prefers-reduced-motion`.
- Prices only from `src/config/pricing.ts`; email, Calendly and countries only from `src/config/site.ts`.
- Icons: Phosphor (`@phosphor-icons/react`, `*Icon` exports from `/dist/ssr`) via `src/components/ui/icon.tsx`. Feature/badge icons `weight="duotone"`; small inline UI icons (arrows, checks, plus, menu, close) `regular`/`bold`. Navy on light surfaces, gold on navy. `aria-hidden` when decorative. lucide-react stays only inside shadcn internals.
- Images: `next/image` with `sizes`; only the hero is `priority`.
- Accessibility: one `<h1>` per page, semantic headings, visible focus, 44px touch targets, `prefers-reduced-motion` respected, axe clean.
- The repo is public: no secrets, no unprocessed photos, no zip files.
- Tests & artifacts: e2e specs live in `e2e/` and are git-ignored, as are all screenshots, Playwright traces, videos, reports and ad-hoc test scripts (keep those under `.artifacts/`). Never commit any of them; before every commit and PR, check `git status` and `git diff --cached --name-only` for strays. Unit tests (Vitest, `*.test.ts` next to the code) ARE committed because CI runs them.
