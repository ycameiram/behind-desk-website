import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  BriefcaseIcon,
  BuildingsIcon,
  ChartLineUpIcon,
  ClipboardTextIcon,
  CodeIcon,
  FileTextIcon,
  GraduationCapIcon,
  HeartbeatIcon,
  LightningIcon,
  LockKeyIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  PenNibIcon,
  ReceiptIcon,
  TargetIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";

import { pricing } from "@/config/pricing";
import { siteConfig } from "@/config/site";

/**
 * Homepage copy, verbatim from docs/design/homepage/SPEC.md and the
 * reference files (Main.dc.html desktop, Mobile.dc.html 390px). Prices come
 * only from src/config/pricing.ts; links/email only from src/config/site.ts.
 */

/** Display format used across the design: `US$190` (no cents). */
export const usd = (amount: number) => `US$${amount}`;

export const eorFeeDisplay = usd(pricing.eorFee.amount);
export const recruitmentFeeDisplay = usd(pricing.recruitmentFee.amount);

/* ---------------------------------- Hero ---------------------------------- */

export const hero = {
  eyebrow: "PHILIPPINE EOR · SPECIALIST TALENT · AUTOMATION",
  /** Mobile.dc.html uses the tagline as the hero eyebrow. */
  eyebrowMobile: "EMPLOY · EMPOWER · AUTOMATE",
  heading: "The people and systems behind growing businesses.",
  lead: "We help international businesses employ Filipino professionals, build dedicated remote teams, and automate the work that slows them down, with clear pricing and responsibilities from day one.",
  leadMobile:
    "Philippine Employer of Record, dedicated specialist talent, and AI and automation for international businesses.",
  primaryCta: { label: "Book a discovery call", href: siteConfig.calendlyUrl },
  secondaryCta: { label: "Explore Employer of Record", href: "/employer-of-record" },
  mobileSecondaryCtas: [
    { label: "Explore EOR", href: "/employer-of-record" },
    { label: "Talent solutions", href: "/talent-solutions" },
  ],
  quickLinks: [
    { icon: BuildingsIcon, label: "Employ", sub: "Philippine EOR", href: "/employer-of-record" },
    { icon: UsersThreeIcon, label: "Empower", sub: "Specialist talent", href: "/talent-solutions" },
    { icon: LightningIcon, label: "Automate", sub: "AI & systems", href: "/ai-automation" },
  ],
  image: {
    desktop: {
      src: "/images/interim/home-hero.jpg",
      width: 2048,
      height: 1365,
      alt: "Four professionals collaborating around laptops",
      objectPosition: "50% 30%",
    },
    mobile: {
      src: "/images/interim/home-hero-mobile.jpg",
      width: 1365,
      height: 2048,
      alt: "Professional smiling while working on a laptop",
      objectPosition: "50% 25%",
    },
  },
  priceCard: {
    icon: ReceiptIcon,
    label: "EOR FROM",
    amount: eorFeeDisplay,
    per: "/ employee / month",
  },
} as const;

/* -------------------------------- Trust bar ------------------------------- */

export const trustBar = {
  ariaLabel: "Our commitments",
  items: [
    {
      icon: ReceiptIcon,
      title: "Published pricing",
      text: "Every cost line shown before you sign.",
    },
    {
      icon: FileTextIcon,
      title: "Responsibilities in writing",
      text: "Who does what, agreed up front.",
    },
    {
      icon: MapPinIcon,
      title: "Philippine-based team",
      text: "Local knowledge of employment and talent.",
    },
    {
      icon: LockKeyIcon,
      title: "Confidentiality built in",
      text: "Data handling covered in every agreement.",
    },
  ],
} as const;

/* ------------------------------- At a glance ------------------------------ */

export const atAGlance = {
  eyebrow: "BEHINDDESK AT A GLANCE",
  heading: "One partner for people, employment and systems.",
  intro:
    "An international EOR, outsourcing and technology partner with its team and delivery in the Philippines.",
  navyCard: {
    eyebrow: "WHAT WE DO",
    rows: [
      { title: "Employ", sub: "Philippine Employer of Record", href: "/employer-of-record" },
      { title: "Empower", sub: "Outsourcing & specialist talent", href: "/talent-solutions" },
      { title: "Automate", sub: "AI, automation & business systems", href: "/ai-automation" },
    ],
  },
  cards: [
    {
      icon: BuildingsIcon,
      label: "WHO WE ARE",
      text: "A Philippines-based partner that employs, sources and supports Filipino professionals, and builds the systems they work in.",
    },
    {
      icon: UsersThreeIcon,
      label: "WHO WE SERVE",
      text: "Businesses that want to employ a Filipino professional, add specialist capacity, or fix slow manual processes.",
    },
    {
      icon: BriefcaseIcon,
      label: "HOW YOU CAN ENGAGE",
      text: "EOR employment, project-based work, part-time or full-time dedicated professionals, teams, and automation projects.",
    },
    {
      icon: MapPinIcon,
      label: "WHERE WE SUPPORT CLIENTS",
      // Country names from siteConfig.servedCountries (SPEC H3).
      text: `Businesses in ${listCountries()}, with our team in the Philippines.`,
    },
  ],
  strip: {
    eyebrow: "WHAT HAPPENS NEXT",
    steps: [
      "Discover",
      "Define",
      "Recommend",
      "Agree",
      "Select or plan",
      "Set up",
      "Launch",
      "Ongoing support",
    ],
    link: { label: "See the roadmap ↓", href: "#how" },
  },
} as const;

/** "Australia, the United States, Canada and the United Kingdom" (SPEC H3). */
function listCountries(): string {
  const names = siteConfig.servedCountries.map((c) =>
    c.name.startsWith("United") ? `the ${c.name}` : c.name,
  );
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

/* -------------------------------- Services -------------------------------- */

export const services = {
  eyebrow: "WHAT WE DO",
  heading: "Three capabilities. Three distinct service models.",
  intro:
    "Each has its own agreement, responsibilities and pricing, so you always know which arrangement you are in.",
  cards: [
    {
      tone: "light",
      id: undefined,
      image: {
        src: "/images/interim/service-employ.jpg",
        alt: "Professional in a navy blazer",
        objectPosition: "50% 18%",
      },
      icon: BuildingsIcon,
      eyebrow: "01 · EMPLOY",
      title: "Employer of Record",
      text: "We employ your Filipino professional and handle contracts, payroll, statutory contributions and records. You direct the work.",
      fact: { label: "Management fee", value: eorFeeDisplay, suffix: " /mo", isPrice: true },
      cta: { label: "Explore Employer of Record →", href: "/employer-of-record" },
      /** Mobile compact card (Mobile.dc.html). */
      mobile: {
        title: "Employer of Record",
        text: `${eorFeeDisplay} per employee / month. You direct the work.`,
        image: { src: "/images/interim/service-employ.jpg", objectPosition: "50% 15%" },
      },
    },
    {
      tone: "light",
      id: undefined,
      image: {
        src: "/images/interim/service-empower.jpg",
        alt: "Professionals in healthcare and business attire",
        objectPosition: "50% 25%",
      },
      icon: UsersThreeIcon,
      eyebrow: "02 · EMPOWER",
      title: "Outsourcing & specialist talent",
      text: "Screened professionals across eight business functions, on a project, part-time, full-time or team basis.",
      fact: { label: "Engagement", value: "Project · 10–30 hrs · Full-time", isPrice: false },
      cta: { label: "Explore talent solutions →", href: "/talent-solutions" },
      mobile: {
        title: "Outsourcing & talent",
        text: "Project, part-time, full-time or team-based.",
        image: { src: "/images/interim/talent-healthcare.jpg", objectPosition: "50% 15%" },
      },
    },
    {
      tone: "navy",
      id: "automate",
      image: {
        src: "/images/interim/service-automate.jpg",
        alt: "Professional working on a laptop at a wooden desk",
        objectPosition: "50% 35%",
      },
      icon: LightningIcon,
      eyebrow: "03 · AUTOMATE",
      title: "AI, automation & business systems",
      text: "CRM setup, workflow automation, AI assistants, integrations and reporting, built around how you actually work.",
      fact: { label: "Tools", value: "GoHighLevel · n8n · Make · Zapier", isPrice: false },
      cta: { label: "Explore AI & automation →", href: "/ai-automation" },
      mobile: {
        title: "AI, automation & systems",
        text: "CRM, workflows, AI assistants, integrations and reporting.",
        image: null,
      },
    },
  ],
} as const;

/* -------------------------------- Expertise ------------------------------- */

export const expertise = {
  eyebrow: "OUR EXPERTISE",
  heading: "Specialists across eight business functions.",
  headingMobile: "Eight business functions.",
  cta: { label: "Browse all roles →", href: "/talent-solutions" },
  mobileCta: { label: "See every role →", href: "/talent-solutions" },
  cards: [
    {
      icon: CodeIcon,
      title: "Software Engineering & IT",
      roles: "Full-stack, front-end and mobile developers, QA, UI/UX, DevOps, IT support",
      chip: "Software & IT",
    },
    {
      icon: LightningIcon,
      title: "AI, Automation & Technology",
      roles: "Automation specialists, CRM admins, GoHighLevel, n8n, chatbots, integrations",
      chip: "AI & automation",
    },
    {
      icon: HeartbeatIcon,
      title: "Healthcare Administration",
      roles: "Medical VAs, billing support, reception, scheduling, insurance verification",
      chip: "Healthcare admin",
    },
    {
      icon: ChartLineUpIcon,
      title: "Financial Planning & Accounting",
      roles: "Planning assistants, paraplanning support, XPLAN admin, bookkeeping",
      chip: "Financial planning & accounting",
    },
    {
      icon: PenNibIcon,
      title: "Digital & Creative",
      roles: "Graphic design, video editing, social media, content, SEO, email marketing",
      chip: "Digital & creative",
    },
    {
      icon: TargetIcon,
      title: "Sales & Business Development",
      roles: "SDRs and BDRs, lead generation, appointment setting, sales operations",
      chip: "Sales & BD",
    },
    {
      icon: GraduationCapIcon,
      title: "Education & ESL",
      roles: "Online English tutors, ESL teachers, classroom assistants, curriculum support",
      chip: "Education & ESL",
    },
    {
      icon: BriefcaseIcon,
      title: "Business Operations & Admin",
      roles: "Executive assistants, project coordinators, customer experience, HR support",
      chip: "Operations & admin",
    },
  ],
  note: "Healthcare and financial roles are non-clinical and administrative; they do not provide regulated advice.",
} as const;

/* ---------------------------------- Why ----------------------------------- */

export const why = {
  eyebrow: "WHY BEHINDDESK",
  heading: "Small enough to know you. Structured enough to trust.",
  image: {
    src: "/images/interim/why.jpg",
    alt: "Team laughing together while working on laptops",
    objectPosition: "50% 50%",
  },
  rows: [
    {
      icon: MapPinIcon,
      title: "A Philippine focus",
      text: "We know the Philippine employment landscape because it is the one we work in.",
    },
    {
      icon: MagnifyingGlassIcon,
      title: "Carefully selected talent",
      text: "Skills testing, interviews and reference checks before anyone reaches your shortlist.",
    },
    {
      icon: ReceiptIcon,
      title: "Transparent arrangements",
      text: "Published fees, every cost line shown, and responsibilities written down.",
    },
    {
      icon: ClipboardTextIcon,
      title: "Process discipline",
      text: "Documented onboarding, clear communication and regular check-ins.",
    },
    {
      icon: LightningIcon,
      title: "People and technology together",
      text: "Dedicated professionals and automation from one accountable partner.",
    },
  ],
} as const;

/* ---------------------------- Pricing teaser ------------------------------ */

export const pricingTeaser = {
  eyebrow: "PRICING & RESPONSIBILITIES",
  heading: "No surprises: what it costs, and who does what.",
  left: {
    icon: ReceiptIcon,
    eyebrow: "EMPLOYER OF RECORD PRICING",
    amount: eorFeeDisplay,
    per: "per employee, per month",
    checks: [
      "Employment contract",
      "Payroll coordination",
      "Statutory contributions",
      "13th-month administration",
    ],
    note: `Salary, contributions, benefits and equipment are billed at cost. Optional recruitment: ${recruitmentFeeDisplay} one-off.`,
    cta: { label: "Estimate your full monthly cost →", href: "/employer-of-record#calculator" },
  },
  right: {
    icon: FileTextIcon,
    eyebrow: "WHO DOES WHAT UNDER EOR",
    columns: [
      {
        heading: "BehindDesk",
        items: [
          "Employment contract",
          "Onboarding admin",
          "Payroll & contributions",
          "13th-month pay",
          "Records & agreed HR admin",
        ],
      },
      {
        heading: "Your business",
        items: ["Daily direction", "Priorities", "Systems & tools", "Supervision", "Performance"],
      },
    ],
    link: {
      label: "See the full responsibilities table →",
      href: "/employer-of-record#responsibilities",
    },
  },
} as const;

/* -------------------------------- Insights -------------------------------- */

export const insightsSection = {
  eyebrow: "THE BEHINDDESK JOURNAL",
  heading: "Useful reading before you hire.",
  link: { label: "All insights →", href: "/insights" },
  note: "Approved client stories will be added here once published with client permission.",
  readMore: "Read article →",
} as const;

/* ---------------------------------- FAQ ----------------------------------- */

export const faq = {
  eyebrow: "FAQ",
  heading: "Questions we hear first.",
  /** Rendered with the email as a mailto link (from config). */
  asideBefore: "Each service page answers more. Or email ",
  asideAfter: ".",
  email: siteConfig.email,
  items: [
    {
      question: "What is the difference between EOR and outsourcing?",
      answer:
        "With EOR, we employ a professional you choose and you direct their work. With outsourcing, we provide and coordinate a dedicated professional or project team under a service agreement. They are separate models with different responsibilities.",
    },
    {
      question: `What does the ${eorFeeDisplay} monthly fee cover?`,
      answer:
        "Employment administration: contracts, onboarding administration, payroll coordination, statutory contributions, 13th-month administration and records. Salary and other employment costs are billed separately at cost.",
    },
    {
      question: "Can I bring a professional I have already found?",
      answer: `Yes. If you already have someone in mind, we confirm the role and handle their employment. If not, optional recruitment is ${recruitmentFeeDisplay} per placement.`,
    },
    {
      question: "Can I combine dedicated staff with automation?",
      answer:
        "Yes. Many processes work best with a dedicated professional supported by automated workflows. Each part is scoped and priced separately.",
    },
  ],
} as const;

/* -------------------------------- Final CTA -------------------------------- */

export const finalCta = {
  eyebrow: "LET'S TALK",
  heading: "Tell us what you're building.",
  lead: "A 30-minute call to understand your goals and recommend the right model. No obligation.",
  /** Mobile.dc.html shortens the lead. */
  leadMobile: "A 30-minute call to recommend the right model.",
  primaryCta: { label: "Book a discovery call", href: siteConfig.calendlyUrl },
  email: siteConfig.email,
  routesLabel: "OR SEND AN ENQUIRY ABOUT",
  routes: [
    { icon: BuildingsIcon, label: "EOR", href: "/contact?topic=eor" },
    { icon: UsersThreeIcon, label: "Talent", href: "/contact?topic=talent" },
    { icon: LightningIcon, label: "Automation", href: "/contact?topic=automation" },
  ],
  image: {
    src: "/images/interim/cta-team.jpg",
    alt: "Three professionals with laptops, smiling",
    objectPosition: "50% 30%",
  },
} as const;

export type IconEntry = { icon: PhosphorIcon };
