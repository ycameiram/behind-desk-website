/**
 * "Apply for this field" on Careers tells the application which field was
 * open, so that field's roles come first in "Position applying for". The two
 * live in different parts of the page, so they talk through one window event.
 */
const EVENT = "behinddesk:careers-field";

export function requestField(field: string, target: EventTarget = window): void {
  target.dispatchEvent(new CustomEvent<string>(EVENT, { detail: field }));
}

/** Calls `onRequest` for each request; returns the unsubscribe function. */
export function onFieldRequest(
  onRequest: (field: string) => void,
  target: EventTarget = window,
): () => void {
  const listener = (event: Event) => {
    const { detail } = event as CustomEvent<unknown>;
    if (typeof detail === "string") onRequest(detail);
  };
  target.addEventListener(EVENT, listener);
  return () => target.removeEventListener(EVENT, listener);
}
