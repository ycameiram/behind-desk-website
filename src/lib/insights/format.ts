/**
 * Article dates as the boards show them: en-AU, day month-abbreviation year
 * ("11 Dec 2026"). Frontmatter dates are UTC midnight, so format in UTC
 * to keep the calendar day in every time zone.
 */
const formatter = new Intl.DateTimeFormat("en-AU", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatInsightDate(date: Date): string {
  return formatter.format(date);
}

/** `YYYY-MM-DD` for <time dateTime>. */
export function isoDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}
