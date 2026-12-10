import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { MobileNav } from "@/components/layout/MobileNav";
import { SeasonalBanner } from "@/components/layout/SeasonalBanner";
import { Button } from "@/components/ui/button";
import { mainNav, siteConfig } from "@/config/site";

/**
 * Site header. The skip link is the first focusable element on every page.
 * TODO: final design (approved Nav), active-link state.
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
      <SeasonalBanner />
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur supports-backdrop-filter:bg-white/85">
        <Container className="flex h-18 items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3 rounded-button text-navy">
            <Image src={siteConfig.logo} alt="" width={44} height={28} priority />
            <span className="font-serif text-xl font-medium">{siteConfig.name}</span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-[0.9375rem] font-medium text-ink">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="rounded-sm hover:text-gold-text">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Button asChild className="hidden sm:inline-flex">
              <Link href="/contact">Book a consultation</Link>
            </Button>
            <MobileNav />
          </div>
        </Container>
      </header>
    </>
  );
}
