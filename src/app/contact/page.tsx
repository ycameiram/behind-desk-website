import { Reveal } from "@/components/motion/reveal";
import { PageTransition } from "@/components/motion/page-transition";
import { RuledSteps } from "@/components/patterns/ruled-steps";
import { Section } from "@/components/patterns/section";
import { ContactHero } from "@/components/sections/contact/hero";
import { contactMeta, contactNext } from "@/content/contact";
import { contactJsonLd } from "@/lib/seo/contact-seo";
import { JsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";

/** Canonical /contact: the ?topic= deep links all canonicalise here. */
export const generateMetadata = pageMetadata({
  title: contactMeta.title,
  description: contactMeta.description,
  path: "/contact",
});

const jsonLd = contactJsonLd({ description: contactMeta.description });

export default function ContactPage() {
  return (
    <PageTransition>
      <JsonLd data={jsonLd} />
      <ContactHero />
      <Section tone="navy" labelledBy="next-heading">
        <Reveal>
          <h2 id="next-heading">{contactNext.heading}</h2>
        </Reveal>
        <RuledSteps steps={contactNext.steps} className="mt-11" />
      </Section>
    </PageTransition>
  );
}
