import { FaqSection } from "@/components/patterns/faq-section";
import { contactFaq } from "@/content/contact";
import { contactFaqItems } from "@/lib/contact/faq-items";

const dev = process.env.NODE_ENV !== "production";

/** "Before you get in touch." on paper; the shared accordion, first item open. */
export function ContactFaq() {
  return (
    <FaqSection
      eyebrow={contactFaq.eyebrow}
      heading={contactFaq.heading}
      items={contactFaqItems(dev)}
    />
  );
}
