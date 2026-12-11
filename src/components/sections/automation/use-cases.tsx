import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { automationUseCases } from "@/content/automation";

import { UseCasesClient } from "./use-cases-client";

/** P6 — Use cases (#use-cases): heading, team picker and the four cards. */
export function AutomationUseCases() {
  return (
    <section
      id={automationUseCases.id}
      aria-labelledby="automation-use-cases-heading"
      className="scroll-mt-28"
    >
      <Container className="section-y">
        <Reveal>
          <Eyebrow className="mb-4">{automationUseCases.eyebrow}</Eyebrow>
          <h2 id="automation-use-cases-heading" className="m-0 text-balance text-navy">
            {automationUseCases.heading}
          </h2>
        </Reveal>
        <UseCasesClient />
      </Container>
    </section>
  );
}
