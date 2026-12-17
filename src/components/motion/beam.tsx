"use client";

/**
 * Adapted from Magic UI `AnimatedBeam` (MIT, see THIRD_PARTY_NOTICES.md).
 * Kept: measuring two elements and drawing a curve between them, redrawn on
 * resize. Changed: the travelling gradient is a gold light moved with
 * transform only (our motion rule), it plays once per `runKey` instead of
 * looping, and it does not render under reduced motion.
 */
import { m, useReducedMotion } from "motion/react";
import { useEffect, useState, type RefObject } from "react";

import { beamKeyframes, sampleCurve, type BeamCurve } from "@/lib/beam";
import { tween } from "@/lib/motion";
import { cn } from "@/lib/utils";

type BeamProps = {
  containerRef: RefObject<HTMLElement | null>;
  fromRef: RefObject<HTMLElement | null>;
  toRef: RefObject<HTMLElement | null>;
  /** Change it to send the light again. */
  runKey: string | number;
  className?: string;
};

type Measured = BeamCurve & { width: number; height: number };

export function Beam({ containerRef, fromRef, toRef, runKey, className }: BeamProps) {
  const reduced = useReducedMotion();
  const [box, setBox] = useState<Measured | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reduced) return;
    const measure = () => {
      const from = fromRef.current?.getBoundingClientRect();
      const to = toRef.current?.getBoundingClientRect();
      if (!from || !to) return;
      const base = container.getBoundingClientRect();
      setBox({
        width: base.width,
        height: base.height,
        start: { x: from.left - base.left + from.width / 2, y: from.bottom - base.top },
        end: { x: to.left - base.left + to.width / 2, y: to.top - base.top },
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    measure();
    return () => observer.disconnect();
  }, [containerRef, fromRef, toRef, runKey, reduced]);

  if (reduced || !box) return null;
  const { d, points } = sampleCurve(box);

  return (
    <svg
      aria-hidden="true"
      width={box.width}
      height={box.height}
      viewBox={`0 0 ${box.width} ${box.height}`}
      fill="none"
      className={cn("pointer-events-none absolute inset-0 text-gold", className)}
    >
      <m.path
        key={`path-${runKey}`}
        d={d}
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.7, 0.7, 0] }}
        transition={tween(0.9)}
      />
      <m.circle
        key={`light-${runKey}`}
        r={6}
        fill="currentColor"
        initial={{ opacity: 0, x: points[0]?.x, y: points[0]?.y }}
        animate={beamKeyframes(points)}
        transition={tween(0.7)}
      />
    </svg>
  );
}
