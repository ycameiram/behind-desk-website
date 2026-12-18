import { getImageProps } from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { HeroVisual } from "@/components/patterns/hero-visual";
import { HomeHeroLinks } from "@/components/sections/home/hero-links";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { hero } from "@/content/home";

/**
 * Slice H1 — Hero. Desktop two columns (Main.dc.html); mobile follows
 * Mobile.dc.html: the team photo first, tagline eyebrow, shorter lead,
 * full-width primary + two secondary buttons. The service cards (a full-width
 * row under both columns) and the floating tagline card are desktop-only. One <picture> art-directs the image
 * so each viewport downloads only its own file.
 */
export function HomeHero() {
  const common = { alt: hero.image.mobile.alt, sizes: "(min-width: 768px) 46vw, 100vw" };
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    ...common,
    src: hero.image.desktop.src,
    width: hero.image.desktop.width,
    height: hero.image.desktop.height,
    quality: 75,
    // Not lazy. The preload <link>s below carry fetchPriority="high"
    // (getImageProps renders no preload of its own; `priority` is deprecated).
    loading: "eager",
  });
  const {
    props: { srcSet: mobileSrcSet, ...imgProps },
  } = getImageProps({
    ...common,
    src: hero.image.mobile.src,
    width: hero.image.mobile.width,
    height: hero.image.mobile.height,
    quality: 75,
    loading: "eager",
  });

  return (
    <Container
      as="section"
      className="flex flex-wrap items-center gap-x-14 gap-y-7 pt-7 pb-10 md:pt-[72px] md:pb-20"
    >
      {/* LCP: preload exactly the variant the viewport will use (React hoists
          these to <head>; the media attributes keep the other one unloaded). */}
      <link
        rel="preload"
        as="image"
        imageSrcSet={desktopSrcSet}
        imageSizes={common.sizes}
        media="(min-width: 768px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        imageSrcSet={mobileSrcSet}
        imageSizes={common.sizes}
        media="(max-width: 767px)"
        fetchPriority="high"
      />
      {/* Image first on mobile (Mobile.dc.html), right column on desktop. */}
      <div className="w-full md:order-last md:w-auto md:min-w-0 md:flex-[1_1_440px]">
        <HeroVisual
          card={
            <p className="m-0 font-serif text-[22px] leading-[1.25] text-white">
              <span className="block">{hero.taglineCard.lead}</span>
              <span className="block text-gold italic">{hero.taglineCard.close}</span>
            </p>
          }
        >
          <picture>
            <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
            <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
            <img
              {...imgProps}
              fetchPriority="high"
              decoding="sync"
              alt={common.alt}
              className="block h-[300px] w-full object-cover object-[50%_30%] md:h-[600px]"
            />
          </picture>
        </HeroVisual>
      </div>

      <div className="min-w-0 flex-[1_1_540px]">
        <Stagger>
          <RevealItem>
            {/* Desktop eyebrow with gold rule; Mobile.dc.html uses the tagline. */}
            <Eyebrow rule className="mb-[22px] max-md:hidden">
              {hero.eyebrow}
            </Eyebrow>
            <p className="mb-3 text-xs font-bold tracking-[0.18em] text-gold-text uppercase md:hidden">
              {hero.eyebrowMobile}
            </p>
          </RevealItem>
          <RevealItem as="div">
            <h1 className="text-navy">{hero.heading}</h1>
          </RevealItem>
          <RevealItem as="div">
            <p className="mt-[18px] max-w-[580px] text-[17px] leading-[1.55] text-body md:mt-[26px] md:text-lead md:leading-[1.6]">
              <span className="md:hidden">{hero.leadMobile}</span>
              <span className="hidden md:inline">{hero.lead}</span>
            </p>
          </RevealItem>
          <RevealItem as="div">
            <div className="mt-[26px] flex flex-wrap items-center gap-3 md:mt-[34px]">
              <Button asChild size="lg" className="w-full md:w-auto">
                <a href={hero.primaryCta.href}>{hero.primaryCta.label}</a>
              </Button>
              <Button asChild variant="secondary" size="lg" className="max-md:hidden">
                <Link href={hero.secondaryCta.href}>{hero.secondaryCta.label}</Link>
              </Button>
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5 md:hidden">
              {hero.mobileSecondaryCtas.map((cta) => (
                <Button key={cta.href} asChild variant="secondary" className="w-full px-2">
                  <Link href={cta.href}>{cta.label}</Link>
                </Button>
              ))}
            </div>
          </RevealItem>
        </Stagger>
      </div>

      {/* The three services get the full width under both columns. */}
      <Reveal className="w-full max-md:hidden md:order-last">
        <HomeHeroLinks />
      </Reveal>
    </Container>
  );
}
