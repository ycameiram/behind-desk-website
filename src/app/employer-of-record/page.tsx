import type { Metadata, ResolvingMetadata } from "next";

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
import { eorFaq, eorMeta } from "@/content/eor";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb-jsonld";
import { faqJsonLd } from "@/lib/seo/faq-jsonld";
import { JsonLd, serviceJsonLd } from "@/lib/seo/json-ld";
import { inheritedOgImages, pageOpenGraph, pageTwitter } from "@/lib/seo/og-image";

/** Reads the parent's resolved OG image so its content-hash URL is kept. */
export async function generateMetadata(
  _props: PageProps<"/employer-of-record">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  return {
    title: eorMeta.title,
    description: eorMeta.description,
    alternates: { canonical: "/employer-of-record" },
    openGraph: pageOpenGraph({
      title: eorMeta.title,
      description: eorMeta.description,
      path: "/employer-of-record",
      images: await inheritedOgImages(parent),
    }),
    twitter: pageTwitter({ title: eorMeta.title, description: eorMeta.description }),
  };
}

const pageUrl = `${siteConfig.url}/employer-of-record`;

/** BreadcrumbList + Service + FAQPage (placeholder answers excluded). */
const jsonLd = [
  breadcrumbJsonLd([
    { name: "Home", url: siteConfig.url },
    { name: "Employer of Record", url: pageUrl },
  ]),
  serviceJsonLd({
    name: "Employer of Record",
    serviceType: "Employer of Record",
    description: eorMeta.description,
    url: pageUrl,
    offer: {
      price: String(pricing.eorFee.amount),
      priceCurrency: pricing.currency,
      description: "Management fee per employee, per month. Employment costs billed at cost.",
    },
  }),
  faqJsonLd(eorFaq.items),
];

export default function EmployerOfRecordPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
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
