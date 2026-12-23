import { RevealItem, Stagger } from "@/components/motion/reveal";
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
      <Stagger className="max-w-[700px] lg:flex-1">
        <RevealItem>
          <h2 id={id}>{heading}</h2>
        </RevealItem>
        <RevealItem as="p" className="mt-4.5 text-[19px]">
          {text}
        </RevealItem>
      </Stagger>
      <Stagger className="flex flex-wrap gap-3 lg:flex-none">
        <RevealItem>
          <CtaLink {...primary} variant="gold" />
        </RevealItem>
        <RevealItem>
          <CtaLink {...secondary} variant="onNavyOutline" />
        </RevealItem>
      </Stagger>
    </Section>
  );
}
