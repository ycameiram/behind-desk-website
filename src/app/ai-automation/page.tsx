import { PageTransition } from "@/components/motion/page-transition";
import { AutomationConsult } from "@/components/sections/automation/consult";
import { AutomationHero } from "@/components/sections/automation/hero";
import { AutomationPackages } from "@/components/sections/automation/packages";
import { AutomationRules } from "@/components/sections/automation/rules";
import { AutomationIndustries } from "@/components/sections/automation/industries";
import { AutomationServices } from "@/components/sections/automation/services";
import { MoreServicePages } from "@/components/sections/service-page/more-pages";
import { ServiceGuides } from "@/components/sections/insights/service-guides";
import { siteConfig } from "@/config/site";
import { automationMeta, automationServices } from "@/content/automation";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb-jsonld";
import { JsonLd, serviceJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: automationMeta.title,
  description: automationMeta.description,
  path: automationMeta.path,
  robots: { index: true, follow: true },
});

const pageUrl = `${siteConfig.url}${automationMeta.path}`;

/** BreadcrumbList + Service (the eight services as a catalog, no prices). */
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
      name: automationServices.heading,
      items: automationServices.items.map(({ title, text }) => ({
        name: title,
        description: text,
      })),
    },
  }),
];

export default function AiAutomationPage() {
  return (
    <PageTransition>
      <JsonLd data={jsonLd} />
      <AutomationHero />
      <AutomationServices />
      <AutomationIndustries />
      <MoreServicePages service="automation" />
      <AutomationPackages />
      <AutomationRules />
      <ServiceGuides service="automation" />
      <AutomationConsult />
    </PageTransition>
  );
}
