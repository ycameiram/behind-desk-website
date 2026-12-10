import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/** lucide stroke width used across the site (docs/design/ASSETS.md). */
export const ICON_STROKE_WIDTH = 1.6;

type IconBadgeVariant =
  /** 44px circle, white, gold-line border, navy icon (trust bar, Why rows). */
  | "circle"
  /** 44px rounded-10 gold-tint tile, navy icon (At-a-glance cards). */
  | "tile"
  /** 48px rounded-12 navy tile, gold icon (Expertise cards). */
  | "navy";

const variantClasses: Record<IconBadgeVariant, { badge: string; icon: string }> = {
  circle: {
    badge: "size-11 rounded-full border border-gold-line bg-white text-navy",
    icon: "size-5",
  },
  tile: { badge: "size-11 rounded-panel bg-gold-tint text-navy", icon: "size-[22px]" },
  navy: { badge: "size-12 rounded-tile bg-navy text-gold", icon: "size-[22px]" },
};

type IconBadgeProps = {
  icon: LucideIcon;
  variant?: IconBadgeVariant;
  className?: string;
};

/** IconBadge (SPEC "Shared UI patterns"). Decorative: the icon is aria-hidden. */
export function IconBadge({ icon: Icon, variant = "circle", className }: IconBadgeProps) {
  const v = variantClasses[variant];
  return (
    <span className={cn("flex flex-none items-center justify-center", v.badge, className)}>
      <Icon aria-hidden="true" strokeWidth={ICON_STROKE_WIDTH} className={v.icon} />
    </span>
  );
}
