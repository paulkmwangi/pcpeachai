import { useEffect, useId, useRef, useState } from "react";
import { Check, ClipboardCheck, FileText, Inbox, Pause, Play, Sparkles, Square, Workflow } from "lucide-react";
import { usePrefersReducedMotion } from "../ui/usePrefersReducedMotion";
import "./workflow-canvas.css";

const scenarios = {
  support: {
    title: "Customer support",
    steps: [
      { title: "New ticket", detail: "A customer asks to change the delivery address on their order." },
      { title: "Support agent", detail: "The agent checks the order and shipping policy, then drafts a reply." },
      { title: "Review reply", detail: "A teammate checks the proposed response against the order details." },
      { title: "Queue draft", detail: "“Could you share your order number so we can check whether your address can still be changed?”" },
    ],
  },
  sales: {
    title: "Sales follow-up",
    steps: [
      { title: "New lead", detail: "A prospect asks for pricing before an upcoming call." },
      { title: "Sales agent", detail: "The agent gathers the account notes and prepares a tailored follow-up." },
      { title: "Review details", detail: "The account owner confirms the pricing and next steps." },
      { title: "Queue follow-up", detail: "“I’ve prepared the pricing overview. Is Thursday still a good time to talk?”" },
    ],
  },
  operations: {
    title: "Operations approvals",
    steps: [
      { title: "New request", detail: "A new software renewal request arrives ahead of its deadline." },
      { title: "Ops agent", detail: "The agent gathers the renewal details and finds the budget owner." },
      { title: "Budget review", detail: "The budget owner reviews the request and decides whether to approve it." },
      { title: "Record decision", detail: "“Renewal approved for Friday. Please confirm the purchase and update the record.”" },
    ],
  },
} as const;

const stages = [
  { label: "Trigger", icon: Inbox },
  { label: "AI agent", icon: Sparkles },
  { label: "Human review", icon: ClipboardCheck },
  { label: "Output", icon: FileText },
] as const;

const waiting = -2;
const ready = -1;
const totalSteps = stages.length;
const phaseDelay = 680;
const outputDelay = 4200;

export type WorkflowScenario = keyof typeof scenarios;

type WorkflowCanvasProps = {
  scenario: WorkflowScenario;
  compact?: boolean;
  autoplay?: {
    paused: boolean;
    onPauseChange: (paused: boolean) => void;
    holdSelection: boolean;
    onNext: () => void;
  };
};

export function WorkflowCanvas({ scenario, compact = false, autoplay }: WorkflowCanvasProps) {
  return <WorkflowGraph key={`${scenario}:${compact}:${Boolean(autoplay)}`} scenario={scenario} compact={compact} autoplay={autoplay} />;
}

function WorkflowGraph({ scenario, compact, autoplay }: WorkflowCanvasProps & { compact: boolean }) {
  const canvas = useRef<HTMLElement>(null);
  const headingId = useId();
  const inspectorId = useId();
  const reduceMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => typeof document === "undefined" || !document.hidden);
  const [phase, setPhase] = useState(compact || autoplay ? waiting : ready);
  const [selected, setSelected] = useState<number | null>(null);
  const [requested, setRequested] = useState(false);
  const workflow = scenarios[scenario];
  const autoMode = reduceMotion ? undefined : autoplay;
  const playbackPaused = Boolean(autoMode && (autoMode.paused || selected !== null));
  const canAdvance = visible && (!autoMode || pageVisible);
  const awaitingManualRun = autoplay && reduceMotion && !requested;
  const displayedPhase = compact && reduceMotion ? totalSteps : awaitingManualRun ? ready : phase;
  const running = displayedPhase >= 0 && displayedPhase < totalSteps;
  const complete = displayedPhase === totalSteps;
  const shouldAdvance = displayedPhase === waiting || running;
  const inspectedIndex = selected ?? Math.min(totalSteps - 1, Math.max(0, displayedPhase));
  const selectedStep = workflow.steps[inspectedIndex];
  const Heading = compact ? "h2" : "h3";
  const Node = compact ? "div" : "button";
  const onNext = autoMode?.onNext;
  const holdSelection = autoMode?.holdSelection;

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.3);
    }, { threshold: 0.3 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!onNext) return;
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, [onNext]);

  useEffect(() => {
    if ((!canAdvance && !requested) || !shouldAdvance || playbackPaused) return;

    const next = reduceMotion ? totalSteps : phase === waiting ? 0 : phase + 1;
    const delay = reduceMotion ? 0 : phase === waiting ? 260 : phaseDelay;
    const timer = window.setTimeout(() => setPhase(next), delay);
    return () => window.clearTimeout(timer);
  }, [canAdvance, phase, playbackPaused, reduceMotion, requested, shouldAdvance]);

  useEffect(() => {
    if (!onNext || !canAdvance || !complete || playbackPaused || holdSelection) return;

    const timer = window.setTimeout(onNext, outputDelay);
    return () => window.clearTimeout(timer);
  }, [canAdvance, complete, holdSelection, onNext, playbackPaused]);

  function toggleRun() {
    if (autoMode) {
      if (playbackPaused) setSelected(null);
      autoMode.onPauseChange(!playbackPaused);
      return;
    }

    setRequested(!running);
    if (running) {
      setPhase(ready);
      return;
    }

    setSelected(null);
    setPhase(reduceMotion ? totalSteps : 0);
  }

  const RunIcon = autoMode && !playbackPaused ? Pause : !autoMode && running ? Square : Play;
  const autoplayLabel = playbackPaused ? "Resume" : "Pause";
  const manualLabel = running ? "Stop preview" : complete ? "Run again" : "Run preview";
  const runLabel = autoMode ? autoplayLabel : manualLabel;
  const status = complete ? "Preview complete" : playbackPaused ? "Paused" : running ? "In progress" : displayedPhase === waiting ? "Queued" : "Ready to preview";

  return (
    <section ref={canvas} className="workflow-canvas" data-compact={compact} data-visible={canAdvance} data-paused={playbackPaused} aria-labelledby={headingId}>
      <header className="workflow-canvas__header">
        <div className="workflow-canvas__heading">
          <span className="workflow-canvas__mark"><Workflow size={19} aria-hidden="true" /></span>
          <div>
            <p className="workflow-canvas__label">Workflow preview</p>
            <Heading id={headingId}>{workflow.title}</Heading>
          </div>
        </div>
        {!compact && (
          <button className="workflow-canvas__run" type="button" onClick={toggleRun}>
            <RunIcon size={15} aria-hidden="true" />
            {runLabel}
          </button>
        )}
      </header>

      <ol className="workflow-canvas__nodes" role="list" aria-label="Connected workflow steps">
        {workflow.steps.map(({ title }, index) => {
          const { icon: Icon, label } = stages[index];
          const state = index < displayedPhase ? "complete" : index === displayedPhase ? "active" : "ready";
          const edgeState = displayedPhase > index + 1 ? "complete" : displayedPhase === index + 1 ? "active" : "ready";
          const controls = compact ? undefined : {
            type: "button" as const,
            "aria-pressed": index === inspectedIndex,
            "aria-controls": inspectorId,
            onClick: () => setSelected(index),
          };

          return (
            <li className="workflow-canvas__stage" key={title}>
              <Node
                {...controls}
                className="workflow-canvas__node"
                data-state={state}
                aria-current={state === "active" ? "step" : undefined}
              >
                <span className="workflow-canvas__node-icon"><Icon size={17} aria-hidden="true" /></span>
                <span className="workflow-canvas__node-copy">
                  <span className="workflow-canvas__type">{label}</span>
                  <strong>{title}</strong>
                </span>
                {state === "complete" && <Check className="workflow-canvas__check" size={13} aria-hidden="true" />}
              </Node>
              {index < totalSteps - 1 && (
                <span className="workflow-canvas__wire" data-state={edgeState} aria-hidden="true">
                  <span className="workflow-canvas__signal" />
                </span>
              )}
            </li>
          );
        })}
      </ol>

      <footer className="workflow-canvas__footer">
        <div id={inspectorId} className="workflow-canvas__inspector" aria-live={selected === null ? "off" : "polite"} aria-atomic="true">
          {!compact && <p className="workflow-canvas__inspector-title">{selectedStep.title}</p>}
          <p>{selectedStep.detail}</p>
        </div>
        <p className="workflow-canvas__status" data-state={complete ? "complete" : running ? "running" : "ready"}>
          {complete ? <Check size={15} aria-hidden="true" /> : <span aria-hidden="true" />}
          {status}
        </p>
      </footer>
      {!compact && (
        <p className="workflow-canvas__announcement" role="status">
          {requested && complete ? `${workflow.title} preview complete.` : ""}
        </p>
      )}
    </section>
  );
}
