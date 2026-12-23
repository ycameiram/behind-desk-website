import { DrawRule } from "@/components/motion/draw-rule";
import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { Section } from "@/components/patterns/section";
import { AboutLabel } from "@/components/sections/about/label";
import { CtaLink } from "@/components/ui/cta-link";
import { aboutApproach, aboutClosing } from "@/content/about";

/** How we work, the closing thought under a gold rule, then the sign-off. */
export function AboutApproach() {
  const { closing } = aboutApproach;
  return (
    <>
      <Section labelledBy="approach">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-20">
          <Stagger className="lg:flex-1">
            <RevealItem>
              <AboutLabel id="approach">{aboutApproach.label}</AboutLabel>
            </RevealItem>
            <RevealItem
              as="p"
              className="mt-4 font-serif text-[clamp(1.6875rem,2.9vw,2.5rem)] leading-[1.2] text-navy"
            >
              {aboutApproach.statement}
            </RevealItem>
          </Stagger>
          <Stagger className="grid content-start gap-5 text-lg lg:flex-1">
            {aboutApproach.paragraphs.map((text) => (
              <RevealItem as="p" key={text}>
                {text}
              </RevealItem>
            ))}
          </Stagger>
        </div>
        <div className="mt-[72px]">
          <DrawRule />
          <Stagger>
            <RevealItem as="p" className="pt-11 text-xl">
              {closing.lead}
            </RevealItem>
            <RevealItem
              as="p"
              className="mt-3.5 max-w-[1060px] font-serif text-[clamp(1.75rem,1.4rem+1.5vw,2.75rem)] leading-[1.1] tracking-[-0.02em] text-balance text-navy"
            >
              {closing.statement}
            </RevealItem>
          </Stagger>
        </div>
      </Section>
      <Section
        tone="navy"
        labelledBy="about-signoff"
        containerClassName="flex flex-col gap-x-16 gap-y-9 lg:flex-row lg:items-end lg:justify-between"
      >
        <Stagger>
          <RevealItem>
            <AboutLabel id="about-signoff">{aboutClosing.label}</AboutLabel>
          </RevealItem>
          <div className="mt-4 font-serif text-[clamp(1.5625rem,2.5vw,2.25rem)] leading-[1.28] text-white">
            {aboutClosing.lines.map((line) => (
              <RevealItem as="p" key={line}>
                {line}
              </RevealItem>
            ))}
          </div>
        </Stagger>
        <Reveal delay={0.2}>
          <CtaLink {...aboutClosing.action} variant="gold" />
        </Reveal>
      </Section>
    </>
  );
}
