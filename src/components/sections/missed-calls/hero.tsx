import { Container } from "@/components/layout/Container";
import { DeskLine } from "@/components/motion/desk-line";
import { Rise } from "@/components/motion/rise";
import { missedCallsHero } from "@/content/missed-calls";

/** The question, then straight to the calculator under the desk line. */
export function MissedCallsHero() {
  return (
    <>
      <section className="bg-paper">
        <Container className="pt-[clamp(3rem,5.4vw,5.25rem)] pb-[clamp(2.5rem,4vw,3.5rem)]">
          <Rise index={0}>
            <h1 className="text-navy">{missedCallsHero.heading}</h1>
          </Rise>
          <Rise index={1}>
            <p className="mt-5.5 max-w-[620px] lead">{missedCallsHero.lead}</p>
          </Rise>
        </Container>
      </section>
      <DeskLine />
    </>
  );
}
