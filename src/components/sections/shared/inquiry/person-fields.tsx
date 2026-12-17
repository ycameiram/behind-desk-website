"use client";

import type { InquiryFieldsProps } from "@/components/sections/shared/inquiry/types";
import { controlClass, Field } from "@/components/ui/field";
import { inquiryForm as text } from "@/content/contact";

/** Who is writing. Careers asks for a profile link instead of a company. */
export function PersonFields({
  idPrefix,
  register,
  errors,
  careers,
}: InquiryFieldsProps & { careers: boolean }) {
  return (
    <div className="grid gap-x-6 gap-y-5.5 sm:grid-cols-2">
      <Field id={`${idPrefix}-name`} label={text.name} error={errors.name?.message}>
        {(a11y) => (
          <input {...a11y} autoComplete="name" className={controlClass} {...register("name")} />
        )}
      </Field>
      <Field
        id={`${idPrefix}-email`}
        label={careers ? text.emailCareers : text.email}
        error={errors.email?.message}
      >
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
          id={`${idPrefix}-profileUrl`}
          label={text.profileUrl.label}
          hint={text.profileUrl.hint}
          error={errors.profileUrl?.message}
          className="sm:col-span-2"
        >
          {(a11y) => (
            <input
              {...a11y}
              type="url"
              inputMode="url"
              spellCheck={false}
              className={controlClass}
              {...register("profileUrl")}
            />
          )}
        </Field>
      ) : (
        <Field
          id={`${idPrefix}-company`}
          label={text.company}
          optional={text.optional}
          error={errors.company?.message}
        >
          {(a11y) => (
            <input
              {...a11y}
              autoComplete="organization"
              className={controlClass}
              {...register("company")}
            />
          )}
        </Field>
      )}
      <Field
        id={`${idPrefix}-country`}
        label={careers ? text.countryCareers : text.country}
        optional={text.optional}
        error={errors.country?.message}
      >
        {(a11y) => (
          <input
            {...a11y}
            autoComplete="country-name"
            className={controlClass}
            {...register("country")}
          />
        )}
      </Field>
    </div>
  );
}
