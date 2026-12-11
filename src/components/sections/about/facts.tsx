import { IconFactStrip } from "@/components/patterns/icon-fact-strip";
import { aboutFacts } from "@/content/about";
import { resolvePlaceholders } from "@/lib/placeholders";

/**
 * A2 — Facts strip (About.dc.html): the shared icon fact strip in its
 * fact variant. A fact whose value is still a [placeholder] (FOUNDED
 * until the year is confirmed) is dropped in production and marked in
 * development.
 */
export function AboutFacts() {
  const items = resolvePlaceholders(
    aboutFacts.items,
    (item) => item.text,
    process.env.NODE_ENV !== "production",
  );
  return <IconFactStrip ariaLabel={aboutFacts.ariaLabel} items={items} variant="fact" />;
}
