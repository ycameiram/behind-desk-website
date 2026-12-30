import { RevealItem, Stagger } from "@/components/motion/reveal";
import { Section } from "@/components/patterns/section";
import { SectionIntro } from "@/components/patterns/section-intro";
import { CtaLink } from "@/components/ui/cta-link";
import { automationServices } from "@/content/automation";
import { missedCallsHelp } from "@/content/missed-calls";

const services = missedCallsHelp.services.flatMap((name) =>
  automationServices.items.filter(({ title }) => title === name),
);

/** Three services as AI & Automation describes them, and one way to ask. */
export function MissedCallsHelp() {
  return (
    <Section tone="paper" labelledBy="missed-calls-help-heading">
      <SectionIntro id="missed-calls-help-heading" heading={missedCallsHelp.heading} />
      <Stagger as="ul" className="mt-9 grid gap-x-10 md:grid-cols-3">
        {services.map(({ icon: ServiceIcon, title, text }) => (
          <RevealItem as="li" key={title} className="flex gap-4.5 border-t border-line-sand py-5.5">
            <ServiceIcon
              aria-hidden="true"
              size={34}
              weight="duotone"
              className="flex-none text-navy"
            />
            <div>
              <h3 className="font-sans text-[19px] leading-[1.3] font-semibold tracking-normal text-navy">
                {title}
              </h3>
              <p className="mt-1">{text}</p>
            </div>
          </RevealItem>
        ))}
      </Stagger>
      <div className="mt-7 flex">
        <CtaLink {...missedCallsHelp.action} />
      </div>
      <p className="mt-5 max-w-[560px]">{missedCallsHelp.note}</p>
    </Section>
  );
}
