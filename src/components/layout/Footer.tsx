import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { legalNav, mainNav, siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white/80">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <Link href="/" className="inline-flex items-center gap-3 rounded-button text-white">
            <Image
              src={siteConfig.logo}
              alt=""
              width={48}
              height={31}
              className="rounded-sm bg-white p-1"
            />
            <span className="font-serif text-xl font-medium">{siteConfig.name}</span>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed">{siteConfig.description}</p>
          <p className="text-sm">
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-gold underline-offset-4 hover:underline"
            >
              {siteConfig.email}
            </a>
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="eyebrow text-gold">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Legal">
          <p className="eyebrow text-gold">Legal</p>
          <ul className="mt-4 space-y-2 text-sm">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <Container className="border-t border-white/10 py-6 text-xs text-white/60">
        {/* TODO: final footer copy, address and registration details. */}
        <p>
          &copy; {siteConfig.name}. Serving{" "}
          {siteConfig.servedCountries.map((c) => c.name).join(", ")}.
        </p>
      </Container>
    </footer>
  );
}
