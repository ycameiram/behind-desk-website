import type { Icon as PhosphorIcon } from "@phosphor-icons/react";

import { Icon } from "@/components/ui/icon";

type DeliverableCardProps = {
  title: string;
  icon: PhosphorIcon;
  items: readonly string[];
};

/**
 * "YOU GET" document card: folded top-right corner (asymmetric radius),
 * icon + title, items with a gold bullet and an aria-hidden skeleton line.
 */
export function DeliverableCard({ title, icon, items }: DeliverableCardProps) {
  return (
    <div className="mt-3.5 rounded-[4px_18px_12px_12px] border border-line-warm bg-paper p-[18px] shadow-doc">
      <div className="flex items-center gap-2.5">
        <Icon icon={icon} size="md" weight="duotone" className="text-navy" />
        <span className="text-[15px] font-bold text-navy">{title}</span>
      </div>
      <ul className="m-0 mt-3.5 flex list-none flex-col gap-2.5 p-0">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2.5">
            <span aria-hidden="true" className="size-1.5 flex-none rounded-full bg-gold" />
            <span className="flex-none text-sm text-body">{item}</span>
            <span aria-hidden="true" className="h-1.5 flex-1 rounded-[3px] bg-line-soft" />
          </li>
        ))}
      </ul>
    </div>
  );
}
