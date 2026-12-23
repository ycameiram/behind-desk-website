"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useEffect } from "react";

import { ConsentField } from "@/components/sections/shared/inquiry/consent-field";
import { InquirySuccess } from "@/components/sections/shared/inquiry/inquiry-success";
import { PersonFields } from "@/components/sections/shared/inquiry/person-fields";
import { SubmitRow } from "@/components/sections/shared/inquiry/submit-row";
import { TopicCards } from "@/components/sections/shared/inquiry/topic-cards";
import { TopicFields } from "@/components/sections/shared/inquiry/topic-fields";
import type { InquiryMode } from "@/components/sections/shared/inquiry/types";
import { useInquiryForm } from "@/components/sections/shared/inquiry/use-inquiry-form";
import { contactTopics, type ContactTopicId } from "@/content/contact";
import { onBusinessRequest } from "@/lib/consult-prefill";
import { tween } from "@/lib/motion";

type InquiryFormProps = {
  mode?: InquiryMode;
  /** Opens on this topic (deep links such as /contact?topic=eor). */
  initialTopic?: ContactTopicId | null;
};

/** The inquiry form. Its questions follow the topic; nothing typed is lost. */
export function InquiryForm({ mode = "all", initialTopic }: InquiryFormProps) {
  const reduced = useReducedMotion();
  const state = useInquiryForm(mode === "all" ? (initialTopic ?? "talent") : mode);
  const { idPrefix, form, status } = state;
  const { errors } = form.formState;
  const topic = contactTopics[state.topic];
  const fade = reduced ? { duration: 0 } : tween(0.35);
  const fields = { idPrefix, register: form.register, errors };
  const { setValue, clearErrors } = form;

  // "Ask about my business" on the industries desk chooses the type of business.
  useEffect(() => {
    if (mode !== "automation") return;
    return onBusinessRequest((business) => {
      setValue("business", business, { shouldDirty: true });
      clearErrors("business");
    });
  }, [mode, setValue, clearErrors]);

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
            <InquirySuccess careers={topic.id === "careers"} onAgain={state.reset} />
          </m.div>
        ) : (
          <m.form
            key="form"
            noValidate
            onSubmit={state.onSubmit}
            exit={{ opacity: 0 }}
            transition={fade}
            className="relative flex flex-col gap-6"
          >
            {mode === "all" && <TopicCards selected={topic.id} onSelect={state.chooseTopic} />}
            <PersonFields {...fields} careers={topic.id === "careers"} />
            <TopicFields {...fields} topic={topic} />
            <ConsentField
              idPrefix={idPrefix}
              error={errors.consent?.message}
              consent={form.register("consent")}
              website={form.register("website")}
            />
            <SubmitRow
              label={topic.submit}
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
