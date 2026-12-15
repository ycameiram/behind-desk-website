import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb-jsonld";
import { type JsonLdObject, ORGANIZATION_ID, WEBSITE_ID } from "@/lib/seo/json-ld";

type LegalPageJsonLdInput = {
  /** Visible page name, e.g. "Privacy Policy". */
  name: string;
  description: string;
  path: string;
  /** ISO date the text last changed. */
  updated: string;
  homeLabel: string;
};

/**
 * A legal page's structured data: a WebPage (part of the site, published
 * by the organisation, with the text's last-change date) and its
 * breadcrumb. "Legal" has no page of its own, so the trail is Home → page.
 */
export function legalPageJsonLd({
  name,
  description,
  path,
  updated,
  homeLabel,
}: LegalPageJsonLdInput): JsonLdObject[] {
  const url = `${siteConfig.url}${path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      name,
      description,
      url,
      dateModified: updated,
      inLanguage: "en",
      isPartOf: { "@id": WEBSITE_ID },
      publisher: { "@id": ORGANIZATION_ID },
    },
    breadcrumbJsonLd([
      { name: homeLabel, url: siteConfig.url },
      { name, url },
    ]),
  ];
}
