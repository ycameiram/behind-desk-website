import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  BriefcaseIcon,
  ChartLineIcon,
  CodeIcon,
  GraduationCapIcon,
  HeartbeatIcon,
  LightningIcon,
  PenNibIcon,
  TargetIcon,
} from "@phosphor-icons/react/dist/ssr";

/**
 * THE single source for the eight fields we recruit for (founder brief,
 * Appendix B): Talent Solutions, Careers and the inquiry form read it.
 */
export type TalentField = {
  icon: PhosphorIcon;
  title: string;
  text: string;
  roles: readonly string[];
};

export const talentFields: readonly TalentField[] = [
  {
    icon: CodeIcon,
    title: "Software Engineering & IT",
    text: "Product builds, maintenance and support.",
    roles: [
      "Full-stack",
      "Front-end and back-end",
      "Mobile",
      "QA and testing",
      "UI/UX",
      "DevOps and cloud",
      "IT support",
    ],
  },
  {
    icon: LightningIcon,
    title: "AI, Automation & Technology",
    text: "People who build and run the systems your team works in.",
    roles: [
      "Automation specialists",
      "CRM administration",
      "GoHighLevel",
      "Make, Zapier and n8n",
      "Chatbots and voice agents",
      "API integrations",
      "Dashboards",
    ],
  },
  {
    icon: HeartbeatIcon,
    title: "Healthcare Administration & Support",
    text: "Nonclinical support only. Patient data requirements are agreed before any access is given.",
    roles: [
      "Medical VAs",
      "Billing support",
      "Patient coordination",
      "Reception",
      "Insurance verification",
      "Scheduling",
    ],
  },
  {
    icon: ChartLineIcon,
    title: "Financial Planning, Accounting & Insurance",
    text: "Administrative support only. Our professionals do not give regulated advice.",
    roles: [
      "Planning assistants",
      "Paraplanning",
      "XPLAN",
      "SMSF administration",
      "Bookkeeping",
      "Accounts payable",
    ],
  },
  {
    icon: PenNibIcon,
    title: "Digital & Creative",
    text: "Design, content and marketing support for brands and agencies.",
    roles: [
      "Graphic design",
      "Video editing",
      "Social media",
      "Content writing",
      "SEO",
      "Email marketing",
    ],
  },
  {
    icon: TargetIcon,
    title: "Sales & Business Development",
    text: "Outreach, pipeline and account support for growing teams.",
    roles: [
      "SDR and BDR",
      "Lead generation",
      "Appointment setting",
      "Account management",
      "Sales operations",
    ],
  },
  {
    icon: GraduationCapIcon,
    title: "Education & ESL",
    text: "Teaching and learning support for schools and providers.",
    roles: [
      "Online English tutors",
      "ESL teachers",
      "Classroom assistants",
      "Curriculum support",
      "Student support",
    ],
  },
  {
    icon: BriefcaseIcon,
    title: "Business Operations & Administrative",
    text: "The people who keep projects and operations moving.",
    roles: [
      "Executive assistants",
      "Operations coordinators",
      "Project managers",
      "Customer experience",
      "HR coordination",
      "E-commerce support",
    ],
  },
];
