import { describe, expect, it } from "vitest";

import { insightFrontmatterSchema, parseFrontmatter, validateCollection } from "./schema";

const valid = {
  title: "A title",
  tag: "EOR guide",
  category: "eor",
  excerpt: "Short.",
  date: "2026-12-10",
  image: "/images/interim/why.jpg",
  imageAlt: "A photo",
  disclaimer: "legal",
};

describe("insight frontmatter schema", () => {
  it("accepts the README fields and defaults draft to false", () => {
    const parsed = insightFrontmatterSchema.parse({
      ...valid,
      updated: "2026-12-11",
      featured: true,
      reviewedBy: "Jane Cruz, Philippine labour lawyer",
      sources: [{ title: "FWC decision", url: "https://fwc.gov.au/x.pdf" }],
      related: ["other-post"],
    });
    expect(parsed.draft).toBe(false);
    expect(parsed.date.toISOString()).toBe("2026-12-10T00:00:00.000Z");
    expect(parsed.updated?.toISOString()).toBe("2026-12-11T00:00:00.000Z");
  });

  it.each([
    ["an unknown category", { category: "news" }],
    ["a missing imageAlt", { imageAlt: undefined }],
    ["an excerpt over 160 characters", { excerpt: "x".repeat(161) }],
    ["an unknown disclaimer", { disclaimer: "tax" }],
    ["a source with an invalid URL", { sources: [{ title: "Bad", url: "not a url" }] }],
    ["a non-boolean featured", { featured: "yes" }],
  ])("rejects %s", (_label, patch) => {
    expect(insightFrontmatterSchema.safeParse({ ...valid, ...patch }).success).toBe(false);
  });

  it("names the file in the build error", () => {
    expect(() => parseFrontmatter("bad-post", { ...valid, category: "news" })).toThrow(
      /content\/insights\/bad-post\.mdx/,
    );
  });
});

describe("validateCollection", () => {
  it("passes when every related slug exists", () => {
    expect(() =>
      validateCollection([
        { slug: "a", related: ["b"] },
        { slug: "b", related: [] },
      ]),
    ).not.toThrow();
  });

  it("fails on an unknown related slug", () => {
    expect(() => validateCollection([{ slug: "a", related: ["missing-post"] }])).toThrow(
      /"missing-post".*does not exist/,
    );
  });

  it("fails on a self reference", () => {
    expect(() => validateCollection([{ slug: "a", related: ["a"] }])).toThrow(/itself/);
  });

  it.each(["topic", "rss.xml", "missing"])("fails on the reserved slug %s", (slug) => {
    expect(() => validateCollection([{ slug }])).toThrow(/reserved/);
  });
});
