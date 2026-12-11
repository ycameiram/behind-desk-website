"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { track } from "@vercel/analytics";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useForm, useWatch, type Resolver } from "react-hook-form";

import { submitContact, type ContactActionResult } from "@/app/contact/actions";
import {
  FIELD_ORDER,
  type ContactFormInput,
  type ContactFormStatus,
} from "@/components/sections/contact/form/types";
import { fieldIds } from "@/components/sections/contact/ids";
import type { ContactTopicId } from "@/content/contact";
import { contactSchema, type ContactSubmission } from "@/lib/contact/schema";

const resolver = zodResolver(contactSchema) as unknown as Resolver<
  ContactFormInput,
  unknown,
  ContactSubmission
>;

const emptyValues = (topic: ContactTopicId | null): ContactFormInput => ({
  topic: topic ?? (undefined as unknown as ContactTopicId),
  name: "",
  email: "",
  company: "",
  country: "",
  profileUrl: "",
  message: "",
  consent: false,
  website: "",
  startedAt: 0,
});

/** Focus the first invalid field in on-screen order. */
function focusFirstError(errors: Partial<Record<string, unknown>>) {
  const first = FIELD_ORDER.find((field) => errors[field]);
  if (first) document.getElementById(fieldIds(first).id)?.focus();
}

/**
 * The contact form's state: react-hook-form with the shared zod schema,
 * the current step and its direction, the send status, and focus moves.
 * Success is set ONLY from a confirmed server result.
 */
export function useContactForm(initialTopic: ContactTopicId | null) {
  const [step, setStep] = useState<1 | 2>(initialTopic ? 2 : 1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [status, setStatus] = useState<ContactFormStatus>("idle");
  const [showSummary, setShowSummary] = useState(false);
  /** False until the visitor changes step: only then does focus move. */
  const [navigated, setNavigated] = useState(false);
  const sendingRef = useRef(false);
  const groupRef = useRef<HTMLDivElement>(null);

  const form = useForm<ContactFormInput, unknown, ContactSubmission>({
    resolver,
    mode: "onTouched",
    // Focus is moved by hand, in on-screen order (focusFirstError).
    shouldFocusError: false,
    defaultValues: emptyValues(initialTopic),
  });
  const { setValue, clearErrors } = form;
  const topicId = useWatch({ control: form.control, name: "topic" });
  const messageLength = useWatch({ control: form.control, name: "message" })?.length ?? 0;

  useEffect(() => setValue("startedAt", Date.now()), [setValue]);
  useEffect(() => {
    if (topicId) clearErrors("topic");
  }, [topicId, clearErrors]);

  function goTo(next: 1 | 2) {
    setNavigated(true);
    setDirection(next === 2 ? 1 : -1);
    setShowSummary(false);
    setStatus("idle");
    setStep(next);
  }

  async function handleContinue() {
    if (await form.trigger("topic")) goTo(2);
    else groupRef.current?.querySelector<HTMLInputElement>("input:checked, input")?.focus();
  }

  function applyServerErrors(
    fieldErrors: Extract<ContactActionResult, { status: "invalid" }>["fieldErrors"],
  ) {
    for (const [field, message] of Object.entries(fieldErrors)) {
      form.setError(field as keyof ContactFormInput, { type: "server", message });
    }
    if (fieldErrors.topic) return goTo(1);
    setShowSummary(true);
    focusFirstError(fieldErrors);
  }

  async function send() {
    if (sendingRef.current) return;
    sendingRef.current = true;
    setStatus("sending");
    setShowSummary(false);
    let result: ContactActionResult;
    try {
      result = await submitContact(form.getValues(), { pageUrl: window.location.href });
    } catch {
      result = { status: "error" };
    }
    sendingRef.current = false;
    if (result.status === "success") {
      track("contact_submit", { topic: form.getValues("topic") });
      setStatus("success");
    } else if (result.status === "invalid") {
      setStatus("idle");
      applyServerErrors(result.fieldErrors);
    } else {
      setStatus("error");
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    return form.handleSubmit(send, (errors) => {
      setShowSummary(true);
      focusFirstError(errors);
    })(event);
  }

  function reset() {
    form.reset({ ...emptyValues(null), startedAt: Date.now() });
    goTo(1);
    setDirection(1);
  }

  return {
    form,
    step,
    direction,
    status,
    showSummary,
    navigated,
    groupRef,
    topicId,
    messageLength,
    goTo,
    handleContinue,
    onSubmit,
    reset,
  };
}
