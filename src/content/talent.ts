import { cta } from "@/content/shared/cta";
import { photos } from "@/content/shared/photos";
import { talentOrEor } from "@/content/shared/service-answers";
import { talentFields } from "@/content/shared/talent-fields";

/** Talent Solutions copy: docs/design/v2 (V2Talent). */

export const talentMeta = {
  title: "Outsourced Talent, Carefully Selected",
  description:
    "Skilled professionals in eight fields, selected through seven stages that combine AI-powered interviews, role-specific tests and experienced people.",
} as const;

export const talentHero = {
  heading: "Outsourced talent for your business",
  tagline: "The right person, chosen with care.",
  lead: "Skilled professionals for your business, selected through seven stages that combine AI-powered interviews, role-specific tests and the judgment of experienced people.",
  primary: cta.talent,
  secondary: { label: "See how we select", href: "#selection" },
  photo: photos.talentHero,
} as const;

export const talentExplorer = {
  heading: "Eight fields. Choose the one you need help with.",
  label: "Talent categories",
  action: { label: "Ask about this field", href: "/contact?topic=talent" },
} as const;

/** Four of the eight fields, floating around the hero photo (user request, 2026-12-18). */
const heroFieldTitles = [
  "Software Engineering & IT",
  "Healthcare Administration & Support",
  "Sales & Business Development",
  "Digital & Creative",
];

export const talentHeroChips = {
  label: talentExplorer.label,
  items: heroFieldTitles.flatMap((title) => {
    const field = talentFields.find((f) => f.title === title);
    return field ? [{ label: field.title, icon: field.icon }] : [];
  }),
};

export const talentAfter = {
  heading: "After the match, we stay behind you.",
  steps: [
    {
      title: "Matching",
      text: "You describe the role, hours and tools. We recommend people who fit, and you meet them before deciding.",
    },
    {
      title: "Onboarding",
      text: "We agree access, working hours and first-week priorities, so day one starts with real work.",
    },
    {
      title: "Support",
      text: "Regular check-ins with you and your professional. One contact for questions, feedback and changes.",
    },
  ],
} as const;

export const talentModels = {
  heading: "Four ways to work with us.",
  lead: "Not sure which fits? We recommend one after a short call.",
  caption: "Engagement models",
  head: ["Model", "Hours", "Best for", "Who directs the work"],
  rows: [
    ["Project-based", "Defined scope", "One-off deliverables", "We deliver to scope"],
    [
      "Part-time dedicated",
      "10 to 30 hours a week",
      "Steady, lighter workloads",
      "You set priorities",
    ],
    [
      "Full-time dedicated",
      "Typically 40 hours a week",
      "Core, ongoing work",
      "You set priorities",
    ],
    ["Team-based", "Custom team", "Whole functions", "Shared, as agreed"],
  ],
} as const;

export const talentCareers = {
  question: "Looking for work?",
  text: "Candidate applications have their own page.",
  action: { label: "Go to Careers", href: "/careers" },
} as const;

/**
 * Questions buyers ask before they enquire (SEO plan task 16). The heading and
 * the answers on time, interviews and daily management are the approved v1 copy,
 * word for word. "What does it include?" and "What affects the cost?" are put
 * together from this page and Home, and need founder approval
 * (docs/design/v2/PROGRESS.md).
 */
export const talentFaq = {
  heading: "Common questions.",
  items: [
    {
      question: "What does Talent Solutions include?",
      answer:
        "Selection, matching, onboarding and support. We select candidates through seven stages and recommend people who fit your role, hours and tools. We agree access, working hours and first-week priorities before day one. After that, you get regular check-ins and one contact for questions, feedback and changes.",
    },
    {
      question: "What affects the cost?",
      answer:
        "The role, the hours and the scope. Part-time is 10 to 30 hours a week, full-time is typically 40 hours a week, a project has a defined scope, and a team is custom. Tell us what you need and we will send a written proposal before you commit to anything.",
    },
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
      question: "Who manages the professional day to day?",
      answer:
        "You set priorities for the work. We coordinate the service, handle the employment side and check in regularly.",
    },
    { question: "How is this different from Employer of Record?", answer: talentOrEor },
  ],
} as const;

export const talentClosing = {
  heading: "Tell us about the role.",
  text: "Share the work, the hours and the skills you need. We will reply with a recommended approach and a written proposal.",
  primary: cta.talent,
  secondary: cta.call,
} as const;
