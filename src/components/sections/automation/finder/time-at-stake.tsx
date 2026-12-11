"use client";

import { animate, m, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect } from "react";

import { ease } from "@/lib/motion";

const format = new Intl.NumberFormat("en-US");

/**
 * Serif, tabular hours figure that counts to each new value (0.6s; instant
 * under reduced motion). Renders the motion value directly, so counting
 * never re-renders React.
 */
export function AnimatedHours({ value }: { value: number }) {
  const reduced = useReducedMotion();
  const motionValue = useMotionValue(value);
  const text = useTransform(motionValue, (v) => format.format(Math.round(v)));

  useEffect(() => {
    const controls = animate(
      motionValue,
      value,
      reduced ? { duration: 0 } : { duration: 0.6, ease },
    );
    return () => controls.stop();
  }, [motionValue, value, reduced]);

  return <m.span className="price">{text}</m.span>;
}
