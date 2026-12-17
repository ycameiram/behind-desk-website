import { siteConfig } from "@/config/site";
import { contactMeta } from "@/content/contact";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb-jsonld";
import { organizationEntity, type JsonLdObject } from "@/lib/seo/json-ld";

export const META_DESCRIPTION_MAX = 160;

/**
 * ContactPage with the Organization as main entity, which carries the
 * customer-service contact point (contactPointEntity in json-ld.tsx, shared
 * with every page's Organization). No `hoursAvailable`: office hours are
 * not published. Never contains a bracket.
 */
export function contactPageJsonLd({
  url,
  description,
}: {
  url: string;
  description: string;
}): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `${contactMeta.title} | ${siteConfig.name}`,
    description,
    url,
    mainEntity: organizationEntity(),
  };
}

/** Everything /contact emits: ContactPage and BreadcrumbList. */
export function contactJsonLd({ description }: { description: string }): JsonLdObject[] {
  const url = `${siteConfig.url}/contact`;
  return [
    contactPageJsonLd({ url, description }),
    breadcrumbJsonLd([
      { name: "Home", url: siteConfig.url },
      { name: "Contact Us", url },
    ]),
  ];
}
