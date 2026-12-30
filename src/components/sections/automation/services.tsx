import Link from "next/link";

import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { Section } from "@/components/patterns/section";
import { ArrowLabel } from "@/components/ui/arrow-label";
import { automationServices } from "@/content/automation";
import { missedCallsLink, missedCallsMeta } from "@/content/missed-calls";

/** The eight services as a list, with a way in to the missed-call calculator. */
export function AutomationServices() {
  return (
    <Section
      labelledBy="services-heading"
      containerClassName="flex flex-col gap-9 lg:flex-row lg:gap-20"
    >
      <Reveal className="lg:w-[340px] lg:flex-none">
        <h2 id="services-heading" className="text-navy">
          {automationServices.heading}
        </h2>
        <p className="mt-5">
          {missedCallsLink.text}
          <br />
          <Link
            href={missedCallsMeta.path}
            className="group/arrow inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4 hover:text-gold-text"
          >
            <ArrowLabel label={missedCallsLink.label} />
          </Link>
        </p>
      </Reveal>
      <Stagger as="ul" className="grid flex-1 content-start gap-x-12 sm:grid-cols-2">
        {automationServices.items.map(({ icon: ServiceIcon, title, text }) => (
          <RevealItem as="li" key={title} className="flex gap-4.5 border-t border-line-warm py-5.5">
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
    </Section>
  );
}
