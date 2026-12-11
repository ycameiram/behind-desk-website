import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FaqAccordion } from "@/components/sections/shared/faq-accordion";
import { faq } from "@/content/home";

/**
 * Slice H10 — FAQ with FAQPage JSON-LD. Fee amounts in the copy come from
 * config (via content/home.ts).
 */
export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <Container as="section" className="section-y flex flex-wrap gap-x-14 gap-y-10">
      <script
        type="application/ld+json"
        // JSON-LD from static content; `<` escaped to stay inside the tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Reveal className="min-w-0 max-w-[400px] flex-[1_1_320px]">
        <Eyebrow className="mb-4">{faq.eyebrow}</Eyebrow>
        <h2 className="text-[34px] text-navy md:text-[44px]">{faq.heading}</h2>
        <p className="mt-[18px] text-base leading-[1.6] text-body">
          {faq.asideBefore}
          <a href={`mailto:${faq.email}`} className="text-navy underline underline-offset-2 hover:text-gold-text">
            {faq.email}
          </a>

          {faq.asideAfter}
        </p>
      </Reveal>
      <Reveal className="min-w-0 flex-[999_1_560px]">
        <FaqAccordion items={[...faq.items]} />
      </Reveal>
    </Container>
  );
}
