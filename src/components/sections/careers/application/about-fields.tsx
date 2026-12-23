"use client";

import type { ApplicationFieldsProps } from "@/components/sections/careers/application/types";
import { controlClass, Field } from "@/components/ui/field";
import { careersApplication as text } from "@/content/careers";
import { cn } from "@/lib/utils";

const areaClass = cn(
  controlClass,
  "field-sizing-content max-h-[28rem] min-h-36 resize-y leading-[1.55]",
);

/** Who is applying, how to reach them, and for what. */
export function AboutFields({ idPrefix, register, errors }: ApplicationFieldsProps) {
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
      <Field
        id={id("phone")}
        label={text.phone.label}
        hint={text.phone.hint}
        error={errors.phone?.message}
      >
        {(a11y) => (
          <input
            {...a11y}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className={controlClass}
            {...register("phone")}
          />
        )}
      </Field>
      <Field
        id={id("position")}
        label={text.position.label}
        hint={text.position.hint}
        error={errors.position?.message}
      >
        {(a11y) => <input {...a11y} className={controlClass} {...register("position")} />}
      </Field>
      <Field
        id={id("experience")}
        label={text.experience.label}
        hint={text.experience.hint}
        error={errors.experience?.message}
        className="sm:col-span-2"
      >
        {(a11y) => <textarea {...a11y} className={areaClass} {...register("experience")} />}
      </Field>
    </div>
  );
}
