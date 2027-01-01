import { Reveal } from "@/components/motion/reveal";
import { CheckList } from "@/components/patterns/check-list";
import { Section } from "@/components/patterns/section";
import { SectionIntro } from "@/components/patterns/section-intro";
import { SourcedPoints } from "@/components/patterns/sourced-points";
import type { ServicePage } from "@/content/services/types";

type ServiceChecksProps = Pick<ServicePage, "id" | "checks" | "checklist">;

/** What to prepare, and what to check, before starting. A page may have either or both. */
export function ServiceChecks({ id, checks, checklist }: ServiceChecksProps) {
  return (
    <>
      {checklist && (
        <Section
          labelledBy={`${id}-checklist`}
          containerClassName="flex flex-col gap-7 lg:flex-row lg:gap-20"
        >
          <Reveal className="lg:w-[420px] lg:flex-none">
            <h2 id={`${id}-checklist`} className="text-navy">
              {checklist.heading}
            </h2>
            <p className="mt-4.5">{checklist.text}</p>
          </Reveal>
          <Reveal delay={0.1} className="min-w-0 flex-1">
            <CheckList items={checklist.items} className="gap-4 text-lg" />
          </Reveal>
        </Section>
      )}
      {checks && (
        <Section
          labelledBy={`${id}-checks`}
          className={checklist ? "border-t border-line-warm" : undefined}
        >
          <SectionIntro
            id={`${id}-checks`}
            heading={checks.heading}
            lead={checks.lead}
            className="mb-10"
          />
          <SourcedPoints items={checks.items} />
        </Section>
      )}
    </>
  );
}
