/**
 * Every public, indexable static route, with its content date: the day the
 * page's visible copy last changed (not the build time, which would churn
 * on every deploy). Update a route's date whenever its content changes.
 * Legal pages use their text's "Last updated" date (src/content/legal.ts;
 * src/content/legal.test.ts keeps the two equal).
 *
 * One list for the sitemap (src/app/sitemap.ts) and the SEO audit
 * (scripts/seo-audit.mjs reads the sitemap it produces). Article and topic
 * URLs are added from the published insights, not listed here.
 * src/config/routes.test.ts fails if a static page is missing from it.
 */
export const PUBLIC_ROUTES = [
  { path: "/", lastModified: "2026-12-31" },
  { path: "/employer-of-record", lastModified: "2027-01-01" },
  { path: "/talent-solutions", lastModified: "2027-01-01" },
  { path: "/talent-solutions/virtual-assistants", lastModified: "2027-01-01" },
  { path: "/talent-solutions/paraplanning", lastModified: "2027-01-01" },
  { path: "/ai-automation", lastModified: "2027-01-01" },
  { path: "/ai-automation/ai-receptionist", lastModified: "2027-01-01" },
  { path: "/ai-automation/ai-receptionist/salons", lastModified: "2027-01-01" },
  { path: "/ai-automation/ai-receptionist/restaurants", lastModified: "2027-01-01" },
  { path: "/ai-automation/gohighlevel", lastModified: "2027-01-01" },
  { path: "/missed-call-calculator", lastModified: "2027-01-01" },
  { path: "/about", lastModified: "2026-12-17" },
  { path: "/careers", lastModified: "2026-12-17" },
  { path: "/insights", lastModified: "2027-01-01" },
  { path: "/contact", lastModified: "2026-12-17" },
  { path: "/privacy", lastModified: "2026-08-13" },
  { path: "/security", lastModified: "2026-08-13" },
  { path: "/terms", lastModified: "2026-08-13" },
] as const satisfies readonly { path: `/${string}`; lastModified: string }[];

export type PublicRoutePath = (typeof PUBLIC_ROUTES)[number]["path"];

/** Static pages that exist but are never indexed or listed in the sitemap. */
export const UNLISTED_ROUTES = ["/styleguide", "/insights/missing"] as const;
