import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  ChatCircleDotsIcon,
  ClockIcon,
  CodeIcon,
  FileTextIcon,
  HandshakeIcon,
  ListChecksIcon,
  SealCheckIcon,
  TargetIcon,
  UserCheckIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";

/** The seven-stage selection journey (Home and Talent Solutions). */
export const selection = {
  heading: "Exceptional Talent. Carefully Selected. Built for Your Business.",
  text: "We don’t just find talent. We find the right talent. Our structured recruitment process combines AI-powered interviews, role-specific assessments, TestGorilla, professional and behavioral assessment, and a final interview by our Head of Operations to help identify talent aligned with your business needs.",
  leads: "Who leads it",
  means: "What it means for you",
  illustration:
    "The figures above the line are an illustration. Actual numbers vary by role. AI and test scores inform our recruiters; people make every hiring decision.",
  illustrationShort: "AI and test scores inform our recruiters; people make every hiring decision.",
  /** The journey plays by itself; these stop and restart it. */
  pause: "Pause",
  play: "Play",
} as const;

export type SelectionStage = {
  icon: PhosphorIcon;
  title: string;
  text: string;
  leads: string;
  means: string;
  /** People drawn above the line: a picture of narrowing down, not data. */
  people: number;
};

export const selectionStages: readonly SelectionStage[] = [
  {
    icon: FileTextIcon,
    title: "Application",
    text: "Candidates share their CV, experience and work samples. We compare them with the role you described, not a generic job title.",
    leads: "Our recruitment team",
    means: "Less of your time spent reading applications.",
    people: 12,
  },
  {
    icon: ChatCircleDotsIcon,
    title: "AI initial interview",
    text: "A first structured interview on an approved third-party platform. Every candidate for a role starts from the same questions, and our recruiters review the results.",
    leads: "Third-party AI platform, reviewed by our recruiters",
    means: "Consistent screening from the first conversation.",
    people: 9,
  },
  {
    icon: CodeIcon,
    title: "Role-specific assessment",
    text: "Sales scenarios for sales roles, coding tasks for developers, technical questions for specialists. Each person is tested on the work they would do for you.",
    leads: "Our recruitment team",
    means: "Greater confidence in practical ability.",
    people: 7,
  },
  {
    icon: ListChecksIcon,
    title: "TestGorilla",
    text: "Job-relevant skills tests, chosen for the role, add an independent view of what each candidate can do.",
    leads: "TestGorilla, reviewed by our recruiters",
    means: "A second source of evidence beyond the CV.",
    people: 5,
  },
  {
    icon: UsersThreeIcon,
    title: "Workplace wellbeing and behavioral assessment",
    text: "Job-relevant questions about working style, communication and judgment. Wellbeing support is voluntary and confidential, and health information is never used to screen anyone out.",
    leads: "Our recruitment team",
    means: "Better alignment with how your team works.",
    people: 4,
  },
  {
    icon: HandshakeIcon,
    title: "Final interview",
    text: "A conversation with our Head of Operations, who weighs everything learned so far and asks what a test cannot.",
    leads: "Head of Operations",
    means: "A human decision, made by someone accountable.",
    people: 2,
  },
  {
    icon: SealCheckIcon,
    title: "Talent approval and client matching",
    text: "Approved talent is matched to your brief. You meet the people we recommend and choose who joins your team.",
    leads: "Our team and you",
    means: "You always make the final choice.",
    people: 1,
  },
];

export const selectionBenefits: readonly { icon: PhosphorIcon; label: string }[] = [
  { icon: ClockIcon, label: "Less time spent screening" },
  { icon: SealCheckIcon, label: "Greater confidence in capabilities" },
  { icon: TargetIcon, label: "Talent aligned with the role" },
  { icon: ListChecksIcon, label: "Consistent screening for everyone" },
  { icon: UserCheckIcon, label: "Hiring decisions led by people" },
];
