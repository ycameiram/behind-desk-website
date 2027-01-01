import { Reveal } from "@/components/motion/reveal";
import { PageTransition } from "@/components/motion/page-transition";
import { ClosingBand } from "@/components/patterns/closing-band";
import { DataTable } from "@/components/patterns/data-table";
import { FaqSection } from "@/components/patterns/faq-section";
import { FeatureList } from "@/components/patterns/feature-list";
import { LinkRows } from "@/components/patterns/link-rows";
import { PhotoHero } from "@/components/patterns/photo-hero";
import { RuledSteps } from "@/components/patterns/ruled-steps";
import { Section } from "@/components/patterns/section";
import { SectionIntro } from "@/components/patterns/section-intro";
import { ServiceChecks } from "@/components/sections/service-page/checks";
import { DeskDemo } from "@/components/sections/shared/desk/desk-demo";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import type { ServicePage } from "@/content/services/types";
import { cta } from "@/content/shared/cta";

/** A single role or setup: what it covers, who does what, how it starts, and questions. */
export function ServicePageView({ page }: { page: ServicePage }) {
  const { id, hero, demo, tasks, table, steps, faq, related, closing } = page;
  const { heading, lead, ...tableData } = table;
  const trail = [
    { label: "Home", href: "/" as const },
    { label: page.parent.label, href: page.parent.href },
    ...(page.hub ? [page.hub] : []),
    { label: page.name },
  ];
  return (
    <PageTransition>
      <PhotoHero {...hero} label={<Breadcrumb items={trail} className="mb-5" />} />
      {demo && (
        <Section id={`${id}-demo`} tone="paper" labelledBy={`${id}-demo-heading`}>
          <SectionIntro
            id={`${id}-demo-heading`}
            heading={demo.heading}
            lead={demo.lead}
            className="mb-10"
          />
          <Reveal delay={0.1}>
            <DeskDemo set={demo.set} />
          </Reveal>
        </Section>
      )}
      <Section
        labelledBy={`${id}-tasks`}
        containerClassName="flex flex-col gap-9 lg:flex-row lg:gap-20"
      >
        <FeatureList id={`${id}-tasks`} {...tasks} />
      </Section>
      <Section id={`${id}-table`} tone="paper" labelledBy={`${id}-table-heading`}>
        <SectionIntro id={`${id}-table-heading`} heading={heading} lead={lead} className="mb-9" />
        <DataTable {...tableData} />
      </Section>
      <ServiceChecks id={id} checks={page.checks} checklist={page.checklist} />
      <Section tone="paper" labelledBy={`${id}-steps`}>
        <SectionIntro id={`${id}-steps`} heading={steps.heading} />
        <RuledSteps steps={steps.steps} size={steps.size} tone="light" className="mt-12" />
      </Section>
      <FaqSection id={`${id}-faq`} {...faq} />
      <Section tone="paper" labelledBy={`${id}-related`}>
        <SectionIntro id={`${id}-related`} heading={related.heading} className="mb-9" />
        <LinkRows items={related.items} />
      </Section>
      <ClosingBand id={`${id}-closing`} {...closing} secondary={cta.call} />
    </PageTransition>
  );
}
