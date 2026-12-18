import { Section } from "@/components/patterns/section";
import { InquiryForm } from "@/components/sections/shared/inquiry/inquiry-form";
import { careersApply, careersPromises } from "@/content/careers";

/** What we promise applicants, then the form (interim: a link, no upload). */
export function CareersApply() {
  return (
    <>
      <Section tone="navy">
        <ul className="grid gap-x-16 gap-y-10 lg:grid-cols-3">
          {careersPromises.map(({ icon: PromiseIcon, title, text }) => (
            <li key={title}>
              <PromiseIcon aria-hidden="true" size={44} weight="duotone" className="text-gold" />
              <h2 className="mt-4 text-[28px] leading-[1.2]">{title}</h2>
              <p className="mt-2.5">{text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section
        id="apply"
        tone="paper"
        labelledBy="apply-heading"
        containerClassName="flex flex-col gap-9 lg:flex-row lg:gap-20"
      >
        <div className="lg:w-[380px] lg:flex-none">
          <h2 id="apply-heading" className="text-navy">
            {careersApply.heading}
          </h2>
          <p className="mt-4.5">{careersApply.text}</p>
          <p className="mt-4.5 border-t border-line-sand pt-4.5 font-semibold text-navy">
            {careersApply.warning}
          </p>
        </div>
        <div className="min-w-0 flex-1">
          <InquiryForm mode="careers" />
        </div>
      </Section>
    </>
  );
}
