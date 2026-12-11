import {
  BriefcaseIcon,
  ChartLineUpIcon,
  CodeIcon,
  GraduationCapIcon,
  HeartbeatIcon,
  LightningIcon,
  PenNibIcon,
  TargetIcon,
} from "@phosphor-icons/react/dist/ssr";

/**
 * THE single source for the eight business functions (SPEC: Expertise).
 * The homepage Expertise section reads the short title/roles line and chip;
 * the Talent Solutions page reads the full detail (overview, role chips,
 * compliance note, filter group). Copy is verbatim from the design canvas
 * (Main.dc.html + Talent.dc.html).
 */

export const expertiseFilters = [
  { id: "all", label: "All functions" },
  { id: "tech", label: "Technology" },
  { id: "admin", label: "Specialist admin" },
  { id: "growth", label: "Growth & education" },
] as const;

export type ExpertiseFilterId = (typeof expertiseFilters)[number]["id"];
export type ExpertiseGroup = Exclude<ExpertiseFilterId, "all">;

export type ExpertiseFunction = {
  group: ExpertiseGroup;
  icon: typeof CodeIcon;
  /** Full title (Talent.dc.html card). */
  title: string;
  /** Shorter homepage card title, where the home design abbreviates. */
  homeTitle?: string;
  /** Homepage card roles line (prose). */
  roles: string;
  /** Homepage mobile chip. */
  chip: string;
  /** Talent card overview sentence. */
  overview: string;
  /** Talent card role chips. */
  roleChips: readonly string[];
  /** Talent card compliance note (shield), where present. */
  note?: string;
};

export const expertiseFunctions: readonly ExpertiseFunction[] = [
  {
    group: "tech",
    icon: CodeIcon,
    title: "Software Engineering & IT",
    roles: "Full-stack, front-end and mobile developers, QA, UI/UX, DevOps, IT support",
    chip: "Software & IT",
    overview: "Developers and IT specialists for product builds, maintenance and support.",
    roleChips: [
      "Full-stack developers",
      "Front-end & back-end",
      "Mobile apps",
      "QA & testing",
      "UI/UX",
      "DevOps & cloud",
      "IT support",
    ],
  },
  {
    group: "tech",
    icon: LightningIcon,
    title: "AI, Automation & Technology",
    roles: "Automation specialists, CRM admins, GoHighLevel, n8n, chatbots, integrations",
    chip: "AI & automation",
    overview: "Specialists who build and run the systems your team works in.",
    roleChips: [
      "Automation specialists",
      "CRM administration",
      "GoHighLevel",
      "Make, Zapier, n8n",
      "Chatbots & voice agents",
      "API integrations",
      "Dashboards",
    ],
  },
  {
    group: "admin",
    icon: HeartbeatIcon,
    title: "Healthcare Administration & Support",
    homeTitle: "Healthcare Administration",
    roles: "Medical VAs, billing support, reception, scheduling, insurance verification",
    chip: "Healthcare admin",
    overview: "Non-clinical support for practices and healthcare businesses.",
    roleChips: [
      "Medical VAs",
      "Billing support",
      "Patient coordination",
      "Reception",
      "Insurance verification",
      "Scheduling",
    ],
    note: "Non-clinical roles only. Privacy requirements for patient data are agreed before access is given.",
  },
  {
    group: "admin",
    icon: ChartLineUpIcon,
    title: "Financial Planning, Accounting & Insurance",
    homeTitle: "Financial Planning & Accounting",
    roles: "Planning assistants, paraplanning support, XPLAN admin, bookkeeping",
    chip: "Financial planning & accounting",
    overview: "Administrative support for advice, accounting and insurance firms.",
    roleChips: [
      "Planning assistants",
      "Paraplanning support",
      "XPLAN administration",
      "SMSF admin support",
      "Bookkeeping",
      "Accounts payable",
    ],
    note: "Administrative support only. Our professionals do not provide regulated financial advice.",
  },
  {
    group: "growth",
    icon: PenNibIcon,
    title: "Digital & Creative",
    roles: "Graphic design, video editing, social media, content, SEO, email marketing",
    chip: "Digital & creative",
    overview: "Design, content and marketing support for brands and agencies.",
    roleChips: [
      "Graphic design",
      "Video editing",
      "Social media",
      "Content writing",
      "SEO",
      "Email marketing",
    ],
  },
  {
    group: "growth",
    icon: TargetIcon,
    title: "Sales & Business Development",
    roles: "SDRs and BDRs, lead generation, appointment setting, sales operations",
    chip: "Sales & BD",
    overview: "Pipeline, outreach and account support for growing sales teams.",
    roleChips: [
      "SDRs & BDRs",
      "Lead generation",
      "Appointment setting",
      "Account management",
      "Sales operations",
    ],
  },
  {
    group: "growth",
    icon: GraduationCapIcon,
    title: "Education & ESL",
    roles: "Online English tutors, ESL teachers, classroom assistants, curriculum support",
    chip: "Education & ESL",
    overview: "Teaching and learning support for schools and education providers.",
    roleChips: [
      "Online English tutors",
      "ESL teachers",
      "Classroom assistants",
      "Curriculum support",
      "Student support",
    ],
  },
  {
    group: "admin",
    icon: BriefcaseIcon,
    title: "Business Operations & Administrative",
    homeTitle: "Business Operations & Admin",
    roles: "Executive assistants, project coordinators, customer experience, HR support",
    chip: "Operations & admin",
    overview: "The people who keep projects, inboxes and operations moving.",
    roleChips: [
      "Executive assistants",
      "Operations coordinators",
      "Project managers",
      "Customer experience",
      "HR coordination",
      "E-commerce support",
    ],
  },
] as const;
