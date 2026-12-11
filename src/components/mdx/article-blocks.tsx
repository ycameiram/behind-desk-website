import {
  ArticleIcon,
  CalculatorIcon,
  CompassIcon,
  InfoIcon,
  SparkleIcon,
  WarningIcon,
} from "@phosphor-icons/react/dist/ssr";
import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { ArrowLabel } from "@/components/ui/arrow-label";
import { Icon } from "@/components/ui/icon";
import { IconBadge } from "@/components/ui/icon-badge";
import { articleBodyCopy } from "@/content/insights";
import { cn } from "@/lib/utils";

import { isInternalHref } from "./mdx-link";

/** <KeyTakeaway>: paper panel, navy tile with a gold sparkle, gold eyebrow. */
export function KeyTakeaway({ children }: { children?: ReactNode }) {
  return (
    <aside className="mt-2 mb-7 flex max-w-[680px] gap-4 rounded-card-sm bg-paper px-[26px] py-6">
      <IconBadge icon={SparkleIcon} variant="tile-navy-sm" />
      <div className="min-w-0">
        <p className="m-0 text-xs font-bold tracking-[0.14em] text-gold-text uppercase">
          {articleBodyCopy.keyTakeaway}
        </p>
        <div className="mt-1.5 text-[17px] leading-[1.6] font-medium text-navy [&>p]:m-0 [&>p]:text-[17px] [&>p]:leading-[1.6] [&>p]:text-navy">
          {children}
        </div>
      </div>
    </aside>
  );
}

/** <Callout tone="note|warning">: a bordered note, or a gold-tint warning. */
export function Callout({
  tone = "note",
  children,
}: {
  tone?: "note" | "warning";
  children?: ReactNode;
}) {
  const warning = tone === "warning";
  return (
    <aside
      className={cn(
        "mb-7 flex max-w-[680px] gap-3 rounded-tile border px-[18px] py-4 text-base leading-[1.6]",
        warning ? "border-gold-line bg-gold-tint text-ink" : "border-line text-body",
      )}
    >
      <Icon
        icon={warning ? WarningIcon : InfoIcon}
        weight="duotone"
        className={cn("mt-[3px] size-[18px]", warning ? "text-gold-text" : "text-navy")}
      />
      <div className="min-w-0 [&>p]:m-0 [&>p]:text-base [&>p]:leading-[1.6] [&>p]:text-inherit">
        <span className="sr-only">{warning ? articleBodyCopy.warning : articleBodyCopy.note} </span>
        {children}
      </div>
    </aside>
  );
}

function ctaIcon(href: string) {
  if (href.includes("calculator")) return CalculatorIcon;
  if (href.startsWith("/insights/")) return ArticleIcon;
  return CompassIcon;
}

/**
 * <InlineCta href label text>: the board's navy link card. The whole card
 * is the link; the gold label's arrow nudges on hover.
 */
export function InlineCta({ href, label, text }: { href: string; label: string; text: string }) {
  const className =
    "card-lift group/arrow mt-2 mb-7 flex max-w-[680px] flex-wrap items-center justify-between gap-4 rounded-card border border-navy bg-navy px-[26px] py-6 text-white no-underline [--focus-ring:var(--color-gold)] hover:text-white";
  const content = (
    <>
      <span className="flex min-w-0 flex-[1_1_280px] items-center gap-3.5">
        <IconBadge icon={ctaIcon(href)} variant="tile-raised-sm" />
        <span className="text-base leading-[1.5] font-semibold">{text}</span>
      </span>
      <span className="text-[15px] font-bold text-gold">
        <ArrowLabel label={`${label} →`} />
      </span>
    </>
  );
  if (isInternalHref(href)) {
    return (
      <Link href={href as Route} className={className}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
      <span className="sr-only"> {articleBodyCopy.newTab}</span>
    </a>
  );
}
