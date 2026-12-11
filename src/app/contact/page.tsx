import { ContactFaq } from "@/components/sections/contact/faq";
import { ContactHero } from "@/components/sections/contact/hero";
import { MessageSection } from "@/components/sections/contact/message-section";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const generateMetadata = pageMetadata({
  title: "Contact",
  description: "Contact BehindDesk Global or book a 30-minute consultation.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <MessageSection />
      <ContactFaq />
    </>
  );
}
