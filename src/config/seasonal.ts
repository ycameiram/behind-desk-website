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
    // Approved wording from the design (Nav.dc.html). [DATES] is a founder
    // placeholder (docs/design/PLACEHOLDERS.md); fill it and set enabled: true.
    id: "holidays-2026",
    message: "Season's greetings from the BehindDesk Global team. Holiday support hours: [DATES]",
    start: "2026-12-22",
    end: "2027-01-01",
    enabled: false,
  },
];
