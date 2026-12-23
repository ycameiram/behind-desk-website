import {
  CalendarBlankIcon,
  ChatTextIcon,
  EnvelopeSimpleIcon,
} from "@phosphor-icons/react/dist/ssr";
import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";

import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/icon";
import { footerNav, legalNav, siteConfig } from "@/config/site";
import { brandPromise, brandTagline, brandValues } from "@/content/shared/brand";

const linkClass =
  "flex min-h-11 w-fit items-center gap-2.5 text-on-navy-body transition-colors duration-200 hover:text-white nav:min-h-9 motion-reduce:transition-none";

/**
 * Site footer: the brand beside three link columns, then a quiet bottom bar
 * with the service area, the © line and the legal links.
 */
export function Footer() {
  const { services, company, talk } = footerNav;
  return (
    <footer className="bg-navy-deep text-base text-on-navy-body [--focus-ring:var(--color-gold)] print:hidden">
      <Container className="pt-16 pb-8 lg:pt-20">
        <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="max-w-[440px] lg:col-span-5">
            <Link href="/" className="flex w-fit items-center gap-3.5 rounded-button">
              <Image
                src={siteConfig.logoLight}
                alt=""
                width={75}
                height={48}
                className="h-12 w-auto"
              />
              <span className="font-serif text-2xl font-semibold text-white">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-7 font-serif text-[1.625rem] leading-[1.2] text-white">
              <span className="block">{brandTagline.lead}</span>{" "}
              <span className="block text-gold italic">{brandTagline.close}</span>
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-on-navy-muted">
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

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-[1fr_1fr_auto]">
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
            <Column title={talk.title} className="col-span-2 sm:col-span-1">
              <Link href="/contact" className={linkClass}>
                <Icon icon={ChatTextIcon} weight="duotone" className="text-gold" />
                {talk.inquiry}
              </Link>
              <a href={siteConfig.calendlyUrl} className={linkClass}>
                <Icon icon={CalendarBlankIcon} weight="duotone" className="text-gold" />
                {talk.call}
              </a>
              <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                <Icon icon={EnvelopeSimpleIcon} weight="duotone" className="text-gold" />
                {siteConfig.email}
              </a>
            </Column>
          </div>
        </div>

        <div className="mt-16 border-t border-navy-line pt-7 text-sm text-on-navy-dim lg:mt-20">
          <p className="max-w-[720px]">{siteConfig.coverageLine}</p>
          <div className="mt-4 flex flex-col-reverse gap-y-2 sm:flex-row sm:items-center sm:justify-between">
            <CopyrightLine />
            <nav aria-label="Legal" className="-ml-3 flex flex-wrap sm:-mr-3 sm:ml-0">
              {legalNav.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex min-h-11 items-center px-3 transition-colors duration-200 hover:text-white hover:underline hover:decoration-gold hover:underline-offset-4 motion-reduce:transition-none nav:min-h-8"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function Column({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <nav aria-label={title} className={className}>
      <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-gold uppercase">{title}</p>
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
    <p>
      © {new Date().getFullYear()} {siteConfig.name}
    </p>
  );
}
