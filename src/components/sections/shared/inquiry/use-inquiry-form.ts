"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { track } from "@vercel/analytics";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useForm, useWatch, type Resolver } from "react-hook-form";

import { submitContact, type ContactActionResult } from "@/app/contact/actions";
import {
  FIELD_ORDER,
  type InquiryStatus,
  type InquiryValues,
} from "@/components/sections/shared/inquiry/types";
import type { ContactTopicId } from "@/content/contact";
import { contactSchema, type ContactSubmission } from "@/lib/contact/schema";
import { enquiryPage } from "@/lib/enquiry-source";

const resolver = zodResolver(contactSchema) as unknown as Resolver<
  InquiryValues,
  unknown,
  ContactSubmission
>;

const emptyValues = (topic: ContactTopicId): InquiryValues => ({
  topic,
  name: "",
  email: "",
  company: "",
  country: "",
  field: "",
  residence: "",
  business: "",
  tools: "",
  goal: "",
  profileUrl: "",
  message: "",
  consent: false,
  website: "",
  startedAt: 0,
});

/**
 * The inquiry form's state: react-hook-form with the shared zod schema, the
 * send status and focus moves. Success is set ONLY from a confirmed server
 * result. Changing topic keeps everything typed.
 */
export function useInquiryForm(initialTopic: ContactTopicId) {
  const idPrefix = useId();
  const [status, setStatus] = useState<InquiryStatus>("idle");
  const sendingRef = useRef(false);

  const form = useForm<InquiryValues, unknown, ContactSubmission>({
    resolver,
    // Check on send, then again as each field is corrected.
    mode: "onSubmit",
    reValidateMode: "onChange",
    // Focus is moved by hand, in on-screen order.
    shouldFocusError: false,
    defaultValues: emptyValues(initialTopic),
  });
  const { setValue, clearErrors } = form;
  const topic = useWatch({ control: form.control, name: "topic" });

  useEffect(() => setValue("startedAt", Date.now()), [setValue]);

  function chooseTopic(next: ContactTopicId) {
    setValue("topic", next);
    clearErrors();
    setStatus("idle");
  }

  function focusFirstError(errors: Partial<Record<string, unknown>>) {
    const first = FIELD_ORDER.find((field) => errors[field]);
    if (first) document.getElementById(`${idPrefix}-${first}`)?.focus();
  }

  async function send() {
    if (sendingRef.current) return;
    sendingRef.current = true;
    setStatus("sending");
    let result: ContactActionResult;
    try {
      result = await submitContact(form.getValues(), { pageUrl: window.location.href });
    } catch {
      result = { status: "error" };
    }
    sendingRef.current = false;
    if (result.status === "success") {
      track("contact_submit", { topic: form.getValues("topic"), page: enquiryPage() });
      setStatus("success");
    } else if (result.status === "invalid") {
      setStatus("idle");
      for (const [field, message] of Object.entries(result.fieldErrors)) {
        form.setError(field as keyof InquiryValues, { type: "server", message });
      }
      focusFirstError(result.fieldErrors);
    } else {
      setStatus("error");
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    return form.handleSubmit(send, focusFirstError)(event);
  }

  function reset() {
    form.reset({ ...emptyValues(form.getValues("topic")), startedAt: Date.now() });
    setStatus("idle");
  }

  return { idPrefix, form, topic, status, chooseTopic, onSubmit, reset };
}
