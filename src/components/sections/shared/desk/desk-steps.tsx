"use client";

import { m } from "motion/react";
import type { RefObject } from "react";

import type { DeskStep } from "@/content/shared/desk-demo";
import { tween } from "@/lib/motion";

type DeskStepsProps = {
  steps: readonly DeskStep[];
  current: number;
  currentRef: RefObject<HTMLLIElement | null>;
  /** While the demo plays: the step whose line fills as it waits, and how long. */
  filling?: { index: number; ms: number } | null;
};

/**
 * The work behind the desk. A step's line fills with gold once it is done;
 * while the demo plays, the next one fills slowly as a countdown.
 */
export function DeskSteps({ steps, current, currentRef, filling }: DeskStepsProps) {
  return (
    <ol className="mt-7 grid gap-x-7 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => {
        const done = i <= current;
        const waiting = !done && filling?.index === i;
        return (
          <li
            key={step.title}
            ref={i === current ? currentRef : undefined}
            aria-current={i === current ? "step" : undefined}
          >
            <span aria-hidden="true" className="relative block h-[3px] bg-navy-border-strong">
              <m.span
                className="absolute inset-0 origin-left bg-gold"
                initial={false}
                animate={{ scaleX: done || waiting ? 1 : 0 }}
                transition={
                  waiting && filling ? { duration: filling.ms / 1000, ease: "linear" } : tween(0.5)
                }
              />
            </span>
            <p className="mt-4 text-[15px] font-semibold text-gold">{step.who}</p>
            <p className="mt-1 text-lg leading-[1.35] font-semibold text-white">{step.title}</p>
            <p className="mt-1.5 text-base leading-normal">{step.text}</p>
          </li>
        );
      })}
    </ol>
  );
}
