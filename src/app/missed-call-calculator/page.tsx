import { PageTransition } from "@/components/motion/page-transition";
import { FaqSection } from "@/components/patterns/faq-section";
import { Calculator } from "@/components/sections/missed-calls/calculator";
import { MissedCallsHelp } from "@/components/sections/missed-calls/help";
import { MissedCallsHero } from "@/components/sections/missed-calls/hero";
import { siteConfig } from "@/config/site";
import { missedCallsFaq, missedCallsMeta } from "@/content/missed-calls";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb-jsonld";
import { faqJsonLd } from "@/lib/seo/faq-jsonld";
import { JsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: missedCallsMeta.title,
  description: missedCallsMeta.description,
  path: missedCallsMeta.path,
});

const jsonLd = [
  breadcrumbJsonLd([
    { name: "Home", url: siteConfig.url },
    { name: missedCallsMeta.title, url: `${siteConfig.url}${missedCallsMeta.path}` },
  ]),
  faqJsonLd(missedCallsFaq.items),
];

export default function MissedCallCalculatorPage() {
  return (
    <PageTransition>
      <JsonLd data={jsonLd} />
      <MissedCallsHero />
      <Calculator />
      <MissedCallsHelp />
      <FaqSection
        id="missed-calls-faq"
        heading={missedCallsFaq.heading}
        items={missedCallsFaq.items}
      />
    </PageTransition>
  );
}
