"use client";

import { useCallback, useRef } from "react";

/**
 * On phones a panel can open below the fold, so a tap seems to do nothing.
 * Call `show()` after a choice: if the top of the panel is out of view, the
 * page scrolls just far enough to bring it in (smooth from CSS, instant
 * under reduced motion).
 */
export function useShowPanel<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const show = useCallback(() => {
    requestAnimationFrame(() => {
      const panel = ref.current;
      if (!panel) return;
      const { top } = panel.getBoundingClientRect();
      const visible = window.innerHeight - top;
      if (top < 0 || visible < Math.min(200, panel.offsetHeight)) {
        panel.scrollIntoView({ block: "nearest" });
      }
    });
  }, []);
  return { ref, show };
}
