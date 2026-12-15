import { AtAGlance } from "@/components/sections/home/at-a-glance";
import { Faq } from "@/components/sections/home/faq";
import { FinalCta } from "@/components/sections/home/final-cta";
import { Hero } from "@/components/sections/home/hero";
import { InsightsPreview } from "@/components/sections/home/insights-preview";
import { PricingTeaser } from "@/components/sections/home/pricing-teaser";
import { Roadmap } from "@/components/sections/shared/roadmap";
import { Expertise } from "@/components/sections/home/expertise";
import { Services } from "@/components/sections/home/services";
import { Why } from "@/components/sections/home/why";
import { TrustBar } from "@/components/sections/home/trust-bar";
import { homeMeta } from "@/content/home";
import { JsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: homeMeta.title,
  absoluteTitle: true,
  description: homeMeta.description,
  path: "/",
});

/** Homepage: composition only; sections live in components/sections/home. */
export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <Hero />
      <TrustBar />
      <AtAGlance />
      <Services />
      <Expertise />
      <Why />
      <div id="how" className="scroll-mt-16">
        <Roadmap path="eor" showTabs />
      </div>
      <PricingTeaser />
      <InsightsPreview />
      <Faq />
      <FinalCta />
    </>
  );
}
