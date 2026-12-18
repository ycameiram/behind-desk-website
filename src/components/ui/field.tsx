import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";

import { Icon } from "@/components/ui/icon";

/** Inputs, selects and textareas: 16px text (no iOS zoom), 50px tall. */
export const controlClass =
  "block min-h-[50px] w-full rounded-button border border-control bg-white px-3.5 py-[11px] text-base leading-normal text-navy transition-colors duration-200 hover:border-navy aria-invalid:border-error";

export const labelClass = "mb-[7px] block text-[15px] leading-normal font-semibold text-navy";

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      className="mt-1.5 flex items-start gap-1.5 text-sm leading-normal font-semibold text-error"
    >
      <Icon icon={WarningCircleIcon} size="sm" weight="fill" className="mt-0.5 flex-none" />
      {message}
    </p>
  );
}

export type ControlA11yProps = {
  id: string;
  "aria-invalid": true | undefined;
  "aria-describedby": string | undefined;
};

type FieldProps = {
  id: string;
  label: string;
  /** "(optional)" mark after the label. */
  optional?: string;
  hint?: string;
  error?: string;
  className?: string;
  children: (control: ControlA11yProps) => ReactNode;
};

/** Visible label, optional hint, the control and its own error line. */
export function Field({ id, label, optional, hint, error, className, children }: FieldProps) {
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ");
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
        {optional && <span className="font-normal"> {optional}</span>}
      </label>
      {hint && (
        <p id={hintId} className="-mt-0.5 mb-2 text-sm leading-normal text-muted">
          {hint}
        </p>
      )}
      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy || undefined,
      })}
      <FieldError id={errorId} message={error} />
    </div>
  );
}
