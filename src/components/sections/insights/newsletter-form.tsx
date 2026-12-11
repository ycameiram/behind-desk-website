"use client";

import { CheckCircleIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { m } from "motion/react";
import Link from "next/link";
import { type FormEvent, useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { popVariants } from "@/lib/motion";

export type NewsletterFormCopy = {
  eyebrow: string;
  heading: string;
  text: string;
  emailLabel: string;
  placeholder: string;
  submit: string;
  submitting: string;
  consent: { before: string; link: string; after: string };
  /** Shown in development only (bracketed placeholder). */
  providerNote?: string;
  success: { heading: string; text: string };
  error: string;
};

type Status = "idle" | "loading" | "success" | "error";

/**
 * Insights.dc.html newsletter card. Posts { email } to the configured
 * endpoint: success only on a 2xx reply, the error state otherwise (or when
 * no endpoint is set). It never fakes a success.
 */
export function NewsletterForm({ copy, endpoint }: { copy: NewsletterFormCopy; endpoint: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const emailId = useId();
  const errorId = useId();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    setStatus("loading");
    try {
      if (!endpoint) throw new Error("No newsletter endpoint configured");
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(response.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section aria-labelledby="newsletter-heading" className="container-site py-20 md:py-24">
      <div className="flex flex-wrap items-center justify-between gap-8 rounded-[20px] bg-navy p-7 text-white [--focus-ring:var(--color-gold)] md:p-12">
        <div className="min-w-0 flex-[1_1_420px]">
          <p className="m-0 flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-gold uppercase">
            <Icon icon={EnvelopeSimpleIcon} weight="duotone" />
            {copy.eyebrow}
          </p>
          <h2
            id="newsletter-heading"
            className="mt-3.5 mb-0 text-[30px] leading-[1.12] text-white md:text-[36px]"
          >
            {copy.heading}
          </h2>
          <p className="mt-3 mb-0 text-base leading-[1.6] text-on-navy-body">{copy.text}</p>
        </div>
        {status === "success" ? (
          <m.div
            role="status"
            variants={popVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-[1_1_420px] items-center gap-3.5 rounded-tile border border-gold bg-navy-raised px-5 py-[18px]"
          >
            <Icon icon={CheckCircleIcon} size="lg" weight="duotone" className="text-gold" />
            <div>
              <p className="m-0 font-bold">{copy.success.heading}</p>
              <p className="m-0 text-sm text-on-navy-body">{copy.success.text}</p>
            </div>
          </m.div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="flex min-w-0 flex-[1_1_420px] flex-wrap gap-2.5"
            noValidate={false}
          >
            <label htmlFor={emailId} className="sr-only">
              {copy.emailLabel}
            </label>
            <input
              id={emailId}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={copy.placeholder}
              aria-describedby={status === "error" ? errorId : undefined}
              aria-invalid={status === "error" || undefined}
              className="min-h-[52px] min-w-0 flex-[1_1_240px] rounded-button border border-navy-border-strong bg-navy-raised px-4 text-base text-white placeholder:text-on-navy-dim"
            />
            <Button
              type="submit"
              variant="gold"
              size="lg"
              disabled={status === "loading"}
              aria-busy={status === "loading"}
            >
              {status === "loading" ? copy.submitting : copy.submit}
            </Button>
            <p role="alert" id={errorId} className="m-0 basis-full text-sm text-gold empty:hidden">
              {status === "error" ? copy.error : ""}
            </p>
            <p className="m-0 basis-full text-xs text-on-navy-dim">
              {copy.consent.before}{" "}
              <Link href="/privacy" className="text-on-navy-body underline underline-offset-2">
                {copy.consent.link}
              </Link>
              {copy.consent.after}
              {copy.providerNote ? ` ${copy.providerNote}` : null}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
