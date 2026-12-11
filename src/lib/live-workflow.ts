/**
 * State for the hero's live workflow example (AutoLiveFlow.dc.html). A tick
 * counter walks through the steps one at a time, holds on "completed" for
 * three ticks, then starts again: with six steps the cycle is 0..8.
 * Pure so the component stays a thin view and the timing is unit-tested.
 */

export type StepStatus = "done" | "running" | "waiting" | "queued";
export type WorkflowStatus = "running" | "approval" | "done";

/** Ticks spent on the completed state before the loop restarts. */
export const COMPLETED_HOLD = 3;

/** The artboard starts mid-run, on the human-approval step. */
export const INITIAL_TICK = 3;

export function cycleLength(stepCount: number): number {
  return stepCount + COMPLETED_HOLD;
}

export function nextTick(tick: number, stepCount: number): number {
  return (tick + 1) % cycleLength(stepCount);
}

export type WorkflowView = {
  /** Steps finished so far (0..stepCount). */
  active: number;
  steps: StepStatus[];
  status: WorkflowStatus;
  /** Indices of finished steps for the log, newest first, at most three. */
  log: number[];
};

export function deriveWorkflow(tick: number, stepCount: number, humanStep: number): WorkflowView {
  const active = Math.min(Math.max(tick, 0), stepCount);
  const steps = Array.from({ length: stepCount }, (_, i): StepStatus => {
    if (i < active) return "done";
    if (i === active) return i === humanStep ? "waiting" : "running";
    return "queued";
  });
  const status: WorkflowStatus =
    active >= stepCount ? "done" : active === humanStep ? "approval" : "running";
  const log = Array.from({ length: active }, (_, i) => i)
    .reverse()
    .slice(0, 3);
  return { active, steps, status, log };
}
