"use client";

import { m } from "motion/react";
import { useState, type ReactNode } from "react";

import { TransitionPanel } from "@/components/motion/transition-panel";
import { SelectionFunnel } from "@/components/sections/shared/selection/selection-funnel";
import { useShowPanel } from "@/lib/hooks/use-show-panel";
import { spring, tween } from "@/lib/motion";
import { cn } from "@/lib/utils";

type SelectionJourneyProps = {
  stages: readonly { title: string; people: number }[];
  icons: readonly ReactNode[];
  panels: readonly ReactNode[];
};

/**
 * Seven stages on one line. Choosing a stage fills the line up to it and
 * slides its details in from the side you moved to.
 */
export function SelectionJourney({ stages, icons, panels }: SelectionJourneyProps) {
  const [active, setActive] = useState(0);
  const { ref, show } = useShowPanel<HTMLDivElement>();

  return (
    <>
      <SelectionFunnel people={stages.map((stage) => stage.people)} />
      <ol className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7">
        {stages.map((stage, i) => {
          const on = i === active;
          return (
            <li key={stage.title} className="flex max-sm:last:col-span-2">
              <button
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setActive(i);
                  show();
                }}
                className={cn(
                  "group relative isolate flex w-full flex-col gap-2.5 pt-6 pr-3 pb-5 pl-3.5 text-left text-white transition-colors duration-200 focus-visible:-outline-offset-4",
                  !on && "hover:bg-navy-raised/60",
                )}
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-navy-edge">
                  <m.span
                    className="absolute inset-0 origin-left bg-gold"
                    initial={false}
                    animate={{ scaleX: i <= active ? 1 : 0 }}
                    transition={tween(0.4)}
                  />
                </span>
                {on && (
                  <m.span
                    layoutId="selection-stage"
                    transition={spring}
                    aria-hidden="true"
                    className="absolute inset-x-0 top-1.5 bottom-0 -z-10 bg-navy-raised"
                  />
                )}
                <span className="text-gold">{icons[i]}</span>
                <span className="text-[17px] leading-[1.3] font-semibold">
                  {i + 1}. {stage.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <div
        ref={ref}
        aria-live="polite"
        className="scroll-mt-20 scroll-mb-6 overflow-hidden bg-navy-raised p-5.5 md:min-h-[216px] md:p-9.5"
      >
        <TransitionPanel axis="x" panels={panels} activeIndex={active} />
      </div>
    </>
  );
}
