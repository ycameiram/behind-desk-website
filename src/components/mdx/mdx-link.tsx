import type { Route } from "next";
import Link from "next/link";
import type { ComponentProps } from "react";

import { articleBodyCopy } from "@/content/insights";
import { cn } from "@/lib/utils";

/** Site-relative paths and in-page anchors stay in the app. */
export function isInternalHref(href: string): boolean {
  return (href.startsWith("/") && !href.startsWith("//")) || href.startsWith("#");
}

const linkClass =
  "font-semibold text-navy underline decoration-gold/60 underline-offset-4 transition-colors duration-200 hover:text-gold-text motion-reduce:transition-none";

/**
 * Article links: internal paths via next/link; external links open in a new
 * tab (rel noopener noreferrer) and say so to screen readers.
 */
export function MdxLink({ href = "", children, className, ...props }: ComponentProps<"a">) {
  if (href.startsWith("#")) {
    return (
      <a href={href} className={cn(linkClass, className)} {...props}>
        {children}
      </a>
    );
  }
  if (isInternalHref(href)) {
    return (
      <Link href={href as Route} className={cn(linkClass, className)}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(linkClass, className)}
      {...props}
    >
      {children}
      <span className="sr-only"> {articleBodyCopy.newTab}</span>
    </a>
  );
}
