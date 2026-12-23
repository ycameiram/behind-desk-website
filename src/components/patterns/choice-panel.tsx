"use client";

import { m } from "motion/react";
import { useId, useState, type ReactNode } from "react";

import { TransitionPanel } from "@/components/motion/transition-panel";
import { useShowPanel } from "@/lib/hooks/use-show-panel";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ChoicePanelProps = {
  /** Accessible name of the list, e.g. "Talent categories". */
  label: string;
  choices: readonly string[];
  /** One panel per choice, rendered on the server. */
  panels: readonly ReactNode[];
  /** Stays in place under the changing panel, e.g. a button. */
  footer?: ReactNode;
  /** framed: list and panel share one border. open: a list beside free text. */
  look?: "framed" | "open";
};

/**
 * Pick one from a list, read about it beside. The navy highlight slides to
 * the new choice and the panel changes from the side you moved to.
 */
export function ChoicePanel({ label, choices, panels, footer, look = "framed" }: ChoicePanelProps) {
  const [active, setActive] = useState(0);
  const { ref, show } = useShowPanel<HTMLDivElement>();
  const highlight = useId();
  const framed = look === "framed";

  return (
    <div
      data-active-choice={choices[active]}
      className={cn(
        "flex flex-col lg:flex-row",
        framed ? "overflow-hidden rounded-tile border border-navy" : "gap-7 lg:gap-16",
      )}
    >
      <div
        role="group"
        aria-label={label}
        className={cn(framed ? "lg:flex-1" : "flex flex-col gap-1 lg:w-[340px] lg:flex-none")}
      >
        {choices.map((choice, i) => {
          const on = i === active;
          return (
            <button
              key={choice}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setActive(i);
                show();
              }}
              className={cn(
                "relative isolate flex w-full items-center gap-4 text-left text-lg leading-[1.3] font-semibold transition-colors duration-200 focus-visible:-outline-offset-4",
                on ? "text-white [--focus-ring:var(--color-gold)]" : "text-navy",
                framed ? "min-h-16 px-5.5 py-3" : "min-h-14 rounded-button px-5 py-2.5",
                framed && i > 0 && "border-t border-line-warm",
                !on && (framed ? "bg-white hover:bg-paper" : "hover:bg-sand"),
              )}
            >
              {on && (
                <m.span
                  layoutId={highlight}
                  transition={spring}
                  aria-hidden="true"
                  className={cn("absolute inset-0 -z-10 bg-navy", !framed && "rounded-button")}
                />
              )}
              {framed && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-7 w-2 flex-none bg-gold transition-opacity duration-200",
                    !on && "opacity-0",
                  )}
                />
              )}
              {choice}
            </button>
          );
        })}
      </div>
      <div
        ref={ref}
        className={cn(
          "min-w-0 scroll-mt-20 scroll-mb-6",
          framed ? "bg-paper p-6 sm:p-8 lg:flex-[1.1] lg:p-11" : "lg:min-h-[330px] lg:flex-1",
        )}
      >
        <div aria-live="polite">
          <TransitionPanel panels={panels} activeIndex={active} />
        </div>
        {footer}
      </div>
    </div>
  );
}
