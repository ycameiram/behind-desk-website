import { contactFaq, contactPlaceholderValues } from "@/content/contact";
import { fillPlaceholders } from "@/lib/placeholders";

/**
 * The contact FAQs with {replyTime} filled in, for the accordion and the
 * FAQPage JSON-LD. In production an answer that would still show a
 * placeholder is dropped whole; development keeps it, brackets and all.
 */
export function contactFaqItems(dev: boolean): { question: string; answer: string }[] {
  return contactFaq.items.flatMap((item) => {
    const answer = fillPlaceholders(item.answer, contactPlaceholderValues, dev);
    return answer ? [{ question: item.question, answer }] : [];
  });
}
