import { useEffect, useId, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, ClipboardCheck, FileText, Headset, Inbox, LoaderCircle, Search, Sparkles, TrendingUp } from "lucide-react";
import { usePrefersReducedMotion } from "../../components/ui/usePrefersReducedMotion";
import "./hero-agent-demo.css";

const scenarios = [
  {
    label: "Support",
    icon: Headset,
    request: "Can I change the address on my order?",
    activity: ["Reading the customer message", "Checking the shipping policy", "Drafting a reply"],
    result: "Reply ready for review",
    draft: "Happy to help. Could you share your order number so I can check whether the address can still be changed?",
  },
  {
    label: "Sales",
    icon: TrendingUp,
    request: "Can you share pricing before our call?",
    activity: ["Reading the lead’s question", "Finding the pricing notes", "Drafting a follow-up"],
    result: "Follow-up ready for review",
    draft: "I can share the pricing overview before our call. Is Thursday still a good time?",
  },
  {
    label: "Operations",
    icon: ClipboardCheck,
    request: "Our design software subscription renews Friday.",
    activity: ["Reading the renewal request", "Finding the budget owner", "Preparing the handoff"],
    result: "Approval handoff ready",
    draft: "The design software renewal is due Friday. Could you review the request and confirm approval?",
  },
] as const;

const steps = [
  { label: "Read", icon: Inbox },
  { label: "Check", icon: Search },
  { label: "Draft", icon: FileText },
] as const;

const phaseDurations = [280, 520, 680, 560] as const;

export function HeroAgentDemo() {
  const headingId = useId();
  const preview = useRef<HTMLElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const [inView, setInView] = useState(false);
  const [run, setRun] = useState({ scenario: 0, phase: -1, startedByUser: false });
  const scenario = scenarios[run.scenario];
  const phase = reduceMotion ? steps.length : run.phase;
  const complete = phase === steps.length;
  const processing = phase >= 0 && !complete;

  useEffect(() => {
    const element = preview.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= 0.3);
    }, { threshold: 0.3 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reduceMotion || run.phase >= steps.length) return;

    const timer = window.setTimeout(() => {
      setRun((current) => current === run ? { ...current, phase: current.phase + 1 } : current);
    }, phaseDurations[run.phase + 1]);
    return () => window.clearTimeout(timer);
  }, [inView, reduceMotion, run]);

  const output = complete ? scenario.result : scenario.activity[phase] ?? "Ready to run";
  const status = complete ? "For review" : processing ? "Working" : "Ready";

  return (
    <section className="hero-agent-demo" ref={preview} aria-labelledby={headingId}>
      <div className="hero-agent-demo__heading">
        <span className="hero-agent-demo__mark"><Sparkles size={19} aria-hidden="true" /></span>
        <div className="hero-agent-demo__title">
          <h2 id={headingId}>Agent workspace</h2>
          <p>Workflow preview</p>
        </div>
        <span className="hero-agent-demo__status" data-state={complete ? "complete" : processing ? "running" : "ready"}>
          <span aria-hidden="true" />{status}
        </span>
      </div>

      <div className="hero-agent-demo__scenarios" role="group" aria-label="Choose a workflow">
        {scenarios.map(({ label, icon: Icon }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === run.scenario}
            onClick={() => setRun({ scenario: index, phase: reduceMotion ? steps.length : 0, startedByUser: true })}
          >
            <Icon size={15} aria-hidden="true" />{label}
          </button>
        ))}
      </div>

      <div className="hero-agent-demo__request">
        <Inbox size={17} aria-hidden="true" />
        <div>
          <p>Incoming request</p>
          <p>{scenario.request}</p>
        </div>
      </div>

      <ol className="hero-agent-demo__steps" aria-label="Workflow steps">
        {steps.map(({ label, icon: Icon }, index) => {
          const state = index < phase ? "complete" : index === phase ? "active" : "pending";
          const StepIcon = state === "complete" ? Check : Icon;
          return (
            <li key={label} data-state={state} aria-current={state === "active" ? "step" : undefined}>
              <span><StepIcon size={14} aria-hidden="true" /></span>{label}
            </li>
          );
        })}
      </ol>

      <div className="hero-agent-demo__result" data-complete={complete}>
        {complete ? <Check size={17} aria-hidden="true" /> : null}
        {processing ? <LoaderCircle size={17} aria-hidden="true" className={inView ? "hero-agent-demo__spinner" : undefined} /> : null}
        {!processing && !complete ? <FileText size={17} aria-hidden="true" /> : null}
        <motion.div
          key={`${run.scenario}-${phase}`}
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <p>{output}</p>
          {complete && <p>{scenario.draft}</p>}
        </motion.div>
      </div>

      <p className="hero-agent-demo__announcement" role="status" aria-atomic="true">
        {run.startedByUser && complete ? `${scenario.label} workflow. ${scenario.result}. ${scenario.draft}` : ""}
      </p>
    </section>
  );
}
