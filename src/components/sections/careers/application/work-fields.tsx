"use client";

import { AvailabilityField } from "@/components/sections/careers/application/availability-field";
import { LinkField } from "@/components/sections/careers/application/link-field";
import type { ApplicationFieldsProps } from "@/components/sections/careers/application/types";
import { controlClass, Field } from "@/components/ui/field";
import { careersApplication as text } from "@/content/careers";

/** Links to the files, then rate, start date, hours and availability, then the introduction. */
export function WorkFields(props: ApplicationFieldsProps) {
  const { idPrefix, register, errors } = props;
  const id = (name: string) => `${idPrefix}-${name}`;
  return (
    <div className="grid gap-x-6 gap-y-5.5 sm:grid-cols-2">
      <LinkField
        id={id("resumeUrl")}
        label={text.resumeUrl.label}
        hint={text.resumeUrl.hint}
        error={errors.resumeUrl?.message}
        className="sm:col-span-2"
        registration={register("resumeUrl")}
      />
      <LinkField
        id={id("portfolioUrl")}
        label={text.portfolioUrl.label}
        hint={text.portfolioUrl.hint}
        optional={text.optional}
        error={errors.portfolioUrl?.message}
        className="sm:col-span-2"
        registration={register("portfolioUrl")}
      />
      <Field
        id={id("rate")}
        label={text.rate.label}
        hint={text.rate.hint}
        error={errors.rate?.message}
      >
        {(a11y) => <input {...a11y} className={controlClass} {...register("rate")} />}
      </Field>
      <Field id={id("startDate")} label={text.startDate.label} error={errors.startDate?.message}>
        {(a11y) => (
          <input {...a11y} type="date" className={controlClass} {...register("startDate")} />
        )}
      </Field>
      <Field
        id={id("hours")}
        label={text.hours.label}
        hint={text.hours.hint}
        error={errors.hours?.message}
        className="sm:col-span-2"
      >
        {(a11y) => <input {...a11y} className={controlClass} {...register("hours")} />}
      </Field>
      <AvailabilityField {...props} />
      <LinkField
        id={id("introUrl")}
        label={text.introUrl.label}
        hint={text.introUrl.hint}
        error={errors.introUrl?.message}
        className="sm:col-span-2"
        registration={register("introUrl")}
      />
    </div>
  );
}
