import type { ReactNode } from "react";

/**
 * Renders copy that ends in "→" with the arrow wrapped for the hover nudge
 * (pair with `group/arrow` on the link/button and the arrow-nudge-target
 * utility). The arrow is decorative.
 */
export function ArrowLabel({ label }: { label: string }): ReactNode {
  if (!label.endsWith("→")) return label;
  return (
    <>
      {label.slice(0, -1).trimEnd()}&nbsp;
      <span aria-hidden="true" className="arrow-nudge-target">
        →
      </span>
    </>
  );
}
