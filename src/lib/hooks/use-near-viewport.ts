"use client";

import { useEffect, type RefObject } from "react";

/** Far enough ahead that a download finishes before the visitor arrives. */
const AHEAD = "1000px";

/**
 * Calls `onNear` once, when the element comes within about a screen of being
 * visible. For downloading heavy parts only for visitors who get near them.
 * `onNear` must be stable (a module function or useCallback).
 */
export function useNearViewport(ref: RefObject<Element | null>, onNear: () => void): void {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        onNear();
      },
      { rootMargin: AHEAD },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, onNear]);
}
