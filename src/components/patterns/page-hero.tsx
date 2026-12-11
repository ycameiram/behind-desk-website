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
  heading: string;
  lead: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
  /** Right column: image + overlay/panel, page-specific. */
  media: ReactNode;
  /** Layout classes for the media column (flex direction, alignment). */
  mediaClassName?: string;
  /** paper (EOR/Talent, bordered) or white (About). */
  tone?: "paper" | "white";
};

/**
 * Service-page hero (EOR/Talent): paper band with breadcrumb, numbered
 * eyebrow with duotone icon, H1, lead and two CTAs staggering in on the
 * left; a page-specific media composition on the right.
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
}: PageHeroProps) {
  return (
    <section className={tone === "white" ? "bg-white" : "border-b border-line-soft bg-paper"}>
      <Container className="flex flex-wrap items-center gap-10 pt-10 pb-14 md:gap-14 md:pt-14 md:pb-[88px]">
        <div className="min-w-0 flex-[1_1_520px]">
          <Stagger>
            <RevealItem as="div">
              <Breadcrumb items={breadcrumb} />
            </RevealItem>
            <RevealItem
              as="p"
              className="mt-[30px] mb-[18px] inline-flex items-center gap-2.5 text-eyebrow text-gold-text uppercase"
            >
              {eyebrowIcon ? (
                <Icon icon={eyebrowIcon} size="md" weight="duotone" className="text-navy" />
              ) : (
                <span aria-hidden="true" className="h-px w-7 bg-gold" />
              )}
              {eyebrow}
            </RevealItem>
            <RevealItem as="div">
              <h1 className="text-balance text-navy">{heading}</h1>
            </RevealItem>
            <RevealItem
              as="p"
              className="mt-6 max-w-[560px] text-[17px] leading-[1.6] text-pretty text-body md:text-lead"
            >
              {lead}
            </RevealItem>
            <RevealItem as="div" className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={primaryCta.href}>{primaryCta.label}</a>
              </Button>
              {secondaryCta && (
                <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
                  <a href={secondaryCta.href}>{secondaryCta.label}</a>
                </Button>
              )}
            </RevealItem>
          </Stagger>
        </div>
        <div className={cn("min-w-0 flex-[1_1_460px]", mediaClassName)}>{media}</div>
      </Container>
    </section>
  );
}
