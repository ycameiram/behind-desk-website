import {
  CalendarDotsIcon,
  ChatCircleDotsIcon,
  FilesIcon,
  HeartbeatIcon,
  ShareNetworkIcon,
  ShoppingBagIcon,
} from "@phosphor-icons/react/dist/ssr";

import type { ServicePage } from "@/content/services/types";
import { photos } from "@/content/shared/photos";
import { talentOrEor } from "@/content/shared/service-answers";
import { talentAfter } from "@/content/talent";

/** Virtual assistants (SEO plan task 26). Tasks follow the roles in talent-fields.ts. */
export const virtualAssistantsPage: ServicePage = {
  id: "virtual-assistants",
  meta: {
    title: "Filipino Virtual Assistants",
    description:
      "A virtual assistant from the Philippines, part-time or full-time, selected for your tasks, tools and hours. You meet the shortlist and make the final choice.",
    path: "/talent-solutions/virtual-assistants",
  },
  name: "Virtual assistants",
  serviceType: "Virtual assistant services",
  parent: { label: "Talent Solutions", href: "/talent-solutions" },
  hero: {
    heading: "Virtual assistants from the Philippines",
    tagline: "Someone to take on the work that keeps interrupting yours.",
    lead: "A dedicated assistant, part-time or full-time, selected for your tasks, your tools and your hours. You meet the people we recommend, and you choose.",
    primary: { label: "Ask about a virtual assistant", href: "/contact?topic=talent" },
    secondary: { label: "Is an assistant what you need?", href: "#virtual-assistants-table" },
    photo: photos.team,
  },
  tasks: {
    heading: "What an assistant can take on.",
    text: "Most roles mix two or three of these. Start with the tasks that come back every week.",
    items: [
      {
        icon: CalendarDotsIcon,
        title: "Inbox and calendar",
        text: "Sorting email, booking meetings and keeping your day in order.",
      },
      {
        icon: ChatCircleDotsIcon,
        title: "Customer replies",
        text: "Answering everyday questions, and passing the rest to you.",
      },
      {
        icon: FilesIcon,
        title: "Documents and records",
        text: "Updating your CRM, tidying files and preparing reports.",
      },
      {
        icon: ShoppingBagIcon,
        title: "Online store support",
        text: "Order questions, returns and product listings.",
      },
      {
        icon: ShareNetworkIcon,
        title: "Social media and email",
        text: "Scheduling posts and sending the campaigns you approve.",
      },
      {
        icon: HeartbeatIcon,
        title: "Healthcare front desk",
        text: "Scheduling and patient coordination. Nonclinical support only.",
      },
    ],
  },
  table: {
    heading: "Assistant, specialist or automation?",
    lead: "An assistant isn’t always the answer. This is how we would choose.",
    caption: "Which kind of help fits the work",
    head: ["Choose", "When the work", "For example"],
    rows: [
      [
        "A virtual assistant",
        "Is varied, and needs everyday judgment",
        "Email, bookings and customer replies",
      ],
      ["A specialist", "Needs one skill, most of the week", "Bookkeeping, design or paraplanning"],
      [
        "Automation",
        "Follows the same steps every time",
        "Reminders, confirmations and copying data",
      ],
    ],
  },
  checklist: {
    heading: "Five things to write down first.",
    text: "A short brief gets you a better shortlist. Rough notes are fine.",
    items: [
      "The tasks that come back every week, and roughly how long each one takes",
      "The tools they will work in",
      "The hours you need covered, and your time zone",
      "What good work looks like after the first month",
      "The decisions that must always come back to you",
    ],
  },
  steps: { heading: talentAfter.heading, size: "serif", steps: talentAfter.steps },
  faq: {
    heading: "Questions about virtual assistants.",
    items: [
      {
        question: "What does a virtual assistant cost?",
        answer:
          "It depends on the role, the hours and the skills you need. Part-time is 10 to 30 hours a week, and full-time is typically 40. We send a written proposal before you commit to anything.",
      },
      {
        question: "Can they work my hours?",
        answer:
          "Tell us the hours you need when you describe the role. We recommend people who fit, and agree the working hours with both of you before day one.",
      },
      {
        question: "Do I get to interview them?",
        answer: "Always. You meet the shortlist and make the final decision.",
      },
      {
        question: "Who manages them day to day?",
        answer:
          "You set the priorities for the work. We coordinate the service, check in regularly and give you one contact for questions, feedback and changes.",
      },
      {
        question: "I’ve already found someone. Can you employ them?",
        answer: talentOrEor,
      },
    ],
  },
  related: {
    heading: "Read before you hire.",
    items: [
      {
        title: "Job board or managed hiring?",
        text: "OnlineJobs.ph compared with a managed provider like us.",
        href: "/insights/job-board-or-managed-hiring",
      },
      {
        title: "The first 90 days",
        text: "How to start well with a Filipino professional.",
        href: "/insights/working-well-with-a-filipino-professional",
      },
      {
        title: "Paraplanning support",
        text: "For Australian financial advice firms: research, records and draft documents.",
        href: "/talent-solutions/paraplanning",
      },
      {
        title: "GoHighLevel setup and support",
        text: "If the CRM your assistant will work in needs sorting out first.",
        href: "/ai-automation/gohighlevel",
      },
    ],
  },
  closing: {
    heading: "Tell us what you would hand over first.",
    text: "Share the tasks, the tools and the hours. We will reply with a recommended approach and a written proposal.",
    primary: { label: "Ask about a virtual assistant", href: "/contact?topic=talent" },
  },
};
