# About page: build progress

Branch `feature/about-page` → PR into `develop`.

Source of truth: the "About — desktop" artboard on the design canvas, saved
as `docs/design/reference/About.dc.html`, plus the build brief. The
leadership / founders section is removed by the brief and is not built
(no founder cards, names, portraits, LinkedIn links or Person JSON-LD).

## What was built (Step 1 + A1–A9 + SEO)

- **Step 1: content, config and patterns (zero visual change elsewhere):**
  - `src/content/about.ts`: all copy, verbatim from the artboard
    (including the `renderVals()` lists), typed `as const`.
  - `src/config/site.ts`: `founded: "[Year]"` and
    `about.showFaithStatement` (default `true`). Legal name, SEC number,
    address, email and served countries were already in config.
  - `src/lib/placeholders.ts`: `isPlaceholder` + `resolvePlaceholders`
    (production drops the row, development keeps it with a "placeholder"
    marker). Unit-tested.
  - `src/lib/seo/json-ld.tsx`: `organizationEntity` / `organizationJsonLd`
    / `aboutPageJsonLd`; `foundingDate` and `address` omitted while
    placeholders; no `sameAs`, no Person. Unit-tested.
  - New patterns: `statement-card` (navy / outline), `value-card`,
    `detail-list`.
  - Generalised patterns: `icon-fact-strip` (from the Home trust bar;
    `statement` / `fact` variants), `media-band` (from the Talent
    automation band), `icon-check-list` (new `detailed` variant: badge +
    title + text rows; the `compact` variant is unchanged).
  - Extended: `page-hero` (optional eyebrow icon → 28px gold rule, `white`
    tone), `closing-cta` (secondary may be a mailto), `button` (`white`
    variant), `icon-badge` (`circle-tint-xs`, 40px), `RevealItem`
    (`variant="pop"`), `lib/motion.ts` (`popVariants`).
- **A1 hero:** PageHero (white), breadcrumb Home / About, rule eyebrow, H1,
  lead, Book a discovery call (Calendly from config) + Read our story
  (`#story`). Photo `why.jpg` in a 160/16/16/16 frame (clip-path reveal,
  desktop-only parallax); navy WHAT WE DO card rises 0.25s later,
  overlapping bottom-right from lg and stacked full-width below the image
  under lg. Rows link to /employer-of-record, /talent-solutions and
  /ai-automation.
- **A2 facts strip:** IconFactStrip `fact` variant: BASED IN, SERVING (codes
  from `servedCountries`), FOUNDED (`siteConfig.founded`), SERVICES.
- **A3 mission / vision:** two StatementCards (navy + Target, outline +
  TrendUp), serif 32px, revealed in sequence.
- **A4 story (`#story`):** `insight-eor-models.jpg` (16/16/160/16) + the
  three paragraphs, staggered. The founders' review note is not rendered.
- **A5 values (`#values`):** "IMPACT" in gold-text, six ValueCards (grid
  stagger 0.06s, lift 4px on hover/focus, tile scale 1.05; letters
  aria-hidden, titles are H3s), faith statement behind the config switch.
- **A6 standards (`#standards`):** IconCheckList `detailed`: navy top rule,
  line dividers, rows stagger, badges pop 0.9 → 1.
- **A7 talent band:** MediaBand (navy, `cta-team.jpg`, zoom 1.03 on hover,
  white button with press scale) → `/contact?topic=careers`.
- **A8 company details (`#company`):** DetailList from config: Registered
  name, SEC registration no., Registered office, Email, Markets served.
- **A9 closing CTA:** ClosingCta, gold Book a discovery call + outline email
  button (mailto).
- **SEO:** title "About BehindDesk Global" (absolute); description;
  canonical /about; Open Graph + Twitter card with the site OG image;
  robots index/follow; JSON-LD BreadcrumbList + AboutPage (mainEntity
  Organization); `/about` in the sitemap with `lastModified` 2026-12-11.

## Quality gate results

| Check | Result |
| --- | --- |
| `pnpm lint` / `typecheck` / `test` / `build` | clean, zero warnings; 81 unit tests pass |
| Vitest additions | placeholder detection + production drop / development flag; Organization/AboutPage builders omit placeholder `foundingDate`/`address` and include them once real; faith-statement toggle; meta description ≤ 160 |
| Playwright (local, chromium + mobile) | 64/64: About (12 tests on both projects: sections, one h1, no console errors; no founder/leadership text or Person JSON-LD; no `[placeholder]` text or JSON-LD values in production; JSON-LD types; server-rendered metadata incl. og/twitter image and robots; sitemap lastmod; no overflow 360–1920; hero/WHAT WE DO/story anchor/CTA links; every internal link returns < 400; hero card below image under lg, overlapping from lg; axe), plus the Talent and EOR suites |
| axe | zero violations at 1440 and 390 (reduced-motion contexts) |
| Development placeholders | `next dev`: FOUNDED, Registered name, SEC no. and Registered office render with the "placeholder" marker; production build hides all four |
| Keyboard walk (1440) | 31 tab stops, all with a visible focus outline. Sub-44px targets are all shared chrome (skip link, utility-bar email, desktop nav 40px, footer text links) and the inline breadcrumb "Home", unchanged from Home/EOR/Talent; none in the About body |
| Reduced motion (390, full scroll-through) | 0 running animations, no hidden content |
| Motion on (390 and 1440, slow scroll-through) | everything revealed, CLS 0 |
| Lighthouse mobile (prod build) | devtools throttling **93 / 100 / 100 / 100** (FCP 1.3s, LCP 1.3s, TBT 240ms, CLS 0); simulated 99 / 100 / 100 / 100 |
| Home / EOR / Talent regression | `<main>` screenshots from a fresh `develop` build vs this branch at 1440/390: pixel-identical (`maxDiffPixels: 0`), 12/12 over two runs (one earlier run had a single transient miss that did not reproduce). Full-page screenshots differ only in the footer (see Decisions) |
| Side-by-side vs About.dc.html | computed styles at 1440 match the artboard (hero image 560px / 160px corner, story image 520px, H2 46/44/38px, statement 32px, value cards 30px padding / 16px radius / H3 19px, faith statement 18px italic / 720px, section padding 104/88px); captures in `.artifacts/about-{1440,390}.png`. Differences below |

## Decisions

- **Footer placeholders, site-wide.** The footer's `[Office address,
  Philippines]` line and the `[Registered entity name] · SEC Reg. No. [—]`
  segments now follow the same policy as /about: hidden in production,
  shown in development. This changes the footer on every page (Home, EOR,
  Talent full-page captures differ only there: 57px shorter at 390); page
  bodies are pixel-identical.
- **FOUNDED fact while `[Year]` is open:** dropped in production, so the strip
  shows three facts. The strip then uses three columns from lg (matching
  the artboard's `auto-fit` grid, which fills the row) instead of leaving
  a gap. Home's trust bar always has four items and is unchanged.
- **Meta description** trimmed from the brief's 190-character draft to 157
  ("delivered with clear arrangements and" removed): "BehindDesk Global is
  a Philippines-based partner for international businesses: Employer of
  Record, specialist talent and AI automation, with care for people."
- **Title** uses `{ absolute }` so it renders exactly "About BehindDesk
  Global" instead of the root template's "About BehindDesk Global |
  BehindDesk Global".
- **Page social metadata (every public page):** a page-level `openGraph`
  replaces the root one wholesale in Next 16 (documented merge behaviour).
  That dropped the file-based `opengraph-image` and the root `type` /
  `siteName` / `locale` on EOR and Talent. Pages without their own
  `openGraph` inherited the root `url: "/"`, so AI & Automation, Insights,
  Contact, Privacy, Security and Terms reported `og:url` as the home page.
  `src/lib/seo/page-metadata.ts` adds `pageMetadata()` (unit-tested): each
  of those nine pages exports `generateMetadata = pageMetadata({ title,
  description, path })`, which sets the canonical, `og:url` = the page's
  path, `og:title` / `twitter:title` = the tab title (root template read
  from the parent, so it is defined once), the root defaults, and the
  site image read from the parent with Next's content hash
  (`/opengraph-image?<hash>`, same as Home); Twitter copies it from Open
  Graph. Awaiting `parent` reads no runtime data, so every page still
  prerenders with the tags in the initial `<head>`. Side effect: EOR and
  Talent `og:title` now include "| BehindDesk Global", like every other
  page. Styleguide (noindex) and 404 still inherit; Insights articles keep
  their own cover image.
- **Sitemap `lastModified` (every route):** each static route carries its
  content date, the day its visible copy last changed per git history
  (build time rejected: it changes on every deploy; metadata-only and
  zero-visual refactor commits not counted). Home, EOR, Talent, About:
  2026-12-11. AI & Automation, Insights, Contact, Privacy, Security, Terms:
  2026-12-10 (still the scaffold stubs). The route list is typed so a new
  route without a date fails typecheck. `/insights` uses the later of its
  own date and its newest article (`listingLastModified`, unit-tested);
  articles keep their own dates. Bump a route's date when its content
  changes.
- **Standards list:** built on the shared `icon-check-list` (new
  `detailed` variant) and the existing Stagger/RevealItem leaves with a
  shared `popVariants` preset, so there is no page-specific client
  component. Rows use the shared 0.06s stagger.
- **Talent band button** → `/contact?topic=careers` until a careers page
  exists (artboard note "[Careers page to be built]" not rendered).
- **H1 size:** the site-wide `text-h1` token (66px, 1.04, −0.015em) is used,
  as on EOR/Talent; the About artboard draws 64px / 1.03 / −0.02em.
- **Organization JSON-LD:** the root layout already emits a site-wide
  Organization; /about adds AboutPage with its own Organization as
  `mainEntity` (same name/url), as the brief asks.

## Differences from the reference (approved or logged)

1. No leadership / founders section (brief).
2. Story review note and "[Careers page to be built]" not rendered (brief).
3. Placeholder values (FOUNDED, Registered name, SEC no., Registered office)
   hidden in production (brief).
4. Phosphor duotone icons instead of the artboard's image icons.
5. Talent band button → `/contact?topic=careers` (artboard: `#standards`).
6. Hero lead max-width 560px (shared PageHero, as EOR/Talent) vs 580px on
   the About artboard.
7. H1 66px site token vs 64px (see Decisions).
8. Facts strip has three columns from lg while FOUNDED is a placeholder.
- **Founder copy update (2026-12-12):** the H1 is the new brand tagline "Your Business in the Spotlight. Our Team Behind It." The vision/mission section is now vision, mission and purpose, in the founder's wording, verbatim: Vision as a full-width navy card (statement plus a detail line), Mission and Purpose as two outline cards. `StatementCard` gained optional `detail` and `size` props for this. The reference still shows the old two-card layout.
- **Founder update (2026-12-12), second round:** the H1 is now "About BehindDesk Global" with no eyebrow (the tagline stays on Home and in the footer; `PageHero.eyebrow` is optional). The FOUNDED fact and the registered name, SEC number and office rows in Company details were removed with the placeholders.

## Questions for the founders

- Keep the faith statement? It is on by default; switch it off with
  `siteConfig.about.showFaithStatement = false`.
- Social profiles for Organization `sameAs`: none listed until real
  profiles exist.

## Placeholders found

- `[Year]`: founded year (About facts strip, Organization `foundingDate`).
- `[Founders to review and personalise this story, including the year
  founded.]`: About story; not rendered.
- `[Careers page to be built]`: About talent band; button goes to
  `/contact?topic=careers` meanwhile.
- Existing `[Registered entity name]`, `SEC Reg. No. [—]` and `[Office
  address, Philippines]` now also feed About company details.

All listed in `docs/design/PLACEHOLDERS.md`.
