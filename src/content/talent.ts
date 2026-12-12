import {
  BuildingsIcon,
  ChartLineIcon,
  ChatCircleTextIcon,
  ClockIcon,
  CodeIcon,
  FileTextIcon,
  LightningIcon,
  LockKeyIcon,
  ReceiptIcon,
  ShieldCheckIcon,
  TrendUpIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";

import { siteConfig } from "@/config/site";

/**
 * Talent Solutions page copy — verbatim from Talent.dc.html (the Talent
 * artboard on the design canvas). Icons are the Phosphor equivalents of the
 * design's lucide markers (approved change). Email/Calendly come from
 * config; the expertise data lives in content/shared/expertise.ts.
 */

export const talentMeta = {
  title: "Talent Solutions",
  description:
    "Dedicated Filipino professionals and project specialists across eight business functions. We source, screen and support them; they work as part of your team.",
} as const;

/* ---------------------------------- Hero ---------------------------------- */

export const talentHero = {
  breadcrumb: { home: "Home", current: "Talent Solutions" },
  eyebrow: "02 · EMPOWER",
  eyebrowIcon: UsersThreeIcon,
  heading: "Specialist talent, carefully selected.",
  lead: "Dedicated Filipino professionals and project specialists across eight business functions. We source, screen and support them; they work as part of your team.",
  primaryCta: { label: "Book a discovery call", href: siteConfig.calendlyUrl },
  secondaryCta: { label: "Compare engagement models", href: "#models" },
  image: {
    src: "/images/interim/service-empower.jpg",
    alt: "Professionals in healthcare and business attire",
    width: 2048,
    height: 2048,
  },
  candidateCard: {
    label: "EVERY CANDIDATE IS",
    items: [
      "Vetted and verified",
      "Skills-screened",
      "Interviewed",
      "Reference-checked",
      "Shortlisted to match your hiring requirements",
    ],
  },
} as const;

/* --------------------------------- Sub-nav --------------------------------- */

export const talentSubNav = {
  ariaLabel: "On this page",
  links: [
    { id: "models", label: "Engagement models", href: "#models" },
    { id: "expertise", label: "Expertise", href: "#expertise" },
    { id: "screening", label: "How we select", href: "#screening" },
    { id: "together", label: "Working together", href: "#together" },
    { id: "faq", label: "FAQ", href: "#faq" },
  ],
} as const;

/* ---------------------------- Engagement models ---------------------------- */

export const talentModels = {
  eyebrow: "ENGAGEMENT MODELS",
  heading: "Four ways to work with us.",
  intro: "Not sure which fits? We recommend one on your discovery call.",
  metaLabels: { best: "Best for", billing: "Billing", direction: "Direction" },
  cards: [
    {
      icon: FileTextIcon,
      name: "Project-based",
      hours: "Defined scope",
      text: "A specialist delivers agreed work: a website, a design set, a data clean-up.",
      best: "One-off deliverables",
      billing: "Fixed quote, milestone payments",
      direction: "We deliver to scope",
    },
    {
      icon: ClockIcon,
      name: "Part-time dedicated",
      hours: "10–30 hours a week",
      text: "The same professional, working part of the week as part of your team.",
      best: "Steady, lighter workloads",
      billing: "Every 2 weeks",
      direction: "You set priorities",
    },
    {
      icon: UsersThreeIcon,
      name: "Full-time dedicated",
      hours: "Typically 40 hours a week",
      text: "A dedicated professional working your hours, fully focused on your business.",
      best: "Core, ongoing work",
      billing: "Every 2 weeks",
      direction: "You set priorities",
    },
    {
      icon: BuildingsIcon,
      name: "Team-based",
      hours: "Custom team",
      text: "Several professionals supporting a whole function, coordinated by us.",
      best: "Whole functions",
      billing: "Every 2 weeks, per team",
      direction: "Shared, as agreed",
    },
  ],
  eorStrip: {
    icon: BuildingsIcon,
    text: "Want to employ a specific person yourself, with us as the employer in the Philippines?",
    link: { label: "See Employer of Record →", href: "/employer-of-record" },
  },
} as const;

/* -------------------------------- Expertise -------------------------------- */

export const talentExpertise = {
  eyebrow: "OUR EXPERTISE",
  heading: "Eight business functions, one standard of selection.",
  filterLabel: "Filter functions",
} as const;

/** Polite live-region announcement for the expertise filter. */
export function expertiseCountAnnouncement(count: number): string {
  return `Showing ${count} ${count === 1 ? "function" : "functions"}`;
}

/* ------------------------------- How we select ------------------------------ */

export const talentScreening = {
  eyebrow: "HOW WE SELECT",
  heading: "Four checks before anyone reaches your shortlist.",
  lead: "You always meet candidates yourself and make the final decision.",
  image: {
    src: "/images/interim/insight-case-law.jpg",
    alt: "Professional with glasses working on a laptop",
  },
  checkLabel: "CHECK",
  checks: [
    {
      icon: FileTextIcon,
      title: "Matched to your brief",
      text: "We only consider people whose experience fits the written role brief you approved.",
    },
    {
      icon: CodeIcon,
      title: "Skills tested",
      text: "A practical test designed for the role, from code challenges to writing samples.",
    },
    {
      icon: ChatCircleTextIcon,
      title: "Structured interview",
      text: "Communication, judgement and working style, assessed against the same questions.",
    },
    {
      icon: ShieldCheckIcon,
      title: "References checked",
      text: "We speak to previous employers or clients, with the candidate’s consent.",
    },
  ],
} as const;

/* --------------------------------- Process --------------------------------- */

export const talentProcess = {
  heading: "From brief to first day.",
  intro:
    "Seven steps from your first call to an ongoing, well-supported engagement. Select any step to see who does what.",
} as const;

/* ----------------------------- Working together ----------------------------- */

export const talentTogether = {
  eyebrow: "WORKING TOGETHER",
  heading: "What day-to-day looks like.",
  intro: "The details are set in your service agreement before work begins.",
  cards: [
    {
      icon: ClockIcon,
      title: "Communication & time zones",
      text: "Working hours aligned to yours where agreed, with clear channels and response times.",
    },
    {
      icon: ChartLineIcon,
      title: "Reporting",
      text: "Regular check-ins and reporting in the format you prefer.",
    },
    {
      icon: LockKeyIcon,
      title: "Data & access",
      text: "Access limited to what the role needs, under confidentiality terms in your agreement.",
    },
    {
      icon: ReceiptIcon,
      title: "Billing",
      text: "One clear invoice every 2 weeks for dedicated support; milestone payments for projects.",
    },
    {
      icon: FileTextIcon,
      title: "Scope changes",
      text: "Changes are agreed in writing before work or pricing changes.",
    },
    {
      icon: TrendUpIcon,
      title: "Scaling up or down",
      text: "Add hours, people or automation as your needs change, with notice as agreed.",
    },
  ],
} as const;

/* ------------------------------ Automation band ----------------------------- */

export const talentAutomation = {
  eyebrow: "PEOPLE + AUTOMATION",
  eyebrowIcon: LightningIcon,
  heading: "Give your professional better systems to work in.",
  text: "Pair a dedicated professional with CRM setup and workflow automation, so repetitive work runs itself. Each part is scoped and priced separately.",
  link: { label: "Explore AI & automation →", href: "/ai-automation" },
  image: {
    src: "/images/interim/service-automate.jpg",
    alt: "Professional working at a laptop",
  },
} as const;

/* ----------------------------------- FAQ ----------------------------------- */

export const talentFaq = {
  eyebrow: "TALENT FAQ",
  heading: "Common questions.",
  emailLead: "Still unsure? Email ",
  items: [
    {
      question: "How long does it take to find someone?",
      answer:
        "It depends on the role and how specialised it is. We give you an expected timeline when we agree the brief, and keep you updated as candidates come through.",
    },
    {
      question: "Do I get to interview candidates?",
      answer: "Always. You meet the shortlist and make the final decision.",
    },
    {
      question: "What if the professional is not the right fit?",
      answer: "[To confirm: replacement terms and any guarantee period in the service agreement.]",
    },
    {
      question: "Who manages the professional day to day?",
      answer:
        "You set priorities for the work. We coordinate the service, handle the employment side and check in regularly.",
    },
    {
      question: "How does billing work?",
      answer:
        "Dedicated professionals and teams are billed every 2 weeks. Projects are quoted with milestone payments. Scope changes are agreed in writing first.",
    },
  ],
} as const;

/* ------------------------------- Closing CTA -------------------------------- */

export const talentClosingCta = {
  heading: "Tell us about the role.",
  lead: "We'll recommend a model and write the brief with you.",
  primaryCta: { label: "Book a discovery call", href: siteConfig.calendlyUrl },
  secondaryCta: { label: "Send a talent enquiry", href: "/contact?topic=talent" },
} as const;
