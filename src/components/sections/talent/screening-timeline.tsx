"use client";

import { m, useReducedMotion } from "motion/react";
import type { Variants } from "motion/react";

import { IconBadge } from "@/components/ui/icon-badge";
import { talentScreening } from "@/content/talent";
import { tween, viewportOnce } from "@/lib/motion";

/* Always render m.* elements: the server inlines the hidden style, and only
   the same motion element clears it on hydration (reduced motion = zero-
   duration variants, same as the shared reveals). */

const containerVariants = (reduced: boolean): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: reduced ? 0 : 0.12 } },
});

const itemVariants = (reduced: boolean): Variants => ({
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: reduced ? { duration: 0 } : tween(0.5) },
});

const lineVariants = (reduced: boolean): Variants => ({
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: reduced ? { duration: 0 } : tween(0.5) },
});

/**
 * T5 — the four-check vertical timeline (Talent.dc.html #screening): navy
 * circles with gold icons, a gold connecting line that draws in on reveal,
 * and staggered check entries.
 */
export function ScreeningTimeline() {
  const reduced = useReducedMotion() ?? false;
  const { checks } = talentScreening;
  return (
    <m.ol
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={containerVariants(reduced)}
      className="m-0 flex min-w-0 flex-[1_1_480px] list-none flex-col p-0"
    >
      {checks.map((check, i) => (
        <m.li key={check.title} variants={itemVariants(reduced)} className="flex gap-[22px]">
          <div className="flex flex-col items-center">
            <IconBadge icon={check.icon} variant="circle-navy-lg" />
            {i < checks.length - 1 && (
              <m.span
                aria-hidden="true"
                variants={lineVariants(reduced)}
                className="min-h-7 w-0.5 flex-1 origin-top bg-gold-line"
              />
            )}
          </div>
          <div className="pt-1.5 pb-[30px]">
            <div className="text-xs font-semibold tracking-[0.14em] text-gold-text">
              {talentScreening.checkLabel} {i + 1}
            </div>
            <div className="mt-1 text-[19px] font-bold text-navy">{check.title}</div>
            <div className="mt-1.5 text-[15px] leading-[1.6] text-body">{check.text}</div>
          </div>
        </m.li>
      ))}
    </m.ol>
  );
}
