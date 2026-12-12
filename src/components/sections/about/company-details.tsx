import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/reveal";
import { DetailList } from "@/components/patterns/detail-list";
import { Eyebrow } from "@/components/ui/eyebrow";
import { aboutCompanyDetails } from "@/content/about";

/**
 * A8 — Company details (About.dc.html #company): heading block beside
 * the bordered definition list. Registered name, SEC number and office
 * were removed on founder request (2026-12-12).
 */
export function AboutCompanyDetails() {
  const { rows } = aboutCompanyDetails;
  return (
    <section id={aboutCompanyDetails.id} className="bg-paper py-16 md:py-[88px]">
      <Container className="flex flex-wrap items-start gap-x-14 gap-y-10">
        <Reveal className="max-w-[400px] min-w-0 flex-[1_1_320px]">
          <Eyebrow className="mb-4">{aboutCompanyDetails.eyebrow}</Eyebrow>
          <h2 className="text-balance text-navy md:text-[38px]">{aboutCompanyDetails.heading}</h2>
          <p className="mt-4 mb-0 text-base leading-[1.6] text-pretty text-body">
            {aboutCompanyDetails.intro}
          </p>
        </Reveal>
        <Reveal className="min-w-0 flex-[999_1_560px]">
          <DetailList rows={rows} />
        </Reveal>
      </Container>
    </section>
  );
}
