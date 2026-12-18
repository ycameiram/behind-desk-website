import { Section } from "@/components/patterns/section";
import { automationServices } from "@/content/automation";

/** The eight services as a list. */
export function AutomationServices() {
  return (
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
  );
}
