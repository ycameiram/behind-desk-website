import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { MediaBand } from "@/components/patterns/media-band";
import { ArrowLabel } from "@/components/ui/arrow-label";
import { automationPeopleBand } from "@/content/automation";

/**
 * P10 — People + automation (Automation.dc.html): the shared media band in
 * its light tone, linking to Talent Solutions.
 */
export function AutomationPeopleBand() {
  return (
    <section aria-labelledby="automation-people-heading">
      <Container className="section-y">
        <MediaBand
          tone="light"
          image={automationPeopleBand.image}
          imageClassName="object-[50%_35%] md:min-h-[340px]"
          eyebrow={automationPeopleBand.eyebrow}
          eyebrowIcon={automationPeopleBand.eyebrowIcon}
          heading={automationPeopleBand.heading}
          headingId="automation-people-heading"
          headingClassName="md:text-[34px] md:leading-[1.15]"
          text={automationPeopleBand.text}
          cta={
            <Link
              href={automationPeopleBand.link.href}
              className="group/arrow text-[15px] font-semibold text-navy underline underline-offset-4 hover:text-gold-text"
            >
              <ArrowLabel label={automationPeopleBand.link.label} />
            </Link>
          }
        />
      </Container>
    </section>
  );
}
