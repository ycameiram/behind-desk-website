import Image from "next/image";

import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { Section } from "@/components/patterns/section";
import { AboutLabel } from "@/components/sections/about/label";
import { aboutFounders } from "@/content/about";

/** Macy Marie's profile, word for word, with her approved portrait. */
export function AboutFounders() {
  const { portrait } = aboutFounders;
  return (
    <Section tone="navy" labelledBy="founders">
      <Stagger>
        <RevealItem>
          <AboutLabel id="founders">{aboutFounders.label}</AboutLabel>
        </RevealItem>
        <RevealItem as="p" className="mt-3.5 font-serif text-h2 text-balance text-white">
          {aboutFounders.statement}
        </RevealItem>
      </Stagger>
      <div className="mt-13 flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-[72px]">
        <Reveal className="relative aspect-4/5 w-full overflow-hidden rounded-panel bg-navy-slot max-lg:max-w-[420px] lg:flex-[0.8]">
          <Image
            src={portrait.src}
            alt={portrait.alt}
            fill
            sizes="(min-width: 1024px) 40vw, (min-width: 460px) 420px, 100vw"
            className="object-cover"
            style={{ objectPosition: portrait.position }}
          />
        </Reveal>
        <Stagger className="lg:flex-1">
          <RevealItem>
            <h3 className="text-[clamp(1.875rem,2.6vw,2.5rem)] leading-[1.08]">
              {aboutFounders.name}
            </h3>
          </RevealItem>
          <RevealItem as="p" className="mt-3 font-semibold text-gold">
            {aboutFounders.role}
          </RevealItem>
          <div className="mt-6.5 grid gap-5 text-lg">
            {aboutFounders.paragraphs.map((text) => (
              <RevealItem as="p" key={text}>
                {text}
              </RevealItem>
            ))}
          </div>
        </Stagger>
      </div>
    </Section>
  );
}
