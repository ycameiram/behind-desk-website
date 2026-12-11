import { siteConfig } from "@/config/site";
import { insightsSeo } from "@/content/insights";
import { getPublishedInsights, topicForCategory } from "@/lib/insights";
import { insightsRss } from "@/lib/insights/feeds";

/** The feed body (cached: prerendered with the build, published articles only). */
async function feedXml(): Promise<string> {
  "use cache";
  return insightsRss({
    title: insightsSeo.feedTitle,
    description: insightsSeo.description,
    siteUrl: siteConfig.url,
    categoryLabel: (category) => topicForCategory(category).label,
    posts: await getPublishedInsights(),
  });
}

/** RSS 2.0 feed of published insights (linked from /insights via alternates). */
export async function GET() {
  return new Response(await feedXml(), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
