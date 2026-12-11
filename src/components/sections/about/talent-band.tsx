import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { MediaBand } from "@/components/patterns/media-band";
import { Button } from "@/components/ui/button";
import { aboutTalentBand } from "@/content/about";

/**
 * A7 — Talent network band (About.dc.html): the shared navy media band
 * inviting Filipino professionals. The enquiry goes to the contact page
 * with the careers topic until a careers page exists
 * (docs/design/PLACEHOLDERS.md).
 */
export function AboutTalentBand() {
  return (
    <section aria-labelledby="talent-network-heading">
      <Container className="pb-16 md:pb-26">
        <MediaBand
          image={aboutTalentBand.image}
          imageClassName="object-[50%_30%]"
          eyebrow={aboutTalentBand.eyebrow}
          eyebrowIcon={aboutTalentBand.eyebrowIcon}
          heading={aboutTalentBand.heading}
          headingId="talent-network-heading"
          headingClassName="md:text-[38px]"
          text={aboutTalentBand.text}
          cta={
            <div className="mt-1">
              <Button asChild variant="white" className="px-[22px] max-sm:w-full">
                <Link href={aboutTalentBand.cta.href}>{aboutTalentBand.cta.label}</Link>
              </Button>
            </div>
          }
        />
      </Container>
    </section>
  );
}
