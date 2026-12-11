import { describe, expect, it } from "vitest";

import { aboutPageJsonLd, organizationJsonLd, serviceJsonLd } from "./json-ld";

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

  it("always carries name, url, logo, email and areaServed", () => {
    const org = organizationJsonLd();
    expect(org).toMatchObject({ "@type": "Organization", name: "BehindDesk Global" });
    expect(org).toHaveProperty("logo");
    expect(org).toHaveProperty("email");
    expect(Array.isArray(org.areaServed)).toBe(true);
  });
});

describe("aboutPageJsonLd", () => {
  it("embeds the Organization as mainEntity without a nested @context", () => {
    const page = aboutPageJsonLd({
      name: "About BehindDesk Global",
      description: "About page",
      url: "https://behinddeskglobal.com/about",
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
    url: "https://behinddeskglobal.com/ai-automation",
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
});
