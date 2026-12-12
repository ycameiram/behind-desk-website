import { ContactFaq } from "@/components/sections/contact/faq";
import { ContactHero } from "@/components/sections/contact/hero";
import { MessageSection } from "@/components/sections/contact/message-section";
import { contactFaq, contactMeta } from "@/content/contact";
import { contactJsonLd } from "@/lib/seo/contact-seo";
import { JsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";

const { description } = contactMeta;

/** Canonical /contact: the ?topic= deep links all canonicalise here. */
export const generateMetadata = pageMetadata({
  title: contactMeta.title,
  description,
  path: "/contact",
});

/** ContactPage + BreadcrumbList + FAQPage. */
const jsonLd = contactJsonLd({ description, faqItems: contactFaq.items });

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
