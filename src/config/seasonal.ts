/**
 * Seasonal banner messages.
 *
 * `start` and `end` are wall-clock dates/times in the Asia/Manila timezone
 * (UTC+08:00, no DST), written as "YYYY-MM-DD" or "YYYY-MM-DDTHH:mm".
 * A date-only `start` begins at 00:00 Manila; a date-only `end` runs to the
 * end of that day in Manila. A message shows only while enabled and between
 * start and end. The first active entry wins.
 */

export const SEASONAL_TIMEZONE = "Asia/Manila";

export type SeasonalMessage = {
  id: string;
  message: string;
  start: string;
  end: string;
  enabled: boolean;
  href?: string;
};

export const seasonalMessages: SeasonalMessage[] = [
  {
    id: "holidays-2026",
    message: "Our team is taking a short holiday break. Replies may be slower until 2 January.",
    start: "2026-12-22",
    end: "2027-01-01",
    enabled: false,
  },
];
