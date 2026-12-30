import fs from "node:fs";
import path from "node:path";

import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import { describe, expect, it } from "vitest";

import { insightTopics } from "@/content/insights";
import { parseFrontmatter, validateCollection } from "@/lib/insights/schema";
import { isDraftSource } from "@/lib/insights/visibility";

describe("insight topics", () => {
  it("has four unique slugs and categories", () => {
    expect(new Set(insightTopics.map((t) => t.slug)).size).toBe(4);
    expect(new Set(insightTopics.map((t) => t.category)).size).toBe(4);
  });

  it.each(insightTopics.map((t) => [t.label, t.seoDescription] as const))(
    "%s meta description is 160 characters or fewer",
    (_label, description) => {
      expect(description.length).toBeLessThanOrEqual(160);
    },
  );
});

describe("content/insights/*.mdx", () => {
  const dir = path.join(process.cwd(), "content", "insights");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx") && !f.startsWith("_"));

  it.each(files)("%s has a photo that exists", (file) => {
    const source = fs.readFileSync(path.join(dir, file), "utf8");
    const image = source.match(/^image:\s*"?([^"\r\n]+)"?/m)?.[1] ?? "";
    expect(image).toMatch(/^\/images\//);
    expect(fs.existsSync(path.join(process.cwd(), "public", image))).toBe(true);
  });

  it("every article has valid frontmatter and resolvable related slugs", async () => {
    const entries = await Promise.all(
      files.map(async (file) => {
        const source = fs.readFileSync(path.join(dir, file), "utf8");
        const { frontmatter } = await evaluate(source, {
          ...runtime,
          remarkPlugins: [remarkFrontmatter, [remarkMdxFrontmatter, { name: "frontmatter" }]],
        });
        const slug = file.replace(/\.mdx$/, "");
        const parsed = parseFrontmatter(slug, frontmatter);
        // The proxy's build-time draft check must agree with the real frontmatter.
        expect(isDraftSource(source), slug).toBe(parsed.draft);
        return { slug, ...parsed };
      }),
    );
    expect(entries.length).toBeGreaterThan(0);
    expect(() => validateCollection(entries)).not.toThrow();
    // README: one published article at a time is featured (drafts never are).
    const featured = entries.filter((e) => e.featured);
    expect(featured.length).toBeLessThanOrEqual(1);
    for (const entry of featured) expect(entry.draft, entry.slug).toBe(false);
  });
});
