"use client";

import { PlusIcon } from "@phosphor-icons/react/dist/ssr";
import { Accordion as AccordionPrimitive } from "radix-ui";

/**
 * FAQ accordion (Radix, single + collapsible, first item open). Height
 * animates via tw-animate-css using --radix-accordion-content-height; the
 * plus icon rotates 45° into a cross when open. 1px navy top border on the
 * list, line-warm dividers (Main.dc.html FAQ).
 */
export function FaqAccordion({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      defaultValue="faq-0"
      className="border-t border-navy"
    >
      {items.map((item, i) => (
        <AccordionPrimitive.Item
          key={item.question}
          value={`faq-${i}`}
          className="border-b border-line-warm"
        >
          <AccordionPrimitive.Header className="m-0">
            <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between gap-5 py-6 text-left text-lg font-semibold text-navy">
              {item.question}
              <span
                aria-hidden="true"
                className="flex size-[34px] flex-none items-center justify-center rounded-full border border-line-chip text-gold-text transition-transform duration-300 ease-out group-data-open:rotate-45 motion-reduce:transition-none"
              >
                <PlusIcon size={18} weight="regular" />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden data-open:animate-accordion-down data-closed:animate-accordion-up motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none">
            <p className="m-0 max-w-[680px] pb-6 text-base leading-[1.65] text-body">
              {item.answer}
            </p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
