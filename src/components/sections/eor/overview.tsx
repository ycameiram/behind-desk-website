import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/reveal";
import { EorDiagram } from "@/components/sections/eor/diagram";
import { Eyebrow } from "@/components/ui/eyebrow";
import { eorOverview } from "@/content/eor";

/**
 * E3 — "What is an EOR" (EOR.dc.html #overview): plain-language copy on the
 * left, the arrangement diagram in a paper panel on the right.
 */
export function EorOverview() {
  return (
    <section id="overview" aria-labelledby="overview-heading" className="scroll-mt-28">
      <Container className="flex flex-wrap gap-10 pt-16 pb-16 md:gap-14 md:pt-26 md:pb-24">
        <Reveal className="min-w-0 max-w-[460px] flex-[1_1_380px]">
          <Eyebrow className="mb-4">{eorOverview.eyebrow}</Eyebrow>
          <h2 id="overview-heading" className="text-balance">
            {eorOverview.heading}
          </h2>
          {eorOverview.paragraphs.map((text, i) => (
            <p
              key={text}
              className={`${i === 0 ? "mt-[22px]" : "mt-4"} text-[17px] leading-[1.65] text-pretty text-body`}
            >
              {text}
            </p>
          ))}
        </Reveal>
        <Reveal className="min-w-0 flex-[999_1_560px] rounded-card bg-paper p-6 md:p-10">
          <div className="text-xs font-semibold tracking-[0.14em] text-muted">
            {eorOverview.diagram.label}
          </div>
          <EorDiagram />
        </Reveal>
      </Container>
    </section>
  );
}
