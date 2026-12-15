import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { StatementCard } from "@/components/patterns/statement-card";
import { aboutMissionVision } from "@/content/about";

/**
 * A3 — Vision, mission and purpose: the vision as a full-width navy card,
 * then mission and purpose side by side from md, revealing in sequence.
 */
export function AboutMissionVision() {
  const { ariaLabel, vision, mission, purpose } = aboutMissionVision;
  return (
    <section aria-label={ariaLabel} className="section-y">
      <Container>
        <Stagger className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <RevealItem as="div" className="h-full md:col-span-2">
            <StatementCard variant="navy" {...vision} />
          </RevealItem>
          <RevealItem as="div" className="h-full">
            <StatementCard variant="outline" size="md" {...mission} />
          </RevealItem>
          <RevealItem as="div" className="h-full">
            <StatementCard variant="outline" size="md" {...purpose} />
          </RevealItem>
        </Stagger>
      </Container>
    </section>
  );
}
