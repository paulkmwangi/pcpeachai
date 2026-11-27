import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ClipboardCheck, GitBranch, Inbox, Layers3, Sparkles, Workflow } from "lucide-react";
import pricingImage from "../assets/pricing-ai-workflow.webp";
import aboutImage from "../assets/about-ai-workflow.webp";
import deskImage from "../assets/hero-business-desk.webp";
import operationsImage from "../assets/hero-business-operations.webp";
import teamImage from "../assets/hero-business-team.webp";
import { usePrefersReducedMotion } from "../components/ui/usePrefersReducedMotion";
import { HeroPhotoDeck } from "../sections/home/HeroPhotoDeck";
import "./interior-workflow.css";

const scenes = {
  pricing: {
    photos: [
      { src: pricingImage, alt: "Glass AI processor branching into several connected workflow tiles", position: "38% 50%" },
      { src: deskImage, alt: "A teammate mapping a process at their desk", position: "50% 50%" },
      { src: operationsImage, alt: "Colleagues planning a rollout together", position: "58% 50%" },
    ],
    stages: [
      { icon: Workflow, label: "Scope", caption: "Define the recurring work." },
      { icon: GitBranch, label: "Tools", caption: "Map the tools and handoffs." },
      { icon: Layers3, label: "Rollout", caption: "Plan the rollout with your team." },
    ],
  },
  about: {
    photos: [
      { src: aboutImage, alt: "Illustration of teammates reviewing a connected AI workflow", position: "50% 47%" },
      { src: teamImage, alt: "Colleagues reviewing work together on a computer", position: "42% 50%" },
      { src: operationsImage, alt: "Colleagues reviewing paperwork beside a laptop", position: "58% 50%" },
    ],
    stages: [
      { icon: Inbox, label: "Intake", caption: "Start with a recurring request." },
      { icon: Sparkles, label: "AI agent", caption: "Gather context and prepare a draft." },
      { icon: ClipboardCheck, label: "Review", caption: "Send the decision to your team." },
    ],
  },
} as const;

const sceneDelay = 4600;

function WorkflowCaption({ text, playing, reducedMotion }: { text: string; playing: boolean; reducedMotion: boolean }) {
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (!playing || length >= text.length) return;
    const timer = window.setTimeout(() => setLength(length + 1), length === 0 ? 150 : 34);
    return () => window.clearTimeout(timer);
  }, [length, playing, text]);

  return (
    <p className="inner-visual__caption">
      <span aria-hidden="true">{text}</span>
      <span>{reducedMotion ? text : text.slice(0, length)}</span>
    </p>
  );
}

export function InteriorWorkflowVisual({ scene }: { scene: keyof typeof scenes }) {
  const visual = useRef<HTMLDivElement>(null);
  const inView = useInView(visual, { amount: 0.2 });
  const { scrollYProgress } = useScroll({ target: visual, offset: ["start end", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 0.6, 1], [12, 0, -20]);
  const reducedMotion = usePrefersReducedMotion();
  const [pageVisible, setPageVisible] = useState(() => typeof document === "undefined" || !document.hidden);
  const [activeIndex, setActiveIndex] = useState(0);
  const { photos, stages } = scenes[scene];
  const playing = inView && pageVisible && !reducedMotion;
  const activeStage = stages[activeIndex];

  useEffect(() => {
    const syncVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setActiveIndex((index) => (index + 1) % stages.length), sceneDelay);
    return () => window.clearTimeout(timer);
  }, [activeIndex, playing, stages.length]);

  return (
    <div ref={visual} className="inner-visual" data-playing={playing} data-active-stage={activeIndex}>
      <motion.div className="inner-visual__photos" style={reducedMotion ? undefined : { y: photoY }}>
        <HeroPhotoDeck photos={photos} activeIndex={activeIndex} />
      </motion.div>
      <div className="inner-visual__board" aria-hidden="true">
        <ol className="inner-visual__stages">
          {stages.map(({ icon: Icon, label }, index) => (
            <li className="inner-visual__stage" key={label} data-state={index === activeIndex ? "active" : index < activeIndex ? "complete" : "ready"}>
              <Icon size={17} />
              <span>{label}</span>
            </li>
          ))}
        </ol>
        <WorkflowCaption key={activeStage.label} text={activeStage.caption} playing={playing} reducedMotion={reducedMotion} />
      </div>
    </div>
  );
}
