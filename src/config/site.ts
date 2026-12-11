/**
 * Site-wide configuration. Public values only: never put secrets here.
 */

export const servedCountries = [
  { code: "AU", name: "Australia" },
  { code: "US", name: "United States" },
  { code: "CA", name: "Canada" },
  { code: "UK", name: "United Kingdom" },
] as const;

export type ServedCountryCode = (typeof servedCountries)[number]["code"];

const DEFAULT_SITE_URL = "https://behinddeskglobal.com";
const DEFAULT_CALENDLY_URL = "https://calendly.com/hello-behinddeskglobal/30min";

export const siteConfig = {
  name: "BehindDesk Global",
  shortName: "BehindDesk",
  description:
    "Philippines-based Employer of Record and talent solutions for businesses in Australia, the United States, Canada and the United Kingdom.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, ""),
  email: "hello@behinddeskglobal.com",
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL || DEFAULT_CALENDLY_URL,
  servedCountries,
  logo: "/brand/behinddesk-logo.svg",
  /** Light variant for navy backgrounds (footer). */
  logoLight: "/brand/behinddesk-logo-light.svg",

  /**
   * PLACEHOLDERS pending from the founders (docs/design/PLACEHOLDERS.md).
   * Bracketed values render as-is until replaced; never fill these in
   * without founder-provided details.
   */
  legal: {
    entityName: "[Registered entity name]",
    secRegNo: "[—]",
  },
  address: "[Office address, Philippines]",
  founded: "[Year]",

  /**
   * Insights newsletter. Off until a provider is chosen
   * (docs/design/PLACEHOLDERS.md): while off, no form renders anywhere.
   * `endpoint` receives a JSON POST { email }; a non-2xx reply shows the
   * error state, never a fake success.
   */
  newsletter: {
    enabled: false,
    provider: "[Newsletter provider]",
    endpoint: "",
  },

  /**
   * /contact. Bracketed values are PLACEHOLDERS (docs/design/PLACEHOLDERS.md):
   * production hides every sentence or row that would show one.
   */
  contact: {
    replyTime: "[one business day]",
    hours: "[hours]",
    timezoneLabel: "Philippine time (UTC+8)",
    city: "[City]",
    /** Only true once the GHL workflow emails the sender a copy. */
    sendsCopyToSender: false,
  },

  about: {
    /**
     * The centred faith statement under the values grid on /about.
     * One switch for the founders: set to false to remove it site-wide.
     */
    showFaithStatement: true,
  },
} as const;

/**
 * Platforms named on /ai-automation (tool marquee, shown with their marks:
 * sections/automation/tool-logos.tsx).
 * Founders to confirm: list only tools we actually build with.
 */
export const automationPlatforms = [
  "GoHighLevel",
  "n8n",
  "Make",
  "Zapier",
  "HubSpot",
  "Salesforce",
  "Xero",
  "QuickBooks",
  "Google Workspace",
  "Microsoft 365",
  "Slack",
  "Calendly",
  "OpenAI",
  "Claude",
  "Twilio",
  "REST APIs & webhooks",
] as const;

export type AutomationPlatform = (typeof automationPlatforms)[number];

export const mainNav = [
  { label: "Employer of Record", href: "/employer-of-record" },
  { label: "Talent Solutions", href: "/talent-solutions" },
  { label: "AI & Automation", href: "/ai-automation" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
] as const;

/** Footer link columns (SPEC Slice G2). */
export const footerNav = {
  services: [
    { label: "Employer of Record", href: "/employer-of-record" },
    { label: "Talent Solutions", href: "/talent-solutions" },
    { label: "AI & Automation", href: "/ai-automation" },
    { label: "EOR cost calculator", href: "/employer-of-record#calculator" },
  ],
  company: [
    { label: "About us", href: "/about" },
    { label: "How it works", href: "/#how" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export const legalNav = [
  { label: "Privacy", href: "/privacy" },
  { label: "Security", href: "/security" },
  { label: "Terms of use", href: "/terms" },
] as const;
