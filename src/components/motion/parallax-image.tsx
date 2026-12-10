"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const MAX_SHIFT = 24; // px, total travel across the viewport

type ParallaxImageProps = {
  /** The <Image> (or <picture>) to drift. It should fill this frame. */
  children: ReactNode;
  /** Classes for the clipping frame (size, radius). */
  className?: string;
};

/**
 * Gentle desktop-only parallax: the child drifts at most 24px as the frame
 * crosses the viewport, inside an overflow-hidden frame. The child is scaled
 * just enough that the drift never exposes an edge. Mobile and
 * prefers-reduced-motion render a plain static frame.
 */
export function ParallaxImage({ children, className }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-MAX_SHIFT / 2, MAX_SHIFT / 2]);

  const active = desktop && !reduced;

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <m.div className="relative size-full" style={active ? { y, scale: 1.04 } : undefined}>
        {children}
      </m.div>
    </div>
  );
}
