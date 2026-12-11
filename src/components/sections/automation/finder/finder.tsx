import { Suspense } from "react";

import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { automationFinder } from "@/content/automation";

import { FinderClient } from "./finder-client";

/**
 * P5 — Finder section (#finder, paper band). The interactive part reads its
 * state from the URL, so it sits in a Suspense boundary (PPR streams the
 * real markup; the fallback only reserves space in the static shell).
 */
export function AutomationFinder() {
  return (
    <section
      id={automationFinder.id}
      aria-labelledby="automation-finder-heading"
      className="scroll-mt-28 bg-paper"
    >
      <Container className="section-y">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="min-w-0 flex-[1_1_600px]">
            <p className="m-0 mb-4 inline-flex items-center gap-2.5 text-eyebrow text-gold-text uppercase">
              <Icon
                icon={automationFinder.eyebrowIcon}
                size="md"
                weight="duotone"
                className="text-navy"
              />
              {automationFinder.eyebrow}
            </p>
            <h2 id="automation-finder-heading" className="m-0 text-balance text-navy">
              {automationFinder.heading}
            </h2>
          </div>
          <p className="m-0 flex-[0_1_400px] text-base leading-[1.6] text-body">
            {automationFinder.intro}
          </p>
        </Reveal>
        <Suspense fallback={<div aria-hidden="true" className="mt-11 min-h-[880px]" />}>
          <FinderClient />
        </Suspense>
      </Container>
    </section>
  );
}
