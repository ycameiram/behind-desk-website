import { IconFactStrip } from "@/components/patterns/icon-fact-strip";
import { aboutFacts } from "@/content/about";

/**
 * A2 — Facts strip (About.dc.html): the shared icon fact strip in its
 * fact variant. FOUNDED was removed with the placeholders (2026-12-12).
 */
export function AboutFacts() {
  return <IconFactStrip ariaLabel={aboutFacts.ariaLabel} items={aboutFacts.items} variant="fact" />;
}
