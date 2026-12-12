import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import type { CSSProperties, ReactNode } from "react";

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
  /** Optional: without it the H1 follows the breadcrumb directly (About). */
  eyebrow?: string;
  /** Without an icon the eyebrow carries the 28px gold rule instead. */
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

type ItemProps = {
  /** CSS rise (navy tone) instead of the JS reveal. */
  css: boolean;
  index: number;
  as?: "div" | "p";
  className?: string;
  children: ReactNode;
};

/**
 * One staggered hero row. Navy tone: a plain element with the CSS-only
 * `hero-rise` (paints at first paint, so a text LCP never waits for
 * hydration). Other tones: the shared JS RevealItem, unchanged.
 */
function Item({ css, index, as = "div", className, children }: ItemProps) {
  if (!css) {
    return (
      <RevealItem as={as} className={className}>
        {children}
      </RevealItem>
    );
  }
  const Tag = as;
  const style = { "--rise-delay": `${index * 0.06}s` } as CSSProperties;
  return (
    <Tag className={`hero-rise ${className ?? ""}`} style={style}>
      {children}
    </Tag>
  );
}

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
  const Rows = navy ? "div" : Stagger;
  return (
    <section className={surface[tone]}>
      <Container className="flex flex-wrap items-center gap-10 pt-10 pb-14 md:gap-14 md:pt-14 md:pb-[88px]">
        <div className="min-w-0 flex-[1_1_520px]">
          <Rows>
            <Item css={navy} index={0} as="div">
              <Breadcrumb items={breadcrumb} tone={navy ? "navy" : "light"} />
            </Item>
            {eyebrow && (
              <Item
                css={navy}
                index={1}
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
              </Item>
            )}
            <Item css={navy} index={2} as="div" className={eyebrow ? undefined : "mt-[30px]"}>
              <h1 className={cn("text-balance", navy ? "text-white" : "text-navy")}>{heading}</h1>
            </Item>
            <Item
              css={navy}
              index={3}
              as="p"
              className={cn(
                "mt-6 max-w-[560px] text-[17px] leading-[1.6] text-pretty md:text-lead",
                navy ? "text-on-navy-body" : "text-body",
              )}
            >
              {lead}
            </Item>
            <Item css={navy} index={4} as="div" className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                variant={navy ? "gold" : "primary"}
                size="lg"
                className="w-full sm:w-auto"
              >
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
            </Item>
            {belowCtas && (
              <Item css={navy} index={5} as="div">
                {belowCtas}
              </Item>
            )}
          </Rows>
        </div>
        <div className={cn("min-w-0 flex-[1_1_460px]", mediaClassName)}>{media}</div>
      </Container>
      {footer}
    </section>
  );
}
