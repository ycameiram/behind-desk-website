"use client";

import { m } from "motion/react";
import { useRef, useState } from "react";

import { Beam } from "@/components/motion/beam";
import { DeskMessages } from "@/components/sections/shared/desk/desk-messages";
import { DeskSteps } from "@/components/sections/shared/desk/desk-steps";
import { Button } from "@/components/ui/button";
import { deskDemoCopy, deskScenarios } from "@/content/shared/desk-demo";
import { panelVariants, tween } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * "Look behind the desk": pick an everyday situation, then step through it.
 * Each step lights up one piece of work below the gold line and the message
 * the customer sees because of it above; a gold light links the two.
 */
export function DeskDemo({ set }: { set: keyof typeof deskScenarios }) {
  const scenarios = deskScenarios[set];
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [step, setStep] = useState(1);
  /** Counts presses: the light only travels when the visitor asks for a step. */
  const [presses, setPresses] = useState(0);
  const frameRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);
  const stepRef = useRef<HTMLLIElement>(null);

  const scenario = scenarios[scenarioIndex] ?? scenarios[0];
  const last = step >= scenario.steps.length - 1;

  return (
    <div>
      <div role="group" aria-label={deskDemoCopy.choose} className="mb-5 flex flex-wrap gap-2">
        {scenarios.map((item, i) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={i === scenarioIndex}
            onClick={() => {
              setScenarioIndex(i);
              setStep(1);
              setPresses(0);
            }}
            className={cn(
              "min-h-12 rounded-button border-[1.5px] border-navy px-5 text-base font-semibold transition-colors duration-200",
              i === scenarioIndex ? "bg-navy text-white" : "bg-white text-navy hover:bg-sand",
            )}
          >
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
            initial={presses === 0 && scenarioIndex === 0 ? false : "enter"}
            animate="center"
            transition={tween(0.35)}
            className="flex flex-col gap-6 p-5.5 md:flex-row md:gap-12 md:p-10"
          >
            <div className="md:w-[300px] md:flex-none">
              <h3 className="text-navy">{deskDemoCopy.front}</h3>
              <p className="mt-2">{scenario.front}</p>
              <p className="mt-3.5 text-sm text-muted">{deskDemoCopy.note}</p>
            </div>
            <DeskMessages messages={scenario.messages} shown={step + 1} lastRef={messageRef} />
          </m.div>
        </div>

        {/* Below lg a new message makes room for itself: the desk slides down. */}
        <m.div
          layout="position"
          layoutDependency={`${scenarioIndex}-${step}`}
          transition={tween(0.35)}
        >
          <div aria-hidden="true" className="h-1.5 bg-gold" />

          <div className="surface-navy p-5.5 text-on-navy-body md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3.5">
              <h3>{deskDemoCopy.behind}</h3>
              <Button
                type="button"
                variant="gold"
                size="lg"
                className="max-sm:w-full"
                onClick={() => {
                  setStep(last ? 0 : step + 1);
                  setPresses(presses + 1);
                }}
              >
                {last ? deskDemoCopy.restart : deskDemoCopy.next}
              </Button>
            </div>
            <DeskSteps
              key={scenario.label}
              steps={scenario.steps}
              current={step}
              currentRef={stepRef}
            />
          </div>
        </m.div>

        {presses > 0 && (
          <Beam
            containerRef={frameRef}
            fromRef={messageRef}
            toRef={stepRef}
            runKey={presses}
            className="hidden lg:block"
          />
        )}
      </div>
    </div>
  );
}
