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
      <div className="lg:w-[380px] lg:flex-none">
        <h2 id="consult-heading" className="text-navy">
          {automationConsult.heading}
        </h2>
        <p className="mt-4.5">{automationConsult.text}</p>
        <p className="mt-4.5 border-t border-line-sand pt-4.5 font-semibold text-navy">
          {automationConsult.warning}
        </p>
      </div>
      <div className="min-w-0 flex-1">
        <InquiryForm mode="automation" />
      </div>
    </Section>
  );
}
