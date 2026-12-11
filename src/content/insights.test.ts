import fs from "node:fs";
import path from "node:path";

import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import { describe, expect, it } from "vitest";

import { insightTopics } from "@/content/insights";
import { parseFrontmatter, validateCollection } from "@/lib/insights/schema";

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

  it("every article has valid frontmatter and resolvable related slugs", async () => {
    const entries = await Promise.all(
      files.map(async (file) => {
        const { frontmatter } = await evaluate(fs.readFileSync(path.join(dir, file), "utf8"), {
          ...runtime,
          remarkPlugins: [remarkFrontmatter, [remarkMdxFrontmatter, { name: "frontmatter" }]],
        });
        const slug = file.replace(/\.mdx$/, "");
        return { slug, ...parseFrontmatter(slug, frontmatter) };
      }),
    );
    expect(entries.length).toBeGreaterThan(0);
    expect(() => validateCollection(entries)).not.toThrow();
  });
});
