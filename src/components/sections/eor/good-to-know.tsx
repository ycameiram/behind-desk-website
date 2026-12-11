import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { FeatureCard } from "@/components/patterns/feature-card";
import { eorGoodToKnow } from "@/content/eor";

/**
 * E10 — Good to know (EOR.dc.html #good-to-know): four plain cards with
 * bare 28px navy icons. The heading lives in the comparison section above;
 * this grid carries the sub-nav anchor.
 */
export function EorGoodToKnow() {
  return (
    <section id="good-to-know" aria-label="Good to know" className="scroll-mt-28">
      <Container className="pt-10 pb-16 md:pb-26">
        <Stagger
          as="ul"
          className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(270px,100%),1fr))] gap-4 p-0"
        >
          {eorGoodToKnow.cards.map((card) => (
            <RevealItem key={card.title} as="li">
              <FeatureCard
                icon={card.icon}
                title={card.title}
                text={card.text}
                iconStyle="bare"
                layout="column"
              />
            </RevealItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
