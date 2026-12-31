# Launch checklist

Everything to do around going live that can't be done in code. Tick items off as you
go. Terms are explained where they first appear.

## 1. Domain (before launch)

- [ ] In Vercel → Project → Settings → Domains, add both `behinddeskglobal.com` and
      `www.behinddeskglobal.com`, and set the one without `www` to **redirect** (308) to
      `www.behinddeskglobal.com`. The site's canonical URLs all use `www`, so search
      engines see one version of each page. (Already set up this way on 2026-12-31.)
- [ ] In Vercel → Settings → Environment Variables, check that
      `GHL_WEBHOOK_URL` is set (contact form; see `docs/design/contact/GHL.md`).
      `NEXT_PUBLIC_SITE_URL` is no longer used and can be deleted if it is there.
- [ ] If the old static site is hosted elsewhere, point the domain's DNS at Vercel and
      retire the old host. The old page addresses (`/index.html`, `/privacy.html`,
      `/terms.html`, `/security.html`, `/onboarding.html`) already redirect permanently
      (301) to their new pages.
- [ ] HTTPS: Vercel issues the certificate automatically. Once it works, the site sends
      `Strict-Transport-Security` (browsers then refuse plain HTTP for two years), so
      make sure every subdomain you use also has HTTPS.

## 2. First production deploy (day one)

- [ ] `https://www.behinddeskglobal.com/robots.txt` says `Allow: /` and lists the sitemap.
      Any preview URL's robots.txt says `Disallow: /` (previews must never be indexed).
- [ ] `https://www.behinddeskglobal.com/sitemap.xml` lists the 10 main pages, the published
      articles and the topic pages that have articles.
- [ ] `https://behinddeskglobal.com/about` redirects to
      `https://www.behinddeskglobal.com/about`.
- [ ] `https://www.behinddeskglobal.com/privacy.html` redirects to `/privacy`.
- [ ] An unknown address, e.g. `/not-a-page`, shows "We couldn't find that page".
- [ ] Run `curl -I https://www.behinddeskglobal.com/` (or securityheaders.com) and check the
      security headers listed in `REPORT.md`, phase 6.
- [ ] Share the home page and one article in a private LinkedIn or Slack message: the
      preview card should show the navy BehindDesk card with the page's title.
- [ ] Run Google's Rich Results Test (https://search.google.com/test/rich-results) on
      `/`, `/employer-of-record`, `/insights` and one article. Expect Organization,
      WebSite (home), Breadcrumbs, FAQ (detected, though Google no longer shows FAQ
      results for most sites) and Article. Record the result in `REPORT.md`.
- [ ] Also run the Schema Markup Validator (https://validator.schema.org) on the same
      pages; it checks every type, including those Google doesn't show.
- [ ] Run PageSpeed Insights (https://pagespeed.web.dev) on `/` and
      `/employer-of-record`. Lab scores should match `REPORT.md`; the "field data" section
      stays empty until the site has had real visitors for a few weeks.

## 3. Google Search Console (day one)

*Search Console* is Google's free dashboard showing which searches find the site,
indexing problems, and Core Web Vitals (speed measured on real visitors' devices).

- [ ] Go to https://search.google.com/search-console, add a **Domain property** for
      `behinddeskglobal.com` and verify it with the DNS TXT record Google gives you (add
      it at the domain registrar). A Domain property covers `www`, the apex and
      `http`/`https` in one place.
- [ ] Sitemaps → submit `https://www.behinddeskglobal.com/sitemap.xml`.
- [ ] URL Inspection → inspect `/` and `/employer-of-record` → **Request indexing**.
- [ ] Add both founders as owners (Settings → Users and permissions), so access doesn't
      depend on one person.

## 4. Bing Webmaster Tools (day one, 5 minutes)

Bing's index also feeds Yahoo and DuckDuckGo results.

- [ ] Go to https://www.bing.com/webmasters and choose **Import from Google Search
      Console**. It copies the verified site and the sitemap.

## 5. After launch (weeks 1–4)

- [ ] Week 1: Search Console → Pages. Every sitemap page should move to "Indexed".
      Pages listed under "Crawled – currently not indexed" usually just need time. No
      sitemap page should be under "Excluded by noindex".
- [ ] Week 2: Search Console → Core Web Vitals. Once there is enough traffic, every URL
      group should be "Good". Vercel → Speed Insights shows the same from your own
      visitors sooner.
- [ ] Week 4: Search Console → Performance → Queries. Compare the searches people
      actually use with `KEYWORDS.md` and adjust titles or descriptions if needed.
- [ ] Watch the browser console on the live site for "Content Security Policy" reports
      for a few weeks. None appeared on any page before launch; if that stays true,
      the fuller policy can be enforced (see `REPORT.md`, phase 6).

## 6. Profiles (when they exist)

- [ ] Create or claim the **LinkedIn company page** and, if you want one, a **Google
      Business Profile** (only if the business has a public address or service area you
      are happy to show).
- [ ] Add each profile's full `https://` URL to `siteConfig.social` in
      `src/config/site.ts`. They then appear as `sameAs` in the Organization structured
      data on every page, which helps search engines connect the profiles to the site.

## 7. Details still to add (removed on request, add back when available)

These were removed from the site on 12 December 2026 at the founders' request. Add them
back only with real values:

- [ ] Registered company name and SEC registration number (footer, About).
- [ ] Office address (footer, About, and Organization structured data `address`; the
      code already supports it).
- [ ] Year founded (About, and Organization structured data `foundingDate`).
- [ ] Reply time and office hours on Contact.

Other open items are listed in `docs/design/PLACEHOLDERS.md`.

## 8. For founder approval

- [ ] The new search titles and descriptions (`REPORT.md`, "Titles and descriptions").
- [ ] Removing the serif font's optical-size axis (`REPORT.md`, phase 5): halves the font
      download, with a slight change to how large headings are drawn.
- [ ] A lawyer's read of the two `legal` Insights articles published on 15 December 2026
      without one (13th-month pay; EOR, outsourcing or contractor), and the other open
      checks in `content/insights/REVIEW.md`.
- [ ] The legal text review with your lawyer, the "At a glance" summaries and the
      section 10 email (`PRIVACY-GAPS.md`).
- [ ] The 404 page's one-line message (`src/content/not-found.ts`).

## 9. Ongoing

- [ ] Every pull request runs the SEO audit and Lighthouse (mobile) in CI. If the
      "SEO audit and Lighthouse" job fails, its log names the page and the problem;
      the Lighthouse reports are attached to the run as an artifact.
- [ ] After every release, look at the "Live site" run on the GitHub Actions tab. Red
      means a live page has a fault, and its log names the page and the problem.
- [ ] When a page's visible copy changes, update its date in `src/config/routes.ts`
      (the sitemap's "last modified"). Bing is only told about pages whose date changed.
- [ ] New article: the sitemap, RSS feed, share card and structured data update
      themselves. Keep the excerpt to 160 characters and write real alt text for its
      image.
- [ ] New page: add it to `src/config/routes.ts` (a test fails until you do), give it
      an `opengraph-image.tsx` (a test fails until you do), and a title and description
      in its `src/content` file.
- [ ] Quarterly: re-run PageSpeed Insights on the main pages and compare with
      `BUDGET.md`.
