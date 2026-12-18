import Image from "next/image";

import { CheckList } from "@/components/patterns/check-list";
import { Section } from "@/components/patterns/section";
import { SectionIntro } from "@/components/patterns/section-intro";
import { CtaLink } from "@/components/ui/cta-link";
import { divisions, homeDivisions, type Division } from "@/content/home";
import { cn } from "@/lib/utils";

/** Three services, each with who it is for, what you get and where to go. */
export function HomeDivisions() {
  return (
    <Section labelledBy="divisions-heading" className="pb-[clamp(3rem,5vw,4.5rem)]">
      <SectionIntro
        id="divisions-heading"
        {...homeDivisions}
        className="mb-10 max-w-[820px] lg:mb-12"
      />
      {divisions.map((division, i) => (
        <DivisionRow key={division.title} division={division} flip={i % 2 === 1} />
      ))}
    </Section>
  );
}

function DivisionRow({ division, flip }: { division: Division; flip: boolean }) {
  const { title, who, text, points, action, photo } = division;
  return (
    <article
      className={cn(
        "flex flex-col gap-8 border-t border-line-warm py-12 lg:items-center lg:gap-[72px]",
        flip ? "lg:flex-row-reverse" : "lg:flex-row",
      )}
    >
      <div className="relative h-[clamp(18rem,88vw,21.25rem)] w-full overflow-hidden rounded-panel lg:flex-1">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          // On phones the frame is nearly square, so the photo is drawn
          // wider than the screen.
          sizes="(min-width: 1024px) 544px, (min-width: 640px) 100vw, 130vw"
          className="object-cover"
          style={{ objectPosition: photo.position }}
        />
      </div>
      <div className="lg:flex-1">
        <h3 className="text-[clamp(1.875rem,2.9vw,2.5rem)] text-navy">{title}</h3>
        <p className="mt-3 text-[19px] font-medium text-navy">{who}</p>
        <p className="mt-2.5">{text}</p>
        <CheckList items={points} className="mt-4.5" />
        <div className="mt-6 flex">
          <CtaLink {...action} variant="secondary" />
        </div>
      </div>
    </article>
  );
}
