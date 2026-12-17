import type { Route } from "next";
import Link from "next/link";
import { Fragment } from "react";

import { NAV_BACK } from "@/components/motion/page-transition";
import { cn } from "@/lib/utils";

export type BreadcrumbItem = {
  label: string;
  /**
   * Omit on the current page (the last item). A last item WITH an href is a
   * parent link styled as the trail's end (article pages end on their topic).
   * A middle item without one is a plain, muted grouping label.
   */
  href?: Route;
};

type BreadcrumbProps = {
  items: readonly BreadcrumbItem[];
  className?: string;
  /** light (default) or navy: on-navy muted links, white current page. */
  tone?: "light" | "navy";
};

/**
 * Page breadcrumb (service heroes; navy tone on the Automation hero): muted links, "/" separators, the
 * current page bold navy with aria-current.
 */
export function Breadcrumb({ items, className, tone = "light" }: BreadcrumbProps) {
  const navy = tone === "navy";
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("text-sm", navy ? "text-on-navy-muted" : "text-muted", className)}
    >
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <Fragment key={item.label}>
            {i > 0 && (
              <span aria-hidden="true" className="mx-2">
                /
              </span>
            )}
            {item.href && last ? (
              <Link
                href={item.href}
                transitionTypes={[NAV_BACK]}
                className={cn("font-semibold no-underline", navy ? "text-white" : "text-navy")}
              >
                {item.label}
              </Link>
            ) : item.href ? (
              <Link
                href={item.href}
                transitionTypes={[NAV_BACK]}
                className={cn(
                  "no-underline",
                  navy ? "text-on-navy-muted hover:text-gold" : "text-muted hover:text-gold-text",
                )}
              >
                {item.label}
              </Link>
            ) : !last ? (
              // A grouping label with no page of its own (e.g. "Legal").
              <span>{item.label}</span>
            ) : (
              <span
                aria-current="page"
                className={cn("font-semibold", navy ? "text-white" : "text-navy")}
              >
                {item.label}
              </span>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
