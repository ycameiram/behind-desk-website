import type { Transition, Variants } from "motion/react";

/**
 * Shared motion presets. These are the ONLY transitions used on the site so
 * every surface moves the same way (smooth, iOS-like, restrained).
 */

/** UI elements: tabs, indicators, menus, pressed buttons. */
export const spring: Transition = { type: "spring", stiffness: 260, damping: 30, mass: 0.9 };

/** Cards and images. */
export const softSpring: Transition = { type: "spring", stiffness: 170, damping: 26 };

/** Tween curve for everything that is not a spring. Durations 0.35–0.6s. */
export const ease = [0.32, 0.72, 0, 1] as const;

export const tween = (duration = 0.5): Transition => ({ duration, ease });

/** Scroll reveal: trigger once when 20% of the element is visible. */
export const viewportOnce = { once: true, amount: 0.2 } as const;

/** Children of a Stagger container start 0.06s apart. */
export const STAGGER_CHILDREN = 0.06;

/**
 * Reveal variants: opacity 0→1 and y 16→0. Transform + opacity only, so a
 * section never shifts layout while it animates in.
 */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: tween(0.5) },
};

/** Container variants for staggered children (pairs with `revealVariants`). */
export const staggerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: STAGGER_CHILDREN } },
};

/**
 * Pop variants: opacity 0→1 and scale 0.9→1, for small badges that land as
 * their row reveals (About standards checks). Transform + opacity only.
 */
export const popVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: tween(0.4) },
};
