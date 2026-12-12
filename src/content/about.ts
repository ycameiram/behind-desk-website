/**
 * About page copy (About.dc.html) — verbatim from the artboard. The
 * leadership/founders section is intentionally absent. [Placeholders]
 * come from src/config/site.ts and are never shown on the live site
 * (docs/design/PLACEHOLDERS.md).
 */

import {
  CalendarBlankIcon,
  CheckIcon,
  HandHeartIcon,
  MapPinIcon,
  SquaresFourIcon,
  TargetIcon,
  TrendUpIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";

import { siteConfig } from "@/config/site";
import { brandTaglineText } from "@/content/shared/brand";

export const aboutMeta = {
  title: "About BehindDesk Global",
  /**
   * Trimmed from the brief's draft to stay ≤160 characters (the full
   * sentence was 190; "delivered with clear arrangements and" removed).
   */
  description:
    "BehindDesk Global is a Philippines-based partner for international businesses: Employer of Record, specialist talent and AI automation, with care for people.",
  path: "/about",
} as const;

/* ---------------------------------- Hero ---------------------------------- */

export const aboutHero = {
  breadcrumb: { home: "Home", current: "About" },
  eyebrow: "ABOUT BEHINDDESK GLOBAL",
  heading: brandTaglineText,
  lead: "BehindDesk Global is a Philippines-based partner for international businesses. We employ, source and support Filipino professionals, and build the systems they work in, with clear arrangements and real care for the people involved.",
  primaryCta: { label: "Book a discovery call", href: siteConfig.calendlyUrl },
  secondaryCta: { label: "Read our story", href: "#story" },
  image: {
    src: "/images/interim/why.jpg",
    width: 2048,
    height: 1365,
    alt: "Team laughing together while working on laptops",
  },
  whatWeDo: {
    label: "WHAT WE DO",
    rows: [
      { title: "Employ", tag: "EOR", href: "/employer-of-record" },
      { title: "Empower", tag: "Talent", href: "/talent-solutions" },
      { title: "Automate", tag: "Systems", href: "/ai-automation" },
    ],
  },
} as const;

/* ------------------------------- Facts strip ------------------------------ */

export const aboutFacts = {
  ariaLabel: "At a glance",
  items: [
    { icon: MapPinIcon, title: "BASED IN", text: "The Philippines" },
    {
      icon: UsersThreeIcon,
      title: "SERVING",
      text: siteConfig.servedCountries.map((c) => c.code).join(" · "),
    },
    { icon: CalendarBlankIcon, title: "FOUNDED", text: siteConfig.founded },
    { icon: SquaresFourIcon, title: "SERVICES", text: "Employ · Empower · Automate" },
  ],
} as const;

/* ----------------------------- Mission / vision ---------------------------- */

/** Founder-supplied wording (2026-12-12), verbatim. */
export const aboutMissionVision = {
  ariaLabel: "Our vision, mission and purpose",
  vision: {
    eyebrow: "OUR VISION",
    icon: TrendUpIcon,
    statement: "Empowering people. Transforming businesses. Creating opportunities worldwide.",
    detail:
      "To accelerate business growth and unlock human potential by combining the power of AI, innovative technology, and the human touch.",
  },
  mission: {
    eyebrow: "OUR MISSION",
    icon: TargetIcon,
    statement:
      "To help businesses thrive through exceptional talent, intelligent technology, and reliable solutions that simplify operations, accelerate growth, and deliver lasting impact with integrity and excellence.",
  },
  purpose: {
    eyebrow: "OUR PURPOSE",
    icon: HandHeartIcon,
    statement:
      "To honor God by leveraging our talents and technology to serve others, empower people through meaningful opportunities, and create lasting value through ethical leadership, responsible innovation, and sustainable growth.",
  },
} as const;

/* ---------------------------------- Story --------------------------------- */

export const aboutStory = {
  id: "story",
  eyebrow: "OUR STORY",
  heading: "Built by an operator and an engineer.",
  paragraphs: [
    "BehindDesk Global started with a simple observation: international businesses want access to skilled Filipino professionals, but they also want clear arrangements, reliable systems and someone accountable on the ground.",
    "Our founders bring both halves together. One leads technology: the systems and automation behind the work. The other leads operations: making sure people, clients and delivery run smoothly.",
    "Today we focus on three connected services, Employer of Record, specialist talent and automation, each with its own clear agreement, responsibilities and pricing.",
  ],
  image: {
    src: "/images/interim/insight-eor-models.jpg",
    width: 2048,
    height: 1444,
    alt: "Professional working at a desk",
  },
} as const;

/* --------------------------------- Values --------------------------------- */

export const aboutValues = {
  id: "values",
  eyebrow: "OUR VALUES",
  heading: { pre: "Six values that spell ", highlight: "IMPACT", post: "." },
  intro: "They shape which work we take on, how we treat people and how we make decisions.",
  items: [
    {
      letter: "I",
      title: "Integrity",
      text: "Do what is right, act transparently, and never trade our principles for profit.",
    },
    {
      letter: "M",
      title: "Meaningful service",
      text: "Serve with humility, solve real problems and treat everyone with dignity and fairness.",
    },
    {
      letter: "P",
      title: "Purposeful innovation",
      text: "Use technology and human expertise responsibly to create lasting value.",
    },
    {
      letter: "A",
      title: "Accountability",
      text: "Own our decisions, honour our commitments and correct our mistakes.",
    },
    {
      letter: "C",
      title: "Commitment to excellence",
      text: "Give our best, deliver quality and keep learning.",
    },
    {
      letter: "T",
      title: "Trustworthy stewardship",
      text: "Manage resources wisely, pay people fairly and grow sustainably.",
    },
  ],
  faithStatement:
    "Our Christian faith informs how we lead and serve. We welcome clients and professionals of every background, and we never impose our beliefs.",
} as const;

/**
 * The faith statement renders only while the founders keep
 * siteConfig.about.showFaithStatement switched on.
 */
export function faithStatementFor(show: boolean): string | null {
  return show ? aboutValues.faithStatement : null;
}

/* -------------------------------- Standards -------------------------------- */

export const aboutStandards = {
  id: "standards",
  eyebrow: "OUR STANDARDS",
  heading: "Promises we keep.",
  intro:
    "Trust is earned in the details. These commitments apply to every client, every professional and every project.",
  icon: CheckIcon,
  items: [
    {
      title: "No invented claims",
      text: "No fake testimonials, statistics or case studies. Ever.",
    },
    {
      title: "Clear pricing, fair contracts",
      text: "Published fees, every cost line shown, and no hidden charges.",
    },
    {
      title: "Fair pay, on time",
      text: "Every professional we employ is paid fairly and on schedule.",
    },
    {
      title: "Information protected",
      text: "Client and worker information is handled with care and kept confidential.",
    },
    {
      title: "Only work we can do well",
      text: "We take on work we can deliver lawfully, competently and ethically, and say no when we cannot.",
    },
  ],
} as const;

/* ------------------------------- Talent band ------------------------------- */

export const aboutTalentBand = {
  eyebrow: "FOR FILIPINO PROFESSIONALS",
  eyebrowIcon: UsersThreeIcon,
  heading: "Build your career with international teams.",
  text: "We work with skilled professionals in technology, healthcare administration, finance, creative, sales, education and operations, with fair pay, proper employment and people who have your back.",
  cta: { label: "Join our talent network", href: "/contact?topic=careers" },
  image: {
    src: "/images/interim/cta-team.jpg",
    width: 2048,
    height: 1365,
    alt: "Three professionals with laptops, smiling",
  },
} as const;

/* ----------------------------- Company details ----------------------------- */

export const aboutCompanyDetails = {
  id: "company",
  eyebrow: "COMPANY DETAILS",
  heading: "Who you are working with.",
  intro: "The details you would want to check before signing anything.",
  rows: [
    { label: "Registered name", value: siteConfig.legal.entityName },
    { label: "SEC registration no.", value: siteConfig.legal.secRegNo },
    { label: "Registered office", value: siteConfig.address },
    { label: "Email", value: siteConfig.email },
    {
      label: "Markets served",
      value: siteConfig.servedCountries.map((c) => c.name).join(", "),
    },
  ],
} as const;

/* -------------------------------- Closing CTA ------------------------------ */

export const aboutClosingCta = {
  heading: "Let's build what's behind your business.",
  lead: "Talk to the founders directly. We'll tell you honestly whether we're the right fit.",
  primaryCta: { label: "Book a discovery call", href: siteConfig.calendlyUrl },
  secondaryCta: { label: siteConfig.email, externalHref: `mailto:${siteConfig.email}` },
} as const;
