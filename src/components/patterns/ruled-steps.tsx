import { DrawRule } from "@/components/motion/draw-rule";
import { RevealItem, Stagger } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type RuledStepsProps = {
  steps: readonly { title: string; text: string }[];
  /** serif: three wide steps. compact: many narrow ones. */
  size?: "serif" | "compact";
  /** Light surfaces use navy rules; the last one turns gold. */
  tone?: "navy" | "light";
  className?: string;
};

/**
 * Numbered steps in a row, each under a rule that draws in as the row comes
 * into view while its text rises in, one step after another. Three wide
 * steps stack on phones; narrow ones pair up.
 */
export function RuledSteps({ steps, size = "serif", tone = "navy", className }: RuledStepsProps) {
  const light = tone === "light";
  const compact = size === "compact";
  return (
    <Stagger
      as="ol"
      className={cn(
        "grid gap-x-10 gap-y-8",
        compact
          ? "grid-cols-2 gap-x-5.5 gap-y-6.5 md:grid-cols-4 xl:grid-cols-7"
          : "md:grid-cols-3",
        className,
      )}
    >
      {steps.map((step, i) => (
        <RevealItem as="li" key={step.title}>
          <DrawRule index={i} className={light && i < steps.length - 1 ? "bg-navy" : undefined} />
          <h3
            className={cn(
              "pt-5",
              compact ? "pt-4 font-sans text-xl font-semibold tracking-normal" : "text-[28px]",
              light && "text-navy",
            )}
          >
            {i + 1}. {step.title}
          </h3>
          <p className={cn("mt-2", compact && "text-base leading-normal")}>{step.text}</p>
        </RevealItem>
      ))}
    </Stagger>
  );
}
