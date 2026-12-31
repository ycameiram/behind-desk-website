import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import Image from "next/image";
import type { ReactNode } from "react";

import { Container } from "@/components/layout/Container";
import { DeskLine } from "@/components/motion/desk-line";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { Rise } from "@/components/motion/rise";
import { CtaLink } from "@/components/ui/cta-link";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type Action = { label: string; href: string };

type Chips = { label: string; items: readonly { label: string; icon?: PhosphorIcon }[] };

/**
 * Where up to four chips float: two in the space above a cutout, two lower
 * down on clothing (lower still below lg, where the people are shorter, so
 * no chip covers a face).
 */
const chipSpots = [
  "top-[4%] left-0",
  "top-[15%] right-0",
  "bottom-[20%] left-0 lg:bottom-[34%] lg:-left-6",
  "bottom-[3%] right-0 lg:bottom-[14%] lg:-right-4",
] as const;

type PhotoHeroProps = {
  /** Small line above the heading. */
  label?: ReactNode;
  heading: ReactNode;
  /** The slogan, when the heading names the service instead. */
  tagline?: string;
  lead?: string;
  primary?: Action;
  secondary?: Action;
  photo: { src: string; alt: string; position: string; cutout?: boolean };
  tone?: "white" | "paper" | "navy";
  /** Edges that melt into a white page, for photos on a pale background. */
  melt?: boolean;
  headingClassName?: string;
  photoClassName?: string;
  /** Overrides the image `sizes` when the frame is shaped differently. */
  sizes?: string;
  /** Labels that pop in around the photo, e.g. the fields we recruit for. */
  chips?: Chips;
};

const tones = {
  white: "bg-white",
  paper: "bg-paper",
  navy: "surface-navy text-on-navy-body",
} as const;

/**
 * Page opening: headline, optional slogan, one sentence and up to two actions beside a tall photo
 * that stands on the gold desk line (a cutout stands on it whole). Text first
 * on phones.
 */
export function PhotoHero({
  label,
  heading,
  tagline,
  lead,
  primary,
  secondary,
  photo,
  tone = "white",
  melt = false,
  headingClassName,
  photoClassName,
  sizes,
  chips,
}: PhotoHeroProps) {
  const navy = tone === "navy";
  return (
    <>
      <section className={cn("overflow-hidden", tones[tone])}>
        <Container className="flex flex-col lg:flex-row lg:items-stretch lg:gap-14">
          <div className="py-[clamp(2.75rem,5.4vw,5rem)] lg:flex-[1.2] lg:self-center">
            <Rise index={0}>
              {label}
              <h1 className={cn(!navy && "text-navy", headingClassName)}>{heading}</h1>
              {tagline && (
                <p
                  className={cn(
                    "mt-4 max-w-[620px] font-serif text-[clamp(1.375rem,2vw,1.75rem)] leading-[1.22]",
                    !navy && "text-navy",
                  )}
                >
                  {tagline}
                </p>
              )}
            </Rise>
            {lead && (
              <Rise index={1}>
                <p className="mt-6 max-w-[620px] lead">{lead}</p>
              </Rise>
            )}
            {(primary || secondary) && (
              <Rise index={2} className="mt-8 flex flex-wrap gap-3">
                {primary && <CtaLink {...primary} variant={navy ? "gold" : "primary"} />}
                {secondary && (
                  <CtaLink {...secondary} variant={navy ? "onNavyOutline" : "secondary"} />
                )}
              </Rise>
            )}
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
                sizes ??
                (photo.cutout
                  ? "(min-width: 1024px) 420px, 280px"
                  : "(min-width: 1024px) 500px, 100vw")
              }
              className={photo.cutout ? "object-contain" : "object-cover"}
              style={{ objectPosition: photo.position }}
            />
            {chips && (
              <Stagger as="ul" aria-label={chips.label} className="absolute inset-0">
                {chips.items.slice(0, chipSpots.length).map(({ label, icon }, i) => (
                  <RevealItem
                    key={label}
                    as="li"
                    variant="pop"
                    className={cn(
                      "absolute flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-[13px] leading-tight font-semibold text-navy shadow-float md:text-sm",
                      chipSpots[i],
                    )}
                  >
                    {icon && <Icon icon={icon} size="sm" weight="duotone" />}
                    {label}
                  </RevealItem>
                ))}
              </Stagger>
            )}
          </div>
        </Container>
      </section>
      <DeskLine />
    </>
  );
}
