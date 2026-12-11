"use client";

import { m, useReducedMotion } from "motion/react";
import Image from "next/image";
import type { ReactNode } from "react";

import { ParallaxImage } from "@/components/motion/parallax-image";
import { siteConfig } from "@/config/site";
import { hero } from "@/content/home";
import { tween, viewportOnce } from "@/lib/motion";

/**
 * Hero image column: the clip reveal is pure CSS (`image-reveal`, runs at
 * first paint so it never delays LCP); this leaf adds the gentle desktop
 * parallax inside the frame and the tagline card rising 0.25s later.
 */
export function HeroVisual({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <div className="relative min-w-0 flex-[1_1_440px] md:pb-7">
      <div className="image-reveal">
        <ParallaxImage className="rounded-[4px_80px_4px_4px] md:rounded-[16px_160px_16px_16px]">
          {children}
        </ParallaxImage>
      </div>

      {/* Floating tagline card (desktop design only): brand mark + tagline. */}
      <CardReveal reduced={!!reduced}>
        <span className="flex size-12 flex-none items-center justify-center rounded-full border border-line bg-paper">
          <Image src={siteConfig.logo} alt="" width={40} height={26} className="h-[26px] w-auto" />
        </span>
        <p className="m-0 font-serif text-[22px] leading-[1.25] text-navy">
          <span className="block">{hero.taglineCard.lead}</span>
          <span className="block text-gold-text italic">{hero.taglineCard.close}</span>
        </p>
      </CardReveal>
    </div>
  );
}

function CardReveal({ reduced, children }: { reduced: boolean; children: ReactNode }) {
  // Always a motion element: the server renders the hidden style inline, so a
  // plain div after hydration would keep reduced-motion visitors at opacity 0.
  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={reduced ? { duration: 0 } : { ...tween(0.5), delay: 0.25 }}
      className="absolute bottom-0 -left-8 hidden max-w-[330px] items-center gap-4 rounded-card-sm bg-white px-6 py-[22px] shadow-float md:flex"
    >
      {children}
    </m.div>
  );
}
