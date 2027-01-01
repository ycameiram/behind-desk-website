# Performance and SEO report

Final report of the performance and SEO work on branch `feature/performance-seo`
(December 2026). The summary comes first; the details of each phase follow. Terms
(LCP, TBT, CLS, Lighthouse) are explained in `BASELINE.md`.

## Summary

- **Every target is met** on a local production build:
  - mobile Lighthouse: Accessibility 100, Best practices 100 and SEO 100 on every
    indexable page; Performance 98–100 on the main pages (median of several runs)
    and 92–100 on the others (one run each);
  - desktop: 99–100 in every category on every page;
  - LCP 1.3–2.0 s (target 2.5 s), CLS 0 (target 0.1), TBT 70–165 ms (target 200 ms).
- **Search engines**: preview deployments can no longer be indexed, every page has its
  own canonical URL, title, description, share card and structured data, the sitemap
  is complete and tested, and there is a real 404 page.
- **Trust**: security headers on every response, and the three legal pages are now
  real pages with the legal text word for word.
- **Guard rails**: an SEO audit script and Lighthouse CI run on every pull request; a
  budget (`BUDGET.md`) says how heavy each page may get.
- **Waiting for the founders**: new search titles and descriptions, a one-line 404
  message, removing a font axis (halves font size), and the legal review. See
  "For founder approval" below.

## Before and after

Mobile (simulated mid-range phone on slow 4G), local production build. **Before** is
`develop` at the start of this work (479d158), **after** is this branch. Each number
is the median of several Lighthouse runs: 3 before, 6 after (from two separate
sessions), 44 for `/ai-automation` after its fix. Lighthouse varies by several points
between runs, so medians are the honest comparison.

| Page | Performance | LCP | TBT | CLS |
| --- | --- | --- | --- | --- |
| `/` | 95 → 98 | 1.84 → 2.00 s | 186 → 75 ms | 0 → 0 |
| `/employer-of-record` | 99 → 98 | 1.84 → 1.74 s | 76 → 164 ms | 0 → 0 |
| `/talent-solutions` | 99 → 99 | 1.92 → 1.77 s | 80 → 96 ms | 0 → 0 |
| `/ai-automation` | 73 → 98 | 5.88 → 1.77 s | 249 → 134 ms | 0 → 0 |
| `/about` | 98 → 99 | 2.03 → 1.81 s | 128 → 85 ms | 0 → 0 |
| `/insights` | 100 → 98 | 1.32 → 1.31 s | 81 → 135 ms | 0 → 0 |
| `/insights/topic/company-news` | 95 → 100 | 2.86 → 1.58 s | 97 → 70 ms | 0 → 0 |
| `/contact` | 99 → 99 | 1.36 → 1.37 s | 98 → 109 ms | 0 → 0 |
| `/privacy` | 100 → 99 | 1.10 → 1.36 s | 89 → 123 ms | 0 → 0 |

Notes on the table:

- **AI & Automation (73 → 98)**: the biggest change. About half of all runs on this page
  were slow (simulated LCP near 6 s), on `develop` too. Found in phase 8: with
  reduced motion on, the hero's live workflow made React throw a hydration error and
  rebuild the section, and its timing confused how Lighthouse estimates LCP.
  Fixed (see "Phase 8" below). After the fix, 41 of 44 runs scored 92–99. The other 3,
  all in one measuring session, still showed about 6 s; see "Remaining issues".
- **Company-news topic (95 → 100, LCP 2.86 → 1.58 s)**: the first article photo now
  loads immediately instead of lazily (phase 5).
- **Home LCP (1.84 → 2.00 s)**: the same within run-to-run variation (the hero photo is
  now AVIF, 18 KB instead of 24 KB). TBT fell from 186 to 75 ms. The first visit after
  a deploy is slower (about 3.5 s) because the server creates the resized photo
  on demand; on Vercel the CDN keeps it after that first request.
- **EOR TBT (76 → 164 ms)**: within the target; single runs on this page range 50–180 ms
  in both versions.
- **Privacy**: was a placeholder before; it is now the full policy, still 99.

Single runs of every page, with all four categories, are in the phase reports
(`.artifacts/lighthouse/`, not committed). In those: Accessibility, Best practices and
SEO are 100 on every page except the two topic pages with no articles yet (SEO 69
because they are deliberately `noindex`, so search engines skip empty pages); desktop
Performance is 99–100 everywhere.

JavaScript per page is unchanged within 1 KB, except the legal pages (+3.4 KB, the
table of contents and print button). See `BUDGET.md`.

## What changed, by phase

| Phase | What | Commit |
| --- | --- | --- |
| 1 | Baseline measurements (`BASELINE.md`) | 758d29e |
| 2 | Previews never indexed, canonical URLs, sitemap from one tested list, real 404 page | b5fb444 |
| 3 | Titles and descriptions, a share card per page, `KEYWORDS.md` | 01fa6e0 |
| 4 | Structured data: one Organization with PNG logo and contact point, WebSite | d5068e8 |
| 5 | First topic-page photo eager, deprecated `priority` removed from the header logo, AVIF images, logo caching, roadmap animation pauses off screen, unused dependency removed | ded2386 |
| 6 | Security headers, the three legal pages from the design boards, `PRIVACY-GAPS.md` | 8c4ece4 |
| 7 | SEO audit script, Lighthouse CI, CI job, `BUDGET.md`; zod no longer trips the CSP | 7a5a0c2 |
| 8 | Live-workflow hydration fix; this report and `LAUNCH-CHECKLIST.md` | 2ec84ea and the final commit |

No visible copy, layout, design or motion changed, apart from the new 404 page and
the legal pages, both built from the approved boards.

## For founder approval

1. **Search titles and descriptions**: what Google shows, not what's on the page. The
   full list, before and after, is under phase 3 "Titles and descriptions". Each lives
   in its page's `src/content/*` file, marked "needs founder approval".
2. **The 404 page's line**: "The page may have moved, or the address may have a typo.
   These links will get you back on track." (`src/content/not-found.ts`).
3. **Removing the serif's optical-size axis** (phase 5): fonts per page 294 → 148 KB,
   faster on every page, but large headings look slightly different. One line in
   `src/app/layout.tsx`.
4. **Legal**: review the text with a lawyer, the "At a glance" summaries (built, hidden),
   and the gaps in `PRIVACY-GAPS.md`.

## Remaining issues

1. **AI & Automation: occasional slow Lighthouse runs.** After the fix, 3 of 44 runs
   (all in one session) still showed a simulated LCP near 6 s, while the page actually
   painted its main text within 0.5 s. When the main text paints a frame after the
   first paint, or Chrome records no LCP element, Lighthouse's phone simulation counts
   all the JavaScript loaded before that moment. The trigger in that session wasn't
   found. Lighthouse CI only warns on performance, so this won't block a pull request.
   After launch, Vercel Speed Insights shows the real visitors' LCP; if it is above
   2.5 s on this page, look again.
2. **TBT is just over target on CI machines for the three service pages.** In the
   first CI run (GitHub's shared 2-core machines, best of 3 runs): EOR 237 ms, Talent
   202 ms, AI & Automation 226 ms, against a 200 ms target. Their performance scores
   still passed 90, and locally the same pages measure 96–164 ms. Lighthouse CI shows
   these as warnings. If real-visitor data after launch shows slow taps on these
   pages, the interactive sections (calculator, finder, expertise filter) are where to
   start.
3. **The AI & Automation page's HTML is large** (847 KB before compression, mostly the
   data React needs to make the page interactive). It doesn't hurt the scores today,
   but it is the first place to look if the page gets slower.
4. **Fonts are 296 KB per page** until the optical-size decision above.
5. **Google Rich Results Test** needs a public URL; it is on the launch checklist.
6. **The fuller Content-Security-Policy is report-only.** Enforce it after a few weeks
   without reports on the live site (phase 6).
7. **Organization `sameAs` is empty** until the LinkedIn page (or other profiles) exist.
8. **No real-visitor data yet.** Core Web Vitals from real visitors appear in Search
   Console and Speed Insights a few weeks after launch.

## Phase 8: final checks

- **Hydration error on AI & Automation, fixed.** Found while investigating the page's
  uneven scores. The hero's live workflow shows its finished state to visitors with
  reduced motion. The server can't know that setting, so the HTML always has the
  starting state, and React threw error #418 (hydration mismatch) on every such visit,
  then rebuilt the section. A new hook, `useHydrated` (`src/lib/hooks/use-hydrated.ts`,
  tested), switches to the finished state only after hydration. Checked on 11 pages,
  phone and desktop, with and without reduced motion: no errors left.
- **SEO audit on the final build**: 14 pages, 20 internal link targets, passed.
- **CSP**: no reports on any page with zod (contact, EOR, AI, Talent).
- **Bundle**: per-page JavaScript within 1 KB of the start, legal pages +3.4 KB.

## Phase 2: technical SEO foundations

### Preview deployments are never indexed

- `src/lib/seo/indexing.ts` decides whether a deployment may be indexed: only when
  `VERCEL_ENV` is `production`. Vercel sets this variable itself: `production` for the
  live domain, `preview` for pull-request and branch deployments.
- Outside production, `robots.txt` says `Disallow: /` (no crawling at all), and every
  response carries the header `X-Robots-Tag: noindex, nofollow` (set in `next.config.ts`).
  The header matters because a page that is linked from elsewhere can still be indexed
  even when robots.txt blocks crawling.
- A local `pnpm build` has no `VERCEL_ENV`, so it behaves like a preview. To measure
  the real production behaviour locally (Lighthouse, the SEO audit), build with
  `VERCEL_ENV=production pnpm build`.
- Verified with `curl` on both builds: preview → `Disallow: /` and the noindex header
  on 200 and 404 responses; production → the normal robots.txt and no header.
- Unit tests: `src/lib/seo/indexing.test.ts` (both environments).

### One URL per page

- Canonical URLs use `https://www.behinddeskglobal.com`, no trailing slash
  (`siteConfig.url`; without `www` until 2026-12-31). Every page sets a self-referencing canonical through
  `pageMetadata`; the home page uses the root layout's.
- A trailing slash redirects to the clean URL (`/about/` → `/about`, 308, the Next.js
  default).
- Query strings don't create new pages for search engines: `/about?utm_source=x`
  still declares `https://www.behinddeskglobal.com/about` as its canonical.
- `behinddeskglobal.com` → `www` is a domain setting in Vercel, not code. It is in
  `LAUNCH-CHECKLIST.md`.
- The 404 page and `/styleguide` no longer inherit the home page's canonical
  (a canonical pointing a "not found" page at the home page sends mixed signals).

### Old-site links

Every link on the old static site (`legacy/*.html`) was checked. The old pages were
`index.html`, `privacy.html`, `security.html`, `terms.html` and `onboarding.html`; all five
already return a 301 (permanent redirect) to their new pages, verified with `curl`.
The other old links were in-page anchors (`#eor`, `#services`, `#industries`, `#how`,
`#top`). The part after `#` never reaches the server, so anchors can't be redirected:
`/index.html#services` lands on the new home page's top.

### Real 404 page

- `src/app/not-found.tsx`: heading "We couldn't find that page", one short line, and
  links to Home, the three services, Insights and Contact. Copy in
  `src/content/not-found.ts` (the line under the heading is new copy, for founder
  approval).
- It returns HTTP status 404 (not a "soft 404" with status 200), is `noindex`, and has
  no canonical. Unknown article and topic URLs under `/insights` also return 404
  (through `src/proxy.ts`). Checked locally with Playwright on desktop and mobile.

### Sitemap

- `src/config/routes.ts` holds `PUBLIC_ROUTES`: every public static page with the date
  its content last changed. The sitemap uses it, and the SEO audit (phase 7) reads the
  sitemap. `src/config/routes.test.ts` fails if a static page is added without being
  listed (or deliberately unlisted).
- The sitemap only contains indexable pages that return 200: the static pages, the
  published articles, and topic pages that have articles. Verified: all 14 URLs return 200.
- `/styleguide` is `noindex, nofollow` and disallowed in robots.txt.

## Phase 3: on-page SEO

### Titles and descriptions (for founder approval)

Search titles and descriptions only: nothing visible on the pages changed. Each lives
in the page's own `src/content/*` file, marked "needs founder approval". Numbers are
character counts of the full title as it appears in search results.

| Page | Before | After |
| --- | --- | --- |
| `/` title | BehindDesk Global \| Employer of Record and talent in the Philippines (68, too long) | BehindDesk Global \| Philippine EOR, Talent and Automation (57) |
| `/about` title | About BehindDesk Global (23, too short) | About BehindDesk Global, a Philippines-based partner (52) |
| `/talent-solutions` title | Talent Solutions \| BehindDesk Global (36) | Filipino Talent and Outsourcing \| BehindDesk Global (51), adds the words people search for |
| `/insights` title | Insights \| BehindDesk Global (28, too short) | Insights on EOR, Talent and Automation \| BehindDesk Global (58) |
| `/contact` title | Contact \| BehindDesk Global (27, too short) | Contact Us or Book a Discovery Call \| BehindDesk Global (55) |
| `/security` title | Security \| BehindDesk Global (28, too short) | Security and Data Protection \| BehindDesk Global (48) |
| `/employer-of-record` description | The hero paragraph (164, cut off in results) | Employ a Filipino professional without setting up a local entity. We handle the employment administration; you direct the work. Every cost shown upfront. (153) |
| `/privacy` description | How BehindDesk Global collects, uses and protects personal information. (71, too short) | How BehindDesk Global collects, uses, shares and protects personal information, and how to ask to access, correct or delete your information. (141) |
| `/terms` description | Terms governing use of the BehindDesk Global website. (53, too short) | The terms for using the BehindDesk Global website: general information only, no client relationship, our intellectual property and how to reach us. (147) |
| `/security` description | How BehindDesk Global protects client and employee data. (56, too short) | How BehindDesk Global protects business information: need-to-know access, staff training, secure communication and how we respond to incidents. (143) |
| Case study title | When an offshore “contractor” relationship is tested. \| BehindDesk Global (73, too long) | Pascua v Doessel: offshore contractors \| BehindDesk Global (58). The article's visible headline is unchanged. |
| Case study description | A real Fair Work Commission matter that highlights why the structure behind an offshore team matters. (101, too short) | A Philippines-based worker engaged as a contractor was found to be an employee. What the Fair Work Commission case means for structuring an offshore team. (154) |

The case study uses two new optional article fields, `seoTitle` and `seoDescription`
(documented in `content/insights/README.md`), so a long headline or short excerpt can
stay as written on the page.

Unchanged (already within range): Employer of Record title, AI & Automation title and
description, About, Talent, Contact, Insights and home descriptions, topic pages, the
"Introducing" article, Privacy Policy and Terms of Use titles.

Verified on the production build: every indexable page has exactly one title and one
description, within 30–60 and 120–160 characters, and no two pages share either.

### Headings, links, images

- **Headings**: every page has exactly one H1, and heading levels never skip (no H2
  followed directly by an H4). No changes needed.
- **Link text**: every link says where it goes ("Explore Employer of Record", "See the
  full responsibilities table"). There are no "Read more" or "Click here" links; the
  two icon-only share links have an `aria-label`. No changes needed.
- **Internal links**: every internal link on every page points at a page that exists.
- **Image alt text**: every image has an `alt` attribute. Photos that carry meaning
  describe what is shown ("Professional in a navy blazer, arms crossed"). Images left
  empty on purpose (`alt=""`) are decorative or sit right next to text that says the same
  thing: the logo beside the "BehindDesk Global" wordmark, article card photos under
  their titles. That is the correct pattern for screen readers.
- **File names**: images are already named for what they show
  (`home-hero.jpg`, `service-employ.jpg`, `insight-case-law.jpg`). No renames.

### Share images (Open Graph)

*Open Graph* is the standard that LinkedIn, Facebook, X, Slack and WhatsApp read to
build the preview card when someone shares a link.

- One generator, `src/lib/seo/og-card.tsx`: navy background, gold rule, gold eyebrow,
  title, description, and the light logo with the domain along the bottom.
- Every page now has its own card (`opengraph-image.tsx` in each route folder) instead
  of one generic image. The copy comes from `src/content/shared/og.ts`, which reuses
  each page's search title and description, so a card never says something the page
  doesn't. Articles and topic pages build theirs from the article or topic.
- `pageMetadata` no longer copies the home image into every page. A unit test
  (`src/lib/seo/og-card.test.ts`) fails if a page is added without its own card.
- Verified on every indexable page: `og:title`, `og:description`, `og:url` (equal to the
  canonical), `og:image`, `twitter:card` (`summary_large_image`) and `twitter:image`.
- The cards use the default font built into the image generator (Geist), as the
  existing article card did. Using the brand serif would mean committing a font file
  for the generator; not done.

## Phase 4: structured data

*Structured data* (JSON-LD) is a block of machine-readable facts in each page, in the
shared schema.org vocabulary. Search engines use it to understand who the business is
and, for some types, to show richer results (breadcrumb trails, a logo, a site name).

### What changed

- **Organization**, on every page from the root layout. Now built by one function
  (`organizationJsonLd` in `src/lib/seo/json-ld.tsx`) instead of a hand-written object in
  the layout. Adds:
  - an `@id` (`https://www.behinddeskglobal.com/#organization`), so the Organization on
    every page, and the provider of each Service, the publisher of each article and the
    main entity of About and Contact, are recognised as one company;
  - a **PNG logo** (`public/brand/behinddesk-logo-512.png`, 512×512, white background).
    Google doesn't accept SVG for the Organization logo. The PNG is generated from the
    SVG by `scripts/generate-logo-png.mjs`; re-run it if the logo changes;
  - a **contact point** (customer service, the public email, the four served countries,
    English). This is the same builder the Contact page already used, now shared. No
    phone number or opening hours, because none are published;
  - `alternateName` "BehindDesk" and the site description;
  - `sameAs` (links to official social profiles) from the new `siteConfig.social`. It is
    empty, so nothing is output yet. Listed in `docs/design/PLACEHOLDERS.md`.
- **WebSite** on the home page: name "BehindDesk Global", alternate name "BehindDesk",
  URL, publisher. This is what Google uses for the site name shown above results. No
  `SearchAction` (that is for sites with their own search box).
- Articles and the Insights listing now name the publisher with the PNG logo too.

### Audit of what was already there (no changes needed)

| Type | Pages | Notes |
| --- | --- | --- |
| Service | EOR, Talent, AI & Automation | EOR carries an Offer with the published US$190 monthly fee. Talent and AI show no price on the page, so their schema has none. AI lists what it builds as an OfferCatalog without prices. |
| FAQPage | Home, EOR, Talent, AI, Contact | Every question in the schema is visible on the page with its answer. Since 2023 Google shows FAQ rich results only for government and health sites, so no visible change in search is expected; the markup is still valid and other engines read it. |
| BreadcrumbList | All service pages, About, Contact, Insights, topics, articles | Positions, names and URLs correct; matches the visible breadcrumbs. The legal pages get theirs in phase 6. |
| Blog / CollectionPage / BlogPosting | Insights, topic pages, articles | Headline, image, dates, author and publisher (the company, never a person), section and word count. Empty topic pages are `noindex` and emit none. |
| ContactPage, AboutPage | Contact, About | Organization as the main entity. |

### Validation

- Unit tests: `src/lib/seo/json-ld.test.ts` (Organization id, PNG logo, contact point,
  no `sameAs` while empty, no bracketed placeholders, WebSite without SearchAction,
  Service provider id), plus the existing breadcrumb, FAQ, contact and insights tests.
- Production build, every indexable page: each JSON-LD block parses, has
  `@context`, has the fields Google requires for its type, breadcrumb positions run
  1, 2, 3…, every FAQ question is visible on the page, and no value contains a
  `[placeholder]`. All pages passed.
- **Google Rich Results Test: not run yet.** It needs a public URL that Google can
  crawl; localhost isn't reachable, and preview deployments now block crawlers on
  purpose. It is in `LAUNCH-CHECKLIST.md` for the first production deploy (or paste a
  page's HTML into the test's "Code" tab).

## Phase 5: performance

### How it was measured

Lighthouse 13 on a local production build (`VERCEL_ENV=production pnpm build`, then
`next start`), simulated mid-range phone on a slow 4G connection ("mobile") and a
desktop profile. A single Lighthouse run varies by several points, so every change below
was measured as the **median of 3 runs**. The phase 1 baseline was one run per page;
re-measuring the unchanged home page with 3 runs gave performance 98 / LCP 2.19 s /
TBT 37 ms, against the single baseline run's 87 / 3.39 s / 260 ms. Part of the
headline improvement in the final table is that noise. The per-change numbers below
are the reliable ones.

Terms: **LCP** (Largest Contentful Paint) is when the biggest thing on screen appears;
target 2.5 s or less. **TBT** (Total Blocking Time) is how long the page is too busy to
respond to a tap while loading; target 200 ms or less. **CLS** (Cumulative Layout Shift)
is how much things jump around; target 0.1 or less.

### Changes, each measured before and after (mobile, median of 3)

| Change | Page | Before | After |
| --- | --- | --- | --- |
| First article card on a topic page loads eagerly at high priority (it is the largest element there; it was lazy-loaded) | `/insights/topic/company-news` | perf 94, LCP 3.01 s | perf 100, LCP 1.66 s |
| | `/insights/topic/eor-and-employment` | perf 100, LCP 1.29 s | unchanged |
| Header logo: `loading="eager"` instead of `priority`, which is deprecated in Next.js 16. Checked again in phase 8: the logo is requested at low priority before and after (React adds a preload hint for it either way), so the LCP difference here is run-to-run variation, not this change | `/` | LCP 2.19 s | LCP 1.97 s |
| Images served as AVIF first, WebP as fallback (about 20% smaller for photos) | all | WebP | AVIF, verified with `curl` |
| `/brand/*` logos cached for a day in the browser (they were revalidated on every page view) | all | `max-age=0` | `max-age=86400, stale-while-revalidate=604800` |
| Roadmap halo animation pauses when the roadmap is off screen | `/`, `/employer-of-record` | always running | runs only while visible |
| Removed the unused `@mdx-js/react` dependency (`src/mdx-components.tsx` replaces it) | none (build only) | | |

### Tried and rejected

| Experiment | Result | Decision |
| --- | --- | --- |
| Stop preloading the serif font files | `/` LCP 1.97 s → 3.68 s, small layout shifts appeared (CLS 0.009–0.026) | Rejected, reverted |
| Remove the serif font's optical-size (`opsz`) axis | Fonts per page 294 KB → 148 KB; `/about` LCP 2.03 → 1.35 s, `/employer-of-record` 1.81 → 1.40 s; `/` about the same | **Not applied: needs founder approval.** `opsz` adjusts the serif's letter shapes for large and small sizes; without it, large headings look slightly different. One line in `src/app/layout.tsx`. |

### Checked, no change needed

- **Fonts**: the italic serif *is* used (footer tagline, home hero card, About values,
  article quotes), so it stays.
- **Lazy-loading below-the-fold interactive parts** with `next/dynamic`: after the
  changes above, mobile TBT is 20–130 ms on every page (target ≤200 ms), and the
  shared JavaScript is mostly the Next.js framework itself. Splitting the roadmap,
  calculator or form into separate chunks would add requests for no measurable gain, so
  it wasn't done.
- **Motion library**: loaded with `LazyMotion` and the small `m` components everywhere
  (no full `motion.` imports). Tree-shaking works.
- **Scroll-spy** (tables of contents, sticky sub-navigation): it runs on the motion
  library's scroll value, which fires at most once per frame, so it is already throttled.
- **Continuous animations**: the tool marquee and the live workflow already pause when
  off screen, when the tab is hidden, and under reduced motion.
- **Caching**: JavaScript, CSS and fonts are served `immutable` for a year (content-hashed
  file names). Pages are prerendered (static shell plus streamed parts). Optimised
  images are cached for 4 hours by default.
- **Third parties**: none. Only Vercel Analytics and Speed Insights, which load from the
  site's own domain and only on Vercel.
- **Images**: every image has `sizes`; only the hero images are preloaded; none is larger
  than 2400 px or 300 KB.

## Phase 6: security headers and legal pages

### Security headers

Set on every response in `next.config.ts` from `src/lib/security-headers.ts`
(unit-tested). Verified with `curl -I` on a page and on a 404:

| Header | Value | What it does |
| --- | --- | --- |
| Strict-Transport-Security | `max-age=63072000; includeSubDomains` | Browsers use HTTPS only, for two years, on the domain and subdomains |
| X-Content-Type-Options | `nosniff` | Browsers don't guess file types (blocks a class of script injection) |
| Referrer-Policy | `strict-origin-when-cross-origin` | Other sites see only `behinddeskglobal.com`, never the full page address |
| Permissions-Policy | `camera=(), microphone=(), geolocation=()` | No page can ask for the camera, microphone or location |
| X-Frame-Options | `DENY` | The site can't be shown inside another site's frame (clickjacking) |
| Content-Security-Policy | `frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'` | Enforced: same framing rule, plus no `<base>` or form hijacking and no plugins |
| Content-Security-Policy-Report-Only | the fuller policy (below) | Logs, never blocks |

**The Content-Security-Policy trade-off.** A CSP lists where scripts, styles and images
may come from. Next.js puts small inline scripts in every page (the page's data), so a
strict policy needs either `'unsafe-inline'` for scripts or a *nonce* (a random value per
response). Nonces require every page to be rendered on each request, which turns off
the static, CDN-cached pages and makes the site slower. So:

- the enforced policy has only the four directives that can't break anything;
- the fuller policy (`default-src 'self'`, scripts from the site and Vercel's analytics
  host, styles, images, fonts and connections from the site only, no frames) runs as
  **Report-Only**: browsers write what it *would* block to the DevTools console without
  blocking.

Checked on 9 pages in Chrome: the only report is on `/contact`, where the form
validation library (zod) tests whether `eval` is allowed. That test catches its own
error and falls back, so nothing breaks. Lighthouse still counted it as a logged issue
(best practices 96 on `/contact`), so phase 7 turned that test off (see there). To enforce the fuller policy later: watch the production console for a few
weeks, then rename the header to `Content-Security-Policy` and add
`upgrade-insecure-requests`.

### Legal pages

Built from the design boards (Privacy/Terms/Security.dc.html):

- **Text verbatim** from the old site's pages (`legacy/*.html`, last updated 13 August
  2026). `src/content/legal.test.ts` parses the old HTML and fails if one word, title,
  list item or the date differs.
- **One template** for the three pages (`src/components/sections/legal/legal-page.tsx`)
  built from page-agnostic parts in `src/components/patterns/legal/`. Hero with
  breadcrumb, "Last updated", reading time and a **Print or save as PDF** button; tabs
  between the three pages; a sticky numbered **On this page** list (the article table of
  contents, moved to `src/components/patterns/` and now shared, with optional section
  numbers); the navy contact card; "Also read".
- **"At a glance" summaries**: built, hidden until approved
  (`siteConfig.legal.showSummaries`).
- **Print**: header, footer, tabs, table of contents and cards are hidden when printing.
- **SEO**: titles and descriptions from phase 3, a share card each, `WebPage` and
  `BreadcrumbList` structured data, and the sitemap date is the text's last change
  (kept equal by a test).
- **Checked**: one H1 each, axe accessibility scan clean at 1440 px and 390 px, mobile
  Lighthouse performance 99–100.
- What the policy text doesn't yet cover is in `PRIVACY-GAPS.md`.

## Phase 7: automated checks

### SEO audit (`pnpm seo:audit`)

`scripts/seo-audit.mjs` checks a running production build the way a search engine
sees it. It reads `robots.txt` and the sitemap, then for every page in the sitemap:

- the page answers 200, is not `noindex`, and its canonical equals its sitemap URL;
- exactly one title (60 characters or fewer) and one description (160 or fewer; a
  warning under 120), and no two pages share either;
- exactly one H1, and every image has an `alt` attribute and a file that exists;
- every JSON-LD block parses and has `@context` and `@type`;
- every internal link on the page resolves to a 200 page (a warning if it redirects);
- the page's text and H1 are in `<main>` before any JavaScript runs;
- and an unknown address answers 404 with `noindex`.

It exits with an error if anything fails, so CI stops. Run it locally with
`VERCEL_ENV=production pnpm build && pnpm start`, then `pnpm seo:audit` in a second
terminal. Result on the final build: **14 pages, 20 internal link targets, passed**.

### Lighthouse CI (`pnpm lhci`)

`lighthouserc.json` runs Lighthouse 3 times on each main page (home, the three
services, About, Careers, Insights, one article, Contact) on the mobile profile, and judges the median run:

| Category | Rule |
| --- | --- |
| SEO | must be 100, otherwise CI fails |
| Accessibility, Best practices | must be 95 or more, otherwise CI fails |
| Performance | should be 90 or more; below that CI shows a warning but passes |

Performance is a warning, not a failure, because the score moves by several points
from run to run on shared CI machines. The speed and size budgets from `BUDGET.md`
(LCP, CLS, TBT, JavaScript, fonts, images) are warnings for the same reason. Reports are kept as a downloadable CI artifact for 14 days. Locally:
start the production build on port 3000, then `pnpm lhci`; reports go to
`.lighthouseci/` (git-ignored).

### CI

A second job, **SEO audit and Lighthouse**, runs after the existing checks pass
(`needs: verify`). It builds with `VERCEL_ENV=production`, starts the site, then runs
the SEO audit and Lighthouse CI. The existing job is unchanged.

### After each release (added 2026-12-30)

`.github/workflows/live-site.yml` starts when Vercel reports a finished production
release. It works once the file is on `main`.

1. **Check the live site.** Every response names its commit in an `X-Release` header
   (`src/lib/release-header.ts`). The job waits up to three minutes for the released
   commit, then runs the SEO audit on the live pages. It also fails if the
   addresses in the sitemap redirect. They did until the site's address was changed to
   `www` (SEO plan tasks 1 and 7, 2026-12-31).
2. **Tell IndexNow what changed.** *IndexNow* is a free way to tell Bing and some other
   search engines about changed pages; Google doesn't take part.
   `scripts/indexnow.mjs` compares each live page's date, title, description and main
   text with what the last run saved, and sends only the pages that are new, changed or
   gone. Until 2027-01-01 it compared dates only, so most changes in SEO phases 14 and
   15 were not sent. It sends nothing
   while the sitemap's addresses redirect, and says so in the log. The key in
   `public/` is meant to be public.

To check the live site at any time: `pnpm seo:audit https://www.behinddeskglobal.com --live`,
or **Run workflow** on the Actions tab.

### Fixed along the way

- **Contact page best practices 96 → 100.** Lighthouse logged the form library's
  `eval` test (see phase 6) as a browser issue. zod now runs with its `jitless`
  setting (`src/lib/zod-config.ts`, imported by every module that uses zod; a test
  enforces it), which skips the test. No CSP report is left on any page. Only zod's
  `config` function is imported there: a first version that re-exported all of zod
  from one module added about 98 KB to four pages, caught by the bundle analyzer and
  undone before commit.

### Budget

`BUDGET.md` sets the JavaScript and page-weight limits at the final measurements
plus 10%, and explains how to check them.
