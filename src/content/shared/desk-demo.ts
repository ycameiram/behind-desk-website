/**
 * "Look behind the desk": everyday situations, what the customer sees and
 * who does what behind it. Illustrative only, and labelled so on screen.
 */
export type DeskMessage = { from: "customer" | "business"; text: string };
export type DeskStep = { who: string; title: string; text: string };
export type DeskScenario = {
  label: string;
  front: string;
  /** Message n+1 answers step n, so both lists reveal together. */
  messages: readonly DeskMessage[];
  steps: readonly DeskStep[];
};

const restaurant: DeskScenario = {
  label: "Restaurant reservation",
  front: "A guest messages your restaurant during the dinner rush.",
  messages: [
    { from: "customer", text: "Hi! Do you have a table for four this Friday at 7?" },
    { from: "business", text: "Let me check Friday at 7 for you." },
    {
      from: "business",
      text: "Is there anything we should know, such as allergies or a celebration?",
    },
    {
      from: "business",
      text: "You are booked: Friday, 7:00 pm, table for four. Your confirmation is on its way.",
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
};

const salon: DeskScenario = {
  label: "Salon booking",
  front: "A client wants an appointment after your salon has closed.",
  messages: [
    { from: "customer", text: "Can I get a cut and color on Saturday morning?" },
    {
      from: "business",
      text: "Saturday has two openings: 9:30 am or 11:00 am. Which suits you?",
    },
    { from: "customer", text: "11:00, please." },
    {
      from: "business",
      text: "Confirmed for Saturday at 11:00 am. Reply CHANGE if you need another time.",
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
};

const lead: DeskScenario = {
  label: "New sales lead",
  front: "Someone fills in your website form while you are with a client.",
  messages: [
    { from: "customer", text: "I would like help with monthly bookkeeping for my shop." },
    {
      from: "business",
      text: "Thank you. We have your message and a team member will be in touch.",
    },
    {
      from: "business",
      text: "Hi, this is your account manager. Would Tuesday or Wednesday suit you for a short call?",
    },
    { from: "customer", text: "Tuesday works. Thank you!" },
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
};

const hire: DeskScenario = {
  label: "A new team member",
  front: "You need a customer support specialist your clients can rely on.",
  messages: [
    { from: "customer", text: "Hi, I have a question about my order." },
    { from: "business", text: "Happy to help. Could you share your order number?" },
    { from: "customer", text: "It is on its way, thank you so much!" },
    { from: "business", text: "You are welcome. Is there anything else I can do?" },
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
};

export const deskScenarios = {
  home: [restaurant, hire, lead],
  automation: [restaurant, salon, lead],
} as const satisfies Record<string, readonly DeskScenario[]>;

export const deskDemoCopy = {
  choose: "Choose an example",
  front: "In front of the desk",
  behind: "Behind the desk",
  note: "Illustrative example",
  next: "Show the next step",
  restart: "Start again",
} as const;
