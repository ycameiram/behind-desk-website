"use client";

import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr";
import { m } from "motion/react";
import { useId, useMemo, useState } from "react";

import { Icon } from "@/components/ui/icon";
import { useScrollSpy } from "@/lib/hooks/use-scroll-spy";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** One entry; `number` (e.g. "01") shows in gold before the text. */
export type TocHeading = { id: string; text: string; number?: string };

type TocProps = { headings: readonly TocHeading[]; heading: string };

/** Gold section number before an entry's text, when given. */
function TocNumber({ number }: { number?: string }) {
  if (!number) return null;
  return <span className="min-w-5 font-semibold text-gold-text">{number}</span>;
}

/**
 * Sticky "On this page" (lg and up; articles and legal pages): scroll-spy
 * highlights the section in view with aria-current="location"; the gold
 * left border is a layoutId indicator on the shared spring. Links are
 * plain anchors, so smooth scrolling follows the site's reduced-motion
 * rule (html scroll-behavior).
 */
export function TableOfContents({
  headings,
  heading,
  offset = 140,
}: TocProps & {
  /** Distance from the viewport top at which a section counts as current. */
  offset?: number;
}) {
  const ids = useMemo(() => headings.map((h) => h.id), [headings]);
  const active = useScrollSpy(ids, offset);
  return (
    <nav aria-label={heading}>
      <p className="m-0 border-b border-line-soft pb-3 text-xs font-semibold tracking-[0.14em] text-muted uppercase">
        {heading}
      </p>
      <ol className="m-0 mt-3 flex list-none flex-col gap-0.5 p-0">
        {headings.map((h) => {
          const on = h.id === active;
          return (
            <li key={h.id} className="relative">
              {on && (
                <m.span
                  layoutId="toc-indicator"
                  transition={spring}
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-0.5 bg-gold"
                />
              )}
              <a
                href={`#${h.id}`}
                aria-current={on ? "location" : undefined}
                className={cn(
                  "flex gap-2.5 border-l-2 border-line-soft py-2 pl-3.5 text-sm leading-[1.4] no-underline transition-colors duration-200 motion-reduce:transition-none",
                  on ? "font-semibold text-navy" : "text-muted hover:text-navy",
                )}
              >
                <TocNumber number={h.number} />
                {h.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * Below lg: "On this page" as a disclosure above the body. The chevron
 * turns with the shared spring; the list shows instantly (no height
 * animation) and fades in.
 */
export function TableOfContentsDisclosure({ headings, heading }: TocProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <nav aria-label={heading} className="rounded-card-sm border border-line bg-white">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-12 w-full items-center justify-between gap-3 px-4 text-left text-sm font-semibold tracking-[0.14em] text-navy uppercase"
      >
        {heading}
        <m.span animate={{ rotate: open ? 180 : 0 }} transition={spring} className="flex">
          <Icon icon={CaretDownIcon} size="sm" weight="bold" />
        </m.span>
      </button>
      <m.ol
        id={panelId}
        hidden={!open}
        initial={false}
        animate={{ opacity: open ? 1 : 0 }}
        className="m-0 list-none border-t border-line-soft px-4 py-2"
      >
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center gap-2.5 text-[15px] text-navy no-underline hover:text-gold-text"
            >
              <TocNumber number={h.number} />
              {h.text}
            </a>
          </li>
        ))}
      </m.ol>
    </nav>
  );
}
