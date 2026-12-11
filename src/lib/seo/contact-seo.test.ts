import type { ResolvedMetadata, ResolvingMetadata } from "next";
import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";
import { contactMeta } from "@/content/contact";
import { contactFaqItems } from "@/lib/contact/faq-items";
import {
  contactDescription,
  contactJsonLd,
  contactPageJsonLd,
  META_DESCRIPTION_MAX,
} from "@/lib/seo/contact-seo";
import { pageMetadata } from "@/lib/seo/page-metadata";

const replyIsPlaceholder = siteConfig.contact.replyTime.includes("[");

/** Every string value in a JSON-LD tree (keys and array brackets excluded). */
function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

describe("contactDescription", () => {
  it("fits in 160 characters in both modes", () => {
    expect(contactDescription(false).length).toBeLessThanOrEqual(META_DESCRIPTION_MAX);
    expect(contactDescription(true).length).toBeLessThanOrEqual(META_DESCRIPTION_MAX);
  });

  it("never shows a placeholder in production", () => {
    const description = contactDescription(false);
    expect(description).not.toContain("[");
    if (replyIsPlaceholder) expect(description).not.toContain("We reply within");
  });

  it("names the call, the message and the three services", () => {
    expect(contactDescription(false)).toMatch(/discovery call/);
    expect(contactDescription(false)).toMatch(/Employer of Record, Filipino talent or automation/);
  });
});

describe("contactJsonLd", () => {
  const data = contactJsonLd({
    description: contactDescription(false),
    faqItems: contactFaqItems(false),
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

  it("contains no placeholder anywhere in production output", () => {
    const values = strings(data);
    expect(values.length).toBeGreaterThan(10);
    expect(values.filter((value) => /\[|\{\w+\}/.test(value))).toEqual([]);
  });

  it("leaves placeholder answers out of FAQPage even with development items", () => {
    const dev = contactJsonLd({ description: "d", faqItems: contactFaqItems(true) });
    expect(strings(dev[2]).filter((value) => value.includes("["))).toEqual([]);
  });
});

describe("/contact metadata", () => {
  const parent = (): ResolvingMetadata =>
    Promise.resolve({
      title: { absolute: "BehindDesk Global", template: "%s | BehindDesk Global" },
      openGraph: { images: [{ url: "https://behinddeskglobal.com/opengraph-image?x" }] },
    } as unknown as ResolvedMetadata);

  it("is titled Contact, canonical /contact, with OG and Twitter from the helpers", async () => {
    const description = contactDescription(false);
    const md = await pageMetadata({ title: contactMeta.title, description, path: "/contact" })(
      {},
      parent(),
    );
    expect(md.title).toBe("Contact");
    expect(md.description).toBe(description);
    expect(md.alternates).toEqual({ canonical: "/contact" });
    expect(md.openGraph).toMatchObject({ url: "/contact", title: "Contact | BehindDesk Global" });
    expect(md.twitter).toMatchObject({ title: "Contact | BehindDesk Global", description });
  });
});
