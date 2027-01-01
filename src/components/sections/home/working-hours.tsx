"use client";

import { m } from "motion/react";
import { useCallback, useRef, useState } from "react";

import { worldSection } from "@/content/home";
import { useNearViewport } from "@/lib/hooks/use-near-viewport";
import { useNow } from "@/lib/hooks/use-now";
import { tween } from "@/lib/motion";
import { BASE_ZONE, dayPosition, localTime, workingBlocks } from "@/lib/working-hours";

/**
 * Business hours in the places we serve, on one Manila day, with a gold mark
 * at this moment. The clock starts in the browser, once the chart is about a
 * screen away: reading six time zones is slow on a phone and would hold up the
 * page while it loads. Until then the rows keep their size, so nothing jumps.
 */
export function WorkingHours() {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  useNearViewport(
    ref,
    useCallback(() => setNear(true), []),
  );
  const now = useNow(near);
  const here = now === null ? BASE_ZONE : Intl.DateTimeFormat().resolvedOptions().timeZone;
  const rows = [{ name: worldSection.here, zone: here || BASE_ZONE }, ...worldSection.places];

  return (
    <figure ref={ref}>
      <div role="img" aria-label={worldSection.chartLabel}>
        {rows.map(({ name, zone }, row) => (
          <div key={name} className="flex items-center gap-4 border-b border-line-warm py-3">
            <div className="w-[104px] flex-none sm:w-[170px]">
              <div className="leading-[1.3] font-semibold text-navy">{name}</div>
              <div className="min-h-[21px] text-sm leading-normal text-muted">
                {now !== null && localTime(zone, now)}
              </div>
            </div>
            <div className="relative h-[30px] flex-1 overflow-hidden rounded-[4px] bg-bubble">
              {now !== null &&
                workingBlocks(zone, now).map((block) => (
                  <m.span
                    key={block.start}
                    className="absolute inset-y-0 origin-left bg-navy"
                    style={{ left: `${block.start * 100}%`, width: `${block.width * 100}%` }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ ...tween(0.6), delay: row * 0.05 }}
                  />
                ))}
              {now !== null && (
                <span
                  className="absolute inset-y-0 -ml-0.5 w-1 bg-gold"
                  style={{ left: `${dayPosition(now) * 100}%` }}
                />
              )}
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-3.5 text-sm leading-normal text-muted">
        {worldSection.note}
      </figcaption>
    </figure>
  );
}
