import Image from "next/image";
import type { ReactNode } from "react";

import { Container } from "@/components/layout/Container";
import { DeskLine } from "@/components/motion/desk-line";
import { Rise } from "@/components/motion/rise";
import { CtaLink } from "@/components/ui/cta-link";
import { cn } from "@/lib/utils";

type Action = { label: string; href: string };

type PhotoHeroProps = {
  heading: ReactNode;
  lead: string;
  primary: Action;
  secondary: Action;
  photo: { src: string; alt: string; position: string; cutout?: boolean };
  tone?: "white" | "paper" | "navy";
  /** Edges that melt into a white page, for photos on a pale background. */
  melt?: boolean;
  headingClassName?: string;
  photoClassName?: string;
};

const tones = {
  white: "bg-white",
  paper: "bg-paper",
  navy: "surface-navy text-on-navy-body",
} as const;

/**
 * Page opening: headline, one sentence and two actions beside a tall photo
 * that stands on the gold desk line (a cutout stands on it whole). Text first
 * on phones.
 */
export function PhotoHero({
  heading,
  lead,
  primary,
  secondary,
  photo,
  tone = "white",
  melt = false,
  headingClassName,
  photoClassName,
}: PhotoHeroProps) {
  const navy = tone === "navy";
  return (
    <>
      <section className={cn("overflow-hidden", tones[tone])}>
        <Container className="flex flex-col lg:flex-row lg:items-stretch lg:gap-14">
          <div className="py-[clamp(2.75rem,5.4vw,5rem)] lg:flex-[1.2] lg:self-center">
            <Rise index={0}>
              <h1 className={cn(!navy && "text-navy", headingClassName)}>{heading}</h1>
            </Rise>
            <Rise index={1}>
              <p className="mt-6 max-w-[620px] lead">{lead}</p>
            </Rise>
            <Rise index={2} className="mt-8 flex flex-wrap gap-3">
              <CtaLink {...primary} variant={navy ? "gold" : "primary"} />
              <CtaLink {...secondary} variant={navy ? "onNavyOutline" : "secondary"} />
            </Rise>
          </div>
          <div
            className={cn(
              "relative h-[clamp(26rem,100vw,36rem)] w-full lg:h-[clamp(21rem,40vw,36rem)] lg:flex-[0.9] lg:self-end",
              melt && !photo.cutout && "photo-melt",
              photoClassName,
            )}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              preload
              fetchPriority="high"
              sizes={
                photo.cutout
                  ? "(min-width: 1024px) 420px, 280px"
                  : "(min-width: 1024px) 500px, 100vw"
              }
              className={photo.cutout ? "object-contain" : "object-cover"}
              style={{ objectPosition: photo.position }}
            />
          </div>
        </Container>
      </section>
      <DeskLine />
    </>
  );
}
