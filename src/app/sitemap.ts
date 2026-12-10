import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { getAllInsights } from "@/lib/insights";

const staticRoutes = [
  "",
  "/employer-of-record",
  "/talent-solutions",
  "/ai-automation",
  "/about",
  "/insights",
  "/contact",
  "/privacy",
  "/security",
  "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  const insights = await getAllInsights();
  return [
    ...staticRoutes.map((path) => ({ url: `${siteConfig.url}${path}` })),
    ...insights.map((post) => ({
      url: `${siteConfig.url}/insights/${post.slug}`,
      lastModified: post.date,
    })),
  ];
}
