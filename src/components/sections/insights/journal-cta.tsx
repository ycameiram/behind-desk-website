import { ClosingCta } from "@/components/patterns/closing-cta";
import { siteConfig } from "@/config/site";
import { journalCta } from "@/content/insights";

/** "Have a question an article didn't answer?" (index, topics and articles). */
export function JournalCta() {
  return (
    <ClosingCta
      tone="light"
      headingId="journal-cta"
      heading={journalCta.heading}
      lead={journalCta.lead}
      primaryCta={{ label: journalCta.primary, href: siteConfig.calendlyUrl }}
      secondaryCta={journalCta.secondary}
    />
  );
}
