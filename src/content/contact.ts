/**
 * Contact page copy and data. Copy is VERBATIM from the approved canvas board
 * Contact.dc.html ("Contact — v2 (simplified)"). Sentences holding a
 * placeholder use {replyTime} / {hours} / {city} tokens, filled from
 * siteConfig.contact through lib/placeholders `fillPlaceholders`, which drops
 * them in production while the value is still bracketed.
 */
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  BriefcaseIcon,
  BuildingsIcon,
  ChatCircleIcon,
  ClockIcon,
  MapPinIcon,
  ShieldCheckIcon,
  SparkleIcon,
  UsersThreeIcon,
  VideoCameraIcon,
} from "@phosphor-icons/react/dist/ssr";

import { servedCountries, siteConfig } from "@/config/site";

/** Token values for every {token} in this file. */
export const contactPlaceholderValues = {
  replyTime: siteConfig.contact.replyTime,
  hours: siteConfig.contact.hours,
  city: siteConfig.contact.city,
} as const;

/* ----------------------------------------------------------------------------
 * Topics: one list, ids match the existing deep links (/contact?topic=…).
 * -------------------------------------------------------------------------- */

export const contactTopicIds = ["eor", "talent", "automation", "careers", "other"] as const;
export type ContactTopicId = (typeof contactTopicIds)[number];

type TopicShape = {
  id: ContactTopicId;
  label: string;
  icon: PhosphorIcon;
  hint: string;
  messageLabel: string;
  placeholder: string;
  tip: string;
};

export const contactTopics = [
  {
    id: "eor",
    label: "Employ someone in the Philippines",
    icon: BuildingsIcon,
    hint: "Employer of Record: we employ them, you direct their work.",
    messageLabel: "Tell us about the role",
    placeholder: "e.g. We’d like to employ a bookkeeper we’ve already found, starting next month.",
    tip: "Helpful to include: the role, how many people, and whether you have already chosen someone.",
  },
  {
    id: "talent",
    label: "Find a professional or team",
    icon: UsersThreeIcon,
    hint: "We source and screen Filipino talent for your business.",
    messageLabel: "What kind of help do you need?",
    placeholder: "e.g. A full-time customer support specialist for our Australian clients.",
    tip: "Helpful to include: the role or skills, full-time or part-time, and when you would like them to start.",
  },
  {
    id: "automation",
    label: "Automate a process",
    icon: SparkleIcon,
    hint: "AI and automation for repetitive work in your tools.",
    messageLabel: "Which process slows you down?",
    placeholder: "e.g. We copy new enquiries from our website into our CRM by hand.",
    tip: "Helpful to include: the task, roughly how often it happens, and the tools you use.",
  },
  {
    id: "careers",
    label: "Work with BehindDesk",
    icon: BriefcaseIcon,
    hint: "For Filipino professionals looking for a role.",
    messageLabel: "Tell us about yourself",
    placeholder: "e.g. I’m a full-stack developer with five years of experience in React and Node.",
    tip: "Helpful to include: your area of expertise, years of experience and the kind of role you want.",
  },
  {
    id: "other",
    label: "Something else",
    icon: ChatCircleIcon,
    hint: "Partnerships, media or any other question.",
    messageLabel: "How can we help?",
    placeholder: "Write your question here.",
    tip: "A few sentences is plenty. We will ask if we need more.",
  },
] as const satisfies readonly TopicShape[];

export type ContactTopic = (typeof contactTopics)[number];

export function getContactTopic(id: ContactTopicId): ContactTopic {
  // contactTopics covers every id (checked in contact.test.ts).
  return contactTopics.find((topic) => topic.id === id) as ContactTopic;
}

/* ----------------------------------------------------------------------------
 * Country select: served countries, then the Philippines and Other.
 * -------------------------------------------------------------------------- */

export const contactCountryOptions = [
  ...servedCountries.map(({ code, name }) => ({ value: code, label: name })),
  { value: "PH", label: "Philippines" },
  { value: "OTHER", label: "Other" },
] as const;

export const contactCountryCodes = contactCountryOptions.map((option) => option.value);
export type ContactCountryCode = (typeof contactCountryOptions)[number]["value"];

/** SEO. The reply clause is dropped while replyTime is a placeholder. */
export const contactMeta = {
  title: "Contact",
  description:
    "Book a free 30-minute discovery call or message BehindDesk Global about Employer of Record, Filipino talent or automation.",
  descriptionReply: "We reply within {replyTime}.",
  breadcrumb: { home: "Home", current: "Contact" },
} as const;

/* ----------------------------------------------------------------------------
 * Hero + the two paths
 * -------------------------------------------------------------------------- */

export const contactHero = {
  breadcrumb: { home: "Home", current: "Contact" },
  eyebrow: "CONTACT",
  heading: "Let's talk about what you need.",
  /** Production drops `leadReply` while replyTime is a placeholder. */
  lead: "Choose whichever is easier for you.",
  leadReply: "Either way, a person from our team replies within {replyTime}.",
} as const;

export const contactPaths = {
  call: {
    icon: VideoCameraIcon,
    badge: "RECOMMENDED",
    title: "Book a discovery call",
    text: "A free 30-minute video call. Talk it through, and we'll recommend the right next step.",
    pills: ["30 minutes", "No obligation", "Pick a time that suits you"],
    action: "Choose a time",
    newTab: "(opens in a new tab)",
  },
  message: {
    icon: ChatCircleIcon,
    title: "Send us a message",
    text: "Prefer to write? Tell us what you need in two short steps and we'll reply by email.",
    pills: ["About 2 minutes", "Reply by email"],
    action: "Write a message",
  },
  emailLead: "Or email us directly at ",
} as const;

/* ----------------------------------------------------------------------------
 * Aside: what happens next + good to know
 * -------------------------------------------------------------------------- */

export const contactNextSteps = {
  eyebrow: "WHAT HAPPENS NEXT",
  /** Production drops a step whose title still holds a placeholder. */
  steps: [
    {
      title: "A person reads your message",
      text: "Not a bot. It goes straight to our team.",
    },
    {
      title: "We reply within {replyTime}",
      text: "With answers, or a few short questions.",
    },
    {
      title: "A call, if it helps",
      text: "We’ll suggest a 30-minute call when talking is faster.",
    },
  ],
} as const;

export const contactGoodToKnow = {
  eyebrow: "GOOD TO KNOW",
  hours: {
    icon: ClockIcon,
    label: "Hours:",
    /** Dropped in production while hours is a placeholder. */
    text: `Monday to Friday, {hours} ${siteConfig.contact.timezoneLabel}`,
  },
  location: {
    icon: MapPinIcon,
    label: "Based in:",
    /** "{city}, " is dropped in production while city is a placeholder. */
    city: "{city}, ",
    text: "Philippines. Serving Australia, the US, Canada and the UK.",
  },
  privacy: {
    icon: ShieldCheckIcon,
    before: "Your details are used only to reply to you. See our ",
    link: { label: "Privacy Policy", href: "/privacy" },
    after: ".",
  },
} as const;

/* ----------------------------------------------------------------------------
 * The form
 * -------------------------------------------------------------------------- */

export const contactForm = {
  heading: "Send us a message",
  stepOf: "Step {step} of 2",
  step1: {
    legend: "What can we help you with?",
    sub: "Choose the closest one. You can add details in the next step.",
    hintEmpty: "Select an option to continue.",
    hintChosen: "Next: your details and message.",
    continue: "Continue",
  },
  step2: {
    legend: "Your details and message",
    about: "About:",
    change: "Change",
    fields: {
      name: "Full name",
      email: "Work email",
      emailCareers: "Email",
      company: "Company",
      country: "Country",
      countryPrompt: "Select…",
      profileUrl: "LinkedIn profile or CV link",
      profileUrlPlaceholder: "https://",
      optional: "(optional)",
      honeypot: "Leave this field empty",
    },
    counter: "{count} / 2000",
    consent: {
      before:
        "I agree that BehindDesk Global can contact me about this message, as described in the ",
      link: { label: "Privacy Policy", href: "/privacy" },
      after: ".",
    },
    back: "Back",
    submit: "Send message",
    sending: "Sending…",
    requiredNote: "All fields are required unless marked optional.",
  },
  errorSummary: "Please check the following:",
  errorBanner: {
    before: "We couldn't send your message. Please try again, or email us at ",
    after: ".",
  },
} as const;

/** Plain-language validation messages, shared by the client and the server. */
export const contactErrors = {
  topic: "Choose an option to continue.",
  name: "Enter your full name.",
  nameTooLong: "Enter a name under 100 characters.",
  /** Neutral wording: careers labels the field "Email", not "Work email". */
  email: "Enter your email, like name@company.com",
  emailTooLong: "Enter an email address under 254 characters.",
  companyTooLong: "Enter a company name under 120 characters.",
  country: "Choose a country from the list.",
  profileUrl: "Enter a link that starts with https://, like your LinkedIn profile.",
  messageTooShort: "Tell us a little more: at least 10 characters.",
  messageTooLong: "Keep your message under 2,000 characters.",
  consent: "Tick the box so we can reply to you.",
} as const;

export const contactSuccess = {
  heading: "Thanks. Your message is on its way.",
  /** Only when siteConfig.contact.sendsCopyToSender is true. */
  copySent: "We've sent a copy to your inbox.",
  /** Production drops this sentence while replyTime is a placeholder. */
  reply: "A person from our team will reply within {replyTime}.",
  talk: "Would you rather talk it through?",
  talkCta: "Book a discovery call",
  again: "Send another message",
} as const;

/* ----------------------------------------------------------------------------
 * FAQ
 * -------------------------------------------------------------------------- */

export const contactFaq = {
  eyebrow: "QUESTIONS",
  heading: "Before you get in touch.",
  /** Production drops an item whose answer still holds a placeholder. */
  items: [
    {
      question: "Is the discovery call free?",
      answer:
        "Yes. It is a no-obligation 30-minute video call to understand what you need and recommend the right next step.",
    },
    {
      question: "How quickly will you reply?",
      answer:
        "Within {replyTime}, Monday to Friday, Philippine time. If you book a call, you choose the time yourself.",
    },
    {
      question: "Do I need to know which service I need?",
      answer:
        'No. Choose the closest option or "Something else" and describe your situation. We will point you to the right fit.',
    },
    {
      question: "I am a Filipino professional. Can I apply?",
      answer:
        'Yes. Choose "Work with BehindDesk" in the form and share your LinkedIn profile or CV link.',
    },
  ],
} as const;
