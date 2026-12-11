import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { insightTopics } from "@/content/insights";
import { getPublishedInsights } from "@/lib/insights";
import { insightSitemapEntries, lastChanged } from "@/lib/insights/feeds";
import { listingLastModified } from "@/lib/seo/last-modified";

/**
 * Static routes with their content dates: the day the page's visible copy
 * last changed (not the build time, which would churn on every deploy).
 * Update a route's date whenever its content changes. Every route needs one.
 */
const staticRoutes = [
  { path: "", lastModified: "2026-12-11" },
  { path: "/employer-of-record", lastModified: "2026-12-11" },
  { path: "/talent-solutions", lastModified: "2026-12-11" },
  { path: "/ai-automation", lastModified: "2026-12-11" },
  { path: "/about", lastModified: "2026-12-11" },
  { path: "/insights", lastModified: "2026-12-10" },
  { path: "/contact", lastModified: "2026-12-11" },
  { path: "/privacy", lastModified: "2026-12-10" },
  { path: "/security", lastModified: "2026-12-10" },
  { path: "/terms", lastModified: "2026-12-10" },
] as const satisfies readonly { path: string; lastModified: string }[];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  // Published articles only, in every environment (drafts never appear).
  const insights = await getPublishedInsights();
  const newestInsight = insights.map(lastChanged).sort((a, b) => b.getTime() - a.getTime())[0];
  return [
    ...staticRoutes.map(({ path, lastModified }) => ({
      url: `${siteConfig.url}${path}`,
      lastModified:
        path === "/insights" ? listingLastModified(lastModified, newestInsight) : lastModified,
    })),
    ...insightSitemapEntries(siteConfig.url, insights, insightTopics),
  ];
}
