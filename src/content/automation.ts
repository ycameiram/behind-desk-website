import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  AddressBookIcon,
  BellRingingIcon,
  CalendarCheckIcon,
  ChartBarIcon,
  ChatCircleDotsIcon,
  EnvelopeSimpleIcon,
  FunnelIcon,
  HandPalmIcon,
  LockKeyIcon,
  PackageIcon,
  PlugsIcon,
  ProhibitIcon,
  ShieldCheckIcon,
  UserSwitchIcon,
} from "@phosphor-icons/react/dist/ssr";

import type { BusinessType } from "@/content/contact";
import { photos } from "@/content/shared/photos";

/** AI & Automation copy: docs/design/v2 (V2Automation). */

type IconItem = { icon: PhosphorIcon; title: string; text: string };

export const automationMeta = {
  title: "AI & Automation for Small Business",
  description:
    "Reply sooner, miss less and stop retyping. We design, build, test and monitor AI and automation around the tools you use, with your team in control.",
  path: "/ai-automation",
} as const;

export const automationHero = {
  heading: "AI and automation for small business",
  tagline: "Less Manual Work. Faster Responses. Smarter Business Operations.",
  lead: "For small and growing businesses that want to reply sooner, miss less and stop retyping. We build it around the tools you use, with your team in control.",
  action: { label: "Request an Automation Consultation", href: "#consult" },
  photo: photos.automationHero,
} as const;

export const automationDesk = { heading: "Watch one request move through the desk." } as const;

export const automationServices: { heading: string; items: readonly IconItem[] } = {
  heading: "Eight ways we take work off your desk.",
  items: [
    {
      icon: EnvelopeSimpleIcon,
      title: "Email and communication automation",
      text: "Sorting, drafting, reminders and follow-ups.",
    },
    {
      icon: ChatCircleDotsIcon,
      title: "AI customer support",
      text: "Answers from your approved information, with handover to your team.",
    },
    {
      icon: FunnelIcon,
      title: "Lead capture and follow-up",
      text: "Every inquiry logged, assigned and answered.",
    },
    {
      icon: CalendarCheckIcon,
      title: "Appointment and booking automation",
      text: "Verified openings, confirmations and reminders.",
    },
    {
      icon: PackageIcon,
      title: "Order and business process automation",
      text: "Orders, approvals and hand-offs that run the same way each time.",
    },
    {
      icon: AddressBookIcon,
      title: "CRM setup and management",
      text: "Clean contacts, clear pipelines and useful records.",
    },
    {
      icon: ChartBarIcon,
      title: "Reporting and dashboards",
      text: "The numbers you check, gathered for you.",
    },
    {
      icon: PlugsIcon,
      title: "Custom integrations",
      text: "Your tools sharing data, without retyping.",
    },
  ],
};

/**
 * "What it looks like in your business": each industry drawn as a desk. The
 * customer's message sits above the line; below it, who does each piece of
 * work. The messages and the who labels were written during the build and
 * await founder approval (docs/design/v2/PROGRESS.md).
 */
export type IndustryDesk = {
  title: string;
  /** The matching "Type of business" in the consultation form. */
  business: BusinessType;
  text: string;
  message: string;
  steps: readonly { who: string; title: string }[];
  /** Our page about this kind of business, when there is one. */
  page?: { label: string; href: string };
};

const AI = "AI";
const AUTOMATION = "Automation";
const PERSON = "A person";

export const automationIndustries: {
  heading: string;
  label: string;
  front: string;
  behind: string;
  note: string;
  action: string;
  items: readonly IndustryDesk[];
} = {
  heading: "What it looks like in your business.",
  label: "Industries",
  front: "In front of the desk",
  behind: "Behind the desk",
  note: "Illustrative example",
  action: "Ask about my business",
  items: [
    {
      title: "Restaurants and cafés",
      business: "Restaurant or café",
      text: "Menu questions and reservation inquiries answered while your staff look after the guests in front of them.",
      message: "Are you open Saturday? We’d like a table for six, and one of us has a nut allergy.",
      steps: [
        { who: AI, title: "Answers menu and opening-hours questions" },
        { who: "Your booking system", title: "Checks real table availability" },
        { who: PERSON, title: "Passes allergies and large groups to staff" },
      ],
      page: {
        label: "AI receptionist for restaurants and cafés →",
        href: "/ai-automation/ai-receptionist/restaurants",
      },
    },
    {
      title: "Salons and spas",
      business: "Salon or spa",
      text: "Appointments booked, changed and confirmed, even when every chair is full.",
      message: "I’m stuck at work and can’t make my 2 pm cut. Could I come Thursday instead?",
      steps: [
        { who: "Your booking system", title: "Matches the service to the right time" },
        { who: AUTOMATION, title: "Confirms and reminds" },
        { who: AUTOMATION, title: "Offers open times after a cancellation" },
      ],
      page: {
        label: "AI receptionist for salons and spas →",
        href: "/ai-automation/ai-receptionist/salons",
      },
    },
    {
      title: "Healthcare practices",
      business: "Healthcare practice",
      text: "Nonclinical administration only: fewer phone calls for your front desk.",
      message: "I’m booked for Tuesday. Is there anything I need to do before my first visit?",
      steps: [
        { who: AUTOMATION, title: "Appointment reminders" },
        { who: AUTOMATION, title: "Intake forms before the visit" },
        { who: PERSON, title: "Anything clinical goes straight to your team" },
      ],
    },
    {
      title: "Real estate",
      business: "Real estate",
      text: "New leads answered, and viewings arranged around your calendar.",
      message: "Is the three-bedroom on your website still available? Could I see it this week?",
      steps: [
        { who: AI, title: "Captures inquiries from every listing" },
        { who: "Your calendar", title: "Schedules viewings" },
        { who: AUTOMATION, title: "Reminds agents to follow up" },
      ],
    },
    {
      title: "Retail and e-commerce",
      business: "Retail or e-commerce",
      text: "Order questions answered from your store’s own data.",
      message: "My order was meant to arrive yesterday. Where is it?",
      steps: [
        { who: "Your store system", title: "Looks up live order status" },
        { who: AUTOMATION, title: "Routes returns to the right person" },
        { who: AI, title: "Flags problems for your team" },
      ],
    },
    {
      title: "Professional services",
      business: "Professional services",
      text: "From first consultation to final invoice, with less admin between.",
      message: "Could I book a call about setting up bookkeeping for my company?",
      steps: [
        { who: "Your calendar", title: "Books consultations" },
        { who: AUTOMATION, title: "Starts client onboarding" },
        { who: AUTOMATION, title: "Prepares invoices and reminders" },
      ],
    },
  ],
};

export const automationPackages = {
  heading: "Start small, or connect everything.",
  lead: "Scope depends on what we find together in discovery. You receive a written proposal before any work begins.",
  items: [
    {
      title: "Starter Automation",
      text: "One or two workflows that remove your most repetitive task.",
      fit: "A good first step if you have never automated anything.",
      includes: ["Process review", "Build and testing", "Guide for your team"],
    },
    {
      title: "Business Growth Automation",
      text: "Connected workflows across leads, bookings, customers and your CRM.",
      fit: "For teams whose tools do not talk to each other yet.",
      includes: ["Everything in Starter", "CRM and integrations", "Reporting dashboard"],
    },
    {
      title: "Intelligent Business Operations",
      text: "AI assistants and automation working across your whole operation.",
      fit: "For businesses ready to redesign how work flows.",
      includes: [
        "Everything in Business Growth",
        "AI assistants with human handoff",
        "Ongoing monitoring and improvement",
      ],
    },
  ],
} as const;

export const automationSteps = {
  heading: "From understanding to improving.",
  steps: [
    { title: "Understand", text: "We map how the work happens today." },
    { title: "Design", text: "You approve the plan, limits and handover points." },
    { title: "Build", text: "We connect your tools in a test setup." },
    { title: "Test", text: "We try real cases, bad data and outages." },
    { title: "Launch", text: "Your team is trained and has a guide." },
    { title: "Monitor", text: "Alerts tell us when something needs attention." },
    { title: "Improve", text: "We adjust as your business changes." },
  ],
} as const;

export const automationRules: { heading: string; text: string; items: readonly IconItem[] } = {
  heading: "Helpful AI knows when to stop.",
  text: "These rules are agreed with you before launch and tested before anyone uses the system.",
  items: [
    {
      icon: UserSwitchIcon,
      title: "A person can always take over",
      text: "Unclear, sensitive or unusual requests are handed to your team.",
    },
    {
      icon: ShieldCheckIcon,
      title: "It never invents an answer",
      text: "Prices, stock, bookings and order status come from your systems, or not at all.",
    },
    {
      icon: LockKeyIcon,
      title: "Only the access it needs",
      text: "Permissions are agreed in writing, and we never ask for passwords in a form.",
    },
    {
      icon: BellRingingIcon,
      title: "Errors raise an alert",
      text: "If a step fails, someone is told and the agreed fallback takes over.",
    },
    {
      icon: HandPalmIcon,
      title: "Opting out is easy",
      text: "People choose whether to hear from you, and can stop at any time.",
    },
    {
      icon: ProhibitIcon,
      title: "Some things stay human",
      text: "No clinical diagnosis and no regulated advice.",
    },
  ],
};

export const automationTools = {
  heading: "Tools we can work with",
} as const;

export const automationConsult = {
  heading: "Request an Automation Consultation",
  text: "Tell us where the time goes. We will come prepared with ideas for your business.",
  warning: "Please don’t include passwords or API keys. We will never ask for them here.",
} as const;
