"use client";

import { Container } from "@/components/layout/Container";
import { controlClass, Field } from "@/components/ui/field";
import { RangeField } from "@/components/ui/range-field";
import { missedCallsForm as copy } from "@/content/missed-calls";
import { currencies, type Currency, currencySymbols } from "@/lib/missed-calls";
import { cn } from "@/lib/utils";

import { Result } from "./result";
import { useMissedCalls } from "./use-missed-calls";

const rowClass = "border-b border-line py-5";

/**
 * The visitor's five numbers beside the answer (above it on phones). The
 * inputs have no `name`, so they can't end up in the address without
 * JavaScript.
 */
export function Calculator() {
  const { entries, change, errors, answer } = useMissedCalls();

  function typed(field: "missed" | "value" | "weeks", inputMode: "numeric" | "decimal") {
    return {
      type: "text",
      inputMode,
      autoComplete: "off",
      value: entries[field],
      onChange: (event: { target: { value: string } }) => change({ [field]: event.target.value }),
      className: cn(controlClass, "w-[150px] min-w-0"),
    } as const;
  }

  return (
    <Container className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.05fr]">
      <form
        noValidate
        onSubmit={(event) => event.preventDefault()}
        className="min-w-0 pt-10 lg:pt-14 lg:pb-24"
      >
        <p className="border-y border-line-sand py-3 text-[15px] font-semibold text-navy">
          {copy.example}
        </p>
        <Field id="missed-calls-missed" {...copy.missed} error={errors.missed} className={rowClass}>
          {(control) => <input {...control} {...typed("missed", "numeric")} />}
        </Field>
        <RangeField
          id="missed-calls-later"
          {...copy.later}
          min={0}
          max={10}
          value={entries.later}
          valueText={copy.outOfTen(entries.later)}
          onChange={(later) => change({ later })}
          className={rowClass}
        />
        <RangeField
          id="missed-calls-book"
          {...copy.book}
          min={0}
          max={10}
          value={entries.book}
          valueText={copy.outOfTen(entries.book)}
          onChange={(book) => change({ book })}
          className={rowClass}
        />
        <Field id="missed-calls-value" {...copy.value} error={errors.value} className={rowClass}>
          {(control) => (
            <div className="flex gap-2.5">
              <select
                aria-label={copy.currency}
                value={entries.currency}
                onChange={(event) => change({ currency: event.target.value as Currency })}
                className={cn(controlClass, "w-28 flex-none")}
              >
                {currencies.map((code) => (
                  <option key={code} value={code}>
                    {code} {currencySymbols[code]}
                  </option>
                ))}
              </select>
              <input {...control} {...typed("value", "decimal")} />
            </div>
          )}
        </Field>
        <Field id="missed-calls-weeks" {...copy.weeks} error={errors.weeks} className={rowClass}>
          {(control) => <input {...control} {...typed("weeks", "numeric")} />}
        </Field>
      </form>
      <Result entries={entries} answer={answer} />
    </Container>
  );
}
