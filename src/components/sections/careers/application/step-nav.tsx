"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";

import { SubmitRow } from "@/components/sections/shared/inquiry/submit-row";
import { Button } from "@/components/ui/button";
import { careersApplication as text } from "@/content/careers";

type StepNavProps = {
  last: boolean;
  first: boolean;
  onBack: () => void;
  sending: boolean;
  failed: boolean;
  errorCount: number;
};

/** Back and Continue, or on the last step Back and Send. */
export function StepNav({ last, first, onBack, sending, failed, errorCount }: StepNavProps) {
  const back = !first && (
    <Button type="button" variant="secondary" size="lg" onClick={onBack} className="max-sm:w-full">
      <ArrowLeftIcon aria-hidden="true" size={18} weight="bold" />
      {text.steps.back}
    </Button>
  );

  if (last) {
    return (
      <div className="flex flex-col gap-4">
        <SubmitRow label={text.submit} sending={sending} failed={failed} errorCount={errorCount} />
        {back && <div className="flex">{back}</div>}
      </div>
    );
  }

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
      {back || <span />}
      <Button type="submit" size="lg" className="max-sm:w-full">
        {text.steps.next}
        <ArrowRightIcon aria-hidden="true" size={18} weight="bold" />
      </Button>
    </div>
  );
}
