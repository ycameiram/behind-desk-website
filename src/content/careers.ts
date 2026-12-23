import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import { HandHeartIcon, ScalesIcon, UserCheckIcon } from "@phosphor-icons/react/dist/ssr";

import { cta } from "@/content/shared/cta";
import { photos } from "@/content/shared/photos";

/**
 * Careers copy: docs/design/v2 (V2Careers). The application asks for the
 * nine items the founders listed on 2026-12-23 (labels verbatim); files are
 * shared as links. Hints and error messages were written for the build and
 * await approval (docs/design/v2/PROGRESS.md).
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
  text: "Tell us about yourself and share links to your résumé, portfolio and a short introduction. Our recruitment team reads every application.",
  warning: "Please don’t send ID numbers, bank details or health information here.",
} as const;

/** The application form: labels, hints and plain-language errors. */
export const careersApplication = {
  optional: "(optional)",
  name: { label: "Full name" },
  email: { label: "Email" },
  phone: {
    label: "Phone or WhatsApp number",
    country: "Country code",
    search: "Search countries",
    noResults: "No country matches that.",
  },
  position: {
    label: "Position applying for",
    hint: "Search or choose the closest role. If yours isn’t listed, choose Other.",
    placeholder: "Choose a position",
    search: "Search roles",
    noResults: "No role matches that. Choose Other to type your own.",
    otherGroup: "Something else",
    other: "Other",
    otherLabel: "Which position?",
  },
  experience: {
    label: "Skills and work experience",
    hint: "Your main skills, the tools you use, and where you have worked.",
  },
  resumeUrl: {
    label: "Résumé/CV",
    hint: "A link to your résumé on Google Drive, Dropbox or OneDrive, or your LinkedIn profile. Make sure anyone with the link can view it.",
  },
  portfolioUrl: {
    label: "Portfolio",
    hint: "A link to your website, samples folder, Behance or GitHub.",
  },
  rate: {
    label: "Expected hourly or monthly rate (negotiable)",
    hint: "For example: US$8 per hour, or ₱45,000 per month.",
  },
  startDate: {
    label: "Earliest start date",
    calendar: "Choose a date",
    previous: "Previous month",
    next: "Next month",
  },
  hours: {
    label: "Preferred working hours and time zone",
    hint: "For example: 9 am to 6 pm, Philippine time (UTC+8).",
  },
  availability: {
    label: "Full-time or part-time availability",
    options: [
      { value: "full-time", label: "Full-time" },
      { value: "part-time", label: "Part-time" },
      { value: "either", label: "Either" },
    ],
  },
  introUrl: {
    label: "1–2 minute video or voice introduction",
    hint: "Record a short introduction and share the link: an unlisted YouTube video, Loom, or a file on Google Drive.",
  },
  steps: {
    label: "Application steps",
    titles: ["About you", "Your experience", "Your availability"],
    counter: (step: number, total: number) => `Step ${step} of ${total}`,
    next: "Continue",
    back: "Back",
  },
  submit: "Send my application",
  errors: {
    name: "Please enter your full name.",
    email: "Enter an email address like name@example.com.",
    phone: "Please enter a valid number for the country you chose.",
    position: "Please choose a position, or Other.",
    positionOther: "Please tell us which position you are applying for.",
    experience: "Please tell us a little more about your skills and experience.",
    link: "Enter a link that starts with https://.",
    rate: "Please enter the rate you expect.",
    startDate: "Please choose a date from today onwards.",
    hours: "Please tell us your preferred hours and time zone.",
    availability: "Please choose full-time, part-time or either.",
    tooLong: "Please shorten this.",
  },
} as const;
