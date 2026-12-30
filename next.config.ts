import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import createMDX from "@next/mdx";
import type { NextConfig } from "next";

import { PUBLISHED_SLUGS_ENV, publishedSlugs } from "./src/lib/insights/visibility";
import { releaseHeaders } from "./src/lib/release-header";
import { isIndexableDeployment, noindexHeaders } from "./src/lib/seo/indexing";
import { securityHeaderRules } from "./src/lib/security-headers";

/**
 * Published (non-draft) insight slugs, read once at build time and inlined
 * into src/proxy.ts, which 404s everything else in production.
 */
function readPublishedInsightSlugs(): string {
  const dir = path.join(process.cwd(), "content", "insights");
  const names = readdirSync(dir).filter((name) => name.endsWith(".mdx"));
  const files = names.map((name) => ({ name, source: readFileSync(path.join(dir, name), "utf8") }));
  return publishedSlugs(files).join(",");
}

/** Old static-site URLs → new routes. 301 as specified (Next's `permanent` would send 308). */
const legacyRedirects: [source: string, destination: string][] = [
  ["/index.html", "/"],
  ["/privacy.html", "/privacy"],
  ["/security.html", "/security"],
  ["/terms.html", "/terms"],
  ["/onboarding.html", "/employer-of-record"],
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Tailwind keeps the whole stylesheet ~13 KB, so inlining it removes the
    // render-blocking CSS round trip (FCP/LCP on slow networks).
    inlineCss: true,
  },
  env: { [PUBLISHED_SLUGS_ENV]: readPublishedInsightSlugs() },
  images: {
    // AVIF first (about 20% smaller than WebP for photos), WebP as fallback.
    formats: ["image/avif", "image/webp"],
  },
  pageExtensions: ["ts", "tsx"],
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      // Security headers on every response (src/lib/security-headers.ts).
      ...securityHeaderRules(),
      // Logos change rarely and keep their names: one day in the browser,
      // then a week of background revalidation.
      {
        source: "/brand/:file*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
      // Previews and local builds: X-Robots-Tag noindex on every response.
      ...noindexHeaders(isIndexableDeployment()),
      // The commit, so the check after a release tests the right version.
      ...releaseHeaders(),
    ];
  },
  async redirects() {
    return [
      // Applicants have their own page since v2; old links keep working.
      {
        source: "/contact",
        has: [{ type: "query" as const, key: "topic", value: "careers" }],
        destination: "/careers#apply",
        permanent: false,
      },
      ...legacyRedirects.map(([source, destination]) => ({
        source,
        destination,
        statusCode: 301 as const,
      })),
    ];
  },
};

const withMDX = createMDX({
  options: {
    // Plugin names as strings so they work with Turbopack.
    remarkPlugins: [
      "remark-frontmatter",
      ["remark-mdx-frontmatter", { name: "frontmatter" }],
      "remark-gfm",
    ],
    // Heading ids; src/lib/insights/derive.ts builds the same ids for the
    // "On this page" list (unit-tested against this pipeline).
    rehypePlugins: ["rehype-slug"],
  },
});

export default withMDX(nextConfig);
