import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type EyebrowProps = ComponentPropsWithoutRef<"p"> & {
  /** "light" = gold-text on light backgrounds; "navy" = gold on navy. */
  tone?: "light" | "navy";
  /** 28×1px gold rule before the text (hero eyebrow). */
  rule?: boolean;
};

/**
 * Section eyebrow (SPEC "Shared UI patterns"): Inter 600, 12px, 0.16em, uppercase.
 * Gold-text on light backgrounds, bright gold on navy, never the other way round.
 */
export function Eyebrow({
  tone = "light",
  rule = false,
  className,
  children,
  ...props
}: EyebrowProps) {
  return (
    <p
      className={cn(
        "eyebrow",
        tone === "navy" ? "text-gold" : "text-gold-text",
        rule && "inline-flex items-center gap-2.5",
        className,
      )}
      {...props}
    >
      {rule && <span aria-hidden="true" className="h-px w-7 bg-gold" />}
      {children}
    </p>
  );
}
