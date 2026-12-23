"use client";

import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { FieldError as AriaFieldError } from "react-aria-components";

import { Icon } from "@/components/ui/icon";

/**
 * The error line for react-aria-components fields (they link it to the
 * control themselves). Looks the same as FieldError in field.tsx.
 */
export function AriaError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <AriaFieldError className="mt-1.5 flex items-start gap-1.5 text-sm leading-normal font-semibold text-error">
      <Icon icon={WarningCircleIcon} size="sm" weight="fill" className="mt-0.5 flex-none" />
      {message}
    </AriaFieldError>
  );
}

/** The floating panel under a picker button. */
export const popoverClass =
  "rounded-button border border-control bg-white shadow-float outline-none data-entering:animate-in data-entering:fade-in";

/** Focuses a field by id, or the first control inside it (for pickers). */
export function focusField(id: string): void {
  const element = document.getElementById(id);
  if (!element) return;
  const target = element.matches("input, textarea, button")
    ? element
    : element.querySelector<HTMLElement>(
        "input:not([type=hidden]):not([tabindex='-1']), textarea, button, [role=spinbutton]",
      );
  target?.focus();
}
