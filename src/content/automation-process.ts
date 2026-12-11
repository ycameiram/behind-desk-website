import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  ChatCircleTextIcon,
  CodeIcon,
  FileTextIcon,
  FlaskIcon,
  LayoutIcon,
  ListChecksIcon,
  MapTrifoldIcon,
  PulseIcon,
  RocketLaunchIcon,
  TargetIcon,
} from "@phosphor-icons/react/dist/ssr";

/**
 * The automation engagement in seven stages — the ONE source for both the
 * /ai-automation process explorer (AutoProcess.dc.html) and the homepage
 * roadmap's "AI & automation" pathway (Roadmap.dc.html `auto`), which
 * derives from this file (content/roadmap.ts). Copy is verbatim from those
 * two artboards. Unit-tested in automation-process.test.ts.
 */

export type AutomationPhaseId = "understand" | "build" | "run";

export const automationPhases = [
  { id: "understand", label: "UNDERSTAND", name: "Understand" },
  { id: "build", label: "BUILD", name: "Build" },
  { id: "run", label: "RUN", name: "Run" },
] as const satisfies readonly { id: AutomationPhaseId; label: string; name: string }[];

export type AutomationStage = {
  title: string;
  phase: AutomationPhaseId;
  icon: PhosphorIcon;
  description: string;
  whatHappens: readonly string[];
  deliverable: { title: string; icon: PhosphorIcon; items: readonly string[] };
  /** "Your time" meter: 1–3 filled segments plus the label. */
  involvement: { level: 1 | 2 | 3; label: string };
  note?: string;
  optional?: boolean;
  /** Homepage roadmap fields (Roadmap.dc.html `auto`). */
  roadmap: {
    /** Only where the roadmap's shorter wording differs from `description`. */
    description?: string;
    you: readonly string[];
    we: readonly string[];
    outcome: string;
  };
};

export const automationStages: readonly AutomationStage[] = [
  {
    title: "Discovery call",
    phase: "understand",
    icon: ChatCircleTextIcon,
    description:
      "A 30-minute conversation about your goals, your tools and the work that takes up your team’s time.",
    whatHappens: [
      "We learn how your team works today",
      "We point to the processes worth automating first",
      "You get honest advice, even when the answer is “not yet”",
    ],
    deliverable: {
      title: "Shortlist of processes",
      icon: TargetIcon,
      items: ["Top processes by impact", "Tools involved", "Suggested next step"],
    },
    involvement: { level: 1, label: "Low" },
    roadmap: {
      you: ["Tell us how your team works today"],
      we: [
        "Point to the processes worth automating first",
        "Give honest advice, even when the answer is “not yet”",
      ],
      outcome: "A shortlist of processes to automate",
    },
  },
  {
    title: "Process review",
    phase: "understand",
    icon: MapTrifoldIcon,
    description: "We map one process end to end: every step, hand-off, tool and exception.",
    whatHappens: [
      "A working session with the people who do the work",
      "Volumes, timings and pain points recorded",
      "Edge cases and exceptions captured",
    ],
    deliverable: {
      title: "Current-state process map",
      icon: MapTrifoldIcon,
      items: ["Step-by-step map", "Tools and data touched", "Bottlenecks and risks"],
    },
    involvement: { level: 2, label: "Medium" },
    roadmap: {
      you: ["Join a working session with the people who do the work"],
      we: ["Record volumes, timings and pain points", "Capture edge cases and exceptions"],
      outcome: "A current-state process map",
    },
  },
  {
    title: "Blueprint & proposal",
    phase: "understand",
    icon: LayoutIcon,
    description:
      "We design the future workflow and agree exactly what will be built, and for how much.",
    whatHappens: [
      "Future workflow with AI steps and human checkpoints",
      "Tool recommendations and data flow",
      "Fixed scope, milestones and price",
    ],
    deliverable: {
      title: "Automation blueprint",
      icon: LayoutIcon,
      items: ["Workflow diagram", "Human approval points", "Milestones and price"],
    },
    involvement: { level: 2, label: "Medium" },
    note: "Nothing is built until you approve the blueprint and sign the agreement.",
    roadmap: {
      you: ["Review the blueprint", "Approve the scope and sign"],
      we: ["Design AI steps and human checkpoints", "Set fixed scope, milestones and price"],
      outcome: "An approved automation blueprint",
    },
  },
  {
    title: "Build in a sandbox",
    phase: "build",
    icon: CodeIcon,
    description:
      "We build and connect everything in a safe test environment first, never straight into your live systems.",
    whatHappens: [
      "Access limited to what the workflow needs",
      "Test or sandbox accounts used where available",
      "Short demos as each part comes together",
    ],
    deliverable: {
      title: "Working prototype",
      icon: CodeIcon,
      items: ["Live demo of the workflow", "Error alerts configured", "Change log started"],
    },
    involvement: { level: 1, label: "Low" },
    roadmap: {
      description: "We build and connect everything in a safe test environment first.",
      you: ["Grant the access we need, and no more"],
      we: ["Build and integrate in test accounts", "Show short demos as parts come together"],
      outcome: "A working prototype",
    },
  },
  {
    title: "Test & approve",
    phase: "build",
    icon: FlaskIcon,
    description: "We test real scenarios, then your team tries it before anything goes live.",
    whatHappens: [
      "Normal cases, edge cases and failures tested",
      "Your team runs acceptance testing",
      "Fixes made and tested again",
    ],
    deliverable: {
      title: "Signed-off test checklist",
      icon: ListChecksIcon,
      items: ["Scenarios tested", "Issues fixed", "Your approval to launch"],
    },
    involvement: { level: 3, label: "Higher" },
    note: "Your sign-off is required before launch.",
    roadmap: {
      you: ["Run acceptance testing", "Sign off before launch"],
      we: ["Test normal cases, edge cases and failures", "Fix and re-test"],
      outcome: "A signed-off test checklist",
    },
  },
  {
    title: "Launch & handover",
    phase: "run",
    icon: RocketLaunchIcon,
    description:
      "The workflow goes live, we watch the first runs closely and train your team.",
    whatHappens: [
      "Go-live at a time that suits you",
      "First runs monitored closely",
      "Training session for your team",
    ],
    deliverable: {
      title: "Runbook & documentation",
      icon: FileTextIcon,
      items: [
        "How it works, in plain language",
        "What to do if something fails",
        "Accounts and access list",
      ],
    },
    involvement: { level: 2, label: "Medium" },
    roadmap: {
      description: "The workflow goes live, we watch the first runs and train your team.",
      you: ["Approve the go-live time"],
      we: ["Monitor the first runs", "Hand over the runbook and train your team"],
      outcome: "A live workflow and documentation",
    },
  },
  {
    title: "Monitor & optimise",
    phase: "run",
    icon: PulseIcon,
    description:
      "Ongoing care if you want it: monitoring, fixes and improvements as your business changes.",
    whatHappens: [
      "Alerts reviewed and issues fixed",
      "Monthly improvement suggestions",
      "New automations added when you are ready",
    ],
    deliverable: {
      title: "Monthly health report",
      icon: PulseIcon,
      items: ["Runs and errors", "Changes made", "Next improvements"],
    },
    involvement: { level: 1, label: "Low" },
    optional: true,
    roadmap: {
      description: "Optional ongoing care: monitoring, fixes and improvements.",
      you: ["Tell us when your process changes"],
      we: ["Review alerts and fix issues", "Suggest monthly improvements"],
      outcome: "A system that keeps up",
    },
  },
];

/** Index of a phase in automationPhases (0 understand, 1 build, 2 run). */
export function phaseIndex(phase: AutomationPhaseId): 0 | 1 | 2 {
  return phase === "understand" ? 0 : phase === "build" ? 1 : 2;
}

/** First and last stage number (1-based) of a phase, e.g. "1–3". */
export function phaseRange(phase: AutomationPhaseId): string {
  const numbers = automationStages
    .map((stage, i) => (stage.phase === phase ? i + 1 : null))
    .filter((n): n is number => n !== null);
  return `${numbers[0]}–${numbers[numbers.length - 1]}`;
}
