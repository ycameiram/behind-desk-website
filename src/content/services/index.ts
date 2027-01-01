import { aiReceptionistPage } from "@/content/services/ai-receptionist";
import { restaurantReceptionistPage } from "@/content/services/ai-receptionist-restaurants";
import { salonReceptionistPage } from "@/content/services/ai-receptionist-salons";
import { goHighLevelPage } from "@/content/services/gohighlevel";
import { paraplanningPage } from "@/content/services/paraplanning";
import type { ServicePage } from "@/content/services/types";
import { virtualAssistantsPage } from "@/content/services/virtual-assistants";

/** The pages below each service, in the order its page lists them. */
export const servicePages = {
  talent: [virtualAssistantsPage, paraplanningPage],
  automation: [aiReceptionistPage, goHighLevelPage],
} as const satisfies Record<string, readonly ServicePage[]>;

/** AI receptionist pages for one kind of business, linked from the general page. */
export const receptionistPages = [
  salonReceptionistPage,
  restaurantReceptionistPage,
] as const satisfies readonly ServicePage[];

/** A page as a link row: its heading, its one-line promise and its address. */
export const servicePageLink = ({ hero, meta }: ServicePage) => ({
  title: hero.heading,
  text: hero.tagline,
  href: meta.path,
});

/** The row that leads to them from Talent Solutions and AI & Automation. */
export const servicePagesIntro = {
  talent: "Two roles in more detail.",
  automation: "Two setups in more detail.",
} as const satisfies Record<keyof typeof servicePages, string>;
