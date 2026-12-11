import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * One staggered hero row: CSS-only rise (the `hero-rise` utility), so text
 * paints with the HTML and is not held back by hydration (LCP). Desktop and
 * motion-allowed only; instant otherwise.
 */
export function Rise({
  index,
  className,
  children,
}: {
  index: number;
  className?: string;
  children: ReactNode;
}) {
  const style = { "--rise-delay": `${index * 0.06}s` } as CSSProperties;
  return (
    <div className={cn("hero-rise", className)} style={style}>
      {children}
    </div>
  );
}
