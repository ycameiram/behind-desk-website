import { PageTransition } from "@/components/motion/page-transition";
import { ClosingBand } from "@/components/patterns/closing-band";
import { FaqSection } from "@/components/patterns/faq-section";
import { HomeDesk } from "@/components/sections/home/desk";
import { HomeDivisions } from "@/components/sections/home/divisions";
import { HomeGuides } from "@/components/sections/home/guides";
import { HomeHero } from "@/components/sections/home/hero";
import { HomeNetwork } from "@/components/sections/home/network";
import { HomeWorld } from "@/components/sections/home/world";
import { SelectionSection } from "@/components/sections/shared/selection/selection-section";
import { homeClosing, homeFaq, homeMeta } from "@/content/home";
import { faqJsonLd } from "@/lib/seo/faq-jsonld";
import { JsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: homeMeta.title,
  absoluteTitle: true,
  description: homeMeta.description,
  path: "/",
});

const jsonLd = [websiteJsonLd(), faqJsonLd(homeFaq.items)];

/** Homepage: composition only; sections live in components/sections/home. */
export default function HomePage() {
  return (
    <PageTransition>
      <JsonLd data={jsonLd} />
      <HomeHero />
      <HomeDesk />
      <HomeDivisions />
      <SelectionSection id="home-selection" />
      <HomeWorld />
      <HomeNetwork />
      <FaqSection id="home-faq" {...homeFaq} />
      <HomeGuides />
      <ClosingBand id="home-closing" {...homeClosing} />
    </PageTransition>
  );
}
