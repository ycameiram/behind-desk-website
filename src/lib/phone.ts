/**
 * Phone numbers for forms: the country list for the country-code picker and
 * validation per country, from libphonenumber-js (bundled metadata, no
 * outside calls). Country names are fixed at build time
 * (scripts/generate-phone-countries.mjs) so the server and browser agree.
 */
import {
  getCountries,
  getCountryCallingCode,
  isSupportedCountry,
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js/min";

import { phoneCountryNames } from "@/lib/phone-countries";

export type { CountryCode };

export type PhoneCountry = { code: CountryCode; name: string; callingCode: string };

/** Most applicants are in the Philippines. */
export const DEFAULT_PHONE_COUNTRY: CountryCode = "PH";

const codes = new Set<string>(getCountries());

export function isPhoneCountry(code: unknown): code is CountryCode {
  return typeof code === "string" && codes.has(code);
}

let cached: readonly PhoneCountry[] | null = null;

/** Every country with a calling code, sorted by English name. */
export function phoneCountries(): readonly PhoneCountry[] {
  cached ??= phoneCountryNames.flatMap(([code, name]) =>
    isSupportedCountry(code) ? [{ code, name, callingCode: getCountryCallingCode(code) }] : [],
  );
  return cached;
}

/** The public path of a country's flag (copied by scripts/copy-flags.mjs). */
export function flagSrc(code: CountryCode): string {
  return `/flags/${code}.svg`;
}

/**
 * The number in international format ("+63 917 123 4567") when it is a valid
 * number for that country, otherwise null. A number typed with its own
 * "+code" is read as international.
 */
export function formatPhone(country: string, number: string): string | null {
  if (!isPhoneCountry(country)) return null;
  const parsed = parsePhoneNumberFromString(number.trim(), country);
  return parsed?.isValid() ? parsed.formatInternational() : null;
}
