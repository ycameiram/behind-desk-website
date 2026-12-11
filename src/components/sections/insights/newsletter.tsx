import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/config/site";
import { newsletterCopy } from "@/content/insights";
import { isPlaceholder } from "@/lib/placeholders";

import { NewsletterForm } from "./newsletter-form";

const dev = process.env.NODE_ENV !== "production";

/**
 * Index newsletter card. Renders only when siteConfig.newsletter.enabled
 * (off until a provider is chosen; see docs/design/PLACEHOLDERS.md).
 */
export function JournalNewsletter() {
  if (!siteConfig.newsletter.enabled) return null;
  const { providerNote, ...copy } = newsletterCopy;
  return (
    <NewsletterForm
      endpoint={siteConfig.newsletter.endpoint}
      copy={{
        ...copy,
        providerNote: dev && isPlaceholder(providerNote) ? providerNote : undefined,
      }}
    />
  );
}

/** Article.dc.html navy strip linking to the index form (enabled only). */
export function NewsletterStrip() {
  if (!siteConfig.newsletter.enabled) return null;
  const { strip } = newsletterCopy;
  return (
    <section className="bg-navy text-white [--focus-ring:var(--color-gold)]">
      <Container className="flex flex-wrap items-center justify-between gap-6 py-14">
        <div className="flex items-center gap-3.5">
          <Icon icon={EnvelopeSimpleIcon} weight="duotone" className="size-[26px] text-gold" />
          <div>
            <p className="m-0 font-serif text-[26px] text-white">{strip.heading}</p>
            <p className="m-0 text-sm text-on-navy-body">{strip.text}</p>
          </div>
        </div>
        <Button asChild variant="gold" size="lg">
          <Link href="/insights#newsletter-heading">{strip.cta}</Link>
        </Button>
      </Container>
    </section>
  );
}
