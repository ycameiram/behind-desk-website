"use client";

import { CircleNotchIcon, WarningCircleIcon } from "@phosphor-icons/react/dist/ssr";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/config/site";
import { contactForm } from "@/content/contact";
import { cn } from "@/lib/utils";

type SubmitRowProps = {
  sending: boolean;
  failed: boolean;
  onBack: () => void;
};

/**
 * Error banner (delivery failed: everything typed is kept), then Back and
 * Send. Below sm both are full width with Send on top. While sending, Send
 * keeps its width (both labels share one grid cell) and stays focusable but
 * aria-disabled, so focus is not lost; the form ignores repeat submits.
 */
export function SubmitRow({ sending, failed, onBack }: SubmitRowProps) {
  const text = contactForm.step2;
  return (
    <>
      {failed && (
        <div
          role="alert"
          className="flex gap-3 rounded-tile border border-error/30 bg-error-tint px-4 py-3.5 text-[15px] leading-[1.55] text-ink"
        >
          <Icon
            icon={WarningCircleIcon}
            size="md"
            weight="fill"
            className="mt-0.5 flex-none text-error"
          />
          <p>
            {contactForm.errorBanner.before}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-semibold text-navy underline underline-offset-2"
            >
              {siteConfig.email}
            </a>
            {contactForm.errorBanner.after}
          </p>
        </div>
      )}
      <div className="flex flex-col-reverse gap-3.5 pt-1.5 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="button"
          variant="secondary"
          size="lg"
          onClick={onBack}
          className="w-full border-line-chip text-[15px] sm:w-auto"
        >
          <span aria-hidden="true">←</span>
          {text.back}
        </Button>
        <Button
          type="submit"
          size="lg"
          aria-disabled={sending || undefined}
          aria-busy={sending || undefined}
          className="w-full font-bold aria-disabled:cursor-progress aria-disabled:hover:bg-navy aria-disabled:hover:text-white sm:w-auto"
        >
          <span className="grid">
            <span className={cn("col-start-1 row-start-1", sending && "invisible")}>
              {text.submit}
            </span>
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
      </div>
      <p className="text-[13px] text-muted">{text.requiredNote}</p>
    </>
  );
}
