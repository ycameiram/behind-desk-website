import type { Icon as PhosphorIcon } from "@phosphor-icons/react";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type StatementCardProps = {
  eyebrow: string;
  icon: PhosphorIcon;
  statement: string;
  /** navy: filled navy card, gold eyebrow. outline: white card, line border. */
  variant: "navy" | "outline";
};

/**
 * Mission/vision statement card (About): icon eyebrow over a serif 32px
 * statement, navy or outlined white.
 */
export function StatementCard({ eyebrow, icon, statement, variant }: StatementCardProps) {
  return (
    <div
      className={cn(
        "flex h-full flex-col gap-[18px] rounded-[20px] p-8 md:p-12",
        variant === "navy" ? "bg-navy text-white" : "border border-line bg-white",
      )}
    >
      <p
        className={cn(
          "m-0 inline-flex items-center gap-2.5 text-eyebrow uppercase",
          variant === "navy" ? "text-gold" : "text-gold-text",
        )}
      >
        <Icon
          icon={icon}
          size="md"
          weight="duotone"
          className={variant === "navy" ? "text-gold" : "text-navy"}
        />
        {eyebrow}
      </p>
      <p
        className={cn(
          "m-0 font-serif text-[26px] leading-[1.25] font-medium text-balance md:text-[32px]",
          variant === "navy" ? "text-white" : "text-navy",
        )}
      >
        {statement}
      </p>
    </div>
  );
}
