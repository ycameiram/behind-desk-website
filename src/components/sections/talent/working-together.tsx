import { RevealItem, Stagger } from "@/components/motion/reveal";
import { Container } from "@/components/layout/Container";
import { DataTable } from "@/components/patterns/data-table";
import { RuledSteps } from "@/components/patterns/ruled-steps";
import { Section } from "@/components/patterns/section";
import { SectionIntro } from "@/components/patterns/section-intro";
import { CtaLink } from "@/components/ui/cta-link";
import { talentAfter, talentCareers, talentModels } from "@/content/talent";

/** What happens after the match, the ways to work, and the way to Careers. */
export function TalentWorkingTogether() {
  const { heading, lead, ...table } = talentModels;
  return (
    <>
      <Section tone="paper" labelledBy="after-heading">
        <SectionIntro id="after-heading" heading={talentAfter.heading} />
        <RuledSteps steps={talentAfter.steps} tone="light" className="mt-12" />
      </Section>
      <Section id="models" labelledBy="models-heading">
        <SectionIntro id="models-heading" heading={heading} lead={lead} className="mb-9" />
        <DataTable {...table} />
      </Section>
      <section aria-label={talentCareers.question} className="border-t border-line-warm bg-white">
        <Container>
          <Stagger className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3.5 py-7.5">
            <RevealItem as="p" className="text-lg">
              <strong className="font-semibold text-navy">{talentCareers.question}</strong>{" "}
              {talentCareers.text}
            </RevealItem>
            <RevealItem>
              <CtaLink {...talentCareers.action} variant="secondary" />
            </RevealItem>
          </Stagger>
        </Container>
      </section>
    </>
  );
}
