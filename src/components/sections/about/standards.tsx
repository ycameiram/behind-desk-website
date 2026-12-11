import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/reveal";
import { IconCheckList } from "@/components/patterns/icon-check-list";
import { Eyebrow } from "@/components/ui/eyebrow";
import { aboutStandards } from "@/content/about";

/**
 * A6 — Our standards (About.dc.html #standards): heading block beside
 * the five commitments (the shared check list, detailed variant).
 */
export function AboutStandards() {
  return (
    <section id={aboutStandards.id} className="section-y">
      <Container className="flex flex-wrap items-start gap-x-14 gap-y-10">
        <Reveal className="max-w-[440px] min-w-0 flex-[1_1_360px]">
          <Eyebrow className="mb-4">{aboutStandards.eyebrow}</Eyebrow>
          <h2 className="text-balance text-navy md:text-[44px]">{aboutStandards.heading}</h2>
          <p className="mt-5 mb-0 text-[17px] leading-[1.6] text-pretty text-body">
            {aboutStandards.intro}
          </p>
        </Reveal>
        <IconCheckList
          variant="detailed"
          items={aboutStandards.items}
          icon={aboutStandards.icon}
          className="min-w-0 flex-[999_1_560px]"
        />
      </Container>
    </section>
  );
}
