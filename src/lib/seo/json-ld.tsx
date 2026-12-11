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
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    areaServed: siteConfig.servedCountries.map((c) => ({ "@type": "Country", name: c.name })),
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

type OrganizationJsonLdInput = {
  /** Defaults to siteConfig.founded; omitted while it is a [placeholder]. */
  foundingDate?: string;
  /** Defaults to siteConfig.address; omitted while it is a [placeholder]. */
  address?: string;
};

/**
 * The Organization entity, without `@context`, for embedding (e.g. as an
 * AboutPage mainEntity). Placeholder foundingDate/address are left out so
 * structured data never carries bracketed values. No sameAs until real
 * profiles exist.
 */
export function organizationEntity(input: OrganizationJsonLdInput = {}): JsonLdObject {
  const foundingDate = input.foundingDate ?? siteConfig.founded;
  const address = input.address ?? siteConfig.address;
  return {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.logo}`,
    email: siteConfig.email,
    areaServed: siteConfig.servedCountries.map((c) => ({ "@type": "Country", name: c.name })),
    ...(isPlaceholder(foundingDate) ? {} : { foundingDate }),
    ...(isPlaceholder(address)
      ? {}
      : { address: { "@type": "PostalAddress", streetAddress: address, addressCountry: "PH" } }),
  };
}

/** Standalone Organization schema. */
export function organizationJsonLd(input: OrganizationJsonLdInput = {}): JsonLdObject {
  return { "@context": "https://schema.org", ...organizationEntity(input) };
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
