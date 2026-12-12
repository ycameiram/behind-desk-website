# Employer of Record page: build progress

Built in one phase on `feature/eor-page` from the approved EOR artboard
(`docs/design/reference/EOR.dc.html`) with the founders' approved changes:
Phosphor icons, calculator driven by `src/lib/calculator.ts` +
`src/config/pricing.ts` with a custom ₱ input and "More options", "Email us
this estimate", stacked cards instead of sideways-scrolling tables on
mobile, no "Book a discovery call" in the navigation, placeholders from
config, FAQ JSON-LD without placeholder answers.

## What was built (E0–E12)

- Shell & SEO: metadata, BreadcrumbList + Service + FAQPage JSON-LD (the
  two placeholder answers are excluded from the FAQ markup).
- Hero: photo + management-fee panel joined on desktop, stacked on mobile;
  panel contents (fee, recruitment note) from `src/config/pricing.ts`.
- Sticky sub-nav: scrollspy, gold `layoutId` indicator, sideways-scrolling
  row on narrow screens, slides up in step with the header via a shared
  `HeaderScrollProvider` (homepage header behaviour unchanged).
- Overview with the arrangement diagram in HTML/CSS: nodes + connectors
  draw in on reveal, vertical below md, full-text `aria-label` on the figure.
- What's included (6 cards), Two ways to start (light + navy lift cards).
- Roadmap reused on the EOR path, tabs hidden (moved to
  `src/components/sections/shared/roadmap.tsx`; homepage import updated).
- Responsibilities: real `<table>` on md+, stacked cards below; only one
  version in the accessibility tree at a time.
- Calculator: `calculateEorCostFromPhp` on top of `calculateEorCost` (no
  statutory maths in components); presets + validated custom ₱ input (zod);
  recruitment segmented control; Radix Collapsible "More options" (HMO,
  allowances, FX, Monthly/Annual); assumptions sentence generated from
  config with a "Pending payroll verification" badge driven by `verified`
  flags; spring-animated total (exact on settle), PHP equivalent, animated
  stacked bar with legend + aria-label, PHP/USD line items, one-off
  recruitment row, Calendly CTA, pre-filled mailto, debounced `aria-live`;
  state in validated URL params (`router.replace`, no scroll).
- Comparison: table from lg with the EOR column washed gold; segmented
  one-model-at-a-time view below lg. Good to know, FAQ (shared accordion),
  closing CTA.

## Quality gate results

- `pnpm lint && typecheck && test && build`: clean, zero warnings; 48 unit
  tests (calculator parity for every preset, FX/extras conversion, URL
  param parsing).
- Playwright (local, specs in git-ignored `e2e/`): 51 passed / 5 skipped
  across chromium + mobile, including the EOR suite (sections, sub-nav +
  scrollspy, calculator presets/custom/recruit/More options/URL state,
  shared-URL restore, comparison switcher, FAQ, roadmap, overflow sweep
  360–1920) and the unchanged homepage suites.
- axe: zero violations at 1440 and 390.
- Keyboard walk: 63 tab stops, every one with a visible focus outline; only
  sub-44px target is the inline breadcrumb link (inline-text exception).
- Reduced motion: everything appears instantly with no movement; 0 running
  animations (the only sub-50 % opacity element is the intentionally
  disabled roadmap "← Back" button).
- Lighthouse, production build, mobile (`/employer-of-record`):

  | Method | Perf | A11y | BP | SEO | Notes |
  | --- | --- | --- | --- | --- | --- |
  | devtools throttling | **92** | 100 | 100 | 100 | FCP 1.3s · LCP 1.3s · TBT 320ms · CLS 0.026 |
  | simulated (default) | 79 | 100 | 100 | 100 | reports LCP 5.3s while its own trace observes 232ms |

  Same lantern-on-localhost artifact documented for the homepage: with no
  real network, every JS chunk completes before the hero paints, so the
  simulator counts hydration as an LCP dependency ×4 CPU. Re-check on the
  real deployment.
- Screenshots and all QA scripts live locally in `.artifacts/` (git-ignored).

## Decisions

- No EOR SPEC.md exists; the artboard `reference/EOR.dc.html` (identical to
  the design canvas, verified earlier against the artifact) is the copy
  source, with the approved changes from the founders' brief on top.
- FAQ answer 1 interpolates `siteConfig.legal.entityName`, so it renders
  "BehindDesk Global [Registered entity name]…" instead of the mock's
  "[entity name]" — same placeholder, one config source.
- FAQ JSON-LD exclusion rule: any answer containing a `[` placeholder is
  excluded (currently Q1 and Q6).
- Assumptions box: title "Assumptions (illustrative)" + a separate badge
  ("Pending payroll verification") driven by the config `verified` flags,
  instead of baking the status into the title as the mock does. The
  "Excludes …" tail drops HMO/allowances once they are entered.
- Calculator bar: an "Extras" segment (HMO + allowances) appears only when
  those are set; colours use the existing navy/steel/gold/gold-text tokens
  plus navy-border-strong for Extras.
- Mobile calculator pattern: inputs card, then results card, plus a slim
  sticky strip (aria-hidden, duplicate info) that keeps the running total
  visible while the section scrolls.
- The calculator streams inside `Suspense` (`useSearchParams`), so shared
  URLs render server-side with the right values; the fallback reserves the
  space.
- Comparison table switches to the segmented view below lg (not md): four
  columns at 768px would be unreadably narrow, and the reference's own
  min-width forces sideways scrolling there, which the brief forbids.
- Diagram bracket: the desktop dashed bracket becomes a dashed message box
  on mobile (the spanning shape has no vertical equivalent).
- Hero (and "Your professional" node) keep the homepage icon map
  (`Users → UsersThree`).
- `useSpring` rested a few cents off the target, so the animated total uses
  `animate()` (snaps exactly on completion).
- Sub-nav auto-scroll moves only the row (`scrollTo` on the container):
  `scrollIntoView` on mount scrolled the page itself and robbed the
  sections above of their one-shot reveals under reduced motion.
- UtilityBar is now a named `<section aria-label="Service information">` —
  it sat outside every landmark (axe `region`, latent on the homepage too).
- "Pending payroll verification" badge text is navy on gold-tint (gold-text
  at 11px fails WCAG contrast on that background).

## Differences from the reference

- Navigation has no "Book a discovery call" anywhere (approved change);
  page-level CTAs unchanged.
- Phosphor icons replace lucide (approved change).
- "Email me this estimate" → "Email us this estimate", pre-filled to
  hello@behinddeskglobal.com with the estimate and share URL (approved).
- Custom ₱ input, "More options" and the PHP-equivalent line are additions
  the brief approved; the default view matches the artboard.
- Calculator statutory figures use the precise rates in
  `src/config/pricing.ts` (SSS MSC brackets + EC, PhilHealth band), so
  totals differ by a few dollars from the artboard's simplified
  illustration (e.g. ₱50,000 → US$1,209.77 vs US$1,205.17 in the mock).
- Comparison/responsibilities tables never scroll sideways (approved
  change 4): stacked cards / segmented switcher instead.
- **Founder copy update (2026-12-12):** the responsibilities note "Leave, disciplinary and termination processes follow your agreement and Philippine law. [Wording pending review by Philippine counsel.]" is removed on founder request. The roadmap footer note "Timelines depend on …" is removed too (shared roadmap).
- **Founder update (2026-12-12), second round:** the process section uses the founder's 5-step EOR journey ("From hiring decision to day one."). The diagram's counsel note, the "[Counsel review pending.]" note, the entity name in "Who is the legal employer?" and the unanswered "Are there setup fees or minimum terms?" FAQ were removed with the placeholders.

## Questions for the founders

- The reference calculator's assumptions sentence says "SSS employer 10%
  (salary credit capped at ₱35,000)" — the live calculator also adds the
  EC (₱10/₱30) component carried over from the legacy site's assumptions.
  Confirm the EC component should stay.

## Placeholders found

- "[To confirm: setup fees, minimum term and notice period.]" (FAQ answer,
  excluded from JSON-LD) — added to docs/design/PLACEHOLDERS.md.
- Existing ones surfaced on this page: entity name (overview diagram note,
  FAQ), counsel-review notes (responsibilities, good-to-know), payroll
  verification for all rates.
