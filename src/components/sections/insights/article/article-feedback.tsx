"use client";

import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { track } from "@vercel/analytics";
import { m } from "motion/react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { popVariants } from "@/lib/motion";

type FeedbackCopy = { question: string; yes: string; no: string; thanks: string };

/**
 * "Was this article helpful?": sends one analytics event
 * (`article_feedback` with the slug and the answer) and nothing else is
 * stored; then a thank-you pops in, announced politely.
 */
export function ArticleFeedback({ slug, copy }: { slug: string; copy: FeedbackCopy }) {
  const [answered, setAnswered] = useState(false);

  function answer(helpful: boolean) {
    track("article_feedback", { slug, helpful });
    setAnswered(true);
  }

  return (
    <div className="mt-10 flex min-h-[92px] flex-wrap items-center justify-between gap-3.5 rounded-card bg-paper p-6">
      <div role="status" className="contents">
        {answered && (
          <m.p
            variants={popVariants}
            initial="hidden"
            animate="visible"
            className="m-0 flex items-center gap-2.5 font-semibold text-navy"
          >
            <Icon icon={CheckCircleIcon} weight="duotone" className="text-gold-text" />
            {copy.thanks}
          </m.p>
        )}
      </div>
      {!answered && (
        <>
          <p className="m-0 text-base font-bold text-navy">{copy.question}</p>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => answer(true)}>
              {copy.yes}
            </Button>
            <Button
              variant="secondary"
              className="border-line-chip hover:border-navy"
              onClick={() => answer(false)}
            >
              {copy.no}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
