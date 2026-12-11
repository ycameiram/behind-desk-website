import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { aboutStandards } from "@/content/about";

import { StandardsList } from "./standards-list";

/**
 * A6 — Our standards (About.dc.html #standards): heading block beside
 * the five commitments list.
 */
export function AboutStandards() {
  return (
    <section id={aboutStandards.id} className="section-y">
      <Container className="flex flex-wrap items-start gap-x-14 gap-y-10">
        <Reveal className="min-w-0 max-w-[440px] flex-[1_1_360px]">
          <Eyebrow className="mb-4">{aboutStandards.eyebrow}</Eyebrow>
          <h2 className="text-balance text-navy md:text-[44px]">{aboutStandards.heading}</h2>
          <p className="mt-5 mb-0 text-[17px] leading-[1.6] text-pretty text-body">
            {aboutStandards.intro}
          </p>
        </Reveal>
        <StandardsList />
      </Container>
    </section>
  );
}
