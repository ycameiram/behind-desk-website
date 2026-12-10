# Homepage build progress

Update this file at the end of every phase. Newest entries at the top of each list.

## Status

| Phase | Scope | Status | PR |
| --- | --- | --- | --- |
| 0 | Foundation (images, tokens, primitives, logo) | Done | [#3](https://github.com/ycameiram/behind-desk-website/pull/3) |
| 1 | Header + utility bar, Footer | Done | [#4](https://github.com/ycameiram/behind-desk-website/pull/4) |
| 2 | Hero, Trust bar | Not started | |
| 3 | At a glance, Services | Not started | |
| 4 | Expertise, Why | Not started | |
| 5 | Roadmap | Not started | |
| 6 | Pricing teaser, Insights | Not started | |
| 7 | FAQ, Final CTA | Not started | |
| 8 | Mobile, a11y, performance, QA | Not started | |

### Phase 1 notes

- Slice G1: utility bar (navy-deep, 13px, per-request seasonal slot via `connection()` inside Suspense; falls back to the default line while streaming), sticky white header with logo block + tagline, desktop nav with active-page state (`aria-current="page"`, gold underline), CTA with gold arrow, mobile Sheet menu (44px round trigger, hamburger copied from Mobile.dc.html), and the fixed gold mobile CTA bar (hidden while the menu is open via `body[data-mobile-menu-open]`).
- Slice G2: footer per Footer.dc.html with `footerNav` columns in `src/config/site.ts`; © year rendered from a `"use cache"` + `cacheLife("days")` component (an uncached `new Date()` is a Cache Components build error, and a build-time year would go stale each January).
- Seasonal message wording replaced with the approved Nav.dc.html copy, `[DATES]` placeholder kept, still `enabled: false`.
- The old `SeasonalBanner` strip was removed (the utility bar replaces it); the Manila-time logic in `src/lib/seasonal.ts` and the config are unchanged.
- e2e suite (axe on every page, skip link, redirects) passes with the new chrome: 25/25.

### Phase 0 notes

- All 11 photos from ASSETS.md processed into `public/images/interim/` via `scripts/prepare-images.mjs` (sharp: EXIF auto-rotate, metadata stripped, long edge ≤2400, JPEG q80 progressive). All outputs 106–216 KB. The zip's photos have a 2048px long edge, already under the 2400 cap, so nothing was resized down; the cap applies when the official full-resolution shoot is processed.
- Logo: `behinddesk-logo.svg` background rect removed (artwork untouched); `behinddesk-logo-light.svg` created for navy backgrounds. `siteConfig.logoLight` added.
- All SPEC supporting tokens added to `@theme` in `globals.css`; shown on `/styleguide` with the shared primitives (Eyebrow, SectionHeader, IconBadge, button variants, card-lift, shadows, radii).
- All 26 lucide icon names in ASSETS.md exist in installed lucide-react 1.89.0; none renamed.
- Placeholders added to `siteConfig.legal` / `siteConfig.address` as bracketed values.

## Decisions

<!-- Choices made where the spec allowed options, with a one-line reason. -->

- **Phase 1:** Added tokens `--color-on-navy-soft #D8DEE8` (utility-bar base text in Nav.dc.html; also the roadmap's inactive tab colour for Phase 5) and `--shadow-cta-bar` (Mobile.dc.html bottom bar) — both values appear in the references but were missing from the SPEC token table, and CLAUDE.md forbids raw hexes in components.
- **Phase 1:** Footer links get a plain hover underline; neither SPEC nor Footer.dc.html specifies any footer hover state (question logged below).
- **Phase 1:** Tablet band (768–1023px): big logo + tagline + CTA + menu button; nav links only from 1024px (SPEC defines desktop and mobile headers; the reference's flex-wrap governs in between).
- **Phase 1:** Utility bar's Suspense fallback shows the default line, so the common non-seasonal case paints instantly; when a seasonal message is active it replaces the line as the stream completes.

- **Phase 0:** Light logo's inner desk shape filled with navy `#0B1F33` (ASSETS.md offered "transparent/navy"): navy keeps the desk masking the gold stroke behind it, as in the original artwork; transparent would reveal that stroke.
- **Phase 0:** Radius token names `--radius-panel/tile/card-sm/card` for 10/12/14/16px (SPEC says names are suggestions).
- **Phase 0:** Button sizes use fixed heights (44/46/53px) derived from the reference paddings (13/22 · 14/24 · 17/26), so bordered and filled buttons align on one row.
- **Phase 0:** SectionHeader intro defaults to 17px (the reference uses 17px in At-a-glance, 16px in Services); `introClassName` lets a slice set 16px where the reference does.
- **Phase 0:** Kept utility button variants `ghost`/`link`/`destructive` alongside the four SPEC variants (`primary`, `secondary`, `gold`, `onNavyOutline`); the sheet close button and mobile menu use `ghost`.
- **Phase 0:** `docs/design/` added to `.prettierignore` so formatting can never rewrite the locked reference files.

## Differences from the reference

<!-- Anything that does not match the design at 1440 / 1024 / 768 / 390px, and why. -->

- **Phase 1, header at 1440:** nav item gap 26px (reference 30px) and group gap 20px (reference 28px). With real browser font metrics the reference values overflow the 1240px container by ~33px and force the CTA onto a second row; the approved canvas shows a single row, so the gaps were trimmed just enough to keep it.
- **Phase 1, header at 1024:** the nav wraps to a second row under the logo (logo + nav + CTA cannot fit in 944px). The reference's own `flex-wrap` produces the same layout at that width.

- **Focus ring colour on light backgrounds:** the reference uses gold `#C6A15B` everywhere (2.4:1 on white, below WCAG 1.4.11's 3:1 for focus indicators). The scaffold keeps `gold-text #8B6A2B` on light surfaces and gold inside navy surfaces. Ring size/offset (2px, 3px) match the reference.

## Questions for the founders

<!-- Copy that reads wrong, missing content, unclear behaviour. Never guess: ask here. -->

- The gold button has no hover change in the reference (its hover sets the same gold background it already has). We left it without a hover effect rather than inventing one; confirm that is intended.
- **Phase 1:** The header CTA's gold arrow sits on a gold background while hovered (the reference's hover turns the button gold but the arrow stays gold, so it disappears). Kept as designed; confirm.
- **Phase 1:** Footer links have no specified hover state in the reference; we used a plain underline. Confirm or specify.

## Placeholders found

<!-- Also add them to docs/design/PLACEHOLDERS.md. -->

- **Phase 1:** `[DATES]` in the seasonal message is now in `src/config/seasonal.ts` with the approved wording, disabled until the founders fill the dates (already tracked in PLACEHOLDERS.md).
- None beyond those already in PLACEHOLDERS.md. `[Registered entity name]`, `SEC Reg. No. [—]` and `[Office address, Philippines]` now live in `siteConfig.legal` / `siteConfig.address` as bracketed values.
