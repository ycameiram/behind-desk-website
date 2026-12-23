import Image from "next/image";

import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { CheckList } from "@/components/patterns/check-list";
import { Section } from "@/components/patterns/section";
import { CtaLink } from "@/components/ui/cta-link";
import { careersInterview, careersStages } from "@/content/careers";

/** The seven stages as a candidate meets them, then the first interview. */
export function CareersStages() {
  const { photo } = careersInterview;
  return (
    <>
      <Section
        tone="paper"
        labelledBy="stages-heading"
        containerClassName="flex flex-col gap-10 lg:flex-row lg:gap-22"
      >
        <div className="lg:w-[380px] lg:flex-none">
          <div className="lg:sticky lg:top-28">
            <Stagger>
              <RevealItem>
                <h2 id="stages-heading" className="text-navy">
                  {careersStages.heading}
                </h2>
              </RevealItem>
              <RevealItem as="p" className="mt-4.5">
                {careersStages.text}
              </RevealItem>
            </Stagger>
          </div>
        </div>
        <Stagger as="ol" className="flex-1">
          {careersStages.items.map(({ title, text }, i) => (
            <RevealItem as="li" key={title} className="flex gap-6 border-t border-line-sand py-5.5">
              <span
                aria-hidden="true"
                className="w-8.5 flex-none font-serif text-[34px] leading-none text-gold-text"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-sans text-xl leading-[1.3] font-semibold tracking-normal text-navy">
                  {title}
                </h3>
                <p className="mt-1">{text}</p>
              </div>
            </RevealItem>
          ))}
        </Stagger>
      </Section>
      <Section
        id="interview"
        labelledBy="interview-heading"
        containerClassName="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-22"
      >
        <Reveal className="relative h-[clamp(22.5rem,40vw,33.75rem)] w-full overflow-hidden rounded-panel lg:flex-1">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 536px, 100vw"
            className="object-cover"
            style={{ objectPosition: photo.position }}
          />
        </Reveal>
        <Stagger className="lg:flex-1">
          <RevealItem>
            <h2 id="interview-heading" className="text-navy">
              {careersInterview.heading}
            </h2>
          </RevealItem>
          <RevealItem as="p" className="mt-4.5 text-lg">
            {careersInterview.text}
          </RevealItem>
          <RevealItem>
            <CheckList items={careersInterview.tips} className="mt-5.5 gap-2.5" />
          </RevealItem>
          <RevealItem className="mt-7 flex">
            <CtaLink {...careersInterview.action} />
          </RevealItem>
          <RevealItem as="p" className="mt-3 text-sm text-muted">
            {careersInterview.note}
          </RevealItem>
        </Stagger>
      </Section>
    </>
  );
}
