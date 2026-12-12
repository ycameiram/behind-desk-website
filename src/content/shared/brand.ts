/**
 * The brand tagline (footer and the home hero card). One string so the
 * two never drift; the About page uses the same words as its H1 copy.
 */
export const brandTagline = {
  lead: "Your Business in the Spotlight.",
  close: "Our Team Behind It.",
} as const;

export const brandTaglineText = `${brandTagline.lead} ${brandTagline.close}`;
