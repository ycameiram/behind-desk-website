"use client";

import { m } from "motion/react";
import { useId } from "react";

import { labelClass } from "@/components/ui/field";
import { clientTopicIds, contactTopics, inquiryForm, type ContactTopicId } from "@/content/contact";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/utils";

type TopicCardsProps = { selected: ContactTopicId; onSelect: (topic: ContactTopicId) => void };

/** Four topics; the navy highlight slides to the one you choose. */
export function TopicCards({ selected, onSelect }: TopicCardsProps) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id}>
      <p id={id} className={labelClass}>
        {inquiryForm.topicLegend}
      </p>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {clientTopicIds.map((topicId) => {
          const { icon: TopicIcon, label } = contactTopics[topicId];
          const on = topicId === selected;
          return (
            <button
              key={topicId}
              type="button"
              aria-pressed={on}
              onClick={() => onSelect(topicId)}
              className={cn(
                "relative isolate flex min-h-[92px] flex-col gap-2.5 rounded-button border-[1.5px] border-navy p-3.5 text-left text-base leading-[1.3] font-semibold transition-colors duration-200",
                on ? "text-white" : "text-navy hover:bg-paper",
              )}
            >
              {on && (
                <m.span
                  layoutId={`${id}-topic`}
                  transition={spring}
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rounded-[4px] bg-navy"
                />
              )}
              <TopicIcon
                aria-hidden="true"
                size={28}
                weight="duotone"
                className={on ? "text-gold" : "text-navy"}
              />
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
