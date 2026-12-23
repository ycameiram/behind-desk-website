"use client";

import type { ApplicationFieldsProps } from "@/components/sections/careers/application/types";
import { FieldError, labelClass } from "@/components/ui/field";
import { careersApplication as text } from "@/content/careers";
import { cn } from "@/lib/utils";

/** Full-time, part-time or either: three 50px choices in one radio group. */
export function AvailabilityField({ idPrefix, register, errors }: ApplicationFieldsProps) {
  const id = `${idPrefix}-availability`;
  const error = errors.availability?.message;
  return (
    <div className="sm:col-span-2">
      <p id={`${id}-label`} className={labelClass}>
        {text.availability.label}
      </p>
      <div
        role="radiogroup"
        aria-labelledby={`${id}-label`}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="grid gap-3 sm:grid-cols-3"
      >
        {text.availability.options.map((option, index) => (
          <label
            key={option.value}
            className={cn(
              "flex min-h-[50px] cursor-pointer items-center gap-3 rounded-button border border-control bg-white px-3.5 text-base text-navy transition-colors duration-200 hover:border-navy has-checked:border-navy has-checked:bg-chip has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy",
              error && "border-error",
            )}
          >
            <input
              id={index === 0 ? id : undefined}
              type="radio"
              value={option.value}
              className="size-5 flex-none cursor-pointer accent-navy"
              {...register("availability")}
            />
            {option.label}
          </label>
        ))}
      </div>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}
