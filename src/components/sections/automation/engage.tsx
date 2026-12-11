import { Container } from "@/components/layout/Container";
import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { IconBadge } from "@/components/ui/icon-badge";
import { automationEngage } from "@/content/automation";
import { cn } from "@/lib/utils";

/**
 * P9 — Ways to engage (#engage, paper): four equal-height cards, 4 → 2 → 1;
 * People + automation is the navy emphasis card. Billing sits in each
 * card's footer.
 */
export function AutomationEngage() {
  return (
    <section
      id={automationEngage.id}
      aria-labelledby="automation-engage-heading"
      className="scroll-mt-28 bg-paper"
    >
      <Container className="section-y">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="min-w-0 flex-[1_1_600px]">
            <Eyebrow className="mb-4">{automationEngage.eyebrow}</Eyebrow>
            <h2 id="automation-engage-heading" className="m-0 text-balance text-navy">
              {automationEngage.heading}
            </h2>
          </div>
          <p className="m-0 flex-[0_1_400px] text-base leading-[1.6] text-body">
            {automationEngage.intro}
          </p>
        </Reveal>
        <Stagger
          as="ul"
          className="m-0 mt-11 grid list-none grid-cols-[repeat(auto-fit,minmax(min(265px,100%),1fr))] gap-4 p-0"
        >
          {automationEngage.items.map((item) => {
            const navy = item.emphasis;
            return (
              <RevealItem as="li" key={item.name}>
                <div
                  className={cn(
                    "flex h-full tile-lift flex-col gap-3.5 rounded-card border p-7",
                    navy
                      ? "border-navy bg-navy text-white [--focus-ring:var(--color-gold)]"
                      : "border-line bg-white text-ink",
                  )}
                >
                  <IconBadge
                    icon={item.icon}
                    variant={navy ? "tile-navy" : "tile-tint-lg"}
                    className={navy ? "bg-navy-raised" : undefined}
                  />
                  <h3
                    className={cn(
                      "m-0 text-[25px] leading-[1.2]",
                      navy ? "text-white" : "text-navy",
                    )}
                  >
                    {item.name}
                  </h3>
                  <p
                    className={cn(
                      "m-0 text-[15px] leading-[1.55]",
                      navy ? "text-on-navy-body" : "text-body",
                    )}
                  >
                    {item.text}
                  </p>
                  <div
                    className={cn(
                      "mt-auto flex justify-between gap-3 border-t pt-4 text-sm",
                      navy ? "border-navy-line" : "border-line-soft",
                    )}
                  >
                    <span className={navy ? "text-on-navy-body" : "text-body"}>
                      {automationEngage.billingLabel}
                    </span>
                    <strong className={navy ? "text-white" : "text-navy"}>{item.billing}</strong>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
