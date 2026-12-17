import { Container } from "@/components/layout/Container";
import { DeskLine } from "@/components/motion/desk-line";
import { Rise } from "@/components/motion/rise";
import { AboutLabel } from "@/components/sections/about/label";
import { aboutHero } from "@/content/about";

/** The promise as one very large line, then the two brand lines on navy. */
export function AboutHero() {
  return (
    <>
      <section className="bg-white">
        <Container className="pt-[clamp(3rem,5.4vw,5.25rem)] pb-[clamp(2.5rem,4.4vw,4rem)]">
          <Rise index={0}>
            <AboutLabel as="p">{aboutHero.label}</AboutLabel>
          </Rise>
          <Rise index={1}>
            <h1 className="mt-4.5 max-w-[1080px] text-[clamp(2.625rem,7.4vw,6.5rem)] leading-[0.97] text-navy">
              {aboutHero.heading}
            </h1>
          </Rise>
        </Container>
      </section>
      <DeskLine />
      <section aria-label={aboutHero.tagline} className="surface-navy">
        <Container className="flex flex-col justify-between gap-x-12 gap-y-2.5 py-7.5 font-serif text-[clamp(1.25rem,1.7vw,1.5rem)] leading-[1.3] lg:flex-row">
          <p>{aboutHero.tagline}</p>
          <p>{aboutHero.values}</p>
        </Container>
      </section>
    </>
  );
}
