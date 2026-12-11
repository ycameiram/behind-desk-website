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
import { aboutMeta } from "@/content/about";

export const metadata: Metadata = {
  title: aboutMeta.title,
  description: aboutMeta.description,
  alternates: { canonical: aboutMeta.path },
};

export default function AboutPage() {
  return (
    <>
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
