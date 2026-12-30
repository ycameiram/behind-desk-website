"use client";

import { m } from "motion/react";
import type { Route } from "next";
import Link from "next/link";
import { type ReactNode, useState } from "react";

import { ScrollFadeRow } from "@/components/ui/scroll-fade-row";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type TopicBarLink = {
  /** "all" for /insights, else the topic slug. */
  id: string;
  label: string;
  href: Route;
  /** Rendered icons (navy when inactive, gold when active). */
  icon: ReactNode;
  activeIcon: ReactNode;
};

type TopicBarProps = {
  links: readonly TopicBarLink[];
  activeId: string;
  ariaLabel: string;
};

/**
 * Topic links styled like toggle chips: crawlable <a>s to /insights and
 * /insights/topic/[slug] (scroll kept), aria-current on the active one. The
 * navy fill is a shared layoutId indicator that springs to the clicked pill
 * straight away, then the new page renders with it in place. Below md the
 * row scrolls sideways with edge fades.
 */
export function TopicBar({ links, activeId, ariaLabel }: TopicBarProps) {
  const [active, setActive] = useState(activeId);
  const [synced, setSynced] = useState(activeId);
  if (activeId !== synced) {
    // A navigation landed (or back/forward): follow the page.
    setSynced(activeId);
    setActive(activeId);
  }

  return (
    <nav aria-label={ariaLabel} className="mt-8">
      <ScrollFadeRow className="-mx-5 px-5 md:mx-0 md:overflow-visible md:px-0">
        <ul className="m-0 flex w-max list-none gap-2 p-0 md:w-auto md:flex-wrap">
          {links.map((link) => {
            const on = link.id === active;
            return (
              <li key={link.id} className="shrink-0">
                <Link
                  href={link.href}
                  prefetch
                  scroll={false}
                  aria-current={link.id === activeId ? "page" : undefined}
                  onClick={() => setActive(link.id)}
                  className={cn(
                    "relative inline-flex min-h-11 items-center gap-2 rounded-full border-[1.5px] px-4 py-2.5 text-sm font-semibold no-underline transition-colors duration-200 motion-reduce:transition-none",
                    on
                      ? "border-navy text-white hover:text-white"
                      : "border-line-chip bg-white text-navy hover:border-navy hover:text-navy",
                  )}
                >
                  {on && (
                    <m.span
                      layoutId="insights-topic-pill"
                      transition={spring}
                      aria-hidden="true"
                      className="absolute -inset-[1.5px] rounded-full bg-navy"
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    {on ? link.activeIcon : link.icon}
                    {link.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </ScrollFadeRow>
    </nav>
  );
}
