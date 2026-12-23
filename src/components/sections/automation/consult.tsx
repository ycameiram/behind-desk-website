import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { Section } from "@/components/patterns/section";
import { InquiryForm } from "@/components/sections/shared/inquiry/inquiry-form";
import { automationConsult } from "@/content/automation";

/** The consultation request, with a plain warning about passwords and keys. */
export function AutomationConsult() {
  return (
    <Section
      id="consult"
      tone="paper"
      labelledBy="consult-heading"
      containerClassName="flex flex-col gap-9 lg:flex-row lg:gap-20"
    >
      <Stagger className="lg:w-[380px] lg:flex-none">
        <RevealItem>
          <h2 id="consult-heading" className="text-navy">
            {automationConsult.heading}
          </h2>
        </RevealItem>
        <RevealItem as="p" className="mt-4.5">
          {automationConsult.text}
        </RevealItem>
        <RevealItem
          as="p"
          className="mt-4.5 border-t border-line-sand pt-4.5 font-semibold text-navy"
        >
          {automationConsult.warning}
        </RevealItem>
      </Stagger>
      <Reveal delay={0.1} className="min-w-0 flex-1">
        <InquiryForm mode="automation" />
      </Reveal>
    </Section>
  );
}
