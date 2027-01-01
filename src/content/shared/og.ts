import { siteConfig } from "@/config/site";
import { aboutMeta } from "@/content/about";
import { automationMeta } from "@/content/automation";
import { careersMeta } from "@/content/careers";
import { contactMeta } from "@/content/contact";
import { eorMeta } from "@/content/eor";
import { insightsSeo } from "@/content/insights";
import { legalMeta } from "@/content/legal";
import { missedCallsMeta } from "@/content/missed-calls";
import { aiReceptionistPage } from "@/content/services/ai-receptionist";
import { restaurantReceptionistPage } from "@/content/services/ai-receptionist-restaurants";
import { salonReceptionistPage } from "@/content/services/ai-receptionist-salons";
import { goHighLevelPage } from "@/content/services/gohighlevel";
import { paraplanningPage } from "@/content/services/paraplanning";
import type { ServicePage } from "@/content/services/types";
import { virtualAssistantsPage } from "@/content/services/virtual-assistants";
import { talentMeta } from "@/content/talent";

const serviceCard = ({ parent, meta }: ServicePage) => ({
  eyebrow: parent.label,
  title: meta.title,
  description: meta.description,
});

/**
 * Share-card (Open Graph image) copy per route, rendered by the one
 * generator in src/lib/seo/og-card.tsx. Titles and descriptions reuse each
 * page's search metadata, so the card never says something the page doesn't.
 */
export const ogCards = {
  home: {
    eyebrow: "Talent, AI & Automation, Employer of Record",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  about: { eyebrow: "About Us", title: aboutMeta.title, description: aboutMeta.description },
  eor: { eyebrow: "Employer of Record", title: eorMeta.title, description: eorMeta.description },
  talent: {
    eyebrow: "Talent Solutions",
    title: talentMeta.title,
    description: talentMeta.description,
  },
  automation: {
    eyebrow: "AI & Automation",
    title: automationMeta.title,
    description: automationMeta.description,
  },
  missedCalls: {
    eyebrow: "AI & Automation",
    title: missedCallsMeta.title,
    description: missedCallsMeta.description,
  },
  paraplanning: serviceCard(paraplanningPage),
  virtualAssistants: serviceCard(virtualAssistantsPage),
  aiReceptionist: serviceCard(aiReceptionistPage),
  salonReceptionist: serviceCard(salonReceptionistPage),
  restaurantReceptionist: serviceCard(restaurantReceptionistPage),
  goHighLevel: serviceCard(goHighLevelPage),
  careers: { eyebrow: "Careers", title: careersMeta.title, description: careersMeta.description },
  insights: { eyebrow: "Insights", title: insightsSeo.title, description: insightsSeo.description },
  contact: {
    eyebrow: "Contact Us",
    title: contactMeta.title,
    description: contactMeta.description,
  },
  privacy: {
    eyebrow: "Legal",
    title: legalMeta.privacy.title,
    description: legalMeta.privacy.description,
  },
  terms: {
    eyebrow: "Legal",
    title: legalMeta.terms.title,
    description: legalMeta.terms.description,
  },
  security: {
    eyebrow: "Legal",
    title: legalMeta.security.title,
    description: legalMeta.security.description,
  },
} as const;
