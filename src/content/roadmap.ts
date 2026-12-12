import { automationStages, phaseIndex, type AutomationStage } from "@/content/automation-process";

/**
 * Roadmap data: five steps per pathway (shortened from Roadmap.dc.html on
 * founder request, 2026-12-12). The `auto` pathway derives from
 * content/automation-process.ts, the single source for the automation
 * stages. Unit-tested in roadmap.test.ts.
 */

export const roadmapPhases = [
  "GETTING STARTED",
  "AGREEMENT & SET-UP",
  "WORKING TOGETHER",
] as const;

export type RoadmapPhaseIndex = 0 | 1 | 2;

export type RoadmapStep = {
  title: string;
  phase: RoadmapPhaseIndex;
  description: string;
  you: string[];
  we: string[];
  outcome: string;
};

export type RoadmapPathId = "eor" | "talent" | "auto";

/** An automation stage as a roadmap step (shorter roadmap wording where set). */
function toRoadmapStep(stage: AutomationStage): RoadmapStep {
  return {
    title: stage.title,
    phase: phaseIndex(stage.phase),
    description: stage.roadmap.description ?? stage.description,
    you: [...stage.roadmap.you],
    we: [...stage.roadmap.we],
    outcome: stage.roadmap.outcome,
  };
}

/** Two consecutive automation stages as one roadmap step (5-step roadmap). */
function mergeStages(
  first: AutomationStage,
  second: AutomationStage,
  copy: { title: string; description: string; outcome: string },
): RoadmapStep {
  const a = toRoadmapStep(first);
  const b = toRoadmapStep(second);
  return { ...copy, phase: a.phase, you: [...a.you, ...b.you], we: [...a.we, ...b.we] };
}

const [discoveryCall, processReview, blueprint, build, test, launch, monitor] = automationStages;

/**
 * Five steps per pathway (founder request, 2026-12-12). EOR titles and
 * descriptions are the founder's wording, verbatim; the who-does-what lists
 * and outcomes are carried over from the earlier eight-step roadmap.
 */
export const roadmapPaths: Record<RoadmapPathId, RoadmapStep[]> = {
  eor: [
    {
      title: "Confirm your requirements",
      phase: 0,
      description:
        "Confirm your selected professional, employment terms, compensation and intended start date.",
      you: [
        "Share the role and your goals",
        "Nominate your candidate, or approve a role brief",
        "Confirm salary, benefits and schedule",
      ],
      we: ["Explain how our EOR model works", "Prepare a full cost breakdown"],
      outcome: "Written scope and a full cost estimate",
    },
    {
      title: "Finalize your agreement",
      phase: 1,
      description:
        "Review and sign the service agreement and complete the agreed funding requirements.",
      you: ["Review the terms", "Sign the agreement", "Fund the first payroll as agreed"],
      we: ["Walk you through any clause you ask about"],
      outcome: "Signed agreement and confirmed fees",
    },
    {
      title: "Prepare employment documents",
      phase: 1,
      description:
        "Coordinate employment documentation, required information and contract signing.",
      you: ["Share onboarding and system access needs"],
      we: ["Issue the employment contract", "Collect documents and set up records"],
      outcome: "Your professional confirmed",
    },
    {
      title: "Set up employment",
      phase: 1,
      description: "Coordinate payroll, applicable registrations, onboarding and employee records.",
      you: ["Provide tools and system access"],
      we: ["Set up payroll", "Register SSS, PhilHealth and Pag-IBIG contributions"],
      outcome: "Ready for the first pay cycle",
    },
    {
      title: "Welcome your new team member",
      phase: 2,
      description:
        "Your professional begins work, with ongoing employment administration and support as agreed.",
      you: ["Direct daily work and priorities", "Approve leave as agreed"],
      we: ["Confirm the start and check in after week one", "Run payroll and remittances"],
      outcome: "Work begins under your direction",
    },
  ],
  talent: [
    {
      title: "Discovery & role brief",
      phase: 0,
      description: "We learn about your team, workload and the skills you need.",
      you: ["Describe the work and the outcomes you want", "Confirm hours, tools and budget"],
      we: ["Recommend an engagement model", "Write the role brief"],
      outcome: "An approved role brief",
    },
    {
      title: "Sourcing & screening",
      phase: 1,
      description: "We search and screen against your brief.",
      you: ["Answer questions as candidates come in"],
      we: ["Skills testing", "Interviews and reference checks"],
      outcome: "A shortlist of screened candidates",
    },
    {
      title: "Interviews & selection",
      phase: 1,
      description: "You meet the shortlist and make the choice.",
      you: ["Interview candidates", "Make the final decision"],
      we: ["Schedule interviews", "Share our screening notes"],
      outcome: "Your professional selected",
    },
    {
      title: "Agreement & onboarding",
      phase: 1,
      description: "Service agreement signed; onboarding and access set up.",
      you: ["Sign the service agreement", "Provide system access"],
      we: ["Onboard your professional", "Agree communication routines"],
      outcome: "Ready to start",
    },
    {
      title: "Service begins",
      phase: 2,
      description: "Your dedicated professional starts working with your team.",
      you: ["Set priorities for the work", "Share feedback"],
      we: ["Check in closely during the first weeks", "Help you scale up or down"],
      outcome: "Support that adjusts with you",
    },
  ],
  auto: [
    mergeStages(discoveryCall!, processReview!, {
      title: "Discovery & process review",
      description: "A 30-minute call about your goals, then we map one process end to end.",
      outcome: "A current-state process map",
    }),
    toRoadmapStep(blueprint!),
    toRoadmapStep(build!),
    toRoadmapStep(test!),
    mergeStages(launch!, monitor!, {
      title: "Launch & optimise",
      description:
        "The workflow goes live, we train your team, then keep improving it if you want.",
      outcome: "A live workflow that keeps up",
    }),
  ],
};

export const roadmapTabs: { id: RoadmapPathId; label: string }[] = [
  { id: "eor", label: "Employer of Record" },
  { id: "talent", label: "Outsourcing & talent" },
  { id: "auto", label: "AI & automation" },
];

export const roadmapDefaults = {
  eyebrow: "HOW IT WORKS",
  heading: "From first call to ongoing support.",
  intro: "Choose a service to see exactly what happens at each step, who does what, and what you get.",
  footerCta: "Start with step 1: book a discovery call →",
} as const;

/** Mobile pathway tab labels (Mobile.dc.html "Your pathway"). */
export const roadmapMobileTabLabels: Record<RoadmapPathId, string> = {
  eor: "EOR",
  talent: "Talent",
  auto: "Automation",
};
