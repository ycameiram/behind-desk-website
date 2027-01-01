import {
  AddressBookIcon,
  BellRingingIcon,
  CalendarCheckIcon,
  ChatTextIcon,
  PhoneCallIcon,
  UserSwitchIcon,
} from "@phosphor-icons/react/dist/ssr";

import { automationSteps } from "@/content/automation";
import { missedCallsMeta } from "@/content/missed-calls";
import type { ServicePage } from "@/content/services/types";
import { photos } from "@/content/shared/photos";

/** AI receptionist setup (SEO plan task 23). The limits repeat automationRules. */
export const aiReceptionistPage: ServicePage = {
  id: "ai-receptionist",
  meta: {
    title: "AI Receptionist Setup for Small Business",
    description:
      "An AI receptionist set up for your small business: it answers common questions, offers real booking times and texts missed callers. Your team stays in control.",
    path: "/ai-automation/ai-receptionist",
  },
  name: "AI receptionist setup",
  serviceType: "AI receptionist and missed-call text back setup",
  parent: { label: "AI & Automation", href: "/ai-automation" },
  hero: {
    heading: "AI receptionist setup for small businesses",
    tagline: "Calls and messages answered when you can’t.",
    lead: "We set up an assistant that answers common questions, offers real booking times and texts people back after a missed call. Anything unusual goes to your team.",
    primary: { label: "Ask about an AI receptionist", href: "/contact?topic=automation" },
    secondary: { label: "See an example", href: "#ai-receptionist-demo" },
    photo: photos.automation,
  },
  demo: {
    heading: "Watch a booking arrive while you’re busy.",
    lead: "A salon after closing time, and a restaurant on a full Friday night.",
    set: "receptionist",
  },
  tasks: {
    heading: "What we can set up.",
    text: "You don’t need all of it. Many businesses should start with missed-call text back, because it is the smallest change.",
    items: [
      {
        icon: ChatTextIcon,
        title: "Missed-call text back",
        text: "A caller you couldn’t answer gets a text, so they can reply instead of ringing someone else.",
      },
      {
        icon: PhoneCallIcon,
        title: "Call and message answering",
        text: "Common questions answered from information you have approved.",
      },
      {
        icon: CalendarCheckIcon,
        title: "Booking",
        text: "Open times come from your live calendar. It never guesses.",
      },
      {
        icon: BellRingingIcon,
        title: "Confirmations and reminders",
        text: "Sent automatically, with an easy way to change or cancel.",
      },
      {
        icon: UserSwitchIcon,
        title: "Handover to a person",
        text: "Unclear, sensitive or unusual requests go to your team.",
      },
      {
        icon: AddressBookIcon,
        title: "A record of every inquiry",
        text: "Name, need and source saved in your CRM, with nothing retyped.",
      },
    ],
  },
  table: {
    heading: "What it should answer, and what it shouldn’t.",
    lead: "We agree this list with you before launch, and test it before a customer uses it.",
    caption: "Who handles each kind of request",
    head: ["Request", "Assistant", "Your team"],
    rows: [
      ["Opening hours, location and services", "Answers", "Keeps the information up to date"],
      ["A standard booking", "Offers open times and confirms", "Sees it in the calendar"],
      ["A change or cancellation", "Handles it within your rules", "Is told when it matters"],
      ["A complaint or an unusual request", "Takes the details", "Replies in person"],
      ["Clinical questions or regulated advice", "Does not answer", "Always handles it"],
    ],
  },
  checklist: {
    heading: "What we need from you.",
    text: "Gather these and the first conversation will go further. Please don’t send passwords.",
    items: [
      "Your services, prices and opening hours, in writing",
      "The name of your phone provider and your booking system",
      "The ten questions customers ask most",
      "The requests that must always reach a person, and who that person is",
      "What should happen outside opening hours",
    ],
  },
  steps: {
    heading: automationSteps.heading,
    size: "compact",
    steps: automationSteps.steps,
  },
  faq: {
    heading: "Questions about AI receptionists.",
    items: [
      {
        question: "Does it replace my receptionist?",
        answer:
          "No. It covers the gaps: busy hours, evenings and days off. A person can always take over, and the conversations that need care stay with your team.",
      },
      {
        question: "What happens when it doesn’t know the answer?",
        answer:
          "It hands over to your team. Prices, stock and bookings come from your systems or not at all, so it never invents an answer.",
      },
      {
        question: "Should customers be told they are talking to AI?",
        answer:
          "We recommend it. A short line in the greeting is honest, and it makes asking for a person easier. You approve the wording before launch.",
      },
      {
        question: "Will it work with my booking system?",
        answer:
          "That is the first thing we check. Some systems connect directly, some need a tool in between and some don’t allow it. We tell you which before you commit to any work.",
      },
      {
        question: "What does it cost?",
        answer:
          "It depends on what you need it to do and the systems it connects to. You receive a written proposal before any work begins. Phone, text and software providers charge separately, so ask us to list those too.",
      },
      {
        question: "Is it worth it for a small business?",
        answer:
          "Only if missed calls are costing you work. Our missed-call calculator lets you check with your own numbers. If the answer is small, something else probably deserves your time first.",
      },
    ],
  },
  related: {
    heading: "See it for your business, and check it’s worth it.",
    items: [
      {
        title: "AI receptionist for salons and spas",
        text: "Late changes, service times and what your booking system allows.",
        href: "/ai-automation/ai-receptionist/salons",
      },
      {
        title: "AI receptionist for restaurants and cafés",
        text: "Reservations during service, with allergies left to your team.",
        href: "/ai-automation/ai-receptionist/restaurants",
      },
      {
        title: missedCallsMeta.title,
        text: "See what unanswered calls are worth in a year, using your own numbers.",
        href: missedCallsMeta.path,
      },
      {
        title: "AI with a human in the loop",
        text: "Which steps AI can do alone, and which should wait for a person.",
        href: "/insights/ai-assistants-human-in-the-loop",
      },
      {
        title: "GoHighLevel setup and support",
        text: "One system that can handle calls, texts, bookings and contacts.",
        href: "/ai-automation/gohighlevel",
      },
    ],
  },
  closing: {
    heading: "Tell us which calls you miss.",
    text: "Share what people usually ring about and the systems you use. We will come prepared with ideas for your business.",
    primary: { label: "Ask about an AI receptionist", href: "/contact?topic=automation" },
  },
};
