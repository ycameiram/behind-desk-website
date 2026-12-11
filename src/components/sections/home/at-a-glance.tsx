import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { IconBadge } from "@/components/ui/icon-badge";
import { SectionHeader } from "@/components/ui/section-header";
import { atAGlance } from "@/content/home";

/**
 * Slice H3 — At a glance: navy card first (spans two rows from lg), four
 * white cards, then the full-width "what happens next" strip. Cards stagger
 * in; the navy card's row arrows slide 4px right on hover/focus.
 */
export function AtAGlance() {
  return (
    <Container as="section" className="pt-16 pb-16 md:pt-28 md:pb-24">
      <SectionHeader
        eyebrow={atAGlance.eyebrow}
        heading={atAGlance.heading}
        intro={atAGlance.intro}
        className="mb-8 md:mb-11"
      />
      <Stagger className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <RevealItem className="lg:row-span-2">
          <div className="flex h-full flex-col gap-2 rounded-card-sm surface-navy p-[30px]">
            <div className="mb-2 text-xs font-semibold tracking-[0.14em] text-gold">
              {atAGlance.navyCard.eyebrow}
            </div>
            {atAGlance.navyCard.rows.map((row, i) => (
              <Link
                key={row.href}
                href={row.href}
                className={
                  "group/arrow flex items-center justify-between py-3.5 text-white no-underline" +
                  (i < atAGlance.navyCard.rows.length - 1 ? " border-b border-navy-line" : "")
                }
              >
                <span>
                  <span className="block font-serif text-[34px] font-medium">{row.title}</span>
                  <span className="text-sm text-on-navy-muted">{row.sub}</span>
                </span>
                <span aria-hidden="true" className="arrow-nudge-target text-[22px] text-gold">
                  →
                </span>
              </Link>
            ))}
          </div>
        </RevealItem>

        {atAGlance.cards.map((card) => (
          <RevealItem key={card.label}>
            <div className="flex h-full flex-col gap-3.5 rounded-card-sm border border-line bg-white p-[30px]">
              <IconBadge icon={card.icon} variant="tile-tint" />
              <div className="text-xs font-semibold tracking-[0.14em] text-gold-text">
                {card.label}
              </div>
              <p className="m-0 text-[17px] leading-[1.55] text-ink">{card.text}</p>
            </div>
          </RevealItem>
        ))}

        <RevealItem className="md:col-span-2 lg:col-span-3">
          <div className="flex flex-wrap items-center gap-x-[22px] gap-y-3 rounded-card-sm bg-paper px-7 py-[22px]">
            <span className="text-xs font-semibold tracking-[0.14em] text-gold-text">
              {atAGlance.strip.eyebrow}
            </span>
            <span className="text-[15px] font-semibold text-navy">
              {atAGlance.strip.steps.map((step, i) => (
                <span key={step}>
                  {i > 0 && (
                    <span aria-hidden="true" className="text-gold">
                      {" "}
                      →{" "}
                    </span>
                  )}
                  {step}
                </span>
              ))}
            </span>
            <a
              href={atAGlance.strip.link.href}
              className="ml-auto text-[15px] font-semibold text-navy underline underline-offset-4 hover:text-gold-text"
            >
              {atAGlance.strip.link.label}
            </a>
          </div>
        </RevealItem>
      </Stagger>
    </Container>
  );
}
