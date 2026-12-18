/**
 * "Ask about my business" on AI & Automation fills the consultation form's
 * type of business. The two live in different parts of the page, so they
 * talk through one window event.
 */
const EVENT = "behinddesk:consult-business";

export function requestBusiness(business: string, target: EventTarget = window): void {
  target.dispatchEvent(new CustomEvent<string>(EVENT, { detail: business }));
}

/** Calls `onRequest` for each request; returns the unsubscribe function. */
export function onBusinessRequest(
  onRequest: (business: string) => void,
  target: EventTarget = window,
): () => void {
  const listener = (event: Event) => {
    const { detail } = event as CustomEvent<unknown>;
    if (typeof detail === "string") onRequest(detail);
  };
  target.addEventListener(EVENT, listener);
  return () => target.removeEventListener(EVENT, listener);
}
