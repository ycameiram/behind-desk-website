"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { softSpring, viewportOnce } from "@/lib/motion";

/**
 * Image reveal used by the hero and the final CTA: clip-path
 * inset(8% 0 0 0) → inset(0) with scale 1.04 → 1 on the soft spring, once,
 * when 20% visible. Static under reduced motion. Corner rounding comes from
 * the frame's own border-radius/overflow, so it works with any radius.
 */
export function ClipReveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <m.div
      className={className}
      initial={{ clipPath: "inset(8% 0% 0% 0%)", scale: 1.04 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
      viewport={viewportOnce}
      transition={softSpring}
    >
      {children}
    </m.div>
  );
}
