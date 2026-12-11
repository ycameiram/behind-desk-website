"use client";

import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { m, useReducedMotion, type Variants } from "motion/react";
import { useEffect, useRef } from "react";

import { CallLink } from "@/components/sections/contact/call-link";
import { MESSAGE_HEADING_ID } from "@/components/sections/contact/ids";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { contactPaths, contactPlaceholderValues, contactSuccess } from "@/content/contact";
import { popVariants } from "@/lib/motion";
import { fillPlaceholders } from "@/lib/placeholders";

const dev = process.env.NODE_ENV !== "production";

const instantPop: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0 } },
};

/**
 * Shown only after the server confirmed delivery. Focus moves to the
 * heading; "We've sent a copy" only once GHL really sends one.
 */
export function FormSuccess({ onReset }: { onReset: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  const reply = fillPlaceholders(contactSuccess.reply, contactPlaceholderValues, dev);
  const text = [siteConfig.contact.sendsCopyToSender ? contactSuccess.copySent : null, reply]
    .filter(Boolean)
    .join(" ");

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div role="status" className="flex flex-col items-start gap-4 py-2">
      <m.span
        variants={reduced ? instantPop : popVariants}
        initial="hidden"
        animate="visible"
        className="flex size-16 items-center justify-center rounded-full bg-gold-tint text-navy"
      >
        <CheckIcon aria-hidden="true" size={30} weight="bold" />
      </m.span>
      <h2
        id={MESSAGE_HEADING_ID}
        ref={headingRef}
        tabIndex={-1}
        className="text-[30px] text-navy focus:outline-none sm:text-[34px]"
      >
        {contactSuccess.heading}
      </h2>
      {text && <p className="max-w-[560px] text-[17px] leading-[1.6] text-body">{text}</p>}
      <div className="flex w-full flex-wrap items-center justify-between gap-3 rounded-card-sm bg-paper p-5">
        <p className="text-[15px] font-semibold text-navy">{contactSuccess.talk}</p>
        <CallLink
          href={siteConfig.calendlyUrl}
          event="contact_call_click"
          className={buttonVariants({ size: "default", className: "w-full sm:w-auto" })}
        >
          {contactSuccess.talkCta}
          <span className="sr-only"> {contactPaths.call.newTab}</span>
        </CallLink>
      </div>
      <button
        type="button"
        onClick={onReset}
        className="min-h-11 text-[15px] font-semibold text-navy underline underline-offset-4 hover:text-gold-text"
      >
        {contactSuccess.again}
      </button>
    </div>
  );
}
