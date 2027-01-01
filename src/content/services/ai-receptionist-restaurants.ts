import {
  ArrowsClockwiseIcon,
  BellRingingIcon,
  CalendarCheckIcon,
  ForkKnifeIcon,
  UserSwitchIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";

import { automationSteps } from "@/content/automation";
import { missedCallsMeta } from "@/content/missed-calls";
import type { ServicePage } from "@/content/services/types";
import { photos } from "@/content/shared/photos";

const ALLERGEN_GUIDE =
  "https://www.gov.uk/government/publications/allergen-information-for-non-prepacked-foods-best-practice/allergen-information-for-non-prepacked-foods-best-practice";

/**
 * AI receptionist for restaurants (SEO plan task 23). Sources were read on
 * 2027-01-01: re-check them once a year. It never answers allergy questions.
 */
export const restaurantReceptionistPage: ServicePage = {
  id: "restaurant-receptionist",
  meta: {
    title: "AI Receptionist for Restaurants",
    description:
      "An AI receptionist for your restaurant: it answers common questions and takes reservations during service. Allergies and large groups go straight to your team.",
    path: "/ai-automation/ai-receptionist/restaurants",
  },
  name: "AI receptionist for restaurants",
  serviceType: "AI receptionist setup for restaurants and cafés",
  parent: { label: "AI & Automation", href: "/ai-automation" },
  hub: { label: "AI receptionist setup", href: "/ai-automation/ai-receptionist" },
  hero: {
    heading: "AI receptionist for restaurants and cafés",
    tagline: "Reservations answered in the middle of service.",
    lead: "We set up an assistant that answers the questions you hear every day and books tables from your own system. Allergies and large groups go to your team.",
    primary: { label: "Ask about my restaurant", href: "/contact?topic=automation" },
    secondary: { label: "See an example", href: "#restaurant-receptionist-demo" },
    photo: photos.network,
  },
  demo: {
    heading: "A nut allergy, passed to a person.",
    lead: "See where the assistant stops, then a simple booking from start to finish.",
    set: "restaurant",
  },
  tasks: {
    heading: "What it can do during service.",
    text: "It looks after the simple requests, so your staff can look after the guests in front of them.",
    items: [
      {
        icon: CalendarCheckIcon,
        title: "Table reservations",
        text: "Open tables come from your booking system. It never guesses.",
      },
      {
        icon: ForkKnifeIcon,
        title: "Hours, menu and directions",
        text: "Answered from information you have approved, including holiday hours.",
      },
      {
        icon: ArrowsClockwiseIcon,
        title: "Changes and cancellations",
        text: "A guest can cancel with a text, so you know about the free table sooner.",
      },
      {
        icon: BellRingingIcon,
        title: "Reminders",
        text: "Sent before the visit, with an easy way to cancel.",
      },
      {
        icon: UsersThreeIcon,
        title: "Large groups and events",
        text: "The date, numbers and request are collected and ready for your reply.",
      },
      {
        icon: UserSwitchIcon,
        title: "Allergies",
        text: "Noted and passed to a person. It never tells a guest that a dish is safe.",
      },
    ],
  },
  table: {
    heading: "Who answers what in a restaurant.",
    lead: "A starting point. You set the limits, such as the largest table it may book alone.",
    caption: "Who handles each kind of restaurant request",
    head: ["A guest asks", "Assistant", "Your team"],
    rows: [
      ["Are you open on Sunday?", "Answers", "Keeps the hours up to date"],
      ["For a table within your limit", "Offers open times and confirms", "Sees it in the system"],
      ["For a large group or an event", "Collects the details", "Agrees it with the guest"],
      ["About an allergy", "Takes a note, gives no answer", "Talks to the guest"],
      ["To say they are running late", "Passes the message on", "Decides about the table"],
    ],
  },
  checks: {
    heading: "Check these before you choose a tool.",
    lead: "We read these pages on 1 January 2027. Plans and rules change, so ask your provider too.",
    items: [
      {
        title: "SevenRooms has its own",
        text: "It sells a voice assistant that takes new bookings, changes and cancellations. If you already use SevenRooms, compare that one first.",
        source: {
          label: "SevenRooms Voice AI",
          href: "https://sevenrooms.com/platform/voiceai/",
        },
      },
      {
        title: "OpenTable uses approved links",
        text: "One provider’s guide shows its assistant being switched on inside OpenTable, for Core and Pro customers. A tool without such a link can send your booking page instead.",
        source: {
          label: "PolyAI’s OpenTable guide",
          href: "https://docs.poly.ai/integrations/opentable",
        },
      },
      {
        title: "Allergies need a conversation",
        text: "The UK’s Food Standards Agency says it is best practice to give allergen information in writing and back it up with a conversation with staff.",
        source: { label: "Food Standards Agency guide", href: ALLERGEN_GUIDE },
      },
      {
        title: "Ask again on the day",
        text: "For food ordered ahead, such as a group meal, the same guide says to discuss allergens again before serving. A note taken in advance may not be enough.",
        source: { label: "See “Distance selling and pre-ordering”", href: ALLERGEN_GUIDE },
      },
    ],
  },
  checklist: {
    heading: "Decide these first.",
    text: "Five short answers give the assistant its limits. They also help a new host on their first night.",
    items: [
      "The last booking of the night, and your holiday hours",
      "The largest table it may book without asking you",
      "How long you keep a table for a late guest",
      "Who answers allergy questions, and how quickly",
      "Who it should reach during service, and on which phone",
    ],
  },
  steps: {
    heading: automationSteps.heading,
    size: "compact",
    steps: automationSteps.steps,
  },
  faq: {
    heading: "Questions from restaurant owners.",
    items: [
      {
        question: "Can it answer questions about allergens?",
        answer:
          "No. It takes a note and passes the guest to your team, because recipes and suppliers change. It can send a link to your written allergen information if you keep one up to date.",
      },
      {
        question: "Can it take food orders by phone?",
        answer:
          "This setup is for questions and reservations. Orders also involve your till, payments and allergy checks, so we would look at them as a separate piece of work.",
      },
      {
        question: "What happens if nobody is free to take over?",
        answer:
          "You choose before launch. It can take a message and tell the guest when to expect a reply, or alert a second person. It never leaves the guest without an answer.",
      },
      {
        question: "What does it cost for a restaurant?",
        answer:
          "It depends on the tasks you choose and the booking system you use. You receive a written proposal before any work begins. Your booking, phone and text providers charge separately.",
      },
    ],
  },
  related: {
    heading: "Work out if you need it.",
    items: [
      {
        title: missedCallsMeta.title,
        text: "Put in your own missed calls and average table, and see the yearly figure.",
        href: missedCallsMeta.path,
      },
      {
        title: "AI with a human in the loop",
        text: "Which steps AI can do alone, and which should wait for a person.",
        href: "/insights/ai-assistants-human-in-the-loop",
      },
      {
        title: "AI receptionist setup",
        text: "Everything we can set up, and what we need from you.",
        href: "/ai-automation/ai-receptionist",
      },
    ],
  },
  closing: {
    heading: "Tell us about your busiest night.",
    text: "Share your booking system and what guests ring about most. We will tell you what it allows before you commit to anything.",
    primary: { label: "Ask about my restaurant", href: "/contact?topic=automation" },
  },
};
