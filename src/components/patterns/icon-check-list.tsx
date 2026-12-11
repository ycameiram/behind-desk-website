import { CheckIcon } from "@phosphor-icons/react/dist/ssr";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type IconCheckListProps = {
  items: readonly string[];
  /** light: ink text + navy checks. navy: white text + gold checks. */
  tone?: "light" | "navy";
  className?: string;
};

/**
 * Compact check list (hero price card, Talent candidate card): bold check
 * marks beside short lines, 10px apart.
 */
export function IconCheckList({ items, tone = "light", className }: IconCheckListProps) {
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
