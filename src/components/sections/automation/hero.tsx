import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/layout/Container";
import { PhotoHero } from "@/components/patterns/photo-hero";
import { DeskDemo } from "@/components/sections/shared/desk/desk-demo";
import { automationDesk, automationHero } from "@/content/automation";

/** The promise beside a person at work, then the demo playing by itself. */
export function AutomationHero() {
  const { heading, tagline, lead, action, photo } = automationHero;
  return (
    <>
      <PhotoHero
        heading={heading}
        tagline={tagline}
        lead={lead}
        primary={action}
        photo={photo}
        // A seated cutout, wider than the standing ones: a shorter frame on phones.
        photoClassName="h-[clamp(18rem,84vw,26rem)]"
        sizes="(min-width: 1024px) 560px, 100vw"
      />
      <section aria-labelledby="automation-desk" className="bg-paper">
        <Container className="pt-[clamp(2.5rem,4vw,3.75rem)] pb-[clamp(4rem,7vw,6.5rem)]">
          <Reveal>
            <h2
              id="automation-desk"
              className="mb-7 text-[clamp(1.75rem,2.7vw,2.375rem)] text-navy"
            >
              {automationDesk.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <DeskDemo set="automation" />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
