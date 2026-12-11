import { ContactFaq } from "@/components/sections/contact/faq";
import { ContactHero } from "@/components/sections/contact/hero";
import { MessageSection } from "@/components/sections/contact/message-section";
import { contactMeta } from "@/content/contact";
import { contactFaqItems } from "@/lib/contact/faq-items";
import { contactDescription, contactJsonLd } from "@/lib/seo/contact-seo";
import { JsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";

const dev = process.env.NODE_ENV !== "production";
const description = contactDescription(dev);

/** Canonical /contact: the ?topic= deep links all canonicalise here. */
export const generateMetadata = pageMetadata({
  title: contactMeta.title,
  description,
  path: "/contact",
});

/** ContactPage + BreadcrumbList + FAQPage (placeholder answers excluded). */
const jsonLd = contactJsonLd({ description, faqItems: contactFaqItems(dev) });

export default function ContactPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ContactHero />
      <MessageSection />
      <ContactFaq />
    </>
  );
}
