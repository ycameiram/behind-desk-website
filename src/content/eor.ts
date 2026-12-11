/**
 * Employer of Record page copy and data. Copy is VERBATIM from
 * docs/design/reference/EOR.dc.html (the approved canvas artboard), with the
 * approved changes applied: Phosphor icons, "Email us this estimate", and
 * fees/placeholders interpolated from config so they update in one place.
 */
import {
  BankIcon,
  BriefcaseIcon,
  BuildingsIcon,
  CalendarBlankIcon,
  ChatCircleTextIcon,
  CheckIcon,
  ClipboardTextIcon,
  FileTextIcon,
  FolderIcon,
  LockKeyIcon,
  MagnifyingGlassIcon,
  MinusIcon,
  UsersThreeIcon,
  WalletIcon,
} from "@phosphor-icons/react/dist/ssr";

import { pricing } from "@/config/pricing";
import { siteConfig } from "@/config/site";

const usd = (amount: number) => `US$${amount}`;

/** "US$190" — always from config, never hardcoded in copy. */
export const eorFeeDisplay = usd(pricing.eorFee.amount);
/** "US$300" */
export const recruitmentFeeDisplay = usd(pricing.recruitmentFee.amount);

export const eorHero = {
  breadcrumb: { home: "Home", current: "Employer of Record" },
  eyebrow: "01 · EMPLOY",
  eyebrowIcon: BuildingsIcon,
  heading: "Employer of Record in the Philippines.",
  lead: "Employ a Filipino professional without setting up a local entity. We handle the employment administration; you direct the work. Every cost is shown before you sign.",
  primaryCta: { label: "Book a discovery call", href: siteConfig.calendlyUrl },
  secondaryCta: { label: "Estimate your cost", href: "#calculator" },
  image: {
    src: "/images/interim/service-employ.jpg",
    alt: "Professional in a navy blazer, arms crossed",
    width: 1365,
    height: 2048,
  },
  priceCard: {
    label: "EOR MANAGEMENT FEE",
    amount: eorFeeDisplay,
    per: "per employee, per month",
    includes: [
      "Employment contract",
      "Onboarding administration",
      "Payroll coordination",
      "SSS, PhilHealth, Pag-IBIG",
      "13th-month administration",
      "Records & agreed HR admin",
    ],
    noteLabel: "Optional recruitment:",
    noteText: `${recruitmentFeeDisplay} one-off per placement`,
  },
} as const;

export const eorSubNav = {
  ariaLabel: "On this page",
  links: [
    { label: "Overview", href: "#overview", id: "overview" },
    { label: "What's included", href: "#included", id: "included" },
    { label: "How it works", href: "#process", id: "process" },
    { label: "Responsibilities", href: "#responsibilities", id: "responsibilities" },
    { label: "Pricing & calculator", href: "#calculator", id: "calculator" },
    { label: "Good to know", href: "#good-to-know", id: "good-to-know" },
    { label: "FAQ", href: "#faq", id: "faq" },
  ],
} as const;

export const eorOverview = {
  eyebrow: "IN PLAIN LANGUAGE",
  heading: "What is an Employer of Record?",
  paragraphs: [
    "An Employer of Record employs a professional on your behalf in another country. It holds the local employment contract and handles payroll, contributions and records, so you can build your team without opening a company there.",
    "The professional works with your team every day. You decide their priorities and manage their performance.",
  ],
  diagram: {
    label: "HOW THE ARRANGEMENT WORKS",
    figureLabel:
      "Diagram: your business signs a service agreement with BehindDesk Global, which holds the employment contract with your professional in the Philippines. You direct the daily work, priorities and performance.",
    nodes: [
      { icon: BriefcaseIcon, title: "Your business", sub: "Anywhere we serve" },
      { logo: true, title: "BehindDesk Global", sub: "Employer in the Philippines" },
      { icon: UsersThreeIcon, title: "Your professional", sub: "Based in the Philippines" },
    ],
    connectors: ["Service agreement", "Employment contract"],
    bracketLabel: "You direct the daily work, priorities and performance",
    counselNote:
      "[Employing entity name and structure to be confirmed by Philippine counsel before publishing.]",
  },
} as const;

export const eorIncluded = {
  eyebrow: "WHAT'S INCLUDED",
  heading: "Local employment administration, handled.",
  intro: `All covered by the ${eorFeeDisplay} monthly management fee.`,
  cards: [
    {
      icon: FileTextIcon,
      title: "Contracts & documentation",
      text: "Employment contract issued and kept up to date under Philippine requirements.",
    },
    {
      icon: ClipboardTextIcon,
      title: "Onboarding administration",
      text: "Documents collected, records created and start date confirmed.",
    },
    {
      icon: WalletIcon,
      title: "Payroll coordination",
      text: "Salary processed on schedule with payslips for your professional.",
    },
    {
      icon: BankIcon,
      title: "Statutory contributions",
      text: "SSS, PhilHealth and Pag-IBIG registrations and remittances.",
    },
    {
      icon: CalendarBlankIcon,
      title: "13th-month pay",
      text: "Calculated and paid as required, funded within employment costs.",
    },
    {
      icon: FolderIcon,
      title: "Records & HR administration",
      text: "Employee records and the HR administration agreed in your contract.",
    },
  ],
} as const;

export const eorTwoPaths = {
  eyebrow: "TWO WAYS TO START",
  heading: "Already have the person, or need us to find them?",
  cards: [
    {
      tone: "light" as const,
      icon: CheckIcon,
      title: "You've chosen someone",
      text: "Tell us who they are and the role. We confirm the details and handle their employment.",
      price: [{ strong: eorFeeDisplay }, { text: " per month · no recruitment fee" }],
    },
    {
      tone: "navy" as const,
      icon: MagnifyingGlassIcon,
      title: "You need us to find them",
      text: "We source, screen and shortlist candidates against your brief. You interview and choose.",
      price: [
        { strong: eorFeeDisplay },
        { text: " per month + " },
        { strong: recruitmentFeeDisplay },
        { text: " one-off per placement" },
      ],
    },
  ],
} as const;

export const eorProcess = {
  heading: "Your EOR journey, step by step.",
  intro:
    "Eight steps from first call to ongoing administration. Select any step to see who does what.",
} as const;

export type ResponsibilityMark = "yes" | "no";

export const eorResponsibilities = {
  eyebrow: "RESPONSIBILITIES",
  heading: "Who does what, side by side.",
  intro: "This mirrors the responsibilities in your EOR service agreement.",
  columns: { area: "AREA", behinddesk: "BEHINDDESK", client: "YOUR BUSINESS" },
  markIcons: { yes: CheckIcon, no: MinusIcon },
  rows: [
    ["Employment contract & documents", "Issues and maintains", "yes", "Provides role details", "no"],
    ["Onboarding administration", "Handles", "yes", "Shares access needs", "no"],
    ["Payroll processing & payslips", "Handles", "yes", "Funds payroll as agreed", "no"],
    ["SSS, PhilHealth & Pag-IBIG", "Registers and remits", "yes", "Funded in employment cost", "no"],
    ["13th-month pay", "Calculates and pays", "yes", "Funded in employment cost", "no"],
    ["Employee records", "Maintains", "yes", "Not required", "no"],
    ["Daily work direction & priorities", "Not involved", "no", "Directs", "yes"],
    ["Systems, tools & access", "Not involved", "no", "Provides", "yes"],
    ["Supervision & performance", "Not involved", "no", "Manages", "yes"],
    ["Leave requests", "Records and administers", "yes", "Approves", "yes"],
    ["Disciplinary & termination", "Administers per law", "yes", "Raises and decides with us", "yes"],
  ] as [string, string, ResponsibilityMark, string, ResponsibilityMark][],
  note: "Leave, disciplinary and termination processes follow your agreement and Philippine law. [Wording pending review by Philippine counsel.]",
} as const;

export const eorCalculatorCopy = {
  eyebrow: "PRICING & COST CALCULATOR",
  heading: "See the full monthly cost before you commit.",
  intro:
    "Our fee is fixed. Employment costs are passed through at cost, with nothing hidden inside them.",
  salary: {
    legend: "1. Monthly base salary",
    hint: "Gross salary in Philippine pesos",
    presetsPhp: [25_000, 35_000, 50_000, 70_000, 100_000, 150_000],
    defaultPhp: 50_000,
    customLabel: "Custom amount (₱ per month)",
    customPlaceholder: "e.g. 60,000",
  },
  recruit: {
    legend: "2. Do you need us to recruit?",
    options: [
      { value: false, label: "No, I have someone" },
      { value: true, label: "Yes, recruit for me" },
    ],
  },
  moreOptions: {
    toggle: "More options",
    hmoLabel: "HMO / health cover (₱ per month)",
    allowancesLabel: "Allowances (₱ per month)",
    fxLabel: "Exchange rate (₱ per US$1)",
    periodLabel: "Show costs",
    periods: [
      { value: "monthly", label: "Monthly" },
      { value: "annual", label: "Annual" },
    ],
  },
  assumptions: {
    title: "Assumptions (illustrative)",
    badge: "Pending payroll verification",
    rowLabels: {
      fx: "Exchange rate",
      thirteenthMonth: "13th month",
      sss: "SSS employer share",
      philHealth: "PhilHealth employer share",
      pagIbig: "Pag-IBIG employer share",
    },
    excludesWithExtras: "Excludes equipment and leave cover.",
    excludesDefault: "Excludes HMO, allowances, equipment and leave cover.",
  },
  result: {
    totalLabelMonthly: "ESTIMATED MONTHLY TOTAL",
    totalLabelAnnual: "ESTIMATED ANNUAL TOTAL",
    salaryPrefix: "for a ₱",
    salarySuffix: " salary",
    barAriaLabel: "Cost breakdown bar",
    rowLabels: {
      baseSalary: "Base salary",
      thirteenthMonth: "13th-month accrual",
      sss: "SSS (employer share)",
      philHealth: "PhilHealth (employer share)",
      pagIbig: "Pag-IBIG (employer share)",
      hmo: "HMO / health cover",
      bonus: "Allowances",
    },
    eorFeeLabel: "BehindDesk EOR fee",
    recruitmentLabel: "One-off recruitment fee (first month only)",
    phpEquivalentLabel: "≈",
    discussCta: { label: "Discuss my EOR setup", href: siteConfig.calendlyUrl },
    emailCta: { label: "Email us this estimate" },
    disclaimer: "Estimate only, not a quote. Your proposal confirms exact figures.",
  },
} as const;

export const eorComparison = {
  eyebrow: "GOOD TO KNOW",
  heading: "EOR, dedicated outsourcing or an independent contractor?",
  lead: "They are not interchangeable. Choosing the wrong one can create classification and compliance risk.",
  models: ["Employer of Record", "Dedicated outsourcing", "Independent contractor"],
  rows: [
    {
      k: "Who employs the professional",
      cells: [
        "BehindDesk, in the Philippines",
        "BehindDesk, as service provider",
        "No one; they are self-employed",
      ],
    },
    {
      k: "Who directs daily work",
      cells: ["You", "You set priorities; we coordinate", "The contractor controls how work is done"],
    },
    {
      k: "Payroll & contributions",
      cells: ["Handled by BehindDesk", "Handled by BehindDesk", "Contractor handles their own"],
    },
    {
      k: "Best for",
      cells: [
        "Employing a specific person long term",
        "Ongoing capacity without employment admin",
        "Genuinely independent, defined work",
      ],
    },
    {
      k: "Main thing to watch",
      cells: [
        "Clear written responsibilities",
        "A well-defined scope",
        "Misclassification if treated like staff",
      ],
    },
  ],
} as const;

export const eorGoodToKnow = {
  cards: [
    {
      icon: CalendarBlankIcon,
      title: "Leave & holidays",
      text: "Statutory leave and Philippine public holidays apply. You approve leave; we administer it.",
    },
    {
      icon: ChatCircleTextIcon,
      title: "Employee concerns",
      text: "Your professional can raise employment questions with us directly and confidentially.",
    },
    {
      icon: FileTextIcon,
      title: "Performance & termination",
      text: "Handled under the agreement and Philippine law, with due process. [Counsel review pending.]",
    },
    {
      icon: LockKeyIcon,
      title: "Equipment & data",
      text: "Agree equipment and data access up front. Equipment costs are separate.",
    },
  ],
} as const;

export const eorFaq = {
  eyebrow: "EOR FAQ",
  heading: "Common EOR questions.",
  emailLead: "Still unsure? Email ",
  items: [
    {
      question: "Who is the legal employer?",
      answer: `Under our EOR model, BehindDesk Global ${siteConfig.legal.entityName} employs your professional in the Philippines. Your service agreement sets out the structure in full.`,
    },
    {
      question: `What does the ${eorFeeDisplay} fee cover?`,
      answer:
        "Employment contract, onboarding administration, payroll coordination, statutory contributions, 13th-month administration, records and agreed HR administration. Salary and employment costs are billed at cost.",
    },
    {
      question: "Can I bring someone I have already found?",
      answer: "Yes. There is no recruitment fee when you nominate your own professional.",
    },
    {
      question: "Who manages the employee day to day?",
      answer:
        "You do: daily direction, priorities, systems, supervision and performance. We handle the employment administration.",
    },
    {
      question: "How are leave and public holidays handled?",
      answer:
        "Leave follows Philippine law and the employment contract. You approve requests; we record and administer them.",
    },
    {
      question: "Are there setup fees or minimum terms?",
      answer: "[To confirm: setup fees, minimum term and notice period.]",
    },
  ],
} as const;

/** FAQ entries safe for JSON-LD: placeholder answers (bracketed) are excluded. */
export const eorFaqJsonLdItems = eorFaq.items.filter((item) => !item.answer.includes("["));

export const eorClosingCta = {
  heading: "Ready to employ in the Philippines?",
  lead: "Tell us about the role. We'll confirm the costs and responsibilities in writing.",
  primaryCta: { label: "Book a discovery call", href: siteConfig.calendlyUrl },
  secondaryCta: { label: "Compare talent solutions", href: "/talent-solutions" },
} as const;

export const eorMeta = {
  title: "Employer of Record in the Philippines",
  description: eorHero.lead,
} as const;
