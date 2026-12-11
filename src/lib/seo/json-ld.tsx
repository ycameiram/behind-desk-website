import { siteConfig } from "@/config/site";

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
};

/** Service schema with the organisation and served countries from config. */
export function serviceJsonLd({
  name,
  serviceType,
  description,
  url,
  offer,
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
  };
}
