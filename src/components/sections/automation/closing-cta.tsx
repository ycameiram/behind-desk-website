import { ClosingCta } from "@/components/patterns/closing-cta";
import { automationClosingCta } from "@/content/automation";

/** P12 — Closing CTA: the shared band in its dark tone with the dot grid. */
export function AutomationClosingCta() {
  return (
    <ClosingCta
      tone="dark"
      eyebrow={{ label: automationClosingCta.eyebrow, icon: automationClosingCta.eyebrowIcon }}
      heading={automationClosingCta.heading}
      lead={automationClosingCta.lead}
      primaryCta={automationClosingCta.primaryCta}
      secondaryCta={automationClosingCta.secondaryCta}
      headingId="automation-cta-heading"
    />
  );
}
