"use client";

import type { MouseEvent, ReactNode } from "react";

import { MESSAGE_HEADING_ID, MESSAGE_SECTION_ID } from "@/components/sections/contact/ids";

/**
 * "Write a message ↓": scrolls to the form and moves focus to its heading,
 * so keyboard and screen reader users land where sighted users look.
 * Smoothness comes from the global `scroll-behavior`, which is already
 * instant under prefers-reduced-motion. Without JS it is a plain #message link.
 */
export function ScrollToMessageLink({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const section = document.getElementById(MESSAGE_SECTION_ID);
    const heading = document.getElementById(MESSAGE_HEADING_ID);
    if (!section || !heading) return;
    event.preventDefault();
    section.scrollIntoView({ block: "start" });
    heading.focus({ preventScroll: true });
    history.replaceState(null, "", `#${MESSAGE_SECTION_ID}`);
  }

  return (
    <a href={`#${MESSAGE_SECTION_ID}`} className={className} onClick={handleClick}>
      {children}
    </a>
  );
}
