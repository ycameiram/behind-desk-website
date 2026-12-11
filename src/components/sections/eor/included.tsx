import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { FeatureCard } from "@/components/patterns/feature-card";
import { SectionHeader } from "@/components/ui/section-header";
import { eorIncluded } from "@/content/eor";

/**
 * E4 — What's included (EOR.dc.html #included): paper band, six white cards
 * with 48px navy icon tiles; all fees come from config via the content file.
 */
export function EorIncluded() {
  return (
    <section id="included" aria-labelledby="included-heading" className="scroll-mt-28 bg-paper">
      <Container className="section-y">
        <SectionHeader
          eyebrow={eorIncluded.eyebrow}
          heading={eorIncluded.heading}
          headingId="included-heading"
          intro={eorIncluded.intro}
          introClassName="text-base"
        />
        <Stagger
          as="ul"
          className="m-0 mt-11 grid list-none grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-4 p-0"
        >
          {eorIncluded.cards.map((card) => (
            <RevealItem key={card.title} as="li">
              <FeatureCard icon={card.icon} title={card.title} text={card.text} />
            </RevealItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
