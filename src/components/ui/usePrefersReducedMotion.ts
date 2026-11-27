import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const preference = window.matchMedia?.(query);
  preference?.addEventListener("change", onChange);
  return () => preference?.removeEventListener("change", onChange);
}

function readPreference() {
  return window.matchMedia?.(query).matches ?? false;
}

function readServerPreference() {
  return true;
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, readPreference, readServerPreference);
}
