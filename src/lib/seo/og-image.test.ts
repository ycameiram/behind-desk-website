import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";

import { pageOpenGraph, pageTwitter } from "./og-image";

describe("pageOpenGraph", () => {
  const og = pageOpenGraph({
    title: "Talent Solutions",
    description: "Specialist talent.",
    path: "/talent",
  });

  it("keeps the root defaults that a page-level openGraph would drop", () => {
    expect(og).toMatchObject({ type: "website", siteName: siteConfig.name, locale: "en" });
  });

  it("carries the page title, description and url, leaving images to the route's file", () => {
    expect(og).toMatchObject({
      title: "Talent Solutions",
      description: "Specialist talent.",
      url: "/talent",
    });
    expect(og).not.toHaveProperty("images");
  });
});

describe("pageTwitter", () => {
  it("is a large-image card that leaves images to Next (filled from openGraph)", () => {
    const tw = pageTwitter({ title: "Talent Solutions", description: "Specialist talent." });
    expect(tw).toMatchObject({ card: "summary_large_image", title: "Talent Solutions" });
    expect(tw).not.toHaveProperty("images");
  });
});
