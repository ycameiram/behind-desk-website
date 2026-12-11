import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { eorGoodToKnow } from "@/content/eor";

/**
 * E10 — Good to know (EOR.dc.html #good-to-know): four plain cards with
 * bare 26px navy icons. The heading lives in the comparison section above;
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
              <div className="flex h-full flex-col gap-3 rounded-card-sm border border-line bg-white p-[26px]">
                <Icon icon={card.icon} size="xl" weight="duotone" className="text-navy" />
                <div className="text-[17px] font-bold text-navy">{card.title}</div>
                <div className="text-[15px] leading-[1.6] text-body">{card.text}</div>
              </div>
            </RevealItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
