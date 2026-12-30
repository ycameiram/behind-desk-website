import { PageTransition } from "@/components/motion/page-transition";
import { ClosingBand } from "@/components/patterns/closing-band";
import { DataTable } from "@/components/patterns/data-table";
import { FaqSection } from "@/components/patterns/faq-section";
import { PhotoHero } from "@/components/patterns/photo-hero";
import { Section } from "@/components/patterns/section";
import { SectionIntro } from "@/components/patterns/section-intro";
import { EorCountry } from "@/components/sections/eor/country";
import { EorParties } from "@/components/sections/eor/parties";
import { ServiceGuides } from "@/components/sections/insights/service-guides";
import { siteConfig } from "@/config/site";
import { eorClosing, eorFaq, eorHero, eorMeta, eorResponsibilities } from "@/content/eor";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb-jsonld";
import { faqJsonLd } from "@/lib/seo/faq-jsonld";
import { JsonLd, serviceJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: eorMeta.title,
  description: eorMeta.description,
  path: "/employer-of-record",
});

const pageUrl = `${siteConfig.url}/employer-of-record`;

/** BreadcrumbList + Service (no price: it depends on the country) + FAQPage. */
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
  }),
  faqJsonLd(eorFaq.items),
];

export default function EmployerOfRecordPage() {
  const { heading, lead, ...table } = eorResponsibilities;
  return (
    <PageTransition>
      <JsonLd data={jsonLd} />
      <PhotoHero {...eorHero} melt />
      <EorParties />
      <EorCountry />
      <Section id="responsibilities" labelledBy="responsibilities-heading">
        <SectionIntro
          id="responsibilities-heading"
          heading={heading}
          lead={lead}
          className="mb-9"
        />
        <DataTable {...table} />
      </Section>
      <FaqSection id="eor-faq" {...eorFaq} tone="paper" />
      <ServiceGuides service="eor" />
      <ClosingBand id="eor-closing" {...eorClosing} />
    </PageTransition>
  );
}
