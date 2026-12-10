import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { HeaderNav } from "@/components/layout/HeaderNav";
import { MobileNav } from "@/components/layout/MobileNav";
import { UtilityBar } from "@/components/layout/UtilityBar";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

/**
 * Site chrome above the page (SPEC Slice G1): skip link, utility bar
 * (not sticky), then the sticky white header.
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
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <Container className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 py-3.5 md:py-4">
          <Link href="/" className="flex items-center gap-2.5 rounded-button md:gap-3">
            <Image
              src={siteConfig.logo}
              alt=""
              width={71}
              height={46}
              priority
              className="h-[34px] w-auto md:h-[46px]"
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

          <div className="flex items-center gap-3">
            <Button asChild size="sm" className="hidden md:inline-flex">
              <a href={siteConfig.calendlyUrl}>
                Book a discovery call{" "}
                <span aria-hidden="true" className="text-gold">
                  →
                </span>
              </a>
            </Button>
            <MobileNav />
          </div>
        </Container>
      </header>
    </>
  );
}
