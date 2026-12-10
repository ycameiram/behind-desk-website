import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { ArrowLabel } from "@/components/ui/arrow-label";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SectionHeader } from "@/components/ui/section-header";
import { services } from "@/content/home";
import { cn } from "@/lib/utils";

/**
 * Slice H4 — Services. Desktop: three full cards (Main.dc.html) with
 * card-lift, image zoom and arrow nudge on hover. Mobile (<768px): the
 * compact horizontal cards from Mobile.dc.html.
 */
export function Services() {
  return (
    <section className="section-y bg-paper">
      <Container>
        <SectionHeader
          eyebrow={services.eyebrow}
          heading={
            <>
              <span className="md:hidden">Three distinct service models.</span>
              <span className="max-md:hidden">{services.heading}</span>
            </>
          }
          intro={<span className="max-md:hidden">{services.intro}</span>}
        />

        {/* Mobile: compact cards (Mobile.dc.html). */}
        <Stagger className="mt-6 flex flex-col gap-3 md:hidden">
          {services.cards.map((card) => (
            <RevealItem key={card.title}>
              {card.mobile.image ? (
                <Link
                  href={card.cta.href}
                  className="flex overflow-hidden rounded-[6px] border border-line bg-white no-underline"
                >
                  <Image
                    src={card.mobile.image.src}
                    alt=""
                    width={220}
                    height={300}
                    sizes="110px"
                    className="w-[110px] object-cover"
                    style={{ objectPosition: card.mobile.image.objectPosition }}
                  />
                  <span className="block p-[18px]">
                    <span className="block text-xs font-bold tracking-[0.14em] text-gold-text">
                      {card.eyebrow}
                    </span>
                    <span className="mt-1.5 block font-serif text-[22px] text-navy">
                      {card.mobile.title}
                    </span>
                    <span className="mt-1.5 block text-sm leading-[1.5] text-muted">
                      {card.mobile.text}
                    </span>
                  </span>
                </Link>
              ) : (
                <Link
                  href={card.cta.href}
                  className="block rounded-[6px] bg-navy p-5 text-white no-underline"
                >
                  <span className="block text-xs font-bold tracking-[0.14em] text-gold">
                    {card.eyebrow}
                  </span>
                  <span className="mt-1.5 block font-serif text-[22px]">{card.mobile.title}</span>
                  <span className="mt-1.5 block text-sm leading-[1.5] text-on-navy-body">
                    {card.mobile.text}
                  </span>
                </Link>
              )}
            </RevealItem>
          ))}
        </Stagger>

        {/* Desktop: full cards. */}
        <Stagger className="mt-12 hidden gap-5 md:grid md:grid-cols-[repeat(auto-fit,minmax(340px,1fr))]">
          {services.cards.map((card) => {
            const navy = card.tone === "navy";
            return (
              <RevealItem key={card.title} as="div" className="h-full">
                <article
                  id={card.id}
                  className={cn(
                    "card-lift group flex h-full scroll-mt-24 flex-col overflow-hidden rounded-card border",
                    navy ? "surface-navy border-navy" : "border-line bg-white",
                  )}
                >
                  <div className="h-[250px] overflow-hidden">
                    <Image
                      src={card.image.src}
                      alt={card.image.alt}
                      width={820}
                      height={500}
                      sizes="(min-width: 1320px) 400px, (min-width: 768px) 33vw, 100vw"
                      className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      style={{ objectPosition: card.image.objectPosition }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-3.5 p-[30px]">
                    <div
                      className={cn(
                        "flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em]",
                        navy ? "text-gold" : "text-gold-text",
                      )}
                    >
                      <Icon
                        icon={card.icon}
                        size="md"
                        weight="duotone"
                        className={navy ? "text-gold" : "text-navy"}
                      />
                      {card.eyebrow}
                    </div>
                    <h3 className={navy ? "text-white" : "text-navy"}>{card.title}</h3>
                    <p className={cn("m-0 text-base leading-[1.6]", navy ? "text-on-navy-body" : "text-body")}>
                      {card.text}
                    </p>
                    <div
                      className={cn(
                        "mt-auto flex items-baseline justify-between border-t pt-[18px]",
                        navy ? "border-navy-line" : "border-line-soft",
                      )}
                    >
                      <span className={cn("text-sm", navy ? "text-on-navy-muted" : "text-muted")}>
                        {card.fact.label}
                      </span>
                      {card.fact.isPrice ? (
                        <span className="price font-serif text-2xl font-semibold text-navy">
                          {card.fact.value}
                          <span className="font-sans text-[13px] font-medium text-muted">
                            {card.fact.suffix}
                          </span>
                        </span>
                      ) : (
                        <span
                          className={cn("text-[15px] font-semibold", !navy && "text-navy")}
                        >
                          {card.fact.value}
                        </span>
                      )}
                    </div>
                    {navy ? (
                      <Button asChild variant="primary" className="group/arrow w-full bg-white text-navy">
                        <Link href={card.cta.href}>
                          <ArrowLabel label={card.cta.label} />
                        </Link>
                      </Button>
                    ) : (
                      <Button asChild variant="secondary" className="group/arrow w-full">
                        <Link href={card.cta.href}>
                          <ArrowLabel label={card.cta.label} />
                        </Link>
                      </Button>
                    )}
                  </div>
                </article>
              </RevealItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
