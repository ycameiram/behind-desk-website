import { insightTopics, type InsightTopic, type InsightTopicSlug } from "@/content/insights";

import type { InsightHeading } from "./derive";
import type { InsightCategory, InsightFrontmatter } from "./schema";

/**
 * Pure, visibility-aware queries over the loaded article list (unit-tested).
 * Every list comes back newest first. The async wrappers in ./index load
 * the files and pass `draftsVisible`.
 */

export type InsightMeta = InsightFrontmatter & {
  slug: string;
  readingMinutes: number;
  wordCount: number;
  headings: InsightHeading[];
};

/** Newest first by publication date, then title for a stable order. */
export function newestFirst(a: InsightMeta, b: InsightMeta): number {
  return b.date.getTime() - a.date.getTime() || a.title.localeCompare(b.title);
}

/** Drafts only when `includeDrafts` (development); always sorted. */
export function visibleInsights(
  list: readonly InsightMeta[],
  includeDrafts: boolean,
): InsightMeta[] {
  return list.filter((post) => includeDrafts || !post.draft).sort(newestFirst);
}

export function insightsByTopic(
  list: readonly InsightMeta[],
  category: InsightCategory,
): InsightMeta[] {
  return list.filter((post) => post.category === category).sort(newestFirst);
}

/** The newest featured article, else the newest article. */
export function featuredInsight(list: readonly InsightMeta[]): InsightMeta | undefined {
  const sorted = [...list].sort(newestFirst);
  return sorted.find((post) => post.featured) ?? sorted[0];
}

/**
 * Up to `n` related articles: the slugs the article lists (in order), then
 * the same category, then any other, newest first, never the article itself.
 */
export function relatedInsights(list: readonly InsightMeta[], slug: string, n = 2): InsightMeta[] {
  const current = list.find((post) => post.slug === slug);
  if (!current) return [];
  const others = [...list].filter((post) => post.slug !== slug).sort(newestFirst);
  const listed = (current.related ?? [])
    .map((target) => others.find((post) => post.slug === target))
    .filter((post): post is InsightMeta => post !== undefined);
  const sameCategory = others.filter((post) => post.category === current.category);
  const picked: InsightMeta[] = [];
  for (const post of [...listed, ...sameCategory, ...others]) {
    if (picked.length >= n) break;
    if (!picked.includes(post)) picked.push(post);
  }
  return picked;
}

/** The listed articles in the listed order; missing or hidden ones are skipped. */
export function insightsBySlugs(
  list: readonly InsightMeta[],
  slugs: readonly string[],
): InsightMeta[] {
  return slugs
    .map((slug) => list.find((post) => post.slug === slug))
    .filter((post): post is InsightMeta => post !== undefined);
}

/** Article count per category (zero included). */
export function topicCounts(list: readonly InsightMeta[]): Record<InsightCategory, number> {
  const counts = { eor: 0, talent: 0, automation: 0, company: 0 };
  for (const post of list) counts[post.category] += 1;
  return counts;
}

/**
 * Whether a topic page is offered to search engines. With one article the page
 * only repeats that article's card, so it waits for a second one. Visitors can
 * open every topic page either way.
 */
export const isTopicSearchable = (articleCount: number) => articleCount >= 2;

/** The fields search matches, lowercased. */
export function searchText(post: Pick<InsightMeta, "title" | "excerpt" | "tag">): string {
  return `${post.title} ${post.excerpt} ${post.tag}`.toLowerCase();
}

/** Case-insensitive match across title, excerpt and tag; empty query keeps all. */
export function searchInsights<T extends Pick<InsightMeta, "title" | "excerpt" | "tag">>(
  list: readonly T[],
  query: string,
): T[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...list];
  return list.filter((post) => searchText(post).includes(q));
}

export function topicForCategory(category: InsightCategory): InsightTopic {
  const topic = insightTopics.find((t) => t.category === category);
  if (!topic) throw new Error(`No topic for category "${category}"`);
  return topic;
}

export function topicForSlug(slug: string): InsightTopic | undefined {
  return insightTopics.find((t) => t.slug === slug);
}

export function isTopicSlug(slug: string): slug is InsightTopicSlug {
  return topicForSlug(slug) !== undefined;
}
