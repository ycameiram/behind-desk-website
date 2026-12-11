"use client";

import type { FieldErrors, UseFormRegister } from "react-hook-form";

import { FieldError } from "@/components/sections/contact/form/field";
import type { ContactFormInput } from "@/components/sections/contact/form/types";
import { fieldIds } from "@/components/sections/contact/ids";
import { contactForm } from "@/content/contact";

type ConsentFieldProps = {
  register: UseFormRegister<ContactFormInput>;
  errors: FieldErrors<ContactFormInput>;
};

/**
 * The consent box (links the Privacy Policy) and the honeypot `website`
 * field, which sits off-screen, out of the tab order and hidden from
 * assistive tech: people never fill it, bots often do. Its parent form is
 * `relative`.
 */
export function ConsentField({ register, errors }: ConsentFieldProps) {
  const text = contactForm.step2;
  const f = text.fields;
  const consent = fieldIds("consent");
  return (
    <>
      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-[1.5] text-body">
          <input
            id={consent.id}
            type="checkbox"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? consent.errorId : undefined}
            className="mt-px size-5 flex-none cursor-pointer accent-navy"
            {...register("consent")}
          />
          <span>
            {text.consent.before}
            <a
              href={text.consent.link.href}
              className="text-navy underline underline-offset-2 hover:text-gold-text"
            >
              {text.consent.link.label}
            </a>
            {text.consent.after}
          </span>
        </label>
        <FieldError id={consent.errorId} message={errors.consent?.message} />
      </div>

      {/* Honeypot: off-screen and hidden from assistive tech; people never fill it. */}
      <div aria-hidden="true" className="absolute top-auto -left-[10000px] size-px overflow-hidden">
        <label htmlFor="contact-website">{f.honeypot}</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>
    </>
  );
}
