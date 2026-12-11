"use client";

import { m } from "motion/react";
import { useEffect, useRef, type RefObject } from "react";
import type { UseFormRegister } from "react-hook-form";

import { FieldError } from "@/components/sections/contact/form/field";
import type { ContactFormInput } from "@/components/sections/contact/form/types";
import { fieldIds } from "@/components/sections/contact/ids";
import { Button } from "@/components/ui/button";
import { contactForm, contactTopics, type ContactTopicId } from "@/content/contact";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

type TopicStepProps = {
  register: UseFormRegister<ContactFormInput>;
  selected: ContactTopicId | undefined;
  error?: string;
  onContinue: () => void;
  /** Move focus to the legend once mounted (after Back/Change/reset). */
  focusOnMount: boolean;
  groupRef: RefObject<HTMLDivElement | null>;
};

/**
 * Step 1: a real fieldset of native radios, visually hidden inside label
 * cards (whole card clickable, arrow keys move between options).
 * "Continue" is never disabled: with nothing chosen it shows the error.
 */
export function TopicStep({
  register,
  selected,
  error,
  onContinue,
  focusOnMount,
  groupRef,
}: TopicStepProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { errorId } = fieldIds("topic");
  const text = contactForm.step1;

  useEffect(() => {
    if (focusOnMount) headingRef.current?.focus();
  }, [focusOnMount]);

  return (
    <>
      <fieldset
        aria-describedby={error ? errorId : undefined}
        className="m-0 mt-7 min-w-0 border-0 p-0"
      >
        <legend className="p-0">
          <h3
            ref={headingRef}
            tabIndex={-1}
            className="font-sans text-[19px] leading-[1.4] font-bold text-navy focus:outline-none"
          >
            {text.legend}
          </h3>
        </legend>
        <p className="mt-1.5 mb-[18px] text-[15px] text-muted">{text.sub}</p>
        <div ref={groupRef} className="flex flex-col gap-2.5">
          {contactTopics.map((topic) => {
            const on = selected === topic.id;
            const Glyph = topic.icon;
            return (
              <label
                key={topic.id}
                className={cn(
                  "flex min-h-16 cursor-pointer items-center gap-4 rounded-card-sm border-[1.5px] px-4 py-4 transition-[border-color,background-color,box-shadow] duration-200 motion-reduce:transition-none sm:px-[18px]",
                  "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus-ring)",
                  on
                    ? "border-navy bg-paper shadow-option-selected"
                    : "border-line bg-white hover:border-line-chip",
                )}
              >
                <input type="radio" value={topic.id} className="sr-only" {...register("topic")} />
                <span
                  className={cn(
                    "flex size-11 flex-none items-center justify-center rounded-tile transition-colors duration-200 motion-reduce:transition-none",
                    on ? "bg-navy text-gold" : "bg-gold-tint text-navy",
                  )}
                >
                  <Glyph aria-hidden="true" size={22} weight="duotone" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-bold text-navy">{topic.label}</span>
                  <span className="mt-0.5 block text-sm leading-[1.5] text-muted">
                    {topic.hint}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-[22px] flex-none items-center justify-center rounded-full border-2",
                    on ? "border-navy" : "border-line-draft",
                  )}
                >
                  <m.span
                    className="size-2.5 rounded-full bg-navy"
                    initial={false}
                    animate={{ scale: on ? 1 : 0 }}
                    transition={spring}
                  />
                </span>
              </label>
            );
          })}
        </div>
        <FieldError id={errorId} message={error} alert />
      </fieldset>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3.5">
        <p className="text-sm text-muted">{selected ? text.hintChosen : text.hintEmpty}</p>
        <Button
          type="button"
          size="lg"
          onClick={onContinue}
          className="group/arrow w-full font-bold sm:w-auto"
        >
          {text.continue}
          <span aria-hidden="true" className="arrow-nudge-target">
            →
          </span>
        </Button>
      </div>
    </>
  );
}
