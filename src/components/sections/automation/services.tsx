import { ChoicePanel } from "@/components/patterns/choice-panel";
import { Section } from "@/components/patterns/section";
import { automationIndustries, automationServices } from "@/content/automation";

/** The eight services as a list, then what they mean for six kinds of business. */
export function AutomationServices() {
  return (
    <>
      <Section
        labelledBy="services-heading"
        containerClassName="flex flex-col gap-9 lg:flex-row lg:gap-20"
      >
        <h2 id="services-heading" className="text-navy lg:w-[340px] lg:flex-none">
          {automationServices.heading}
        </h2>
        <ul className="grid flex-1 content-start gap-x-12 sm:grid-cols-2">
          {automationServices.items.map(({ icon: ServiceIcon, title, text }) => (
            <li key={title} className="flex gap-4.5 border-t border-line-warm py-5.5">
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
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="paper" labelledBy="industries-heading">
        <h2 id="industries-heading" className="mb-9 max-w-[760px] text-navy">
          {automationIndustries.heading}
        </h2>
        <ChoicePanel
          look="open"
          label={automationIndustries.label}
          choices={automationIndustries.items.map((item) => item.title)}
          panels={automationIndustries.items.map((item) => (
            <div key={item.title}>
              <p className="font-serif text-[clamp(1.6875rem,2.9vw,2.5rem)] leading-[1.18] text-navy">
                {item.text}
              </p>
              <ul className="mt-7.5 border-t-6 border-gold">
                {item.points.map((point) => (
                  <li key={point} className="border-b border-line-sand py-4 text-lg text-navy">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        />
      </Section>
    </>
  );
}
