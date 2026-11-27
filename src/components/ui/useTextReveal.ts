import { useLayoutEffect } from "react";
import type { RefObject } from "react";
import { gsap } from "gsap";

export function useTextReveal(scope: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const section = scope.current;
    if (!section) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-hero-line]", {
        yPercent: 104,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
      gsap.from("[data-hero-copy]", {
        y: 16,
        opacity: 0,
        duration: 0.65,
        delay: 0.35,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }, section);

    return () => media.revert();
  }, [scope]);
}
