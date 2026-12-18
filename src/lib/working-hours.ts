/**
 * Working hours in several places, laid over one day in Manila (the home
 * page chart). Offsets come from the browser's time zone data, so daylight
 * saving is always right.
 */
const HOUR = 3_600_000;
const START = 9;
const LENGTH = 8;
export const BASE_ZONE = "Asia/Manila";

/** Hours ahead of UTC for a time zone at a moment. */
export function zoneOffset(zone: string, now: number): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  const local = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"));
  return (local - Math.floor(now / 60_000) * 60_000) / HOUR;
}

const wrap = (hour: number) => ((hour % 24) + 24) % 24;

/** One or two blocks (it may run past midnight), as fractions of the day. */
export type Block = { start: number; width: number };

/** 9 am to 5 pm in `zone`, on Manila's clock. */
export function workingBlocks(zone: string, now: number): Block[] {
  const start = wrap(START + zoneOffset(BASE_ZONE, now) - zoneOffset(zone, now));
  const end = start + LENGTH;
  if (end <= 24) return [{ start: start / 24, width: LENGTH / 24 }];
  return [
    { start: start / 24, width: (24 - start) / 24 },
    { start: 0, width: (end - 24) / 24 },
  ];
}

/** Where "now" sits on Manila's day, 0 to 1. */
export function dayPosition(now: number): number {
  return wrap(now / HOUR + zoneOffset(BASE_ZONE, now)) / 24;
}

export function localTime(zone: string, now: number): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(now);
}
