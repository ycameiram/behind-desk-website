"use client";

import { m } from "motion/react";

import { MESSAGE_HEADING_ID } from "@/components/sections/contact/ids";
import { contactForm } from "@/content/contact";
import { spring } from "@/lib/motion";

/**
 * "Send us a message" + "Step N of 2" and the progress bar. The bar is
 * decorative (the step text carries the information); its fill springs
 * scaleX 0.5 → 1, which MotionConfig makes instant under reduced motion.
 */
export function FormHeader({ step }: { step: 1 | 2 }) {
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2
          id={MESSAGE_HEADING_ID}
          tabIndex={-1}
          className="text-[28px] text-navy focus:outline-none sm:text-[32px]"
        >
          {contactForm.heading}
        </h2>
        <p className="text-sm font-semibold text-muted">
          {contactForm.stepOf.replace("{step}", String(step))}
        </p>
      </div>
      <div aria-hidden="true" className="mt-4 h-1 overflow-hidden rounded-full bg-line-soft">
        <m.div
          className="h-full origin-left rounded-full bg-navy"
          initial={false}
          animate={{ scaleX: step === 1 ? 0.5 : 1 }}
          transition={spring}
        />
      </div>
    </>
  );
}
