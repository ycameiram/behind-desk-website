import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";

import { defaultOgImage, pageOpenGraph, pageTwitter } from "./og-image";

const input = { title: "Talent Solutions", description: "Specialist talent.", path: "/talent" };

describe("pageOpenGraph", () => {
  it("keeps the root defaults that a page-level openGraph would drop", () => {
    expect(pageOpenGraph(input)).toMatchObject({
      type: "website",
      siteName: siteConfig.name,
      locale: "en",
    });
  });

  it("carries the page title, description, url and the site image", () => {
    expect(pageOpenGraph(input)).toMatchObject({
      title: input.title,
      description: input.description,
      url: input.path,
      images: [defaultOgImage],
    });
  });
});

describe("pageTwitter", () => {
  it("is a large-image card with the site image", () => {
    expect(pageTwitter(input)).toMatchObject({
      card: "summary_large_image",
      title: input.title,
      images: [defaultOgImage],
    });
  });
});
