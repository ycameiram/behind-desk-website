/**
 * Which article URLs exist, decided BEFORE rendering (src/proxy.ts).
 *
 * With Cache Components a request-time `notFound()` streams after the
 * shell, so the status stays 200 (noindex). Drafts and unknown slugs must
 * return a real 404 in production, so the proxy checks the slug first.
 *
 * Dependency-free on purpose: next.config.ts imports it at build time to
 * compute the published slugs (inlined into the proxy via `env`), so the
 * proxy never reads the file system at request time.
 */

/** Article file names: lowercase words joined by single hyphens. */
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Rewrite target for URLs that don't exist (src/app/insights/missing). */
export const INSIGHT_NOT_FOUND_PATH = "/insights/missing";

/** Env var carrying the comma-separated published slugs (build time). */
export const PUBLISHED_SLUGS_ENV = "INSIGHTS_PUBLISHED_SLUGS";

/**
 * `draft: true` in the YAML frontmatter block. Mirrors the zod schema
 * (draft defaults to false); src/content/insights.test.ts checks it agrees
 * with the real MDX frontmatter for every article.
 */
export function isDraftSource(source: string): boolean {
  const block = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source);
  if (!block) return false;
  return /^draft:\s*(?:true|"true"|'true')\s*(?:#.*)?$/m.test(block[1]);
}

/** Published (non-draft) slugs from `{ file name, source }` pairs, sorted. */
export function publishedSlugs(files: readonly { name: string; source: string }[]): string[] {
  return files
    .filter(({ name }) => name.endsWith(".mdx"))
    .map(({ name, source }) => ({ slug: name.replace(/\.mdx$/, ""), source }))
    .filter(({ slug, source }) => SLUG_PATTERN.test(slug) && !isDraftSource(source))
    .map(({ slug }) => slug)
    .sort();
}

export function parsePublishedSlugs(value: string | undefined): Set<string> {
  return new Set((value ?? "").split(",").filter(Boolean));
}

type InsightRoute = { kind: "article" | "topic"; slug: string } | null;

/** `/insights/<slug>` or `/insights/topic/<topic>`; anything else is not ours. */
export function matchInsightRoute(pathname: string): InsightRoute {
  const topic = /^\/insights\/topic\/([^/]+)\/?$/.exec(pathname);
  if (topic) return { kind: "topic", slug: decodeURIComponent(topic[1]) };
  const article = /^\/insights\/([^/]+)\/?$/.exec(pathname);
  if (!article || article[1] === "rss.xml" || article[1] === "topic") return null;
  return { kind: "article", slug: decodeURIComponent(article[1]) };
}

/**
 * Should this request render? Development shows every article file
 * (drafts included), so only production filters articles; topic slugs
 * are a fixed list in both.
 */
export function isInsightRequestAllowed(
  pathname: string,
  options: {
    production: boolean;
    published: ReadonlySet<string>;
    isTopic: (slug: string) => boolean;
  },
): boolean {
  const route = matchInsightRoute(pathname);
  if (!route) return true;
  if (route.kind === "topic") return options.isTopic(route.slug);
  return !options.production || options.published.has(route.slug);
}
