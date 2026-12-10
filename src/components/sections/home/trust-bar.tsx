import { Container } from "@/components/layout/Container";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { IconBadge } from "@/components/ui/icon-badge";
import { trustBar } from "@/content/home";

/**
 * Slice H2 — Trust bar: paper band, 1px line-soft top/bottom borders, four
 * items. Items stagger in; each icon badge lifts 2px on hover.
 */
export function TrustBar() {
  return (
    <section aria-label={trustBar.ariaLabel} className="border-y border-line-soft bg-paper">
      <Container>
        <Stagger className="grid grid-cols-1 gap-x-8 gap-y-6 py-[34px] min-[480px]:grid-cols-2 lg:grid-cols-4">
          {trustBar.items.map((item) => (
            <RevealItem key={item.title}>
              <div className="group flex items-start gap-3.5">
                <IconBadge
                  icon={item.icon}
                  variant="circle-light"
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
                />
                <div>
                  <div className="text-[15px] font-bold text-navy">{item.title}</div>
                  <div className="mt-[3px] text-sm leading-[1.5] text-muted">{item.text}</div>
                </div>
              </div>
            </RevealItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
