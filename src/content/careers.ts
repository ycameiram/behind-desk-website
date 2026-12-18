import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import { HandHeartIcon, ScalesIcon, UserCheckIcon } from "@phosphor-icons/react/dist/ssr";

import { cta } from "@/content/shared/cta";
import { photos } from "@/content/shared/photos";

/**
 * Careers copy: docs/design/v2 (V2Careers). `careersApply` is interim: the
 * full application (CV upload, AI interview link) needs the recruitment
 * system, so for now people send a link through the inquiry form.
 */

export const careersMeta = {
  title: "Careers: Join Our Talent Network",
  description:
    "Work with businesses around the world, with a team that supports you. See the eight fields we recruit for, what each stage involves and how to join.",
} as const;

export const careersHero = {
  headingLines: ["Your Skills.", "Your Potential.", "Your Next Opportunity."],
  lead: "Work with businesses around the world, with a team that supports you. Eligible applicants are welcome from any country.",
  primary: { label: cta.apply.label, href: "#apply" },
  secondary: { label: "Take Your Initial AI Interview", href: "#interview" },
  photo: photos.careersHero,
} as const;

export const careersFields = {
  heading: "Find where you fit.",
  lead: "Choose a field to see the roles we recruit for.",
  label: "Talent categories",
  action: { label: "Apply for this field", href: "#apply" },
} as const;

export const careersStages = {
  heading: "What to expect, stage by stage.",
  text: "You will know where you are in the process and what comes next.",
  items: [
    {
      title: "Apply",
      text: "Share your CV, experience and the work you want. It takes one form.",
    },
    {
      title: "AI initial interview",
      text: "Answer a first set of questions on our approved third-party platform. Our recruiters review the results.",
    },
    {
      title: "Role-specific assessment",
      text: "Show us how you work, with a task that matches the role.",
    },
    { title: "TestGorilla", text: "Complete skills tests chosen for the job." },
    {
      title: "Workplace wellbeing and behavioral assessment",
      text: "Job-relevant questions about how you work with others.",
    },
    {
      title: "Final interview",
      text: "Meet our Head of Operations and ask your own questions.",
    },
    {
      title: "Approval and client matching",
      text: "We look for a client whose needs match your skills and preferences.",
    },
  ],
} as const;

export const careersInterview = {
  heading: "Your first interview, at a time that suits you.",
  text: "After you apply, eligible candidates receive a link to our approved third-party interview platform. You answer the questions in your own words, and our recruiters review what you said.",
  tips: [
    "Find a quiet place and a steady connection",
    "Have your CV and work examples nearby",
    "Tell us if you need an adjustment",
  ],
  action: { label: "Take Your Initial AI Interview", href: "#apply" },
  note: "Not applied yet? The button takes you to the application first.",
  photo: photos.interview,
} as const;

export const careersPromises: readonly { icon: PhosphorIcon; title: string; text: string }[] = [
  {
    icon: UserCheckIcon,
    title: "People make the decision",
    text: "AI interviews and test scores help us compare answers. They never decide on their own whether you are hired.",
  },
  {
    icon: HandHeartIcon,
    title: "Your wellbeing is your own",
    text: "Wellbeing support is voluntary and confidential. We do not use health or disability information to screen anyone out.",
  },
  {
    icon: ScalesIcon,
    title: "What applying means",
    text: "An application does not guarantee employment or placement. We contact you if your qualifications match an opportunity.",
  },
];

export const careersApply = {
  heading: cta.apply.label,
  text: "Tell us what you do best and share a link to your CV or LinkedIn profile. Our recruitment team will read it.",
  warning: "Please don’t send ID numbers, bank details or health information here.",
} as const;
