import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";

import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type Cta = {
  label: string;
  href: string;
};

type PageHeroProps = {
  breadcrumb: readonly BreadcrumbItem[];
  eyebrow: string;
  /** Without an icon the eyebrow carries the 28px gold rule instead (About). */
  eyebrowIcon?: PhosphorIcon;
  /** Plain text, or inline markup for a highlighted word (Automation). */
  heading: ReactNode;
  lead: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
  /** Right column: image + overlay/panel, page-specific. */
  media: ReactNode;
  /** Layout classes for the media column (flex direction, alignment). */
  mediaClassName?: string;
  /** paper (EOR/Talent, bordered), white (About) or navy (Automation: navy-deep + gold dot grid). */
  tone?: "paper" | "white" | "navy";
  /** Extra row under the CTAs, staggering in with them (Automation proof chips). */
  belowCtas?: ReactNode;
  /** Full-width band inside the hero, under the columns (Automation tool marquee). */
  footer?: ReactNode;
};

const surface = {
  paper: "border-b border-line-soft bg-paper",
  white: "bg-white",
  navy: "dot-grid bg-navy-deep text-white [--focus-ring:var(--color-gold)]",
} as const;

/**
 * Service-page hero: breadcrumb, numbered eyebrow with duotone icon, H1,
 * lead and two CTAs staggering in on the left; a page-specific media
 * composition on the right. The navy tone swaps to on-navy colours, a gold
 * primary and an outline secondary button.
 */
export function PageHero({
  breadcrumb,
  eyebrow,
  eyebrowIcon,
  heading,
  lead,
  primaryCta,
  secondaryCta,
  media,
  mediaClassName,
  tone = "paper",
  belowCtas,
  footer,
}: PageHeroProps) {
  const navy = tone === "navy";
  return (
    <section className={surface[tone]}>
      <Container className="flex flex-wrap items-center gap-10 pt-10 pb-14 md:gap-14 md:pt-14 md:pb-[88px]">
        <div className="min-w-0 flex-[1_1_520px]">
          <Stagger>
            <RevealItem as="div">
              <Breadcrumb items={breadcrumb} tone={navy ? "navy" : "light"} />
            </RevealItem>
            <RevealItem
              as="p"
              // Plain concatenation: cn() would merge text-eyebrow (size) away as a colour.
              className={`mt-[30px] mb-[18px] inline-flex items-center gap-2.5 text-eyebrow uppercase ${navy ? "text-gold" : "text-gold-text"}`}
            >
              {eyebrowIcon ? (
                <Icon
                  icon={eyebrowIcon}
                  size="md"
                  weight="duotone"
                  className={navy ? "text-gold" : "text-navy"}
                />
              ) : (
                <span aria-hidden="true" className="h-px w-7 bg-gold" />
              )}
              {eyebrow}
            </RevealItem>
            <RevealItem as="div">
              <h1 className={cn("text-balance", navy ? "text-white" : "text-navy")}>{heading}</h1>
            </RevealItem>
            <RevealItem
              as="p"
              className={cn(
                "mt-6 max-w-[560px] text-[17px] leading-[1.6] text-pretty md:text-lead",
                navy ? "text-on-navy-body" : "text-body",
              )}
            >
              {lead}
            </RevealItem>
            <RevealItem as="div" className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant={navy ? "gold" : "primary"} size="lg" className="w-full sm:w-auto">
                <a href={primaryCta.href}>{primaryCta.label}</a>
              </Button>
              {secondaryCta && (
                <Button
                  asChild
                  variant={navy ? "onNavyOutline" : "secondary"}
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <a href={secondaryCta.href}>{secondaryCta.label}</a>
                </Button>
              )}
            </RevealItem>
            {belowCtas && <RevealItem as="div">{belowCtas}</RevealItem>}
          </Stagger>
        </div>
        <div className={cn("min-w-0 flex-[1_1_460px]", mediaClassName)}>{media}</div>
      </Container>
      {footer}
    </section>
  );
}
