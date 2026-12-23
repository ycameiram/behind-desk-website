"use client";

import { Controller } from "react-hook-form";

import { PositionField } from "@/components/sections/careers/application/position-field";
import type { ApplicationFieldsProps } from "@/components/sections/careers/application/types";
import { controlClass, Field } from "@/components/ui/field";
import { PhoneInput } from "@/components/ui/phone-input";
import { careersApplication as text } from "@/content/careers";

/** Step 1: who is applying, how to reach them, and for what. */
export function AboutStep(props: ApplicationFieldsProps & { preferredField: string | null }) {
  const { idPrefix, register, control, errors } = props;
  const id = (name: string) => `${idPrefix}-${name}`;
  return (
    <div className="grid gap-x-6 gap-y-5.5 sm:grid-cols-2">
      <Field id={id("name")} label={text.name.label} error={errors.name?.message}>
        {(a11y) => (
          <input {...a11y} autoComplete="name" className={controlClass} {...register("name")} />
        )}
      </Field>
      <Field id={id("email")} label={text.email.label} error={errors.email?.message}>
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
      <Controller
        control={control}
        name="phone"
        render={({ field }) => (
          <PhoneInput
            id={id("phone")}
            label={text.phone.label}
            error={errors.phone?.message}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            inputRef={field.ref}
            copy={text.phone}
            className="sm:col-span-2"
          />
        )}
      />
      <PositionField {...props} />
    </div>
  );
}
