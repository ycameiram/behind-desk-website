import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";
import { makeInsight } from "@/lib/insights/test-fixtures";

import { blogJsonLd, blogPostingJsonLd, collectionPageJsonLd } from "./insights-jsonld";

const a = makeInsight({ slug: "first-post", date: new Date("2026-12-01") });
const b = makeInsight({
  slug: "second-post",
  date: new Date("2026-12-05"),
  updated: new Date("2026-12-09"),
});

describe("blogJsonLd", () => {
  it("lists each post as a BlogPosting with absolute URLs", () => {
    const data = blogJsonLd({
      name: "Journal",
      description: "d",
      path: "/insights",
      posts: [b, a],
    });
    expect(data).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Blog",
      url: `${siteConfig.url}/insights`,
      publisher: { "@type": "Organization", name: siteConfig.name },
    });
    const posts = data.blogPost as Record<string, unknown>[];
    expect(posts).toHaveLength(2);
    expect(posts[0]).toMatchObject({
      "@type": "BlogPosting",
      url: `${siteConfig.url}/insights/second-post`,
      image: `${siteConfig.url}/images/interim/why.jpg`,
      datePublished: "2026-12-05",
      dateModified: "2026-12-09",
    });
    expect(posts[1]).toMatchObject({ dateModified: "2026-12-01" });
  });

  it("is valid with no posts (empty production)", () => {
    expect(
      blogJsonLd({ name: "J", description: "d", path: "/insights", posts: [] }).blogPost,
    ).toEqual([]);
  });
});

describe("collectionPageJsonLd", () => {
  it("wraps the posts in a positioned ItemList", () => {
    const data = collectionPageJsonLd({
      name: "EOR & employment insights",
      description: "d",
      path: "/insights/topic/eor-and-employment",
      posts: [b, a],
      blogName: "The BehindDesk Journal",
    });
    expect(data).toMatchObject({
      "@type": "CollectionPage",
      url: `${siteConfig.url}/insights/topic/eor-and-employment`,
      isPartOf: {
        "@type": "Blog",
        name: "The BehindDesk Journal",
        url: `${siteConfig.url}/insights`,
      },
      mainEntity: { "@type": "ItemList", numberOfItems: 2 },
    });
    const items = (data.mainEntity as { itemListElement: Record<string, unknown>[] })
      .itemListElement;
    expect(items.map((i) => i.position)).toEqual([1, 2]);
    expect(items[0]).toMatchObject({ url: `${siteConfig.url}/insights/second-post` });
  });
});

describe("blogPostingJsonLd", () => {
  it("carries the full article fields with the organisation as author and publisher", () => {
    const data = blogPostingJsonLd({ ...b, wordCount: 842 }, "EOR & employment");
    const org = {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}${siteConfig.logoPng.src}`,
        width: 512,
        height: 512,
      },
    };
    expect(data).toMatchObject({
      "@type": "BlogPosting",
      headline: b.title,
      description: b.excerpt,
      image: `${siteConfig.url}/images/interim/why.jpg`,
      datePublished: "2026-12-05",
      dateModified: "2026-12-09",
      author: org,
      publisher: org,
      mainEntityOfPage: { "@type": "WebPage", "@id": `${siteConfig.url}/insights/second-post` },
      articleSection: "EOR & employment",
      wordCount: 842,
    });
  });
});
