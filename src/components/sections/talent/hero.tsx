import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { IconCheckList } from "@/components/patterns/icon-check-list";
import { PageHero } from "@/components/patterns/page-hero";
import { talentHero } from "@/content/talent";

/**
 * T1 — Talent hero (Talent.dc.html): the shared PageHero with the photo
 * (asymmetric 160px corner) and the navy "EVERY CANDIDATE IS" card
 * overlapping its bottom-left corner. On mobile the card sits below the
 * image, never over faces.
 */
export function TalentHero() {
  const { candidateCard } = talentHero;
  return (
    <PageHero
      breadcrumb={[
        { label: talentHero.breadcrumb.home, href: "/" },
        { label: talentHero.breadcrumb.current },
      ]}
      eyebrow={talentHero.eyebrow}
      eyebrowIcon={talentHero.eyebrowIcon}
      heading={talentHero.heading}
      lead={talentHero.lead}
      primaryCta={talentHero.primaryCta}
      secondaryCta={talentHero.secondaryCta}
      mediaClassName="relative md:pb-9 md:pl-9"
      media={
        <>
          <div className="image-reveal">
            <Image
              src={talentHero.image.src}
              alt={talentHero.image.alt}
              width={talentHero.image.width}
              height={talentHero.image.height}
              // LCP: preload in <head> and fetch ahead of other images (Next 16:
              // `priority` is deprecated and no longer raises fetch priority).
              preload
              fetchPriority="high"
              sizes="(min-width: 768px) 46vw, 100vw"
              className="block h-[320px] w-full rounded-card object-cover object-[50%_25%] md:h-[520px] md:rounded-[16px_160px_16px_16px]"
            />
          </div>
          <Reveal
            delay={0.25}
            className="mt-4 rounded-card-sm bg-navy px-6 py-[22px] text-white shadow-card-overlay md:absolute md:bottom-0 md:left-0 md:mt-0 md:w-[280px]"
          >
            <div className="text-xs font-semibold tracking-[0.14em] text-gold">
              {candidateCard.label}
            </div>
            <IconCheckList items={candidateCard.items} tone="navy" className="mt-3.5" />
          </Reveal>
        </>
      }
    />
  );
}
