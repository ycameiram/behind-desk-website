import { missedCallsResult } from "@/content/missed-calls";
import { exactMoney, formatCount } from "@/lib/missed-calls";
import { cn } from "@/lib/utils";

import { CallDots } from "./call-dots";
import type { MissedCalls } from "./use-missed-calls";

/** Past this many characters ("About $460,000,000"), the figure steps down to fit a small phone. */
const LONG_FIGURE = 18;

type ResultProps = Pick<MissedCalls, "entries" | "answer">;

/** The answer on navy, hanging from the desk line: the year, the dots, the sum. */
export function Result({ entries, answer }: ResultProps) {
  const { later, book, currency } = entries;
  const { numbers, sum, year, note, spoken } = answer;
  const { lines } = missedCallsResult;
  const rows = sum &&
    numbers && [
      { term: lines.calls, amount: formatCount(sum.calls) },
      { term: lines.neverReached, amount: formatCount(sum.neverReached) },
      { term: lines.bookings(book), amount: formatCount(sum.bookings) },
      { term: lines.value, amount: exactMoney(numbers.value, currency) },
    ];
  return (
    <section
      aria-labelledby="missed-calls-result"
      className="min-w-0 rounded-card surface-navy p-[clamp(1.5rem,3vw,2.5rem)] text-on-navy-body max-lg:mb-16 lg:mb-24 lg:self-start lg:rounded-t-none"
    >
      <h2
        id="missed-calls-result"
        className="font-sans text-base leading-normal font-semibold tracking-normal"
      >
        {missedCallsResult.heading}
      </h2>
      <p
        className={cn(
          "mt-2 font-serif font-medium tracking-[-0.02em] text-balance text-white",
          year && year.length > LONG_FIGURE
            ? "text-[clamp(1.75rem,1.2rem+2.2vw,3rem)]"
            : "text-[clamp(2.5rem,1.75rem+2.6vw,4rem)]",
          "leading-[1.05]",
        )}
      >
        {year ?? "–"}
      </p>
      <p className="mt-2.5">{note}</p>
      <p role="status" className="sr-only">
        {spoken}
      </p>
      <CallDots later={later} book={book} />
      {rows && (
        <dl className="mt-6.5 border-t border-navy-line text-[15px] leading-normal">
          {rows.map(({ term, amount }) => (
            <div key={term} className="flex justify-between gap-4 border-b border-navy-line py-2.5">
              <dt>{term}</dt>
              <dd className="flex-none font-semibold text-white tabular-nums">{amount}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="mt-4.5 text-sm leading-normal text-on-navy-muted">{missedCallsResult.limits}</p>
    </section>
  );
}
