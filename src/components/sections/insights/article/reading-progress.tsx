"use client";

import { m, useScroll, useSpring } from "motion/react";
import { type ReactNode, useRef } from "react";

import { useHeaderScroll } from "@/components/layout/header-scroll";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * The <article> element plus its reading progress: a 2px gold bar fixed
 * under the site header (it slides up with the header), scaleX from the
 * left as the article scrolls, smoothed with the shared spring preset.
 * Hidden under reduced motion with CSS (not a render branch: the server
 * can't know the preference, so a branch would mismatch on hydration).
 * Decorative: the bar is aria-hidden.
 */
export function ArticleWithProgress({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { hidden } = useHeaderScroll();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const { stiffness, damping, mass } = spring as {
    stiffness: number;
    damping: number;
    mass: number;
  };
  const scaleX = useSpring(scrollYProgress, { stiffness, damping, mass });

  return (
    <article ref={ref} className={className}>
      <div
        aria-hidden="true"
        data-reading-progress=""
        className={cn(
          "pointer-events-none fixed inset-x-0 top-[62px] z-40 h-0.5 transition-transform duration-[350ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:hidden md:top-16",
          hidden && "-translate-y-[62px] md:-translate-y-16",
        )}
      >
        <m.div style={{ scaleX }} className="h-full origin-left bg-gold" />
      </div>
      {children}
    </article>
  );
}
