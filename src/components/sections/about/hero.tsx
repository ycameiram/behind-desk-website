import Image from "next/image";
import Link from "next/link";

import { ParallaxImage } from "@/components/motion/parallax-image";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/patterns/page-hero";
import { aboutHero } from "@/content/about";
import { cn } from "@/lib/utils";

/**
 * A1 — About hero (About.dc.html): white band, rule eyebrow, photo with
 * the 160px top-left corner and gentle desktop parallax, and the navy
 * WHAT WE DO card overlapping its bottom-right corner. Under lg the card
 * sits below the image, full width.
 */
export function AboutHero() {
  const { whatWeDo } = aboutHero;
  return (
    <PageHero
      tone="white"
      breadcrumb={[
        { label: aboutHero.breadcrumb.home, href: "/" },
        { label: aboutHero.breadcrumb.current },
      ]}
      eyebrow={aboutHero.eyebrow}
      heading={aboutHero.heading}
      lead={aboutHero.lead}
      primaryCta={aboutHero.primaryCta}
      secondaryCta={aboutHero.secondaryCta}
      mediaClassName="relative lg:pr-6 lg:pb-8"
      media={
        <>
          <div className="image-reveal">
            <ParallaxImage className="relative h-[320px] rounded-card md:h-[560px] md:rounded-[160px_16px_16px_16px]">
              <Image
                src={aboutHero.image.src}
                alt={aboutHero.image.alt}
                fill
                // LCP: preload in <head> and fetch ahead of other images (Next 16:
                // `priority` is deprecated and no longer raises fetch priority).
                preload
                fetchPriority="high"
                // The frame is taller than the 3:2 photo, so object-cover
                // scales by height: ~560px tall spans ~840 CSS px of width
                // (plus the 1.04 parallax scale). Hint that, not the slot.
                sizes="(min-width: 768px) 1024px, 100vw"
                className="object-cover"
              />
            </ParallaxImage>
          </div>
          <Reveal
            delay={0.25}
            className="mt-4 rounded-card-sm bg-navy px-6 py-[22px] text-white shadow-card-overlay [--focus-ring:var(--color-gold)] lg:absolute lg:right-0 lg:bottom-0 lg:mt-0 lg:w-[300px]"
          >
            <div className="text-xs font-semibold tracking-[0.14em] text-gold">
              {whatWeDo.label}
            </div>
            <div className="mt-3.5 flex flex-col gap-2.5">
              {whatWeDo.rows.map((row, i) => (
                <Link
                  key={row.title}
                  href={row.href}
                  className={cn(
                    "flex min-h-11 items-center justify-between gap-3 font-serif text-[22px] text-white transition-colors hover:text-gold motion-reduce:transition-none",
                    i > 0 && "border-t border-navy-line pt-2.5",
                  )}
                >
                  {row.title}
                  <span className="font-sans text-[13px] text-on-navy-muted">{row.tag} →</span>
                </Link>
              ))}
            </div>
          </Reveal>
        </>
      }
    />
  );
}
