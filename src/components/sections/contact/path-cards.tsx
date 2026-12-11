import { CallLink } from "@/components/sections/contact/call-link";
import { ScrollToMessageLink } from "@/components/sections/contact/scroll-to-message-link";
import { IconBadge } from "@/components/ui/icon-badge";
import { siteConfig } from "@/config/site";
import { contactPaths } from "@/content/contact";
import { cn } from "@/lib/utils";

const card =
  "group/arrow card-lift flex h-full flex-col gap-3.5 rounded-[18px] p-6 no-underline sm:p-[30px]";

function Pills({ items, onNavy }: { items: readonly string[]; onNavy?: boolean }) {
  return (
    <span className="mt-0.5 flex flex-wrap gap-2">
      {items.map((pill) => (
        <span
          key={pill}
          className={cn(
            "rounded-full border px-2.5 py-1.5 text-[13px] leading-none",
            onNavy ? "border-navy-line text-on-navy-body" : "border-line text-body",
          )}
        >
          {pill}
        </span>
      ))}
    </span>
  );
}

/**
 * The two ways to get in touch. Each card is one link (title, text, pills
 * and action read as its name). Call first in the DOM, so it leads on mobile.
 */
export function PathCards() {
  const { call, message } = contactPaths;
  return (
    <ul role="list" className="mt-10 grid list-none gap-4 p-0 md:grid-cols-2">
      <li>
        <CallLink
          href={siteConfig.calendlyUrl}
          event="contact_call_click"
          className={cn(card, "bg-navy text-white [--focus-ring:var(--color-gold)]")}
        >
          <span className="flex items-center justify-between gap-3">
            <IconBadge icon={call.icon} variant="tile-raised-lg" />
            <span className="rounded-full bg-gold px-2.5 py-[5px] text-xs font-bold tracking-[0.12em] text-navy-deep">
              {call.badge}
            </span>
          </span>
          <span className="font-serif text-[26px] leading-[1.2] font-medium sm:text-[28px]">
            {call.title}
          </span>
          <span className="text-base leading-[1.6] text-on-navy-body">{call.text}</span>
          <Pills items={call.pills} onNavy />
          <span className="mt-auto pt-1.5 text-base font-bold text-gold">
            {call.action}&nbsp;
            <span aria-hidden="true" className="arrow-nudge-target">
              →
            </span>
            <span className="sr-only"> {call.newTab}</span>
          </span>
        </CallLink>
      </li>
      <li>
        <ScrollToMessageLink className={cn(card, "border border-line bg-white text-ink")}>
          <IconBadge icon={message.icon} variant="tile-tint-xl" />
          <span className="font-serif text-[26px] leading-[1.2] font-medium text-navy sm:text-[28px]">
            {message.title}
          </span>
          <span className="text-base leading-[1.6] text-body">{message.text}</span>
          <Pills items={message.pills} />
          <span className="mt-auto pt-1.5 text-base font-bold text-navy">
            {message.action}&nbsp;
            <span aria-hidden="true" className="arrow-nudge-down-target">
              ↓
            </span>
          </span>
        </ScrollToMessageLink>
      </li>
    </ul>
  );
}
