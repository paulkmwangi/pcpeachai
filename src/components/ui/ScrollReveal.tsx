import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const elements = { div: motion.div, article: motion.article, aside: motion.aside, p: motion.p };

type ScrollRevealProps = {
  as?: keyof typeof elements;
  className?: string;
  "aria-label"?: string;
  delay?: number;
  children: ReactNode;
};

export function ScrollReveal({ as = "div", delay = 0, ...props }: ScrollRevealProps) {
  const reducedMotion = usePrefersReducedMotion();
  const canAnimate = !reducedMotion && typeof IntersectionObserver !== "undefined";
  const Element = elements[as];

  return (
    <Element
      {...props}
      initial={canAnimate ? { opacity: 0, y: 16 } : false}
      animate={canAnimate ? undefined : { opacity: 1, y: 0 }}
      whileInView={canAnimate ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
