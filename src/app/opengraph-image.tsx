import { ogCards } from "@/content/shared/og";
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from "@/lib/seo/og-card";

export const alt = ogCards.home.title;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/** Default share card (home and any page without its own). */
export default function OpengraphImage() {
  return ogCard(ogCards.home);
}
