import {
  BuildingsIcon,
  ChatCircleIcon,
  FolderIcon,
  SparkleIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";

/**
 * Insights copy and the four topics, verbatim from Insights.dc.html and
 * Article.dc.html where the boards show it. Topic SEO titles and meta
 * descriptions are written from the board descriptions (≤ 160 characters,
 * unit-tested). Single source of truth for topic slugs, labels and icons.
 */

export const insightTopics = [
  {
    category: "eor",
    slug: "eor-and-employment",
    label: "EOR & employment",
    icon: BuildingsIcon,
    description:
      "Employment administration, payroll, statutory contributions and the legal basics.",
    seoDescription:
      "Guides to employment administration, payroll, statutory contributions and the legal basics of employing professionals in the Philippines.",
  },
  {
    category: "talent",
    slug: "outsourcing-and-talent",
    label: "Outsourcing & talent",
    icon: UsersThreeIcon,
    description: "Hiring, onboarding and working with dedicated Filipino professionals.",
    seoDescription:
      "Guides to hiring, onboarding and working with dedicated Filipino professionals, whether through outsourcing or as part of your own team.",
  },
  {
    category: "automation",
    slug: "ai-and-automation",
    label: "AI & automation",
    icon: SparkleIcon,
    description: "Practical AI and automation for small and growing teams.",
    seoDescription:
      "Practical guides to AI and business automation for small and growing teams: where to start, what to automate and how to keep people in control.",
  },
  {
    category: "company",
    slug: "company-news",
    label: "Company news",
    icon: ChatCircleIcon,
    description: "Updates from BehindDesk Global and approved client stories.",
    seoDescription:
      "News and updates from BehindDesk Global, the Philippines-based Employer of Record, talent and automation partner, plus approved client stories.",
  },
] as const;

export type InsightTopic = (typeof insightTopics)[number];
export type InsightTopicSlug = InsightTopic["slug"];

/** The "All topics" chip. */
export const allTopics = { label: "All topics", icon: FolderIcon } as const;

/**
 * Guides shown on each service page, in reading order. The heading is the
 * topic page's own title. Slugs are checked against content/insights by
 * service-guides.test.ts.
 */
export const serviceGuides = {
  eor: [
    "eor-outsourcing-or-contractor",
    "13th-month-pay-philippines",
    "pascua-v-doessel-offshore-contractors",
  ],
  talent: [
    "working-well-with-a-filipino-professional",
    "job-board-or-managed-hiring",
    "eor-outsourcing-or-contractor",
  ],
  automation: [
    "five-workflows-to-automate-first",
    "zapier-make-or-n8n",
    "ai-assistants-human-in-the-loop",
  ],
} as const;

export type ServiceWithGuides = keyof typeof serviceGuides;

/** Home shows each service's first guide, in the order Home lists the services. */
export const homeGuides = [
  serviceGuides.talent[0],
  serviceGuides.automation[0],
  serviceGuides.eor[0],
] as const;

/** Card labels (Insights.dc.html grid and featured card). */
export const insightCardCopy = {
  readMore: "Read →",
  readArticle: "Read the article →",
  featured: "Featured",
  /** Development-only badge on draft articles. */
  draft: "Draft",
  byline: "BehindDesk team",
  minRead: (minutes: number) => `${minutes} min read`,
} as const;

/** Labels used inside article bodies (MDX components). */
export const articleBodyCopy = {
  keyTakeaway: "Key takeaway",
  newTab: "(opens in a new tab)",
  /** Names the rows, so two tables in one article sound different. */
  tableLabel: (rows: readonly string[]) =>
    ["Scrollable table", rows.join(", ")].filter(Boolean).join(": "),
  note: "Note:",
  warning: "Warning:",
} as const;

const articles = (n: number) => (n === 1 ? "1 article" : `${n} articles`);

/** Insights.dc.html hero. */
/** /insights metadata, JSON-LD and the RSS channel. */
/** Search title (was "Insights"): needs founder approval (docs/seo-performance/REPORT.md). */
export const insightsSeo = {
  title: "Insights on EOR, Talent and Automation",
  description:
    "Practical guides on Employer of Record, offshore teams and business automation in the Philippines, written by the BehindDesk team.",
  blogName: "The BehindDesk Journal",
  feedTitle: "BehindDesk Global insights",
  feedLinkTitle: "BehindDesk Global insights (RSS)",
} as const;

export const journalHero = {
  breadcrumb: { home: "Home", insights: "Insights" },
  eyebrow: "THE BEHINDDESK JOURNAL",
  heading: "Insights for hiring, employing and automating in the Philippines.",
  lead: "Practical guides on Employer of Record, offshore teams and business automation, written by the BehindDesk team.",
} as const;

export const journalSearch = {
  label: "Search articles",
  placeholder: "Try “13th-month pay” or “CRM”",
  clear: "Clear search",
} as const;

export const topicBar = { ariaLabel: "Topics" } as const;

export const journalListing = {
  latest: "Latest articles",
  results: "Results",
  /** Passed to the client listing as templates ({n} = the count). */
  countOne: "1 article",
  countMany: "{n} articles",
  /** Polite live region (screen readers hear "Showing 6 articles"). */
  announcePrefix: "Showing",
  showMore: "Show more",
  noResults: {
    heading: "No articles match that search yet.",
    text: "Try another word, or ask us directly. We're happy to help.",
    clear: "Clear filters",
  },
} as const;

export const browseTopics = {
  eyebrow: "BROWSE BY TOPIC",
  heading: "Start with what you need to know.",
  cta: "See articles →",
  comingSoon: "Coming soon",
  count: articles,
} as const;

/** Topic pages: the other three topics. */
export const moreTopics = { heading: "More topics" } as const;

/** Production with zero published articles (not on the board). */
export const journalEmpty = {
  heading: "Our first articles are on the way.",
  text: "We're writing practical guides on Employer of Record, offshore teams and business automation. In the meantime, see how we can help.",
  links: [
    { label: "Employer of Record →", href: "/employer-of-record" },
    { label: "Talent Solutions →", href: "/talent-solutions" },
    { label: "AI & Automation →", href: "/ai-automation" },
  ],
} as const;

/** A topic with zero published articles (not on the board). */
export const topicEmpty = {
  heading: "We haven't published in this topic yet.",
  text: "In the meantime, browse another topic.",
} as const;

/** Insights.dc.html newsletter card and Article.dc.html strip. */
export const newsletterCopy = {
  eyebrow: "THE JOURNAL, BY EMAIL",
  heading: "Get new insights when we publish.",
  text: "Practical, occasional, never spam. Unsubscribe in one click.",
  emailLabel: "Work email",
  placeholder: "you@company.com",
  submit: "Subscribe",
  submitting: "Subscribing…",
  consent: { before: "By subscribing you agree to our", link: "Privacy Policy", after: "." },
  success: {
    heading: "You're on the list.",
    text: "Check your inbox to confirm your subscription.",
  },
  /** Not on the board: shown only when the provider rejects or fails. */
  error: "We couldn't subscribe you just now. Please try again, or email us.",
  strip: {
    heading: "Get new insights by email.",
    text: "Practical, occasional, never spam.",
    cta: "Subscribe",
  },
} as const;

/** Insights.dc.html closing CTA (also after each article). */
export const journalCta = {
  heading: "Have a question an article didn't answer?",
  lead: "Ask us directly. A 30-minute call is often the fastest way.",
  primary: "Book a discovery call",
  secondary: { label: "Send a question", href: "/contact" },
} as const;

/** Article.dc.html: header, share, table of contents, end matter, rail. */
export const articlePage = {
  byline: "BehindDesk Global team",
  updated: "Updated",
  reviewedBy: "Reviewed by",
  share: {
    label: "Share",
    copy: "Copy link",
    copied: "Link copied",
    linkedin: "LinkedIn",
    linkedinLabel: "Share on LinkedIn",
    emailLabel: "Share by email",
  },
  toc: { heading: "On this page" },
  disclaimers: {
    legal:
      "General information only, not legal or tax advice. Laws and rates change; speak to a qualified adviser about your situation.",
    general: "General information only. Check how it applies to your business.",
  },
  sources: "Sources",
  feedback: {
    question: "Was this article helpful?",
    yes: "Yes",
    no: "Not really",
    thanks: "Thanks for the feedback.",
  },
  author: {
    eyebrow: "WRITTEN BY",
    name: "The BehindDesk Global team",
    text: "Philippine Employer of Record, specialist talent and automation for international businesses.",
  },
  rail: {
    heading: "Not sure which model fits?",
    text: "We'll recommend one on a 30-minute call.",
    cta: "Book a discovery call",
  },
  keepReading: { heading: "Keep reading", all: "All insights →" },
} as const;
