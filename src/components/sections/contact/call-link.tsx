"use client";

import { track } from "@vercel/analytics";
import type { ReactNode } from "react";

type CallLinkProps = {
  href: string;
  /** Analytics event, e.g. "contact_call_click". No personal data. */
  event: string;
  className?: string;
  children: ReactNode;
};

/**
 * External Calendly link in a new tab, with a privacy-safe click event.
 * A plain link (no embed, no third-party script); callers add the
 * "(opens in a new tab)" text inside `children`.
 */
export function CallLink({ href, event, className, children }: CallLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => track(event)}
    >
      {children}
    </a>
  );
}
