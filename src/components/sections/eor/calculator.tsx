import { Suspense } from "react";

import { Container } from "@/components/layout/Container";
import { EorCalculatorClient } from "@/components/sections/eor/calculator-client";
import { SectionHeader } from "@/components/ui/section-header";
import { eorCalculatorCopy } from "@/content/eor";

/**
 * E8 — Pricing & cost calculator section shell (server). The client
 * calculator reads shared-estimate URLs via useSearchParams, so it streams
 * inside Suspense; the placeholder reserves its space.
 */
export function EorCalculator() {
  return (
    <section id="calculator" aria-labelledby="calculator-heading" className="scroll-mt-28 bg-paper">
      <Container className="section-y">
        <SectionHeader
          eyebrow={eorCalculatorCopy.eyebrow}
          heading={eorCalculatorCopy.heading}
          headingId="calculator-heading"
          intro={eorCalculatorCopy.intro}
          introClassName="text-base"
        />
        <Suspense fallback={<div aria-hidden="true" className="mt-11 min-h-[720px]" />}>
          <EorCalculatorClient />
        </Suspense>
      </Container>
    </section>
  );
}
