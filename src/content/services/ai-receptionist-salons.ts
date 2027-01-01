import {
  ArrowsClockwiseIcon,
  BellRingingIcon,
  ChatTextIcon,
  ClockIcon,
  ListChecksIcon,
  UserSwitchIcon,
} from "@phosphor-icons/react/dist/ssr";

import { automationSteps } from "@/content/automation";
import { missedCallsMeta } from "@/content/missed-calls";
import type { ServicePage } from "@/content/services/types";
import { photos } from "@/content/shared/photos";

/**
 * AI receptionist for salons (SEO plan task 23). What each booking system
 * allows was read on its own pages on 2027-01-01: re-check it once a year.
 */
export const salonReceptionistPage: ServicePage = {
  id: "salon-receptionist",
  meta: {
    title: "AI Receptionist for Salons",
    description:
      "An AI receptionist for your salon: it offers times that fit the service, moves appointments within your rules and texts missed callers. Your team is in charge.",
    path: "/ai-automation/ai-receptionist/salons",
  },
  name: "AI receptionist for salons",
  serviceType: "AI receptionist setup for salons and spas",
  parent: { label: "AI & Automation", href: "/ai-automation" },
  hub: { label: "AI receptionist setup", href: "/ai-automation/ai-receptionist" },
  hero: {
    heading: "AI receptionist for salons and spas",
    tagline: "Bookings answered while your hands are full.",
    lead: "We set up an assistant that offers times from your own calendar, moves appointments within your rules and texts back the callers you couldn’t answer.",
    primary: { label: "Ask about my salon", href: "/contact?topic=automation" },
    secondary: { label: "See an example", href: "#salon-receptionist-demo" },
    photo: photos.aboutStory,
  },
  demo: {
    heading: "A late change, handled between clients.",
    lead: "See a client move an appointment, then a booking that arrives after closing.",
    set: "salon",
  },
  tasks: {
    heading: "What it can take off your hands.",
    text: "Start with the one that interrupts you most. The rest can follow once it works.",
    items: [
      {
        icon: ChatTextIcon,
        title: "Missed-call text back",
        text: "You can’t pick up in the middle of a cut. The caller gets a text and can reply.",
      },
      {
        icon: ClockIcon,
        title: "Times that fit the service",
        text: "A trim and a full color need different slots. It works from your own service list.",
      },
      {
        icon: ArrowsClockwiseIcon,
        title: "Changes and cancellations",
        text: "Moved within the rules you set, and your team is told about the gap.",
      },
      {
        icon: BellRingingIcon,
        title: "Reminders",
        text: "Sent before the visit, with an easy way to change it.",
      },
      {
        icon: ListChecksIcon,
        title: "Service and price questions",
        text: "Answered from your list. If a price needs a consultation, it says so.",
      },
      {
        icon: UserSwitchIcon,
        title: "Handover to your team",
        text: "Color corrections, skin reactions and complaints always reach a person.",
      },
    ],
  },
  table: {
    heading: "Who answers what in a salon.",
    lead: "A starting point. You change it until it matches how you work.",
    caption: "Who handles each kind of salon request",
    head: ["A client asks", "Assistant", "Your team"],
    rows: [
      ["For a cut on Saturday", "Offers open times and confirms", "Sees it in the calendar"],
      ["To move an appointment", "Moves it within your rules", "Is told about the gap"],
      ["For a first color", "Asks your questions", "Decides on a consultation or patch test"],
      ["For a favorite stylist", "Offers that stylist’s times", "Keeps working hours up to date"],
      ["About a reaction or a bad result", "Takes the details only", "Calls back in person"],
    ],
  },
  checks: {
    heading: "Check your booking system first.",
    lead: "Some let another tool add a booking and some don’t. We read these pages on 1 January 2027, and plans change, so ask your provider too.",
    items: [
      {
        title: "Square Appointments",
        text: "Square’s guide for developers says another tool can fully manage a seller’s bookings only on the paid Plus or Premium plan.",
        source: {
          label: "Square’s booking guide",
          href: "https://developer.squareup.com/docs/bookings-api/what-it-is",
        },
      },
      {
        title: "Fresha",
        text: "Its data connector is a paid extra that sends your data out for reports. The guide doesn’t mention adding bookings, so texting your booking link may be the better choice.",
        source: {
          label: "Fresha’s data connector guide",
          href: "https://www.fresha.com/help-center/knowledge-base/reports/432-data-connector-overview",
        },
      },
      {
        title: "Vagaro",
        text: "It can tell other tools about a booking as it happens. Vagaro says to contact its sales team to turn this on.",
        source: {
          label: "Vagaro’s announcement",
          href: "https://www.vagaro.com/pro/updates/webhooks",
        },
      },
      {
        title: "Any other system",
        text: "Ask your provider two questions. Can another tool see my open times? Can it add a booking? If the second answer is no, the assistant can still send your booking link.",
      },
    ],
  },
  checklist: {
    heading: "Write these down first.",
    text: "They are useful even if you never use an assistant, because a new team member needs the same answers.",
    items: [
      "Every service, how long it really takes and who does it",
      "Your rule for late changes and missed appointments",
      "Services that need a consultation or patch test first",
      "Questions that must always reach a person",
      "Who is told about a gap, and how",
    ],
  },
  steps: {
    heading: automationSteps.heading,
    size: "compact",
    steps: automationSteps.steps,
  },
  faq: {
    heading: "Questions from salon owners.",
    items: [
      {
        question: "Can clients still book their usual stylist?",
        answer:
          "Yes, if your booking system keeps a calendar for each stylist. We check that before we design anything.",
      },
      {
        question: "Can it take a deposit?",
        answer:
          "Payments should stay in your booking or payment system. If yours has a payment link, the assistant can send it. It should never ask for card details in a message.",
      },
      {
        question: "Can it advise a client on color or treatments?",
        answer:
          "No. It can share what is on your service list and arrange a consultation. Advice about hair, skin or a reaction comes from your team.",
      },
      {
        question: "What does it cost for a salon?",
        answer:
          "It depends on the tasks you choose and the systems they connect to. You receive a written proposal before any work begins. Your booking, phone and text providers charge separately.",
      },
    ],
  },
  related: {
    heading: "Work out if you need it.",
    items: [
      {
        title: missedCallsMeta.title,
        text: "Put in your own missed calls and average visit, and see the yearly figure.",
        href: missedCallsMeta.path,
      },
      {
        title: "AI receptionist setup",
        text: "Everything we can set up, and what we need from you.",
        href: "/ai-automation/ai-receptionist",
      },
    ],
  },
  closing: {
    heading: "Tell us how clients book with you today.",
    text: "Share your booking system and what people ring about most. We will tell you what it allows before you commit to anything.",
    primary: { label: "Ask about my salon", href: "/contact?topic=automation" },
  },
};
