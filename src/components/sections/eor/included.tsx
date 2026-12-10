import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { IconBadge } from "@/components/ui/icon-badge";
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
              <div className="flex h-full gap-[18px] rounded-card-sm border border-line bg-white p-7">
                <IconBadge icon={card.icon} variant="tile-navy" />
                <div>
                  <div className="text-[17px] font-bold text-navy">{card.title}</div>
                  <div className="mt-1.5 text-[15px] leading-[1.55] text-body">{card.text}</div>
                </div>
              </div>
            </RevealItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
