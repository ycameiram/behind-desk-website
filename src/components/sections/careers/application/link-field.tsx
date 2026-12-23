"use client";

import type { UseFormRegisterReturn } from "react-hook-form";

import { controlClass, Field } from "@/components/ui/field";

type LinkFieldProps = {
  id: string;
  label: string;
  hint: string;
  optional?: string;
  error?: string;
  className?: string;
  registration: UseFormRegisterReturn;
};

/** A pasted https:// link (résumé, portfolio, introduction). */
export function LinkField({ registration, ...field }: LinkFieldProps) {
  return (
    <Field {...field}>
      {(a11y) => (
        <input
          {...a11y}
          type="url"
          inputMode="url"
          spellCheck={false}
          autoCapitalize="none"
          placeholder="https://"
          className={controlClass}
          {...registration}
        />
      )}
    </Field>
  );
}
