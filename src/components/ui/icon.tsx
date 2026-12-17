import type { Icon as PhosphorIcon, IconWeight } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

/**
 * Icon sizes used across the site:
 * sm 16 (inline arrows/checks) · md 20 (eyebrow rows, list markers) ·
 * lg 24 (quick links) · xl 28 (large feature spots).
 */
const sizes = { sm: 16, md: 20, lg: 24, xl: 28 } as const;

export type IconSize = keyof typeof sizes;

type IconProps = {
  icon: PhosphorIcon;
  size?: IconSize;
  /**
   * Phosphor weight. Feature/badge icons: "duotone" (secondary layer renders
   * at 20% of the same colour). Small inline UI icons: "regular" or "bold".
   */
  weight?: IconWeight;
  /** Accessible name for meaningful icons; omitted = decorative (aria-hidden). */
  label?: string;
  className?: string;
};

/**
 * Phosphor icon wrapper. Colour comes from `currentColor`: navy on light
 * surfaces, gold on navy surfaces — set via text colour on the parent or
 * `className`.
 */
export function Icon({
  icon: Glyph,
  size = "md",
  weight = "regular",
  label,
  className,
}: IconProps) {
  return (
    <Glyph
      size={sizes[size]}
      weight={weight}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={cn("shrink-0", className)}
    />
  );
}
