import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { eorClosingCta } from "@/content/eor";

/**
 * E12 — closing CTA (EOR.dc.html): navy band, gold discovery-call button,
 * outline link across to Talent Solutions.
 */
export function EorClosingCta() {
  return (
    <section
      aria-labelledby="eor-cta-heading"
      className="bg-navy text-white [--focus-ring:var(--color-gold)]"
    >
      <Container className="flex flex-wrap items-center justify-between gap-8 py-16 md:py-[88px]">
        <Stagger className="min-w-0 flex-[1_1_560px]">
          <RevealItem as="div">
            <h2 id="eor-cta-heading" className="text-balance text-white md:text-[46px]">
              {eorClosingCta.heading}
            </h2>
          </RevealItem>
          <RevealItem as="p" className="mt-4 mb-0 text-lg leading-[1.6] text-on-navy-body">
            {eorClosingCta.lead}
          </RevealItem>
        </Stagger>
        <Stagger className="flex flex-wrap gap-3">
          <RevealItem as="div" className="max-sm:w-full">
            <Button asChild variant="gold" size="lg" className="max-sm:w-full">
              <a href={eorClosingCta.primaryCta.href}>{eorClosingCta.primaryCta.label}</a>
            </Button>
          </RevealItem>
          <RevealItem as="div" className="max-sm:w-full">
            <Button asChild variant="onNavyOutline" size="lg" className="max-sm:w-full">
              <Link href={eorClosingCta.secondaryCta.href}>{eorClosingCta.secondaryCta.label}</Link>
            </Button>
          </RevealItem>
        </Stagger>
      </Container>
    </section>
  );
}
