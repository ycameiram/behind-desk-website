import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { ArrowLabel } from "@/components/ui/arrow-label";
import { Icon } from "@/components/ui/icon";
import { IconBadge } from "@/components/ui/icon-badge";
import { SectionHeader } from "@/components/ui/section-header";
import { talentModels } from "@/content/talent";

/**
 * T3 — Engagement models (Talent.dc.html #models): four lift cards with a
 * serif hours line and a Best for / Billing / Direction definition list
 * pinned to an equal-height bottom; below, the paper strip across to the
 * Employer of Record page.
 */
export function TalentModels() {
  const { metaLabels } = talentModels;
  return (
    <section id="models" aria-labelledby="models-heading" className="scroll-mt-28">
      <Container className="section-y">
        <SectionHeader
          eyebrow={talentModels.eyebrow}
          heading={talentModels.heading}
          headingId="models-heading"
          intro={talentModels.intro}
          introClassName="text-base"
        />
        <Stagger
          as="ul"
          className="m-0 mt-11 grid list-none grid-cols-[repeat(auto-fit,minmax(min(265px,100%),1fr))] gap-4 p-0"
        >
          {talentModels.cards.map((card) => (
            <RevealItem key={card.name} as="li" className="h-full">
              <div className="card-lift flex h-full flex-col gap-3.5 rounded-card border border-line bg-white p-7">
                <IconBadge icon={card.icon} variant="tile-navy" />
                <h3 className="m-0 font-serif text-[26px] font-medium text-navy">{card.name}</h3>
                <div className="font-serif text-lg font-semibold text-gold-text">{card.hours}</div>
                <p className="m-0 text-[15px] leading-[1.55] text-body">{card.text}</p>
                <dl className="m-0 mt-auto grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 border-t border-line-soft pt-4 text-sm">
                  <dt className="text-muted">{metaLabels.best}</dt>
                  <dd className="m-0 font-semibold text-navy">{card.best}</dd>
                  <dt className="text-muted">{metaLabels.billing}</dt>
                  <dd className="m-0 font-semibold text-navy">{card.billing}</dd>
                  <dt className="text-muted">{metaLabels.direction}</dt>
                  <dd className="m-0 font-semibold text-navy">{card.direction}</dd>
                </dl>
              </div>
            </RevealItem>
          ))}
        </Stagger>
        <Reveal className="mt-5 flex flex-wrap items-center justify-between gap-3.5 rounded-card-sm bg-paper px-[26px] py-5">
          <span className="flex items-center gap-3 text-[15px] text-body">
            <Icon icon={talentModels.eorStrip.icon} size="lg" weight="duotone" className="text-navy" />
            {talentModels.eorStrip.text}
          </span>
          <Link
            href={talentModels.eorStrip.link.href}
            className="group/arrow text-[15px] font-semibold text-navy underline underline-offset-4 hover:text-gold-text"
          >
            <ArrowLabel label={talentModels.eorStrip.link.label} />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
