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
