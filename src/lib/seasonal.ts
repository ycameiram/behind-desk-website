import { seasonalMessages, type SeasonalMessage } from "@/config/seasonal";

/** Asia/Manila is a fixed UTC+08:00 offset (no daylight saving). */
const MANILA_OFFSET = "+08:00";

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;
const DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;

/**
 * Parse a Manila wall-clock string into an absolute instant.
 * Date-only values resolve to the start of the day, or the end of the day
 * when `endOfDay` is set.
 */
export function parseManilaDate(value: string, endOfDay = false): Date {
  let iso: string;
  if (DATE_ONLY.test(value)) {
    iso = `${value}T${endOfDay ? "23:59:59.999" : "00:00:00.000"}${MANILA_OFFSET}`;
  } else if (DATE_TIME.test(value)) {
    iso = `${value}:00.000${MANILA_OFFSET}`;
  } else {
    throw new Error(`Invalid seasonal date "${value}". Use YYYY-MM-DD or YYYY-MM-DDTHH:mm.`);
  }
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) throw new Error(`Invalid seasonal date "${value}".`);
  return date;
}

export function isSeasonalActive(entry: SeasonalMessage, now: Date): boolean {
  if (!entry.enabled) return false;
  const start = parseManilaDate(entry.start);
  const end = parseManilaDate(entry.end, true);
  const t = now.getTime();
  return t >= start.getTime() && t <= end.getTime();
}

/** First enabled message whose Manila start/end window contains `now`. */
export function getActiveSeasonalMessage(
  now: Date = new Date(),
  messages: SeasonalMessage[] = seasonalMessages,
): SeasonalMessage | null {
  return messages.find((m) => isSeasonalActive(m, now)) ?? null;
}
