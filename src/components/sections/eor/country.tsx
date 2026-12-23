import { GlobeHemisphereEastIcon } from "@phosphor-icons/react/dist/ssr";

import { RevealItem, Stagger } from "@/components/motion/reveal";
import { CountryCheck } from "@/components/sections/eor/country-check";
import { Section } from "@/components/patterns/section";
import { CtaLink } from "@/components/ui/cta-link";
import { eorCountry } from "@/content/eor";

/** Choose a country, see honestly what happens next. Never a "yes" here. */
export function EorCountry() {
  const { none, home, other } = eorCountry.answers;
  return (
    <Section id="country" tone="paper" labelledBy="country-heading">
      <CountryCheck
        intro={
          <Stagger>
            <RevealItem>
              <h2 id="country-heading" className="text-navy">
                {eorCountry.heading}
              </h2>
            </RevealItem>
            <RevealItem as="p" className="mt-4 max-w-[620px] lead">
              {eorCountry.lead}
            </RevealItem>
          </Stagger>
        }
        label={eorCountry.label}
        prompt={eorCountry.prompt}
        options={eorCountry.options}
        home={eorCountry.home}
        panels={[
          <div key="none">
            <GlobeHemisphereEastIcon
              aria-hidden="true"
              size={52}
              weight="duotone"
              className="text-navy"
            />
            <p className="mt-4.5 font-serif text-[29px] leading-[1.22] text-navy">{none.title}</p>
            <p className="mt-3">{none.text}</p>
          </div>,
          ...[home, other].map((answer) => (
            <div key={answer.title}>
              <p className="font-serif text-[29px] leading-[1.18] text-navy sm:text-[33px]">
                {answer.title}
              </p>
              <p className="mt-3.5 text-lg">{answer.text}</p>
              <div className="mt-6 flex">
                <CtaLink {...eorCountry.action} />
              </div>
            </div>
          )),
        ]}
      />
    </Section>
  );
}
