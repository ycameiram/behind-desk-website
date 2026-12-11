import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";

import { Icon } from "@/components/ui/icon";

type BentoTileProps = {
  icon: PhosphorIcon;
  title: string;
  text: string;
  /** Decorative mini-illustration pinned to the tile's bottom edge. */
  illustration: ReactNode;
};

/**
 * Light capability tile (Automation.dc.html bento): navy duotone icon, H3,
 * one line of copy and an aria-hidden mini-illustration at the bottom.
 * Lifts 4px with a gold border on hover (tile-lift).
 */
export function BentoTile({ icon, title, text, illustration }: BentoTileProps) {
  return (
    <article className="flex h-full flex-col gap-3 rounded-[20px] border border-line bg-white p-[26px] tile-lift">
      <Icon icon={icon} size="xl" weight="duotone" className="size-[26px] text-navy" />
      <h3 className="m-0 font-sans text-[19px] leading-snug font-bold text-navy">{title}</h3>
      <p className="m-0 text-[15px] leading-[1.55] text-body">{text}</p>
      <div aria-hidden="true" className="mt-auto pt-1">
        {illustration}
      </div>
    </article>
  );
}
