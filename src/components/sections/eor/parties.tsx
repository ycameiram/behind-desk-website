import { Section } from "@/components/patterns/section";
import { PartiesDiagram } from "@/components/sections/eor/parties-diagram";
import { eorParties } from "@/content/eor";
import { cn } from "@/lib/utils";

/** Who is involved: BehindDesk, in gold, joins your business and the person. */
export function EorParties() {
  return (
    <Section tone="navy" labelledBy="parties-heading">
      <h2 id="parties-heading" className="max-w-[760px]">
        {eorParties.heading}
      </h2>
      <PartiesDiagram
        cards={eorParties.items.map(({ icon: PartyIcon, title, text, agreement }, i) => {
          const middle = i === 1;
          return (
            <div
              key={title}
              className={cn(
                "flex h-full flex-col px-7.5 py-8",
                middle ? "bg-gold text-navy-deep" : "bg-navy-raised",
              )}
            >
              <PartyIcon
                aria-hidden="true"
                size={46}
                weight="duotone"
                className={middle ? "text-navy" : "text-gold"}
              />
              <h3 className={cn("mt-5 text-[30px]", middle && "text-navy-deep")}>{title}</h3>
              <p className="mt-2.5">{text}</p>
              <p className={cn("mt-auto pt-6 font-semibold", !middle && "text-white")}>
                {agreement}
              </p>
            </div>
          );
        })}
      />
    </Section>
  );
}
