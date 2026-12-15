import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/icon";
import { notFoundContent as content } from "@/content/not-found";

export const metadata: Metadata = {
  title: content.title,
  robots: { index: false },
  // No canonical: the root layout's "/" must not be inherited by a 404.
  alternates: { canonical: null },
};

/** Unknown URLs render this with HTTP 404 (insight URLs via src/proxy.ts). */
export default function NotFound() {
  return (
    <Container className="py-24">
      <p className="eyebrow text-gold-text">{content.eyebrow}</p>
      <h1 className="mt-4 text-h1">{content.heading}</h1>
      <p className="mt-6 max-w-2xl lead">{content.body}</p>
      <nav aria-label="Helpful links" className="mt-10 max-w-3xl">
        <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
          {content.links.map((link) => (
            <li key={link.href} className="border-b border-line">
              <Link
                href={link.href}
                className="group flex min-h-11 items-center justify-between gap-3 py-4 font-medium text-ink no-underline transition-colors hover:text-gold-text motion-reduce:transition-none"
              >
                {link.label}
                <Icon
                  icon={ArrowRightIcon}
                  size="sm"
                  className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Container>
  );
}
