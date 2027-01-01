import { BuildingsIcon, LightningIcon, UsersThreeIcon } from "@phosphor-icons/react/dist/ssr";

import { siteConfig } from "@/config/site";
import { brandTagline } from "@/content/shared/brand";
import { cta, type Cta } from "@/content/shared/cta";
import { photos, type Photo } from "@/content/shared/photos";

/** Home page copy: docs/design/v2 (V2Home). */

export const homeMeta = {
  title: "BehindDesk Global: Filipino Talent, AI & Automation, EOR",
  description:
    "Filipino professionals selected with care, AI and automation that removes repetitive work, and Employer of Record support. For growing businesses worldwide.",
} as const;

/**
 * Home hero: the v1 design from `main` (two columns, image with the floating
 * tagline card, quick links), restored on request on 2026-12-18. Ordered
 * Talent Solutions, AI & Automation, then EOR: the founder's priorities.
 */
export const hero = {
  eyebrow: "SPECIALIST TALENT · AUTOMATION · PHILIPPINE EOR",
  /** Mobile.dc.html uses the tagline as the hero eyebrow. */
  eyebrowMobile: "EMPOWER · AUTOMATE · EMPLOY",
  heading: "The people and systems behind growing businesses.",
  lead: "We help international businesses build dedicated remote teams, automate the work that slows them down, and employ Filipino professionals, with clear pricing and responsibilities from day one.",
  leadMobile:
    "Dedicated specialist talent, AI and automation, and Philippine Employer of Record for international businesses.",
  primaryCta: { label: "Book a discovery call", href: siteConfig.calendlyUrl },
  secondaryCta: { label: "Explore Talent Solutions", href: "/talent-solutions" },
  mobileSecondaryCtas: [
    { label: "Talent Solutions", href: "/talent-solutions" },
    { label: "AI & Automation", href: "/ai-automation" },
  ],
  /** Service cards; titles and lines are v2's approved service copy. */
  quickLinks: [
    {
      icon: UsersThreeIcon,
      label: "Empower",
      title: "Talent Solutions",
      text: "Skilled professionals, selected through seven stages.",
      href: "/talent-solutions",
    },
    {
      icon: LightningIcon,
      label: "Automate",
      title: "AI & Automation",
      text: "Faster replies and less manual work, with people in control.",
      href: "/ai-automation",
    },
    {
      icon: BuildingsIcon,
      label: "Employ",
      title: "Employer of Record",
      text: "Employment paperwork and payroll, handled for you.",
      href: "/employer-of-record",
    },
  ],
  image: {
    desktop: {
      src: "/images/interim/home-hero.jpg",
      width: 2048,
      height: 1365,
      alt: "Four professionals collaborating around laptops",
      objectPosition: "50% 30%",
    },
    /** Phones show the same team photo, cropped to the shorter frame. */
    mobile: {
      src: "/images/interim/home-hero.jpg",
      width: 2048,
      height: 1365,
      alt: "Four professionals collaborating around laptops",
      objectPosition: "50% 30%",
    },
  },
  /** Floating card on the hero image: the brand tagline (was the EOR price). */
  taglineCard: brandTagline,
} as const;

export const homeDesk = {
  heading: "Your customers see a great answer. We run what’s behind it.",
  lead: "Watch an everyday situation play out, or pick another. This is how people, AI and automation work together at BehindDesk.",
} as const;

export const homeDivisions = {
  heading: "Three divisions, one accountable partner.",
  lead: "For growing businesses that need capable people and better systems, without building everything in-house.",
} as const;

export type Division = {
  title: string;
  who: string;
  text: string;
  points: readonly string[];
  action: Cta;
  photo: Photo;
};

export const divisions: readonly Division[] = [
  {
    title: "Talent Solutions",
    who: "For teams that need reliable people, not another inbox of CVs.",
    text: "Professionals across eight fields, matched to your role and supported after they start.",
    points: [
      "Part-time, full-time, project or whole team",
      "You meet candidates and make the choice",
      "Onboarding and regular check-ins",
    ],
    action: { label: "Explore Talent Solutions", href: "/talent-solutions" },
    // Not photos.team: the restored v1 hero above already shows that shot.
    photo: photos.aboutHero,
  },
  {
    title: "AI & Automation",
    who: "For owners who answer messages at night and retype the same details.",
    text: "We design, build, test and monitor workflows across the tools you already use.",
    points: [
      "Replies, bookings, leads, orders and reports",
      "A person takes over whenever it matters",
      "Scope agreed after a discovery review",
    ],
    action: { label: "Explore AI & Automation", href: "/ai-automation" },
    photo: photos.automation,
  },
  {
    title: "Employer of Record",
    who: "For companies that found the right person in another country.",
    text: "We handle the employment administration while you direct the daily work.",
    points: [
      "Contracts, payroll and statutory administration",
      "Clear split of responsibilities",
      "Availability confirmed country by country",
    ],
    action: { label: "Explore Employer of Record", href: "/employer-of-record" },
    photo: photos.employment,
  },
];

export const worldSection = {
  heading: "Wherever your day starts, we serve you there.",
  text: siteConfig.coverageLine,
  here: "Where you are",
  places: [
    { name: "Sydney", zone: "Australia/Sydney" },
    { name: "London", zone: "Europe/London" },
    { name: "New York", zone: "America/New_York" },
    { name: "Toronto", zone: "America/Toronto" },
    { name: "Manila", zone: "Asia/Manila" },
  ],
  chartLabel:
    "Business hours in Sydney, New York, Toronto, London and Manila, shown on Manila time",
  note: "Navy shows 9 am to 5 pm in each place, across one day in Manila. The gold mark is right now. These are places we serve, not office locations.",
} as const;

export const networkBand = {
  headingLines: ["Your Skills.", "Your Potential.", "Your Next Opportunity."],
  lead: "Looking for work rather than talent? Join our talent network and tell us what you do best. Applicants are welcome from around the world.",
  action: { label: cta.apply.label, href: "/careers" },
  photo: photos.network,
} as const;

export const homeFaq = {
  heading: "Good questions to ask us.",
  items: [
    {
      question: "What does BehindDesk Global do?",
      answer:
        "Three things. We find and support skilled professionals for your business, we build AI and automation that takes repetitive work away, and we act as Employer of Record where that service is available.",
    },
    {
      question: "Which countries do you work with?",
      answer:
        "We serve clients in Australia, the United States, Canada, the United Kingdom, the Philippines, and worldwide. Employer of Record availability depends on the country where the professional lives, and we confirm it in writing.",
    },
    {
      question: "Does AI decide who gets hired?",
      answer:
        "No. AI interviews and test scores help our recruiters compare candidates consistently. A person conducts the final interview, and you choose who joins your team.",
    },
    {
      question: "How much does it cost?",
      answer:
        "It depends on the role, the hours and the scope. Tell us what you need and we will send a written proposal before you commit to anything.",
    },
    {
      question: "Can I combine people and automation?",
      answer:
        "Yes. Many tasks work best with both: automation handles the repeatable steps, and a person handles judgment and relationships.",
    },
  ],
} as const;

export const homeClosing = {
  heading: "Tell us what your business needs next.",
  text: "Send a short inquiry or book a 30-minute call. We will tell you honestly which service fits, or if none does.",
  primary: cta.inquiry,
  secondary: cta.call,
} as const;
