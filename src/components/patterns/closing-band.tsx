import { Section } from "@/components/patterns/section";
import { CtaLink } from "@/components/ui/cta-link";

type Action = { label: string; href: string };

type ClosingBandProps = {
  /** Unique across pages: the router keeps earlier pages in the DOM, hidden. */
  id: string;
  heading: string;
  text: string;
  primary: Action;
  secondary: Action;
};

/** Last band of a page: one line about what to send, and two ways to do it. */
export function ClosingBand({ id, heading, text, primary, secondary }: ClosingBandProps) {
  return (
    <Section
      tone="navy"
      labelledBy={id}
      containerClassName="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-[72px]"
    >
      <div className="max-w-[700px] lg:flex-1">
        <h2 id={id}>{heading}</h2>
        <p className="mt-4.5 text-[19px]">{text}</p>
      </div>
      <div className="flex flex-wrap gap-3 lg:flex-none">
        <CtaLink {...primary} variant="gold" />
        <CtaLink {...secondary} variant="onNavyOutline" />
      </div>
    </Section>
  );
}
