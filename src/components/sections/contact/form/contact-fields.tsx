"use client";

import type { FieldErrors, UseFormRegister } from "react-hook-form";

import { controlClass, Field } from "@/components/sections/contact/form/field";
import type { ContactFormInput } from "@/components/sections/contact/form/types";
import { contactCountryOptions, contactForm } from "@/content/contact";

type ContactFieldsProps = {
  register: UseFormRegister<ContactFormInput>;
  errors: FieldErrors<ContactFormInput>;
  /** Careers: "Email", and a profile link instead of company and country. */
  careers: boolean;
};

/** Name, email, then company + country, or the careers profile link. */
export function ContactFields({ register, errors, careers }: ContactFieldsProps) {
  const f = contactForm.step2.fields;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field name="name" label={f.name} error={errors.name?.message}>
        {(a11y) => (
          <input
            {...a11y}
            type="text"
            autoComplete="name"
            className={controlClass}
            {...register("name")}
          />
        )}
      </Field>
      <Field name="email" label={careers ? f.emailCareers : f.email} error={errors.email?.message}>
        {(a11y) => (
          <input
            {...a11y}
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            className={controlClass}
            {...register("email")}
          />
        )}
      </Field>
      {careers ? (
        <Field
          name="profileUrl"
          label={f.profileUrl}
          error={errors.profileUrl?.message}
          className="sm:col-span-2"
        >
          {(a11y) => (
            <input
              {...a11y}
              type="url"
              inputMode="url"
              placeholder={f.profileUrlPlaceholder}
              className={controlClass}
              {...register("profileUrl")}
            />
          )}
        </Field>
      ) : (
        <>
          <Field
            name="company"
            label={f.company}
            optional={f.optional}
            error={errors.company?.message}
          >
            {(a11y) => (
              <input
                {...a11y}
                type="text"
                autoComplete="organization"
                className={controlClass}
                {...register("company")}
              />
            )}
          </Field>
          <Field
            name="country"
            label={f.country}
            optional={f.optional}
            error={errors.country?.message}
          >
            {(a11y) => (
              <select
                {...a11y}
                autoComplete="country"
                className={controlClass}
                {...register("country")}
              >
                <option value="">{f.countryPrompt}</option>
                {contactCountryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            )}
          </Field>
        </>
      )}
    </div>
  );
}
