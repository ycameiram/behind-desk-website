import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";

import { fieldIds } from "@/components/sections/contact/ids";
import { Icon } from "@/components/ui/icon";

/** Text inputs, selects and the textarea: 16px text (no iOS zoom), 1.5px border. */
export const controlClass =
  "block min-h-11 w-full rounded-[10px] border-[1.5px] border-line-chip bg-white px-3.5 py-[13px] text-base leading-normal text-ink placeholder:text-muted aria-invalid:border-error";

export function FieldError({
  id,
  message,
  alert = false,
}: {
  id: string;
  message?: string;
  /** Announce on appearance (the topic error, which has no input to describe). */
  alert?: boolean;
}) {
  if (!message) return null;
  return (
    <p
      id={id}
      role={alert ? "alert" : undefined}
      className="mt-2 flex items-start gap-1.5 text-sm leading-[1.5] text-error"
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
  name: string;
  label: string;
  /** "(optional)" mark after the label. */
  optional?: string;
  error?: string;
  className?: string;
  children: (control: ControlA11yProps) => ReactNode;
};

/** Visible label, the control (wired for errors) and its inline error. */
export function Field({ name, label, optional, error, className, children }: FieldProps) {
  const { id, errorId } = fieldIds(name);
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">
        {label}
        {optional && <span className="font-normal text-muted"> {optional}</span>}
      </label>
      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? errorId : undefined,
      })}
      <FieldError id={errorId} message={error} />
    </div>
  );
}
