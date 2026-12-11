import fs from "node:fs";
import path from "node:path";

import { evaluate } from "@mdx-js/mdx";
import type { ReactNode } from "react";
import { createElement } from "react";
import * as runtime from "react/jsx-runtime";
import { renderToStaticMarkup } from "react-dom/server";
import rehypeSlug from "rehype-slug";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import { describe, expect, it } from "vitest";

import { extractHeadings, readingMinutes, stripFrontmatter, wordCount } from "./derive";

const DIR = path.join(process.cwd(), "content", "insights");
const articles = fs.readdirSync(DIR).filter((f) => f.endsWith(".mdx") && !f.startsWith("_"));

const Passthrough = ({ children }: { children?: ReactNode }) =>
  createElement("div", null, children);

/** Render MDX through the site's remark/rehype plugins (next.config.ts). */
async function renderedHtml(source: string): Promise<string> {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkFrontmatter, remarkGfm],
    rehypePlugins: [rehypeSlug],
  });
  return renderToStaticMarkup(
    createElement(Content, {
      components: { KeyTakeaway: Passthrough, Callout: Passthrough, InlineCta: () => null },
    }),
  );
}

describe("reading time", () => {
  it("ignores frontmatter and JSX tags, including multi-line self-closing ones", () => {
    const source = [
      "---",
      'title: "Lots of words in the frontmatter that must not count"',
      "---",
      "",
      "One two three.",
      "",
      "<KeyTakeaway>Four five.</KeyTakeaway>",
      "",
      "<InlineCta",
      '  href="/x"',
      '  label="Not counted"',
      '  text="Also not counted at all"',
      "/>",
      "",
      "| a | b |",
      "| --- | --- |",
    ].join("\n");
    expect(wordCount(source)).toBe(7);
  });

  it("rounds words / 220 and never goes below 1 minute", () => {
    const words = (n: number) => Array.from({ length: n }, () => "word").join(" ");
    expect(readingMinutes("Hi")).toBe(1);
    expect(readingMinutes(words(220 * 4))).toBe(4);
    expect(readingMinutes(words(220 * 4 + 120))).toBe(5);
  });

  it("strips only the leading frontmatter block", () => {
    expect(stripFrontmatter("---\na: 1\n---\nBody\n---\n")).toBe("Body\n---\n");
  });
});

describe("headings", () => {
  it("returns ## headings with deduplicated ids, skipping code fences", () => {
    const source = "## Intro\n### Detail\n```\n## not a heading\n```\n## Intro\n## Pay & **tax**";
    expect(extractHeadings(source)).toEqual([
      { id: "intro", text: "Intro" },
      { id: "intro-1", text: "Intro" },
      { id: "pay--tax", text: "Pay & tax" },
    ]);
  });

  it.each(articles)("ids in %s match the rendered rehype-slug ids", async (file) => {
    const source = fs.readFileSync(path.join(DIR, file), "utf8");
    const html = await renderedHtml(source);
    const rendered = [...html.matchAll(/<h2 id="([^"]+)">/g)].map((m) => m[1]);
    const headings = extractHeadings(source);
    expect(headings.length).toBeGreaterThan(0);
    expect(headings.map((h) => h.id)).toEqual(rendered);
  });
});
