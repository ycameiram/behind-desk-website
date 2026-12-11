import { Container } from "@/components/layout/Container";
import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { ValueCard } from "@/components/patterns/value-card";
import { Eyebrow } from "@/components/ui/eyebrow";
import { siteConfig } from "@/config/site";
import { aboutValues, faithStatementFor } from "@/content/about";

/**
 * A5 — Values (About.dc.html #values): six IMPACT cards on paper. The
 * decorative letter tiles are aria-hidden; the titles carry the meaning.
 * The faith statement renders only while the config switch is on.
 */
export function AboutValues() {
  const { heading } = aboutValues;
  const faithStatement = faithStatementFor(siteConfig.about.showFaithStatement);
  return (
    <section id={aboutValues.id} className="bg-paper section-y">
      <Container>
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="min-w-0 flex-[1_1_600px]">
            <Eyebrow className="mb-4">{aboutValues.eyebrow}</Eyebrow>
            <h2 className="text-balance text-navy md:text-[46px]">
              {heading.pre}
              <span className="text-gold-text">{heading.highlight}</span>
              {heading.post}
            </h2>
          </div>
          <p className="m-0 max-w-[400px] flex-[0_1_400px] text-base leading-[1.6] text-body">
            {aboutValues.intro}
          </p>
        </Reveal>
        <Stagger className="mt-11 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {aboutValues.items.map((value) => (
            <RevealItem key={value.title} as="div" className="h-full">
              <ValueCard {...value} />
            </RevealItem>
          ))}
        </Stagger>
        {faithStatement && (
          <Reveal>
            <p className="mx-auto mt-7 mb-0 max-w-[720px] text-center font-serif text-lg leading-[1.6] text-body italic">
              {faithStatement}
            </p>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
