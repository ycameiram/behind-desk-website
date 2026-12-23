"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";

import { AboutFields } from "@/components/sections/careers/application/about-fields";
import { useApplicationForm } from "@/components/sections/careers/application/use-application-form";
import { WorkFields } from "@/components/sections/careers/application/work-fields";
import { ConsentField } from "@/components/sections/shared/inquiry/consent-field";
import { InquirySuccess } from "@/components/sections/shared/inquiry/inquiry-success";
import { SubmitRow } from "@/components/sections/shared/inquiry/submit-row";
import { careersApplication as text } from "@/content/careers";
import { tween } from "@/lib/motion";

/**
 * The careers application. Applicants paste links for their files; the
 * server saves a row in the Applications sheet and emails the team.
 */
export function ApplicationForm() {
  const reduced = useReducedMotion();
  const { idPrefix, form, status, onSubmit } = useApplicationForm();
  const { errors } = form.formState;
  const fade = reduced ? { duration: 0 } : tween(0.35);
  const fields = { idPrefix, register: form.register, errors };

  return (
    <div className="border border-t-6 border-line-warm border-t-gold bg-white p-5.5 sm:p-10">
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
            className="relative flex flex-col gap-6"
          >
            <AboutFields {...fields} />
            <WorkFields {...fields} />
            <ConsentField
              idPrefix={idPrefix}
              error={errors.consent?.message}
              consent={form.register("consent")}
              website={form.register("website")}
            />
            <SubmitRow
              label={text.submit}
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
