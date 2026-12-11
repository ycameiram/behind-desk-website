/**
 * DOM ids shared by the contact page's server and client components. Kept in
 * a plain module: a constant imported from a "use client" file would reach
 * server components as a client reference, not a string.
 */
export const MESSAGE_SECTION_ID = "message";
/** The form card's H2 ("Send us a message", or the success heading). */
export const MESSAGE_HEADING_ID = "contact-form-heading";

/** Input id and error id for a form field. */
export function fieldIds(name: string) {
  return { id: `contact-${name}`, errorId: `contact-${name}-error` };
}
