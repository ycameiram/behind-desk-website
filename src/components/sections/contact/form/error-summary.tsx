"use client";

import type { MouseEvent } from "react";

import { fieldIds } from "@/components/sections/contact/ids";
import { contactForm } from "@/content/contact";

type ErrorSummaryProps = {
  errors: readonly { field: string; message: string }[];
};

/**
 * After a failed submit: every error as a link to its field, announced once
 * (role="alert"). The form also moves focus to the first invalid field.
 */
export function ErrorSummary({ errors }: ErrorSummaryProps) {
  if (errors.length === 0) return null;

  function focusField(event: MouseEvent<HTMLAnchorElement>, field: string) {
    const target = document.getElementById(fieldIds(field).id);
    if (!target) return;
    event.preventDefault();
    target.focus();
  }

  return (
    <div role="alert" className="rounded-tile border border-error/30 bg-error-tint px-4 py-3.5">
      <p className="text-[15px] font-semibold text-ink">{contactForm.errorSummary}</p>
      <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-sm leading-[1.5] text-error">
        {errors.map(({ field, message }) => (
          <li key={field}>
            <a
              href={`#${fieldIds(field).id}`}
              onClick={(event) => focusField(event, field)}
              className="underline underline-offset-2"
            >
              {message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
