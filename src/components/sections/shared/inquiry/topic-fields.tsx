"use client";

import { TopicDetails } from "@/components/sections/shared/inquiry/topic-details";
import type { InquiryFieldsProps } from "@/components/sections/shared/inquiry/types";
import { controlClass, Field } from "@/components/ui/field";
import { inquiryForm as text, type ContactTopic } from "@/content/contact";
import { cn } from "@/lib/utils";

const areaClass = cn(
  controlClass,
  "field-sizing-content max-h-[28rem] min-h-28 resize-y leading-[1.55]",
);

/** The topic's own questions, then the message, worded for the topic. */
export function TopicFields({ topic, ...fields }: InquiryFieldsProps & { topic: ContactTopic }) {
  const { idPrefix, register, errors } = fields;
  return (
    <>
      <TopicDetails {...fields} topic={topic.id} />
      <Field
        id={`${idPrefix}-message`}
        label={topic.messageLabel}
        hint={topic.messageHint}
        error={errors.message?.message}
      >
        {(a11y) => <textarea {...a11y} className={areaClass} {...register("message")} />}
      </Field>
      {topic.id === "automation" && (
        <Field
          id={`${idPrefix}-goal`}
          label={text.goal}
          optional={text.optional}
          error={errors.goal?.message}
        >
          {(a11y) => <textarea {...a11y} className={areaClass} {...register("goal")} />}
        </Field>
      )}
    </>
  );
}
