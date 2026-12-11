import { automationProcessSection } from "@/content/automation";
import { automationPhases, automationStages, phaseRange } from "@/content/automation-process";
import { cn } from "@/lib/utils";

/** Columns per phase on the 7-column grid: one per stage. */
const spans = automationPhases.map(
  (phase) => automationStages.filter((stage) => stage.phase === phase.id).length,
);
const spanClass = { 1: "col-span-1", 2: "col-span-2", 3: "col-span-3" } as Record<number, string>;

/**
 * UNDERSTAND 1–3 / BUILD 4–5 / RUN 6–7 on a 7-column grid; the current
 * stage's phase fills gold. Below sm the stage ranges are dropped.
 */
export function PhaseBar({ current }: { current: number }) {
  return (
    <ol className="m-0 grid list-none grid-cols-7 gap-2 p-0">
      {automationPhases.map((phase, i) => {
        const on = i === current;
        return (
          <li
            key={phase.id}
            aria-current={on ? "step" : undefined}
            className={cn(
              "flex items-center justify-between gap-2 rounded-panel border px-3 py-2.5 transition-colors duration-200 motion-reduce:transition-none sm:px-4 sm:py-3",
              spanClass[spans[i] ?? 1],
              on ? "border-gold bg-gold" : "border-navy-border bg-navy",
            )}
          >
            <span
              className={cn(
                "text-[11px] font-bold tracking-[0.16em] sm:text-xs",
                on ? "text-navy-deep" : "text-on-navy-body",
              )}
            >
              {phase.label}
            </span>
            <span
              className={cn("hidden text-xs sm:inline", on ? "text-gold-ink" : "text-on-navy-dim")}
            >
              {automationProcessSection.stagesLabel(phaseRange(phase.id))}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
