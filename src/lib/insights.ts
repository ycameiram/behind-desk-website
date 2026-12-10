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
});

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
  return { meta: { slug, ...parseFrontmatter(slug, mod.frontmatter) }, Content: mod.default };
}

/** All insights, newest first. */
export async function getAllInsights(): Promise<InsightMeta[]> {
  const slugs = await getInsightSlugs();
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const mod = await loadModule(slug);
      return { slug, ...parseFrontmatter(slug, mod.frontmatter) };
    }),
  );
  return posts.sort((a, b) => b.date.getTime() - a.date.getTime());
}
