"use client";

import { useMemo } from "react";
import { Controller } from "react-hook-form";

import type { ApplicationFieldsProps } from "@/components/sections/careers/application/types";
import { controlClass, Field } from "@/components/ui/field";
import { SearchSelect, type SearchSelectSection } from "@/components/ui/search-select";
import { careersApplication } from "@/content/careers";
import { findPosition, OTHER_POSITION, positionGroups } from "@/lib/careers/positions";

const text = careersApplication.position;

/**
 * Every role we recruit for, grouped by field and searchable, plus Other
 * with a box for their own words. A field chosen with "Apply for this
 * field" is listed first.
 */
export function PositionField({
  idPrefix,
  register,
  control,
  errors,
  preferredField,
}: ApplicationFieldsProps & { preferredField: string | null }) {
  const sections = useMemo<SearchSelectSection[]>(() => {
    const groups = [...positionGroups].sort(
      (a, b) => Number(b.field === preferredField) - Number(a.field === preferredField),
    );
    return [
      ...groups.map((group) => ({
        title: group.field,
        items: group.options.map((o) => ({
          key: o.key,
          textValue: `${o.role} ${o.field}`,
          content: o.role,
        })),
      })),
      {
        title: text.otherGroup,
        items: [{ key: OTHER_POSITION, textValue: text.other, content: text.other }],
      },
    ];
  }, [preferredField]);

  const id = `${idPrefix}-position`;
  const error = errors.position?.message;

  return (
    <Controller
      control={control}
      name="position.key"
      render={({ field }) => {
        const other = field.value === OTHER_POSITION;
        return (
          <div className="flex flex-col gap-4 sm:col-span-2">
            <SearchSelect
              id={id}
              label={text.label}
              hint={text.hint}
              error={other ? undefined : error}
              placeholder={text.placeholder}
              searchLabel={text.search}
              noResults={text.noResults}
              sections={sections}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              renderValue={(key) => {
                if (key === OTHER_POSITION) return text.other;
                const option = findPosition(key);
                if (!option) return key;
                return (
                  <span className="block leading-tight">
                    <span className="block truncate">{option.role}</span>
                    <span className="block truncate text-sm text-muted">{option.field}</span>
                  </span>
                );
              }}
            />
            {other && (
              <Field id={`${idPrefix}-position-other`} label={text.otherLabel} error={error}>
                {(a11y) => (
                  <input {...a11y} className={controlClass} {...register("position.other")} />
                )}
              </Field>
            )}
          </div>
        );
      }}
    />
  );
}
