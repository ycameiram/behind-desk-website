import type { ResolvedMetadata, ResolvingMetadata } from "next";
import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";
import { contactFaq, contactMeta } from "@/content/contact";
import { contactJsonLd, contactPageJsonLd, META_DESCRIPTION_MAX } from "@/lib/seo/contact-seo";
import { pageMetadata } from "@/lib/seo/page-metadata";

/** Every string value in a JSON-LD tree (keys and array brackets excluded). */
function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

describe("contact meta description", () => {
  const { description } = contactMeta;

  it("fits in 160 characters and has no placeholder", () => {
    expect(description.length).toBeLessThanOrEqual(META_DESCRIPTION_MAX);
    expect(description).not.toMatch(/\[|\{\w+\}/);
  });

  it("names the call, the message and the three services", () => {
    expect(description).toMatch(/discovery call/);
    expect(description).toMatch(/Employer of Record, Filipino talent or automation/);
  });
});

describe("contactJsonLd", () => {
  const data = contactJsonLd({
    description: contactMeta.description,
    faqItems: contactFaq.items,
  });

  it("emits ContactPage, BreadcrumbList and FAQPage", () => {
    expect(data.map((item) => item["@type"])).toEqual(["ContactPage", "BreadcrumbList", "FAQPage"]);
  });

  it("has a customer-service contact point for the served countries, without hours", () => {
    const page = contactPageJsonLd({ url: "https://example.test/contact", description: "d" });
    const entity = page.mainEntity as Record<string, unknown>;
    expect(entity["@type"]).toBe("Organization");
    expect(entity.contactPoint).toEqual({
      "@type": "ContactPoint",
      contactType: "customer service",
      email: siteConfig.email,
      areaServed: [
        { "@type": "Country", name: "Australia" },
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "Canada" },
        { "@type": "Country", name: "United Kingdom" },
      ],
      availableLanguage: ["English"],
    });
    expect(JSON.stringify(page)).not.toContain("hoursAvailable");
  });

  it("breadcrumbs Home / Contact with absolute URLs", () => {
    expect(data[1]?.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Contact", item: `${siteConfig.url}/contact` },
    ]);
  });

  it("contains no placeholder anywhere", () => {
    const values = strings(data);
    expect(values.length).toBeGreaterThan(10);
    expect(values.filter((value) => /\[|\{\w+\}/.test(value))).toEqual([]);
  });
});

describe("/contact metadata", () => {
  const parent = (): ResolvingMetadata =>
    Promise.resolve({
      title: { absolute: "BehindDesk Global", template: "%s | BehindDesk Global" },
      openGraph: { images: [{ url: "https://behinddeskglobal.com/opengraph-image?x" }] },
    } as unknown as ResolvedMetadata);

  it("uses the contact search title, canonical /contact, with OG and Twitter from the helpers", async () => {
    const { description } = contactMeta;
    const md = await pageMetadata({ title: contactMeta.title, description, path: "/contact" })(
      {},
      parent(),
    );
    const tabTitle = `${contactMeta.title} | BehindDesk Global`;
    expect(md.title).toBe(contactMeta.title);
    expect(md.description).toBe(description);
    expect(md.alternates).toEqual({ canonical: "/contact" });
    expect(md.openGraph).toMatchObject({ url: "/contact", title: tabTitle });
    expect(md.twitter).toMatchObject({ title: tabTitle, description });
  });
});
