import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { MediaBand } from "@/components/patterns/media-band";
import { ArrowLabel } from "@/components/ui/arrow-label";
import { talentAutomation } from "@/content/talent";

/**
 * T8 — Automation band (Talent.dc.html): the shared navy media band with
 * the AI & Automation arrow link.
 */
export function TalentAutomationBand() {
  return (
    <section aria-labelledby="automation-heading">
      <Container className="pb-16 md:pb-26">
        <MediaBand
          image={{ ...talentAutomation.image, width: 2048, height: 1365 }}
          imageClassName="object-[50%_35%]"
          eyebrow={talentAutomation.eyebrow}
          eyebrowIcon={talentAutomation.eyebrowIcon}
          heading={talentAutomation.heading}
          headingId="automation-heading"
          text={talentAutomation.text}
          cta={
            <Link
              href={talentAutomation.link.href}
              className="group/arrow text-[15px] font-semibold text-white underline underline-offset-4"
            >
              <ArrowLabel label={talentAutomation.link.label} />
            </Link>
          }
        />
      </Container>
    </section>
  );
}
