import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { HeaderNav } from "@/components/layout/HeaderNav";
import { MobileNav } from "@/components/layout/MobileNav";
import { UtilityBar } from "@/components/layout/UtilityBar";
import { Button } from "@/components/ui/button";
import { navCta, siteConfig } from "@/config/site";
import { brandTagline } from "@/content/shared/brand";

/**
 * Site chrome above the page: skip link, utility bar (not sticky), then the sticky white header. Scroll
 * behaviour lives in HeaderBar; the height ease (76px→64px desktop) is CSS
 * driven by its data-scrolled attribute.
 */
export function Header() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] rounded-button surface-navy px-4 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to main content
      </a>
      <UtilityBar />
      <HeaderBar>
        <Container className="flex h-[62px] items-center justify-between gap-x-3 min-[22.5rem]:gap-x-5 transition-[height] duration-300 ease-out motion-reduce:transition-none md:h-[76px] md:group-data-scrolled/header:h-16">
          <Link href="/" className="flex min-h-11 shrink-0 items-center gap-2 rounded-button min-[22.5rem]:gap-2.5 md:gap-3">
            <Image
              src={siteConfig.logo}
              alt=""
              width={71}
              height={46}
              // Above the fold but never the largest element: load eagerly at
              // normal priority (`priority` is deprecated in Next.js 16).
              loading="eager"
              className="h-[30px] w-auto min-[22.5rem]:h-[34px] md:h-[42px] md:transition-[height] md:duration-300 md:group-data-scrolled/header:h-[38px] motion-reduce:md:transition-none"
            />
            <span className="flex flex-col">
              <span className="font-serif text-[17px] leading-none font-semibold whitespace-nowrap text-navy min-[22.5rem]:text-[19px] md:text-[21px]">
                {siteConfig.name}
              </span>
              {/* The brand tagline, on two lines so it is never wider than the name. */}
              <span className="mt-1 text-[10px] leading-[1.25] font-medium tracking-[0.01em] whitespace-nowrap text-gold-text md:text-[11px]">
                <span className="block">{brandTagline.lead}</span>{" "}
                <span className="block">{brandTagline.close}</span>
              </span>
            </span>
          </Link>

          <HeaderNav />
          <Button asChild className="px-4.5 max-nav:hidden">
            <a href={siteConfig.calendlyUrl}>{navCta.label}</a>
          </Button>
          <MobileNav />
        </Container>
      </HeaderBar>
    </>
  );
}
