import { Container } from "@/components/layout/Container";
import { Section } from "@/components/patterns/section";
import { automationPlatforms } from "@/config/site";
import { automationRules, automationTools } from "@/content/automation";

/** What the AI may not do, and the tools we can connect (names only). */
export function AutomationRules() {
  return (
    <>
      <Section
        labelledBy="rules-heading"
        containerClassName="flex flex-col gap-9 lg:flex-row lg:gap-20"
      >
        <div className="lg:w-[360px] lg:flex-none">
          <h2 id="rules-heading" className="text-navy">
            {automationRules.heading}
          </h2>
          <p className="mt-4.5">{automationRules.text}</p>
        </div>
        <ul className="grid flex-1 gap-x-12 gap-y-8.5 sm:grid-cols-2">
          {automationRules.items.map(({ icon: RuleIcon, title, text }) => (
            <li key={title}>
              <RuleIcon aria-hidden="true" size={36} weight="duotone" className="text-navy" />
              <h3 className="mt-3 font-sans text-xl leading-[1.3] font-semibold tracking-normal text-navy">
                {title}
              </h3>
              <p className="mt-1">{text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <section aria-labelledby="tools-heading" className="border-t border-line-warm bg-white">
        <Container className="pt-14 pb-16">
          <h2
            id="tools-heading"
            className="font-sans text-[22px] leading-[1.3] font-semibold tracking-normal text-navy"
          >
            {automationTools.heading}
          </h2>
          <ul className="mt-5 flex flex-wrap gap-x-8.5 gap-y-2 font-serif text-[clamp(1.4375rem,2.2vw,1.875rem)] leading-[1.4] text-navy">
            {automationPlatforms.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <p className="mt-5 max-w-[760px] text-sm text-muted">{automationTools.note}</p>
        </Container>
      </section>
    </>
  );
}
