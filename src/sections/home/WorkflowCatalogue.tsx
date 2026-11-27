import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { motion, useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { RevealHeading } from "../../components/ui/RevealHeading";
import { usePrefersReducedMotion } from "../../components/ui/usePrefersReducedMotion";
import { workflowAgents } from "../../data/workflowExamples";
import { WorkflowCard } from "./WorkflowCard";
import { WorkflowMarquee } from "./WorkflowMarquee";
import { useWorkflowScroll } from "./useWorkflowScroll";

const rotationDuration = 8000;

export function WorkflowCatalogue() {
  const [activeTab, setActiveTab] = useState(0);
  const [rotationPaused, setRotationPaused] = useState(false);
  const [holdingSelection, setHoldingSelection] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const [pointerInside, setPointerInside] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => typeof document === "undefined" || !document.hidden);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const rotation = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const rotationControl = useRef<HTMLButtonElement>(null);
  const inView = useInView(stage, { amount: 0.25 });
  const reduceMotion = usePrefersReducedMotion();
  const canRotate = !reduceMotion && workflowAgents.length > 1;
  const selectFromScroll = useCallback((index: number) => {
    setHoldingSelection(false);
    setActiveTab(index);
  }, []);
  const { pinned, progress, scrolling } = useWorkflowScroll(rotation, stage, canRotate, workflowAgents.length, selectFromScroll);
  const pausedByUser = rotationPaused || holdingSelection;
  const isRotating = canRotate && !pausedByUser && !focusInside && !pointerInside && !scrolling && pageVisible && inView;

  useEffect(() => {
    if (!inView) setHoldingSelection(false);
  }, [inView]);

  useEffect(() => {
    function updateVisibility() {
      setPageVisible(!document.hidden);
    }

    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    if (!isRotating) return;

    const timer = window.setTimeout(() => {
      if (!document.hidden) setActiveTab((index) => (index + 1) % workflowAgents.length);
    }, rotationDuration);

    return () => window.clearTimeout(timer);
  }, [activeTab, isRotating]);

  function selectTab(index: number) {
    setHoldingSelection(true);
    setActiveTab(index);
  }

  function toggleRotation() {
    setRotationPaused(!pausedByUser);
    setHoldingSelection(false);
  }

  function pauseWhileHovering(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "touch") setPointerInside(true);
  }

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const lastTab = workflowAgents.length - 1;
    let next = index;

    switch (event.key) {
      case "ArrowRight":
        next = index === lastTab ? 0 : index + 1;
        break;
      case "ArrowLeft":
        next = index === 0 ? lastTab : index - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = lastTab;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectTab(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="workflows" className="showcase-workflows" aria-labelledby="showcase-workflows-title">
      <div className="showcase-container">
        <div className="showcase-section-intro">
          <div>
            <p className="showcase-kicker">Workflow catalogue</p>
            <RevealHeading id="showcase-workflows-title">Give repeat work a better rhythm.</RevealHeading>
          </div>
          <p>Explore what an agent can do for your team, from the event that starts a workflow to the action your team reviews.</p>
        </div>

        <div className="showcase-marquee-slot"><WorkflowMarquee /></div>

        <div
          ref={rotation}
          className="showcase-rotation"
          data-scroll-sequence={pinned}
          onFocusCapture={(event) => {
            const target = event.target;
            const pointerFocusedTab = target.getAttribute("role") === "tab" && !target.matches(":focus-visible");
            setFocusInside(!pointerFocusedTab && !rotationControl.current?.contains(target));
          }}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocusInside(false);
          }}
        >
          <div ref={stage} className="showcase-rotation-stage">
            <div className="showcase-rotation-toolbar">
              {canRotate && (
                <button
                  ref={rotationControl}
                  type="button"
                  className="showcase-rotation-toggle workflow-motion-control"
                  aria-label={pausedByUser ? "Resume automatic workflow rotation" : "Pause automatic workflow rotation"}
                  aria-controls="workflow-tabs"
                  onClick={toggleRotation}
                >
                  {pausedByUser ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
                  {pausedByUser ? "Resume rotation" : "Pause rotation"}
                </button>
              )}
              <div
                id="workflow-tabs"
                className="showcase-tabs"
                role="tablist"
                aria-label="Workflow categories"
                onPointerEnter={pauseWhileHovering}
                onPointerLeave={() => setPointerInside(false)}
              >
                {workflowAgents.map(({ slug, icon: Icon, tab }, index) => (
                  <button
                    key={slug}
                    ref={(button) => { tabs.current[index] = button; }}
                    type="button"
                    id={`showcase-tab-${slug}`}
                    role="tab"
                    tabIndex={index === activeTab ? 0 : -1}
                    aria-selected={index === activeTab}
                    aria-controls={`showcase-panel-${slug}`}
                    onClick={() => selectTab(index)}
                    onKeyDown={(event) => moveTab(event, index)}
                  >
                    <Icon size={18} aria-hidden="true" />
                    {tab}
                    {isRotating && index === activeTab && (
                      <motion.span
                        className="showcase-rotation-progress"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: rotationDuration / 1000, ease: "linear" }}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div
              className="showcase-rotation-content"
              onPointerEnter={pauseWhileHovering}
              onPointerLeave={() => setPointerInside(false)}
              onPointerCancel={() => setPointerInside(false)}
              onPointerDown={(event) => {
                if (event.pointerType === "touch") setHoldingSelection(true);
              }}
            >
              {workflowAgents.map((agent, index) => (
                <div
                  key={agent.slug}
                  id={`showcase-panel-${agent.slug}`}
                  role="tabpanel"
                  aria-labelledby={`showcase-tab-${agent.slug}`}
                  tabIndex={0}
                  hidden={index !== activeTab}
                >
                  {index === activeTab && <WorkflowCard agent={agent} announceStatus={!canRotate || pausedByUser || focusInside} />}
                </div>
              ))}
            </div>
            {pinned && (
              <div className="showcase-sequence-progress" aria-hidden="true">
                <motion.span style={{ scaleX: progress }} />
              </div>
            )}
          </div>
        </div>

        <Link className="showcase-all-workflows" to="/agents">Browse all agents</Link>
      </div>
    </section>
  );
}
