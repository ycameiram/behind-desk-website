import type { ResolvedMetadata, ResolvingMetadata } from "next";
import { describe, expect, it } from "vitest";

import { pageMetadata } from "./page-metadata";

const hashed = { url: "https://www.behinddeskglobal.com/opengraph-image?3e5df45f2bd5b912" };

const parent = (): ResolvingMetadata =>
  Promise.resolve({
    title: { absolute: "BehindDesk Global", template: "%s | BehindDesk Global" },
    openGraph: { images: [hashed] },
  } as unknown as ResolvedMetadata);

describe("pageMetadata", () => {
  it("sets the page's own canonical and og:url, leaving the image to the route's file", async () => {
    const md = await pageMetadata({
      title: "Contact",
      description: "Get in touch.",
      path: "/contact",
    })({}, parent());
    expect(md.alternates).toEqual({ canonical: "/contact" });
    expect(md.openGraph).toMatchObject({ url: "/contact", type: "website" });
    expect(md.openGraph).not.toHaveProperty("images");
    expect(md.twitter).toMatchObject({ card: "summary_large_image" });
    expect(md.twitter).not.toHaveProperty("images");
  });

  it("uses the tab title (root template applied) for og:title and twitter:title", async () => {
    const md = await pageMetadata({ title: "Contact", description: "d", path: "/contact" })(
      {},
      parent(),
    );
    expect(md.title).toBe("Contact");
    expect(md.openGraph).toMatchObject({ title: "Contact | BehindDesk Global" });
    expect(md.twitter).toMatchObject({ title: "Contact | BehindDesk Global" });
  });

  it("keeps an absolute title as-is everywhere", async () => {
    const md = await pageMetadata({
      title: "About BehindDesk Global",
      absoluteTitle: true,
      description: "d",
      path: "/about",
    })({}, parent());
    expect(md.title).toEqual({ absolute: "About BehindDesk Global" });
    expect(md.openGraph).toMatchObject({ title: "About BehindDesk Global" });
  });

  it("passes robots through only when given", async () => {
    const plain = await pageMetadata({ title: "T", description: "d", path: "/t" })({}, parent());
    expect(plain).not.toHaveProperty("robots");
    const indexed = await pageMetadata({
      title: "T",
      description: "d",
      path: "/t",
      robots: { index: true, follow: true },
    })({}, parent());
    expect(indexed.robots).toEqual({ index: true, follow: true });
  });

  it("adds alternate links by type (the insights RSS feed) next to the canonical", async () => {
    const md = await pageMetadata({
      title: "Insights",
      description: "d",
      path: "/insights",
      alternateTypes: { "application/rss+xml": [{ url: "/insights/rss.xml", title: "Feed" }] },
    })({}, parent());
    expect(md.alternates).toEqual({
      canonical: "/insights",
      types: { "application/rss+xml": [{ url: "/insights/rss.xml", title: "Feed" }] },
    });
  });
});
