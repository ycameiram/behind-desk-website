import { CheckIcon } from "@phosphor-icons/react/dist/ssr";

import { careersApplication } from "@/content/careers";
import { cn } from "@/lib/utils";

const text = careersApplication.steps;

/** Where the applicant is: "Step 2 of 3" and the three step names. */
export function StepProgress({ step }: { step: number }) {
  const total = text.titles.length;
  return (
    <div>
      <p className="text-sm font-semibold tracking-wide text-gold-text uppercase">
        {text.counter(step + 1, total)}
      </p>
      <ol aria-label={text.label} className="mt-3 grid grid-cols-3 gap-2">
        {text.titles.map((title, index) => {
          const done = index < step;
          const current = index === step;
          return (
            <li key={title} aria-current={current ? "step" : undefined} className="min-w-0">
              <span
                aria-hidden="true"
                className={cn("block h-1 rounded-full", index <= step ? "bg-navy" : "bg-line")}
              />
              <span
                className={cn(
                  "mt-2 flex items-center gap-1.5 text-sm leading-tight",
                  current ? "font-semibold text-navy" : "text-muted",
                  "max-sm:sr-only",
                )}
              >
                {done && (
                  <CheckIcon aria-hidden="true" size={14} weight="bold" className="flex-none" />
                )}
                {title}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
