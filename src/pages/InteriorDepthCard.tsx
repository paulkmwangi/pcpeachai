import { useState } from "react";
import type { PointerEvent, ReactNode } from "react";
import { motion, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "../components/ui/usePrefersReducedMotion";
import "./interior-depth-card.css";

type InteriorDepthCardProps = {
  children: ReactNode;
  className: string;
  delay?: number;
};

const beforeReveal = { opacity: 0, y: 22 };
const afterReveal = { opacity: 1, y: 0 };

export function InteriorDepthCard({ children, className, delay = 0 }: InteriorDepthCardProps) {
  const reducedMotion = usePrefersReducedMotion();
  const canObserveViewport = typeof IntersectionObserver !== "undefined";
  const canAnimate = !reducedMotion && canObserveViewport;
  const [visibility, setVisibility] = useState<"pending" | "visible" | "offscreen">("pending");
  const rotateX = useSpring(0, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 22 });

  function tilt(event: PointerEvent<HTMLElement>) {
    if (reducedMotion || event.pointerType !== "mouse") return;
    if (event.target instanceof Element && event.target.closest("a, button, input, select, textarea")) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateX.set(-Math.max(-0.5, Math.min(0.5, y)) * 12);
    rotateY.set(Math.max(-0.5, Math.min(0.5, x)) * 14);
  }

  function resetTilt() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.article
      className="inner-depth-card"
      data-floating={canAnimate && visibility === "visible" ? "true" : undefined}
      style={{ animationDelay: `${delay}s` }}
      initial={canAnimate ? beforeReveal : false}
      animate={canAnimate && visibility === "pending" ? beforeReveal : afterReveal}
      transition={{ duration: canAnimate ? 0.55 : 0, delay: canAnimate ? delay : 0, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ amount: 0.2 }}
      onViewportEnter={canObserveViewport ? () => setVisibility("visible") : undefined}
      onViewportLeave={canObserveViewport ? () => setVisibility("offscreen") : undefined}
      onPointerMove={tilt}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      onFocusCapture={() => {
        if (visibility === "pending") setVisibility("visible");
        resetTilt();
      }}
    >
      <div className="inner-depth-card__lift">
        <motion.div className={`${className} inner-depth-card__surface`} style={reducedMotion ? undefined : { rotateX, rotateY }}>
          {children}
        </motion.div>
      </div>
    </motion.article>
  );
}
