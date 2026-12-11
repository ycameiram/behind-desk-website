import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { IconCheckList } from "@/components/patterns/icon-check-list";
import { PageHero } from "@/components/patterns/page-hero";
import { eorHero } from "@/content/eor";

/**
 * E1 — EOR hero (EOR.dc.html): the shared PageHero with the photo and the
 * management-fee panel joined into one shape (rounded left / rounded right).
 * On mobile the image stacks above the panel.
 */
export function EorHero() {
  const { priceCard } = eorHero;
  return (
    <PageHero
      breadcrumb={[
        { label: eorHero.breadcrumb.home, href: "/" },
        { label: eorHero.breadcrumb.current },
      ]}
      eyebrow={eorHero.eyebrow}
      eyebrowIcon={eorHero.eyebrowIcon}
      heading={eorHero.heading}
      lead={eorHero.lead}
      primaryCta={eorHero.primaryCta}
      secondaryCta={eorHero.secondaryCta}
      mediaClassName="flex flex-col items-stretch md:flex-row md:items-end"
      media={
        <>
          <div className="image-reveal md:w-[52%]">
            <Image
              src={eorHero.image.src}
              alt={eorHero.image.alt}
              width={eorHero.image.width}
              height={eorHero.image.height}
              // LCP: preload in <head> and fetch ahead of other images (Next 16:
              // `priority` is deprecated and no longer raises fetch priority).
              preload
              fetchPriority="high"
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
            <IconCheckList
              items={priceCard.includes}
              className="border-t border-line-soft pt-3.5"
            />
            <div className="mt-auto rounded-panel bg-paper px-3.5 py-3 text-[13px] leading-[1.5] text-body">
              <strong className="text-navy">{priceCard.noteLabel}</strong> {priceCard.noteText}
            </div>
          </Reveal>
        </>
      }
    />
  );
}
