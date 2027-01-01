import { ogCards } from "@/content/shared/og";
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from "@/lib/seo/og-card";

export const alt = ogCards.virtualAssistants.title;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/** Share card for /talent-solutions/virtual-assistants. */
export default function OpengraphImage() {
  return ogCard(ogCards.virtualAssistants);
}
