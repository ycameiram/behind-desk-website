import Image from "next/image";

import { Section } from "@/components/patterns/section";
import { AboutLabel } from "@/components/sections/about/label";
import { aboutOutcomes, aboutStory } from "@/content/about";

/** Who we are, beside the team; then the outcomes statement on paper. */
export function AboutStory() {
  const { photo } = aboutStory;
  return (
    <>
      <Section
        labelledBy="about-us"
        containerClassName="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-20"
      >
        <div className="lg:flex-1">
          <AboutLabel id="about-us">{aboutStory.label}</AboutLabel>
          <p className="mt-4.5 font-serif text-[clamp(1.6875rem,2.75vw,2.375rem)] leading-[1.22] text-navy">
            {aboutStory.opening}
          </p>
          <div className="mt-8 grid max-w-[620px] gap-5 text-lg">
            {aboutStory.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
        <div className="relative h-[clamp(20rem,46vw,40rem)] w-full overflow-hidden rounded-panel lg:flex-[0.8]">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            // The landscape photo is cropped to a tall frame, so it is drawn
            // about twice as wide as the frame: ask for that width.
            sizes="(min-width: 1024px) 960px, (min-width: 520px) 100vw, 480px"
            className="object-cover object-[45%_30%]"
          />
        </div>
      </Section>
      <Section tone="paper">
        <p className="max-w-[960px] font-serif text-[clamp(1.875rem,1.5rem+1.6vw,3rem)] leading-[1.1] tracking-[-0.02em] text-balance text-navy">
          {aboutOutcomes.statement}
        </p>
        <div className="mt-9 grid gap-x-[72px] gap-y-5 text-[19px] lg:grid-cols-2">
          {aboutOutcomes.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </Section>
    </>
  );
}
