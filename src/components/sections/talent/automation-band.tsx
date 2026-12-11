import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLabel } from "@/components/ui/arrow-label";
import { Icon } from "@/components/ui/icon";
import { talentAutomation } from "@/content/talent";

/**
 * T8 — Automation band (Talent.dc.html): navy rounded panel, photo left
 * (zooms 1.03 inside its frame on hover), copy and the AI & Automation
 * link right.
 */
export function TalentAutomationBand() {
  return (
    <section aria-labelledby="automation-heading">
      <Container className="pb-16 md:pb-26">
        <Reveal className="group flex flex-wrap overflow-hidden rounded-[20px] bg-navy text-white [--focus-ring:var(--color-gold)]">
          <div className="min-w-0 flex-[1_1_380px] overflow-hidden">
            <Image
              src={talentAutomation.image.src}
              alt={talentAutomation.image.alt}
              width={2048}
              height={1365}
              sizes="(min-width: 768px) 46vw, 100vw"
              className="block h-[240px] w-full object-cover object-[50%_35%] transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 md:h-full md:min-h-[360px]"
            />
          </div>
          <div className="flex min-w-0 flex-[1_1_480px] flex-col justify-center gap-4 p-7 md:p-12">
            <p className="m-0 inline-flex items-center gap-2.5 text-eyebrow text-gold uppercase">
              <Icon icon={talentAutomation.eyebrowIcon} size="md" weight="duotone" />
              {talentAutomation.eyebrow}
            </p>
            <h2 id="automation-heading" className="m-0 text-[28px] leading-[1.12] text-white md:text-4xl">
              {talentAutomation.heading}
            </h2>
            <p className="m-0 text-base leading-[1.6] text-on-navy-body">{talentAutomation.text}</p>
            <Link
              href={talentAutomation.link.href}
              className="group/arrow text-[15px] font-semibold text-white underline underline-offset-4"
            >
              <ArrowLabel label={talentAutomation.link.label} />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
