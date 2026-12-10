import "server-only";

import fs from "node:fs/promises";
import path from "node:path";

import type { ComponentType } from "react";
import { z } from "zod";

const INSIGHTS_DIR = path.join(process.cwd(), "content", "insights");

/** Typed frontmatter for /content/insights/*.mdx. Validated at build time. */
export const insightFrontmatterSchema = z.object({
  title: z.string().min(1),
  tag: z.string().min(1),
  excerpt: z.string().min(1),
  date: z.coerce.date(),
  /** Path under /public (e.g. /images/insights/foo.jpg) or absolute URL. */
  image: z.string().min(1),
  /** Drafts render in development only; excluded from production pages,
   * generateStaticParams and the sitemap. */
  draft: z.boolean().optional().default(false),
});

/** Drafts are visible in development, never in production builds. */
export const draftsVisible = process.env.NODE_ENV !== "production";

export type InsightFrontmatter = z.infer<typeof insightFrontmatterSchema>;

export type InsightMeta = InsightFrontmatter & { slug: string };

type InsightModule = {
  default: ComponentType;
  frontmatter?: unknown;
};

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

async function loadModule(slug: string): Promise<InsightModule> {
  return import(`../../content/insights/${slug}.mdx`);
}

function parseFrontmatter(slug: string, raw: unknown): InsightFrontmatter {
  const result = insightFrontmatterSchema.safeParse(raw);
  if (!result.success) {
    throw new Error(`Invalid frontmatter in content/insights/${slug}.mdx: ${result.error.message}`);
  }
  return result.data;
}

export async function getInsightSlugs(): Promise<string[]> {
  const files = await fs.readdir(INSIGHTS_DIR).catch(() => [] as string[]);
  return files
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""))
    .filter((slug) => SLUG_PATTERN.test(slug));
}

export async function getInsight(
  slug: string,
): Promise<{ meta: InsightMeta; Content: ComponentType } | null> {
  if (!SLUG_PATTERN.test(slug)) return null;
  const slugs = await getInsightSlugs();
  if (!slugs.includes(slug)) return null;
  const mod = await loadModule(slug);
  const meta = { slug, ...parseFrontmatter(slug, mod.frontmatter) };
  if (meta.draft && !draftsVisible) return null;
  return { meta, Content: mod.default };
}

/**
 * All visible insights, newest first. Drafts are included in development
 * and excluded in production.
 */
export async function getAllInsights(): Promise<InsightMeta[]> {
  const slugs = await getInsightSlugs();
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const mod = await loadModule(slug);
      return { slug, ...parseFrontmatter(slug, mod.frontmatter) };
    }),
  );
  return posts
    .filter((p) => draftsVisible || !p.draft)
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}

/** Published (non-draft) insights only, newest first — for production surfaces. */
export async function getPublishedInsights(): Promise<InsightMeta[]> {
  const all = await getAllInsights();
  return all.filter((p) => !p.draft);
}
