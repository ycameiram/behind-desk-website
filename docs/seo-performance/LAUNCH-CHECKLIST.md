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
