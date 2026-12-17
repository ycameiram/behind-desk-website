import { Section } from "@/components/patterns/section";
import { SelectionJourney } from "@/components/sections/shared/selection/selection-journey";
import { CtaLink } from "@/components/ui/cta-link";
import { cta } from "@/content/shared/cta";
import { selection, selectionBenefits, selectionStages } from "@/content/shared/selection";

/**
 * How we choose people, on navy (Home and Talent Solutions): the promise,
 * the seven stages to explore, what the client gains and the one action.
 * `id` must be unique across pages: the router keeps earlier pages in the DOM,
 * hidden. Stage panels are rendered here, on the server, and passed to the journey.
 */
export function SelectionSection({ id }: { id: string }) {
  const panels = selectionStages.map((stage) => (
    <div key={stage.title} className="flex flex-col gap-6 md:flex-row md:gap-14">
      <div className="md:flex-[2]">
        <h3 className="text-[26px] leading-[1.15] md:text-3xl">{stage.title}</h3>
        <p className="mt-3 max-w-[620px] text-lg">{stage.text}</p>
      </div>
      <dl className="grid content-start gap-3.5 md:flex-1">
        <div>
          <dt className="text-[15px] font-semibold text-gold">{selection.leads}</dt>
          <dd className="text-white">{stage.leads}</dd>
        </div>
        <div>
          <dt className="text-[15px] font-semibold text-gold">{selection.means}</dt>
          <dd className="text-white">{stage.means}</dd>
        </div>
      </dl>
    </div>
  ));

  return (
    <Section id={id} tone="navy" labelledBy={`${id}-heading`}>
      <div className="mb-13 flex flex-col gap-8 lg:flex-row lg:items-end lg:gap-[72px]">
        <h2 id={`${id}-heading`} className="lg:flex-1">
          {selection.heading}
        </h2>
        <p className="text-lg lg:flex-1">{selection.text}</p>
      </div>
      <SelectionJourney
        stages={selectionStages.map(({ title, people }) => ({ title, people }))}
        icons={selectionStages.map((stage) => (
          <stage.icon key={stage.title} aria-hidden="true" size={28} weight="duotone" />
        ))}
        panels={panels}
      />
      <p className="pt-3.5 text-sm max-lg:hidden">{selection.illustration}</p>
      <p className="pt-3.5 text-sm lg:hidden">{selection.illustrationShort}</p>
      <ul className="mt-11 grid gap-x-7 gap-y-4.5 sm:grid-cols-2 lg:grid-cols-5">
        {selectionBenefits.map(({ icon: BenefitIcon, label }) => (
          <li
            key={label}
            className="flex items-center gap-3 leading-[1.35] font-semibold text-white"
          >
            <BenefitIcon
              aria-hidden="true"
              size={30}
              weight="duotone"
              className="flex-none text-gold"
            />
            {label}
          </li>
        ))}
      </ul>
      <div className="mt-11 flex">
        <CtaLink {...cta.talent} variant="gold" />
      </div>
    </Section>
  );
}
