"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useCallback, useEffect, useState } from "react";

/**
 * Scrollspy for on-page navigation: returns the id of the last section whose
 * top has passed `offset` from the viewport top (header + sub-nav height).
 * Runs once on mount (deep links land mid-page) and then on every scroll.
 * Pass a stable `ids` array (content modules are stable) to avoid re-binding.
 */
export function useScrollSpy(ids: readonly string[], offset = 132): string {
  const { scrollY } = useScroll();
  const [active, setActive] = useState<string>(ids[0] ?? "");

  const spy = useCallback(() => {
    let current: string = ids[0] ?? "";
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= offset) current = id;
    }
    setActive(current);
  }, [ids, offset]);

  useMotionValueEvent(scrollY, "change", spy);

  // Initial highlight; rAF keeps the state update out of the effect body.
  useEffect(() => {
    const raf = requestAnimationFrame(spy);
    return () => cancelAnimationFrame(raf);
  }, [spy]);

  return active;
}
