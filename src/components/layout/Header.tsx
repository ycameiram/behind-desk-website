import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { HeaderNav } from "@/components/layout/HeaderNav";
import { MobileNav } from "@/components/layout/MobileNav";
import { UtilityBar } from "@/components/layout/UtilityBar";
import { siteConfig } from "@/config/site";

/**
 * Site chrome above the page (SPEC Slice G1, navigation CTA removed): skip
 * link, utility bar (not sticky), then the sticky white header. Scroll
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
        <Container className="flex h-[62px] items-center justify-between gap-x-5 transition-[height] duration-300 ease-out motion-reduce:transition-none md:h-[76px] md:group-data-scrolled/header:h-16">
          <Link href="/" className="flex items-center gap-2.5 rounded-button md:gap-3">
            <Image
              src={siteConfig.logo}
              alt=""
              width={71}
              height={46}
              // Above the fold but never the largest element: load eagerly at
              // normal priority (`priority` is deprecated in Next.js 16).
              loading="eager"
              className="h-[34px] w-auto motion-reduce:md:transition-none md:h-[46px] md:transition-[height] md:duration-300 md:group-data-scrolled/header:h-[38px]"
            />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[19px] font-medium tracking-[-0.01em] text-navy md:text-[23px] md:font-semibold">
                BehindDesk Global
              </span>
              <span className="mt-[5px] hidden text-[10px] font-semibold tracking-[0.24em] text-gold-text md:block">
                EMPLOY · EMPOWER · AUTOMATE
              </span>
            </span>
          </Link>

          <HeaderNav />
          <MobileNav />
        </Container>
      </HeaderBar>
    </>
  );
}
