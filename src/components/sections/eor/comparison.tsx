"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useState } from "react";

import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { eorComparison } from "@/content/eor";
import { tween } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * E9 — EOR vs outsourcing vs contractor (EOR.dc.html). A real table with
 * the EOR column highlighted from lg; below lg a segmented control shows
 * one model at a time (no sideways scrolling). Only one version is in the
 * accessibility tree at a time (the other is display:none).
 */
export function EorComparison() {
  const [model, setModel] = useState(0);
  const reduced = useReducedMotion();

  return (
    <section aria-labelledby="comparison-heading">
      <Container className="pt-16 pb-10 md:pt-26">
        <Reveal>
          <Eyebrow className="mb-4">{eorComparison.eyebrow}</Eyebrow>
          <h2 id="comparison-heading" className="max-w-[820px] text-balance">
            {eorComparison.heading}
          </h2>
          <p className="mt-[18px] mb-0 max-w-[720px] text-[17px] leading-[1.6] text-pretty text-body">
            {eorComparison.lead}
          </p>
        </Reveal>

        {/* lg+: the full table, EOR column washed gold. */}
        <Reveal className="mt-9 overflow-hidden rounded-card border border-line max-lg:hidden">
          <table className="w-full border-collapse text-left text-[15px]">
            <thead>
              <tr className="bg-paper">
                <th scope="col" className="w-[22%] px-6 py-[18px]"><span className="sr-only">Comparison area</span></th>
                {eorComparison.models.map((name) => (
                  <th
                    key={name}
                    scope="col"
                    className="px-6 py-[18px] font-serif text-xl font-semibold text-navy"
                  >
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {eorComparison.rows.map((row) => (
                <tr key={row.k} className="border-t border-line-soft">
                  <th scope="row" className="px-6 py-4 align-top font-semibold text-navy">
                    {row.k}
                  </th>
                  {row.cells.map((cell, i) => (
                    <td
                      key={cell}
                      className={cn("px-6 py-4 align-top text-body", i === 0 && "bg-gold-wash")}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        {/* Below lg: pick a model, read one column. */}
        <div className="mt-8 lg:hidden">
          <div className="grid grid-cols-1 gap-2 min-[480px]:grid-cols-3" role="group" aria-label={eorComparison.eyebrow}>
            {eorComparison.models.map((name, i) => (
              <button
                key={name}
                type="button"
                aria-pressed={model === i}
                onClick={() => setModel(i)}
                className={cn(
                  "min-h-11 cursor-pointer rounded-button border-[1.5px] px-3 py-3 text-sm font-semibold transition-colors duration-200",
                  model === i
                    ? "border-navy bg-navy text-white"
                    : "border-line-chip bg-white text-navy hover:border-navy",
                )}
              >
                {name}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <m.dl
              key={model}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={reduced ? { duration: 0 } : tween(0.35)}
              className={cn(
                "m-0 mt-3 rounded-card border p-5",
                model === 0 ? "border-line bg-gold-wash" : "border-line bg-white",
              )}
            >
              {eorComparison.rows.map((row) => (
                <div key={row.k} className="border-b border-line-soft py-3 first:pt-0 last:border-0 last:pb-0">
                  <dt className="text-sm font-semibold text-navy">{row.k}</dt>
                  <dd className="m-0 mt-1 text-[15px] leading-[1.55] text-body">
                    {row.cells[model]}
                  </dd>
                </div>
              ))}
            </m.dl>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
