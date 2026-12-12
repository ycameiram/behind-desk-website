# Launch checklist

Phase 8 completes this list. Items so far:

## Domain

- [ ] In Vercel → Project → Domains, add both `behinddeskglobal.com` and
      `www.behinddeskglobal.com`, and set `www` to **redirect** (308) to the apex
      `behinddeskglobal.com`. The site's canonical URLs all use the apex, so only one
      version of each page exists for search engines.
- [ ] In Vercel → Settings → Environment Variables, check `NEXT_PUBLIC_SITE_URL` is
      `https://behinddeskglobal.com` for Production (no trailing slash).
- [ ] After the first production deploy, open `https://behinddeskglobal.com/robots.txt`:
      it must say `Allow: /` and list the sitemap. A preview URL's robots.txt must say
      `Disallow: /`.

## Structured data

- [ ] After the first production deploy, run Google's Rich Results Test
      (https://search.google.com/test/rich-results) on `/`, `/employer-of-record`,
      `/insights` and one article. Expect: Organization, WebSite (home), Breadcrumbs,
      FAQ (detected, though Google no longer shows FAQ results for most sites) and
      Article. Record any warnings in `docs/seo-performance/REPORT.md`.
- [ ] Also run the Schema Markup Validator (https://validator.schema.org) on the same
      pages; it checks every type, including those Google doesn't show.
