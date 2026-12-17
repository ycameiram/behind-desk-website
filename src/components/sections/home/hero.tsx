import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { DeskLine } from "@/components/motion/desk-line";
import { Rise } from "@/components/motion/rise";
import { CtaLink } from "@/components/ui/cta-link";
import { homeHero, homeServices } from "@/content/home";

/**
 * The desk: what your customers see sits above the gold line, the team
 * behind it sits below on navy. The headline is one <h1>; its second half is
 * drawn again behind the line, for the eye only.
 */
export function HomeHero() {
  const { photo } = homeHero;
  return (
    <>
      <section className="overflow-hidden bg-white">
        <Container className="flex flex-col lg:flex-row lg:items-end lg:gap-6">
          <div className="pt-10 pb-9 lg:flex-[1.15] lg:pt-[clamp(2.5rem,4.4vw,4rem)] lg:pb-[clamp(2.25rem,4vw,3.5rem)]">
            <Rise index={0}>
              <h1 className="text-display text-navy">
                {homeHero.heading} <span className="sr-only">{homeHero.headingBehind}</span>
              </h1>
            </Rise>
            <Rise index={1}>
              <p className="mt-6 max-w-[590px] lead">{homeHero.lead}</p>
            </Rise>
            <Rise index={2} className="mt-8 flex flex-wrap gap-3">
              <CtaLink {...homeHero.primary} />
              <CtaLink {...homeHero.secondary} variant="secondary" />
            </Rise>
          </div>
          <div className="relative h-[clamp(18.75rem,48vw,23.25rem)] w-full max-w-[560px] self-center photo-melt lg:h-[clamp(18.75rem,33vw,29.375rem)] lg:max-w-none lg:flex-1 lg:self-auto">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 705px, (min-width: 640px) 560px, 450px"
              className="object-cover"
              style={{ objectPosition: photo.position }}
            />
          </div>
        </Container>
      </section>
      <DeskLine />
      <section aria-label={homeHero.headingBehind} className="surface-navy text-on-navy-body">
        <Container className="pt-[clamp(2.25rem,3.4vw,3rem)] pb-[clamp(2.75rem,4.4vw,4rem)]">
          <p aria-hidden="true" className="font-serif text-display text-white">
            {homeHero.headingBehind}
          </p>
          <ul className="mt-9 grid gap-x-10 gap-y-2 md:grid-cols-3">
            {homeServices.map(({ icon: ServiceIcon, title, text, href }) => (
              <li key={href}>
                <Link href={href} className="group flex gap-4 rounded-button py-3.5 text-white">
                  <ServiceIcon
                    aria-hidden="true"
                    size={38}
                    weight="duotone"
                    className="flex-none text-gold transition-transform duration-300 ease-out group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
                  />
                  <span>
                    <span className="block text-[21px] leading-[1.3] font-semibold underline decoration-gold decoration-2 underline-offset-6">
                      {title}
                    </span>
                    <span className="mt-2 block text-on-navy-body">{text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
