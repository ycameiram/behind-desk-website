import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import { BuildingsIcon, StorefrontIcon, UserIcon } from "@phosphor-icons/react/dist/ssr";

import { companyFacts } from "@/config/company";
import { servedCountries } from "@/config/site";
import { cta } from "@/content/shared/cta";
import { eorCostAnswer, eorStartFaq } from "@/content/shared/fact-answers";
import { photos } from "@/content/shared/photos";
import { talentOrEor } from "@/content/shared/service-answers";

/**
 * Employer of Record copy: docs/design/v2 (V2EOR). No prices: the cost
 * depends on the country and is sent in writing. Legal wording is pending
 * validation (docs/design/PLACEHOLDERS.md).
 */

export const eorMeta = {
  title: "Employer of Record in the Philippines",
  description:
    "Found the right person in the Philippines? We handle the contract, payroll and records while you direct the work. Elsewhere, we confirm country by country.",
} as const;

export const eorHero = {
  heading: "Employer of Record services",
  tagline: "You found the right person. We handle the employment.",
  lead: "Employer of Record lets you work with a professional in another country while the local contract, payroll and records are taken care of.",
  primary: cta.eor,
  secondary: { label: "Check a country", href: "#country" },
  photo: photos.eorHero,
} as const;

export const eorParties: {
  heading: string;
  items: readonly { icon: PhosphorIcon; title: string; text: string; agreement: string }[];
} = {
  heading: "Three parties. One clear arrangement.",
  items: [
    {
      icon: StorefrontIcon,
      title: "Your business",
      text: "Directs the daily work, sets priorities and manages performance.",
      agreement: "Service agreement with BehindDesk",
    },
    {
      icon: BuildingsIcon,
      title: "BehindDesk Global",
      text: "Arranges the employment and looks after contracts, payroll administration and records.",
      agreement: "Links the two agreements",
    },
    {
      icon: UserIcon,
      title: "Your professional",
      text: "Works with your team every day, with a proper employment contract.",
      agreement: "Employment contract",
    },
  ],
};

/** The Philippines first, then the other countries we serve, A to Z. */
const others = servedCountries
  .filter((country) => country.code !== "PH")
  .map((country) => country.name)
  .sort();

export const eorCountry = {
  heading: "Where does your professional live?",
  lead: "Employment law is local, so our answer depends on the country. Choose one to see what happens next.",
  label: "Country",
  prompt: "Choose a country",
  home: "Philippines",
  options: ["Philippines", ...others, "Another country"],
  answers: {
    none: {
      title: "We confirm availability country by country, in writing.",
      text: "You will know who the employer is and what we are responsible for before you commit.",
    },
    home: {
      title: "This is where our team is based.",
      text: "Tell us about the role and the person. We confirm the employing entity, contract terms and timing in writing before you commit.",
    },
    other: {
      title: "Let us check that country for you.",
      text: "Availability depends on local employment law and on a suitable arrangement being in place. We tell you clearly if we can help, and if we cannot.",
    },
  },
  action: { label: "Ask about this country", href: cta.eor.href },
} as const;

export const eorResponsibilities = {
  heading: "Who does what.",
  lead: "Your agreement sets out the same responsibilities, so nobody has to guess.",
  caption: "Responsibilities under Employer of Record",
  head: ["Area", "BehindDesk", "Your business"],
  rows: [
    ["Employment contract", "Prepares and maintains", "Confirms role details"],
    ["Onboarding paperwork", "Handles", "Shares access needs"],
    ["Payroll and payslips", "Coordinates", "Funds payroll as agreed"],
    ["Statutory contributions", "Administers", "Funds as agreed"],
    ["Employee records", "Maintains", "Provides updates"],
    ["Daily work and priorities", "Not involved", "Directs"],
    ["Tools and access", "Not involved", "Provides"],
    ["Performance", "Supports the process", "Manages"],
    ["Leave requests", "Records", "Approves"],
  ],
} as const;

/**
 * The two Philippine answers repeat what our 13th-month pay guide already says
 * (SEO plan task 15). No contribution rates: payroll has not confirmed them.
 */
export const eorFaq = {
  heading: "Before you decide.",
  items: [
    {
      question: "Who is the legal employer?",
      answer:
        "It depends on the country and the arrangement available there. We name the employing entity in your proposal, before you sign anything.",
    },
    {
      question: "Can I bring someone I have already found?",
      answer:
        "Yes. Tell us who they are, where they live and the role. We confirm whether we can support their employment.",
    },
    {
      question: "Who manages the person day to day?",
      answer:
        "You do. You set priorities, provide tools and manage performance. We handle the employment administration.",
    },
    {
      question: "How much does it cost?",
      answer: eorCostAnswer(),
    },
    ...eorStartFaq(companyFacts),
    {
      question: "What do employers pay on top of salary in the Philippines?",
      answer:
        "The employer's share of SSS (social security), PhilHealth (health insurance) and Pag-IBIG (housing fund) contributions, and 13th-month pay. The amounts depend on the salary, so they are part of your written breakdown.",
    },
    {
      question: "What is 13th-month pay?",
      answer:
        "A payment that Philippine law requires for rank-and-file employees. It is at least one-twelfth of the basic salary earned in the calendar year, and it is due on or before 24 December. Someone who leaves earlier in the year is still entitled to a pro-rated amount.",
    },
    {
      question: "How is this different from Talent Solutions?",
      answer: talentOrEor,
    },
  ],
} as const;

export const eorClosing = {
  heading: "Tell us who you want to employ, and where.",
  text: "We will check what is possible and reply with the responsibilities and costs in writing.",
  primary: cta.eor,
  secondary: cta.call,
} as const;
