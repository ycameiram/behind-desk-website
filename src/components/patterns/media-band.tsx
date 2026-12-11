import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import Image from "next/image";
import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type MediaBandProps = {
  image: { src: string; alt: string; width: number; height: number };
  /** Object-position / height overrides for the photo. */
  imageClassName?: string;
  eyebrow: string;
  eyebrowIcon: PhosphorIcon;
  heading: string;
  /** Unique per page for aria-labelledby on the surrounding section. */
  headingId: string;
  headingClassName?: string;
  text: string;
  /** CTA slot: arrow link (Talent) or button (About). */
  cta: ReactNode;
};

/**
 * Navy rounded media band (Talent automation / About talent network):
 * photo in its own frame (zooms 1.03 on hover), icon eyebrow, heading,
 * supporting text and a CTA.
 */
export function MediaBand({
  image,
  imageClassName,
  eyebrow,
  eyebrowIcon,
  heading,
  headingId,
  headingClassName,
  text,
  cta,
}: MediaBandProps) {
  return (
    <Reveal className="group flex flex-wrap overflow-hidden rounded-[20px] bg-navy text-white [--focus-ring:var(--color-gold)]">
      <div className="min-w-0 flex-[1_1_380px] overflow-hidden">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 768px) 46vw, 100vw"
          className={cn(
            "block h-[240px] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 md:h-full md:min-h-[360px]",
            imageClassName,
          )}
        />
      </div>
      <div className="flex min-w-0 flex-[1_1_480px] flex-col justify-center gap-4 p-7 md:p-12">
        <p className="m-0 inline-flex items-center gap-2.5 text-eyebrow text-gold uppercase">
          <Icon icon={eyebrowIcon} size="md" weight="duotone" />
          {eyebrow}
        </p>
        <h2
          id={headingId}
          className={cn(
            "m-0 text-[28px] leading-[1.12] text-white",
            headingClassName ?? "md:text-4xl",
          )}
        >
          {heading}
        </h2>
        <p className="m-0 text-base leading-[1.6] text-on-navy-body">{text}</p>
        {cta}
      </div>
    </Reveal>
  );
}
