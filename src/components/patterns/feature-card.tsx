import type { Icon as PhosphorIcon } from "@phosphor-icons/react";

import { Icon } from "@/components/ui/icon";
import { IconBadge } from "@/components/ui/icon-badge";
import { cn } from "@/lib/utils";

type FeatureCardProps = {
  icon: PhosphorIcon;
  title: string;
  text: string;
  /**
   * tile-navy:      48px navy tile, gold icon (EOR included).
   * circle-tint-sm: 48px gold-tint circle, navy icon (Talent working together).
   * bare:           28px duotone navy glyph, no badge (EOR good to know).
   */
  iconStyle?: "tile-navy" | "circle-tint-sm" | "bare";
  /** row: icon beside the copy. column: icon above title above text. */
  layout?: "row" | "column";
  className?: string;
};

function CardIcon({ icon, iconStyle }: Pick<FeatureCardProps, "icon" | "iconStyle">) {
  if (iconStyle === "bare") {
    return <Icon icon={icon} size="xl" weight="duotone" className="text-navy" />;
  }
  return <IconBadge icon={icon} variant={iconStyle} />;
}

/**
 * Bordered white feature card: icon + bold title + body text, in a row or a
 * column. Shapes shared by EOR "What's included" / "Good to know" and the
 * Talent "Working together" grid.
 */
export function FeatureCard({
  icon,
  title,
  text,
  iconStyle = "tile-navy",
  layout = "row",
  className,
}: FeatureCardProps) {
  if (layout === "column") {
    return (
      <div
        className={cn(
          "flex h-full flex-col gap-3 rounded-card-sm border border-line bg-white p-[26px]",
          className,
        )}
      >
        <CardIcon icon={icon} iconStyle={iconStyle} />
        <div className="text-[17px] font-bold text-navy">{title}</div>
        <div className="text-[15px] leading-[1.6] text-body">{text}</div>
      </div>
    );
  }
  return (
    <div
      className={cn(
        "flex h-full gap-[18px] rounded-card-sm border border-line bg-white p-7",
        className,
      )}
    >
      <CardIcon icon={icon} iconStyle={iconStyle} />
      <div>
        <div className="text-[17px] font-bold text-navy">{title}</div>
        <div className="mt-1.5 text-[15px] leading-[1.55] text-body">{text}</div>
      </div>
    </div>
  );
}
