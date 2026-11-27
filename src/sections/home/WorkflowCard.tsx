import { useState } from "react";
import type { PointerEvent } from "react";
import { motion, useSpring } from "framer-motion";
import { Check, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { RevealHeading } from "../../components/ui/RevealHeading";
import { usePrefersReducedMotion } from "../../components/ui/usePrefersReducedMotion";
import type { WorkflowAgent } from "../../data/workflowExamples";
import { WorkflowTypingDemo } from "./WorkflowTypingDemo";
import "./workflow-card-motion.css";

const settledStage = { rotateY: 0, rotateX: 0, y: 0, opacity: 1 };
const settledStep = { opacity: 1, y: 0 };
const cardEase = [0.22, 1, 0.36, 1] as const;

function WorkflowPreview({ agent }: { agent: WorkflowAgent }) {
  const reduceMotion = usePrefersReducedMotion();
  const canObserveViewport = typeof IntersectionObserver !== "undefined";
  const canReveal = !reduceMotion && canObserveViewport;
  const [stageInView, setStageInView] = useState(false);
  const rotateX = useSpring(0, { stiffness: 210, damping: 23 });
  const rotateY = useSpring(0, { stiffness: 210, damping: 23 });

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    rotateX.set((0.5 - (event.clientY - bounds.top) / bounds.height) * 15);
    rotateY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 18);
  }

  function resetTilt() {
    rotateX.set(0);
    rotateY.set(0);
  }

  const stages = [
    { icon: Zap, label: "Trigger", detail: agent.trigger },
    { icon: agent.icon, label: "Agent action", detail: agent.action },
    { icon: Check, label: "Team review", detail: agent.result },
  ];

  return (
    <div
      className={`showcase-workflow-visual showcase-visual-${agent.accent} workflow-visual-depth`}
      onPointerMove={tilt}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
    >
      <motion.div
        className="showcase-flow-stage workflow-float-stage"
        data-floating={canReveal && stageInView ? "true" : undefined}
        initial={canReveal ? { rotateY: -16, rotateX: 10, y: 19, opacity: 0.55 } : false}
        animate={canReveal ? undefined : settledStage}
        whileInView={canReveal ? settledStage : undefined}
        viewport={{ amount: 0.3 }}
        onViewportEnter={canObserveViewport ? () => setStageInView(true) : undefined}
        onViewportLeave={canObserveViewport ? () => setStageInView(false) : undefined}
        transition={{ duration: reduceMotion ? 0 : 0.65, ease: cardEase }}
      >
        <div className="workflow-float-plane">
          <motion.div className="showcase-flow-preview" style={reduceMotion ? undefined : { rotateX, rotateY }}>
            <p>Workflow steps</p>
            <ol>
              {stages.map(({ icon: Icon, label, detail }, index) => (
                <motion.li
                  key={label}
                  initial={canReveal ? { opacity: 0, y: 18 } : false}
                  animate={canReveal ? undefined : settledStep}
                  whileInView={canReveal ? settledStep : undefined}
                  viewport={{ once: true }}
                  style={reduceMotion ? undefined : { z: 14 + index * 9 }}
                  transition={{ duration: reduceMotion ? 0 : 0.44, delay: reduceMotion ? 0 : 0.07 * index }}
                >
                  <span className="showcase-flow-icon"><Icon size={17} aria-hidden="true" /></span>
                  <div><span>{label}</span><strong>{detail}</strong></div>
                </motion.li>
              ))}
            </ol>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export function WorkflowCard({ agent, announceStatus }: { agent: WorkflowAgent; announceStatus: boolean }) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className="showcase-workflow-card workflow-depth-card"
      initial={reduceMotion ? false : { opacity: 0.48, y: 20, rotateX: -7, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      style={reduceMotion ? undefined : { transformPerspective: 1400 }}
      transition={{ duration: reduceMotion ? 0 : 0.5, ease: cardEase }}
    >
      <div className="showcase-workflow-copy">
        <RevealHeading as="h3">{agent.headline}</RevealHeading>
        <p>{agent.description}</p>
        <Link className="showcase-button showcase-button-outline" to={`/agents/${agent.slug}`}>
          Explore this agent
        </Link>
      </div>
      <WorkflowPreview agent={agent} />
      <div className="showcase-workflow-demo">
        <WorkflowTypingDemo
          title={agent.tab}
          trigger={agent.trigger}
          action={agent.action}
          result={agent.result}
          announceStatus={announceStatus}
        />
      </div>
    </motion.div>
  );
}
