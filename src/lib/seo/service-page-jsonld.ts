import { siteConfig } from "@/config/site";
import type { ServicePage } from "@/content/services/types";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb-jsonld";
import { faqJsonLd } from "@/lib/seo/faq-jsonld";
import { serviceJsonLd, type JsonLdObject } from "@/lib/seo/json-ld";

/** BreadcrumbList, Service (its tasks as a catalog, no prices) and FAQPage. */
export function servicePageJsonLd(page: ServicePage): JsonLdObject[] {
  const url = `${siteConfig.url}${page.meta.path}`;
  return [
    breadcrumbJsonLd([
      { name: "Home", url: siteConfig.url },
      { name: page.parent.label, url: `${siteConfig.url}${page.parent.href}` },
      ...(page.hub ? [{ name: page.hub.label, url: `${siteConfig.url}${page.hub.href}` }] : []),
      { name: page.name, url },
    ]),
    serviceJsonLd({
      name: page.name,
      serviceType: page.serviceType,
      description: page.meta.description,
      url,
      catalog: {
        name: page.tasks.heading,
        items: page.tasks.items.map(({ title, text }) => ({ name: title, description: text })),
      },
    }),
    faqJsonLd(page.faq.items),
  ];
}
