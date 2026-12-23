"use client";

import Link from "next/link";
import type { UseFormRegisterReturn } from "react-hook-form";

import { FieldError } from "@/components/ui/field";
import { inquiryForm as text } from "@/content/contact";

type ConsentFieldProps = {
  idPrefix: string;
  error?: string;
  consent: UseFormRegisterReturn;
  website: UseFormRegisterReturn;
};

/**
 * The consent box (links the Privacy Policy) and the honeypot `website`
 * field, which sits off-screen, out of the tab order and hidden from
 * assistive tech: people never fill it, bots often do. Shared by the
 * inquiry form and the careers application.
 */
export function ConsentField({ idPrefix, error, consent, website }: ConsentFieldProps) {
  const id = `${idPrefix}-consent`;
  return (
    <>
      <div>
        <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-normal">
          <input
            id={id}
            type="checkbox"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            className="mt-px size-[22px] flex-none cursor-pointer accent-navy"
            {...consent}
          />
          <span>
            {text.consent.before}
            <Link href={text.consent.link.href} className="text-navy underline underline-offset-2">
              {text.consent.link.label}
            </Link>
            {text.consent.after}
          </span>
        </label>
        <FieldError id={`${id}-error`} message={error} />
      </div>
      <div aria-hidden="true" className="absolute top-auto -left-[10000px] size-px overflow-hidden">
        <label htmlFor={`${idPrefix}-website`}>{text.honeypot}</label>
        <input id={`${idPrefix}-website`} tabIndex={-1} autoComplete="off" {...website} />
      </div>
    </>
  );
}
