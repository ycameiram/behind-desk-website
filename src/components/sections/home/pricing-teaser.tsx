import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { ArrowLabel } from "@/components/ui/arrow-label";
import { Button } from "@/components/ui/button";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { pricingTeaser } from "@/content/home";

/**
 * Slice H8 — Pricing & responsibilities teaser: white pricing card (fee from
 * config, check items stagger) and navy responsibilities card.
 */
export function PricingTeaser() {
  const { left, right } = pricingTeaser;
  return (
    <Container as="section" className="pt-16 pb-16 md:pt-28 md:pb-24">
      <Reveal>
        <Eyebrow className="mb-4">{pricingTeaser.eyebrow}</Eyebrow>
        <h2 className="max-w-[760px] text-navy">{pricingTeaser.heading}</h2>
      </Reveal>
      <div className="mt-8 flex flex-wrap gap-5 md:mt-11">
        <Reveal className="flex min-w-0 flex-[1_1_440px]">
          <div className="flex flex-col gap-[18px] rounded-card border border-line bg-white p-6 md:p-9">
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-gold-text">
              <Icon icon={left.icon} size="md" weight="duotone" className="text-navy" />
              {left.eyebrow}
            </div>
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="price font-serif text-5xl leading-none font-semibold text-navy md:text-6xl">
                {left.amount}
              </span>
              <span className="text-base text-muted">{left.per}</span>
            </div>
            <Stagger as="ul" className="m-0 grid list-none grid-cols-1 gap-x-[18px] gap-y-2.5 p-0 text-[15px] text-ink min-[480px]:grid-cols-2">
              {left.checks.map((item) => (
                <RevealItem as="li" key={item} className="flex gap-2">
                  <Icon icon={CheckIcon} size="sm" weight="bold" className="mt-0.5 text-navy" />
                  {item}
                </RevealItem>
              ))}
            </Stagger>
            <p className="m-0 text-sm leading-[1.55] text-muted">{left.note}</p>
            <Button asChild className="group/arrow mt-auto h-auto min-h-[46px] w-full py-3 whitespace-normal">
              <Link href={left.cta.href}>
                <ArrowLabel label={left.cta.label} />
              </Link>
            </Button>
          </div>
        </Reveal>

        <Reveal className="flex min-w-0 flex-[1_1_440px]">
          <div className="flex w-full flex-col gap-[22px] rounded-card surface-navy p-6 md:p-9">
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-gold">
              <Icon icon={right.icon} size="md" weight="duotone" className="text-gold" />
              {right.eyebrow}
            </div>
            <div className="grid grid-cols-1 gap-6 min-[480px]:grid-cols-2">
              {right.columns.map((col) => (
                <div key={col.heading}>
                  <div className="border-b border-navy-line pb-2.5 text-base font-bold">
                    {col.heading}
                  </div>
                  <ul className="m-0 mt-3.5 flex list-none flex-col gap-2.5 p-0 text-[15px] text-on-navy-body">
                    {col.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Link
              href={right.link.href}
              className="group/arrow mt-auto text-[15px] font-semibold text-white underline underline-offset-4 hover:text-gold"
            >
              <ArrowLabel label={right.link.label} />
            </Link>
          </div>
        </Reveal>
      </div>
    </Container>
  );
}
