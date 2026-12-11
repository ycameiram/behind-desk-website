import {
  ArrowsClockwiseIcon,
  BellIcon,
  CalendarBlankIcon,
  ChartLineIcon,
  ChatCircleTextIcon,
  CheckIcon,
  ClipboardTextIcon,
  CodeIcon,
  DatabaseIcon,
  EyeIcon,
  FileTextIcon,
  FlaskIcon,
  FlowArrowIcon,
  LayoutIcon,
  LightningIcon,
  LockKeyIcon,
  PlugIcon,
  PulseIcon,
  ReceiptIcon,
  RobotIcon,
  RocketLaunchIcon,
  ShieldCheckIcon,
  SparkleIcon,
  TargetIcon,
  UserCheckIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";

import { siteConfig } from "@/config/site";
import type { FinderTaskId } from "@/lib/automation-finder";

/**
 * AI & Automation page copy — verbatim from Automation.dc.html (the v2
 * artboard) and its components AutoLiveFlow / AutoFinder / AutoProcess.
 * Icons are the Phosphor equivalents of the design's line icons (approved
 * change 1, mapping logged in docs/design/automation/PROGRESS.md). The
 * seven process stages live in content/automation-process.ts; finder
 * recommendations in lib/automation-finder.ts.
 */

export const automationMeta = {
  title: "AI & Automation Services",
  /** Brief's description trimmed to ≤160 characters (dropped "Find your first automations."). */
  description:
    "AI-powered workflows, CRM systems and integrations built around how your business works, with human approval at every step that matters.",
  path: "/ai-automation",
} as const;

/* ---------------------------------- Hero ---------------------------------- */

export const automationHero = {
  breadcrumb: { home: "Home", current: "AI & Automation" },
  eyebrow: "03 · AUTOMATE · AI & BUSINESS SYSTEMS",
  eyebrowIcon: SparkleIcon,
  heading: { pre: "Put your busywork on ", highlight: "autopilot", post: "." },
  lead: "We design, build and run AI-powered workflows, CRM systems and integrations around how your business actually works, with a person in control at every step that matters.",
  primaryCta: { label: "Find your first automations", href: "#finder" },
  secondaryCta: { label: "Book a discovery call", href: siteConfig.calendlyUrl },
  proofChips: [
    { icon: UserCheckIcon, label: "Human approval built in" },
    { icon: FlaskIcon, label: "Tested before launch" },
    { icon: FileTextIcon, label: "Documented handover" },
  ],
} as const;

/* ------------------------------ Live workflow ------------------------------ */

export const liveWorkflow = {
  title: "New enquiry → booked call",
  subtitle: "Example workflow",
  icon: FlowArrowIcon,
  ariaLabel:
    "Illustrative example: a new website enquiry is added to the CRM, an AI assistant drafts a reply from your FAQs, your team approves it, a discovery call is booked and the pipeline dashboard updates.",
  steps: [
    { kind: "TRIGGER", label: "New enquiry from your website", icon: FileTextIcon, log: "Form received" },
    { kind: "CRM", label: "Contact and deal created", icon: DatabaseIcon, log: "Added to CRM" },
    { kind: "AI ASSISTANT", label: "Reply drafted from your FAQs", icon: SparkleIcon, log: "Reply drafted" },
    { kind: "HUMAN CHECK", label: "Approved by your team", icon: UserCheckIcon, log: "Reply approved and sent" },
    { kind: "SCHEDULING", label: "Discovery call booked", icon: CalendarBlankIcon, log: "Call booked" },
    { kind: "REPORTING", label: "Pipeline dashboard updated", icon: ChartLineIcon, log: "Dashboard updated" },
  ],
  /** Index of the step that waits for a person. */
  humanStep: 3,
  times: ["09:41:02", "09:41:03", "09:41:05", "09:46:18", "09:46:20", "09:46:21"],
  idleLog: { time: "09:41:00", text: "waiting for a new enquiry…" },
  logHeading: "activity log",
  status: { running: "Running", approval: "Needs approval", done: "Completed" },
  states: { done: "DONE", running: "RUNNING", waiting: "WAITING FOR YOU", queued: "QUEUED" },
  footnote: "Illustrative example. Every workflow is designed around your process.",
} as const;

/** Pause controls (WCAG 2.2.2) for the live workflow and the tool marquee. */
export const motionToggle = { pause: "Pause animation", play: "Play animation" } as const;

export const toolMarquee = { ariaLabel: "Platforms we work with" } as const;

/* -------------------------------- Sub-nav --------------------------------- */

export const automationSubNav = {
  ariaLabel: "On this page",
  links: [
    { id: "capabilities", label: "Capabilities", href: "#capabilities" },
    { id: "finder", label: "Find your automations", href: "#finder" },
    { id: "use-cases", label: "Use cases", href: "#use-cases" },
    { id: "process", label: "How we work", href: "#process" },
    { id: "guardrails", label: "Guardrails", href: "#guardrails" },
    { id: "engage", label: "Ways to engage", href: "#engage" },
    { id: "faq", label: "FAQ", href: "#faq" },
  ],
} as const;

/* -------------------------------- Outcomes -------------------------------- */

export const automationOutcomes = {
  heading: "Your team wasn't hired to copy and paste.",
  intro:
    "Automation takes the repetitive work off their desks, so they can spend their time on clients and decisions.",
  items: [
    {
      icon: LightningIcon,
      title: "Faster responses",
      text: "Enquiries get a reply drafted the moment they arrive, not hours later.",
    },
    {
      icon: CheckIcon,
      title: "Fewer errors",
      text: "Data moves between systems without anyone retyping it.",
    },
    {
      icon: EyeIcon,
      title: "Clear visibility",
      text: "Dashboards show where every lead, client and task stands.",
    },
  ],
} as const;

/* ---------------------------- Capability bento ----------------------------- */

export const automationBento = {
  id: "capabilities",
  eyebrow: "WHAT WE BUILD",
  heading: "AI and automation across your whole operation.",
  assistants: {
    icon: RobotIcon,
    title: "AI assistants & agents",
    text: "Chat and voice assistants that answer from your approved content, qualify enquiries, draft replies and hand over to a person when they should.",
    chips: ["Website chat", "Email drafts", "Voice agents", "Internal knowledge"],
    preview: {
      question: "Do you handle payroll for staff in the Philippines?",
      draftLabel: "AI DRAFT · WAITING FOR APPROVAL",
      draftIcon: SparkleIcon,
      draft:
        "Yes. Under our Employer of Record service we handle payroll, statutory contributions and 13th-month pay. Would you like a cost estimate?",
      source: "Source: EOR FAQ · 2 matching answers",
      approve: "Approve & send",
      edit: "Edit",
      label: "Illustrative example",
    },
  },
  workflow: {
    icon: FlowArrowIcon,
    title: "Workflow automation",
    text: "Approvals, hand-offs, reminders and follow-ups that run the same way every time.",
    nodes: ["Trigger", "If / then", "Action"],
  },
  crm: {
    icon: DatabaseIcon,
    title: "CRM & pipelines",
    text: "Setup, clean-up and administration in GoHighLevel or the CRM you already use.",
    columns: ["NEW", "QUALIFIED", "BOOKED"],
  },
  integrations: {
    icon: PlugIcon,
    title: "Integrations & APIs",
    text: "Your tools talking to each other, so data moves without retyping.",
    hub: ["CRM", "Email", "Calendar", "Forms", "Your data", "Accounting"],
    /** The highlighted centre cell. */
    center: "Your data",
  },
  reporting: {
    icon: ChartLineIcon,
    title: "Reporting & dashboards",
    text: "Live dashboards and weekly summaries that build themselves.",
  },
  documents: {
    icon: FileTextIcon,
    title: "Document & data processing",
    text: "Details pulled from forms, invoices and PDFs into your systems, checked by a person.",
    fields: [
      { label: "Invoice no.", value: "Extracted ✓", review: false },
      { label: "Amount due", value: "Extracted ✓", review: false },
      { label: "Due date", value: "Needs review", review: true },
    ],
  },
  monitoring: {
    icon: PulseIcon,
    title: "Monitoring & optimisation",
    text: "Alerts, fixes and monthly improvements, so your automations keep up with your business.",
    statuses: [
      { label: "Lead follow-up · healthy", scheduled: false },
      { label: "Onboarding · healthy", scheduled: false },
      { label: "Weekly report · scheduled", scheduled: true },
    ],
  },
} as const;

/* --------------------------------- Finder --------------------------------- */

export const automationFinder = {
  id: "finder",
  eyebrow: "AUTOMATION FINDER",
  eyebrowIcon: SparkleIcon,
  heading: "Find your first automations in under a minute.",
  intro:
    "Tell us what slows your team down. We'll show where we would start, and you can talk it through with us.",
  tasks: {
    legend: "1. What slows your team down?",
    hint: "Pick everything that applies.",
  },
  hours: {
    legend: "2. Hours your team spends on these each week",
    hint: "A rough guess is fine.",
  },
  tools: {
    legend: "3. Tools you already use",
    hint: "Optional. Helps us suggest connections.",
  },
  results: {
    heading: "YOUR AUTOMATION SHORTLIST",
    icon: SparkleIcon,
    emptyIcon: RobotIcon,
    emptyTitle: "Pick at least one task",
    emptyText: "Your shortlist appears here as you choose.",
    connects: "Connects with:",
    timeLabel: "TIME AT STAKE",
    timeUnit: "hours a year",
    timeNote:
      "Your estimate (middle of the range you chose) × 52 weeks. We confirm what can be automated in a process review.",
    callCta: { label: "Review my shortlist on a call", href: siteConfig.calendlyUrl },
    emailCta: "Email us this shortlist",
    mobilePill: "See your shortlist",
  },
  /** Email headings: the subject is approved; the rest reuse the legends. */
  mailto: {
    subject: "My automation shortlist",
    tasks: "What slows your team down?",
    hours: "Hours your team spends on these each week",
    tools: "Tools you already use",
  },
  /** Chip icon per task (unselected); selected chips show a check. */
  taskIcons: {
    leads: TargetIcon,
    copy: PlugIcon,
    reports: ChartLineIcon,
    onboarding: ClipboardTextIcon,
    questions: ChatCircleTextIcon,
    scheduling: CalendarBlankIcon,
    invoices: ReceiptIcon,
    data: FileTextIcon,
  } satisfies Record<FinderTaskId, unknown>,
  /** Result card icon per recommendation. */
  resultIcons: {
    leads: TargetIcon,
    copy: PlugIcon,
    reports: ChartLineIcon,
    onboarding: ClipboardTextIcon,
    questions: RobotIcon,
    scheduling: CalendarBlankIcon,
    invoices: ReceiptIcon,
    data: FileTextIcon,
  } satisfies Record<FinderTaskId, unknown>,
  selectedIcon: CheckIcon,
} as const;

/** "Nothing selected yet" / "1 automation" / "3 automations". */
export function shortlistCountLabel(count: number): string {
  if (count === 0) return "Nothing selected yet";
  return `${count} ${count === 1 ? "automation" : "automations"}`;
}

/* -------------------------------- Use cases -------------------------------- */

export type UseCaseTeamId =
  | "sales"
  | "operations"
  | "finance"
  | "healthcare"
  | "advisers"
  | "agencies";

export const automationUseCases = {
  id: "use-cases",
  eyebrow: "USE CASES",
  heading: "What we automate for teams like yours.",
  groupLabel: "Choose a team",
  noteIcon: ShieldCheckIcon,
  teams: [
    {
      id: "sales",
      label: "Sales & marketing",
      cases: [
        {
          title: "Lead capture & instant follow-up",
          text: "Every enquiry logged, routed and answered with a draft for your approval.",
        },
        {
          title: "Lead scoring & routing",
          text: "Promising leads flagged and sent to the right person automatically.",
        },
        {
          title: "Proposals & contracts",
          text: "Documents generated from your CRM, ready to review and send.",
        },
        {
          title: "Re-engagement sequences",
          text: "Gentle, timed follow-ups for leads that went quiet.",
        },
      ],
    },
    {
      id: "operations",
      label: "Operations",
      cases: [
        {
          title: "Client onboarding",
          text: "Forms, folders, tasks and welcome emails triggered by a signed agreement.",
        },
        {
          title: "Tasks from emails & forms",
          text: "Requests turned into assigned tasks with due dates.",
        },
        {
          title: "Checklists & reminders",
          text: "Your standard procedures, followed and tracked the same way every time.",
        },
        {
          title: "Weekly operations reports",
          text: "Workload and status pulled together without manual effort.",
        },
      ],
    },
    {
      id: "finance",
      label: "Finance & admin",
      cases: [
        {
          title: "Invoice & payment reminders",
          text: "Scheduled reminders linked to your accounting system.",
        },
        {
          title: "Receipt & expense capture",
          text: "Receipts collected and categorised for review.",
        },
        {
          title: "Reconciliation prep",
          text: "Transactions matched and flagged for your bookkeeper.",
        },
        {
          title: "Management reports",
          text: "Monthly numbers compiled into one clear summary.",
        },
      ],
    },
    {
      id: "healthcare",
      label: "Healthcare practices",
      cases: [
        {
          title: "Appointment reminders",
          text: "Confirmations and reminders by email or SMS.",
        },
        {
          title: "New patient intake",
          text: "Forms sent and collected before the first visit.",
        },
        {
          title: "Recalls & follow-ups",
          text: "Follow-up scheduling prompts for your front desk.",
        },
        {
          title: "Feedback requests",
          text: "A short survey sent after each visit.",
        },
      ],
      note: "Non-clinical administration only. Patient privacy requirements are agreed before any access is given.",
    },
    {
      id: "advisers",
      label: "Financial advisers",
      cases: [
        {
          title: "Review scheduling",
          text: "Annual and periodic client reviews booked automatically.",
        },
        {
          title: "Document collection",
          text: "Fact-find forms and documents requested, tracked and filed.",
        },
        {
          title: "Meeting notes to CRM",
          text: "Notes summarised into your CRM, checked by a person.",
        },
        {
          title: "Client service reminders",
          text: "Birthdays, renewals and follow-ups never missed.",
        },
      ],
      note: "Administrative support only. We do not provide or automate regulated financial advice.",
    },
    {
      id: "agencies",
      label: "Agencies",
      cases: [
        {
          title: "White-label builds",
          text: "Automations built under your brand for your clients.",
        },
        {
          title: "Client reporting",
          text: "Dashboards and monthly reports for every account.",
        },
        {
          title: "Lead-to-project hand-off",
          text: "Won deals become projects, tasks and kickoff emails.",
        },
        {
          title: "Overflow capacity",
          text: "Extra build capacity when your team is at its limit.",
        },
      ],
    },
  ],
} as const satisfies {
  teams: readonly {
    id: UseCaseTeamId;
    label: string;
    cases: readonly { title: string; text: string }[];
    note?: string;
  }[];
} & Record<string, unknown>;

/* --------------------------------- Process -------------------------------- */

export const automationProcessSection = {
  id: "process",
  eyebrow: "HOW WE WORK",
  heading: "From process review to live workflow.",
  intro:
    "Seven stages in three phases. Nothing is built until you approve the blueprint, and nothing goes live until your team signs off.",
  stageListLabel: "Stages",
  stageOf: (n: number, total: number, phase: string) => `STAGE ${n} OF ${total} · ${phase}`,
  stagesLabel: (range: string) => `Stages ${range}`,
  yourTime: "Your time",
  whatHappens: "WHAT HAPPENS",
  youGet: "YOU GET",
  optional: "Optional",
  back: "← Back",
  next: "Next stage →",
  startLink: { label: "Start with stage 1 →", href: siteConfig.calendlyUrl },
  noteIcon: ShieldCheckIcon,
  checkIcon: CheckIcon,
  guards: [
    { icon: UserCheckIcon, title: "Human approval points", text: "You decide where a person signs off." },
    { icon: BellIcon, title: "Error alerts", text: "Failures notify us and you, never silently." },
    { icon: ArrowsClockwiseIcon, title: "Change log", text: "Every change is recorded and dated." },
    { icon: FileTextIcon, title: "Documentation", text: "Plain-language runbook for your team." },
  ],
  timelineNote: "Timelines depend on scope; we confirm yours in the proposal.",
  /** The design opens on stage 3, Blueprint & proposal. */
  initialStage: 3,
} as const;

/* -------------------------------- Guardrails ------------------------------- */

export const automationGuardrails = {
  id: "guardrails",
  eyebrow: "AI WITH GUARDRAILS",
  heading: "AI you can trust with your clients.",
  items: [
    {
      icon: DatabaseIcon,
      title: "Grounded in your content",
      text: "Assistants answer from documents and FAQs you approve, not the open internet.",
    },
    {
      icon: UserCheckIcon,
      title: "A person approves",
      text: "Anything client-facing is reviewed by your team until you decide otherwise.",
    },
    {
      icon: ChatCircleTextIcon,
      title: "Clear hand-off",
      text: "When the AI is unsure, it passes the conversation to a person instead of guessing.",
    },
    {
      icon: EyeIcon,
      title: "Logged and reviewable",
      text: "Automated actions are logged, so you can see what happened and why.",
    },
    {
      icon: LockKeyIcon,
      title: "Least-privilege access",
      text: "Systems connect with only the permissions each workflow needs.",
    },
  ],
  diagram: {
    ariaLabel:
      "How an AI assistant handles a question: it checks your approved content; if it finds a confident answer it drafts a reply for your team to approve, otherwise it hands the conversation to a person.",
    heading: "HOW AN AI ASSISTANT DECIDES",
    question: { icon: ChatCircleTextIcon, label: "A client asks a question" },
    check: { icon: DatabaseIcon, label: "AI checks your approved content" },
    confident: {
      label: "CONFIDENT ANSWER",
      steps: ["Draft prepared", "Your team approves and sends"],
    },
    unsure: {
      label: "UNSURE OR SENSITIVE",
      steps: ["No guess is made", "Handed to a person"],
    },
    note: "Illustrative. Approval rules are agreed with you in the blueprint.",
  },
} as const;

/* ------------------------------- Ways to engage ---------------------------- */

export const automationEngage = {
  id: "engage",
  eyebrow: "WAYS TO ENGAGE",
  heading: "Build it once, or keep improving it.",
  intro:
    "Every engagement starts with a process review, so you pay for the scope you actually need.",
  billingLabel: "Billing",
  items: [
    {
      icon: LayoutIcon,
      name: "Defined project",
      text: "One process automated end to end, with fixed scope, milestones and a documented handover.",
      billing: "Setup fee",
      emphasis: false,
    },
    {
      icon: PulseIcon,
      name: "Monitor & optimise",
      text: "Monitoring, fixes and monthly improvements to systems we built or inherited.",
      billing: "Monthly retainer",
      emphasis: false,
    },
    {
      icon: CodeIcon,
      name: "Dedicated specialist",
      text: "An automation or CRM specialist working part-time or full-time in your team.",
      billing: "Monthly",
      emphasis: false,
    },
    {
      icon: UsersThreeIcon,
      name: "People + automation",
      text: "A dedicated professional supported by automated workflows. Each part scoped and priced separately.",
      billing: "Scoped together",
      emphasis: true,
    },
  ],
} as const;

/* ---------------------------- People + automation -------------------------- */

export const automationPeopleBand = {
  eyebrow: "PEOPLE + AUTOMATION",
  eyebrowIcon: UsersThreeIcon,
  heading: "Want someone to run it for you every day?",
  text: "Pair your automations with a dedicated automation or CRM specialist from our talent team, working as part of yours.",
  link: { label: "Explore talent solutions", href: "/talent-solutions" },
  image: {
    src: "/images/interim/service-automate.jpg",
    width: 2048,
    height: 1365,
    alt: "Professional working on a laptop at a wooden desk",
  },
} as const;

/* ----------------------------------- FAQ ----------------------------------- */

export const automationFaq = {
  eyebrow: "AUTOMATION FAQ",
  heading: "Questions before you automate.",
  emailLead: "Still unsure? Email ",
  items: [
    {
      question: "Which tools do you work with?",
      answer:
        "GoHighLevel, n8n, Make, Zapier, common CRM and accounting platforms, and most systems with an API. We recommend tools after reviewing your process and what you already use.",
    },
    {
      question: "Do I need to switch to a new CRM?",
      answer:
        "No. We can improve and connect the CRM you already use, or help you choose one if you do not have one yet.",
    },
    {
      question: "Will AI reply to my clients on its own?",
      answer:
        "Only if you want it to. By default, AI drafts and a person approves anything client-facing. When it is unsure, it hands over to your team.",
    },
    {
      question: "How do you keep our data safe?",
      answer:
        "We connect systems with only the permissions a workflow needs, build in test environments first, and agree data handling in writing before any build. [Security details to confirm.]",
    },
    {
      question: "What happens after launch?",
      answer:
        "You receive documentation, a runbook and training. Ongoing monitoring and optimisation is available as a monthly retainer.",
    },
    {
      question: "How is pricing set?",
      answer:
        "After a process review, you receive a fixed-scope proposal: a setup fee for the build and an optional monthly retainer. [Pricing ranges to confirm.]",
    },
  ],
} as const;

/* -------------------------------- Closing CTA ------------------------------ */

export const automationClosingCta = {
  eyebrow: "START SMALL",
  eyebrowIcon: RocketLaunchIcon,
  heading: "Find out what you could automate first.",
  lead: "A 30-minute call to map one process and see what is possible. No obligation.",
  primaryCta: { label: "Book a discovery call", href: siteConfig.calendlyUrl },
  secondaryCta: { label: "Use the automation finder", externalHref: "#finder" },
} as const;
