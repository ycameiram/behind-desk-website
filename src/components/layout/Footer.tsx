import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";

import { Container } from "@/components/layout/Container";
import { footerNav, legalNav, siteConfig } from "@/config/site";
import { brandPromise, brandTagline, brandValues } from "@/content/shared/brand";

const linkClass =
  "flex min-h-11 w-fit items-center text-white nav:min-h-[38px] no-underline decoration-gold decoration-2 underline-offset-4 hover:underline";

/** Site footer: the brand lines, three columns of links, the service area. */
export function Footer() {
  const { services, company, talk } = footerNav;
  return (
    <footer className="bg-navy-deep text-base text-on-navy-body [--focus-ring:var(--color-gold)] print:hidden">
      <Container className="pt-16 pb-9 lg:pt-20">
        <div className="grid grid-cols-1 justify-between gap-x-10 gap-y-12 nav:grid-cols-[minmax(0,460px)_auto_auto_auto] nav:gap-x-16 sm:grid-cols-[auto_auto_auto]">
          <div className="max-w-[460px] nav:col-span-1 sm:col-span-full">
            <div className="flex items-center gap-3">
              <Image
                src={siteConfig.logoLight}
                alt=""
                width={68}
                height={44}
                className="h-[42px] w-auto"
              />
              <span className="font-serif text-[23px] font-semibold text-white">
                {siteConfig.name}
              </span>
            </div>
            <p className="mt-6.5 font-serif text-[25px] leading-[1.2] text-white sm:text-[28px]">
              <span className="block">{brandTagline.lead}</span>{" "}
              <span className="block">{brandTagline.close}</span>
            </p>
            <p className="mt-3.5">
              {brandPromise}
              <br />
              {/* Break between the phrases, never at their hyphens. */}
              {brandValues.split(" ").map((phrase) => (
                <Fragment key={phrase}>
                  <span className="whitespace-nowrap">{phrase}</span>{" "}
                </Fragment>
              ))}
            </p>
          </div>
          <Column title={services.title}>
            {services.links.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </Column>
          <Column title={company.title}>
            {company.links.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </Column>
          <Column title={talk.title}>
            <Link href="/contact" className={linkClass}>
              {talk.inquiry}
            </Link>
            <a href={siteConfig.calendlyUrl} className={linkClass}>
              {talk.call}
            </a>
            <a href={`mailto:${siteConfig.email}`} className={linkClass}>
              {siteConfig.email}
            </a>
          </Column>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-x-10 gap-y-3.5 border-t-2 border-gold pt-6">
          <p className="max-w-[640px]">{siteConfig.coverageLine}</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6">
            {legalNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex min-h-11 items-center text-white underline underline-offset-4 hover:decoration-gold nav:min-h-8"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <CopyrightLine />
      </Container>
    </footer>
  );
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <nav aria-label={title} className="min-w-[150px]">
      <p className="mb-2 font-semibold text-gold">{title}</p>
      {children}
    </nav>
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
    <p className="mt-5.5 text-sm">
      © {new Date().getFullYear()} {siteConfig.name}
    </p>
  );
}
