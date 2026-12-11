import { Suspense } from "react";

import { Container } from "@/components/layout/Container";
import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { automationProcessSection as copy } from "@/content/automation";

import { ProcessClient } from "./process-client";

/**
 * P7 — How we work (#process): navy-deep band with the soft dot grid. The
 * explorer reads an optional ?stage=n, so it sits in a Suspense boundary;
 * the four guardrail chips and the timeline note follow it.
 */
export function AutomationProcess() {
  return (
    <section
      id={copy.id}
      aria-labelledby="automation-process-heading"
      className="scroll-mt-28 bg-navy-deep dot-grid-soft text-white [--focus-ring:var(--color-gold)]"
    >
      <Container className="section-y">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="min-w-0 flex-[1_1_600px]">
            <Eyebrow tone="navy" className="mb-4">
              {copy.eyebrow}
            </Eyebrow>
            <h2 id="automation-process-heading" className="m-0 text-balance text-white">
              {copy.heading}
            </h2>
          </div>
          <p className="m-0 flex-[0_1_420px] text-base leading-[1.6] text-on-navy-muted">
            {copy.intro}
          </p>
        </Reveal>
        <Suspense fallback={<div aria-hidden="true" className="mt-11 min-h-[900px]" />}>
          <ProcessClient />
        </Suspense>
        <Stagger
          as="ul"
          className="m-0 mt-5 grid list-none grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] gap-3 p-0"
        >
          {copy.guards.map((guard) => (
            <RevealItem
              as="li"
              key={guard.title}
              className="flex items-center gap-3 rounded-tile border border-navy-border bg-navy px-4 py-3.5"
            >
              <Icon icon={guard.icon} size="md" weight="duotone" className="text-gold" />
              <div>
                <div className="text-sm font-bold">{guard.title}</div>
                <div className="text-[13px] text-on-navy-muted">{guard.text}</div>
              </div>
            </RevealItem>
          ))}
        </Stagger>
        <p className="m-0 mt-[18px] text-sm text-on-navy-dim">{copy.timelineNote}</p>
      </Container>
    </section>
  );
}
