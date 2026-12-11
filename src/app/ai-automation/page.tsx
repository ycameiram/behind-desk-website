import { AutomationHero } from "@/components/sections/automation/hero";
import { AutomationSubNav } from "@/components/sections/automation/sub-nav";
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
    </>
  );
}
