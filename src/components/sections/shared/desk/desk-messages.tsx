"use client";

import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { m } from "motion/react";
import { useEffect, useState } from "react";

import { Icon } from "@/components/ui/icon";
import { type DeskMessage, deskDemoCopy } from "@/content/shared/desk-demo";
import { messageVariants, TYPING_MS, typingDot } from "@/lib/motion";
import { cn } from "@/lib/utils";

type DeskMessagesProps = {
  messages: readonly DeskMessage[];
  /** How many have been sent so far. */
  shown: number;
  /** While the demo plays: a reply shows typing dots before it appears. */
  typing?: boolean;
  /** What the business gained, shown under the chat once it is complete. */
  result: string;
  /** Off while the demo plays by itself, so screen readers are not talked over. */
  announce?: boolean;
};

/**
 * The customer's chat. Each reply says who answered it. On wide screens,
 * messages still to come keep their space, so nothing moves when one lands;
 * on narrow ones the chat grows. Screen readers hear the newest one while
 * it is paused.
 */
export function DeskMessages({
  messages,
  shown,
  typing = false,
  result,
  announce = true,
}: DeskMessagesProps) {
  const newest = messages[shown - 1];
  // The reply whose dots have finished; any other business reply types first.
  const [typed, setTyped] = useState<string | null>(null);
  const isTyping = typing && newest?.from === "business" && typed !== newest.text;

  useEffect(() => {
    if (!isTyping || !newest) return;
    const id = window.setTimeout(() => setTyped(newest.text), TYPING_MS);
    return () => window.clearTimeout(id);
  }, [isTyping, newest]);

  const complete = shown >= messages.length && !isTyping;

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-3">
      {messages.map((message, i) => {
        const sent = i < shown;
        const dots = isTyping && i === shown - 1;
        const visible = sent && !dots;
        const customer = message.from === "customer";
        return (
          <div
            key={message.text}
            className={cn(
              "relative flex max-w-[440px] flex-col",
              customer ? "items-start self-start" : "items-end self-end",
              !sent && "max-lg:hidden",
            )}
          >
            <m.div
              initial={false}
              animate={visible ? "visible" : "hidden"}
              variants={messageVariants}
              aria-hidden={visible ? undefined : true}
              className={cn(
                "rounded-card-sm px-4.5 py-3.5 text-[17px] leading-[1.45]",
                customer
                  ? "origin-bottom-left bg-bubble text-navy"
                  : "origin-bottom-right bg-navy text-white",
                !visible && "pointer-events-none",
              )}
            >
              {message.text}
            </m.div>
            {message.by && (
              <m.p
                initial={false}
                animate={visible ? "visible" : "hidden"}
                variants={messageVariants}
                aria-hidden={visible ? undefined : true}
                className="mt-1.5 flex items-center gap-1.5 text-sm text-muted"
              >
                <span aria-hidden="true" className="size-1.5 rounded-full bg-gold-text" />
                {message.by}
              </m.p>
            )}
            {dots && <TypingDots />}
          </div>
        );
      })}
      <m.div
        initial={false}
        animate={complete ? "visible" : "hidden"}
        variants={messageVariants}
        aria-hidden={complete ? undefined : true}
        className={cn(
          "mt-3 flex items-start gap-3 border-t border-line pt-4",
          !complete && "max-lg:hidden",
        )}
      >
        <Icon
          icon={CheckCircleIcon}
          size="lg"
          weight="duotone"
          className="mt-0.5 flex-none text-gold-text"
        />
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-gold-text uppercase">
            {deskDemoCopy.result}
          </p>
          <p className="mt-1 font-semibold text-navy">{result}</p>
        </div>
      </m.div>
      <p aria-live={announce ? "polite" : "off"} className="sr-only">
        {complete ? `${newest?.text ?? ""} ${deskDemoCopy.result}: ${result}` : newest?.text}
      </p>
    </div>
  );
}

/** "Typing…" before a reply: three pulsing dots where the reply will land. */
function TypingDots() {
  return (
    <span
      aria-hidden="true"
      className="absolute top-0 right-0 flex gap-1.5 rounded-card-sm bg-navy px-4.5 py-4.5"
    >
      {[0, 1, 2].map((i) => (
        <m.span key={i} className="size-2 rounded-full bg-white" {...typingDot(i)} />
      ))}
    </span>
  );
}
