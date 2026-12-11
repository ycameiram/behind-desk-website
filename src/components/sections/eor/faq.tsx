import { FaqSection } from "@/components/patterns/faq-section";
import { eorFaq } from "@/content/eor";

/**
 * E11 — EOR FAQ (EOR.dc.html #faq): the shared FAQ band. The FAQPage
 * JSON-LD lives in page.tsx and excludes placeholder answers.
 */
export function EorFaq() {
  return (
    <FaqSection
      eyebrow={eorFaq.eyebrow}
      heading={eorFaq.heading}
      emailLead={eorFaq.emailLead}
      items={eorFaq.items}
    />
  );
}
