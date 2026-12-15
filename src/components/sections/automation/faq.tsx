import { FaqSection } from "@/components/patterns/faq-section";
import { automationFaq } from "@/content/automation";

/** P11 — Automation FAQ (#faq): the shared FAQ band. */
export function AutomationFaq() {
  return (
    <FaqSection
      eyebrow={automationFaq.eyebrow}
      heading={automationFaq.heading}
      emailLead={automationFaq.emailLead}
      items={automationFaq.items}
    />
  );
}
