/**
 * The missed-call sum (docs/design/calculator/PROPOSAL.md). It uses only the
 * visitor's own numbers: no averages, and callers they speak to later are
 * taken off. The currency changes the symbol; nothing is converted.
 */

export const currencySymbols = { AUD: "$", USD: "$", CAD: "$", GBP: "£", PHP: "₱" } as const;

export type Currency = keyof typeof currencySymbols;

export const currencies = Object.keys(currencySymbols) as Currency[];

/** What each typed number may be. The two "out of 10" answers run from 0 to 10. */
export const missedCallLimits = {
  missed: { min: 0, max: 1_000 },
  value: { min: 0, max: 1_000_000 },
  weeks: { min: 1, max: 52 },
} as const;

type OutOfTen = {
  /** Of 10 missed callers, how many the business speaks to later. */
  later: number;
  /** Of 10 callers it speaks to, how many book or buy. */
  book: number;
};

export type MissedCallNumbers = OutOfTen & { missed: number; value: number; weeks: number };

export type MissedCallSum = {
  calls: number;
  neverReached: number;
  bookings: number;
  year: number;
};

export function missedCallSum({
  missed,
  later,
  book,
  value,
  weeks,
}: MissedCallNumbers): MissedCallSum {
  const calls = missed * weeks;
  const neverReached = (calls * (10 - later)) / 10;
  const bookings = (neverReached * book) / 10;
  return { calls, neverReached, bookings, year: bookings * value };
}

/** What happens to every 100 missed calls, for the dots. */
export function outOfHundred({ later, book }: OutOfTen) {
  const booked = (10 - later) * book;
  const reached = later * 10;
  return { booked, notBooked: 100 - reached - booked, reached };
}

/* Digits, or digits grouped in threes, with an optional decimal part. */
const NUMBER = /^(?:\d+|\d{1,3}(?:,\d{3})+)?(?:\.\d*)?$/;

/**
 * Reads a typed number, or null when it isn't one or is out of range. "1,200"
 * and "$60" are fine; "27,50" is refused, because reading it as 2,750 would be
 * a wrong answer that looks right.
 */
export function parseAmount(
  text: string,
  { min, max }: { min: number; max: number },
): number | null {
  const typed = text.trim().replace(/^[$£₱]\s*/, "");
  if (!/\d/.test(typed) || !NUMBER.test(typed)) return null;
  const amount = Number(typed.replaceAll(",", ""));
  return amount >= min && amount <= max ? amount : null;
}

const LOCALE = "en-AU";

/** Two significant figures: the inputs are estimates, so the answer is too. */
export function aboutMoney(amount: number, currency: Currency): string {
  const symbol = currencySymbols[currency];
  if (amount === 0) return `${symbol}0`;
  if (amount < 1) return `Less than ${symbol}1`;
  const rounded = amount < 100 ? Math.round(amount) : Number(amount.toPrecision(2));
  return `About ${symbol}${rounded.toLocaleString(LOCALE)}`;
}

export function exactMoney(amount: number, currency: Currency): string {
  const digits = Number.isInteger(amount) ? 0 : 2;
  const text = amount.toLocaleString(LOCALE, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  return `${currencySymbols[currency]}${text}`;
}

export function formatCount(count: number): string {
  if (count > 0 && count < 0.1) {
    return count.toLocaleString(LOCALE, { maximumSignificantDigits: 1 });
  }
  return count.toLocaleString(LOCALE, { maximumFractionDigits: count < 10 ? 1 : 0 });
}
