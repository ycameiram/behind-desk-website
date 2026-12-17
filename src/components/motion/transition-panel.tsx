"use client";

/**
 * Adapted from Motion Primitives `TransitionPanel` (MIT, see
 * THIRD_PARTY_NOTICES.md). Changes: `m.*` instead of `motion.*` (the site
 * loads Motion lazily and strictly), our own presets, direction handled
 * here, and instant under reduced motion.
 */
import { AnimatePresence, m, useReducedMotion, type Variants } from "motion/react";
import { useState, type ReactNode } from "react";

import { panelVariants, tween } from "@/lib/motion";
import { cn } from "@/lib/utils";

type TransitionPanelProps = {
  /** One panel per choice. Only the active one is in the page. */
  panels: readonly ReactNode[];
  activeIndex: number;
  className?: string;
  /** Which way the panels move. Match the layout of the buttons. */
  axis?: "x" | "y";
};

/** Swaps the active panel: the new one arrives from the side you moved to. */
export function TransitionPanel({
  panels,
  activeIndex,
  className,
  axis = "y",
}: TransitionPanelProps) {
  const reduced = useReducedMotion();
  const [previous, setPrevious] = useState(activeIndex);
  const [direction, setDirection] = useState<1 | -1>(1);
  if (previous !== activeIndex) {
    setDirection(activeIndex > previous ? 1 : -1);
    setPrevious(activeIndex);
  }

  return (
    <div className={cn("relative", className)}>
      <AnimatePresence initial={false} mode="popLayout" custom={direction}>
        <m.div
          key={activeIndex}
          custom={direction}
          variants={panelVariants[axis] as Variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={reduced ? { duration: 0 } : tween(0.35)}
          className="w-full"
        >
          {panels[activeIndex]}
        </m.div>
      </AnimatePresence>
    </div>
  );
}
