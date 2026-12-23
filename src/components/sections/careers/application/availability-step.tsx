"use client";

import { getLocalTimeZone, today } from "@internationalized/date";
import { useMemo } from "react";
import { Controller } from "react-hook-form";

import { AvailabilityField } from "@/components/sections/careers/application/availability-field";
import type { ApplicationFieldsProps } from "@/components/sections/careers/application/types";
import { DatePicker } from "@/components/ui/date-picker";
import { controlClass, Field } from "@/components/ui/field";
import { careersApplication as text } from "@/content/careers";

/** Step 3: rate, start date, hours and time zone, full-time or part-time. */
export function AvailabilityStep(props: ApplicationFieldsProps) {
  const { idPrefix, register, control, errors } = props;
  const id = (name: string) => `${idPrefix}-${name}`;
  const range = useMemo(() => {
    const min = today(getLocalTimeZone());
    return { min, max: min.add({ years: 2 }) };
  }, []);

  return (
    <div className="grid gap-x-6 gap-y-5.5 sm:grid-cols-2">
      <Field
        id={id("rate")}
        label={text.rate.label}
        hint={text.rate.hint}
        error={errors.rate?.message}
        className="sm:col-span-2"
      >
        {(a11y) => <input {...a11y} className={controlClass} {...register("rate")} />}
      </Field>
      <Controller
        control={control}
        name="startDate"
        render={({ field }) => (
          <DatePicker
            id={id("startDate")}
            label={text.startDate.label}
            error={errors.startDate?.message}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            min={range.min}
            max={range.max}
            copy={text.startDate}
          />
        )}
      />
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
    </div>
  );
}
