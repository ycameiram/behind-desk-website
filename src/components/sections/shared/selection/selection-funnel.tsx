"use client";

import { AnimatePresence, m } from "motion/react";

import { popVariants, tween } from "@/lib/motion";
import { cn } from "@/lib/utils";

function Person({ gold }: { gold: boolean }) {
  return (
    <svg
      width="20"
      height="22"
      viewBox="0 0 20 22"
      fill="currentColor"
      className={cn("size-[18px] sm:size-5", gold ? "text-gold" : "text-funnel")}
    >
      <circle cx="10" cy="6" r="4.6" />
      <path d="M1 22c0-6 3.6-9.4 9-9.4S19 16 19 22Z" />
    </svg>
  );
}

/**
 * People above the line, fewer at each stage. Wide screens show every stage,
 * the current one bright; phones show only the current stage's people, who
 * leave as the steps advance. A drawing of the idea, not data (the note under
 * the journey says so), hidden from screen readers.
 */
export function SelectionFunnel({ people, active }: { people: readonly number[]; active: number }) {
  const last = people.length - 1;
  const count = people[active] ?? 0;
  return (
    <div aria-hidden="true">
      <div className="grid grid-cols-7 max-lg:hidden">
        {people.map((n, stage) => (
          <m.div
            key={stage}
            initial={false}
            animate={{ opacity: stage === active ? 1 : 0.35 }}
            transition={tween(0.4)}
            className="flex h-28 w-[92px] flex-wrap-reverse content-start gap-1"
          >
            {Array.from({ length: n }, (_, i) => (
              <Person key={i} gold={stage === last} />
            ))}
          </m.div>
        ))}
      </div>
      <div className="flex h-12 flex-wrap-reverse content-start gap-1 lg:hidden">
        <AnimatePresence initial={false} mode="popLayout">
          {Array.from({ length: count }, (_, i) => (
            <m.span
              key={i}
              variants={popVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="inline-flex"
            >
              <Person gold={active === last} />
            </m.span>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
