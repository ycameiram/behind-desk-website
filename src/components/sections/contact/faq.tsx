import { FaqSection } from "@/components/patterns/faq-section";
import { contactFaq } from "@/content/contact";

/** "Before you get in touch." on paper; the shared accordion, first item open. */
export function ContactFaq() {
  return (
    <FaqSection
      eyebrow={contactFaq.eyebrow}
      heading={contactFaq.heading}
      items={contactFaq.items}
    />
  );
}
