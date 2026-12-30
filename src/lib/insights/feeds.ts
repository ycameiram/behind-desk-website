import type { InsightCategory } from "./schema";
import { type InsightMeta, isTopicSearchable } from "./queries";

type FeedPost = Pick<
  InsightMeta,
  "slug" | "title" | "excerpt" | "date" | "updated" | "draft" | "category"
>;

/** The RSS feed's route (src/app/insights/rss.xml/route.ts). */
export const INSIGHTS_FEED_PATH = "/insights/rss.xml";

/** Last change to an article: `updated` when set, otherwise `date`. */
export const lastChanged = (post: Pick<InsightMeta, "date" | "updated">) =>
  post.updated ?? post.date;

type SitemapEntry = { url: string; lastModified: Date };

/**
 * Sitemap entries for published articles and for the topic pages with
 * enough of them (isTopicSearchable). Drafts never appear, in any environment.
 */
export function insightSitemapEntries(
  siteUrl: string,
  posts: readonly FeedPost[],
  topics: readonly { slug: string; category: InsightCategory }[],
): SitemapEntry[] {
  const published = posts.filter((post) => !post.draft);
  const articles = published.map((post) => ({
    url: `${siteUrl}/insights/${post.slug}`,
    lastModified: lastChanged(post),
  }));
  const topicPages = topics.flatMap((topic) => {
    const inTopic = published.filter((post) => post.category === topic.category);
    if (!isTopicSearchable(inTopic.length)) return [];
    const newest = inTopic.map(lastChanged).reduce((a, b) => (b > a ? b : a));
    return [{ url: `${siteUrl}/insights/topic/${topic.slug}`, lastModified: newest }];
  });
  return [...articles, ...topicPages];
}

const XML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

export function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => XML_ESCAPES[ch]);
}

type RssInput = {
  title: string;
  description: string;
  siteUrl: string;
  /** Category label per article (the topic). */
  categoryLabel: (category: InsightCategory) => string;
  posts: readonly FeedPost[];
};

/** RSS 2.0 for published articles, newest first, absolute URLs. */
export function insightsRss({ title, description, siteUrl, categoryLabel, posts }: RssInput) {
  const listing = `${siteUrl}/insights`;
  const feedUrl = `${siteUrl}${INSIGHTS_FEED_PATH}`;
  const published = posts
    .filter((post) => !post.draft)
    .toSorted((a, b) => b.date.getTime() - a.date.getTime());
  const newest = published
    .map(lastChanged)
    .reduce<Date | undefined>((a, b) => (!a || b > a ? b : a), undefined);
  const items = published.map((post) => {
    const url = `${siteUrl}/insights/${post.slug}`;
    return [
      "    <item>",
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <description>${escapeXml(post.excerpt)}</description>`,
      `      <category>${escapeXml(categoryLabel(post.category))}</category>`,
      `      <pubDate>${post.date.toUTCString()}</pubDate>`,
      "    </item>",
    ].join("\n");
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(title)}</title>`,
    `    <link>${listing}</link>`,
    `    <description>${escapeXml(description)}</description>`,
    "    <language>en</language>",
    `    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml"/>`,
    ...(newest ? [`    <lastBuildDate>${newest.toUTCString()}</lastBuildDate>`] : []),
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}
