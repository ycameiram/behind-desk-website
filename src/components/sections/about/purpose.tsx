import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { Section } from "@/components/patterns/section";
import { AboutLabel } from "@/components/sections/about/label";
import { aboutPurpose } from "@/content/about";

/** Vision, mission and purpose: one row each, the statement set large. */
export function AboutPurpose() {
  return (
    <Section labelledBy="purpose">
      <Reveal>
        <AboutLabel id="purpose">{aboutPurpose.label}</AboutLabel>
      </Reveal>
      {aboutPurpose.items.map(({ icon: ItemIcon, title, lines: [statement, detail] }) => (
        <Stagger
          key={title}
          className="flex flex-col gap-x-14 gap-y-4.5 border-b border-line-warm py-10 lg:flex-row lg:py-11"
        >
          <RevealItem className="flex items-center gap-3.5 self-start lg:w-[280px] lg:flex-none">
            <RevealItem as="span" variant="pop" className="flex">
              <ItemIcon aria-hidden="true" size={40} weight="duotone" className="text-navy" />
            </RevealItem>
            <h3 className="text-3xl text-navy">{title}</h3>
          </RevealItem>
          <RevealItem className="lg:flex-1">
            <p className="font-serif text-[clamp(1.5rem,2.3vw,1.9375rem)] leading-[1.3] text-navy">
              {statement}
            </p>
            {detail && <p className="mt-4 max-w-[680px] text-lg">{detail}</p>}
          </RevealItem>
        </Stagger>
      ))}
    </Section>
  );
}
