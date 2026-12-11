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
] as const;

/**
 * Content dates for static routes, set when a page's copy last changed
 * (not the build time, which would churn on every deploy).
 */
const lastModifiedByPath: Partial<Record<(typeof staticRoutes)[number], string>> = {
  "/about": "2026-12-11",
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  const insights = await getAllInsights();
  return [
    ...staticRoutes.map((path) => ({
      url: `${siteConfig.url}${path}`,
      ...(lastModifiedByPath[path] ? { lastModified: lastModifiedByPath[path] } : {}),
    })),
    ...insights.map((post) => ({
      url: `${siteConfig.url}/insights/${post.slug}`,
      lastModified: post.date,
    })),
  ];
}
