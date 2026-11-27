import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import "./reveal-heading.css";

type RevealHeadingProps = {
  as?: "h1" | "h2" | "h3";
  className?: string;
  id?: string;
  children: string;
};

export function RevealHeading({ as: Heading = "h2", className, id, children }: RevealHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    const words = heading.querySelectorAll("[data-reveal-word]");
    const media = gsap.matchMedia(heading);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(words, { yPercent: 105, opacity: 0 });
      const animation = gsap.to(words, {
        yPercent: 0,
        opacity: 1,
        duration: 0.64,
        stagger: 0.045,
        ease: "power3.out",
        paused: true,
        clearProps: "transform,opacity",
      });

      if (typeof IntersectionObserver === "undefined") {
        animation.play();
        return;
      }

      const observer = new IntersectionObserver(([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        animation.play();
      }, { threshold: 0.15 });

      observer.observe(heading);
      return () => observer.disconnect();
    });

    return () => media.revert();
  }, [children, Heading]);

  return (
    <Heading ref={headingRef} id={id} className={className} aria-label={children}>
      {children.split(" ").map((word, index) => (
        <span key={index} aria-hidden="true">
          {index > 0 && " "}<span className="reveal-heading__mask"><span data-reveal-word>{word}</span></span>
        </span>
      ))}
    </Heading>
  );
}
