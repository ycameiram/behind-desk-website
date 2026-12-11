import { describe, expect, it } from "vitest";

import {
  isDraftSource,
  isInsightRequestAllowed,
  matchInsightRoute,
  parsePublishedSlugs,
  publishedSlugs,
} from "./visibility";

const mdx = (front: string) => `---\ntitle: "A"\n${front}\n---\n\nBody text\n\ndraft: true\n`;

describe("isDraftSource", () => {
  it("reads draft: true from the frontmatter only", () => {
    expect(isDraftSource(mdx("draft: true"))).toBe(true);
    expect(isDraftSource(mdx('draft: "true"'))).toBe(true);
    expect(isDraftSource(mdx("draft: true # until review"))).toBe(true);
    expect(isDraftSource(mdx("draft: false"))).toBe(false);
    // Missing flag = published (schema default); "draft: true" in the body is ignored.
    expect(isDraftSource(mdx("tag: x"))).toBe(false);
    expect(isDraftSource("no frontmatter\ndraft: true")).toBe(false);
  });

  it("handles CRLF line endings", () => {
    expect(isDraftSource("---\r\ntitle: A\r\ndraft: true\r\n---\r\nBody")).toBe(true);
  });
});

describe("publishedSlugs", () => {
  it("keeps valid, non-draft article files, sorted", () => {
    const files = [
      { name: "b-post.mdx", source: mdx("draft: false") },
      { name: "a-post.mdx", source: mdx("tag: x") },
      { name: "draft-post.mdx", source: mdx("draft: true") },
      { name: "_template.mdx", source: mdx("tag: x") },
      { name: "README.md", source: "" },
    ];
    expect(publishedSlugs(files)).toEqual(["a-post", "b-post"]);
  });

  it("round-trips through the env value", () => {
    expect([...parsePublishedSlugs("a,b")]).toEqual(["a", "b"]);
    expect(parsePublishedSlugs("").size).toBe(0);
    expect(parsePublishedSlugs(undefined).size).toBe(0);
  });
});

describe("matchInsightRoute", () => {
  it("recognises article and topic URLs only", () => {
    expect(matchInsightRoute("/insights/foo")).toEqual({ kind: "article", slug: "foo" });
    expect(matchInsightRoute("/insights/foo/")).toEqual({ kind: "article", slug: "foo" });
    expect(matchInsightRoute("/insights/topic/x")).toEqual({ kind: "topic", slug: "x" });
    expect(matchInsightRoute("/insights")).toBeNull();
    expect(matchInsightRoute("/insights/rss.xml")).toBeNull();
    expect(matchInsightRoute("/insights/foo/opengraph-image")).toBeNull();
    expect(matchInsightRoute("/about")).toBeNull();
  });
});

describe("isInsightRequestAllowed", () => {
  const isTopic = (slug: string) => slug === "company-news";
  const published = new Set(["live-post"]);

  it("production: only published articles and known topics", () => {
    const opts = { production: true, published, isTopic };
    expect(isInsightRequestAllowed("/insights/live-post", opts)).toBe(true);
    expect(isInsightRequestAllowed("/insights/draft-post", opts)).toBe(false);
    expect(isInsightRequestAllowed("/insights/__placeholder__", opts)).toBe(false);
    expect(isInsightRequestAllowed("/insights/topic/company-news", opts)).toBe(true);
    expect(isInsightRequestAllowed("/insights/topic/nope", opts)).toBe(false);
    expect(isInsightRequestAllowed("/insights", opts)).toBe(true);
    expect(isInsightRequestAllowed("/insights/rss.xml", opts)).toBe(true);
  });

  it("development: every article renders (drafts included); topics still checked", () => {
    const opts = { production: false, published: new Set<string>(), isTopic };
    expect(isInsightRequestAllowed("/insights/draft-post", opts)).toBe(true);
    expect(isInsightRequestAllowed("/insights/topic/nope", opts)).toBe(false);
  });
});
