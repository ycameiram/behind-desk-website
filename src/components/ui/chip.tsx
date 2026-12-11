import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/lib/utils";

type ChipProps<T extends ElementType> = {
  as?: T;
  /**
   * outline: bordered pill on white (home expertise mobile strip).
   * tint:    filled chip-tint pill (Talent expertise role chips).
   */
  variant?: "outline" | "tint";
} & ComponentPropsWithoutRef<T>;

const chipVariants = {
  outline: "rounded-full border border-line-chip px-[13px] py-[9px] text-sm font-medium text-ink",
  tint: "rounded-full bg-chip-tint px-[11px] py-1.5 text-[13px] font-medium text-navy",
} as const;

/** Small label pill. Purely presentational; renders as a span by default. */
export function Chip<T extends ElementType = "span">({
  as,
  variant = "outline",
  className,
  ...props
}: ChipProps<T>) {
  const Component = as ?? "span";
  return <Component className={cn(chipVariants[variant], className)} {...props} />;
}
