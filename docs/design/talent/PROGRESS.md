# Talent Solutions page: build progress

Branch `feature/talent-page` → PR into `develop`.

Source of truth: the Talent artboard on the design canvas, exported as
`docs/design/reference/Talent.dc.html` (verified identical to the canvas apart
from the documented `lucide:Name(colour)` icon-marker substitution). Approved
changes from the build brief are listed under Differences.

## What was built (Step 1 + T1–T10)

- **Step 1 — shared patterns (refactor, zero visual change):**
  - `src/components/ui/`: `breadcrumb.tsx`, `chip.tsx` (outline/tint),
    `segmented-control.tsx` (aria-pressed toggles, sliding layoutId indicator;
    light / contained / navy variants), `icon-badge.tsx` gains
    `circle-tint-sm` (48) and `circle-navy-lg` (52).
  - `src/components/patterns/`: `page-hero.tsx` (breadcrumb, icon eyebrow, H1,
    lead, CTAs, media slot), `sticky-sub-nav.tsx` (header-coordinated,
    scrollspy, sliding underline, row-only sideways scroll with edge fades),
    `feature-card.tsx` (row/column, tile/circle/bare icon), `icon-check-list.tsx`
    (light/navy), `faq-section.tsx`, `closing-cta.tsx`.
  - `src/lib/hooks/use-scroll-spy.ts`; `src/lib/seo/` (`json-ld.tsx` with
    `<JsonLd>` + Service builder, `breadcrumb-jsonld.ts`, `faq-jsonld.ts` with
    placeholder exclusion, unit-tested).
  - EOR hero/sub-nav/included/good-to-know/FAQ/closing CTA/comparison switcher/
    calculator segmented buttons and the home FAQ JSON-LD now compose these.
  - Visual regression (`e2e/regression-shots.spec.ts`, local only): Home and
    EOR full-page screenshots at 1440/390 match the pre-refactor baseline;
    the only delta is 241px of corner anti-aliasing on segmented buttons,
    where the navy fill now slides (tolerance 300px, documented in the spec).
- **T1 hero** — PageHero; photo with the 160px corner; navy EVERY CANDIDATE IS
  card overlapping bottom-left on desktop, stacked below the image on mobile.
- **T2 sub-nav** — shared StickySubNav (Engagement models, Expertise, How we
  select, Working together, FAQ).
- **T3 engagement models** — four equal-height lift cards with serif hours
  line and Best for / Billing / Direction list; paper strip to /employer-of-record.
- **T4 expertise** — `content/shared/expertise.ts` is the ONE source for all
  eight functions; the homepage Expertise section maps from it (output
  unchanged — covered by the visual regression). Filter is a contained
  segmented control (aria-pressed, not tablist), announces "Showing N
  functions" politely, mirrors to `?function=tech|admin|growth`
  (zod-validated, unit-tested) via router.replace without scroll; the grid
  reflows with AnimatePresence popLayout + softSpring, instant under reduced
  motion. Client part sits in Suspense (PPR streams real markup on request).
- **T5 how we select** — text + photo beside the four-check timeline: 52px
  navy circles, gold duotone icons, CHECK n eyebrows, gold-line connector
  drawing in (scaleY) while checks stagger.
- **T6 process** — shared Roadmap, `path="talent"`, tabs hidden, heading
  "From brief to first day." and the design intro (7 steps).
- **T7 working together** — six FeatureCards (48px gold-tint circles).
- **T8 automation band** — navy rounded panel, photo zooms 1.03 in its frame
  on hover; link to /ai-automation.
- **T9–T10** — shared FaqSection (five items; placeholder answer visible but
  excluded from JSON-LD) and shared ClosingCta ("Tell us about the role.",
  gold Book a discovery call, Send a talent enquiry → /contact?topic=talent).
- **SEO** — metadata + canonical; BreadcrumbList, Service ("Outsourcing &
  specialist talent", areaServed from config), FAQPage via the shared builders.

## Quality gate results

| Check | Result |
| --- | --- |
| `pnpm lint` / `typecheck` / `test` / `build` | clean, zero warnings; 58 unit tests pass |
| Vitest additions | faq-jsonld placeholder exclusion; expertise params parse/serialize round-trip; filtering logic incl. group counts over the real content |
| Playwright (local, chromium + mobile) | 48/48: talent (sections, one h1, no console errors, overflow sweep 360–1920, sub-nav scrollspy, filter by click/keyboard/URL + announcement + fallback, roadmap 7 steps no tabs, FAQ toggles, key links), EOR suite, Home+EOR visual regression |
| axe | zero violations at 1440 and 390 (in the e2e suite, reduced-motion contexts) |
| Keyboard walk (1440) | 53 tab stops, all with a visible focus outline; only sub-44px target is the inline breadcrumb "Home" link (inline-text exception, as on EOR) |
| Reduced motion (390, full scroll-through) | 0 running animations; everything visible except the intentionally disabled roadmap "← Back" button (opacity-50) |
| Lighthouse mobile (prod build) | devtools throttling **92 / 100 / 100 / 100** (FCP 1.3s, LCP 2.0s, TBT 290ms, CLS 0); simulated 99/100/100/100 (observed LCP 161ms) |
| Home + EOR regression | full-page screenshots at 1440/390 match pre-refactor baselines; EOR e2e suite still passes |
| Side-by-side vs Talent.dc.html | 1440 and 390 full-page captures in `.artifacts/talent-{1440,390}.png`; faithful apart from the approved changes below |

## Decisions

- The canvas artboard and the repo export were diffed (asset URLs
  normalised): identical apart from the documented icon-marker substitution,
  so no question was raised.
- Homepage card titles abbreviate three functions ("Healthcare
  Administration", "Financial Planning & Accounting", "Business Operations &
  Admin"); the shared source keeps `title` (full, Talent) plus `homeTitle`
  for those three so one record feeds both pages without changing homepage
  output.
- SegmentedControl paints the selected state with the sliding indicator
  (layoutId) behind the label, so the static look matches the previous plain
  filled buttons exactly; reduced motion snaps. Roadmap keeps its own
  tablist semantics; the navy variant mirrors its look for future use.
- The expertise filter uses toggle semantics (`role="group"` +
  `aria-pressed`), not `role="tablist"` as drawn, because it filters a list
  rather than switching panels (approved change 2).
- Expertise client sits in Suspense with a space-reserving fallback; with
  PPR the real markup streams server-side on request (same pattern and
  reasoning as the EOR calculator), so shared `?function=` URLs render
  filtered server-side.
- Filter buttons are min-h-11 (44px touch target) against the design's 42px,
  consistent with every other control on the site.
- The EOR-strip and models icons at design size 22px use the Icon scale's
  nearest step (24px `lg`), the same rounding used on EOR good-to-know.
- The sub-nav pattern adds edge fades when the row is clipped (from the
  brief's pattern spec); EOR inherits them on narrow screens.
- Automation band image: 240px tall when stacked on mobile, full height
  (min 360px) beside the copy from md — the design draws only the desktop
  band; the mobile crop keeps the subject visible.
- The timeline connector uses the existing `gold-line` token, which is
  exactly the design's #E2D6BC.
- `grid-cols-1 md:grid-cols-2 xl:grid-cols-3` for expertise instead of
  auto-fit so the reflow animation never produces orphan column jumps.

## Differences from the reference (approved)

1. Phosphor icons (duotone features), matching Home and EOR.
2. Expertise filter: aria-pressed toggle group + polite "Showing N
   functions" + `?function=` URL state.
3. One expertise data source (`content/shared/expertise.ts`) feeding Home
   and Talent.
4. Closing CTA secondary → `/contact?topic=talent` (design: mailto).
5. Automation band link → `/ai-automation` (design links the home artboard).
6. FAQPage JSON-LD excludes the bracketed replacement-terms answer.
7. No "Book a discovery call" in the navigation; page CTAs stay.
- **Founder copy update (2026-12-12):** the hero "Every candidate is" card now lists: Vetted and verified, Skills-screened, Interviewed, Reference-checked, Shortlisted to match your hiring requirements. Engagement-model billing: Project-based "Fixed quote, milestone payments"; Part-time and Full-time "Every 2 weeks"; Team-based "Every 2 weeks, per team". The Working-together billing card and the billing FAQ answer were aligned to the same cadence.
- **Founder update (2026-12-12), second round:** the process roadmap is now five steps (Discovery & role brief, Sourcing & screening, Interviews & selection, Agreement & onboarding, Service begins); intro says "Five steps". The unanswered "What if the professional is not the right fit?" FAQ was removed with the placeholders.

## Questions for the founders

- None new. (Replacement terms / guarantee period placeholder below.)

## Placeholders found

- "[To confirm: replacement terms and any guarantee period in the service
  agreement.]" — Talent FAQ, visible on the page, excluded from JSON-LD.
  Listed in docs/design/PLACEHOLDERS.md.
