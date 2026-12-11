import { AutomationCapabilities } from "@/components/sections/automation/capabilities";
import { AutomationFinder } from "@/components/sections/automation/finder/finder";
import { AutomationHero } from "@/components/sections/automation/hero";
import { AutomationOutcomes } from "@/components/sections/automation/outcomes";
import { AutomationProcess } from "@/components/sections/automation/process/process";
import { AutomationSubNav } from "@/components/sections/automation/sub-nav";
import { AutomationUseCases } from "@/components/sections/automation/use-cases";
import { automationMeta } from "@/content/automation";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: automationMeta.title,
  description: automationMeta.description,
  path: automationMeta.path,
});

export default function AiAutomationPage() {
  return (
    <>
      <AutomationHero />
      <AutomationSubNav />
      <AutomationOutcomes />
      <AutomationCapabilities />
      <AutomationFinder />
      <AutomationUseCases />
      <AutomationProcess />
    </>
  );
}
