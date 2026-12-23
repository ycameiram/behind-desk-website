import Image from "next/image";

import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { Container } from "@/components/layout/Container";
import { CtaLink } from "@/components/ui/cta-link";
import { networkBand } from "@/content/home";

/** For people looking for work: the way to Careers, beside a photo. */
export function HomeNetwork() {
  const { headingLines, lead, action, photo } = networkBand;
  return (
    <section aria-labelledby="network-heading" className="bg-paper">
      <Container className="flex flex-col lg:flex-row lg:items-center lg:gap-[72px]">
        <Stagger className="py-16 lg:flex-1 lg:py-[72px]">
          <RevealItem>
            <h2 id="network-heading" className="text-navy">
              {headingLines.map((line) => (
                <span key={line} className="block">
                  {line}{" "}
                </span>
              ))}
            </h2>
          </RevealItem>
          <RevealItem as="p" className="mt-4.5 max-w-[620px] lead">
            {lead}
          </RevealItem>
          <RevealItem className="mt-8 flex">
            <CtaLink {...action} variant="secondary" />
          </RevealItem>
        </Stagger>
        <Reveal className="relative min-h-[clamp(22rem,60vw,28rem)] w-full lg:min-h-[25rem] lg:flex-1 lg:self-stretch">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 544px, 100vw"
            className="object-cover"
            style={{ objectPosition: photo.position }}
          />
        </Reveal>
      </Container>
    </section>
  );
}
