import "@/lib/zod-config";

import { z } from "zod";

/**
 * Frontmatter for content/insights/*.mdx, exactly as content/insights/README.md
 * defines it. Validated at build time: an invalid file fails the build with
 * the file name and every problem listed.
 */

export const INSIGHT_CATEGORIES = ["eor", "talent", "automation", "company"] as const;
export type InsightCategory = (typeof INSIGHT_CATEGORIES)[number];

export const INSIGHT_DISCLAIMERS = ["legal", "general", "none"] as const;
export type InsightDisclaimer = (typeof INSIGHT_DISCLAIMERS)[number];

/** Lowercase, hyphenated (README). Files starting with "_" never match. */
export { SLUG_PATTERN } from "./visibility";

/** Route segments under /insights that an article slug must never take. */
export const RESERVED_SLUGS = ["topic", "rss.xml", "missing"] as const;

export const EXCERPT_MAX = 160;

/** Search-result title limit before " | BehindDesk Global" (20 chars) is added: 60 in total. */
export const SEO_TITLE_MAX = 40;

export const insightFrontmatterSchema = z.object({
  title: z.string().min(1),
  tag: z.string().min(1),
  category: z.enum(INSIGHT_CATEGORIES),
  excerpt: z.string().min(1).max(EXCERPT_MAX),
  /** Optional search-result title when `title` is too long for search results. */
  seoTitle: z.string().min(1).max(SEO_TITLE_MAX).optional(),
  /** Optional meta description (120–160 characters) when the excerpt is too short. */
  seoDescription: z.string().min(120).max(EXCERPT_MAX).optional(),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  /** Path under /public (e.g. /images/interim/foo.jpg). */
  image: z.string().min(1),
  imageAlt: z.string().min(1),
  featured: z.boolean().optional(),
  disclaimer: z.enum(INSIGHT_DISCLAIMERS),
  reviewedBy: z.string().min(1).optional(),
  sources: z.array(z.object({ title: z.string().min(1), url: z.url() })).optional(),
  related: z.array(z.string()).optional(),
  draft: z.boolean().default(false),
});

export type InsightFrontmatter = z.infer<typeof insightFrontmatterSchema>;

/** Parse one file's frontmatter or throw a build error naming the file. */
export function parseFrontmatter(slug: string, raw: unknown): InsightFrontmatter {
  const result = insightFrontmatterSchema.safeParse(raw);
  if (!result.success) {
    throw new Error(
      `Invalid frontmatter in content/insights/${slug}.mdx:\n${z.prettifyError(result.error)}`,
    );
  }
  return result.data;
}

/**
 * Cross-file checks the schema cannot make: reserved slugs and `related`
 * entries that name no article (drafts count as articles here, so a
 * published post may point at a draft; queries hide it until published).
 */
export function validateCollection(
  entries: readonly { slug: string; related?: readonly string[] }[],
): void {
  const slugs = new Set(entries.map((e) => e.slug));
  const problems: string[] = [];
  for (const { slug, related = [] } of entries) {
    if ((RESERVED_SLUGS as readonly string[]).includes(slug)) {
      problems.push(
        `content/insights/${slug}.mdx: the slug "${slug}" is reserved for /insights/${slug}; rename the file.`,
      );
    }
    for (const target of related) {
      if (target === slug) {
        problems.push(`content/insights/${slug}.mdx: "related" lists the article itself.`);
      } else if (!slugs.has(target)) {
        problems.push(
          `content/insights/${slug}.mdx: "related" names "${target}", but content/insights/${target}.mdx does not exist.`,
        );
      }
    }
  }
  if (problems.length > 0) {
    throw new Error(`Insights content errors:\n- ${problems.join("\n- ")}`);
  }
}
