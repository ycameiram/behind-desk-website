import { track } from "@vercel/analytics";
import { useEffect, useRef, useState } from "react";

import { missedCallsForm, missedCallsResult } from "@/content/missed-calls";
import {
  aboutMoney,
  type Currency,
  missedCallLimits,
  missedCallSum,
  parseAmount,
} from "@/lib/missed-calls";

type Entries = {
  missed: string;
  later: number;
  book: number;
  value: string;
  weeks: string;
  currency: Currency;
};

/** Long enough that a screen reader hears one answer, not one per key press. */
const SETTLE_MS = 700;

/**
 * The visitor's entries and the answer. Everything stays in the browser: the
 * only thing counted is that someone got an answer from an entry of their own,
 * once per visit, without the numbers.
 */
export function useMissedCalls() {
  const [entries, setEntries] = useState<Entries>(missedCallsForm.start);
  const [touched, setTouched] = useState(false);
  const [spoken, setSpoken] = useState("");
  const counted = useRef(false);

  const missed = parseAmount(entries.missed, missedCallLimits.missed);
  const value = parseAmount(entries.value, missedCallLimits.value);
  const weeks = parseAmount(entries.weeks, missedCallLimits.weeks);
  const { later, book, currency } = entries;

  const numbers =
    missed === null || value === null || weeks === null
      ? null
      : { missed, later, book, value, weeks };
  const sum = numbers && missedCallSum(numbers);

  const year = sum && aboutMoney(sum.year, currency);
  const note = !sum
    ? missedCallsResult.incomplete
    : sum.year === 0
      ? missedCallsResult.none
      : missedCallsResult.month(aboutMoney(sum.year / 12, currency));
  const message = year ? missedCallsResult.spoken(year, note) : note;
  const answered = sum !== null;

  useEffect(() => {
    if (!touched) return;
    const timer = setTimeout(() => {
      setSpoken(message);
      if (answered && !counted.current) {
        counted.current = true;
        track("missed_calls_answer");
      }
    }, SETTLE_MS);
    return () => clearTimeout(timer);
  }, [touched, message, answered]);

  function change(next: Partial<Entries>) {
    setEntries((current) => ({ ...current, ...next }));
    setTouched(true);
  }

  return {
    entries,
    change,
    errors: {
      missed: missed === null ? missedCallsForm.missed.error : undefined,
      value: value === null ? missedCallsForm.value.error : undefined,
      weeks: weeks === null ? missedCallsForm.weeks.error : undefined,
    },
    answer: { numbers, sum, year, note, spoken },
  };
}

export type MissedCalls = ReturnType<typeof useMissedCalls>;
