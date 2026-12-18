/**
 * Contact copy and the inquiry form (docs/design/v2: V2Contact, V2Inquiry).
 * The same form serves Contact (choose a topic), AI & Automation (that topic
 * only) and Careers (the talent network, until the application system exists).
 */
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  BriefcaseIcon,
  BuildingsIcon,
  ChatCircleDotsIcon,
  LightningIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";

import { siteConfig } from "@/config/site";
import { cta } from "@/content/shared/cta";
import { talentFields } from "@/content/shared/talent-fields";

/* ---------------------------------- Topics --------------------------------- */

export const contactTopicIds = ["talent", "automation", "eor", "other", "careers"] as const;
export type ContactTopicId = (typeof contactTopicIds)[number];

export type ContactTopic = {
  id: ContactTopicId;
  /** Card label on the form, and what our CRM receives. */
  label: string;
  icon: PhosphorIcon;
  messageLabel: string;
  messageHint?: string;
  messageError: string;
  submit: string;
};

const NEED = {
  messageLabel: "What do you need?",
  messageHint: "The role or task, hours, and when you would like to start.",
  messageError: "Tell us a little about what you need.",
  submit: "Send inquiry",
} as const;

export const contactTopics: Readonly<Record<ContactTopicId, ContactTopic>> = {
  talent: { id: "talent", label: "Hire talent", icon: UsersThreeIcon, ...NEED },
  automation: {
    id: "automation",
    label: "Automate work",
    icon: LightningIcon,
    messageLabel: "What takes too much time today?",
    messageError: "Tell us what takes too much time.",
    submit: "Request my consultation",
  },
  eor: { id: "eor", label: "Employ someone", icon: BuildingsIcon, ...NEED },
  other: { id: "other", label: "Something else", icon: ChatCircleDotsIcon, ...NEED },
  careers: {
    id: "careers",
    label: "Join the talent network",
    icon: BriefcaseIcon,
    messageLabel: "What work are you looking for?",
    messageHint: "Your experience, the hours you want and when you could start.",
    messageError: "Tell us a little about the work you want.",
    submit: "Send my details",
  },
};

/** The topics a client chooses from. Careers has its own page. */
export const clientTopicIds = ["talent", "automation", "eor", "other"] as const;

/* ----------------------------------- Page ---------------------------------- */

export const contactMeta = {
  title: "Contact Us or Book a Discovery Call",
  description:
    "Tell us about a role to fill, a task to automate or someone to employ. Send an inquiry or book a 30-minute discovery call with BehindDesk Global.",
} as const;

export const contactHero = {
  heading: "Tell us what’s on your desk.",
  lead: "A role to fill, a task to automate or someone to employ. Send the details and a person on our team will reply by email.",
  ways: [
    {
      term: "Prefer to talk?",
      link: { label: "Book a 30-minute discovery call", href: siteConfig.calendlyUrl },
    },
    { term: "Email us", link: { label: siteConfig.email, href: `mailto:${siteConfig.email}` } },
    { term: "Looking for work?", link: { label: "Apply through Careers", href: "/careers" } },
  ],
  serve: { term: "Who we serve", text: siteConfig.coverageLine },
} as const;

export const contactNext = {
  heading: "What happens after you send it.",
  steps: [
    {
      title: "We read it",
      text: "Your inquiry goes to the people who handle that service, not a shared inbox full of job applications.",
    },
    { title: "We reply", text: "You get answers, or a few short questions, from a person." },
    {
      title: "We propose",
      text: "If we are a good fit, you receive the scope and cost in writing before you commit.",
    },
  ],
} as const;

/* ----------------------------------- Form ---------------------------------- */

export const inquiryForm = {
  topicLegend: "What can we help with?",
  optional: "(optional)",
  choose: "Choose one",
  name: "Your name",
  email: "Work email",
  emailCareers: "Email",
  company: "Company",
  country: "Country",
  countryCareers: "Where do you live?",
  field: { label: "Field", options: [...talentFields.map((f) => f.title), "Not sure yet"] },
  residence: {
    label: "Where does the professional live?",
    hint: "Availability depends on the country.",
  },
  business: {
    label: "Type of business",
    options: [
      "Restaurant or café",
      "Salon or spa",
      "Healthcare practice",
      "Real estate",
      "Retail or e-commerce",
      "Professional services",
      "Other",
    ],
  },
  tools: "Tools you use now",
  goal: "What would a good result look like?",
  profileUrl: {
    label: "Link to your CV or LinkedIn profile",
    hint: "It starts with https:// and opens without a password.",
  },
  honeypot: "Leave this field empty",
  consent: {
    before: "BehindDesk Global may contact me about this inquiry, as described in the ",
    link: { label: "Privacy Policy", href: "/privacy" },
    after: ".",
  },
  sending: "Sending…",
  /** Beside the button after a failed check. */
  checkFields: (count: number) =>
    `Please check ${count} ${count === 1 ? "field" : "fields"} above.`,
  failed: {
    before: "We couldn’t send this. Nothing you typed is lost. Please try again, or email us at ",
    after: ".",
  },
} as const;

/** A "Type of business" choice in the automation form. */
export type BusinessType = (typeof inquiryForm.business.options)[number];

/** Plain-language validation messages, shared by the client and the server. */
export const contactErrors = {
  topic: "Choose an option to continue.",
  name: "Enter your name.",
  nameTooLong: "Enter a name under 100 characters.",
  email: "Enter an email address, like name@company.com.",
  emailTooLong: "Enter an email address under 254 characters.",
  tooLong: "Please shorten this.",
  business: "Choose your type of business.",
  profileUrl: "Enter a link that starts with https://, like your LinkedIn profile.",
  messageTooLong: "Keep your message under 2,000 characters.",
  consent: "Please confirm so we can reply to you.",
} as const;

export const inquirySuccess = {
  heading: "Your inquiry has been sent.",
  text: "A person on our team will read it and reply by email. If you would rather talk now, choose a time that suits you.",
  call: cta.call,
  again: "Send another inquiry",
  careers: {
    heading: "Your details have been sent.",
    text: "Our recruitment team will read them. We contact you if your qualifications match an opportunity.",
  },
} as const;
