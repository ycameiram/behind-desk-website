/**
 * The country-code picker's data: names, calling codes and flags, fixed at
 * build time (scripts/generate-phone-countries.mjs) so the server and browser
 * agree and the picker needs no phone library. Checking a number is in
 * phone.ts, which is much heavier.
 */
import type { CountryCode } from "libphonenumber-js/min";

import { phoneCountryRows } from "@/lib/phone-countries";

export type { CountryCode };

export type PhoneCountry = { code: CountryCode; name: string; callingCode: string };

/** Most applicants are in the Philippines. */
export const DEFAULT_PHONE_COUNTRY: CountryCode = "PH";

/** Every country with a calling code, sorted by English name. */
export const phoneCountries: readonly PhoneCountry[] = phoneCountryRows.map(
  ([code, name, callingCode]) => ({ code: code as CountryCode, name, callingCode }),
);

const codes = new Set<string>(phoneCountries.map((country) => country.code));

export function isPhoneCountry(code: unknown): code is CountryCode {
  return typeof code === "string" && codes.has(code);
}

/** The public path of a country's flag (copied by scripts/generate-phone-countries.mjs). */
export function flagSrc(code: CountryCode): string {
  return `/flags/${code}.svg`;
}
