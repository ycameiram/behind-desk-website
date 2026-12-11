import type { ResolvedMetadata, ResolvingMetadata } from "next";
import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";

import { defaultOgImage, inheritedOgImages, pageOpenGraph, pageTwitter } from "./og-image";

const hashed = {
  url: "https://behinddeskglobal.com/opengraph-image?3e5df45f2bd5b912",
  width: 1200,
  height: 630,
  alt: "BehindDesk Global",
};

const parentWith = (openGraph: unknown): ResolvingMetadata =>
  Promise.resolve({ openGraph } as unknown as ResolvedMetadata);

describe("inheritedOgImages", () => {
  it("returns the parent's resolved image, hash query included", async () => {
    expect(await inheritedOgImages(parentWith({ images: [hashed] }))).toEqual([hashed]);
  });

  it("falls back to the plain site image when the parent has none", async () => {
    expect(await inheritedOgImages(parentWith(null))).toEqual([defaultOgImage]);
    expect(await inheritedOgImages(parentWith({ images: [] }))).toEqual([defaultOgImage]);
  });
});

describe("pageOpenGraph", () => {
  const og = pageOpenGraph({
    title: "Talent Solutions",
    description: "Specialist talent.",
    path: "/talent",
    images: [hashed],
  });

  it("keeps the root defaults that a page-level openGraph would drop", () => {
    expect(og).toMatchObject({ type: "website", siteName: siteConfig.name, locale: "en" });
  });

  it("carries the page title, description, url and the given images", () => {
    expect(og).toMatchObject({
      title: "Talent Solutions",
      description: "Specialist talent.",
      url: "/talent",
      images: [hashed],
    });
  });
});

describe("pageTwitter", () => {
  it("is a large-image card that leaves images to Next (filled from openGraph)", () => {
    const tw = pageTwitter({ title: "Talent Solutions", description: "Specialist talent." });
    expect(tw).toMatchObject({ card: "summary_large_image", title: "Talent Solutions" });
    expect(tw).not.toHaveProperty("images");
  });
});
