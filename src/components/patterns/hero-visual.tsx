"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { ParallaxImage } from "@/components/motion/parallax-image";
import { tween, viewportOnce } from "@/lib/motion";

type HeroVisualProps = {
  /** The photo; it should fill the frame. */
  children: ReactNode;
  /** Content of the navy card floating over the photo's bottom-left (desktop). */
  card: ReactNode;
};

/**
 * Hero photo column from the v1 Home hero: the clip reveal is pure CSS
 * (`image-reveal`, runs at first paint so it never delays LCP); this leaf
 * adds the gentle desktop parallax inside the frame and the navy card rising
 * 0.25s later. Used by Home and About.
 */
export function HeroVisual({ children, card }: HeroVisualProps) {
  const reduced = useReducedMotion();

  return (
    <div className="relative min-w-0 flex-[1_1_440px] md:pb-7">
      <div className="image-reveal">
        <ParallaxImage className="rounded-[4px_80px_4px_4px] md:rounded-[16px_160px_16px_16px]">
          {children}
        </ParallaxImage>
      </div>
      {/* Always a motion element: the server renders the hidden style inline, so
          a plain div after hydration would keep reduced-motion visitors at 0. */}
      <m.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={reduced ? { duration: 0 } : { ...tween(0.5), delay: 0.25 }}
        className="absolute bottom-0 -left-8 hidden max-w-[380px] items-center gap-4 rounded-card-sm bg-navy px-6 py-[22px] shadow-float md:flex"
      >
        {card}
      </m.div>
    </div>
  );
}
