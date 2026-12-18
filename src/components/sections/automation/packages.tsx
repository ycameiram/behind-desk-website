import { CheckList } from "@/components/patterns/check-list";
import { RuledSteps } from "@/components/patterns/ruled-steps";
import { Section } from "@/components/patterns/section";
import { SectionIntro } from "@/components/patterns/section-intro";
import { automationPackages, automationSteps } from "@/content/automation";
import { cn } from "@/lib/utils";

/** Each package is a taller step than the one before (wide screens). */
const steps = [
  "bg-paper lg:min-h-[410px]",
  "bg-sand lg:min-h-[470px]",
  "surface-navy text-on-navy-body lg:min-h-[530px]",
] as const;

/** Three packages as rising steps, then how the work happens. No prices. */
export function AutomationPackages() {
  return (
    <>
      <Section id="packages" labelledBy="packages-heading">
        <SectionIntro
          id="packages-heading"
          heading={automationPackages.heading}
          lead={automationPackages.lead}
        />
        <div className="mt-13 grid items-end lg:grid-cols-3">
          {automationPackages.items.map((item, i) => {
            const navy = i === steps.length - 1;
            return (
              <article
                key={item.title}
                className={cn(
                  "flex h-full flex-col border-t-6 border-gold px-6 py-8.5 sm:px-8 lg:h-auto",
                  steps[i],
                )}
              >
                <h3 className={cn("text-[31px]", !navy && "text-navy")}>{item.title}</h3>
                <p className="mt-3.5 text-lg">{item.text}</p>
                <p className="mt-3">{item.fit}</p>
                <CheckList items={item.includes} className="mt-auto pt-6.5 font-medium" />
              </article>
            );
          })}
        </div>
      </Section>
      <Section tone="navy" labelledBy="steps-heading">
        <h2 id="steps-heading" className="max-w-[700px]">
          {automationSteps.heading}
        </h2>
        <RuledSteps steps={automationSteps.steps} size="compact" className="mt-12" />
      </Section>
    </>
  );
}
