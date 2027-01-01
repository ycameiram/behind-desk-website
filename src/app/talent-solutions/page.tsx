import { PageTransition } from "@/components/motion/page-transition";
import { ClosingBand } from "@/components/patterns/closing-band";
import { FaqSection } from "@/components/patterns/faq-section";
import { PhotoHero } from "@/components/patterns/photo-hero";
import { MoreServicePages } from "@/components/sections/service-page/more-pages";
import { SelectionSection } from "@/components/sections/shared/selection/selection-section";
import { TalentFields } from "@/components/sections/talent/fields";
import { TalentWorkingTogether } from "@/components/sections/talent/working-together";
import { ServiceGuides } from "@/components/sections/insights/service-guides";
import { siteConfig } from "@/config/site";
import { talentFields } from "@/content/shared/talent-fields";
import {
  talentClosing,
  talentExplorer,
  talentFaq,
  talentHero,
  talentHeroChips,
  talentMeta,
} from "@/content/talent";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb-jsonld";
import { faqJsonLd } from "@/lib/seo/faq-jsonld";
import { JsonLd, serviceJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: talentMeta.title,
  description: talentMeta.description,
  path: "/talent-solutions",
});

const pageUrl = `${siteConfig.url}/talent-solutions`;

/** BreadcrumbList + Service (the eight fields as a catalog, no prices) + FAQPage. */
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
    catalog: {
      name: talentExplorer.label,
      items: talentFields.map(({ title, text }) => ({ name: title, description: text })),
    },
  }),
  faqJsonLd(talentFaq.items),
];

export default function TalentSolutionsPage() {
  return (
    <PageTransition>
      <JsonLd data={jsonLd} />
      <PhotoHero
        {...talentHero}
        tone="paper"
        chips={talentHeroChips}
        // A wide group cutout: more room than the standing portraits.
        photoClassName="h-[clamp(20rem,88vw,36rem)] lg:flex-[1.15]"
        sizes="(min-width: 1024px) 680px, 100vw"
      />
      <SelectionSection id="selection" />
      <TalentFields />
      <MoreServicePages service="talent" />
      <TalentWorkingTogether />
      <FaqSection id="talent-faq" {...talentFaq} tone="paper" />
      <ServiceGuides service="talent" />
      <ClosingBand id="talent-closing" {...talentClosing} />
    </PageTransition>
  );
}
