import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * False during the server render and while React hydrates the page, true
 * afterwards. Gate anything that depends on the browser (a media query such
 * as reduced motion, storage) behind it when it changes what is rendered:
 * the first browser render must match the server HTML, or React throws a
 * hydration error and re-renders the whole section.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
