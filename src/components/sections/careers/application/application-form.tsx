"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";

import { AboutStep } from "@/components/sections/careers/application/about-step";
import { ExperienceStep } from "@/components/sections/careers/application/experience-step";
import { StepNav } from "@/components/sections/careers/application/step-nav";
import { StepProgress } from "@/components/sections/careers/application/step-progress";
import {
  LAST_STEP,
  loadApplicationChecks,
  useApplicationForm,
} from "@/components/sections/careers/application/use-application-form";
import { ConsentField } from "@/components/sections/shared/inquiry/consent-field";
import { InquirySuccess } from "@/components/sections/shared/inquiry/inquiry-success";
import { careersApplication as text } from "@/content/careers";
import { useNearViewport } from "@/lib/hooks/use-near-viewport";
import { tween } from "@/lib/motion";

const loadAvailabilityStep = () =>
  import("@/components/sections/careers/application/availability-step").then(
    (module) => module.AvailabilityStep,
  );
const preloadChecks = () => void loadApplicationChecks().catch(() => undefined);

/** Step 3 holds the date picker: its code loads once the applicant reaches step 2. */
const AvailabilityStep = dynamic(loadAvailabilityStep, { ssr: false });

/**
 * The careers application, in three short steps. Applicants paste links for
 * their files; the server saves a row in the Applications sheet and emails
 * the team.
 */
export function ApplicationForm() {
  const reduced = useReducedMotion();
  const { idPrefix, form, step, status, preferredField, headingRef, back, onSubmit } =
    useApplicationForm();
  const { errors } = form.formState;
  const fade = reduced ? { duration: 0 } : tween(0.3);
  const fields = { idPrefix, register: form.register, control: form.control, errors };
  const shift = reduced ? 0 : 16;
  const cardRef = useRef<HTMLDivElement>(null);
  useNearViewport(cardRef, preloadChecks);

  useEffect(() => {
    if (step >= 1) void loadAvailabilityStep();
  }, [step]);

  return (
    <div
      ref={cardRef}
      className="border border-t-6 border-line-warm border-t-gold bg-white p-5.5 sm:p-10"
    >
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <m.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={fade}
          >
            <InquirySuccess careers />
          </m.div>
        ) : (
          <m.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            exit={{ opacity: 0 }}
            transition={fade}
            className="relative flex flex-col gap-7"
          >
            <StepProgress step={step} />
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={step}
                initial={{ opacity: 0, x: shift }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -shift }}
                transition={fade}
                className="flex flex-col gap-5.5"
              >
                <h3
                  ref={headingRef}
                  tabIndex={-1}
                  className="text-[26px] leading-tight text-navy focus:outline-none"
                >
                  {text.steps.titles[step]}
                </h3>
                {step === 0 && <AboutStep {...fields} preferredField={preferredField} />}
                {step === 1 && <ExperienceStep {...fields} />}
                {step === 2 && (
                  <>
                    <AvailabilityStep {...fields} />
                    <ConsentField
                      idPrefix={idPrefix}
                      error={errors.consent?.message}
                      consent={form.register("consent")}
                      website={form.register("website")}
                    />
                  </>
                )}
              </m.div>
            </AnimatePresence>
            <StepNav
              first={step === 0}
              last={step === LAST_STEP}
              onBack={back}
              sending={status === "sending"}
              failed={status === "error"}
              errorCount={Object.keys(errors).length}
            />
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
