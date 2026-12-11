import { ClosingCta } from "@/components/patterns/closing-cta";
import { eorClosingCta } from "@/content/eor";

/**
 * E12 — closing CTA (EOR.dc.html): navy band, gold discovery-call button,
 * outline link across to Talent Solutions.
 */
export function EorClosingCta() {
  return (
    <ClosingCta
      heading={eorClosingCta.heading}
      lead={eorClosingCta.lead}
      primaryCta={eorClosingCta.primaryCta}
      secondaryCta={eorClosingCta.secondaryCta}
      headingId="eor-cta-heading"
    />
  );
}
