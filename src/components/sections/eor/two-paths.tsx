import { Container } from "@/components/layout/Container";
import { Reveal, RevealItem, Stagger } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { IconBadge } from "@/components/ui/icon-badge";
import { eorTwoPaths } from "@/content/eor";
import { cn } from "@/lib/utils";

/**
 * E5 — Two ways to start (EOR.dc.html): a light card (you have the person)
 * and a navy card (we recruit), both with the shared card lift.
 */
export function EorTwoPaths() {
  return (
    <section aria-labelledby="two-paths-heading">
      <Container className="section-y">
        <Reveal>
          <Eyebrow className="mb-4">{eorTwoPaths.eyebrow}</Eyebrow>
          <h2 id="two-paths-heading" className="max-w-[820px] text-balance">
            {eorTwoPaths.heading}
          </h2>
        </Reveal>
        <Stagger className="mt-10 flex flex-wrap gap-5">
          {eorTwoPaths.cards.map((card) => {
            const navy = card.tone === "navy";
            return (
              <RevealItem
                key={card.title}
                className={cn(
                  "card-lift flex min-w-0 flex-[1_1_420px] flex-col gap-3.5 rounded-card border p-7 md:p-9",
                  navy ? "border-navy bg-navy text-white" : "border-line bg-white",
                )}
              >
                <IconBadge icon={card.icon} variant={navy ? "circle-raised" : "circle-tint"} />
                <h3 className={cn("font-serif text-[28px]", navy ? "text-white" : "text-navy")}>
                  {card.title}
                </h3>
                <p className={cn("m-0 text-base leading-[1.6]", navy ? "text-on-navy-body" : "text-body")}>
                  {card.text}
                </p>
                <div
                  className={cn(
                    "mt-auto border-t pt-4 text-[15px]",
                    navy ? "border-navy-line" : "border-line-soft",
                  )}
                >
                  {card.price.map((part, i) =>
                    "strong" in part ? (
                      <strong key={i} className={navy ? "text-white" : "text-navy"}>
                        {part.strong}
                      </strong>
                    ) : (
                      <span key={i} className={navy ? "text-on-navy-muted" : "text-muted"}>
                        {part.text}
                      </span>
                    ),
                  )}
                </div>
              </RevealItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
