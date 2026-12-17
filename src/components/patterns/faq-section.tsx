import { Section } from "@/components/patterns/section";
import { FaqAccordion } from "@/components/sections/shared/faq-accordion";

type FaqSectionProps = {
  /** Unique across pages: the router keeps earlier pages in the DOM, hidden. */
  id: string;
  heading: string;
  tone?: "white" | "paper";
  items: readonly { question: string; answer: string }[];
};

/**
 * Questions: the heading on the left, the accordion beside it (under it on
 * smaller screens). FAQPage JSON-LD lives with the page (faq-jsonld.ts).
 */
export function FaqSection({ id, heading, tone = "white", items }: FaqSectionProps) {
  return (
    <Section
      id={id}
      tone={tone}
      labelledBy={`${id}-heading`}
      containerClassName="flex flex-col gap-9 lg:flex-row lg:gap-[72px]"
    >
      <h2 id={`${id}-heading`} className="text-navy lg:w-[360px] lg:flex-none">
        {heading}
      </h2>
      <div className="min-w-0 flex-1">
        <FaqAccordion items={[...items]} />
      </div>
    </Section>
  );
}
