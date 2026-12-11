import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr";

import { RevealItem, Stagger } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { IconBadge } from "@/components/ui/icon-badge";
import { cn } from "@/lib/utils";

type CompactProps = {
  variant?: "compact";
  items: readonly string[];
  /** light: ink text + navy checks. navy: white text + gold checks. */
  tone?: "light" | "navy";
  className?: string;
};

type DetailedProps = {
  variant: "detailed";
  items: readonly { title: string; text: string }[];
  /** Badge icon (decorative). */
  icon: PhosphorIcon;
  className?: string;
};

type IconCheckListProps = CompactProps | DetailedProps;

/**
 * Check list in two shapes.
 * - compact (hero price card, Talent candidate card): bold check marks
 *   beside short lines, 10px apart.
 * - detailed (About standards): gold-tint check badge + title + text rows
 *   under a navy top rule with line dividers; rows stagger in and each
 *   badge pops (scale 0.9 → 1).
 */
export function IconCheckList(props: IconCheckListProps) {
  if (props.variant === "detailed") return <DetailedList {...props} />;
  const { items, tone = "light", className } = props;
  return (
    <ul
      className={cn(
        "m-0 flex list-none flex-col gap-2.5 p-0",
        tone === "light" ? "text-sm text-ink" : "text-[15px] text-white",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <Icon
            icon={CheckIcon}
            size="sm"
            weight="bold"
            className={cn("mt-px flex-none", tone === "light" ? "text-navy" : "text-gold")}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

function DetailedList({ items, icon, className }: DetailedProps) {
  return (
    <Stagger as="ul" className={cn("m-0 list-none border-t border-navy p-0", className)}>
      {items.map((item) => (
        <RevealItem
          key={item.title}
          as="li"
          className="flex items-start gap-[18px] border-b border-line py-[22px]"
        >
          <RevealItem as="span" variant="pop" className="flex flex-none">
            <IconBadge icon={icon} variant="circle-tint-xs" />
          </RevealItem>
          <div>
            <div className="text-[17px] font-bold text-navy">{item.title}</div>
            <div className="mt-1 text-[15px] leading-[1.55] text-body">{item.text}</div>
          </div>
        </RevealItem>
      ))}
    </Stagger>
  );
}
