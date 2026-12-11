import { servedCountries, siteConfig } from "@/config/site";
import { contactMeta, contactPlaceholderValues } from "@/content/contact";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb-jsonld";
import { faqJsonLd, type FaqItem } from "@/lib/seo/faq-jsonld";
import { organizationEntity, type JsonLdObject } from "@/lib/seo/json-ld";
import { fillPlaceholders } from "@/lib/placeholders";

export const META_DESCRIPTION_MAX = 160;

/**
 * The /contact meta description. The reply clause is added only when the
 * reply time is real (never in production while it is a placeholder) and
 * the whole still fits in 160 characters.
 */
export function contactDescription(dev: boolean): string {
  const reply = fillPlaceholders(contactMeta.descriptionReply, contactPlaceholderValues, dev);
  const full = reply ? `${contactMeta.description} ${reply}` : contactMeta.description;
  return full.length <= META_DESCRIPTION_MAX ? full : contactMeta.description;
}

/**
 * ContactPage with the Organization as main entity and its customer-service
 * contact point. No `hoursAvailable`: hours are a placeholder today, and
 * free-text hours can't be turned into OpeningHoursSpecification safely;
 * add it by hand once the founders confirm them. Never contains a bracket.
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
