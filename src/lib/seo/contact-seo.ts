import { servedCountries, siteConfig } from "@/config/site";
import { contactMeta } from "@/content/contact";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb-jsonld";
import { faqJsonLd, type FaqItem } from "@/lib/seo/faq-jsonld";
import { organizationEntity, type JsonLdObject } from "@/lib/seo/json-ld";

export const META_DESCRIPTION_MAX = 160;

/**
 * ContactPage with the Organization as main entity and its customer-service
 * contact point. No `hoursAvailable`: office hours are not published. Never
 * contains a bracket.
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
    mainEntity: {
      ...organizationEntity(),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: siteConfig.email,
        areaServed: servedCountries.map((country) => ({ "@type": "Country", name: country.name })),
        availableLanguage: ["English"],
      },
    },
  };
}

/** Everything /contact emits: ContactPage, BreadcrumbList, FAQPage. */
export function contactJsonLd({
  description,
  faqItems,
}: {
  description: string;
  faqItems: readonly FaqItem[];
}): JsonLdObject[] {
  const url = `${siteConfig.url}/contact`;
  return [
    contactPageJsonLd({ url, description }),
    breadcrumbJsonLd([
      { name: contactMeta.breadcrumb.home, url: siteConfig.url },
      { name: contactMeta.breadcrumb.current, url },
    ]),
    faqJsonLd(faqItems),
  ];
}
