import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { Section } from "@/components/patterns/section";
import { ApplicationForm } from "@/components/sections/careers/application/application-form";
import { careersApply, careersPromises } from "@/content/careers";

/** What we promise applicants, then the application (links, no uploads). */
export function CareersApply() {
  return (
    <>
      <Section tone="navy">
        <Stagger as="ul" className="grid gap-x-16 gap-y-10 lg:grid-cols-3">
          {careersPromises.map(({ icon: PromiseIcon, title, text }) => (
            <RevealItem as="li" key={title}>
              <RevealItem as="span" variant="pop" className="flex w-fit">
                <PromiseIcon aria-hidden="true" size={44} weight="duotone" className="text-gold" />
              </RevealItem>
              <h2 className="mt-4 text-[28px] leading-[1.2]">{title}</h2>
              <p className="mt-2.5">{text}</p>
            </RevealItem>
          ))}
        </Stagger>
      </Section>
      <Section
        id="apply"
        tone="paper"
        labelledBy="apply-heading"
        containerClassName="flex flex-col gap-9 lg:flex-row lg:gap-20"
      >
        <Stagger className="lg:w-[380px] lg:flex-none">
          <RevealItem>
            <h2 id="apply-heading" className="text-navy">
              {careersApply.heading}
            </h2>
          </RevealItem>
          <RevealItem as="p" className="mt-4.5">
            {careersApply.text}
          </RevealItem>
          <RevealItem
            as="p"
            className="mt-4.5 border-t border-line-sand pt-4.5 font-semibold text-navy"
          >
            {careersApply.warning}
          </RevealItem>
        </Stagger>
        <Reveal delay={0.1} className="min-w-0 flex-1">
          <ApplicationForm />
        </Reveal>
      </Section>
    </>
  );
}
