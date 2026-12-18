"use client";

import { buttonVariants } from "@/components/ui/button";
import { requestBusiness } from "@/lib/consult-prefill";
import { cn } from "@/lib/utils";

type AskAboutBusinessProps = { label: string; business: string };

/**
 * Goes to the consultation form with this type of business already chosen.
 * Without JavaScript it is a plain link to the form.
 */
export function AskAboutBusiness({ label, business }: AskAboutBusinessProps) {
  return (
    <a
      href="#consult"
      onClick={() => requestBusiness(business)}
      className={cn(buttonVariants({ variant: "gold", size: "lg" }), "max-sm:w-full")}
    >
      {label}
    </a>
  );
}
