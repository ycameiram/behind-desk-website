"use client";

import { CircleNotchIcon, WarningCircleIcon } from "@phosphor-icons/react/dist/ssr";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/config/site";
import { inquiryForm as text } from "@/content/contact";
import { cn } from "@/lib/utils";

type SubmitRowProps = { label: string; sending: boolean; failed: boolean; errorCount: number };

/**
 * Send, with how many fields need a look beside it. If delivery failed a
 * banner says so and everything typed stays. While sending, the button keeps
 * its size and focus; repeat presses are ignored by the form.
 */
export function SubmitRow({ label, sending, failed, errorCount }: SubmitRowProps) {
  return (
    <>
      {failed && (
        <div
          role="alert"
          className="flex gap-3 rounded-button border border-error/30 bg-error-tint px-4 py-3.5 text-[15px] leading-[1.55] text-ink"
        >
          <Icon icon={WarningCircleIcon} weight="fill" className="mt-0.5 flex-none text-error" />
          <p>
            {text.failed.before}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-semibold text-navy underline underline-offset-2"
            >
              {siteConfig.email}
            </a>
            {text.failed.after}
          </p>
        </div>
      )}
      <div className="flex flex-col gap-3">
        <Button
          type="submit"
          size="lg"
          aria-disabled={sending || undefined}
          aria-busy={sending || undefined}
          className="w-full aria-disabled:cursor-progress"
        >
          <span className="grid">
            <span className={cn("col-start-1 row-start-1", sending && "invisible")}>{label}</span>
            <span
              className={cn(
                "col-start-1 row-start-1 inline-flex items-center justify-center gap-2",
                !sending && "invisible",
              )}
            >
              <CircleNotchIcon
                aria-hidden="true"
                size={18}
                weight="bold"
                className="animate-spin motion-reduce:animate-none"
              />
              {text.sending}
            </span>
          </span>
        </Button>
        <p aria-live="polite" className="text-sm font-semibold text-error">
          {errorCount > 0 && text.checkFields(errorCount)}
        </p>
      </div>
    </>
  );
}
