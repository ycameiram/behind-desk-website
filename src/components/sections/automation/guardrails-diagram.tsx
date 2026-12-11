import { RevealItem, Stagger } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { automationGuardrails } from "@/content/automation";
import { cn } from "@/lib/utils";

const { diagram } = automationGuardrails;

function Node({
  icon,
  label,
  highlight,
}: {
  icon: typeof diagram.question.icon;
  label: string;
  highlight?: boolean;
}) {
  return (
    <RevealItem
      className={cn(
        "flex w-full max-w-[320px] items-center gap-3 rounded-tile border bg-navy px-4 py-3.5",
        highlight ? "border-gold" : "border-navy-border",
      )}
    >
      <Icon icon={icon} size="md" weight="duotone" className="text-gold" />
      <span className="text-[15px] font-semibold">{label}</span>
    </RevealItem>
  );
}

function Branch({
  label,
  steps,
  confident,
}: {
  label: string;
  steps: readonly string[];
  confident: boolean;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <RevealItem
        as="span"
        className={cn("text-xs font-bold", confident ? "text-gold" : "text-on-navy-body")}
      >
        {label}
      </RevealItem>
      <RevealItem className="rounded-panel bg-navy-raised p-3 text-sm">{steps[0]}</RevealItem>
      <RevealItem
        className={cn(
          "rounded-panel p-3 text-sm font-semibold",
          confident ? "bg-gold text-navy-deep" : "bg-white text-navy",
        )}
      >
        {steps[1]}
      </RevealItem>
    </div>
  );
}

/**
 * "HOW AN AI ASSISTANT DECIDES" (Automation.dc.html): an HTML/CSS flow in
 * one role="img" with a full-sentence label. Nodes rise in sequence and the
 * connectors draw in (transform only); the two branches stay side by side
 * down to 360px.
 */
export function GuardrailsDiagram() {
  return (
    <div
      role="img"
      aria-label={diagram.ariaLabel}
      className="min-w-0 flex-[1_1_440px] rounded-[20px] bg-navy-deep dot-grid p-6 text-white sm:p-8"
    >
      <div className="text-xs font-semibold tracking-[0.14em] text-gold">{diagram.heading}</div>
      <Stagger className="mt-[22px] flex flex-col items-center">
        <Node {...diagram.question} />
        <RevealItem as="span" variant="draw-down" className="h-[22px] w-0.5 bg-navy-edge" />
        <Node {...diagram.check} highlight />
        <RevealItem as="span" variant="draw-down" className="h-[22px] w-0.5 bg-navy-edge" />
        <RevealItem as="span" variant="draw" className="h-0.5 w-full bg-navy-edge" />
        <div className="grid w-full grid-cols-2 gap-3 pt-[18px]">
          <Branch {...diagram.confident} confident />
          <Branch {...diagram.unsure} confident={false} />
        </div>
      </Stagger>
      <p className="m-0 mt-[18px] text-xs text-on-navy-dim">{diagram.note}</p>
    </div>
  );
}
