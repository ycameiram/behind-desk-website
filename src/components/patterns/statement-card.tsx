import type { Icon as PhosphorIcon } from "@phosphor-icons/react";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type StatementCardProps = {
  eyebrow: string;
  icon: PhosphorIcon;
  statement: string;
  /** Optional supporting sentence under the statement, in body text. */
  detail?: string;
  /** navy: filled navy card, gold eyebrow. outline: white card, line border. */
  variant: "navy" | "outline";
  /** lg: serif 26→32px (short statements). md: serif 21→24px (longer ones). */
  size?: "lg" | "md";
};

/**
 * Vision/mission/purpose statement card (About): icon eyebrow over a serif
 * statement (and an optional supporting sentence), navy or outlined white.
 */
export function StatementCard({
  eyebrow,
  icon,
  statement,
  detail,
  variant,
  size = "lg",
}: StatementCardProps) {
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
          "m-0 font-serif font-medium text-balance",
          size === "lg"
            ? "text-[26px] leading-[1.25] md:text-[32px]"
            : "text-[21px] leading-[1.4] md:text-[24px]",
          variant === "navy" ? "text-white" : "text-navy",
        )}
      >
        {statement}
      </p>
      {detail && (
        <p
          className={cn(
            "m-0 max-w-[760px] text-[17px] leading-[1.6] text-pretty",
            variant === "navy" ? "text-on-navy-body" : "text-body",
          )}
        >
          {detail}
        </p>
      )}
    </div>
  );
}
