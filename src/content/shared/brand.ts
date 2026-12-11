/**
 * The brand tagline (footer and the home hero card). One string so the
 * two never drift; the About page uses the same words as its H1 copy.
 */
export const brandTagline = {
  lead: "Behind your business.",
  close: "Beyond expectations.",
} as const;

export const brandTaglineText = `${brandTagline.lead} ${brandTagline.close}`;
