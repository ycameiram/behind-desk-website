"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { useHydrated } from "@/lib/hooks/use-hydrated";

type StepAutoplayOptions = {
  count: number;
  /** Time on each step, and the longer hold on the last one. */
  stepMs: number;
  holdMs: number;
};

/**
 * Steps that advance by themselves while their element is on screen, then
 * start over. Pause/Play is the visitor's (WCAG 2.2.2); with reduced motion
 * it starts paused. Attach `ref` to the element that must be in view.
 */
export function useStepAutoplay<T extends Element>({ count, stepMs, holdMs }: StepAutoplayOptions) {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { amount: 0.35 });
  // Reduced motion is only known in the browser: read it after hydration,
  // or the first render ("Play") would not match the server's ("Pause").
  const hydrated = useHydrated();
  const prefersReduced = useReducedMotion();
  const reduced = hydrated && prefersReduced === true;
  const [choice, setChoice] = useState<boolean | null>(null);
  const [active, setActive] = useState(0);

  const playing = choice ?? !reduced;
  const running = playing && inView;
  const delay = active >= count - 1 ? holdMs : stepMs;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % count), delay);
    return () => window.clearTimeout(id);
  }, [running, delay, active, count]);

  return { ref, active, setActive, playing, running, delay, toggle: () => setChoice(!playing) };
}
