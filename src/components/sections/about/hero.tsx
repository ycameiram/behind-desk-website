import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { HeroVisual } from "@/components/patterns/hero-visual";
import { AboutLabel } from "@/components/sections/about/label";
import { aboutHero } from "@/content/about";

/**
 * About hero in the Home v1 style: the promise and the brand tagline beside
 * the team photo (big rounded corner), with the values on a navy card.
 * Photo first on phones, where the card is hidden and the values are text.
 */
export function AboutHero() {
  const { label, heading, tagline, values, valueLines, photo } = aboutHero;
  return (
    <Container
      as="section"
      className="flex flex-wrap items-center gap-x-14 gap-y-7 pt-7 pb-10 md:pt-[72px] md:pb-20"
    >
      <div className="w-full md:order-last md:w-auto md:min-w-0 md:flex-[1_1_440px]">
        <HeroVisual
          card={
            <p className="m-0 font-serif text-[22px] leading-[1.25] text-white">
              {valueLines.map((line, i) => (
                <span
                  key={line}
                  className={i === valueLines.length - 1 ? "block text-gold italic" : "block"}
                >
                  {line}{" "}
                </span>
              ))}
            </p>
          }
        >
          <div className="relative h-[300px] md:h-[520px]">
            {/* A landscape photo in a near-square frame: drawn wider than it. */}
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 768px) 800px, 120vw"
              className="object-cover"
              style={{ objectPosition: photo.position }}
            />
          </div>
        </HeroVisual>
      </div>

      <div className="min-w-0 flex-[1_1_540px]">
        <Stagger>
          <RevealItem>
            <AboutLabel as="p">{label}</AboutLabel>
          </RevealItem>
          <RevealItem as="div">
            <h1 className="mt-4.5 text-navy">{heading}</h1>
          </RevealItem>
          <RevealItem as="div">
            <p className="mt-6 font-serif text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)] leading-[1.3] text-navy">
              <span className="block">{tagline.lead}</span>{" "}
              <span className="block text-gold-text italic">{tagline.close}</span>
            </p>
            <p className="mt-4 text-body md:hidden">{values}</p>
          </RevealItem>
        </Stagger>
      </div>
    </Container>
  );
}
