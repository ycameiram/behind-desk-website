import { Suspense } from "react";

import { Container } from "@/components/layout/Container";
import { TalentExpertiseClient } from "@/components/sections/talent/expertise-client";

/**
 * T4 — Expertise (Talent.dc.html #expertise): paper band. The client part
 * reads the ?function= filter, so it sits in a Suspense boundary (PPR
 * streams the real markup server-side on request; the fallback only
 * reserves space in the static shell).
 */
export function TalentExpertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-heading" className="scroll-mt-28 bg-paper">
      <Container className="section-y">
        <Suspense fallback={<div aria-hidden="true" className="min-h-[900px]" />}>
          <TalentExpertiseClient />
        </Suspense>
      </Container>
    </section>
  );
}
