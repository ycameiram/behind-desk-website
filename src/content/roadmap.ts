/**
 * Roadmap data, verbatim from docs/design/reference/Roadmap.dc.html (step
 * titles, phases, descriptions, lists, outcomes) and Mobile.dc.html (the
 * generic 8-step mobile stepper). Unit-tested in roadmap.test.ts.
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

export const roadmapPaths: Record<RoadmapPathId, RoadmapStep[]> = {
  eor: [
    {
      title: "Discovery",
      phase: 0,
      description: "A 30-minute call about your business, the role and how you want to work.",
      you: ["Share the role and your goals", "Tell us if you have already chosen someone"],
      we: ["Explain how our EOR model works", "Answer cost and timing questions"],
      outcome: "A clear answer on whether EOR fits",
    },
    {
      title: "Scope & responsibilities",
      phase: 0,
      description: "We confirm the role, salary, start date and who handles what, in writing.",
      you: ["Confirm salary, benefits and schedule"],
      we: ["Document responsibilities", "Prepare a full cost breakdown"],
      outcome: "Written scope and a full cost estimate",
    },
    {
      title: "Agreement",
      phase: 1,
      description: "You review and sign the EOR service agreement.",
      you: ["Review the terms", "Sign the agreement"],
      we: ["Walk you through any clause you ask about"],
      outcome: "Signed agreement and confirmed fees",
    },
    {
      title: "Your professional",
      phase: 1,
      description: "Bring the person you have chosen, or ask us to recruit for US$300 one-off.",
      you: ["Nominate your candidate, or approve a role brief", "Interview shortlisted candidates"],
      we: [
        "Confirm the role and employment details",
        "Source and screen candidates, if requested",
      ],
      outcome: "Your professional confirmed",
    },
    {
      title: "Documents & onboarding",
      phase: 1,
      description: "Employment contract, onboarding paperwork and employee records.",
      you: ["Share onboarding and system access needs"],
      we: ["Issue the employment contract", "Collect documents and set up records"],
      outcome: "Professional onboarded",
    },
    {
      title: "Payroll & statutory setup",
      phase: 1,
      description: "Payroll and government contributions are put in place.",
      you: ["Fund the first payroll as agreed"],
      we: ["Set up payroll", "Register SSS, PhilHealth and Pag-IBIG contributions"],
      outcome: "Ready for the first pay cycle",
    },
    {
      title: "Employment starts",
      phase: 2,
      description: "Your professional begins working with your team.",
      you: ["Direct daily work and priorities", "Provide tools and system access"],
      we: ["Confirm the start and check in after week one"],
      outcome: "Work begins under your direction",
    },
    {
      title: "Ongoing administration",
      phase: 2,
      description: "Monthly payroll, contributions, 13th-month pay and records.",
      you: ["Manage performance and priorities", "Approve leave as agreed"],
      we: ["Run payroll and remittances", "Keep records and agreed HR administration"],
      outcome: "One predictable monthly invoice",
    },
  ],
  talent: [
    {
      title: "Discovery",
      phase: 0,
      description: "We learn about your team, workload and the skills you need.",
      you: ["Describe the work and the outcomes you want"],
      we: ["Recommend an engagement model"],
      outcome: "A recommended model and next steps",
    },
    {
      title: "Role & scope",
      phase: 0,
      description: "Hours, responsibilities, tools, budget and how success is measured.",
      you: ["Confirm hours, tools and budget"],
      we: ["Write the role brief", "Confirm pricing"],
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
      you: ["Set priorities for the work"],
      we: ["Check in closely during the first weeks"],
      outcome: "Work underway",
    },
    {
      title: "Ongoing coordination",
      phase: 2,
      description: "Regular check-ins, billing and support as your needs change.",
      you: ["Share feedback"],
      we: ["Coordinate the service", "Help you scale up or down"],
      outcome: "Support that adjusts with you",
    },
  ],
  auto: [
    {
      title: "Discovery",
      phase: 0,
      description: "We talk through the process you want to improve.",
      you: ["Describe the process and pain points"],
      we: ["Identify likely quick wins"],
      outcome: "A shared understanding of the goal",
    },
    {
      title: "Process review",
      phase: 0,
      description: "We map how the work happens today.",
      you: ["Walk us through current tools"],
      we: ["Map steps, systems and handoffs"],
      outcome: "A current-state process map",
    },
    {
      title: "Solution proposal",
      phase: 0,
      description: "A proposed workflow, tools, milestones and fixed price.",
      you: ["Review the proposal"],
      we: ["Recommend tools and approach", "Define a fixed scope"],
      outcome: "A proposal with fixed scope and price",
    },
    {
      title: "Agreement",
      phase: 1,
      description: "Agreement signed and milestones confirmed.",
      you: ["Sign the agreement and pay the deposit"],
      we: ["Confirm milestones and contacts"],
      outcome: "Project scheduled",
    },
    {
      title: "Access & plan",
      phase: 1,
      description: "Secure, limited access to the systems we will connect.",
      you: ["Grant the access we need, and no more"],
      we: ["Confirm the build plan and test approach"],
      outcome: "Build plan approved",
    },
    {
      title: "Build & test",
      phase: 1,
      description: "We build, connect and test against agreed scenarios.",
      you: ["Test and give feedback"],
      we: ["Build and integrate", "Fix issues found in testing"],
      outcome: "A tested workflow",
    },
    {
      title: "Launch & handover",
      phase: 2,
      description: "The solution goes live with documentation.",
      you: ["Approve go-live"],
      we: ["Launch", "Document and train your team"],
      outcome: "Live workflow and handover notes",
    },
    {
      title: "Maintenance",
      phase: 2,
      description: "Optional monitoring, fixes and improvements, if included.",
      you: ["Tell us when your process changes"],
      we: ["Monitor and maintain", "Suggest improvements"],
      outcome: "A system that keeps up",
    },
  ],
};

export const roadmapTabs: { id: RoadmapPathId; label: string }[] = [
  { id: "eor", label: "Employer of Record" },
  { id: "talent", label: "Outsourcing & talent" },
  { id: "auto", label: "AI & automation" },
];

export const roadmapDefaults = {
  heading: "From first call to ongoing support.",
  intro: "Choose a service to see exactly what happens at each step, who does what, and what you get.",
  footerNote:
    "Timelines depend on the role and scope; we confirm yours in writing. Candidate availability is never guaranteed.",
  footerCta: "Start with step 1: book a discovery call →",
} as const;

/** Mobile vertical stepper (Mobile.dc.html "HOW IT WORKS"), service-agnostic. */
export const roadmapGenericSteps: { title: string; text: string }[] = [
  { title: "Discover", text: "Book a call; we learn your goals." },
  { title: "Define", text: "Scope, model, timeline and budget." },
  { title: "Recommend", text: "Proposed solution and pricing." },
  { title: "Agree", text: "Sign the service agreement." },
  { title: "Select or plan", text: "Choose your professional or build plan." },
  { title: "Set up", text: "Documents, access and configuration." },
  { title: "Launch", text: "Work begins or your solution goes live." },
  { title: "Ongoing support", text: "Administration or optimisation, as agreed." },
];

/** Mobile pathway tab labels (Mobile.dc.html "Your pathway"). */
export const roadmapMobileTabLabels: Record<RoadmapPathId, string> = {
  eor: "EOR",
  talent: "Talent",
  auto: "Automation",
};
