import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { isIndexableDeployment, robotsRules } from "@/lib/seo/indexing";

/** Previews and local builds disallow everything (src/lib/seo/indexing.ts). */
export default function robots(): MetadataRoute.Robots {
  const indexable = isIndexableDeployment();
  return {
    rules: robotsRules(indexable),
    ...(indexable ? { sitemap: `${siteConfig.url}/sitemap.xml`, host: siteConfig.url } : {}),
  };
}
