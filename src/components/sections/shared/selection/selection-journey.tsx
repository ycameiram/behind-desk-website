"use client";

import { PauseIcon, PlayIcon } from "@phosphor-icons/react/dist/ssr";
import { m } from "motion/react";
import type { ReactNode } from "react";

import { TransitionPanel } from "@/components/motion/transition-panel";
import { SelectionFunnel } from "@/components/sections/shared/selection/selection-funnel";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { useStepAutoplay } from "@/lib/hooks/use-step-autoplay";
import { tween } from "@/lib/motion";
import { cn } from "@/lib/utils";

type SelectionJourneyProps = {
  stages: readonly { title: string; people: number }[];
  panels: readonly ReactNode[];
  labels: { pause: string; play: string };
};

/**
 * The seven stages as a funnel that plays by itself: the crowd narrows, a
 * slim numbered line fills (the current step's part as a countdown), and
 * each step's details slide in. Any step can be chosen; Pause stops it.
 */
export function SelectionJourney({ stages, panels, labels }: SelectionJourneyProps) {
  const { ref, active, setActive, playing, running, delay, toggle } =
    useStepAutoplay<HTMLDivElement>({ count: stages.length, stepMs: 4200, holdMs: 6000 });

  return (
    <div ref={ref}>
      <SelectionFunnel people={stages.map((stage) => stage.people)} active={active} />
      <ol className="mt-1 grid grid-cols-7">
        {stages.map((stage, i) => {
          const on = i === active;
          return (
            <li key={stage.title} className="flex">
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setActive(i)}
                className="group flex min-h-11 w-full flex-col gap-2.5 pt-0 pb-3 text-left focus-visible:-outline-offset-2"
              >
                <span aria-hidden="true" className="relative block h-1 bg-navy-edge">
                  <m.span
                    key={on && running ? `run-${active}` : "still"}
                    className="absolute inset-0 origin-left bg-gold"
                    initial={on && running ? { scaleX: 0 } : false}
                    animate={{ scaleX: i <= active ? 1 : 0 }}
                    transition={on && running ? { duration: delay / 1000, ease: "linear" } : tween(0.4)}
                  />
                </span>
                <span
                  className={cn(
                    "flex size-7 items-center justify-center rounded-full border text-sm font-semibold transition-colors duration-200",
                    on
                      ? "border-gold bg-gold text-navy-deep"
                      : i < active
                        ? "border-gold text-gold"
                        : "border-navy-outline text-on-navy-muted group-hover:border-on-navy-body",
                  )}
                >
                  {i + 1}
                </span>
                <span
                  className={cn(
                    "pr-3 text-[15px] leading-[1.3] font-semibold transition-colors duration-200 max-lg:sr-only",
                    on ? "text-white" : "text-on-navy-dim group-hover:text-on-navy-body",
                  )}
                >
                  {stage.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="relative mt-3 overflow-hidden rounded-card-sm bg-navy-raised p-5.5 md:min-h-[232px] md:p-9.5 md:pr-44">
        <div aria-live={playing ? "off" : "polite"}>
          <TransitionPanel axis="x" panels={panels} activeIndex={active} />
        </div>
        <Button
          type="button"
          variant="onNavyOutline"
          className="mt-6 max-sm:w-full md:absolute md:top-9.5 md:right-9.5 md:mt-0"
          onClick={toggle}
        >
          <Icon icon={playing ? PauseIcon : PlayIcon} size="md" weight="bold" />
          {playing ? labels.pause : labels.play}
        </Button>
      </div>
    </div>
  );
}
