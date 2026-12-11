import type { InsightMeta } from "./queries";

/** A valid article for query tests; override any field. */
export function makeInsight(overrides: Partial<InsightMeta> & { slug: string }): InsightMeta {
  return {
    title: `Title ${overrides.slug}`,
    tag: "Guide",
    category: "eor",
    excerpt: "An excerpt.",
    date: new Date("2026-12-01"),
    image: "/images/interim/why.jpg",
    imageAlt: "A photo",
    disclaimer: "none",
    draft: false,
    readingMinutes: 3,
    wordCount: 600,
    headings: [],
    ...overrides,
  };
}
