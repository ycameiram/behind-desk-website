"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { ParallaxImage } from "@/components/motion/parallax-image";
import { IconBadge } from "@/components/ui/icon-badge";
import { hero } from "@/content/home";
import { softSpring, tween, viewportOnce } from "@/lib/motion";

/**
 * Hero image column: clip-path reveal inset(8% 0 0 0)→inset(0) with scale
 * 1.04→1 on the soft spring, gentle desktop parallax inside the frame, and
 * the floating price card rising 0.25s later. Static under reduced motion.
 */
export function HeroVisual({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  const frame = (
    <ParallaxImage className="rounded-[4px_80px_4px_4px] md:rounded-[16px_160px_16px_16px]">
      {children}
    </ParallaxImage>
  );

  return (
    <div className="relative min-w-0 flex-[1_1_440px] md:pb-7">
      {reduced ? (
        frame
      ) : (
        <m.div
          initial={{ clipPath: "inset(8% 0% 0% 0%)", scale: 1.04 }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
          viewport={viewportOnce}
          transition={softSpring}
        >
          {frame}
        </m.div>
      )}

      {/* Floating price card (desktop design only; EOR fee from config). */}
      <PriceCardReveal reduced={!!reduced}>
        <IconBadge icon={hero.priceCard.icon} variant="circle-navy" />
        <span>
          <span className="block text-xs font-semibold tracking-[0.12em] text-muted">
            {hero.priceCard.label}
          </span>
          <span className="price block font-serif text-[28px] leading-[1.1] font-semibold text-navy">
            {hero.priceCard.amount}{" "}
            <span className="font-sans text-sm font-medium text-muted">{hero.priceCard.per}</span>
          </span>
        </span>
      </PriceCardReveal>
    </div>
  );
}

function PriceCardReveal({ reduced, children }: { reduced: boolean; children: ReactNode }) {
  const className =
    "absolute bottom-0 -left-8 hidden max-w-[330px] items-center gap-4 rounded-card-sm bg-white px-6 py-[22px] shadow-float md:flex";
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ ...tween(0.5), delay: 0.25 }}
      className={className}
    >
      {children}
    </m.div>
  );
}
