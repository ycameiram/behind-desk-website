import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/patterns/section";
import { SectionIntro } from "@/components/patterns/section-intro";
import { DeskDemo } from "@/components/sections/shared/desk/desk-demo";
import { homeDesk } from "@/content/home";

/** The hands-on demo: what the customer sees, and who does what behind it. */
export function HomeDesk() {
  return (
    <Section tone="paper" labelledBy="desk-heading">
      <SectionIntro id="desk-heading" {...homeDesk} className="mb-10" />
      <Reveal delay={0.1}>
        <DeskDemo set="home" />
      </Reveal>
    </Section>
  );
}
