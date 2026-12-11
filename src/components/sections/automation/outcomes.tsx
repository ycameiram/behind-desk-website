import { Container } from "@/components/layout/Container";
import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { IconBadge } from "@/components/ui/icon-badge";
import { automationOutcomes } from "@/content/automation";

/**
 * P3 — Outcomes (Automation.dc.html): H2 with the intro on the right, then
 * three outcomes, each under a 2px navy rule with a gold-tint icon tile.
 */
export function AutomationOutcomes() {
  return (
    <section aria-labelledby="automation-outcomes-heading">
      <Container className="pt-16 pb-6 md:pt-24 md:pb-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id="automation-outcomes-heading"
            className="m-0 flex-[1_1_600px] text-balance text-navy"
          >
            {automationOutcomes.heading}
          </h2>
          <p className="m-0 flex-[0_1_420px] text-[17px] leading-[1.6] text-body">
            {automationOutcomes.intro}
          </p>
        </Reveal>
        <Stagger
          as="ul"
          className="m-0 mt-10 grid list-none grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4 p-0"
        >
          {automationOutcomes.items.map((item) => (
            <RevealItem
              as="li"
              key={item.title}
              className="flex gap-4 border-t-2 border-navy pt-[22px]"
            >
              <IconBadge icon={item.icon} variant="tile-tint-lg" />
              <div>
                <h3 className="m-0 font-serif text-2xl font-medium text-navy">{item.title}</h3>
                <p className="m-0 mt-1.5 text-[15px] leading-[1.6] text-body">{item.text}</p>
              </div>
            </RevealItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
