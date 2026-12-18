"use client";

import { useState, type ReactNode } from "react";

import { TransitionPanel } from "@/components/motion/transition-panel";
import { controlClass } from "@/components/ui/field";
import { useShowPanel } from "@/lib/hooks/use-show-panel";

type CountryCheckProps = {
  intro: ReactNode;
  label: string;
  prompt: string;
  options: readonly string[];
  /** The country our team is based in. */
  home: string;
  /** [nothing chosen, home, any other country] */
  panels: readonly [ReactNode, ...ReactNode[]];
};

/** The select, and the answer beside it (below it on phones). */
export function CountryCheck({ intro, label, prompt, options, home, panels }: CountryCheckProps) {
  const [country, setCountry] = useState("");
  const { ref, show } = useShowPanel<HTMLDivElement>();
  const active = !country ? 0 : country === home ? 1 : 2;

  return (
    <div className="flex flex-col gap-10 lg:flex-row lg:gap-20">
      <div className="lg:flex-1">
        {intro}
        <div className="mt-7 max-w-[420px]">
          <label
            htmlFor="eor-country"
            className="mb-[7px] block text-[15px] font-semibold text-navy"
          >
            {label}
          </label>
          <select
            id="eor-country"
            value={country}
            onChange={(event) => {
              setCountry(event.target.value);
              show();
            }}
            className={controlClass}
          >
            <option value="">{prompt}</option>
            {options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>
      <div
        ref={ref}
        aria-live="polite"
        className="min-h-[290px] scroll-mt-20 scroll-mb-6 overflow-hidden border-t-6 border-gold bg-white p-6 sm:p-8 lg:flex-1 lg:p-11"
      >
        <TransitionPanel axis="x" panels={panels} activeIndex={active} />
      </div>
    </div>
  );
}
