/**
 * Missed-call calculator copy (docs/design/calculator/PROPOSAL.md). New wording,
 * awaiting founder approval, except the three services and the button, which
 * are already on the site.
 */

export const missedCallsMeta = {
  title: "Missed-Call Cost Calculator",
  description:
    "Work out what missed calls cost your business in a year. Use your own numbers and see every step of the sum. Nothing you type is sent to us.",
  path: "/missed-call-calculator",
} as const;

export const missedCallsHero = {
  heading: "What do missed calls cost you?",
  lead: "Put in your own numbers and see what unanswered calls are worth in a year. We don’t see or keep what you type.",
} as const;

export const missedCallsForm = {
  example: "We’ve started with example numbers. Change them to yours.",
  start: { missed: "8", later: 5, book: 4, value: "60", weeks: "48", currency: "AUD" },
  outOfTen: (n: number) => `${n} out of 10`,
  missed: {
    label: "Missed calls in a normal week",
    hint: "Your call log or phone provider’s report will show this.",
    error: "Enter a number from 0 to 1,000.",
  },
  later: {
    label: "Out of 10 missed callers, how many do you speak to later?",
    hint: "They ring again, or you ring them back.",
  },
  book: {
    label: "Out of 10 callers you speak to, how many book or buy?",
    hint: "Your best estimate is fine.",
  },
  currency: "Currency",
  value: {
    label: "What is a typical booking or sale worth?",
    hint: "Choose your currency, then the amount.",
    error: "Enter an amount from 0 to 1,000,000.",
  },
  weeks: {
    label: "Weeks you open in a year",
    hint: "Take off holidays and closures.",
    error: "Enter a number from 1 to 52.",
  },
} as const;

export const missedCallsResult = {
  heading: "Sales you may be missing in a year",
  month: (amount: string) => `${amount} a month.`,
  none: "With these numbers, missed calls aren’t costing you sales.",
  incomplete: "Check the numbers with an error message.",
  spoken: (year: string, note: string) => `${year} a year. ${note}`,
  dots: {
    booked: (n: number) => `${n} in 100 missed calls are lost bookings`,
    notBooked: (n: number) => `${n} would not have booked`,
    reached: (n: number) => `${n} you speak to later`,
  },
  lines: {
    calls: "Missed calls in a year",
    neverReached: "Callers you never speak to",
    bookings: (n: number) => `Of those, ${n} in 10 would have booked`,
    value: "Each worth",
  },
  limits:
    "This is sales, not profit. It leaves out repeat visits, and assumes callers you never reached would have booked as often as the ones you do. Treat it as a guide.",
} as const;

export const missedCallsHelp: {
  heading: string;
  services: readonly string[];
  action: { label: string; href: string };
  note: string;
} = {
  heading: "If the number matters, here is where we can help.",
  /** Titles from AI & Automation; their descriptions are shown word for word. */
  services: [
    "Lead capture and follow-up",
    "Appointment and booking automation",
    "AI customer support",
  ],
  action: { label: "Request an Automation Consultation", href: "/contact?topic=automation" },
  note: "If the number is small, that’s good news. Something else probably deserves your time first.",
};

export const missedCallsFaq = {
  heading: "Questions about the sum",
  items: [
    {
      question: "How do I count my missed calls?",
      answer:
        "Open the call log on your business phone and count the missed calls in a normal week, not a holiday or a quiet one. If you use a phone system, look for a missed or unanswered calls report. Leave out calls you know were spam.",
    },
    {
      question: "Why do you ask who we speak to later?",
      answer:
        "A caller who rings back and books hasn’t cost you a sale. Counting every missed call as lost would make the number look bigger than it is.",
    },
    {
      question: "Do you keep my numbers?",
      answer:
        "No. The sum runs on this page. We count that someone used the calculator, but not what they typed.",
    },
  ],
} as const;

/** The way in from AI & Automation. */
export const missedCallsLink = {
  text: "Losing bookings to missed calls?",
  label: "Work out what they cost you →",
} as const;
