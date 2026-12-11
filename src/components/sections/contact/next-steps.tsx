import { RevealItem, Stagger } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { contactGoodToKnow, contactNextSteps, contactPlaceholderValues } from "@/content/contact";
import { fillPlaceholders } from "@/lib/placeholders";
import { cn } from "@/lib/utils";

const dev = process.env.NODE_ENV !== "production";

/**
 * Beside the form: "What happens next" (numbered steps on a connecting line,
 * staggering in on scroll) and "Good to know". Rows holding a placeholder
 * are dropped in production.
 */
export function ContactAside({ className }: { className?: string }) {
  const fill = (text: string) => fillPlaceholders(text, contactPlaceholderValues, dev);
  const steps = contactNextSteps.steps.flatMap((step) => {
    const title = fill(step.title);
    return title ? [{ ...step, title }] : [];
  });
  const { hours, location, privacy } = contactGoodToKnow;
  const hoursText = fill(hours.text);
  const city = fill(location.city) ?? "";

  return (
    <aside aria-labelledby="contact-next-heading" className={cn("flex flex-col gap-9", className)}>
      <div>
        <Eyebrow id="contact-next-heading" className="mb-3.5">
          {contactNextSteps.eyebrow}
        </Eyebrow>
        <Stagger as="ol" className="m-0 flex list-none flex-col p-0">
          {steps.map((step, i) => (
            <RevealItem as="li" key={step.text} className="flex gap-4">
              <span aria-hidden="true" className="flex flex-col items-center">
                <span className="flex size-9 flex-none items-center justify-center rounded-full bg-navy font-serif text-[17px] font-semibold text-gold">
                  {i + 1}
                </span>
                <span
                  className={cn(
                    "min-h-5 w-px flex-1",
                    i < steps.length - 1 ? "bg-line" : "bg-transparent",
                  )}
                />
              </span>
              <span className="pb-[22px]">
                <span className="mt-[7px] block text-base font-bold text-navy">{step.title}</span>
                <span className="mt-1 block text-[15px] leading-[1.55] text-body">{step.text}</span>
              </span>
            </RevealItem>
          ))}
        </Stagger>
      </div>
      <div className="flex flex-col gap-[18px] border-t border-line-soft pt-7">
        <Eyebrow>{contactGoodToKnow.eyebrow}</Eyebrow>
        {hoursText && (
          <Row icon={hours.icon}>
            <strong className="text-navy">{hours.label}</strong> {hoursText}
          </Row>
        )}
        <Row icon={location.icon}>
          <strong className="text-navy">{location.label}</strong> {city}
          {location.text}
        </Row>
        <Row icon={privacy.icon}>
          {privacy.before}
          <a
            href={privacy.link.href}
            className="text-navy underline underline-offset-2 hover:text-gold-text"
          >
            {privacy.link.label}
          </a>
          {privacy.after}
        </Row>
      </div>
    </aside>
  );
}

function Row({
  icon,
  children,
}: {
  icon: Parameters<typeof Icon>[0]["icon"];
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3">
      <Icon icon={icon} size="md" weight="duotone" className="mt-0.5 flex-none text-navy" />
      <p className="text-[15px] leading-[1.55] text-body">{children}</p>
    </div>
  );
}
