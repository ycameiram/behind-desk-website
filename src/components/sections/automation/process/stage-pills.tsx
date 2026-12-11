"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

import { ScrollFadeRow } from "@/components/ui/scroll-fade-row";
import { automationStages } from "@/content/automation-process";
import { cn } from "@/lib/utils";

type StagePillsProps = {
  current: number;
  onSelect: (index: number) => void;
  label: string;
};

/**
 * Below lg: the stages as a sideways, scroll-snapping row of pills above
 * the detail card. The current pill is kept in view by scrolling the row
 * only (never the page).
 */
export function StagePills({ current, onSelect, label }: StagePillsProps) {
  const reduced = useReducedMotion();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const el = buttons.current[current];
    const row = el?.closest<HTMLElement>("[data-scroll-fade-row]");
    if (!el || !row || row.scrollWidth <= row.clientWidth) return;
    const li = el.parentElement ?? el;
    row.scrollTo({
      left: li.offsetLeft - (row.clientWidth - li.clientWidth) / 2,
      behavior: reduced ? "auto" : "smooth",
    });
  }, [current, reduced]);

  return (
    <ScrollFadeRow snap className="-mx-5 px-5 md:mx-0 md:px-0 lg:hidden">
      <ol aria-label={label} className="m-0 flex w-max list-none gap-2 p-0">
        {automationStages.map((stage, i) => {
          const on = i === current;
          return (
            <li key={stage.title} className="relative snap-start">
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                type="button"
                aria-current={on ? "step" : undefined}
                onClick={() => onSelect(i)}
                className={cn(
                  "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-200 motion-reduce:transition-none",
                  on
                    ? "border-gold bg-gold text-navy-deep"
                    : i < current
                      ? "border-gold bg-navy text-white"
                      : "border-navy-border-strong bg-navy text-on-navy-muted",
                )}
              >
                <span className="font-serif">{i + 1}</span>
                {stage.title}
              </button>
            </li>
          );
        })}
      </ol>
    </ScrollFadeRow>
  );
}
