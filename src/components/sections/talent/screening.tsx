import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/reveal";
import { ScreeningTimeline } from "@/components/sections/talent/screening-timeline";
import { Eyebrow } from "@/components/ui/eyebrow";
import { talentScreening } from "@/content/talent";

/**
 * T5 — How we select (Talent.dc.html #screening): heading, lead and photo
 * on the left, the four-check timeline on the right.
 */
export function TalentScreening() {
  return (
    <section id="screening" aria-labelledby="screening-heading" className="scroll-mt-28">
      <Container className="section-y flex flex-wrap items-center gap-x-14 gap-y-10">
        <Reveal className="min-w-0 flex-[1_1_400px]">
          <Eyebrow className="mb-4">{talentScreening.eyebrow}</Eyebrow>
          <h2 id="screening-heading" className="text-balance">
            {talentScreening.heading}
          </h2>
          <p className="mt-5 mb-0 text-[17px] leading-[1.6] text-body">{talentScreening.lead}</p>
          <Image
            src={talentScreening.image.src}
            alt={talentScreening.image.alt}
            width={1546}
            height={2048}
            sizes="(min-width: 768px) 46vw, 100vw"
            className="mt-8 block h-[300px] w-full rounded-card object-cover object-[50%_25%]"
          />
        </Reveal>
        <ScreeningTimeline />
      </Container>
    </section>
  );
}
