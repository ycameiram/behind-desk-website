import createMDX from "@next/mdx";
import type { NextConfig } from "next";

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
  async redirects() {
    return legacyRedirects.map(([source, destination]) => ({
      source,
      destination,
      statusCode: 301 as const,
    }));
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
