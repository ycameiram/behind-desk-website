"use client";

import { AnimatePresence, m, useReducedMotion, type Variants } from "motion/react";

import { DetailsStep } from "@/components/sections/contact/form/details-step";
import { FormHeader } from "@/components/sections/contact/form/form-header";
import { FormSuccess } from "@/components/sections/contact/form/form-success";
import { TopicStep } from "@/components/sections/contact/form/topic-step";
import { useContactForm } from "@/components/sections/contact/form/use-contact-form";
import { getContactTopic, type ContactTopicId } from "@/content/contact";
import { tween } from "@/lib/motion";

/** Out 16px to the left, in from 16px right; Back reverses (custom = direction). */
const stepVariants: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: 16 * direction }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: -16 * direction }),
};

/**
 * The form card: header and progress, the two steps sliding between each
 * other, and the success view cross-fading in. Instant under reduced motion.
 */
export function ContactForm({ initialTopic }: { initialTopic: ContactTopicId | null }) {
  const reduced = useReducedMotion();
  const state = useContactForm(initialTopic);
  const { form, step, direction, status, topicId, navigated } = state;
  const fade = reduced ? { duration: 0 } : tween(0.35);

  return (
    <div className="rounded-[20px] border border-line bg-white p-5 shadow-form sm:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <m.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
            <FormSuccess onReset={state.reset} />
          </m.div>
        ) : (
          <m.div key="form" exit={{ opacity: 0 }} transition={fade}>
            <FormHeader step={step} />
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <m.div
                key={step}
                custom={direction}
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={fade}
              >
                {step === 1 || !topicId ? (
                  <TopicStep
                    register={form.register}
                    selected={topicId}
                    error={form.formState.errors.topic?.message}
                    onContinue={state.handleContinue}
                    focusOnMount={navigated}
                    groupRef={state.groupRef}
                  />
                ) : (
                  <DetailsStep
                    register={form.register}
                    errors={form.formState.errors}
                    topic={getContactTopic(topicId)}
                    messageLength={state.messageLength}
                    showSummary={state.showSummary}
                    sending={status === "sending"}
                    failed={status === "error"}
                    focusOnMount={navigated}
                    onSubmit={state.onSubmit}
                    onBack={() => state.goTo(1)}
                  />
                )}
              </m.div>
            </AnimatePresence>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
