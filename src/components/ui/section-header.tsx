import type { ReactNode } from "react";

import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow: string;
  heading: ReactNode;
  /** Optional right-aligned intro paragraph (max ~400px), wraps below on mobile. */
  intro?: ReactNode;
  /** Replaces the intro slot with arbitrary content (e.g. a button). */
  aside?: ReactNode;
  tone?: "light" | "navy";
  /** id for the H2, for aria-labelledby on the section. */
  headingId?: string;
  className?: string;
  introClassName?: string;
};

/**
 * SectionHeader (SPEC "Shared UI patterns"): eyebrow + H2, with an optional
 * right-aligned intro paragraph or action that wraps below the heading on mobile.
 */
export function SectionHeader({
  eyebrow,
  heading,
  intro,
  aside,
  tone = "light",
  headingId,
  className,
  introClassName,
}: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-6", className)}>
      <div className="min-w-0 flex-[1_1_560px]">
        <Eyebrow tone={tone} className="mb-4">
          {eyebrow}
        </Eyebrow>
        <h2 id={headingId} className={cn(tone === "navy" && "text-white")}>
          {heading}
        </h2>
      </div>
      {aside}
      {!aside && intro && (
        <p
          className={cn(
            "m-0 flex-[0_1_400px] text-[1.0625rem] leading-[1.6]",
            tone === "navy" ? "text-on-navy-muted" : "text-body",
            introClassName,
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
