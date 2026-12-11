import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";

import { Icon } from "@/components/ui/icon";
import type { StepStatus } from "@/lib/live-workflow";
import { cn } from "@/lib/utils";

/** Gold status dot with a growing, fading ring; hidden ring when paused. */
export function PulseDot() {
  return (
    <span aria-hidden="true" className="relative inline-flex size-[7px] shrink-0">
      <span className="absolute inset-0 rounded-full bg-gold group-data-[paused=true]/wf:hidden motion-safe:animate-pulse-ring" />
      <span className="relative size-[7px] rounded-full bg-gold" />
    </span>
  );
}

type WorkflowRowProps = {
  kind: string;
  label: string;
  icon: ReactNode;
  status: StepStatus;
  states: Record<StepStatus, string>;
  /** Whether this step waits for a person ("WAITING FOR YOU" instead of "RUNNING"). */
  human: boolean;
};

/**
 * One workflow step. Only background and border colours change between
 * states (CSS, 350ms); text and icon colours swap instantly. Queued text
 * uses on-navy-dim (5.5:1 on navy).
 */
export function WorkflowRow({ kind, label, icon, status, states, human }: WorkflowRowProps) {
  const lit = status !== "queued";
  // Every label this row can show is stacked in one grid cell, so the column
  // keeps the widest one's width and the row never reflows between states.
  const reachable: StepStatus[] = ["done", human ? "waiting" : "running", "queued"];
  const current = status === "running" || status === "waiting";
  return (
    <li
      className={cn(
        "flex items-center gap-3 rounded-tile border px-2.5 py-2.5 transition-[background-color,border-color] duration-[350ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none sm:gap-3.5 sm:px-3",
        current
          ? "border-gold bg-navy-raised"
          : status === "done"
            ? "border-navy-border bg-transparent"
            : "border-transparent bg-transparent",
      )}
    >
      <span
        className={cn(
          "flex size-9 flex-none items-center justify-center rounded-panel text-gold",
          lit ? "bg-navy-raised" : "bg-navy-panel",
        )}
      >
        <span className={lit ? undefined : "opacity-55"}>{icon}</span>
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            "block text-[11px] font-semibold tracking-[0.14em]",
            lit ? "text-gold" : "text-on-navy-dim",
          )}
        >
          {kind}
        </span>
        <span
          className={cn(
            "mt-0.5 block text-sm font-semibold",
            lit ? "text-white" : "text-on-navy-muted",
          )}
        >
          {label}
        </span>
      </span>
      <span className="grid flex-none justify-items-end text-[11px] font-semibold tracking-[0.06em]">
        {reachable.map((key) => (
          <span
            key={key}
            className={cn(
              "inline-flex items-center gap-1.5 [grid-area:1/1]",
              key !== status && "invisible",
              current ? "text-gold" : status === "done" ? "text-on-navy-body" : "text-on-navy-dim",
            )}
          >
            {key === "done" && (
              <Icon icon={CheckIcon} size="sm" weight="bold" className="size-3.5 text-gold" />
            )}
            {(key === "running" || key === "waiting") && <PulseDot />}
            {states[key]}
          </span>
        ))}
      </span>
    </li>
  );
}
