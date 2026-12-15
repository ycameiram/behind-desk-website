"use client";

import { useInView, useReducedMotion } from "motion/react";
import { type ReactNode, useEffect, useReducer, useRef, useState } from "react";

import { MotionToggle } from "@/components/ui/motion-toggle";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import {
  deriveWorkflow,
  INITIAL_TICK,
  nextTick,
  type StepStatus,
  type WorkflowStatus,
} from "@/lib/live-workflow";

import { PulseDot, WorkflowRow } from "./live-workflow-row";

export type LiveWorkflowStep = { kind: string; label: string; log: string; icon: ReactNode };

type LiveWorkflowProps = {
  title: string;
  subtitle: string;
  headerIcon: ReactNode;
  /** Full-sentence description; the animated card is one role="img". */
  ariaLabel: string;
  steps: readonly LiveWorkflowStep[];
  humanStep: number;
  times: readonly string[];
  idleLog: { time: string; text: string };
  logHeading: string;
  status: Record<WorkflowStatus, string>;
  states: Record<StepStatus, string>;
  footnote: string;
  pauseLabel: string;
  playLabel: string;
};

const TICK_MS = 1500;

/**
 * Hero "live workflow" (AutoLiveFlow.dc.html): steps light up one by one
 * every 1.5s, the human step shows "WAITING FOR YOU", the log keeps the
 * latest three entries. One interval, running only while visible, in view,
 * not hovered and not paused; reduced motion shows the completed state.
 * Fixed height: rows never reflow between states.
 */
export function LiveWorkflow(props: LiveWorkflowProps) {
  const { steps, humanStep, times, states } = props;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  // Reduced motion shows the completed state, which differs from the server
  // HTML; switch only after hydration so React doesn't throw a mismatch.
  const prefersReduced = useReducedMotion();
  const reduced = useHydrated() && prefersReduced === true;
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const [tick, advance] = useReducer((t: number) => nextTick(t, steps.length), INITIAL_TICK);

  useEffect(() => {
    const update = () => setPageHidden(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  const running = !reduced && !userPaused && !hovered && !pageHidden && inView;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(advance, TICK_MS);
    return () => window.clearInterval(id);
  }, [running]);

  const view = deriveWorkflow(reduced ? steps.length : tick, steps.length, humanStep);
  const log = view.log.length
    ? view.log.map((i) => ({ time: times[i] ?? "", text: `✓ ${steps[i]?.log ?? ""}` }))
    : [props.idleLog];

  return (
    <div
      ref={ref}
      data-paused={!running}
      className="group/wf rounded-[20px] border border-navy-border bg-navy p-4 text-white shadow-hero-card sm:p-6"
    >
      <div
        role="img"
        aria-label={props.ariaLabel}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <div className="flex items-center justify-between gap-3 border-b border-navy-border pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-[9px] bg-navy-raised text-gold">
              {props.headerIcon}
            </span>
            <div>
              <div className="text-sm font-semibold">{props.title}</div>
              <div className="text-xs text-on-navy-dim">{props.subtitle}</div>
            </div>
          </div>
          <span className="inline-flex flex-none items-center gap-2 rounded-full border border-navy-line bg-navy-raised px-2.5 py-1.5 text-xs font-semibold text-gold">
            <PulseDot />
            {props.status[view.status]}
          </span>
        </div>
        <ol className="m-0 mt-4 flex list-none flex-col gap-1.5 p-0">
          {steps.map((step, i) => (
            <WorkflowRow
              key={step.kind}
              kind={step.kind}
              label={step.label}
              icon={step.icon}
              status={view.steps[i] ?? "queued"}
              states={states}
              human={i === humanStep}
            />
          ))}
        </ol>
        <div className="mt-4 min-h-[92px] rounded-tile border border-navy-border bg-navy-deep px-4 py-3.5 font-mono text-xs leading-[1.7] text-on-navy-muted">
          <div className="mb-1 text-on-navy-dim">{props.logHeading}</div>
          {log.map((line) => (
            <div key={line.time} className="truncate">
              <span className="text-gold">{line.time}</span>&nbsp; {line.text}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="m-0 text-xs text-on-navy-dim">{props.footnote}</p>
        <MotionToggle
          paused={userPaused}
          onToggle={() => setUserPaused((p) => !p)}
          pauseLabel={props.pauseLabel}
          playLabel={props.playLabel}
          compact
          className="motion-reduce:hidden"
        />
      </div>
    </div>
  );
}
