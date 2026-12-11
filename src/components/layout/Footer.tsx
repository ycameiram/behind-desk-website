import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { footerNav, legalNav, siteConfig } from "@/config/site";
import { brandTaglineText } from "@/content/shared/brand";
import { isPlaceholder } from "@/lib/placeholders";

/** [Placeholder] config values stay visible in development only. */
const DEV = process.env.NODE_ENV !== "production";

/**
 * Site footer (SPEC Slice G2, reference Footer.dc.html): navy-deep, 72px top
 * padding. Extra bottom padding below md keeps the fixed mobile CTA bar off
 * the bottom-bar text.
 */
export function Footer() {
  return (
    <footer className="bg-navy-deep text-[15px] text-on-navy-muted">
      <Container className="pt-[72px] pb-9">
        <div className="flex flex-wrap justify-between gap-12">
          <div className="max-w-[380px] flex-[1_1_300px]">
            <div className="flex items-center gap-3">
              <Image
                src={siteConfig.logoLight}
                alt=""
                width={68}
                height={44}
                className="h-11 w-auto"
              />
              <span className="font-serif text-[23px] font-semibold text-white">
                {siteConfig.name}
              </span>
            </div>
            <p className="mt-5 leading-[1.65]">
              Philippine Employer of Record, specialist talent and business automation for
              international businesses.
            </p>
            <p className="mt-3.5 font-serif text-[17px] text-cream italic">{brandTaglineText}</p>
          </div>

          <div className="flex flex-wrap gap-14">
            <nav aria-label="Services" className="flex flex-col gap-3">
              <span className="eyebrow text-gold">SERVICES</span>
              {footerNav.services.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-white no-underline hover:underline hover:underline-offset-4"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <nav aria-label="Company" className="flex flex-col gap-3">
              <span className="eyebrow text-gold">COMPANY</span>
              {footerNav.company.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-white no-underline hover:underline hover:underline-offset-4"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col gap-3">
              <span className="eyebrow text-gold">GET IN TOUCH</span>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-white no-underline hover:underline hover:underline-offset-4"
              >
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.calendlyUrl}
                className="text-white no-underline hover:underline hover:underline-offset-4"
              >
                Book a discovery call
              </a>
              {(DEV || !isPlaceholder(siteConfig.address)) && <span>{siteConfig.address}</span>}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-navy-border pt-6 text-[13px]">
          <CopyrightLine />
          <span className="flex gap-[22px]">
            {legalNav.map((link) => (
              <Link key={link.href} href={link.href} className="text-on-navy-muted">
                {link.label}
              </Link>
            ))}
          </span>
        </div>
      </Container>
    </footer>
  );
}

/**
 * The © year, cached daily: with Cache Components, an uncached `new Date()`
 * during prerender is a build error, and a build-time constant would go stale
 * at New Year (see node_modules/next/dist/docs/messages/blocking-prerender-current-time.md).
 */
async function CopyrightLine() {
  "use cache";
  cacheLife("days");
  return (
    <span>
      © {new Date().getFullYear()} {siteConfig.name}
      {(DEV || !isPlaceholder(siteConfig.legal.entityName)) && (
        <> · {siteConfig.legal.entityName}</>
      )}
      {(DEV || !isPlaceholder(siteConfig.legal.secRegNo)) && (
        <> · SEC Reg. No. {siteConfig.legal.secRegNo}</>
      )}
    </span>
  );
}
