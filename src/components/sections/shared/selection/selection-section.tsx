import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { Section } from "@/components/patterns/section";
import { SelectionJourney } from "@/components/sections/shared/selection/selection-journey";
import { CtaLink } from "@/components/ui/cta-link";
import { cta } from "@/content/shared/cta";
import { selection, selectionBenefits, selectionStages } from "@/content/shared/selection";

/**
 * How we choose people, on navy (Home and Talent Solutions): the promise,
 * the seven stages playing as a narrowing funnel (each step led by what it
 * means for the client), the gains as a compact row and the one action.
 * `id` must be unique across pages: the router keeps earlier pages in the DOM,
 * hidden. Stage panels are rendered here, on the server, and passed to the journey.
 */
export function SelectionSection({ id }: { id: string }) {
  const panels = selectionStages.map((stage, i) => (
    <div key={stage.title}>
      <h3 className="font-sans text-lg leading-[1.3] font-semibold tracking-normal text-gold">
        {i + 1}. {stage.title}
      </h3>
      <p className="mt-3 max-w-[720px] font-serif text-[clamp(1.5rem,1.2rem+1.2vw,2.125rem)] leading-[1.2] text-white">
        {stage.means}
      </p>
      <p className="mt-3.5 max-w-[620px]">{stage.text}</p>
      <p className="mt-4 text-sm">
        <span className="font-semibold text-gold">{selection.leads}:</span>{" "}
        <span className="text-white">{stage.leads}</span>
      </p>
    </div>
  ));

  return (
    <Section id={id} tone="navy" labelledBy={`${id}-heading`}>
      <Stagger className="mb-13 flex flex-col gap-8 lg:flex-row lg:items-end lg:gap-[72px]">
        <RevealItem className="lg:flex-1">
          <h2 id={`${id}-heading`}>{selection.heading}</h2>
        </RevealItem>
        <RevealItem as="p" className="text-lg lg:flex-1">
          {selection.text}
        </RevealItem>
      </Stagger>
      <Reveal delay={0.1}>
        <SelectionJourney
          stages={selectionStages.map(({ title, people }) => ({ title, people }))}
          panels={panels}
          labels={{ pause: selection.pause, play: selection.play }}
        />
      </Reveal>
      <p className="pt-3.5 text-sm max-lg:hidden">{selection.illustration}</p>
      <p className="pt-3.5 text-sm lg:hidden">{selection.illustrationShort}</p>
      <Stagger as="ul" className="mt-9 flex flex-wrap gap-2.5">
        {selectionBenefits.map(({ icon: BenefitIcon, label }) => (
          <RevealItem
            as="li"
            variant="pop"
            key={label}
            className="flex items-center gap-2 rounded-full border border-navy-border-strong px-3.5 py-2 text-sm leading-tight font-semibold text-white"
          >
            <BenefitIcon
              aria-hidden="true"
              size={18}
              weight="duotone"
              className="flex-none text-gold"
            />
            {label}
          </RevealItem>
        ))}
      </Stagger>
      <Reveal className="mt-11 flex">
        <CtaLink {...cta.talent} variant="gold" />
      </Reveal>
    </Section>
  );
}
