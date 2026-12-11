"use client";

import { m, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { Container } from "@/components/layout/Container";
import { useHeaderScroll } from "@/components/layout/header-scroll";
import { useScrollSpy } from "@/lib/hooks/use-scroll-spy";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type SubNavLink = {
  id: string;
  label: string;
  href: string;
};

type StickySubNavProps = {
  links: readonly SubNavLink[];
  ariaLabel: string;
  /** Unique per page so the underline never flies between navs. */
  layoutId: string;
};

/**
 * Sticky on-page sub-nav: sits under the site header and slides up in step
 * with it via the shared header-scroll state. Scrollspy highlights the
 * section in view; the gold underline slides between links (layoutId). On
 * narrow screens the row scrolls sideways with fade masks at the clipped
 * edges — only the row scrolls (never scrollIntoView, which would scroll the
 * page on load and rob the sections above of their reveal).
 */
export function StickySubNav({ links, ariaLabel, layoutId }: StickySubNavProps) {
  const { hidden } = useHeaderScroll();
  const reduced = useReducedMotion();
  const ids = useMemo(() => links.map((link) => link.id), [links]);
  const active = useScrollSpy(ids);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const rowRef = useRef<HTMLDivElement | null>(null);
  const [fade, setFade] = useState({ left: false, right: false });

  const updateFade = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    const max = row.scrollWidth - row.clientWidth;
    setFade({ left: row.scrollLeft > 4, right: row.scrollLeft < max - 4 });
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const raf = requestAnimationFrame(updateFade);
    row.addEventListener("scroll", updateFade, { passive: true });
    const observer = new ResizeObserver(updateFade);
    observer.observe(row);
    return () => {
      cancelAnimationFrame(raf);
      row.removeEventListener("scroll", updateFade);
      observer.disconnect();
    };
  }, [updateFade]);

  // Keep the active link visible when the row scrolls sideways on mobile.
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
      aria-label={ariaLabel}
      className={cn(
        "sticky top-[62px] z-30 border-b border-line bg-white/95 transition-transform duration-[350ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none md:top-16",
        hidden && "-translate-y-[62px] md:-translate-y-16",
      )}
    >
      <Container className="relative">
        <div
          ref={rowRef}
          className="flex gap-x-[30px] overflow-x-auto text-sm font-semibold whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {links.map((link) => {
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
                    layoutId={layoutId}
                    transition={spring}
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-gold"
                  />
                )}
              </a>
            );
          })}
        </div>
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-0 left-5 w-6 bg-gradient-to-r from-white to-transparent transition-opacity duration-200 md:left-10",
            fade.left ? "opacity-100" : "opacity-0",
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-0 right-5 w-6 bg-gradient-to-l from-white to-transparent transition-opacity duration-200 md:right-10",
            fade.right ? "opacity-100" : "opacity-0",
          )}
        />
      </Container>
    </nav>
  );
}
