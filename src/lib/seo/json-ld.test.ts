import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";

import {
  aboutPageJsonLd,
  ORGANIZATION_ID,
  organizationJsonLd,
  serviceJsonLd,
  WEBSITE_ID,
  websiteJsonLd,
} from "./json-ld";

describe("organizationJsonLd", () => {
  it("omits foundingDate and address while they are placeholders", () => {
    const org = organizationJsonLd({
      foundingDate: "[Year]",
      address: "[Office address, Philippines]",
    });
    expect(org).not.toHaveProperty("foundingDate");
    expect(org).not.toHaveProperty("address");
    expect(org).not.toHaveProperty("sameAs");
  });

  it("includes foundingDate and address once they are real", () => {
    const org = organizationJsonLd({ foundingDate: "2024", address: "1 Street, Manila" });
    expect(org).toMatchObject({
      foundingDate: "2024",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1 Street, Manila",
        addressCountry: "PH",
      },
    });
  });

  it("always carries id, name, url, logo, email and areaServed", () => {
    const org = organizationJsonLd();
    expect(org).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "BehindDesk Global",
      alternateName: "BehindDesk",
      url: siteConfig.url,
      email: siteConfig.email,
    });
    expect(Array.isArray(org.areaServed)).toBe(true);
  });

  it("uses the 512px PNG logo, not the SVG (search engines reject SVG logos)", () => {
    expect(organizationJsonLd().logo).toEqual({
      "@type": "ImageObject",
      url: `${siteConfig.url}/brand/behinddesk-logo-512.png`,
      width: 512,
      height: 512,
    });
  });

  it("has a customer-service contact point with the public email and no phone", () => {
    const point = organizationJsonLd().contactPoint as Record<string, unknown>;
    expect(point).toMatchObject({
      "@type": "ContactPoint",
      contactType: "customer service",
      email: siteConfig.email,
      availableLanguage: ["English"],
    });
    expect(point).not.toHaveProperty("telephone");
  });

  it("leaves sameAs out while siteConfig.social is empty", () => {
    expect(siteConfig.social).toEqual([]);
    expect(organizationJsonLd()).not.toHaveProperty("sameAs");
  });

  it("never contains a bracketed placeholder", () => {
    // A placeholder looks like "[Year]"; JSON arrays (`["English"]`) are fine.
    expect(JSON.stringify(organizationJsonLd())).not.toMatch(/\[[A-Za-z][^\]"]*\]/);
  });
});

describe("websiteJsonLd", () => {
  it("names the site, its short name and publisher, with no SearchAction", () => {
    const site = websiteJsonLd();
    expect(site).toEqual({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: "BehindDesk Global",
      alternateName: "BehindDesk",
      url: siteConfig.url,
      inLanguage: "en",
      publisher: { "@id": ORGANIZATION_ID },
    });
    expect(site).not.toHaveProperty("potentialAction");
  });
});

describe("aboutPageJsonLd", () => {
  it("embeds the Organization as mainEntity without a nested @context", () => {
    const page = aboutPageJsonLd({
      name: "About BehindDesk Global",
      description: "About page",
      url: "https://www.behinddeskglobal.com/about",
    });
    expect(page).toMatchObject({ "@type": "AboutPage", name: "About BehindDesk Global" });
    const entity = page.mainEntity as Record<string, unknown>;
    expect(entity["@type"]).toBe("Organization");
    expect(entity).not.toHaveProperty("@context");
  });
});

describe("serviceJsonLd", () => {
  const base = {
    name: "AI & business automation",
    serviceType: "Business process automation",
    description: "Automation",
    url: "https://www.behinddeskglobal.com/ai-automation",
  };

  it("lists catalog items as offered services without prices", () => {
    const service = serviceJsonLd({
      ...base,
      catalog: {
        name: "What we build",
        items: [
          { name: "Workflow automation", description: "Approvals and hand-offs" },
          { name: "CRM & pipelines", description: "Setup and clean-up" },
        ],
      },
    });
    const catalog = service.hasOfferCatalog as { itemListElement: Record<string, unknown>[] };
    expect(catalog).toMatchObject({ "@type": "OfferCatalog", name: "What we build" });
    expect(catalog.itemListElement).toHaveLength(2);
    expect(catalog.itemListElement[0]).toEqual({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Workflow automation",
        description: "Approvals and hand-offs",
      },
    });
    expect(JSON.stringify(service)).not.toMatch(/price/i);
  });

  it("has no catalog unless one is given", () => {
    expect(serviceJsonLd(base)).not.toHaveProperty("hasOfferCatalog");
  });

  it("points its provider at the one Organization entity", () => {
    expect(serviceJsonLd(base).provider).toMatchObject({ "@id": ORGANIZATION_ID });
  });
});
