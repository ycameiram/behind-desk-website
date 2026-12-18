"use client";

import { m } from "motion/react";
import type { RefObject } from "react";

import type { DeskMessage } from "@/content/shared/desk-demo";
import { messageVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

type DeskMessagesProps = {
  messages: readonly DeskMessage[];
  /** How many have been sent so far. */
  shown: number;
  lastRef: RefObject<HTMLDivElement | null>;
  /** Off while the demo plays by itself, so screen readers are not talked over. */
  announce?: boolean;
};

/**
 * The customer's chat. On wide screens, messages still to come keep their
 * space, so nothing moves when one lands; on narrow ones the chat grows. Screen readers hear the newest one while it is paused.
 */
export function DeskMessages({ messages, shown, lastRef, announce = true }: DeskMessagesProps) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2.5">
      {messages.map((message, i) => {
        const visible = i < shown;
        const customer = message.from === "customer";
        return (
          <m.div
            key={message.text}
            ref={i === shown - 1 ? lastRef : undefined}
            initial={false}
            animate={visible ? "visible" : "hidden"}
            variants={messageVariants}
            aria-hidden={visible ? undefined : true}
            className={cn(
              "max-w-[440px] rounded-card-sm px-4.5 py-3.5 text-[17px] leading-[1.45]",
              customer
                ? "origin-bottom-left self-start bg-bubble text-navy"
                : "origin-bottom-right self-end bg-navy text-white",
              !visible && "pointer-events-none max-lg:hidden",
            )}
          >
            {message.text}
          </m.div>
        );
      })}
      <p aria-live={announce ? "polite" : "off"} className="sr-only">
        {messages[shown - 1]?.text}
      </p>
    </div>
  );
}
