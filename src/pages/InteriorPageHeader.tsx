import { useRef } from "react";
import type { ReactNode } from "react";
import { useInView } from "framer-motion";
import { RevealHeading } from "../components/ui/RevealHeading";
import { ScrollReveal } from "../components/ui/ScrollReveal";
import { usePrefersReducedMotion } from "../components/ui/usePrefersReducedMotion";
import { HeroWorkflowBackground } from "../sections/home/HeroWorkflowBackground";
import "./interior.css";

type InteriorPageHeaderProps = {
  label: string;
  title: string;
  description: string;
  visual?: ReactNode;
};

export function InteriorPageHeader({ label, title, description, visual }: InteriorPageHeaderProps) {
  const backdrop = useRef<HTMLDivElement>(null);
  const inView = useInView(backdrop, { amount: 0.2 });
  const reducedMotion = usePrefersReducedMotion();

  const copy = (
    <>
      <ScrollReveal as="p" className="inner-label">{label}</ScrollReveal>
      <RevealHeading as="h1" className="inner-title">{title}</RevealHeading>
      <ScrollReveal as="p" className="inner-intro" delay={0.12}>{description}</ScrollReveal>
    </>
  );

  return (
    <header className={visual ? "inner-masthead inner-masthead--workflow" : "inner-masthead"}>
      {visual && <HeroWorkflowBackground playing={inView && !reducedMotion} />}
      <div className="inner-wrap inner-masthead-copy" ref={visual ? backdrop : undefined}>
        {visual ? <div>{copy}</div> : copy}
        {visual}
      </div>
    </header>
  );
}
