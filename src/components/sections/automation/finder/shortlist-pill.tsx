"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";

import { tween } from "@/lib/motion";

type ShortlistPillProps = {
  label: string;
  count: number;
  /** False while the results card is on screen. */
  visible: boolean;
  onClick: () => void;
};

/**
 * Below lg the results sit under the form, so a navy pill sticks to the
 * bottom of the viewport while the finder is on screen and jumps to the
 * shortlist. Zero-height sticky anchor: it never adds layout space.
 */
export function ShortlistPill({ label, count, visible, onClick }: ShortlistPillProps) {
  const reduced = useReducedMotion();
  return (
    <div className="pointer-events-none sticky bottom-4 z-20 h-0 lg:hidden">
      <AnimatePresence>
        {visible && (
          <m.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: 12 }}
            transition={reduced ? { duration: 0 } : tween(0.3)}
            className="absolute inset-x-0 bottom-0 flex justify-center"
          >
            <button
              type="button"
              onClick={onClick}
              className="pointer-events-auto min-h-11 cursor-pointer rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white shadow-float [--focus-ring:var(--color-gold)]"
            >
              {label} ({count})
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
