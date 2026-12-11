import { IconFactStrip } from "@/components/patterns/icon-fact-strip";
import { trustBar } from "@/content/home";

/**
 * Slice H2 — Trust bar: the shared icon fact strip in its statement
 * variant (bold title over muted text, badge lifts on hover).
 */
export function TrustBar() {
  return (
    <IconFactStrip ariaLabel={trustBar.ariaLabel} items={trustBar.items} variant="statement" />
  );
}
