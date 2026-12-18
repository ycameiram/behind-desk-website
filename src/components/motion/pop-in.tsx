"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";

import { messageVariants, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * A message arriving: rises and settles once it is in view (and again each
 * time it is mounted, e.g. when a panel changes). Instant under reduced
 * motion, through MotionConfig.
 */
export function PopIn({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={messageVariants}
      className={cn(className)}
    >
      {children}
    </m.div>
  );
}
