"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import type { Ref } from "react";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { automationFinder, shortlistCountLabel } from "@/content/automation";
import type { ShortlistItem } from "@/lib/automation-finder";
import { ease, softSpring } from "@/lib/motion";

import { AnimatedHours } from "./time-at-stake";

type FinderResultsProps = {
  items: readonly ShortlistItem[];
  yearHours: number;
  mailto: string;
  ref?: Ref<HTMLDivElement>;
};

/**
 * Right card of the finder (navy): count (announced politely), one card per
 * recommendation with matching tools, the TIME AT STAKE estimate and the two
 * CTAs; an empty state when nothing is picked. Cards enter/leave with
 * popLayout so the list reflows smoothly; instant under reduced motion.
 */
export function FinderResults({ items, yearHours, mailto, ref }: FinderResultsProps) {
  const reduced = useReducedMotion();
  const { results, resultIcons } = automationFinder;
  const empty = items.length === 0;
  return (
    <div
      ref={ref}
      tabIndex={-1}
      className="flex min-w-0 flex-[1_1_460px] scroll-mt-32 flex-col gap-[18px] rounded-[18px] bg-navy p-5 text-white [--focus-ring:var(--color-gold)] sm:p-[34px]"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-gold">
          <Icon icon={results.icon} size="sm" weight="duotone" className="size-[18px]" />
          {results.heading}
        </span>
        <span aria-live="polite" className="text-[13px] whitespace-nowrap text-on-navy-muted">
          {shortlistCountLabel(items.length)}
        </span>
      </div>
      {empty ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-card-sm border-[1.5px] border-dashed border-navy-edge px-6 py-10 text-center">
          <Icon icon={results.emptyIcon} size="xl" weight="duotone" className="size-9 text-gold" />
          <p className="m-0 font-serif text-[22px]">{results.emptyTitle}</p>
          <p className="m-0 max-w-[300px] text-sm text-on-navy-muted">{results.emptyText}</p>
        </div>
      ) : (
        <>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            <AnimatePresence mode="popLayout" initial={false}>
              {items.map((item) => (
                <m.li
                  key={item.id}
                  layout={!reduced}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: 8 }
                  }
                  transition={
                    reduced ? { duration: 0 } : { ...softSpring, opacity: { duration: 0.45, ease } }
                  }
                  className="flex gap-3.5 rounded-card-sm border border-navy-line bg-navy-raised px-[18px] py-4"
                >
                  <span className="flex size-10 flex-none items-center justify-center rounded-panel border border-navy-edge bg-navy text-gold">
                    <Icon icon={resultIcons[item.id]} size="md" weight="duotone" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="m-0 font-sans text-[15px] font-bold text-white">{item.title}</h3>
                    <p className="m-0 mt-[3px] text-sm leading-normal text-on-navy-body">
                      {item.text}
                    </p>
                    {item.tools.length > 0 && (
                      <p className="m-0 mt-1.5 text-xs text-gold">
                        {results.connects} {item.tools.join(", ")}
                      </p>
                    )}
                  </div>
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
          <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-navy-line pt-[18px]">
            <div>
              <div className="text-xs font-semibold tracking-[0.12em] text-on-navy-muted">
                {results.timeLabel}
              </div>
              <div className="font-serif text-[40px] leading-[1.1] font-semibold">
                <AnimatedHours value={yearHours} />{" "}
                <span className="font-sans text-[15px] font-medium text-on-navy-muted">
                  {results.timeUnit}
                </span>
              </div>
            </div>
            <p className="m-0 max-w-[220px] text-xs leading-normal text-on-navy-dim">
              {results.timeNote}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Button asChild variant="gold" className="flex-[1_1_200px]">
              <a href={results.callCta.href}>{results.callCta.label}</a>
            </Button>
            <Button asChild variant="onNavyOutline" className="flex-[1_1_160px]">
              <a href={mailto}>{results.emailCta}</a>
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
