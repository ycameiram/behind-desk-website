import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * IconBadge (SPEC "Shared UI patterns", Phosphor duotone icons):
 * - circle-light: 44px circle, white, gold-line border, navy icon (trust bar, Why rows)
 * - tile-tint:    44px rounded-10 gold-tint tile, navy icon (At-a-glance cards)
 * - tile-navy:    48px rounded-12 navy tile, gold icon (Expertise cards)
 * - circle-navy:  48px navy circle, gold icon (hero price card)
 * - circle-navy-lg: 52px navy circle, gold icon (Talent screening timeline)
 * - circle-tint:  52px gold-tint circle, navy icon (EOR two-paths light card)
 * - circle-tint-sm: 48px gold-tint circle, navy icon (Talent working together)
 * - circle-tint-xs: 40px gold-tint circle, navy icon (About standards checks)
 * - circle-raised: 52px navy-raised circle, gold icon (EOR two-paths navy card)
 * - tile-tint-lg: 48px rounded-12 gold-tint tile, navy icon (Automation outcomes)
 * - tile-raised:  52px rounded-14 navy-raised tile, navy-edge border, gold icon (Automation AI tile)
 * - tile-navy-sm: 40px rounded-10 navy tile, gold icon (Insights key takeaway)
 * - tile-raised-sm: 44px rounded-12 navy-raised tile, gold icon (Insights inline CTA)
 * - tile-raised-lg: 52px rounded-14 navy-raised tile, no border, gold icon (Contact call card)
 * - tile-tint-xl: 52px rounded-14 gold-tint tile, navy icon (Contact message card)
 * Depth: a subtle inner ring and a 1px top highlight (badge-depth-* utilities);
 * no glow.
 */
const iconBadgeVariants = cva("flex flex-none items-center justify-center", {
  variants: {
    variant: {
      "circle-light":
        "size-11 rounded-full border border-gold-line bg-white text-navy badge-depth-light",
      "tile-tint": "size-11 rounded-panel bg-gold-tint text-navy badge-depth-light",
      "tile-navy": "size-12 rounded-tile bg-navy text-gold badge-depth-navy",
      "circle-navy": "size-12 rounded-full bg-navy text-gold badge-depth-navy",
      "circle-navy-lg": "size-[52px] rounded-full bg-navy text-gold badge-depth-navy",
      "circle-tint": "size-[52px] rounded-full bg-gold-tint text-navy badge-depth-light",
      "circle-tint-sm": "size-12 rounded-full bg-gold-tint text-navy badge-depth-light",
      "circle-tint-xs": "size-10 rounded-full bg-gold-tint text-navy badge-depth-light",
      "circle-raised": "size-[52px] rounded-full bg-navy-raised text-gold badge-depth-navy",
      "tile-tint-lg": "size-12 rounded-tile bg-gold-tint text-navy badge-depth-light",
      "tile-raised":
        "size-[52px] rounded-card-sm border border-navy-edge bg-navy-raised text-gold badge-depth-navy",
      "tile-navy-sm": "size-10 rounded-panel bg-navy text-gold badge-depth-navy",
      "tile-raised-sm": "size-11 rounded-tile bg-navy-raised text-gold badge-depth-navy",
      "tile-raised-lg": "size-[52px] rounded-card-sm bg-navy-raised text-gold badge-depth-navy",
      "tile-tint-xl": "size-[52px] rounded-card-sm bg-gold-tint text-navy badge-depth-light",
    },
  },
  defaultVariants: { variant: "circle-light" },
});

const iconSize: Record<NonNullable<VariantProps<typeof iconBadgeVariants>["variant"]>, number> = {
  "circle-light": 20,
  "tile-tint": 22,
  "tile-navy": 22,
  "circle-navy": 22,
  "circle-navy-lg": 22,
  "circle-tint": 24,
  "circle-tint-sm": 22,
  "circle-tint-xs": 18,
  "circle-raised": 24,
  "tile-tint-lg": 24,
  "tile-raised": 26,
  "tile-navy-sm": 20,
  "tile-raised-sm": 22,
  "tile-raised-lg": 26,
  "tile-tint-xl": 26,
};

type IconBadgeProps = VariantProps<typeof iconBadgeVariants> & {
  icon: PhosphorIcon;
  className?: string;
};

/** Decorative by default: the icon is aria-hidden; the row's text labels it. */
export function IconBadge({ icon: Glyph, variant = "circle-light", className }: IconBadgeProps) {
  return (
    <span className={cn(iconBadgeVariants({ variant }), className)}>
      <Glyph aria-hidden="true" weight="duotone" size={iconSize[variant ?? "circle-light"]} />
    </span>
  );
}
