"use client";

import { TransitionPanel } from "@/components/motion/transition-panel";
import type { InquiryFieldsProps } from "@/components/sections/shared/inquiry/types";
import { controlClass, Field } from "@/components/ui/field";
import { inquiryForm as text, type ContactTopicId } from "@/content/contact";

const PANEL: Record<ContactTopicId, number | null> = {
  talent: 0,
  careers: 0,
  automation: 1,
  eor: 2,
  other: null,
};

/** One short question per topic, swapped in place as the topic changes. */
export function TopicDetails({
  topic,
  idPrefix,
  register,
  errors,
}: InquiryFieldsProps & { topic: ContactTopicId }) {
  const panel = PANEL[topic];
  if (panel === null) return null;

  const select = (
    name: "field" | "business",
    { label, options }: { label: string; options: readonly string[] },
    optional?: string,
  ) => (
    <Field
      id={`${idPrefix}-${name}`}
      label={label}
      optional={optional}
      error={errors[name]?.message}
    >
      {(a11y) => (
        <select {...a11y} className={controlClass} {...register(name)}>
          <option value="">{text.choose}</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      )}
    </Field>
  );

  return (
    <TransitionPanel
      axis="x"
      activeIndex={panel}
      panels={[
        select("field", text.field, text.optional),
        <div key="automation" className="grid gap-x-6 gap-y-5.5 sm:grid-cols-2">
          {select("business", text.business)}
          <Field
            id={`${idPrefix}-tools`}
            label={text.tools}
            optional={text.optional}
            error={errors.tools?.message}
          >
            {(a11y) => <input {...a11y} className={controlClass} {...register("tools")} />}
          </Field>
        </div>,
        <Field
          key="eor"
          id={`${idPrefix}-residence`}
          label={text.residence.label}
          hint={text.residence.hint}
          optional={text.optional}
          error={errors.residence?.message}
        >
          {(a11y) => <input {...a11y} className={controlClass} {...register("residence")} />}
        </Field>,
      ]}
    />
  );
}
