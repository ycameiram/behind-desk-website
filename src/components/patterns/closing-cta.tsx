import type { Route } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

type SecondaryCta = { label: string; href: Route } | { label: string; externalHref: string };

type ClosingCtaProps = {
  heading: string;
  lead: string;
  /** External or anchor href (Calendly): rendered as a plain <a>. */
  primaryCta: { label: string; href: string };
  /** Internal route (Link) or external/mailto href (plain <a>). */
  secondaryCta: SecondaryCta;
  /** Unique heading id per page for aria-labelledby. */
  headingId: string;
};

/**
 * Closing CTA band (EOR/Talent): navy, gold primary button, outline
 * secondary link to another route.
 */
export function ClosingCta({
  heading,
  lead,
  primaryCta,
  secondaryCta,
  headingId,
}: ClosingCtaProps) {
  return (
    <section
      aria-labelledby={headingId}
      className="bg-navy text-white [--focus-ring:var(--color-gold)]"
    >
      <Container className="flex flex-wrap items-center justify-between gap-8 py-16 md:py-[88px]">
        <Stagger className="min-w-0 flex-[1_1_560px]">
          <RevealItem as="div">
            <h2 id={headingId} className="text-balance text-white md:text-[46px]">
              {heading}
            </h2>
          </RevealItem>
          <RevealItem as="p" className="mt-4 mb-0 text-lg leading-[1.6] text-on-navy-body">
            {lead}
          </RevealItem>
        </Stagger>
        <Stagger className="flex flex-wrap gap-3">
          <RevealItem as="div" className="max-sm:w-full">
            <Button asChild variant="gold" size="lg" className="max-sm:w-full">
              <a href={primaryCta.href}>{primaryCta.label}</a>
            </Button>
          </RevealItem>
          <RevealItem as="div" className="max-sm:w-full">
            <Button asChild variant="onNavyOutline" size="lg" className="max-sm:w-full">
              {"externalHref" in secondaryCta ? (
                <a href={secondaryCta.externalHref}>{secondaryCta.label}</a>
              ) : (
                <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
              )}
            </Button>
          </RevealItem>
        </Stagger>
      </Container>
    </section>
  );
}
