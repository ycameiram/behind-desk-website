import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { Container } from "@/components/layout/Container";
import { LogoWall } from "@/components/patterns/logo-wall";
import { Section } from "@/components/patterns/section";
import { automationPlatforms } from "@/config/site";
import { automationRules, automationTools } from "@/content/automation";

/** What the AI may not do, and the tools we can connect, as a wall of logos. */
export function AutomationRules() {
  return (
    <>
      <Section
        labelledBy="rules-heading"
        containerClassName="flex flex-col gap-9 lg:flex-row lg:gap-20"
      >
        <Stagger className="lg:w-[360px] lg:flex-none">
          <RevealItem>
            <h2 id="rules-heading" className="text-navy">
              {automationRules.heading}
            </h2>
          </RevealItem>
          <RevealItem as="p" className="mt-4.5">
            {automationRules.text}
          </RevealItem>
        </Stagger>
        <Stagger as="ul" className="grid flex-1 gap-x-12 gap-y-8.5 sm:grid-cols-2">
          {automationRules.items.map(({ icon: RuleIcon, title, text }) => (
            <RevealItem as="li" key={title}>
              <RevealItem as="span" variant="pop" className="flex w-fit">
                <RuleIcon aria-hidden="true" size={36} weight="duotone" className="text-navy" />
              </RevealItem>
              <h3 className="mt-3 font-sans text-xl leading-[1.3] font-semibold tracking-normal text-navy">
                {title}
              </h3>
              <p className="mt-1">{text}</p>
            </RevealItem>
          ))}
        </Stagger>
      </Section>
      <section aria-labelledby="tools-heading" className="border-t border-line-warm bg-white">
        <Container className="pt-14 pb-16">
          <Reveal>
            <h2
              id="tools-heading"
              className="font-sans text-[22px] leading-[1.3] font-semibold tracking-normal text-navy"
            >
              {automationTools.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <LogoWall items={automationPlatforms} className="mt-6" />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
