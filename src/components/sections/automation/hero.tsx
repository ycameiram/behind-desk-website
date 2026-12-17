import { Container } from "@/components/layout/Container";
import { DeskLine } from "@/components/motion/desk-line";
import { Rise } from "@/components/motion/rise";
import { DeskDemo } from "@/components/sections/shared/desk/desk-demo";
import { CtaLink } from "@/components/ui/cta-link";
import { automationDesk, automationHero } from "@/content/automation";

/** The promise, then straight to the working demo: no photo in the way. */
export function AutomationHero() {
  return (
    <>
      <section className="bg-white">
        <Container className="flex flex-col gap-x-16 gap-y-7 pt-[clamp(3rem,5vw,4.75rem)] pb-[clamp(2.25rem,3.6vw,3.25rem)] lg:flex-row lg:items-end">
          <Rise index={0} className="lg:flex-[1.5]">
            <h1 className="text-navy">{automationHero.heading}</h1>
          </Rise>
          <Rise index={1} className="lg:flex-1">
            <p className="lead">{automationHero.lead}</p>
            <div className="mt-6.5 flex">
              <CtaLink {...automationHero.action} />
            </div>
          </Rise>
        </Container>
      </section>
      <DeskLine />
      <section aria-labelledby="automation-desk" className="bg-paper">
        <Container className="pt-[clamp(2.5rem,4vw,3.75rem)] pb-[clamp(4rem,7vw,6.5rem)]">
          <h2 id="automation-desk" className="mb-7 text-[clamp(1.75rem,2.7vw,2.375rem)] text-navy">
            {automationDesk.heading}
          </h2>
          <DeskDemo set="automation" />
        </Container>
      </section>
    </>
  );
}
