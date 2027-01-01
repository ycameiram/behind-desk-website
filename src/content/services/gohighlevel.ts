import {
  AddressBookIcon,
  CalendarCheckIcon,
  ChartBarIcon,
  ChatTextIcon,
  EnvelopeSimpleIcon,
  PlugsIcon,
} from "@phosphor-icons/react/dist/ssr";

import { automationSteps } from "@/content/automation";
import type { ServicePage } from "@/content/services/types";
import { photos } from "@/content/shared/photos";

/**
 * GoHighLevel setup (SEO plan task 26). No partnership is claimed or denied:
 * the founders have not said whether one exists.
 */
export const goHighLevelPage: ServicePage = {
  id: "gohighlevel",
  meta: {
    title: "GoHighLevel Setup and Support",
    description:
      "GoHighLevel set up around how you win and keep customers: pipelines, calendars, missed-call text back and follow-up. Built for you, or run by a specialist.",
    path: "/ai-automation/gohighlevel",
  },
  name: "GoHighLevel setup and support",
  serviceType: "GoHighLevel CRM setup and administration",
  parent: { label: "AI & Automation", href: "/ai-automation" },
  hero: {
    heading: "GoHighLevel setup and support",
    tagline: "Set up around your business, then looked after.",
    lead: "GoHighLevel puts contacts, calendars, calls, texts and email in one place. We set it up around how you win and keep customers, or find a specialist to run it with you.",
    primary: { label: "Ask about GoHighLevel", href: "/contact?topic=automation" },
    secondary: { label: "Compare the two ways", href: "#gohighlevel-table" },
    photo: photos.interview,
  },
  tasks: {
    heading: "What we can set up.",
    text: "We start with the part that is costing you the most time or the most customers.",
    items: [
      {
        icon: AddressBookIcon,
        title: "Contacts and pipelines",
        text: "Clean records, and stages that match how you really sell.",
      },
      {
        icon: CalendarCheckIcon,
        title: "Forms and calendars",
        text: "Inquiries and bookings that land in the right place.",
      },
      {
        icon: ChatTextIcon,
        title: "Missed-call text back",
        text: "A text to callers you couldn’t answer, without texting the same person twice.",
      },
      {
        icon: EnvelopeSimpleIcon,
        title: "Follow-up",
        text: "Emails and texts to people who agreed to hear from you, with an easy way out.",
      },
      {
        icon: ChartBarIcon,
        title: "Dashboards",
        text: "The numbers you check, gathered for you.",
      },
      {
        icon: PlugsIcon,
        title: "Connections",
        text: "Your other tools sharing data, without retyping.",
      },
    ],
  },
  table: {
    heading: "Two ways to get help.",
    lead: "Not sure which fits? We recommend one after a short call.",
    caption: "A project or a person",
    head: ["What to compare", "We build it", "A specialist joins you"],
    rows: [
      [
        "Best for",
        "A first setup, or one that needs repairing",
        "An account that needs care every week",
      ],
      ["Scope", "A defined project, agreed in writing", "Part-time or full-time hours"],
      ["Who directs it", "We deliver to the agreed scope", "You set the priorities"],
      ["You receive", "A tested setup, training and a guide", "A person selected for the role"],
    ],
  },
  checklist: {
    heading: "Signs your account needs a review.",
    text: "If two or more sound familiar, repair what you have before you add anything new.",
    items: [
      "New leads arrive, but nobody is responsible for them",
      "The same person appears in your contacts twice",
      "Automatic messages go out that nobody has read in months",
      "Your team keeps a separate spreadsheet because it’s easier",
      "A step can fail without anyone being told",
    ],
  },
  checks: {
    heading: "One setting worth checking today.",
    lead: "You can do this yourself, without our help.",
    items: [
      {
        title: "Repeat callers and missed-call texts",
        text: "GoHighLevel’s own guide says its missed-call text goes out after every missed call, even when the same person rings several times in a few minutes. It suggests using a workflow with a wait step, so the caller gets one message.",
        source: {
          label: "GoHighLevel’s missed-call guide",
          href: "https://help.gohighlevel.com/support/solutions/articles/48001239140",
        },
      },
    ],
  },
  steps: {
    heading: automationSteps.heading,
    size: "compact",
    steps: automationSteps.steps,
  },
  faq: {
    heading: "Questions about GoHighLevel.",
    items: [
      {
        question: "Do I need an account before we talk?",
        answer:
          "No. If you don’t have one, we start with what you need and say so if a simpler tool would do the job.",
      },
      {
        question: "Can you fix a setup someone else built?",
        answer:
          "Yes. We review what is there first, then agree what to keep, repair or remove before we change anything.",
      },
      {
        question: "Do you need my password?",
        answer:
          "No. Please never send passwords or API keys through our form. Access is agreed in writing, and limited to what the work needs.",
      },
      {
        question: "What does it cost?",
        answer:
          "It depends on how much there is to set up and whether you want a project or a person. You receive a written proposal before any work begins. GoHighLevel charges for its own subscription and usage.",
      },
      {
        question: "GoHighLevel, or Zapier, Make or n8n?",
        answer:
          "They do different jobs. GoHighLevel holds your contacts, calendars and messages. Zapier, Make and n8n move information between separate tools. Some businesses need one, and some use both.",
      },
    ],
  },
  related: {
    heading: "Compare before you choose.",
    items: [
      {
        title: "Zapier, Make or n8n?",
        text: "What each one charges for, and which suits a small business.",
        href: "/insights/zapier-make-or-n8n",
      },
      {
        title: "AI receptionist setup",
        text: "Calls and messages answered when you can’t.",
        href: "/ai-automation/ai-receptionist",
      },
      {
        title: "Five workflows to automate first",
        text: "Practical places for a small team to start.",
        href: "/insights/five-workflows-to-automate-first",
      },
      {
        title: "Virtual assistants",
        text: "For someone to keep your contacts and calendar tidy each week.",
        href: "/talent-solutions/virtual-assistants",
      },
    ],
  },
  closing: {
    heading: "Tell us what GoHighLevel should be doing for you.",
    text: "Share what works, what doesn’t and the tools around it. We will come prepared with ideas for your business.",
    primary: { label: "Ask about GoHighLevel", href: "/contact?topic=automation" },
  },
};
