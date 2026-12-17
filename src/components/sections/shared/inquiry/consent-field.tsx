"use client";

import Link from "next/link";

import type { InquiryFieldsProps } from "@/components/sections/shared/inquiry/types";
import { FieldError } from "@/components/ui/field";
import { inquiryForm as text } from "@/content/contact";

/**
 * The consent box (links the Privacy Policy) and the honeypot `website`
 * field, which sits off-screen, out of the tab order and hidden from
 * assistive tech: people never fill it, bots often do.
 */
export function ConsentField({ idPrefix, register, errors }: InquiryFieldsProps) {
  const id = `${idPrefix}-consent`;
  const error = errors.consent?.message;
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
            {...register("consent")}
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
        <input
          id={`${idPrefix}-website`}
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>
    </>
  );
}
