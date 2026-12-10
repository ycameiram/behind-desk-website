import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { ArrowLabel } from "@/components/ui/arrow-label";
import { Button } from "@/components/ui/button";
import { IconBadge } from "@/components/ui/icon-badge";
import { SectionHeader } from "@/components/ui/section-header";
import { expertise } from "@/content/home";

/**
 * Slice H5 — Expertise. Desktop: eight link cards (icon tile scales 1.06 and
 * the card lifts on hover). Mobile (<768px): the chip strip from
 * Mobile.dc.html with the "See every role →" link.
 */
export function Expertise() {
  return (
    <Container as="section" className="pt-16 pb-16 md:pt-28 md:pb-26">
      <SectionHeader
        eyebrow={expertise.eyebrow}
        heading={
          <>
            <span className="md:hidden">{expertise.headingMobile}</span>
            <span className="max-md:hidden">{expertise.heading}</span>
          </>
        }
        aside={
          <Button asChild variant="secondary" size="sm" className="group/arrow max-md:hidden">
            <Link href={expertise.cta.href}>
              <ArrowLabel label={expertise.cta.label} />
            </Link>
          </Button>
        }
      />

      {/* Mobile: role chips (Mobile.dc.html). */}
      <div className="md:hidden">
        <ul className="mt-[22px] flex flex-wrap gap-2 text-sm font-medium text-ink">
          {expertise.cards.map((card) => (
            <li key={card.title} className="rounded-full border border-line-chip px-[13px] py-[9px]">
              {card.chip}
            </li>
          ))}
        </ul>
        <Link
          href={expertise.mobileCta.href}
          className="group/arrow mt-5 inline-block text-[15px] font-semibold text-navy underline underline-offset-4 hover:text-gold-text"
        >
          <ArrowLabel label={expertise.mobileCta.label} />
        </Link>
      </div>

      {/* Desktop: link cards. */}
      <Stagger className="mt-11 hidden gap-4 md:grid md:grid-cols-[repeat(auto-fit,minmax(270px,1fr))]">
        {expertise.cards.map((card) => (
          <RevealItem key={card.title} className="h-full">
            <Link
              href={expertise.cta.href}
              className="card-lift group flex h-full flex-col gap-3.5 rounded-card-sm border border-line bg-white p-[26px] text-ink no-underline"
            >
              <IconBadge
                icon={card.icon}
                variant="tile-navy"
                className="transition-transform duration-200 group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <span className="text-[17px] leading-[1.3] font-bold text-navy">{card.title}</span>
              <span className="text-sm leading-[1.55] text-muted">{card.roles}</span>
            </Link>
          </RevealItem>
        ))}
      </Stagger>

      <p className="mt-[18px] text-sm text-muted">{expertise.note}</p>
    </Container>
  );
}
