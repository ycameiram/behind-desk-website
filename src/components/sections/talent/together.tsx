import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { FeatureCard } from "@/components/patterns/feature-card";
import { SectionHeader } from "@/components/ui/section-header";
import { talentTogether } from "@/content/talent";

/**
 * T7 — Working together (Talent.dc.html #together): six feature cards with
 * 48px gold-tint circles and navy duotone icons.
 */
export function TalentTogether() {
  return (
    <section id="together" aria-labelledby="together-heading" className="scroll-mt-28">
      <Container className="section-y">
        <SectionHeader
          eyebrow={talentTogether.eyebrow}
          heading={talentTogether.heading}
          headingId="together-heading"
          intro={talentTogether.intro}
          introClassName="text-base"
        />
        <Stagger
          as="ul"
          className="m-0 mt-11 grid list-none grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-4 p-0"
        >
          {talentTogether.cards.map((card) => (
            <RevealItem key={card.title} as="li">
              <FeatureCard
                icon={card.icon}
                title={card.title}
                text={card.text}
                iconStyle="circle-tint-sm"
              />
            </RevealItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
