import "server-only";

import fs from "node:fs/promises";
import path from "node:path";

import type { ComponentType } from "react";

import { deriveFromSource } from "./derive";
import {
  featuredInsight,
  insightsByTopic,
  type InsightMeta,
  newestFirst,
  relatedInsights,
  topicCounts,
  visibleInsights,
} from "./queries";
import { type InsightCategory, parseFrontmatter, SLUG_PATTERN, validateCollection } from "./schema";

export * from "./queries";
export type { InsightHeading } from "./derive";
export type { InsightCategory, InsightDisclaimer, InsightFrontmatter } from "./schema";

const INSIGHTS_DIR = path.join(process.cwd(), "content", "insights");

/** Drafts are visible in development, never in production builds. */
export const draftsVisible = process.env.NODE_ENV !== "production";

type InsightModule = { default: ComponentType; frontmatter?: unknown };

function loadModule(slug: string): Promise<InsightModule> {
  return import(`../../../content/insights/${slug}.mdx`);
}

/** Every article file's slug (drafts included; `_` files never). */
export async function getInsightSlugs(): Promise<string[]> {
  const files = await fs.readdir(INSIGHTS_DIR).catch(() => [] as string[]);
  return files
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""))
    .filter((slug) => SLUG_PATTERN.test(slug));
}

/**
 * Every article with validated frontmatter and derived reading time,
 * word count and headings, newest first. Throws (failing the build) on
 * invalid frontmatter, a reserved slug or an unknown related slug.
 */
async function loadAllInsights(): Promise<InsightMeta[]> {
  "use cache";
  const slugs = await getInsightSlugs();
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const [mod, source] = await Promise.all([
        loadModule(slug),
        fs.readFile(path.join(INSIGHTS_DIR, `${slug}.mdx`), "utf8"),
      ]);
      return { slug, ...parseFrontmatter(slug, mod.frontmatter), ...deriveFromSource(source) };
    }),
  );
  validateCollection(posts);
  return posts.sort(newestFirst);
}

/** Visible articles, newest first (drafts in development only). */
export async function getInsights(): Promise<InsightMeta[]> {
  return visibleInsights(await loadAllInsights(), draftsVisible);
}

/** @deprecated Use getInsights. Kept for existing imports. */
export const getAllInsights = getInsights;

/** Published (non-draft) articles only, in every environment. */
export async function getPublishedInsights(): Promise<InsightMeta[]> {
  return visibleInsights(await loadAllInsights(), false);
}

export async function getInsightsByTopic(category: InsightCategory): Promise<InsightMeta[]> {
  return insightsByTopic(await getInsights(), category);
}

export async function getFeaturedInsight(): Promise<InsightMeta | undefined> {
  return featuredInsight(await getInsights());
}

export async function getRelatedInsights(slug: string, n = 2): Promise<InsightMeta[]> {
  return relatedInsights(await getInsights(), slug, n);
}

export async function getTopicCounts(): Promise<Record<InsightCategory, number>> {
  return topicCounts(await getInsights());
}

/** One visible article with its compiled MDX body, or null. */
export async function getInsight(
  slug: string,
): Promise<{ meta: InsightMeta; Content: ComponentType } | null> {
  const meta = (await getInsights()).find((post) => post.slug === slug);
  if (!meta) return null;
  const mod = await loadModule(slug);
  return { meta, Content: mod.default };
}
