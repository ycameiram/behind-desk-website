"use client";

import { m, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import type { ReactNode } from "react";
import { useState } from "react";

import { useHeaderScroll } from "@/components/layout/header-scroll";
import { spring } from "@/lib/motion";

/**
 * Sticky header shell. Server-rendered content is passed through as children;
 * this leaf only owns the scroll behaviour:
 * - after 24px of scroll: height eases 76px→64px (CSS, via data-scrolled),
 *   a 1px bottom border and a white/90 backdrop blur appear;
 * - hides on scroll down, returns on scroll up (spring), never hidden near
 *   the top. While the mobile menu is open the body scroll is locked, so no
 *   scroll event can hide it.
 */
export function HeaderBar({ children }: { children: ReactNode }) {
  const { scrollY } = useScroll();
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  // Shared so page companions (the EOR sub-nav) can follow the hide/show.
  const { hidden, setHidden } = useHeaderScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    if (y < 120 || y < prev) setHidden(false);
    else if (y > prev) setHidden(true);
  });

  return (
    <m.header
      data-scrolled={scrolled || undefined}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={reduced ? { duration: 0 } : spring}
      style={{ viewTransitionName: "site-header" }}
      className="group/header sticky top-0 z-40 border-b border-transparent bg-white transition-[background-color,border-color] duration-200 data-scrolled:border-line data-scrolled:bg-white/90 data-scrolled:backdrop-blur-md print:hidden"
    >
      {children}
    </m.header>
  );
}
