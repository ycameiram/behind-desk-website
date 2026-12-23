import Image from "next/image";

import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { Section } from "@/components/patterns/section";
import { AboutLabel } from "@/components/sections/about/label";
import { aboutOutcomes, aboutStory } from "@/content/about";

/**
 * Who we are: the opening line as a statement, the team as a wide band (the
 * hero's photo is tall, so the two never look alike), then the three
 * paragraphs side by side. The outcomes statement follows on paper.
 */
export function AboutStory() {
  const { photo } = aboutStory;
  return (
    <>
      <Section labelledBy="about-us">
        <Stagger>
          <RevealItem>
            <AboutLabel id="about-us">{aboutStory.label}</AboutLabel>
          </RevealItem>
          <RevealItem
            as="p"
            className="mt-4.5 max-w-[1000px] font-serif text-[clamp(1.75rem,1.3rem+1.9vw,3rem)] leading-[1.15] tracking-[-0.01em] text-balance text-navy"
          >
            {aboutStory.opening}
          </RevealItem>
        </Stagger>
        <Reveal className="relative mt-12 h-[clamp(15rem,34vw,30rem)] overflow-hidden rounded-panel lg:mt-14">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="object-cover"
            style={{ objectPosition: photo.position }}
          />
        </Reveal>
        <Stagger className="mt-12 grid max-w-[640px] gap-9 text-lg lg:mt-14 lg:max-w-none lg:grid-cols-3 lg:gap-x-14">
          {aboutStory.paragraphs.map((text) => (
            <RevealItem key={text}>
              <span aria-hidden="true" className="block h-0.5 w-10 bg-gold-text" />
              <p className="mt-5">{text}</p>
            </RevealItem>
          ))}
        </Stagger>
      </Section>
      <Section tone="paper">
        <Reveal
          as="p"
          className="max-w-[960px] font-serif text-[clamp(1.875rem,1.5rem+1.6vw,3rem)] leading-[1.1] tracking-[-0.02em] text-balance text-navy"
        >
          {aboutOutcomes.statement}
        </Reveal>
        <Stagger className="mt-9 grid gap-x-[72px] gap-y-5 text-[19px] lg:grid-cols-2">
          {aboutOutcomes.paragraphs.map((text) => (
            <RevealItem as="p" key={text}>
              {text}
            </RevealItem>
          ))}
        </Stagger>
      </Section>
    </>
  );
}
