# AI & Automation page: build progress

Branch `feature/ai-automation-page` → PR into `develop`.

Source of truth: the canvas artboards only, saved to `docs/design/reference/`:
`Automation.dc.html` (v2), `AutoLiveFlow.dc.html`, `AutoFinder.dc.html`,
`AutoProcess.dc.html`, `Roadmap.dc.html` (replaced with the current canvas
version), plus the existing Nav and Footer. AutomationV1 was ignored. Copy is
verbatim from v2.

## What was built

Commits, in build order: reference files/content/process data/finder logic →
pattern extensions → hero, live workflow, tool marquee and sub-nav → outcomes
and capability bento → automation finder → use cases and process explorer →
guardrails, engage, people band, FAQ and closing CTA → SEO → QA.

### Data and logic

- `src/content/automation.ts`: all page copy, typed `as const`.
- `src/content/automation-process.ts`: the seven stages (Understand / Build /
  Run). It is the single source for the process explorer **and** the
  homepage roadmap.
- **Roadmap data change:** `src/content/roadmap.ts` now derives its `auto`
  pathway from `automationStages`. The homepage roadmap's AI & automation
  tab therefore shows the 7 stages of the current Roadmap artboard
  (previously 8). Step counts are now EOR 8 / Talent 7 / Auto 7. Where the
  Roadmap artboard words a stage more briefly than AutoProcess, that
  wording is kept in `stage.roadmap.description`. `roadmap.test.ts` was
  updated to match.
- `src/config/site.ts`: `automationPlatforms` (founders to confirm).
- `src/lib/automation-finder.ts`: maps tasks to recommendations, builds the
  shortlist, does the hours maths, parses URL state (zod) and builds the
  shortlist mailto.
- `src/lib/live-workflow.ts`: pure tick → step state machine for the hero
  workflow.
- `src/lib/automation-process-params.ts`: `?stage=` parsing (zod, 1-based,
  invalid → default) and keyboard targets.
- `src/lib/placeholders.ts`: `stripPlaceholders` for inline `[notes]` in
  copy.

### Sections (`src/components/sections/automation/`)

| # | Section | Notes |
| --- | --- | --- |
| P1 | Hero | PageHero navy tone: breadcrumb, eyebrow, H1 with gold "autopilot", lead, two CTAs, proof chips; LiveWorkflow card |
| P2 | Tool marquee | Hero footer; pause toggle; pauses on hover and out of view; static wrapping list under reduced motion |
| — | Sub-nav | StickySubNav, 7 links (Capabilities, Find your automations, Use cases, How we work, Guardrails, Ways to engage, FAQ) |
| P3 | Outcomes | Heading, lead, three outcome rows |
| P4 | Capabilities `#capabilities` | Bento: AI assistants (with AI preview), workflows, CRM board, integrations hub, report bars, document fields, monitoring strip |
| P5 | Finder `#finder` | Tasks, hours and tools; live shortlist, time at stake, call CTA and mailto shortlist; state in the URL; mobile sticky "shortlist" pill |
| P6 | Use cases `#use-cases` | Team tabs (segmented control), animated case cards, guard note |
| P7 | Process `#process` | Phase bar, stage list (desktop) / stage pills (mobile), stage detail with deliverable card, Back/Next, `?stage=` deep link |
| P8 | Guardrails `#guardrails` | Five guardrail rows plus the "How an AI assistant decides" diagram |
| P9 | Engage `#engage` | Four engagement cards (people + automation card navy) |
| P10 | People band | MediaBand light → `/talent-solutions` |
| P11 | FAQ `#faq` | Six questions; placeholder notes stripped in production |
| P12 | Closing CTA | ClosingCta dark tone with eyebrow |

### New shared components

- `ui/motion-toggle.tsx`: pause/play button (visible label, compact mode with
  aria-label, 44px).
- `ui/toggle-chip.tsx`: aria-pressed chip (pill / tag shapes).
- `ui/scroll-fade-row.tsx`: horizontal scroll row with edge fade mask and
  optional snap.
- `patterns/tool-marquee.tsx`: an accessible marquee with pause controls.

### Pattern and primitive extensions (no visual change on other pages)

- `patterns/page-hero.tsx`:
  - `heading` accepts a ReactNode.
  - Adds a `navy` tone (dot grid, gold primary CTA, outline secondary).
  - Adds `belowCtas` and `footer` slots.
  - Navy rows rise with CSS (`hero-rise`) instead of JS.
- `patterns/closing-cta.tsx`: `tone="dark"` and an optional eyebrow.
- `patterns/media-band.tsx`: `tone="light"`.
- `ui/breadcrumb.tsx`: `tone="navy"`.
- `ui/icon-badge.tsx`: `tile-tint-lg` and `tile-raised` sizes.
- `motion/reveal.tsx`: RevealItem accepts the `grow`, `draw` and
  `draw-down` variants, and `children` is optional.
- `lib/motion.ts`: `growVariants`, `drawVariants`, `drawDownVariants`.
- `globals.css`:
  - Tokens: `navy-edge`, `gold-ink`, `shadow-tile-lift`, `shadow-doc`,
    `shadow-hero-card`.
  - Animations: `pulse-ring`, `marquee`.
  - Utilities: `dot-grid`, `dot-grid-soft`, `tile-lift`, `hero-rise`.
- `lib/seo/json-ld.tsx`: `serviceJsonLd` takes an optional `catalog` →
  `hasOfferCatalog`.

### SEO

- `pageMetadata`: title "AI & Automation", 140-character description,
  canonical `/ai-automation`, Open Graph/Twitter with the site image,
  robots index/follow.
- JSON-LD types:
  - **BreadcrumbList** (Home › AI & Automation).
  - **Service** with `hasOfferCatalog`: an OfferCatalog of the 7 bento
    capabilities as Offer → Service. No prices.
  - **FAQPage**: 4 of 6 questions; the two with placeholder answers are
    excluded.
  - No HowTo.
- Sitemap: `/ai-automation` `lastModified` 2026-12-11.

## Quality gate results

| Check | Result |
| --- | --- |
| `pnpm lint` / `typecheck` / `test` / `build` | Clean, zero warnings; 142 unit tests in 17 files |
| Vitest additions | Live workflow state machine (5); `?stage` parsing and keys (10); finder mapping, hours, URL state, mailto; process stages and roadmap derivation; `stripPlaceholders`; content (FAQ JSON-LD excludes placeholders, description ≤ 160, shortlist count label); Service `hasOfferCatalog` |
| Playwright, page suites (prod build, chromium + mobile) | 97 passed, 1 skipped (mobile-only shortlist pill on the desktop project). AI & Automation: 18 tests covering sections/h1/console, no placeholder text in production, JSON-LD, server metadata + sitemap, no overflow at 8 widths (360–1920), workflow cycle/pause/hidden tab, marquee toggle/hover, reduced motion, scrollspy, finder URL/keyboard/mailto/empty state, shortlist pill, use-case tabs, process click/Back/Next/arrows/Home/End/`?stage`, homepage roadmap 7 stages, links resolve, CLS, axe |
| axe | Zero violations at 1440 and 390 |
| Home / EOR / Talent / About regression | Chromium, prod build: 14/14 (full-page shots at 1440/390 from before the pattern changes, plus main-content checks) |
| Keyboard | Sub-nav, finder chips/segments, use-case tabs, stage list (arrows, Home/End), Back/Next, FAQ and both pause toggles all reachable with a visible focus ring (gold on navy) |
| Reduced motion | Workflow shows its completed state, marquee is a static wrapping list, pause toggles hidden, reveals instant |
| Background tab | Workflow interval stops when the tab is hidden, when it is scrolled out of view, or when it is paused; the marquee pauses out of view |
| CLS | Below 0.1 in e2e (devtools Lighthouse 0.032) |
| Lighthouse mobile (prod build) | DevTools throttling **93 / 100 / 100 / 100** (FCP = LCP 1.48s, TBT 292ms, CLS 0.032). Simulated, 5 runs: perf 79 / 98 / 97 / 79 / 100 (median 97); a11y / BP / SEO 100 on every run (see Decisions) |
| Side-by-side vs v2 | Each section compared at 1440 and 390 (captures in `.artifacts/auto/`, not committed). Differences below |

## Decisions

- **Sub-nav is light.** It sits below the hero, so it is never over the
  navy area and the navy variant would never show.
- **Pause controls (WCAG 2.2.2):**
  - Both the workflow and the marquee pause on hover (pointer only, over
    the diagram or track), when scrolled out of view, and when the tab is
    hidden. The workflow also has a visible Pause/Play toggle, and so does
    the marquee.
  - Nothing inside either one is focusable, so "pause on focus-within" has
    nothing to trigger it. The visible toggle is the keyboard control.
  - The toggles sit outside the `role="img"` wrappers so they stay
    operable.
  - The marquee toggle sits beside the band.
- **Tool logos (requested after review):**
  - The marquee shows each platform's monochrome mark beside its name,
    replacing the artboard's mono text pills. The name stays as the
    accessible text, and the marks are decorative.
  - Sources:
    - Simple Icons v16.40.0 path data (CC0), vendored in
      `sections/automation/tool-logos.tsx` through a new `ui/brand-mark`
      primitive: n8n, Make, Zapier, HubSpot, Xero, QuickBooks, Google,
      Calendly, Claude.
    - Phosphor: Slack, OpenAI, and Webhooks for "REST APIs & webhooks".
    - Microsoft 365: the plain four-square mark.
  - GoHighLevel, Salesforce and Twilio have no openly licensed mark, so
    they show the name only (see Questions).
  - The marks remain their owners' trademarks and are used only to name
    the tools.
- **Sticky sub-nav is opaque (shared pattern):** `bg-white` replaces
  `bg-white/95`. When stuck, the bar overlaps the bottom of the navy hero,
  and the translucency let the marquee show through. On EOR/Talent the
  only change is sub-pixel text anti-aliasing in the bar; their `<main>`
  regression baselines were refreshed for that.
- **Reduced-motion tool list fix:** the list could not shrink, so it stayed
  one clipped row instead of wrapping. It now wraps, and e2e checks that
  it fits the viewport and spans more than one row.
- **Reduced motion:** the workflow shows its completed state and the
  marquee is a static wrapping list (duplicate copy hidden), as approved.
- **Hero LCP:** the navy hero rows now rise with CSS (`@starting-style`,
  desktop and motion-allowed only), not JS. Otherwise the lead paragraph
  was the LCP element and stayed invisible until hydration (perf 75–81 →
  93). Other PageHero tones still use the JS reveal and are unchanged.
- **Lighthouse simulated variance:** two of five simulated runs scored 79,
  each with a late LCP of about 1.08s (probably a font-swap repaint of the
  lead paragraph). It did not reproduce in 8 fresh Playwright loads (one
  LCP entry at about 150–180ms). DevTools throttling scores 93.
- **Meta description** trimmed to 140 characters ("Find your first
  automations." dropped).
- **Robots** set explicitly to index/follow on the page, as on About.
- **Finder:**
  - It starts in the artboard's state; the URL holds only changes,
    written with `router.replace` without scrolling.
  - The mailto is built from `siteConfig.email`.
- **`?stage=` is read-only:** it deep-links the process explorer, but
  clicking stages does not rewrite the URL. Invalid values fall back to
  stage 3, as drawn.
- **In-page anchors** (`#finder`, `#process`) use `<a>`: typed routes, and
  `Link` adds nothing for a hash.
- **Homepage roadmap** uses the shorter Roadmap.dc.html descriptions where
  they differ (`stage.roadmap.description`).
- **FAQ placeholders:** "[Security details to confirm.]" and "[Pricing
  ranges to confirm.]" are stripped from the rendered answers in
  production, shown in development, and those two questions are left out
  of FAQPage JSON-LD.
- **Animation, transform and opacity only:**
  - The artboard's box-shadow pulse is replaced by a scaling and fading
    ring.
  - Workflow rows change colour only; they do not move.
- **Icons:** Phosphor, duotone for features. Some were inferred where the
  artboard uses a glyph or an image:
  - FlowArrow (live-flow header)
  - Plug (integrations)
  - Pulse (monitoring)
  - Code
  - ListChecks
  - ArrowsClockwise (change log)
- **Placeholders removed (2026-12-12, founder request):** the "[Security details to confirm.]" and "[Pricing ranges to confirm.]" notes are gone, so all six FAQ answers are now in the FAQPage JSON-LD. The homepage roadmap's automation pathway is condensed to five steps (the process section on this page keeps all seven stages).

## Differences from the reference

1. H2s use the site `text-h2` token (48px) where v2 draws 46px.
2. Guardrail circles are 44px with an 18px icon; the stage tile is 56px
   with a 22px icon (IconBadge sizes, within 2px of the artboard).
3. The finder's hours buttons have an 8px radius, not 10px (shared
   SegmentedControl).
4. The marquee pause toggle sits beside the band (it is not in the
   artboard; added for WCAG 2.2.2). The same goes for the workflow toggle
   under the card.
5. Under lg, the process explorer uses scrollable stage pills instead of
   the vertical list (v2 has no mobile artboard for it). The finder adds a
   sticky shortlist pill on mobile.
6. v1-only copy ("Tools follow your needs…") is not used.
7. The hero rise is CSS and desktop-only: on mobile the hero renders
   immediately.
8. The tool marquee shows brand marks plus names instead of mono text
   pills (requested after review).

## Questions

- Official logo files for **GoHighLevel, Salesforce and Twilio**: they show
  the name only for now. Drop SVGs into the logo map
  (`sections/automation/tool-logos.tsx`) and they appear in the marquee.
  Also confirm you are comfortable showing third-party brand marks.

- Does `automationPlatforms` (`src/config/site.ts`, shown in the marquee and
  finder) list only tools you actually use and are happy to name?
- Security details and pricing ranges for the two FAQ answers (see
  placeholders).
- Carried over: the Talent FAQ still shows a bracketed placeholder answer in
  production (open since the Talent phase).

## Placeholders found

- `[Security details to confirm.]`: FAQ "How do you keep our data safe?"
  (`src/content/automation.ts`). Stripped in production, left out of
  JSON-LD.
- `[Pricing ranges to confirm.]`: FAQ "How is pricing set?"
  (`src/content/automation.ts`). Stripped in production, left out of
  JSON-LD.
- `automationPlatforms` list: to confirm (`src/config/site.ts`).

All listed in `docs/design/PLACEHOLDERS.md`.
