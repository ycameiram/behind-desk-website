"use client";

import { m } from "motion/react";

import { drawInTurnVariants, STAGGER_CHILDREN, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

type DrawRuleProps = {
  /** Position in a row: each rule starts a moment after the one before. */
  index?: number;
  /** Height and colour, e.g. "h-1.5 bg-gold". */
  className?: string;
};

/**
 * A short echo of the desk line: the rule above a step draws in from the
 * left as it scrolls into view. Decoration only, so the step's text never
 * waits for it. The outer span is what gets watched: the rule itself starts
 * with no width. Reduced motion comes from MotionConfig (no drawing).
 */
export function DrawRule({ index = 0, className }: DrawRuleProps) {
  return (
    <m.span
      aria-hidden="true"
      className="block"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <m.span
        className={cn("block h-1.5 bg-gold", className)}
        variants={drawInTurnVariants}
        custom={index * STAGGER_CHILDREN * 2}
      />
    </m.span>
  );
}
