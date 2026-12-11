import { AutomationCapabilities } from "@/components/sections/automation/capabilities";
import { AutomationClosingCta } from "@/components/sections/automation/closing-cta";
import { AutomationEngage } from "@/components/sections/automation/engage";
import { AutomationFaq } from "@/components/sections/automation/faq";
import { AutomationFinder } from "@/components/sections/automation/finder/finder";
import { AutomationGuardrails } from "@/components/sections/automation/guardrails";
import { AutomationHero } from "@/components/sections/automation/hero";
import { AutomationOutcomes } from "@/components/sections/automation/outcomes";
import { AutomationPeopleBand } from "@/components/sections/automation/people-band";
import { AutomationProcess } from "@/components/sections/automation/process/process";
import { AutomationSubNav } from "@/components/sections/automation/sub-nav";
import { AutomationUseCases } from "@/components/sections/automation/use-cases";
import { siteConfig } from "@/config/site";
import { automationBento, automationFaq, automationMeta } from "@/content/automation";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb-jsonld";
import { faqJsonLd } from "@/lib/seo/faq-jsonld";
import { JsonLd, serviceJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: automationMeta.title,
  description: automationMeta.description,
  path: automationMeta.path,
  robots: { index: true, follow: true },
});

const pageUrl = `${siteConfig.url}${automationMeta.path}`;
const { assistants, workflow, crm, integrations, reporting, documents, monitoring } =
  automationBento;

/** BreadcrumbList + Service (capabilities as an offer catalog, no prices) + FAQPage. */
const jsonLd = [
  breadcrumbJsonLd([
    { name: "Home", url: siteConfig.url },
    { name: "AI & Automation", url: pageUrl },
  ]),
  serviceJsonLd({
    name: "AI & business automation",
    serviceType: "Business process automation",
    description: automationMeta.description,
    url: pageUrl,
    catalog: {
      name: automationBento.heading,
      items: [assistants, workflow, crm, integrations, reporting, documents, monitoring].map(
        (tile) => ({ name: tile.title, description: tile.text }),
      ),
    },
  }),
  faqJsonLd(automationFaq.items),
];

export default function AiAutomationPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <AutomationHero />
      <AutomationSubNav />
      <AutomationOutcomes />
      <AutomationCapabilities />
      <AutomationFinder />
      <AutomationUseCases />
      <AutomationProcess />
      <AutomationGuardrails />
      <AutomationEngage />
      <AutomationPeopleBand />
      <AutomationFaq />
      <AutomationClosingCta />
    </>
  );
}
