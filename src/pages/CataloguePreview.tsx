import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, ClipboardCheck, Inbox, Pause, Play, Workflow } from "lucide-react";
import { Link } from "react-router-dom";
import deskPhoto from "../assets/hero-business-desk.webp";
import operationsPhoto from "../assets/hero-business-operations.webp";
import salesPhoto from "../assets/hero-business-sales.webp";
import teamPhoto from "../assets/hero-business-team.webp";
import { usePrefersReducedMotion } from "../components/ui/usePrefersReducedMotion";
import { workflowAgents } from "../data/workflowExamples";
import "./catalogue-preview.css";

const rotationDuration = 7500;
const photoByAgent: Readonly<Record<string, string>> = {
  "customer-support": teamPhoto,
  "sales-assistant": salesPhoto,
  "research-agent": deskPhoto,
  "workflow-agent": operationsPhoto,
};

export function CataloguePreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => typeof document === "undefined" || !document.hidden);
  const preview = useRef<HTMLElement>(null);
  const rotationControl = useRef<HTMLButtonElement>(null);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const prefix = useId();
  const inView = useInView(preview, { amount: 0.25 });
  const reducedMotion = usePrefersReducedMotion();
  const canRotate = workflowAgents.length > 1 && !reducedMotion;
  const rotating = canRotate && inView && pageVisible && !paused && !hovered && !focused;
  const agent = workflowAgents[activeIndex];
  const tabId = (slug: string) => `${prefix}-tab-${slug}`;
  const panelId = `${prefix}-panel`;

  useEffect(() => {
    const updateVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    if (!rotating) return;

    const timer = window.setTimeout(() => {
      if (!document.hidden) setActiveIndex((index) => (index + 1) % workflowAgents.length);
    }, rotationDuration);
    return () => window.clearTimeout(timer);
  }, [activeIndex, rotating]);

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = workflowAgents.length;
    let next: number;

    switch (event.key) {
      case "ArrowLeft":
        next = (index + count - 1) % count;
        break;
      case "ArrowRight":
        next = (index + 1) % count;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = count - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveIndex(next);
    tabs.current[next]?.focus();
  }

  if (!agent) return null;

  const stages = [
    { icon: Inbox, label: "Trigger", text: agent.trigger },
    { icon: agent.icon, label: "Agent action", text: agent.action },
    { icon: ClipboardCheck, label: "Output", text: agent.result },
  ];
  const RotationIcon = paused ? Play : Pause;
  const photo = photoByAgent[agent.slug];

  return (
    <section
      ref={preview}
      className="catalogue-preview"
      data-agent={agent.slug}
      data-rotating={rotating}
      aria-labelledby={`${prefix}-title`}
      onPointerEnter={(event) => { if (event.pointerType !== "touch") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onPointerCancel={() => setHovered(false)}
      onFocusCapture={(event) => setFocused(event.target !== rotationControl.current)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="catalogue-preview__toolbar">
        <h2 id={`${prefix}-title`}><Workflow size={16} aria-hidden="true" /> Workflow preview</h2>
        {canRotate && (
          <button
            ref={rotationControl}
            type="button"
            className="catalogue-preview__rotation workflow-motion-control"
            aria-label={paused ? "Resume preview rotation" : "Pause preview rotation"}
            aria-controls={panelId}
            onClick={() => setPaused((enabled) => !enabled)}
          >
            <RotationIcon size={15} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="catalogue-preview__tabs" role="tablist" aria-label="Preview an agent">
        {workflowAgents.map(({ slug, tab }, index) => (
          <button
            key={slug}
            id={tabId(slug)}
            ref={(button) => { tabs.current[index] = button; }}
            type="button"
            role="tab"
            tabIndex={index === activeIndex ? 0 : -1}
            aria-controls={panelId}
            aria-selected={index === activeIndex}
            onClick={() => setActiveIndex(index)}
            onKeyDown={(event) => moveTab(event, index)}
          >
            {slug === "customer-support" ? "Support" : tab}
            {rotating && index === activeIndex && (
              <motion.span
                className="catalogue-preview__progress"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: rotationDuration / 1000, ease: "linear" }}
                aria-hidden="true"
              />
            )}
          </button>
        ))}
      </div>

      <div id={panelId} className="catalogue-preview__panel" role="tabpanel" aria-labelledby={tabId(agent.slug)} tabIndex={0}>
        <motion.div
          key={agent.slug}
          initial={reducedMotion ? false : { opacity: 0.48, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
        >
          <header className="catalogue-preview__scene">
            {photo && <img src={photo} alt="" className="catalogue-preview__photo" width={1280} height={854} />}
            <div className="catalogue-preview__caption">
              <h3>{agent.name}</h3>
              <p>{agent.tagline}</p>
            </div>
          </header>
          <ol className="catalogue-preview__stage" aria-label="Workflow steps">
            {stages.map(({ icon: Icon, label, text }) => (
              <li key={label}>
                <span className="catalogue-preview__step-icon"><Icon size={15} aria-hidden="true" /></span>
                <div>
                  <span className="catalogue-preview__step-label">{label}</span>
                  <p>{text}</p>
                </div>
                <span className="catalogue-preview__connector" aria-hidden="true" />
              </li>
            ))}
          </ol>
          <div className="catalogue-preview__footer">
            <Link className="catalogue-preview__agent-link" to={`/agents/${agent.slug}`} aria-label={`Explore this agent: ${agent.name}`}>
              Explore this agent <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
