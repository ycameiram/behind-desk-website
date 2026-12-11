import type { Metadata, ResolvingMetadata } from "next";

import { TalentAutomationBand } from "@/components/sections/talent/automation-band";
import { TalentClosingCta } from "@/components/sections/talent/closing-cta";
import { TalentExpertise } from "@/components/sections/talent/expertise";
import { TalentFaq } from "@/components/sections/talent/faq";
import { TalentHero } from "@/components/sections/talent/hero";
import { TalentModels } from "@/components/sections/talent/models";
import { TalentProcess } from "@/components/sections/talent/process";
import { TalentScreening } from "@/components/sections/talent/screening";
import { TalentSubNav } from "@/components/sections/talent/sub-nav";
import { TalentTogether } from "@/components/sections/talent/together";
import { siteConfig } from "@/config/site";
import { talentFaq, talentMeta } from "@/content/talent";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb-jsonld";
import { faqJsonLd } from "@/lib/seo/faq-jsonld";
import { JsonLd, serviceJsonLd } from "@/lib/seo/json-ld";
import { inheritedOgImages, pageOpenGraph, pageTwitter } from "@/lib/seo/og-image";

/** Reads the parent's resolved OG image so its content-hash URL is kept. */
export async function generateMetadata(
  _props: PageProps<"/talent-solutions">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  return {
    title: talentMeta.title,
    description: talentMeta.description,
    alternates: { canonical: "/talent-solutions" },
    openGraph: pageOpenGraph({
      title: talentMeta.title,
      description: talentMeta.description,
      path: "/talent-solutions",
      images: await inheritedOgImages(parent),
    }),
    twitter: pageTwitter({ title: talentMeta.title, description: talentMeta.description }),
  };
}

const pageUrl = `${siteConfig.url}/talent-solutions`;

/** BreadcrumbList + Service + FAQPage (placeholder answers excluded). */
const jsonLd = [
  breadcrumbJsonLd([
    { name: "Home", url: siteConfig.url },
    { name: "Talent Solutions", url: pageUrl },
  ]),
  serviceJsonLd({
    name: "Talent Solutions",
    serviceType: "Outsourcing & specialist talent",
    description: talentMeta.description,
    url: pageUrl,
  }),
  faqJsonLd(talentFaq.items),
];

export default function TalentSolutionsPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <TalentHero />
      <TalentSubNav />
      <TalentModels />
      <TalentExpertise />
      <TalentScreening />
      <TalentProcess />
      <TalentTogether />
      <TalentAutomationBand />
      <TalentFaq />
      <TalentClosingCta />
    </>
  );
}
