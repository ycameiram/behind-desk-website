"use client";

import { useEffect, useRef, type FormEventHandler } from "react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";

import { ConsentField } from "@/components/sections/contact/form/consent-field";
import { ContactFields } from "@/components/sections/contact/form/contact-fields";
import { ErrorSummary } from "@/components/sections/contact/form/error-summary";
import { MessageField } from "@/components/sections/contact/form/message-field";
import { SubmitRow } from "@/components/sections/contact/form/submit-row";
import { FIELD_ORDER, type ContactFormInput } from "@/components/sections/contact/form/types";
import { contactForm, type ContactTopic } from "@/content/contact";

type DetailsStepProps = {
  register: UseFormRegister<ContactFormInput>;
  errors: FieldErrors<ContactFormInput>;
  topic: ContactTopic;
  messageLength: number;
  showSummary: boolean;
  sending: boolean;
  failed: boolean;
  focusOnMount: boolean;
  onSubmit: FormEventHandler<HTMLFormElement>;
  onBack: () => void;
};

/** Step 2: "About: …" with Change, the fields, consent, honeypot, Back/Send. */
export function DetailsStep(props: DetailsStepProps) {
  const { register, errors, topic, focusOnMount } = props;
  const headingRef = useRef<HTMLHeadingElement>(null);
  const text = contactForm.step2;
  const careers = topic.id === "careers";
  const summary = FIELD_ORDER.flatMap((field) => {
    const message = errors[field]?.message;
    return message ? [{ field, message }] : [];
  });

  useEffect(() => {
    if (focusOnMount) headingRef.current?.focus();
  }, [focusOnMount]);

  return (
    <form noValidate onSubmit={props.onSubmit} className="relative mt-7">
      <fieldset className="m-0 flex min-w-0 flex-col gap-[18px] border-0 p-0">
        <legend className="sr-only">
          <h3 ref={headingRef} tabIndex={-1}>
            {text.legend}
          </h3>
        </legend>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-tile bg-paper px-4 py-2">
          <p id="contact-about" className="flex items-center gap-2.5 text-[15px] text-navy">
            <topic.icon aria-hidden="true" size={20} weight="duotone" className="flex-none" />
            <span>
              <span className="text-muted">{text.about}</span> <strong>{topic.label}</strong>
            </span>
          </p>
          <button
            type="button"
            onClick={props.onBack}
            aria-describedby="contact-about"
            className="min-h-11 px-0.5 text-sm font-semibold text-navy underline underline-offset-4 hover:text-gold-text"
          >
            {text.change}
          </button>
        </div>

        {props.showSummary && <ErrorSummary errors={summary} />}

        <ContactFields register={register} errors={errors} careers={careers} />

        <MessageField
          register={register}
          topic={topic}
          length={props.messageLength}
          error={errors.message?.message}
        />

        <ConsentField register={register} errors={errors} />

        <SubmitRow sending={props.sending} failed={props.failed} onBack={props.onBack} />
      </fieldset>
    </form>
  );
}
