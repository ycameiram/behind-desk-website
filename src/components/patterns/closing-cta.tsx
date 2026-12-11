import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import type { Route } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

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
  /**
   * navy (EOR/Talent/About), dark: navy-deep with the gold dot grid
   * (Automation), or light: white with a top rule, navy buttons (Insights).
   */
  tone?: "navy" | "dark" | "light";
  /** Optional gold icon eyebrow above the heading (Automation "START SMALL"). */
  eyebrow?: { label: string; icon: PhosphorIcon };
};

/**
 * Closing CTA band: navy (or navy-deep with dot grid), gold primary button,
 * outline secondary link to another route or anchor.
 */
export function ClosingCta({
  heading,
  lead,
  primaryCta,
  secondaryCta,
  headingId,
  tone = "navy",
  eyebrow,
}: ClosingCtaProps) {
  const dark = tone === "dark";
  const light = tone === "light";
  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        light
          ? "border-t border-line-soft bg-white"
          : "text-white [--focus-ring:var(--color-gold)]",
        dark && "bg-navy-deep dot-grid",
        tone === "navy" && "bg-navy",
      )}
    >
      <Container
        className={cn(
          "flex flex-wrap items-center justify-between",
          light ? "gap-6 py-14 md:py-[72px]" : "gap-8 py-16",
          dark && "md:py-24",
          tone === "navy" && "md:py-[88px]",
        )}
      >
        <Stagger className="min-w-0 flex-[1_1_560px]">
          {eyebrow && (
            <RevealItem
              as="p"
              className="mt-0 mb-4 inline-flex items-center gap-2.5 text-eyebrow text-gold uppercase"
            >
              <Icon icon={eyebrow.icon} size="md" weight="duotone" />
              {eyebrow.label}
            </RevealItem>
          )}
          <RevealItem as="div">
            <h2
              id={headingId}
              className={cn(
                "text-balance",
                light ? "text-[28px] leading-[1.15] text-navy md:text-[34px]" : "text-white",
                dark && "md:text-[50px] md:leading-[1.06] md:tracking-[-0.015em]",
                tone === "navy" && "md:text-[46px]",
              )}
            >
              {heading}
            </h2>
          </RevealItem>
          <RevealItem
            as="p"
            className={
              light
                ? "mt-2.5 mb-0 text-base leading-[1.6] text-body"
                : "mt-4 mb-0 text-lg leading-[1.6] text-on-navy-body"
            }
          >
            {lead}
          </RevealItem>
        </Stagger>
        <Stagger className="flex flex-wrap gap-3">
          <RevealItem as="div" className="max-sm:w-full">
            <Button
              asChild
              variant={light ? "primary" : "gold"}
              size="lg"
              className="max-sm:w-full"
            >
              <a href={primaryCta.href}>{primaryCta.label}</a>
            </Button>
          </RevealItem>
          <RevealItem as="div" className="max-sm:w-full">
            <Button
              asChild
              variant={light ? "secondary" : "onNavyOutline"}
              size="lg"
              className="max-sm:w-full"
            >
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
