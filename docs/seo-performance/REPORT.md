# Performance and SEO report

Working notes per phase. Phase 8 turns this into the final before/after report.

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

- Canonical URLs use the apex domain `https://behinddeskglobal.com`, no trailing slash
  (`siteConfig.url`). Every page sets a self-referencing canonical through
  `pageMetadata`; the home page uses the root layout's.
- A trailing slash redirects to the clean URL (`/about/` → `/about`, 308, the Next.js
  default).
- Query strings don't create new pages for search engines: `/about?utm_source=x`
  still declares `https://behinddeskglobal.com/about` as its canonical.
- `www.behinddeskglobal.com` → apex is a domain setting in Vercel, not code. It is in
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
