import { siteConfig } from "@/config/site";

/** A link drawn as a button. Calendly and email come from config/site.ts. */
export type Cta = { label: string; href: string };

const TALENT_LABEL = "Find the Right Talent for Your Business";

export const cta = {
  talent: { label: TALENT_LABEL, href: "/contact?topic=talent" },
  inquiry: { label: TALENT_LABEL, href: "/contact" },
  eor: { label: "Ask about your situation", href: "/contact?topic=eor" },
  call: { label: "Book a discovery call", href: siteConfig.calendlyUrl },
  apply: { label: "Be a Part of Our Talent Network", href: "/careers#apply" },
} as const satisfies Record<string, Cta>;
