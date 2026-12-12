import type { MetadataRoute } from "next";

import { PUBLIC_ROUTES } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { insightTopics } from "@/content/insights";
import { getPublishedInsights } from "@/lib/insights";
import { insightSitemapEntries, lastChanged } from "@/lib/insights/feeds";
import { listingLastModified } from "@/lib/seo/last-modified";

/** Static routes from src/config/routes.ts, then published insights. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  // Published articles only, in every environment (drafts never appear).
  const insights = await getPublishedInsights();
  const newestInsight = insights.map(lastChanged).sort((a, b) => b.getTime() - a.getTime())[0];
  return [
    ...PUBLIC_ROUTES.map(({ path, lastModified }) => ({
      url: path === "/" ? siteConfig.url : `${siteConfig.url}${path}`,
      lastModified:
        path === "/insights" ? listingLastModified(lastModified, newestInsight) : lastModified,
    })),
    ...insightSitemapEntries(siteConfig.url, insights, insightTopics),
  ];
}
