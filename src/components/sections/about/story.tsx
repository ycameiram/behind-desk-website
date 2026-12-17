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
            sizes="(min-width: 1024px) 480px, 100vw"
            className="object-cover object-[45%_30%]"
          />
        </div>
      </Section>
      <Section tone="paper">
        <p className="max-w-[960px] font-serif text-[clamp(2.375rem,5.4vw,4.75rem)] leading-[1.02] tracking-[-0.025em] text-balance text-navy">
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
