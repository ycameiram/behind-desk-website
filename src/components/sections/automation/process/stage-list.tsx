"use client";

import { m, useReducedMotion } from "motion/react";
import { type KeyboardEvent, useRef } from "react";

import { automationProcessSection } from "@/content/automation";
import { automationPhases, automationStages, phaseIndex } from "@/content/automation-process";
import { stageKeyTarget } from "@/lib/automation-process-params";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

type StageListProps = {
  current: number;
  onSelect: (index: number) => void;
  label: string;
};

/**
 * Desktop stage list (lg+): numbered buttons with aria-current="step" and a
 * gold rail that grows to the current stage (scaleY on a spring).
 */
export function StageList({ current, onSelect, label }: StageListProps) {
  const reduced = useReducedMotion();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const last = automationStages.length - 1;

  const onKeyDown = (event: KeyboardEvent) => {
    const target = stageKeyTarget(event.key, current, automationStages.length);
    if (target === null) return;
    event.preventDefault();
    onSelect(target);
    buttons.current[target]?.focus();
  };

  return (
    // The navy box stretches with the detail card; the rail is measured
    // against the list inside it, so it always ends at the last dot.
    <div className="hidden min-w-0 flex-[0_1_380px] rounded-[18px] border border-navy-border bg-navy p-2 lg:block">
      <ol aria-label={label} onKeyDown={onKeyDown} className="relative m-0 list-none p-0">
        <li aria-hidden="true" className="absolute top-7 bottom-7 left-[27px] w-0.5 bg-navy-line" />
        <m.li
          aria-hidden="true"
          initial={false}
          animate={{ scaleY: current / last }}
          transition={reduced ? { duration: 0 } : spring}
          className="absolute top-7 bottom-7 left-[27px] w-0.5 origin-top bg-gold"
        />
        {automationStages.map((stage, i) => {
          const on = i === current;
          const done = i < current;
          return (
            <li key={stage.title} className="relative">
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                type="button"
                aria-current={on ? "step" : undefined}
                onClick={() => onSelect(i)}
                className={cn(
                  "flex w-full cursor-pointer items-center gap-3.5 rounded-tile border p-3 text-left text-white transition-[background-color,border-color] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
                  on
                    ? "border-gold bg-navy-raised"
                    : "border-transparent bg-transparent hover:bg-navy-raised/50",
                )}
              >
                <span
                  className={cn(
                    "flex size-8 flex-none items-center justify-center rounded-full border-2 font-serif text-[15px] font-semibold",
                    on
                      ? "border-gold bg-gold text-navy-deep"
                      : done
                        ? "border-gold bg-navy text-gold"
                        : "border-navy-border-strong bg-navy-deep text-on-navy-muted",
                  )}
                >
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      "block text-[15px] font-semibold",
                      on || done ? "text-white" : "text-on-navy-muted",
                    )}
                  >
                    {stage.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-on-navy-dim">
                    {automationPhases[phaseIndex(stage.phase)].name}
                  </span>
                </span>
                {stage.optional && (
                  <span className="rounded-full border border-navy-border-strong px-[7px] py-[3px] text-[11px] font-semibold text-gold">
                    {automationProcessSection.optional}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
