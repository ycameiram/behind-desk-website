import { RevealItem, Stagger } from "@/components/motion/reveal";
import { Container } from "@/components/layout/Container";
import { StatementCard } from "@/components/patterns/statement-card";
import { aboutMissionVision } from "@/content/about";

/**
 * A3 — Mission and vision (About.dc.html): two statement cards side by
 * side from md, revealing in sequence.
 */
export function AboutMissionVision() {
  return (
    <section aria-label="Mission and vision" className="section-y">
      <Container>
        <Stagger className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <RevealItem as="div" className="h-full">
            <StatementCard variant="navy" {...aboutMissionVision.mission} />
          </RevealItem>
          <RevealItem as="div" className="h-full">
            <StatementCard variant="outline" {...aboutMissionVision.vision} />
          </RevealItem>
        </Stagger>
      </Container>
    </section>
  );
}
