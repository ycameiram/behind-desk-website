import type { ReactNode } from "react";

import { DrawRule } from "@/components/motion/draw-rule";
import { PopIn } from "@/components/motion/pop-in";

type DeskCardProps = {
  /** Small label above the line, e.g. "In front of the desk". */
  frontLabel: string;
  /** One sentence about what the customer gets. */
  text: string;
  /** What the customer writes. */
  message: string;
  /** e.g. "Illustrative example". */
  note: string;
  /** Label below the line, e.g. "Behind the desk". */
  behindLabel: string;
  /** Who does each piece of work. */
  steps: readonly { who: string; title: string }[];
  /** Optional action in the navy half. */
  action?: ReactNode;
};

/**
 * One situation drawn as the desk: the customer's message above the gold
 * line, and who handles each part of it below, on navy.
 */
export function DeskCard({
  frontLabel,
  text,
  message,
  note,
  behindLabel,
  steps,
  action,
}: DeskCardProps) {
  return (
    <div className="overflow-hidden rounded-card-sm border border-navy bg-white">
      <div className="flex flex-col gap-5 p-5.5 md:flex-row md:items-start md:gap-8 md:p-8">
        <div className="md:flex-1">
          <p className="text-[15px] font-semibold text-gold-text">{frontLabel}</p>
          <p className="mt-2.5 font-serif text-[clamp(1.375rem,2vw,1.75rem)] leading-[1.22] text-navy">
            {text}
          </p>
        </div>
        <div className="md:w-[46%] md:flex-none">
          <PopIn className="rounded-card-sm bg-bubble px-4.5 py-3.5 text-[17px] leading-[1.45] text-navy">
            {message}
          </PopIn>
          <p className="mt-2.5 text-sm text-muted">{note}</p>
        </div>
      </div>
      <div aria-hidden="true" className="h-1.5 bg-gold" />
      <div className="surface-navy p-5.5 text-on-navy-body md:p-8">
        <p className="font-serif text-[22px] text-white">{behindLabel}</p>
        <ol className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title}>
              <span className="block bg-navy-border-strong">
                <DrawRule index={i} className="h-[3px]" />
              </span>
              <p className="mt-3.5 text-[15px] font-semibold text-gold">{step.who}</p>
              <p className="mt-1 text-[17px] leading-[1.35] font-semibold text-white">
                {step.title}
              </p>
            </li>
          ))}
        </ol>
        {action && <div className="mt-7 flex">{action}</div>}
      </div>
    </div>
  );
}
