import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";

import { ORGANIZATION_ID, WEBSITE_ID } from "./json-ld";
import { legalPageJsonLd } from "./legal-jsonld";

describe("legalPageJsonLd", () => {
  const [page, crumbs] = legalPageJsonLd({
    name: "Privacy Policy",
    description: "How we handle personal information.",
    path: "/privacy",
    updated: "2026-08-13",
    homeLabel: "Home",
  });

  it("is a WebPage of the site with the text's last-change date", () => {
    expect(page).toEqual({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${siteConfig.url}/privacy#webpage`,
      name: "Privacy Policy",
      description: "How we handle personal information.",
      url: `${siteConfig.url}/privacy`,
      dateModified: "2026-08-13",
      inLanguage: "en",
      isPartOf: { "@id": WEBSITE_ID },
      publisher: { "@id": ORGANIZATION_ID },
    });
  });

  it("has a Home → page breadcrumb with absolute URLs", () => {
    expect(crumbs).toMatchObject({
      "@type": "BreadcrumbList",
      itemListElement: [
        { position: 1, name: "Home", item: siteConfig.url },
        { position: 2, name: "Privacy Policy", item: `${siteConfig.url}/privacy` },
      ],
    });
  });
});
