/**
 * Phone number checks per country, from libphonenumber-js (bundled metadata,
 * no outside calls). Heavy: in the browser, only the application's resolver
 * may import it. The country list is in phone-country.ts.
 */
import { parsePhoneNumberFromString } from "libphonenumber-js/min";

import { isPhoneCountry } from "@/lib/phone-country";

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
