import type { Metadata } from "next";

import { EorCalculator } from "@/components/sections/eor/calculator";
import { EorClosingCta } from "@/components/sections/eor/closing-cta";
import { EorComparison } from "@/components/sections/eor/comparison";
import { EorFaq } from "@/components/sections/eor/faq";
import { EorGoodToKnow } from "@/components/sections/eor/good-to-know";
import { EorHero } from "@/components/sections/eor/hero";
import { EorIncluded } from "@/components/sections/eor/included";
import { EorOverview } from "@/components/sections/eor/overview";
import { EorProcess } from "@/components/sections/eor/process";
import { EorResponsibilities } from "@/components/sections/eor/responsibilities";
import { EorSubNav } from "@/components/sections/eor/sub-nav";
import { EorTwoPaths } from "@/components/sections/eor/two-paths";
import { pricing } from "@/config/pricing";
import { siteConfig } from "@/config/site";
import { eorFaqJsonLdItems, eorMeta } from "@/content/eor";

export const metadata: Metadata = {
  title: eorMeta.title,
  description: eorMeta.description,
  alternates: { canonical: "/employer-of-record" },
  openGraph: {
    title: eorMeta.title,
    description: eorMeta.description,
    url: "/employer-of-record",
  },
};

const pageUrl = `${siteConfig.url}/employer-of-record`;

/** BreadcrumbList + Service + FAQPage (placeholder answers excluded). */
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Employer of Record", item: pageUrl },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Employer of Record",
    serviceType: "Employer of Record",
    description: eorMeta.description,
    url: pageUrl,
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    areaServed: siteConfig.servedCountries.map((c) => ({ "@type": "Country", name: c.name })),
    offers: {
      "@type": "Offer",
      price: String(pricing.eorFee.amount),
      priceCurrency: pricing.currency,
      description: "Management fee per employee, per month. Employment costs billed at cost.",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: eorFaqJsonLdItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  },
];

export default function EmployerOfRecordPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // `<` escaped so content can never break out of the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <EorHero />
      <EorSubNav />
      <EorOverview />
      <EorIncluded />
      <EorTwoPaths />
      <EorProcess />
      <EorResponsibilities />
      <EorCalculator />
      <EorComparison />
      <EorGoodToKnow />
      <EorFaq />
      <EorClosingCta />
    </>
  );
}
