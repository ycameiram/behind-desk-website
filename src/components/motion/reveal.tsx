"use client";

import { m, useReducedMotion } from "motion/react";
import type { Variants } from "motion/react";
import type { ReactNode } from "react";

import {
  drawDownVariants,
  drawVariants,
  growVariants,
  popVariants,
  revealVariants,
  staggerVariants,
  viewportOnce,
} from "@/lib/motion";

type RevealProps = {
  /** Optional: grow/draw shapes are empty elements. */
  children?: ReactNode;
  className?: string;
  /** Extra delay in seconds (e.g. the hero price card rises 0.25s later). */
  delay?: number;
  /** Render as a different element for valid HTML (defaults to div). */
  as?:
    "div" | "section" | "article" | "ul" | "ol" | "li" | "span" | "p" | "figure" | "tbody" | "tr";
};

const tags = {
  div: m.div,
  section: m.section,
  article: m.article,
  ul: m.ul,
  ol: m.ol,
  li: m.li,
  span: m.span,
  p: m.p,
  figure: m.figure,
  tbody: m.tbody,
  tr: m.tr,
} as const;

/* The server renders the "hidden" style inline, so the client must render the
   same motion element and let Motion own the style afterwards. A plain tag
   here would leave the server's opacity-0 style attribute in place for
   reduced-motion visitors (hydration keeps unknown attributes). Reduced
   motion therefore swaps to zero-duration variants: same elements, instant
   appearance, no movement. */

const instantVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0 } },
};

const instantPop: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0 } },
};

const instantStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0, delayChildren: 0 } },
};

/**
 * Scroll reveal: opacity 0→1, y 16→0, once, when 20% visible. Under reduced
 * motion the element appears instantly with no animation.
 */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const reduced = useReducedMotion();
  const Tag = tags[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={reduced ? instantVariants : delay ? withDelay(delay) : revealVariants}
    >
      {children}
    </Tag>
  );
}

function withDelay(delay: number) {
  const visible = revealVariants.visible;
  if (typeof visible !== "object" || Array.isArray(visible)) return revealVariants;
  return {
    hidden: revealVariants.hidden,
    visible: { ...visible, transition: { ...visible.transition, delay } },
  };
}

/**
 * Stagger container: children wrapped in <RevealItem> start 0.06s apart when
 * 20% of the container scrolls into view.
 */
export function Stagger({ children, className, as = "div" }: Omit<RevealProps, "delay">) {
  const reduced = useReducedMotion();
  const Tag = tags[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={reduced ? instantStagger : staggerVariants}
    >
      {children}
    </Tag>
  );
}

/** Transform-only variants; under reduced motion they jump to rest (duration 0). */
const shapeVariants = {
  grow: growVariants,
  draw: drawVariants,
  "draw-down": drawDownVariants,
} as const;

function instantly(variants: Variants): Variants {
  const visible = variants.visible;
  if (typeof visible !== "object" || Array.isArray(visible)) return variants;
  return { hidden: variants.hidden, visible: { ...visible, transition: { duration: 0 } } };
}

type RevealItemProps = Omit<RevealProps, "delay"> & {
  /**
   * rise (default): fade up. pop: fade + scale 0.9 → 1, for small badges.
   * grow: chart bar rising from 20% height. draw / draw-down: connector line
   * drawing in from the left / top.
   */
  variant?: "rise" | "pop" | keyof typeof shapeVariants;
};

/**
 * One staggered child inside <Stagger>. Inherits timing from the container;
 * nested inside another RevealItem it animates with its parent row.
 */
export function RevealItem({ children, className, as = "div", variant = "rise" }: RevealItemProps) {
  const reduced = useReducedMotion();
  const Tag = tags[as];
  const variants =
    variant in shapeVariants
      ? reduced
        ? instantly(shapeVariants[variant as keyof typeof shapeVariants])
        : shapeVariants[variant as keyof typeof shapeVariants]
      : variant === "pop"
        ? reduced
          ? instantPop
          : popVariants
        : reduced
          ? instantVariants
          : revealVariants;
  return (
    <Tag className={className} variants={variants}>
      {children}
    </Tag>
  );
}
