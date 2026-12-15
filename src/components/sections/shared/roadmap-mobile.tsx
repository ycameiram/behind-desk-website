"use client";

import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { m, useReducedMotion } from "motion/react";

import { RevealItem, Stagger } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { roadmapPhases, type RoadmapStep } from "@/content/roadmap";
import { tween } from "@/lib/motion";
import { cn } from "@/lib/utils";

import { RoadmapStepDetails } from "./roadmap-details";

type RoadmapMobileProps = {
  steps: readonly RoadmapStep[];
  step: number;
  onSelect: (index: number) => void;
};

/**
 * Mobile roadmap (under md): a vertical timeline of the pathway's steps,
 * each with its title and description. Tapping a step opens its who-does-
 * what card right there, so the answer never sits a scroll away. Steps
 * rise in on scroll; the open card fades up. Reduced motion: instant.
 */
export function RoadmapMobile({ steps, step, onSelect }: RoadmapMobileProps) {
  const reduced = useReducedMotion();
  return (
    <Stagger className="mt-9 md:hidden">
      <ol className="m-0 list-none p-0">
        {steps.map((s, i) => {
          const done = i < step;
          const active = i === step;
          const last = i === steps.length - 1;
          const detailsId = `roadmap-step-${i}`;
          return (
            <RevealItem as="li" key={s.title} className="flex gap-4">
              <div aria-hidden="true" className="flex flex-col items-center">
                <span
                  className={cn(
                    "flex size-10 flex-none items-center justify-center rounded-full border-2 font-serif text-base font-semibold",
                    active && "border-gold bg-gold text-navy-deep",
                    done && "border-gold bg-navy text-gold",
                    !active && !done && "border-navy-border-strong text-on-navy-muted",
                  )}
                >
                  {done ? <Icon icon={CheckIcon} size="sm" weight="bold" /> : i + 1}
                </span>
                {!last && (
                  <span className={cn("min-h-6 w-0.5 flex-1", done ? "bg-gold" : "bg-navy-line")} />
                )}
              </div>

              <div className={cn("min-w-0 flex-1", last ? "pb-0" : "pb-6")}>
                <button
                  type="button"
                  onClick={() => onSelect(i)}
                  aria-expanded={active}
                  aria-controls={detailsId}
                  className="flex min-h-11 w-full flex-col items-start pt-2 text-left"
                >
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-gold">
                    STEP {i + 1} · {roadmapPhases[s.phase]}
                  </span>
                  <span
                    className={cn(
                      "mt-1 text-[17px] leading-[1.3] font-semibold",
                      active ? "text-white" : "text-on-navy-soft",
                    )}
                  >
                    {s.title}
                  </span>
                  <span className="mt-1.5 text-sm leading-[1.55] text-on-navy-muted">
                    {s.description}
                  </span>
                </button>

                <div id={detailsId}>
                  {active && (
                    <m.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={reduced ? { duration: 0 } : tween(0.35)}
                      className="mt-4 rounded-card-sm bg-white p-5 text-ink"
                    >
                      <RoadmapStepDetails step={s} />
                      {!last && (
                        <Button
                          size="sm"
                          onClick={() => onSelect(i + 1)}
                          className="mt-5 w-full px-5"
                        >
                          Next step →
                        </Button>
                      )}
                    </m.div>
                  )}
                </div>
              </div>
            </RevealItem>
          );
        })}
      </ol>
    </Stagger>
  );
}
