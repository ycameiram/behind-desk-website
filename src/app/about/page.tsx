import type { Metadata } from "next";

import { AboutClosingCta } from "@/components/sections/about/closing-cta";
import { AboutCompanyDetails } from "@/components/sections/about/company-details";
import { AboutFacts } from "@/components/sections/about/facts";
import { AboutHero } from "@/components/sections/about/hero";
import { AboutMissionVision } from "@/components/sections/about/mission-vision";
import { AboutStandards } from "@/components/sections/about/standards";
import { AboutStory } from "@/components/sections/about/story";
import { AboutTalentBand } from "@/components/sections/about/talent-band";
import { AboutValues } from "@/components/sections/about/values";
import { siteConfig } from "@/config/site";
import { aboutMeta } from "@/content/about";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb-jsonld";
import { aboutPageJsonLd, JsonLd } from "@/lib/seo/json-ld";
import { defaultOgImage } from "@/lib/seo/og-image";

export const metadata: Metadata = {
  // Absolute: the title already carries the brand, so skip the
  // root "%s | BehindDesk Global" template.
  title: { absolute: aboutMeta.title },
  description: aboutMeta.description,
  alternates: { canonical: aboutMeta.path },
  robots: { index: true, follow: true },
  openGraph: {
    title: aboutMeta.title,
    description: aboutMeta.description,
    url: aboutMeta.path,
    type: "website",
    siteName: siteConfig.name,
    locale: "en",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: aboutMeta.title,
    description: aboutMeta.description,
    images: [defaultOgImage],
  },
};

const pageUrl = `${siteConfig.url}${aboutMeta.path}`;

/**
 * BreadcrumbList + AboutPage with the Organization as mainEntity
 * (foundingDate/address omitted while placeholders; no Person entries,
 * no sameAs until real profiles exist).
 */
const jsonLd = [
  breadcrumbJsonLd([
    { name: "Home", url: siteConfig.url },
    { name: "About", url: pageUrl },
  ]),
  aboutPageJsonLd({
    name: aboutMeta.title,
    description: aboutMeta.description,
    url: pageUrl,
  }),
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <AboutHero />
      <AboutFacts />
      <AboutMissionVision />
      <AboutStory />
      <AboutValues />
      <AboutStandards />
      <AboutTalentBand />
      <AboutCompanyDetails />
      <AboutClosingCta />
    </>
  );
}
