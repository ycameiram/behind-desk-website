import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { finalCta } from "@/content/home";

/**
 * Slice H11 — Final CTA (navy, id="contact"): gold CTA + email, three
 * enquiry route tiles. The image does the same clip reveal as the hero.
 * Mobile (Mobile.dc.html): image first with the tighter radius and the
 * shorter lead.
 */
export function FinalCta() {
  return (
    <section id="contact" className="scroll-mt-16 bg-navy text-white [--focus-ring:var(--color-gold)]">
      <Container className="flex flex-wrap items-center gap-x-14 gap-y-0">
        <div className="w-full pt-11 md:order-last md:w-auto md:min-w-0 md:flex-[1_1_440px] md:self-stretch md:py-14">
          <div className="image-reveal h-full">
            <div className="relative h-[220px] overflow-hidden rounded-[4px_70px_4px_4px] md:h-full md:min-h-[460px] md:rounded-[16px_160px_16px_16px]">
              <Image
                src={finalCta.image.src}
                alt={finalCta.image.alt}
                fill
                // Near-square frame (min-h 460px, stretches taller) but a 3:2
                // landscape photo: object-cover scales by height, so the photo
                // spans ~850–900 CSS px of width. Hint that effective width,
                // not the 560px slot, or the browser upscales a small candidate.
                sizes="(min-width: 768px) 960px, 100vw"
                className="object-cover"
                style={{ objectPosition: finalCta.image.objectPosition }}
              />
            </div>
          </div>
        </div>

        <Stagger className="min-w-0 flex-[1_1_520px] py-10 md:py-24">
          <RevealItem>
            <p className="eyebrow mb-4 text-gold">{finalCta.eyebrow}</p>
          </RevealItem>
          <RevealItem>
            <h2 className="text-[36px] text-white md:text-[54px] md:leading-[1.05]">
              {finalCta.heading}
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 max-w-[520px] text-base leading-[1.6] text-on-navy-body md:text-lg">
              <span className="md:hidden">{finalCta.leadMobile}</span>
              <span className="hidden md:inline">{finalCta.lead}</span>
            </p>
          </RevealItem>
          <RevealItem>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button asChild variant="gold" size="lg">
                <a href={finalCta.primaryCta.href}>{finalCta.primaryCta.label}</a>
              </Button>
              <a
                href={`mailto:${finalCta.email}`}
                className="font-semibold text-white underline underline-offset-[5px] hover:text-gold"
              >
                {finalCta.email}
              </a>
            </div>
          </RevealItem>
          <RevealItem>
            <div className="mt-9 text-[13px] font-semibold tracking-[0.14em] text-on-navy-muted">
              {finalCta.routesLabel}
            </div>
            <div className="mt-3.5 grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-3">
              {finalCta.routes.map((route) => (
                <Link
                  key={route.href}
                  href={route.href}
                  className="flex items-center gap-2.5 rounded-panel border border-navy-border-strong p-3.5 text-sm font-semibold text-white no-underline transition-colors duration-200 hover:border-gold"
                >
                  <Icon icon={route.icon} size="md" weight="duotone" className="text-gold" />
                  {route.label}
                </Link>
              ))}
            </div>
          </RevealItem>
        </Stagger>
      </Container>
    </section>
  );
}
