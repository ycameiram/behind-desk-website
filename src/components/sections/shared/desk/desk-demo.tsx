"use client";

import { PauseIcon, PlayIcon } from "@phosphor-icons/react/dist/ssr";
import { m, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { DeskMessages } from "@/components/sections/shared/desk/desk-messages";
import { DeskSteps } from "@/components/sections/shared/desk/desk-steps";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import { deskDemoCopy, deskScenarios } from "@/content/shared/desk-demo";
import { deskDelay, nextDeskPosition, type DeskPosition } from "@/lib/desk-autoplay";
import { panelVariants, tween } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * "Look behind the desk": everyday situations that play by themselves while
 * the demo is on screen. Each step lights up one piece of work below the gold
 * line and the message the customer sees because of it above, labelled with
 * who answered; replies show typing dots first, and each example ends on what
 * the business gained. Pause stops it (WCAG 2.2.2); with reduced motion it
 * starts paused, with no dots.
 */
export function DeskDemo({ set }: { set: keyof typeof deskScenarios }) {
  const scenarios = deskScenarios[set];
  const stepCounts = scenarios.map((s) => s.steps.length);
  const [position, setPosition] = useState<DeskPosition>({ scenario: 0, step: 1 });
  /** Steps taken so far: the first panel does not slide in. */
  const [moves, setMoves] = useState(0);
  const [choice, setChoice] = useState<boolean | null>(null);
  // Reduced motion is only known in the browser: read it after hydration,
  // or the first render ("Play") would not match the server's ("Pause").
  const hydrated = useHydrated();
  const prefersReduced = useReducedMotion();
  const reduced = hydrated && prefersReduced === true;
  const frameRef = useRef<HTMLDivElement>(null);
  const inView = useInView(frameRef, { amount: 0.35 });

  const playing = choice ?? !reduced;
  const running = playing && inView;
  const scenario = scenarios[position.scenario] ?? scenarios[0];
  const { step } = position;
  const delay = deskDelay(position, stepCounts);

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      const counts = deskScenarios[set].map((s) => s.steps.length);
      setPosition((current) => nextDeskPosition(current, counts));
      setMoves((n) => n + 1);
    }, delay);
    return () => window.clearTimeout(id);
  }, [running, delay, position, set]);

  return (
    <div>
      <div role="group" aria-label={deskDemoCopy.choose} className="mb-5 flex flex-wrap gap-2">
        {scenarios.map((item, i) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={i === position.scenario}
            onClick={() => setPosition({ scenario: i, step: 0 })}
            className={cn(
              "inline-flex min-h-12 items-center gap-2.5 rounded-button border-[1.5px] border-navy px-5 text-base font-semibold transition-colors duration-200",
              i === position.scenario ? "bg-navy text-white" : "bg-white text-navy hover:bg-sand",
            )}
          >
            <Icon
              icon={item.icon}
              size="md"
              weight="duotone"
              className={i === position.scenario ? "text-gold" : "text-navy"}
            />
            {item.label}
          </button>
        ))}
      </div>

      <div
        ref={frameRef}
        className="relative overflow-hidden rounded-card-sm border border-navy bg-navy"
      >
        <div className="bg-white">
          <m.div
            key={scenario.label}
            custom={1}
            variants={panelVariants.x}
            initial={moves === 0 && position.scenario === 0 ? false : "enter"}
            animate="center"
            transition={tween(0.35)}
            className="flex flex-col gap-6 p-5.5 md:flex-row md:gap-12 md:p-10"
          >
            <div className="md:w-[300px] md:flex-none">
              <h3 className="text-navy">{deskDemoCopy.front}</h3>
              <p className="mt-2">{scenario.front}</p>
              <p className="mt-3.5 text-sm text-muted">{deskDemoCopy.note}</p>
            </div>
            <DeskMessages
              messages={scenario.messages}
              shown={step + 1}
              typing={running && !reduced}
              result={scenario.result}
              announce={!playing}
            />
          </m.div>
        </div>

        {/* Below lg a new message makes room for itself: the desk slides down. */}
        <m.div
          layout="position"
          layoutDependency={`${position.scenario}-${step}`}
          transition={tween(0.35)}
        >
          <div aria-hidden="true" className="h-1.5 bg-gold" />

          <div className="surface-navy p-5.5 text-on-navy-body md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3.5">
              <h3>{deskDemoCopy.behind}</h3>
              <Button
                type="button"
                variant="onNavyOutline"
                className="max-sm:w-full"
                onClick={() => setChoice(!playing)}
              >
                <Icon icon={playing ? PauseIcon : PlayIcon} size="md" weight="bold" />
                {playing ? deskDemoCopy.pause : deskDemoCopy.play}
              </Button>
            </div>
            <DeskSteps
              key={scenario.label}
              steps={scenario.steps}
              current={step}
              filling={running && !reduced ? { index: step + 1, ms: delay } : null}
            />
          </div>
        </m.div>
      </div>
    </div>
  );
}
