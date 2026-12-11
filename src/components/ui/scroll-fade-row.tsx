"use client";

import {
  type HTMLAttributes,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { cn } from "@/lib/utils";

type ScrollFadeRowProps = Omit<HTMLAttributes<HTMLDivElement>, "style"> & {
  children: ReactNode;
  className?: string;
  /** Scroll-snap the children (mobile stage pills). */
  snap?: boolean;
};

const FADE = "24px";

/**
 * Sideways-scrolling row with fade masks on the clipped edges only (the
 * mask follows the scroll position). The scrollbar is hidden; content stays
 * reachable by swipe, trackpad and keyboard focus. Extra attributes (role,
 * aria-label, tabIndex) pass through, e.g. for a scrollable table region.
 */
export function ScrollFadeRow({ children, className, snap = false, ...rest }: ScrollFadeRowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [fade, setFade] = useState({ left: false, right: false });

  const update = useCallback(() => {
    const row = ref.current;
    if (!row) return;
    const max = row.scrollWidth - row.clientWidth;
    setFade({ left: row.scrollLeft > 4, right: row.scrollLeft < max - 4 });
  }, []);

  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    const raf = requestAnimationFrame(update);
    row.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(row);
    return () => {
      cancelAnimationFrame(raf);
      row.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [update]);

  const mask = `linear-gradient(90deg, ${fade.left ? "transparent" : "black"} 0, black ${FADE}, black calc(100% - ${FADE}), ${fade.right ? "transparent" : "black"} 100%)`;

  return (
    <div
      {...rest}
      ref={ref}
      data-scroll-fade-row=""
      style={{ maskImage: mask, WebkitMaskImage: mask }}
      className={cn(
        "[scrollbar-width:none] overflow-x-auto [&::-webkit-scrollbar]:hidden",
        snap && "snap-x snap-mandatory",
        className,
      )}
    >
      {children}
    </div>
  );
}
