"use client";

import { m } from "motion/react";
import type { RefObject } from "react";

import type { DeskStep } from "@/content/shared/desk-demo";
import { tween } from "@/lib/motion";

type DeskStepsProps = {
  steps: readonly DeskStep[];
  current: number;
  currentRef: RefObject<HTMLLIElement | null>;
};

/** The work behind the desk. A step's line fills with gold once it is done. */
export function DeskSteps({ steps, current, currentRef }: DeskStepsProps) {
  return (
    <ol className="mt-7 grid gap-x-7 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => {
        const done = i <= current;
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
                animate={{ scaleX: done ? 1 : 0 }}
                transition={tween(0.5)}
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
