"use client";

import { SparkleIcon } from "@phosphor-icons/react/dist/ssr";
import type { UseFormRegister } from "react-hook-form";

import { controlClass, FieldError } from "@/components/sections/contact/form/field";
import type { ContactFormInput } from "@/components/sections/contact/form/types";
import { fieldIds } from "@/components/sections/contact/ids";
import { Icon } from "@/components/ui/icon";
import { contactForm, type ContactTopic } from "@/content/contact";
import { MESSAGE_MAX } from "@/lib/contact/schema";
import { cn } from "@/lib/utils";

/** Screen readers hear the count only in the last 200 characters. */
const ANNOUNCE_FROM = MESSAGE_MAX - 200;

type MessageFieldProps = {
  register: UseFormRegister<ContactFormInput>;
  topic: ContactTopic;
  length: number;
  error?: string;
};

/**
 * The message: label, placeholder and tip follow the topic. Grows with its
 * content from 5 rows (CSS field-sizing; elsewhere it stays resizable).
 */
export function MessageField({ register, topic, length, error }: MessageFieldProps) {
  const { id, errorId } = fieldIds("message");
  const tipId = `${id}-tip`;
  const count = contactForm.step2.counter.replace("{count}", String(length));

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">
        {topic.messageLabel}
      </label>
      <textarea
        id={id}
        rows={5}
        placeholder={topic.placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${tipId} ${errorId}` : tipId}
        className={cn(
          controlClass,
          "field-sizing-content max-h-[28rem] min-h-[140px] resize-y leading-[1.55]",
        )}
        {...register("message")}
      />
      <div className="mt-2 flex items-start justify-between gap-4">
        <p id={tipId} className="flex gap-2 text-sm leading-[1.5] text-muted">
          <Icon
            icon={SparkleIcon}
            size="sm"
            weight="duotone"
            className="mt-0.5 flex-none text-navy"
          />
          {topic.tip}
        </p>
        <p
          aria-hidden="true"
          className={cn(
            "flex-none text-sm tabular-nums",
            length > MESSAGE_MAX ? "font-semibold text-error" : "text-muted",
          )}
        >
          {count}
        </p>
      </div>
      <p className="sr-only" aria-live="polite">
        {length >= ANNOUNCE_FROM ? count : ""}
      </p>
      <FieldError id={errorId} message={error} />
    </div>
  );
}
