"use client";

import { m, useReducedMotion } from "motion/react";
import type { Variants } from "motion/react";

import { IconBadge } from "@/components/ui/icon-badge";
import { aboutStandards } from "@/content/about";
import { tween, viewportOnce } from "@/lib/motion";

/* Always render m.* elements: the server inlines the hidden style, and only
   the same motion element clears it on hydration (reduced motion = zero-
   duration variants, same as the shared reveals). */

const containerVariants = (reduced: boolean): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: reduced ? 0 : 0.08 } },
});

const itemVariants = (reduced: boolean): Variants => ({
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: reduced ? { duration: 0 } : tween(0.5) },
});

const badgeVariants = (reduced: boolean): Variants => ({
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: reduced ? { duration: 0 } : tween(0.4) },
});

/**
 * A6 — the five commitments (About.dc.html #standards): navy top rule,
 * line dividers, gold-tint check badges that pop in as the rows stagger.
 */
export function StandardsList() {
  const reduced = useReducedMotion() ?? false;
  return (
    <m.ul
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={containerVariants(reduced)}
      className="m-0 min-w-0 flex-[999_1_560px] list-none border-t border-navy p-0"
    >
      {aboutStandards.items.map((item) => (
        <m.li
          key={item.title}
          variants={itemVariants(reduced)}
          className="flex items-start gap-[18px] border-b border-line py-[22px]"
        >
          <m.span variants={badgeVariants(reduced)} className="flex flex-none">
            <IconBadge icon={aboutStandards.icon} variant="circle-tint-xs" />
          </m.span>
          <div>
            <div className="text-[17px] font-bold text-navy">{item.title}</div>
            <div className="mt-1 text-[15px] leading-[1.55] text-body">{item.text}</div>
          </div>
        </m.li>
      ))}
    </m.ul>
  );
}
