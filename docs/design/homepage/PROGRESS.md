# Homepage build progress

Update this file at the end of every phase. Newest entries at the top of each list.

## Status

| Phase | Scope | Status | PR |
| --- | --- | --- | --- |
| 0 | Foundation (images, tokens, primitives, logo) | Done | [#3](https://github.com/ycameiram/behind-desk-website/pull/3) |
| 1 | Header + utility bar, Footer | Done | [#4](https://github.com/ycameiram/behind-desk-website/pull/4) |
| 2 | Hero, Trust bar | Done | [#5](https://github.com/ycameiram/behind-desk-website/pull/5) |
| 3 | At a glance, Services | Done | [#5](https://github.com/ycameiram/behind-desk-website/pull/5) |
| 4 | Expertise, Why | Done | [#5](https://github.com/ycameiram/behind-desk-website/pull/5) |
| 5 | Roadmap | Done | [#5](https://github.com/ycameiram/behind-desk-website/pull/5) |
| 6 | Pricing teaser, Insights | Done | [#5](https://github.com/ycameiram/behind-desk-website/pull/5) |
| 7 | FAQ, Final CTA | Done | [#5](https://github.com/ycameiram/behind-desk-website/pull/5) |
| 8 | Mobile, a11y, performance, QA | Done | [#5](https://github.com/ycameiram/behind-desk-website/pull/5) |

Phases 2–8 were built in one pass on `feature/home-phase1-full` per the founders'
"complete homepage" brief, which also overrides the SPEC in four places: full-page
scope, no "Book a discovery call" button anywhere in the navigation (the
mobile fixed CTA bar component was deleted), Phosphor icons instead of lucide,
and licence to polish depth/micro-interactions. Branch is based on
`feature/home-p1-chrome` because merging PR #4 was outside this session's
permissions; its commits will dedupe when #4 merges into `develop`.

### Full homepage build notes (phases 2–8)

- All copy lives in `src/content/home.ts` (verbatim from SPEC.md), roadmap data +
  Vitest tests in `src/content/roadmap.ts` / `roadmap.test.ts` (step counts 8/7/8,
  phases contiguous). `src/app/page.tsx` only composes sections.
- Motion: `motion` package via `<MotionConfig reducedMotion="user">` +
  `<LazyMotion strict>` with `domMax` loaded as an async chunk; presets in
  `src/lib/motion.ts`; sections stay Server Components with motion in small
  client leaves (`Reveal`, `Stagger`, `RevealItem`, `ParallaxImage`).
- Insights: `draft: true` frontmatter; drafts visible outside production only;
  the whole section hides in production while nothing is published. Three
  draft stubs created from the SPEC titles.
- FAQ emits FAQPage JSON-LD; fees interpolated from `src/config/pricing.ts`.
- QA: 36 unit + 33 e2e tests green (e2e specs and full-page screenshots are
  kept locally — `e2e/` and `docs/**/screenshots/` are git-ignored, not
  committed); axe zero violations at 390 and 1440;
  keyboard walkthrough 66 tab stops all with visible focus; no horizontal
  scroll 360–1920; reduced-motion shows everything instantly with no movement.

### Lighthouse (production build, mobile)

| Method | Perf | A11y | BP | SEO | Notes |
| --- | --- | --- | --- | --- | --- |
| devtools throttling | **91** | 100 | 100 | 100 | FCP 1.3s · LCP 1.8s · TBT 340ms · CLS 0.009 |
| simulated (default) | 76 | 100 | 100 | 100 | reports LCP 5.1s while its own trace observes LCP at 401ms |

Simulated ("lantern") mode is misleading on localhost: every JS chunk finishes
downloading before the hero image paints (no real network), so the simulator
counts hydration as an LCP dependency and multiplies it by the 4× CPU factor.
Ground truth was verified three ways: Lighthouse's own `observedLargestContentfulPaint`
(401–637ms), a buffered `PerformanceObserver` under Lighthouse-like emulation +
real 4× CPU throttle (452ms–1.2s, single candidate), and devtools-throttled
Lighthouse (LCP 1.8s on a 1.6Mbps/150ms RTT link). Re-check on the real
deployment, where CDN TTFB and HTTP/2 apply.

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

- **Full build:** `domMax` motion features instead of `domAnimation` — the
  `layoutId` shared-layout animations (nav underline, roadmap tab background)
  need it; loaded as an async chunk so it stays off the critical path.
- **Full build:** Mobile (<768px) services and expertise follow Mobile.dc.html's
  compact link cards and chip list rather than stacking the desktop cards.
- **Full build:** The expertise regulated-roles note shows on mobile too — SPEC
  defines it and it is a compliance statement; the mobile mock simply omits it.
- **Full build:** Final CTA keeps its buttons and three route tiles on mobile
  (SPEC content; the mobile reference crops before them).
- **Full build:** Hero uses `getImageProps` + `<picture>` art direction (portrait
  crop below 768px). One `alt` for both sources — a `<picture>` has a single
  `img`. `fetchPriority="high"` and the two media-gated preloads are added
  manually; `getImageProps` emits neither.
- **Full build:** Image entrance reveal is pure CSS (`@starting-style` clip +
  scale) instead of JS — plays at first paint, never waits for hydration —
  and runs on ≥768px only: while the clip grows, the browser keeps emitting
  later LCP candidates, which drags the measured mobile LCP past hydration.
- **Full build:** `decoding="sync"` on the hero image so the LCP paint isn't
  deferred a frame behind first paint by async decode.
- **Full build:** `experimental.inlineCss` enabled — Tailwind keeps the whole
  stylesheet ~13 KB, and inlining removes the render-blocking CSS request
  (devtools-throttled FCP 2.4s → 1.3s). Revisit if the CSS grows.
- **Full build:** `content-visibility: auto` on below-fold sections was tried
  and reverted: no measurable gain (TBT is hydration-dominated) and it breaks
  full-page rendering captures.
- **Full build:** Roadmap step buttons use a visually hidden "Step" prefix
  instead of SPEC's `aria-label="Step N: title"` — an aria-label that doesn't
  contain the visible text fails WCAG 2.5.3 (label-in-name). Accessible name
  is now "Step N {title}".
- **Full build:** Reduced-motion reveals render the same motion elements with
  zero-duration variants rather than plain tags. The server sends the hidden
  (opacity-0) style inline; hydration keeps server attributes it doesn't
  know about, so a plain tag left reduced-motion visitors with invisible
  content. Instant appearance, no movement, same DOM both sides.
- **Full build:** Links the reference underlines (at-a-glance strip, expertise
  mobile link, FAQ email, insights "All insights →", pricing responsibilities
  link, roadmap footer CTA) carry an explicit `underline` class — Tailwind's
  preflight strips the default, and the FAQ email link otherwise fails axe's
  link-in-text-block contrast rule.
- **Full build:** Vercel `<Analytics>`/`<SpeedInsights>` render only when
  `process.env.VERCEL` is set — locally their scripts 404 on every load
  (console noise, Best Practices 96).
- **Full build:** The pricing-card CTA wraps (`whitespace-normal`) so its long
  label cannot force horizontal scroll at 360px.
- **Full build:** Icon overrides per the founders' brief: Phosphor
  (`*Icon` exports from `@phosphor-icons/react/dist/ssr`), duotone for
  feature/badge icons, regular/bold for small inline UI; shared `<Icon>` and
  cva `<IconBadge>` (circle-light, tile-tint, tile-navy, circle-navy) with an
  inset top highlight and ring, no glow. CLAUDE.md icon rule updated.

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

- **Full build, navigation:** no "Book a discovery call" button in the desktop
  header, mobile menu, or a fixed mobile bottom bar — removed per the founders'
  brief, which overrides the reference. Page-level CTAs are unchanged.
- **Full build, icons:** Phosphor replaces the reference's lucide set per the
  founders' brief (duotone feature icons read slightly warmer than the mocks'
  stroke icons; geometry and placement match).
- **Full build, services/expertise grids:** `auto-fit, minmax()` like the
  reference CSS, so the 768–1023px band shows 2 columns instead of a squeezed 3/4.
- **Full build, insights:** hidden in production until an article is published
  (SPEC behaviour); the reference canvas shows the three planned cards.
- **Hero card (2026-12-11, on request):** the floating card on the hero image
  shows the brand tagline "Behind your business. Beyond expectations." (text
  only, no icon, on a navy card) instead of `EOR FROM US$190 / employee / month`. SPEC.md is
  updated; the reference canvas still shows the price card. The tagline is
  one string in `src/content/shared/brand.ts`, also used by the footer. The
  EOR price still appears in the pricing teaser and the FAQ.

- **Phase 1, header at 1440:** nav item gap 26px (reference 30px) and group gap 20px (reference 28px). With real browser font metrics the reference values overflow the 1240px container by ~33px and force the CTA onto a second row; the approved canvas shows a single row, so the gaps were trimmed just enough to keep it.
- **Phase 1, header at 1024:** the nav wraps to a second row under the logo (logo + nav + CTA cannot fit in 944px). The reference's own `flex-wrap` produces the same layout at that width.

- **Focus ring colour on light backgrounds:** the reference uses gold `#C6A15B` everywhere (2.4:1 on white, below WCAG 1.4.11's 3:1 for focus indicators). The scaffold keeps `gold-text #8B6A2B` on light surfaces and gold inside navy surfaces. Ring size/offset (2px, 3px) match the reference.
- **Founder copy update (2026-12-12):** brand tagline is now "Your Business in the Spotlight. Our Team Behind It." (hero tagline card, footer, About H1, all via `brandTagline` in `src/content/shared/brand.ts`). Tagline card widened from 330px to 380px so the first line fits. The roadmap footer note "Timelines depend on the role and scope; …" is removed. SPEC updated to match.
- **Roadmap shortened (2026-12-12, founder request):** five steps per pathway, descriptions visible on the stepper, new motion (track draw-in, step stagger, halo, sliding marker, scaleX progress). Mobile shows the pathway's own steps with the detail card opening in place. SPEC Slice H7 updated. Placeholders: the entity name, SEC number and office address are gone from the footer.

## Questions for the founders

<!-- Copy that reads wrong, missing content, unclear behaviour. Never guess: ask here. -->

- The gold button has no hover change in the reference (its hover sets the same gold background it already has). We left it without a hover effect rather than inventing one; confirm that is intended.
- **Phase 1:** The header CTA's gold arrow sits on a gold background while hovered (the reference's hover turns the button gold but the arrow stays gold, so it disappears). Kept as designed; confirm.
- **Phase 1:** Footer links have no specified hover state in the reference; we used a plain underline. Confirm or specify.

## Placeholders found

<!-- Also add them to docs/design/PLACEHOLDERS.md. -->

- **Phase 1:** `[DATES]` in the seasonal message is now in `src/config/seasonal.ts` with the approved wording, disabled until the founders fill the dates (already tracked in PLACEHOLDERS.md).
- None beyond those already in PLACEHOLDERS.md. `[Registered entity name]`, `SEC Reg. No. [—]` and `[Office address, Philippines]` now live in `siteConfig.legal` / `siteConfig.address` as bracketed values.
