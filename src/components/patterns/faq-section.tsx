import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/reveal";
import { FaqAccordion } from "@/components/sections/shared/faq-accordion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { siteConfig } from "@/config/site";

type FaqSectionProps = {
  id?: string;
  eyebrow: string;
  heading: string;
  /** Text before the mailto link, e.g. "Something we have not covered? Email ". */
  emailLead: string;
  items: readonly { question: string; answer: string }[];
};

/**
 * FAQ band on paper (EOR/Talent): eyebrow + heading + email lead on the
 * left, the shared accordion on the right. FAQPage JSON-LD lives with the
 * page (see lib/seo/faq-jsonld.ts), not here.
 */
export function FaqSection({ id = "faq", eyebrow, heading, emailLead, items }: FaqSectionProps) {
  return (
    <section id={id} aria-labelledby="faq-heading" className="scroll-mt-28 bg-paper">
      <Container className="section-y flex flex-wrap gap-x-14 gap-y-10">
        <Reveal className="min-w-0 max-w-[400px] flex-[1_1_320px]">
          <Eyebrow className="mb-4">{eyebrow}</Eyebrow>
          <h2 id="faq-heading" className="text-[34px] text-navy md:text-[44px]">
            {heading}
          </h2>
          <p className="mt-[18px] text-base leading-[1.6] text-body">
            {emailLead}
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
          <FaqAccordion items={[...items]} />
        </Reveal>
      </Container>
    </section>
  );
}
