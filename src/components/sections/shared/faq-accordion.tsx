"use client";

import { MinusIcon, PlusIcon } from "@phosphor-icons/react/dist/ssr";
import { Accordion as AccordionPrimitive } from "radix-ui";

/**
 * FAQ accordion (Radix, single + collapsible, first item open). Every answer
 * stays in the HTML (forceMount), so crawlers that don't run JavaScript can read
 * it; closed ones are hidden from sight, the keyboard and screen readers. The
 * height moves on an inner grid because Radix switches off transitions on the
 * panel itself. The plus icon turns into a minus when open. 2px navy top border
 * on the list, line-warm dividers.
 */
export function FaqAccordion({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      defaultValue="faq-0"
      className="border-t-2 border-navy"
    >
      {items.map((item, i) => (
        <AccordionPrimitive.Item
          key={item.question}
          value={`faq-${i}`}
          className="border-b border-line-warm"
        >
          <AccordionPrimitive.Header className="m-0">
            <AccordionPrimitive.Trigger className="group flex min-h-18 w-full items-center justify-between gap-5 py-4.5 text-left font-sans text-[19px] leading-[1.35] font-semibold tracking-normal text-navy">
              {item.question}
              <span
                aria-hidden="true"
                className="grid size-6 flex-none place-items-center text-gold-text *:col-start-1 *:row-start-1 *:transition-[opacity,transform] *:duration-300 *:ease-out motion-reduce:*:transition-none"
              >
                <PlusIcon
                  size={22}
                  className="group-data-open:rotate-90 group-data-open:opacity-0"
                />
                <MinusIcon
                  size={22}
                  className="-rotate-90 opacity-0 group-data-open:rotate-0 group-data-open:opacity-100"
                />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content forceMount className="group/answer data-closed:invisible">
            <div className="visible grid grid-rows-[1fr] transition-[grid-template-rows,visibility] duration-200 ease-out group-data-closed/answer:invisible group-data-closed/answer:grid-rows-[0fr] motion-reduce:transition-none">
              <div className="min-h-0 overflow-hidden">
                <p className="m-0 max-w-[640px] pb-6 text-body">{item.answer}</p>
              </div>
            </div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
