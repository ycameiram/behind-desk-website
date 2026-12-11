import { FaqSection } from "@/components/patterns/faq-section";
import { talentFaq } from "@/content/talent";

/**
 * T9 — Talent FAQ (Talent.dc.html #faq): the shared FAQ band. The FAQPage
 * JSON-LD lives in page.tsx and excludes placeholder answers.
 */
export function TalentFaq() {
  return (
    <FaqSection
      eyebrow={talentFaq.eyebrow}
      heading={talentFaq.heading}
      emailLead={talentFaq.emailLead}
      items={talentFaq.items}
    />
  );
}
