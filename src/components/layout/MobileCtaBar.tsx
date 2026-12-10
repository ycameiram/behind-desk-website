import { siteConfig } from "@/config/site";

/**
 * Fixed bottom CTA bar, mobile only (<768px), per Mobile.dc.html: gold,
 * navy-deep 700 text, radius 10, 12px from the sides, 16px from the bottom.
 * Hidden while the mobile menu is open (body[data-mobile-menu-open], set by
 * MobileNav). The footer carries extra bottom padding on mobile so this bar
 * never covers its text.
 */
export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-3 bottom-4 z-40 rounded-panel bg-gold shadow-cta-bar md:hidden [[data-mobile-menu-open]_&]:hidden">
      <a
        href={siteConfig.calendlyUrl}
        className="block rounded-panel p-4 text-center text-base font-bold text-navy-deep"
      >
        Book a discovery call
      </a>
    </div>
  );
}
