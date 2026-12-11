import { getImageProps } from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { HeroVisual } from "@/components/sections/home/hero-visual";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { hero } from "@/content/home";

/**
 * Slice H1 — Hero. Desktop two columns (Main.dc.html); mobile follows
 * Mobile.dc.html: portrait image first, tagline eyebrow, shorter lead,
 * full-width primary + two secondary buttons. The quick-link box and the
 * floating price card are desktop-only. One <picture> art-directs the image
 * so each viewport downloads only its own file.
 */
export function Hero() {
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
    <Container as="section" className="flex flex-wrap items-center gap-x-14 gap-y-7 pt-7 pb-10 md:pt-[72px] md:pb-20">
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
        <HeroVisual>
          <picture>
            <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
            <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
            <img
              {...imgProps}
              fetchPriority="high"
              decoding="sync"
              alt={common.alt}
              className="block h-[300px] w-full object-cover object-[50%_25%] md:h-[600px] md:object-[50%_30%]"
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
          <RevealItem as="div" className="max-md:hidden">
            <div className="mt-11 grid grid-cols-3 overflow-hidden rounded-tile border border-line">
              {hero.quickLinks.map((link, i) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={
                    "group/arrow flex flex-col gap-2 p-[18px] no-underline" +
                    (i > 0 ? " border-l border-line" : "")
                  }
                >
                  <Icon icon={link.icon} size="lg" weight="duotone" className="text-navy" />
                  <span className="text-[15px] font-bold text-navy">{link.label}</span>
                  <span className="text-[13px] text-muted">
                    {link.sub}{" "}
                    <span aria-hidden="true" className="arrow-nudge-target">
                      →
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </RevealItem>
        </Stagger>
      </div>
    </Container>
  );
}
