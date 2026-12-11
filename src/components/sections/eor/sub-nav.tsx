"use client";

import { m, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Container } from "@/components/layout/Container";
import { useHeaderScroll } from "@/components/layout/header-scroll";
import { eorSubNav } from "@/content/eor";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Viewport offset (header + sub-nav + breathing room) for the scrollspy. */
const SPY_OFFSET = 132;

/**
 * E2 — sticky on-page sub-nav (EOR.dc.html). Sits under the site header and
 * slides up in step with it via the shared header-scroll state. Scrollspy
 * highlights the section in view; the gold underline slides between links
 * (layoutId). The row scrolls sideways on narrow screens.
 */
export function EorSubNav() {
  const { hidden } = useHeaderScroll();
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const [active, setActive] = useState<string>(eorSubNav.links[0].id);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const rowRef = useRef<HTMLDivElement | null>(null);

  const spy = useCallback(() => {
    let current: string = eorSubNav.links[0].id;
    for (const link of eorSubNav.links) {
      const el = document.getElementById(link.id);
      if (el && el.getBoundingClientRect().top <= SPY_OFFSET) current = link.id;
    }
    setActive(current);
  }, []);

  useMotionValueEvent(scrollY, "change", spy);
  // Initial highlight (deep links land mid-page); rAF keeps the effect async.
  useEffect(() => {
    const raf = requestAnimationFrame(spy);
    return () => cancelAnimationFrame(raf);
  }, [spy]);

  // Keep the active link visible when the row scrolls sideways on mobile.
  // Only the row scrolls (never scrollIntoView, which would scroll the page
  // itself on load and rob the sections above of their reveal).
  useEffect(() => {
    const row = rowRef.current;
    const el = linkRefs.current[active];
    if (!row || !el || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({
      left: el.offsetLeft - (row.clientWidth - el.clientWidth) / 2,
      behavior: reduced ? "auto" : "smooth",
    });
  }, [active, reduced]);

  return (
    <nav
      aria-label={eorSubNav.ariaLabel}
      className={cn(
        "sticky top-[62px] z-30 border-b border-line bg-white/95 transition-transform duration-[350ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none md:top-16",
        hidden && "-translate-y-[62px] md:-translate-y-16",
      )}
    >
      <Container>
        <div
          ref={rowRef}
          className="flex gap-x-[30px] overflow-x-auto text-sm font-semibold whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {eorSubNav.links.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                ref={(el) => {
                  linkRefs.current[link.id] = el;
                }}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative flex min-h-11 items-center py-4 no-underline transition-colors duration-200",
                  isActive ? "text-navy" : "text-body hover:text-navy",
                )}
              >
                {link.label}
                {isActive && (
                  <m.span
                    layoutId="eor-subnav-indicator"
                    transition={spring}
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-gold"
                  />
                )}
              </a>
            );
          })}
        </div>
      </Container>
    </nav>
  );
}
