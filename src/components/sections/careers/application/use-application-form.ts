"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { track } from "@vercel/analytics";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useForm, type Resolver } from "react-hook-form";

import { submitApplication, type ApplicationActionResult } from "@/app/careers/actions";
import type {
  ApplicationStatus,
  ApplicationValues,
} from "@/components/sections/careers/application/types";
import {
  APPLICATION_FIELD_ORDER,
  applicationSchema,
  type ApplicationSubmission,
} from "@/lib/careers/schema";

const resolver = zodResolver(applicationSchema) as unknown as Resolver<
  ApplicationValues,
  unknown,
  ApplicationSubmission
>;

const emptyValues: ApplicationValues = {
  name: "",
  email: "",
  phone: "",
  position: "",
  experience: "",
  resumeUrl: "",
  portfolioUrl: "",
  rate: "",
  startDate: "",
  hours: "",
  availability: "",
  introUrl: "",
  consent: false,
  website: "",
  startedAt: 0,
};

/**
 * The application form's state: react-hook-form with the shared zod schema,
 * the send status and focus moves. Success is set ONLY from a confirmed
 * server result; on failure everything typed stays.
 */
export function useApplicationForm() {
  const idPrefix = useId();
  const [status, setStatus] = useState<ApplicationStatus>("idle");
  const sendingRef = useRef(false);

  const form = useForm<ApplicationValues, unknown, ApplicationSubmission>({
    resolver,
    mode: "onSubmit",
    reValidateMode: "onChange",
    shouldFocusError: false,
    defaultValues: emptyValues,
  });
  const { setValue } = form;

  useEffect(() => setValue("startedAt", Date.now()), [setValue]);

  function focusFirstError(errors: Partial<Record<string, unknown>>) {
    const first = APPLICATION_FIELD_ORDER.find((field) => errors[field]);
    if (first) document.getElementById(`${idPrefix}-${first}`)?.focus();
  }

  async function send() {
    if (sendingRef.current) return;
    sendingRef.current = true;
    setStatus("sending");
    let result: ApplicationActionResult;
    try {
      result = await submitApplication(form.getValues(), { pageUrl: window.location.href });
    } catch {
      result = { status: "error" };
    }
    sendingRef.current = false;
    if (result.status === "success") {
      track("careers_apply");
      setStatus("success");
    } else if (result.status === "invalid") {
      setStatus("idle");
      for (const [field, message] of Object.entries(result.fieldErrors)) {
        form.setError(field as keyof ApplicationValues, { type: "server", message });
      }
      focusFirstError(result.fieldErrors);
    } else {
      setStatus("error");
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    return form.handleSubmit(send, focusFirstError)(event);
  }

  return { idPrefix, form, status, onSubmit };
}
