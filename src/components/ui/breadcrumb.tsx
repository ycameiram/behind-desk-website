import type { Route } from "next";
import Link from "next/link";
import { Fragment } from "react";

import { cn } from "@/lib/utils";

export type BreadcrumbItem = {
  label: string;
  /** Omit on the current page (the last item). */
  href?: Route;
};

type BreadcrumbProps = {
  items: readonly BreadcrumbItem[];
  className?: string;
};

/**
 * Page breadcrumb (EOR/Talent heroes): muted links, "/" separators, the
 * current page bold navy with aria-current.
 */
export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm text-muted", className)}>
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <Fragment key={item.label}>
            {i > 0 && (
              <span aria-hidden="true" className="mx-2">
                /
              </span>
            )}
            {item.href && !last ? (
              <Link href={item.href} className="text-muted no-underline hover:text-gold-text">
                {item.label}
              </Link>
            ) : (
              <span aria-current={last ? "page" : undefined} className="font-semibold text-navy">
                {item.label}
              </span>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
