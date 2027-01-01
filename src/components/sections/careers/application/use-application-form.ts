"use client";

import { track } from "@vercel/analytics";
import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useForm, type FieldPath, type Resolver } from "react-hook-form";

import { submitApplication, type ApplicationActionResult } from "@/app/careers/actions";
import type {
  ApplicationStatus,
  ApplicationValues,
} from "@/components/sections/careers/application/types";
import { onFieldRequest } from "@/lib/careers/field-request";
import type { ApplicationField, ApplicationSubmission } from "@/lib/careers/schema";
import { APPLICATION_FIELD_ORDER, APPLICATION_STEPS, stepOf } from "@/lib/careers/steps";
import { focusField } from "@/lib/focus-field";
import { DEFAULT_PHONE_COUNTRY } from "@/lib/phone-country";

type ApplicationResolver = Resolver<ApplicationValues, unknown, ApplicationSubmission>;

/** The checks (zod and the phone rules) load when the form comes near the screen. */
export const loadApplicationChecks = () =>
  import("@/components/sections/careers/application/resolver");

/**
 * If the checks cannot be downloaded, the applicant can still go on: the
 * server checks every application again and sends back the same messages.
 */
const resolver: ApplicationResolver = async (values, context, options) => {
  const checks = await loadApplicationChecks().catch(() => null);
  if (!checks) return { values: values as unknown as ApplicationSubmission, errors: {} };
  return checks.applicationResolver(values, context, options);
};

const emptyValues: ApplicationValues = {
  name: "",
  email: "",
  phone: { country: DEFAULT_PHONE_COUNTRY, number: "" },
  position: { key: "", other: "" },
  experience: "",
  resumeUrl: "",
  portfolioUrl: "",
  introUrl: "",
  rate: "",
  startDate: "",
  hours: "",
  availability: "",
  consent: false,
  website: "",
  startedAt: 0,
};

export const LAST_STEP = APPLICATION_STEPS.length - 1;

/**
 * The application's state: react-hook-form with the shared zod schema, the
 * step, the send status and focus moves. Each step is checked before the
 * next; errors then clear as they are corrected. Success is set ONLY from a
 * confirmed server result; on failure everything typed stays.
 */
export function useApplicationForm() {
  const idPrefix = useId();
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<ApplicationStatus>("idle");
  const [preferredField, setPreferredField] = useState<string | null>(null);
  const sendingRef = useRef(false);
  /** After a step change: the field to focus, or "heading". */
  const focusRef = useRef<ApplicationField | "heading" | null>(null);

  const form = useForm<ApplicationValues, unknown, ApplicationSubmission>({
    resolver,
    mode: "onSubmit",
    reValidateMode: "onChange",
    shouldFocusError: false,
    defaultValues: emptyValues,
  });
  const { setValue, subscribe, getFieldState, trigger } = form;

  useEffect(() => setValue("startedAt", Date.now()), [setValue]);
  useEffect(() => onFieldRequest(setPreferredField), []);

  // A field with an error is checked again as it is corrected.
  useEffect(
    () =>
      subscribe({
        formState: { values: true },
        callback: ({ name, type }) => {
          if (type !== "change") return;
          const top = name?.split(".")[0] as ApplicationField | undefined;
          if (top && getFieldState(top).error) void trigger(top);
        },
      }),
    [subscribe, getFieldState, trigger],
  );

  // Move focus when the new step's heading mounts (after the step transition).
  const headingRef = useCallback(
    (node: HTMLHeadingElement | null) => {
      const target = focusRef.current;
      if (!node || !target) return;
      focusRef.current = null;
      if (target === "heading") node.focus();
      else focusField(`${idPrefix}-${target}`);
    },
    [idPrefix],
  );

  function firstError(fields: readonly ApplicationField[]) {
    return fields.find((field) => getFieldState(field).error);
  }

  function showError(field: ApplicationField | undefined) {
    if (!field) return;
    const target = stepOf(field);
    if (target === step) focusField(`${idPrefix}-${field}`);
    else {
      focusRef.current = field;
      setStep(target);
    }
  }

  function goTo(next: number) {
    focusRef.current = "heading";
    setStep(next);
  }

  async function next() {
    const fields = APPLICATION_STEPS[step] as readonly FieldPath<ApplicationValues>[];
    if (await trigger(fields)) goTo(step + 1);
    else showError(firstError(APPLICATION_STEPS[step]));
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
        form.setError(field as ApplicationField, { type: "server", message });
      }
      showError(APPLICATION_FIELD_ORDER.find((field) => result.fieldErrors[field]));
    } else {
      setStatus("error");
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    if (step < LAST_STEP) {
      event.preventDefault();
      void next();
      return;
    }
    return form.handleSubmit(send, () => showError(firstError(APPLICATION_FIELD_ORDER)))(event);
  }

  return {
    idPrefix,
    form,
    step,
    status,
    preferredField,
    headingRef,
    back: () => goTo(step - 1),
    onSubmit,
  };
}
