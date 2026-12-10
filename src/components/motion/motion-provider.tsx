"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * App-wide motion setup: `m.*` components only (strict), features lazy-loaded.
 * `domMax` (not `domAnimation`) because the header nav underline and the
 * roadmap segmented control animate with shared `layoutId`s, which need the
 * layout feature set. `reducedMotion="user"` turns transform animation off
 * under prefers-reduced-motion; the leaves also drop their hidden states so
 * content appears instantly.
 */
const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadFeatures} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
