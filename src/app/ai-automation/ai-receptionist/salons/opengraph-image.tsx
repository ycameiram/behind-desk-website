import { ogCards } from "@/content/shared/og";
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from "@/lib/seo/og-card";

export const alt = ogCards.salonReceptionist.title;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/** Share card for /ai-automation/ai-receptionist/salons. */
export default function OpengraphImage() {
  return ogCard(ogCards.salonReceptionist);
}
