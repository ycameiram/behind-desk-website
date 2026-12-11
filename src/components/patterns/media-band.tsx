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
  /** navy (Talent/About) or light: white with a hairline border (Automation). */
  tone?: "navy" | "light";
};

/**
 * Rounded media band (Talent automation / About talent network navy;
 * Automation people band light): photo in its own frame (zooms 1.03 on
 * hover), icon eyebrow, heading, supporting text and a CTA.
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
  tone = "navy",
}: MediaBandProps) {
  const light = tone === "light";
  return (
    <Reveal
      className={cn(
        "group flex flex-wrap overflow-hidden rounded-[20px]",
        light ? "border border-line bg-white" : "bg-navy text-white [--focus-ring:var(--color-gold)]",
      )}
    >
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
      <div
        className={cn(
          "flex min-w-0 flex-[1_1_480px] flex-col justify-center p-7",
          light ? "gap-3.5 md:p-11" : "gap-4 md:p-12",
        )}
      >
        <p
          // Plain concatenation: cn() would merge text-eyebrow (size) away as a colour.
          className={`m-0 inline-flex items-center gap-2.5 text-eyebrow uppercase ${light ? "tracking-[0.14em] text-gold-text" : "text-gold"}`}
        >
          <Icon
            icon={eyebrowIcon}
            size="md"
            weight="duotone"
            className={light ? "text-navy" : undefined}
          />
          {eyebrow}
        </p>
        <h2
          id={headingId}
          className={cn(
            "m-0 text-[28px] leading-[1.12]",
            light ? "text-navy" : "text-white",
            headingClassName ?? "md:text-4xl",
          )}
        >
          {heading}
        </h2>
        <p className={cn("m-0 text-base leading-[1.6]", light ? "text-body" : "text-on-navy-body")}>
          {text}
        </p>
        {cta}
      </div>
    </Reveal>
  );
}
