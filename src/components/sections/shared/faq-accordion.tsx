"use client";

import { MinusIcon, PlusIcon } from "@phosphor-icons/react/dist/ssr";
import { Accordion as AccordionPrimitive } from "radix-ui";

/**
 * FAQ accordion (Radix, single + collapsible, first item open). Height
 * animates via tw-animate-css using --radix-accordion-content-height; the
 * plus icon rotates 45° into a cross when open. 2px navy top border on the
 * list, line-warm dividers.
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
          <AccordionPrimitive.Content className="overflow-hidden data-open:animate-accordion-down motion-reduce:data-open:animate-none data-closed:animate-accordion-up motion-reduce:data-closed:animate-none">
            <p className="m-0 max-w-[640px] pb-6 text-body">{item.answer}</p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
