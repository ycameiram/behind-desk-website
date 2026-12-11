import { ClosingCta } from "@/components/patterns/closing-cta";
import { aboutClosingCta } from "@/content/about";

/**
 * A9 — Closing CTA (About.dc.html): gold discovery-call button and the
 * outline email button.
 */
export function AboutClosingCta() {
  return (
    <ClosingCta
      heading={aboutClosingCta.heading}
      lead={aboutClosingCta.lead}
      primaryCta={aboutClosingCta.primaryCta}
      secondaryCta={aboutClosingCta.secondaryCta}
      headingId="about-cta-heading"
    />
  );
}
