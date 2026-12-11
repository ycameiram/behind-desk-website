import { Container } from "@/components/layout/Container";
import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { IconBadge } from "@/components/ui/icon-badge";
import { automationGuardrails } from "@/content/automation";

import { GuardrailsDiagram } from "./guardrails-diagram";

/**
 * P8 — AI with guardrails (#guardrails): five guardrails with gold-tint
 * circles on the left, the decision diagram on the right.
 */
export function AutomationGuardrails() {
  return (
    <section
      id={automationGuardrails.id}
      aria-labelledby="automation-guardrails-heading"
      className="scroll-mt-28"
    >
      <Container className="flex flex-wrap items-center gap-14 section-y">
        <div className="min-w-0 flex-[1_1_480px]">
          <Reveal>
            <Eyebrow className="mb-4">{automationGuardrails.eyebrow}</Eyebrow>
            <h2
              id="automation-guardrails-heading"
              className="m-0 text-balance text-navy md:text-[44px] md:leading-[1.1]"
            >
              {automationGuardrails.heading}
            </h2>
          </Reveal>
          <Stagger as="ul" className="m-0 mt-[30px] flex list-none flex-col p-0">
            {automationGuardrails.items.map((item) => (
              <RevealItem
                as="li"
                key={item.title}
                className="flex gap-4 border-t border-line-soft py-4"
              >
                <IconBadge icon={item.icon} variant="circle-tint-xs" className="size-11" />
                <div>
                  <h3 className="m-0 font-sans text-[17px] font-bold text-navy">{item.title}</h3>
                  <p className="m-0 mt-[3px] text-[15px] leading-[1.55] text-body">{item.text}</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
        <GuardrailsDiagram />
      </Container>
    </section>
  );
}
