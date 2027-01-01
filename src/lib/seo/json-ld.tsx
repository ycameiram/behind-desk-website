import { companyFacts } from "@/config/company";
import { siteConfig } from "@/config/site";
import { isPlaceholder } from "@/lib/placeholders";

export type JsonLdObject = Record<string, unknown>;

/**
 * Renders schema.org JSON-LD. `<` is escaped so content can never break out
 * of the script tag.
 */
export function JsonLd({ data }: { data: JsonLdObject | JsonLdObject[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

type ServiceJsonLdInput = {
  name: string;
  serviceType: string;
  description: string;
  /** Absolute page URL. */
  url: string;
  offer?: {
    price: string;
    priceCurrency: string;
    description: string;
  };
  /** Named catalog of what the service covers (no prices), e.g. capabilities. */
  catalog?: {
    name: string;
    items: readonly { name: string; description: string }[];
  };
};

/**
 * Service schema with the organisation and served countries from config.
 * An optional catalog becomes `hasOfferCatalog`: one Offer per item, each
 * offering a Service by name and description, never a price.
 */
export function serviceJsonLd({
  name,
  serviceType,
  description,
  url,
  offer,
  catalog,
}: ServiceJsonLdInput): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url,
    provider: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: servedCountries(),
    ...(offer ? { offers: { "@type": "Offer", ...offer } } : {}),
    ...(catalog
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: catalog.name,
            itemListElement: catalog.items.map((item) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: item.name, description: item.description },
            })),
          },
        }
      : {}),
  };
}

/** Stable ids so every page's Organization and WebSite are one entity each. */
export const ORGANIZATION_ID = `${siteConfig.url}/#organization`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;

const servedCountries = () =>
  siteConfig.servedCountries.map((c) => ({ "@type": "Country", name: c.name }));

/** The square PNG logo (SVG isn't accepted for Organization.logo). */
export function organizationLogo(): JsonLdObject {
  const { src, width, height } = siteConfig.logoPng;
  return { "@type": "ImageObject", url: `${siteConfig.url}${src}`, width, height };
}

/**
 * How to reach us: the general email, for the served countries, in
 * English. No telephone or hours: neither is published.
 */
export function contactPointEntity(): JsonLdObject {
  return {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: siteConfig.email,
    areaServed: servedCountries(),
    availableLanguage: ["English"],
  };
}

type OrganizationJsonLdInput = {
  /** Only when provided: the founding year is not published. */
  foundingDate?: string;
  /** Only when provided: the office address is not published. */
  address?: string;
};

/**
 * The Organization entity, without `@context`, for embedding (e.g. as an
 * AboutPage mainEntity). Placeholder foundingDate/address are left out so
 * structured data never carries bracketed values, and facts the founders have
 * not confirmed (config/company.ts) are left out too. `sameAs` lists the
 * official profiles in siteConfig.social, and is left out while that is empty.
 */
export function organizationEntity(input: OrganizationJsonLdInput = {}): JsonLdObject {
  const { registeredName } = companyFacts;
  const foundingDate = input.foundingDate ?? companyFacts.foundingYear;
  const address = input.address ?? companyFacts.address;
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    ...(registeredName ? { legalName: registeredName } : {}),
    url: siteConfig.url,
    logo: organizationLogo(),
    description: siteConfig.description,
    email: siteConfig.email,
    areaServed: servedCountries(),
    contactPoint: contactPointEntity(),
    ...(siteConfig.social.length > 0 ? { sameAs: [...siteConfig.social] } : {}),
    ...(!foundingDate || isPlaceholder(foundingDate) ? {} : { foundingDate }),
    ...(!address || isPlaceholder(address)
      ? {}
      : { address: { "@type": "PostalAddress", streetAddress: address, addressCountry: "PH" } }),
  };
}

/** Standalone Organization schema (every page, from the root layout). */
export function organizationJsonLd(input: OrganizationJsonLdInput = {}): JsonLdObject {
  return { "@context": "https://schema.org", ...organizationEntity(input) };
}

/**
 * WebSite schema for the home page: tells search engines the site's name
 * (and short name) for search results. No SearchAction: the site has no
 * site-wide search.
 */
export function websiteJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    inLanguage: "en",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

type AboutPageJsonLdInput = {
  name: string;
  description: string;
  /** Absolute page URL. */
  url: string;
};

/** AboutPage schema with the Organization as its main entity. */
export function aboutPageJsonLd({ name, description, url }: AboutPageJsonLdInput): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name,
    description,
    url,
    mainEntity: organizationEntity(),
  };
}
