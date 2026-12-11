import { ClosingCta } from "@/components/patterns/closing-cta";
import { talentClosingCta } from "@/content/talent";

/**
 * T10 — closing CTA (Talent.dc.html): navy band, gold discovery-call
 * button, outline enquiry link to the contact page with the talent topic.
 */
export function TalentClosingCta() {
  return (
    <ClosingCta
      heading={talentClosingCta.heading}
      lead={talentClosingCta.lead}
      primaryCta={talentClosingCta.primaryCta}
      secondaryCta={talentClosingCta.secondaryCta}
      headingId="talent-cta-heading"
    />
  );
}
