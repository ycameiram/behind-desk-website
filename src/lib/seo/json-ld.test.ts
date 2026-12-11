import { describe, expect, it } from "vitest";

import { aboutPageJsonLd, organizationJsonLd } from "./json-ld";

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
