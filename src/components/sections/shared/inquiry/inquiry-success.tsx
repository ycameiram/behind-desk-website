"use client";

import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { m } from "motion/react";
import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import { CtaLink } from "@/components/ui/cta-link";
import { inquirySuccess as text } from "@/content/contact";
import { popVariants } from "@/lib/motion";

/** Shown only after the server confirmed delivery. Focus moves here. */
export function InquirySuccess({ careers, onAgain }: { careers: boolean; onAgain?: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const copy = careers ? text.careers : text;

  useEffect(() => headingRef.current?.focus(), []);

  return (
    <div role="status">
      <m.span variants={popVariants} initial="hidden" animate="visible" className="block">
        <CheckCircleIcon aria-hidden="true" size={52} weight="duotone" className="text-navy" />
      </m.span>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-4 text-[30px] text-navy focus:outline-none sm:text-[34px]"
      >
        {copy.heading}
      </h2>
      <p className="mt-3 max-w-[520px] text-lg">{copy.text}</p>
      {!careers && onAgain && (
        <div className="mt-8 flex flex-wrap gap-3">
          <CtaLink {...text.call} />
          <Button variant="secondary" size="lg" onClick={onAgain} className="max-sm:w-full">
            {text.again}
          </Button>
        </div>
      )}
    </div>
  );
}
