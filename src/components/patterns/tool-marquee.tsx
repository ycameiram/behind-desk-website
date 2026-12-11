"use client";

import { useInView } from "motion/react";
import { useRef, useState } from "react";

import { MotionToggle } from "@/components/ui/motion-toggle";
import { cn } from "@/lib/utils";

type ToolMarqueeProps = {
  items: readonly string[];
  /** Accessible name of the band, e.g. "Platforms we work with". */
  ariaLabel: string;
  pauseLabel: string;
  playLabel: string;
  className?: string;
};

function Pills({ items, hidden = false }: { items: readonly string[]; hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className={cn(
        "m-0 flex shrink-0 list-none gap-3 p-0 pr-3",
        "motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0",
        hidden && "motion-reduce:hidden",
      )}
    >
      {items.map((item) => (
        <li
          key={item}
          className="flex-none rounded-full border border-navy-line px-4 py-[9px] font-mono text-sm font-semibold text-on-navy-body"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/**
 * Endless tool-name band on navy: a pure-CSS transform loop (the list is
 * rendered twice, the copy aria-hidden, so -50% wraps seamlessly). Pauses on
 * hover over the track, when scrolled out of view, and via the visible
 * toggle (WCAG 2.2.2; the pills are not focusable, so the toggle is the
 * keyboard control). Under reduced motion it is a static wrapping
 * list and the toggle is hidden.
 */
export function ToolMarquee({ items, ariaLabel, pauseLabel, playLabel, className }: ToolMarqueeProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  const [paused, setPaused] = useState(false);
  const stopped = paused || !inView;

  return (
    <section
      ref={ref}
      aria-label={ariaLabel}
      className={cn("flex items-center gap-3 py-[22px]", className)}
    >
      <div className="group/marquee min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] motion-reduce:px-5 motion-reduce:[mask-image:none] md:motion-reduce:px-10">
        <div
          className={cn(
            "flex w-max animate-marquee group-hover/marquee:[animation-play-state:paused]",
            "motion-reduce:w-auto motion-reduce:animate-none motion-reduce:justify-center",
            stopped && "[animation-play-state:paused]",
          )}
        >
          <Pills items={items} />
          <Pills items={items} hidden />
        </div>
      </div>
      <MotionToggle
        paused={paused}
        onToggle={() => setPaused((p) => !p)}
        pauseLabel={pauseLabel}
        playLabel={playLabel}
        compact
        className="mr-5 motion-reduce:hidden md:mr-10"
      />
    </section>
  );
}
