"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { revealVariants, staggerVariants, viewportOnce } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Extra delay in seconds (e.g. the hero price card rises 0.25s later). */
  delay?: number;
  /** Render as a different element for valid HTML (defaults to div). */
  as?: "div" | "section" | "ul" | "ol" | "li" | "span" | "p" | "figure";
};

const tags = { div: m.div, section: m.section, ul: m.ul, ol: m.ol, li: m.li, span: m.span, p: m.p, figure: m.figure } as const;

/**
 * Scroll reveal: opacity 0→1, y 16→0, once, when 20% visible. Under reduced
 * motion the element renders visible with no animation at all.
 */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const reduced = useReducedMotion();
  const Tag = tags[as];
  if (reduced) return <Tag className={className}>{children}</Tag>;
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={delay ? withDelay(delay) : revealVariants}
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
  if (reduced) return <Tag className={className}>{children}</Tag>;
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerVariants}
    >
      {children}
    </Tag>
  );
}

/** One staggered child inside <Stagger>. Inherits timing from the container. */
export function RevealItem({ children, className, as = "div" }: Omit<RevealProps, "delay">) {
  const reduced = useReducedMotion();
  const Tag = tags[as];
  if (reduced) return <Tag className={className}>{children}</Tag>;
  return (
    <Tag className={className} variants={revealVariants}>
      {children}
    </Tag>
  );
}
