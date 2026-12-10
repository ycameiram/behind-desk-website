import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";

import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { eorHero } from "@/content/eor";

/**
 * E1 — EOR hero (EOR.dc.html): breadcrumb, numbered eyebrow, H1, lead, two
 * CTAs; right, the photo and the management-fee panel joined into one shape
 * (rounded left / rounded right). On mobile the image stacks above the panel.
 */
export function EorHero() {
  const { priceCard } = eorHero;
  return (
    <section className="border-b border-line-soft bg-paper">
      <Container className="flex flex-wrap items-center gap-10 pt-10 pb-14 md:gap-14 md:pt-14 md:pb-[88px]">
        <div className="min-w-0 flex-[1_1_520px]">
          <Stagger>
            <RevealItem as="div">
              <nav aria-label="Breadcrumb" className="text-sm text-muted">
                <Link href="/" className="text-muted no-underline hover:text-gold-text">
                  {eorHero.breadcrumb.home}
                </Link>
                <span aria-hidden="true" className="mx-2">
                  /
                </span>
                <span aria-current="page" className="font-semibold text-navy">
                  {eorHero.breadcrumb.current}
                </span>
              </nav>
            </RevealItem>
            <RevealItem as="p" className="mt-[30px] mb-[18px] inline-flex items-center gap-2.5 text-eyebrow text-gold-text uppercase">
              <Icon icon={eorHero.eyebrowIcon} size="md" weight="duotone" className="text-navy" />
              {eorHero.eyebrow}
            </RevealItem>
            <RevealItem as="div">
              <h1 className="text-balance text-navy">{eorHero.heading}</h1>
            </RevealItem>
            <RevealItem as="p" className="mt-6 max-w-[560px] text-[17px] leading-[1.6] text-pretty text-body md:text-lead">
              {eorHero.lead}
            </RevealItem>
            <RevealItem as="div" className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={eorHero.primaryCta.href}>{eorHero.primaryCta.label}</a>
              </Button>
              <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
                <a href={eorHero.secondaryCta.href}>{eorHero.secondaryCta.label}</a>
              </Button>
            </RevealItem>
          </Stagger>
        </div>

        <div className="flex min-w-0 flex-[1_1_460px] flex-col items-stretch md:flex-row md:items-end">
          <div className="image-reveal md:w-[52%]">
            <Image
              src={eorHero.image.src}
              alt={eorHero.image.alt}
              width={eorHero.image.width}
              height={eorHero.image.height}
              priority
              sizes="(min-width: 768px) 24vw, 100vw"
              className="block h-[280px] w-full rounded-t-card object-cover object-[50%_15%] md:h-[540px] md:rounded-[16px_0_0_16px]"
            />
          </div>
          <Reveal
            delay={0.25}
            className="flex flex-col gap-3.5 rounded-b-card bg-white px-[26px] py-[30px] shadow-panel md:w-[48%] md:self-stretch md:rounded-[0_16px_16px_0]"
          >
            <div className="text-xs font-semibold tracking-[0.14em] text-muted">
              {priceCard.label}
            </div>
            <div>
              <span className="price block font-serif text-[46px] leading-none font-semibold text-navy">
                {priceCard.amount}
              </span>
              <div className="mt-1.5 text-sm text-muted">{priceCard.per}</div>
            </div>
            <ul className="m-0 flex list-none flex-col gap-2.5 border-t border-line-soft p-0 pt-3.5 text-sm text-ink">
              {priceCard.includes.map((item) => (
                <li key={item} className="flex gap-2">
                  <Icon icon={CheckIcon} size="sm" weight="bold" className="mt-px flex-none text-navy" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-auto rounded-panel bg-paper px-3.5 py-3 text-[13px] leading-[1.5] text-body">
              <strong className="text-navy">{priceCard.noteLabel}</strong> {priceCard.noteText}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
