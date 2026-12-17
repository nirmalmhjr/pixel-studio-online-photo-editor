import { useSyncExternalStore } from "react";

// biome-ignore lint/suspicious/noEmptyBlockStatements: nothing to subscribe to, the value never changes in the browser
const subscribe = () => () => {};

// false on the server and during hydration, true afterwards in the browser
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}
