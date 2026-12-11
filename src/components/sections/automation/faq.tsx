import { FaqSection } from "@/components/patterns/faq-section";
import { automationFaq } from "@/content/automation";
import { stripPlaceholders } from "@/lib/placeholders";

/**
 * P11 — Automation FAQ (#faq): the shared FAQ band. Bracketed notes
 * ("[Security details to confirm.]") show in development only; in
 * production the answer renders without them. Those items are also left
 * out of the FAQPage JSON-LD (page.tsx).
 */
export function AutomationFaq() {
  const dev = process.env.NODE_ENV !== "production";
  return (
    <FaqSection
      eyebrow={automationFaq.eyebrow}
      heading={automationFaq.heading}
      emailLead={automationFaq.emailLead}
      items={automationFaq.items.map((item) => ({
        question: item.question,
        answer: stripPlaceholders(item.answer, dev),
      }))}
    />
  );
}
