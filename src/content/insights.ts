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
  tableLabel: "Scrollable table",
  note: "Note:",
  warning: "Warning:",
} as const;
