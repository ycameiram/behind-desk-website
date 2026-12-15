"use client";

import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { m, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

import { RevealItem, Stagger } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { roadmapPhases, type RoadmapStep } from "@/content/roadmap";
import { spring, tween } from "@/lib/motion";
import { cn } from "@/lib/utils";

type RoadmapStepperProps = {
  steps: readonly RoadmapStep[];
  step: number;
  onSelect: (index: number) => void;
};

/**
 * Desktop roadmap (md+): the phase row, then every step as a column with its
 * number, title and one-line description, so the whole journey reads at a
 * glance. On scroll the track draws in and the steps rise one by one; the
 * gold progress line grows (scaleX) to the active step, done steps turn
 * into checks, the active one carries a soft halo and a gold marker that
 * glides between steps. Reduced motion: everything is instant and still.
 * The halo loops only while the stepper is on screen.
 */
export function RoadmapStepper({ steps, step, onSelect }: RoadmapStepperProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const n = steps.length;
  const colW = 100 / n;
  const current = steps[step] ?? steps[0]!;
  const grid = { gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` };

  return (
    <div ref={ref} className="mt-14 hidden md:block">
      <div className="grid gap-x-3" style={grid}>
        {roadmapPhases.map((label, p) => {
          const span = steps.filter((s) => s.phase === p).length;
          const active = current.phase === p;
          return (
            <div
              key={label}
              style={{ gridColumn: `span ${span}` }}
              className={cn(
                "border-t-2 pt-3 text-xs font-semibold tracking-[0.14em]",
                active ? "border-gold text-gold" : "border-navy-line text-on-navy-dim",
              )}
            >
              {label}
            </div>
          );
        })}
      </div>

      {/* Variants reach the RevealItems through the plain <ol> (motion context). */}
      <Stagger className="mt-7">
        <ol className="relative grid list-none gap-x-3 p-0" style={grid}>
          <li
            aria-hidden="true"
            className="absolute top-[25px] h-0.5"
            style={{ left: `${colW / 2}%`, width: `${100 - colW}%` }}
          >
            <RevealItem as="span" variant="draw" className="block size-full bg-navy-line" />
          </li>
          <m.li
            aria-hidden="true"
            className="absolute top-[25px] h-0.5 origin-left bg-gold"
            style={{ left: `${colW / 2}%`, width: `${100 - colW}%` }}
            initial={false}
            animate={{ scaleX: n > 1 ? step / (n - 1) : 0 }}
            transition={reduced ? { duration: 0 } : tween(0.6)}
          />
          {steps.map((s, i) => {
            const done = i < step;
            const active = i === step;
            return (
              <RevealItem as="li" key={s.title} className="relative flex">
                <button
                  type="button"
                  onClick={() => onSelect(i)}
                  aria-current={active ? "step" : undefined}
                  className="group flex w-full flex-col items-center px-1 pb-4 text-center transition-transform duration-200 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span className="relative flex size-[52px] items-center justify-center">
                    {active && (
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-0 rounded-full bg-gold motion-safe:animate-halo",
                          !inView && "[animation-play-state:paused]",
                        )}
                      />
                    )}
                    <m.span
                      initial={false}
                      animate={{ scale: active ? 1.08 : 1 }}
                      transition={reduced ? { duration: 0 } : spring}
                      className={cn(
                        "relative flex size-full items-center justify-center rounded-full border-2 font-serif text-xl font-semibold",
                        active && "border-gold bg-gold text-navy-deep",
                        done && "border-gold bg-navy text-gold",
                        !active &&
                          !done &&
                          "border-navy-border-strong bg-navy-deep text-on-navy-muted group-hover:border-gold group-hover:text-gold",
                      )}
                    >
                      <span className="sr-only">Step </span>
                      {done ? (
                        <>
                          <Icon icon={CheckIcon} size="md" weight="bold" />
                          <span className="sr-only">{i + 1}, done</span>
                        </>
                      ) : (
                        i + 1
                      )}
                    </m.span>
                  </span>
                  <span
                    className={cn(
                      "mt-4 text-[15px] leading-[1.35] font-semibold",
                      active ? "text-white" : done ? "text-cream" : "text-on-navy-soft",
                    )}
                  >
                    {s.title}
                  </span>
                  <span
                    className={cn(
                      "mt-2 text-[13px] leading-[1.55]",
                      active ? "text-on-navy-body" : "text-on-navy-dim",
                    )}
                  >
                    {s.description}
                  </span>
                  {active && (
                    <m.span
                      layoutId="roadmap-step-marker"
                      transition={reduced ? { duration: 0 } : spring}
                      aria-hidden="true"
                      className="absolute inset-x-6 bottom-0 h-0.5 rounded-full bg-gold"
                    />
                  )}
                </button>
              </RevealItem>
            );
          })}
        </ol>
      </Stagger>
    </div>
  );
}
