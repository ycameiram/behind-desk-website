import type { ResolvedMetadata, ResolvingMetadata } from "next";
import { describe, expect, it } from "vitest";

import { makeInsight } from "@/lib/insights/test-fixtures";

import { insightArticleMetadata } from "./insight-metadata";

const parent = (): ResolvingMetadata =>
  Promise.resolve({
    title: { absolute: "BehindDesk Global", template: "%s | BehindDesk Global" },
    openGraph: { images: [{ url: "https://www.behinddeskglobal.com/opengraph-image?abc" }] },
  } as unknown as ResolvedMetadata);

const post = makeInsight({
  slug: "eor-guide",
  title: "EOR guide",
  excerpt: "How it works.",
  date: new Date("2026-12-10"),
  updated: new Date("2026-12-12"),
});

describe("insightArticleMetadata", () => {
  it("sets title, description and canonical", async () => {
    const md = await insightArticleMetadata({ post, section: "EOR & employment" }, parent());
    expect(md.title).toBe("EOR guide");
    expect(md.description).toBe("How it works.");
    expect(md.alternates).toEqual({ canonical: "/insights/eor-guide" });
    expect(md).not.toHaveProperty("robots");
  });

  it("is an Open Graph article with times and section", async () => {
    const md = await insightArticleMetadata({ post, section: "EOR & employment" }, parent());
    expect(md.openGraph).toMatchObject({
      type: "article",
      title: "EOR guide | BehindDesk Global",
      url: "/insights/eor-guide",
      publishedTime: "2026-12-10T00:00:00.000Z",
      modifiedTime: "2026-12-12T00:00:00.000Z",
      section: "EOR & employment",
    });
  });

  it("leaves images to the segment's opengraph-image file", async () => {
    const md = await insightArticleMetadata({ post, section: "S" }, parent());
    expect(md.openGraph).not.toHaveProperty("images");
    expect(md.twitter).toEqual({
      card: "summary_large_image",
      title: "EOR guide | BehindDesk Global",
      description: "How it works.",
    });
  });

  it("uses date as modifiedTime when never updated, and noindexes drafts", async () => {
    const md = await insightArticleMetadata(
      { post: { ...post, updated: undefined, draft: true }, section: "S" },
      parent(),
    );
    expect(md.openGraph).toMatchObject({ modifiedTime: "2026-12-10T00:00:00.000Z" });
    expect(md.robots).toEqual({ index: false, follow: false });
  });

  it("prefers seoTitle and seoDescription for search results and share cards", async () => {
    const md = await insightArticleMetadata(
      {
        post: { ...post, seoTitle: "Short title", seoDescription: "Longer description." },
        section: "S",
      },
      parent(),
    );
    expect(md.title).toBe("Short title");
    expect(md.description).toBe("Longer description.");
    expect(md.openGraph).toMatchObject({
      title: "Short title | BehindDesk Global",
      description: "Longer description.",
    });
    expect(md.twitter).toMatchObject({ description: "Longer description." });
  });
});
