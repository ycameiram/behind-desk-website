import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/reveal";
import { FaqAccordion } from "@/components/sections/shared/faq-accordion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { siteConfig } from "@/config/site";
import { eorFaq } from "@/content/eor";

/**
 * E11 — EOR FAQ (EOR.dc.html #faq): the shared accordion on paper. The
 * FAQPage JSON-LD lives in page.tsx and excludes placeholder answers.
 */
export function EorFaq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-28 bg-paper">
      <Container className="section-y flex flex-wrap gap-x-14 gap-y-10">
        <Reveal className="min-w-0 max-w-[400px] flex-[1_1_320px]">
          <Eyebrow className="mb-4">{eorFaq.eyebrow}</Eyebrow>
          <h2 id="faq-heading" className="text-[34px] text-navy md:text-[44px]">
            {eorFaq.heading}
          </h2>
          <p className="mt-[18px] text-base leading-[1.6] text-body">
            {eorFaq.emailLead}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-navy underline underline-offset-2 hover:text-gold-text"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </Reveal>
        <Reveal className="min-w-0 flex-[999_1_560px]">
          <FaqAccordion items={[...eorFaq.items]} />
        </Reveal>
      </Container>
    </section>
  );
}
