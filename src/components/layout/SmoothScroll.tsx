import { useLayoutEffect } from "react";
import Lenis from "lenis";
import { useLocation } from "react-router-dom";
import { usePrefersReducedMotion } from "../ui/usePrefersReducedMotion";
import "lenis/dist/lenis.css";

export function SmoothScroll() {
  const { key } = useLocation();
  const reduceMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (reduceMotion || typeof ResizeObserver === "undefined") return;

    const scroll = new Lenis({
      autoRaf: true,
      allowNestedScroll: true,
      lerp: 0.14,
    });

    return () => scroll.destroy();
  }, [key, reduceMotion]);

  return null;
}
