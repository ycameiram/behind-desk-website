import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  ArrowsClockwiseIcon,
  ForkKnifeIcon,
  HandPalmIcon,
  ScissorsIcon,
  TrayIcon,
  UserPlusIcon,
} from "@phosphor-icons/react/dist/ssr";

/**
 * "Look behind the desk": everyday situations, what the customer sees and
 * who does what behind it. Illustrative only, and labelled so on screen.
 * Wording approved by the user on 2026-12-23.
 */
export type DeskMessage = {
  from: "customer" | "business";
  text: string;
  /** Business replies: who answered, shown under the message. */
  by?: string;
};
export type DeskStep = { who: string; title: string; text: string };
export type DeskScenario = {
  label: string;
  icon: PhosphorIcon;
  front: string;
  /** Message n and step n reveal together. */
  messages: readonly DeskMessage[];
  steps: readonly DeskStep[];
  /** What the business gained, shown once the example has played. */
  result: string;
};

const restaurant: DeskScenario = {
  label: "Restaurant reservation",
  icon: ForkKnifeIcon,
  front: "Friday, 8:40 pm. Your kitchen is full when a guest messages to book.",
  messages: [
    {
      from: "customer",
      text: "Hi! Do you have a table for four this Saturday at 7? It’s my mum’s 60th.",
    },
    { from: "business", text: "Happy birthday to her! Let me check Saturday at 7.", by: "AI" },
    {
      from: "business",
      text: "Good news: a table for four is free. Any allergies we should know about?",
      by: "AI, checking your booking system",
    },
    {
      from: "business",
      text: "You’re booked for Saturday, 7:00 pm. Our team has noted the birthday, and your confirmation is on its way.",
      by: "Automation, with the birthday passed to your team",
    },
  ],
  steps: [
    { who: "AI", title: "Reads the request", text: "Picks out the day, time and party size." },
    {
      who: "Your booking system",
      title: "Checks real availability",
      text: "It looks up the live calendar. It never guesses.",
    },
    {
      who: "A person",
      title: "Handles anything unusual",
      text: "Large groups, allergies and special requests go to your staff.",
    },
    {
      who: "Automation",
      title: "Confirms and reminds",
      text: "Sends the confirmation, then a reminder with an easy way to cancel.",
    },
  ],
  result: "Booked during the rush, without pulling anyone off the floor.",
};

const salon: DeskScenario = {
  label: "Salon booking",
  icon: ScissorsIcon,
  front: "10:15 pm. Your salon closed hours ago, and a client wants to book.",
  messages: [
    { from: "customer", text: "Hi, can I get a cut and color on Saturday morning?" },
    {
      from: "business",
      text: "Of course! Saturday has 9:30 am or 11:00 am. Which suits you?",
      by: "AI, checking your calendar",
    },
    { from: "customer", text: "11, please!" },
    {
      from: "business",
      text: "Booked: Saturday, 11:00 am, cut and color. We’ll remind you on Friday. Reply CHANGE anytime.",
      by: "Automation, with your stylist notified",
    },
  ],
  steps: [
    {
      who: "AI",
      title: "Understands the service",
      text: "Matches the request to your own service list.",
    },
    {
      who: "Your calendar",
      title: "Finds verified openings",
      text: "Only shows times that are really free.",
    },
    {
      who: "Automation",
      title: "Holds the time",
      text: "Reserves the slot so it cannot be booked twice.",
    },
    {
      who: "A person",
      title: "Stays in the loop",
      text: "Your stylist sees the booking, and can step in at any point.",
    },
  ],
  result: "Booked while you were closed, with no back-and-forth.",
};

/** The client's message is the one on /ai-automation. Replies written 2027-01-01. */
const salonChange: DeskScenario = {
  label: "A late change",
  icon: ArrowsClockwiseIcon,
  front: "Tuesday, 12:15 pm. Every chair is full when a client texts.",
  messages: [
    {
      from: "customer",
      text: "I’m stuck at work and can’t make my 2 pm cut. Could I come Thursday instead?",
    },
    {
      from: "business",
      text: "Thanks for telling us. Thursday has 12:30 pm or 5:15 pm. Which suits you?",
      by: "AI, checking your calendar",
    },
    { from: "customer", text: "5:15, please." },
    {
      from: "business",
      text: "Done: your cut is now Thursday at 5:15 pm. See you then!",
      by: "Automation, with your team told about the gap",
    },
  ],
  steps: [
    {
      who: "Your rules",
      title: "Checks what is allowed",
      text: "A change outside your policy goes to a person.",
    },
    {
      who: "Your calendar",
      title: "Finds open times",
      text: "Long enough for the service, with the right stylist.",
    },
    {
      who: "Automation",
      title: "Moves the appointment",
      text: "Holds the new time and frees the old one.",
    },
    {
      who: "A person",
      title: "Fills the gap",
      text: "Your team sees the free slot and decides who to offer it to.",
    },
  ],
  result: "Moved without a phone call, and your team knows about the gap.",
};

/** The guest's message is the one on /ai-automation. Replies written 2027-01-01. */
const restaurantAllergy: DeskScenario = {
  label: "An allergy",
  icon: HandPalmIcon,
  front: "Friday, 7:20 pm. Everyone is serving when a guest messages.",
  messages: [
    {
      from: "customer",
      text: "Are you open Saturday? We’d like a table for six, and one of us has a nut allergy.",
    },
    {
      from: "business",
      text: "Yes, we’re open from 5 pm on Saturday. What time would you like?",
      by: "AI, from your opening hours",
    },
    { from: "customer", text: "7:30, please." },
    {
      from: "business",
      text: "Thank you. Because of the allergy, someone from our team will message you tonight to talk it through and confirm.",
      by: "AI, handing over to your team",
    },
  ],
  steps: [
    { who: "AI", title: "Reads the request", text: "Six people, Saturday, and a nut allergy." },
    {
      who: "AI",
      title: "Answers the simple part",
      text: "Opening hours come from information you approved.",
    },
    {
      who: "Your booking system",
      title: "Checks for a table",
      text: "So your team knows what is free before they reply.",
    },
    {
      who: "A person",
      title: "Takes over",
      text: "Your team talks to the guest about the allergy, then confirms.",
    },
  ],
  result: "The easy question answered at once, and the important one left to a person.",
};

const lead: DeskScenario = {
  label: "New sales lead",
  icon: TrayIcon,
  front: "A potential client fills in your website form while you’re with another client.",
  messages: [
    {
      from: "customer",
      text: "Hi, I run two cafés and I’m drowning in bookkeeping. Can you help?",
    },
    {
      from: "business",
      text: "Thanks for reaching out! We have your message, and a specialist will reply shortly.",
      by: "Automation",
    },
    {
      from: "business",
      text: "Hi, this is your account manager. Two cafés is right up our street. Would Tuesday 10 am or Wednesday 2 pm suit a 15-minute call?",
      by: "Your team, from an AI draft",
    },
    { from: "customer", text: "Tuesday at 10 works. Thank you for getting back so quickly!" },
  ],
  steps: [
    {
      who: "Automation",
      title: "Adds the lead to your CRM",
      text: "Name, need and source, with nothing retyped.",
    },
    {
      who: "Automation",
      title: "Alerts the right person",
      text: "Your team is notified with the full message.",
    },
    {
      who: "A person",
      title: "Approves the reply",
      text: "AI drafts it. Your team checks and sends it.",
    },
    {
      who: "Automation",
      title: "Follows up with consent",
      text: "Only people who agreed are contacted, and they can opt out.",
    },
  ],
  result: "Answered and booked for a call while you stayed with your client.",
};

const hire: DeskScenario = {
  label: "A new team member",
  icon: UserPlusIcon,
  front: "Your customer support specialist, on your hours, helping a worried customer.",
  messages: [
    {
      from: "customer",
      text: "Hi, my order hasn’t arrived and it’s a gift for tomorrow. Can you help?",
    },
    {
      from: "business",
      text: "I’m sorry for the worry! Let me check that for you right now.",
      by: "Your specialist",
    },
    {
      from: "business",
      text: "Good news: it’s with the courier and due tomorrow before noon. I’ll message you the moment it’s delivered.",
      by: "Your specialist",
    },
    { from: "customer", text: "You’re a lifesaver. Thank you so much!" },
  ],
  steps: [
    {
      who: "Our recruiters",
      title: "Agree the role with you",
      text: "Skills, hours, tools and how success is measured.",
    },
    {
      who: "Seven stages",
      title: "Select carefully",
      text: "Interviews, role tests and a final interview with a person.",
    },
    { who: "You", title: "Meet and choose", text: "You decide who joins your team." },
    {
      who: "Our team",
      title: "Support the work",
      text: "Onboarding, regular check-ins and a person to call.",
    },
  ],
  result: "Your customers get a calm, capable reply, and you get your time back.",
};

export const deskScenarios = {
  home: [restaurant, hire, lead],
  automation: [restaurant, salon, lead],
  receptionist: [salon, restaurant],
  salon: [salonChange, salon],
  restaurant: [restaurantAllergy, restaurant],
} as const satisfies Record<string, readonly DeskScenario[]>;

export const deskDemoCopy = {
  choose: "Choose an example",
  front: "In front of the desk",
  behind: "Behind the desk",
  note: "Illustrative example",
  pause: "Pause",
  play: "Play",
  /** Screen-reader text for the typing dots. */
  typing: "Typing",
  result: "The result",
} as const;
