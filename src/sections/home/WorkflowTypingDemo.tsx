import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { CircleCheck, Pause, Play, Terminal } from "lucide-react";
import { usePrefersReducedMotion } from "../../components/ui/usePrefersReducedMotion";
import "./workflow-typing-demo.css";

type WorkflowTypingDemoProps = {
  title: string;
  trigger: string;
  action: string;
  result: string;
  announceStatus?: boolean;
};

const initialCursor = { line: 0, length: 0 };
const loopDelay = 3500;

export function WorkflowTypingDemo({ title, trigger, action, result, announceStatus = true }: WorkflowTypingDemoProps) {
  const headingId = useId();
  const viewportId = useId();
  const demoRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const followOutput = useRef(true);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [cursor, setCursor] = useState(initialCursor);
  const reducedMotion = usePrefersReducedMotion();
  const lines = useMemo(() => [
    { label: "Trigger", content: trigger },
    { label: "Agent action", content: action },
    { label: "Hand-off", content: "Wait for team review" },
    { label: "Expected result", content: result },
  ].map((line) => ({ ...line, characters: Array.from(line.content) })), [trigger, action, result]);
  const complete = cursor.line >= lines.length;
  const canPlay = inView && !paused && !reducedMotion;
  const playing = canPlay && !complete;

  useEffect(() => {
    const demo = demoRef.current;
    if (!demo) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(demo);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!canPlay) return;

    let delay = loopDelay;
    let nextCursor = initialCursor;
    const line = lines[cursor.line];
    if (line) {
      const lineComplete = cursor.length >= line.characters.length;
      delay = lineComplete ? 300 : cursor.length === 0 ? 190 : 24;
      nextCursor = lineComplete ? { line: cursor.line + 1, length: 0 } : { ...cursor, length: cursor.length + 1 };
    }

    const timer = window.setTimeout(() => setCursor(nextCursor), delay);
    return () => window.clearTimeout(timer);
  }, [cursor, lines, canPlay]);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!reducedMotion && followOutput.current && viewport) {
      viewport.scrollTop = viewport.scrollHeight;
    }
  }, [cursor, reducedMotion]);

  function releaseScroll() {
    followOutput.current = false;
  }

  function togglePlayback() {
    if (paused) followOutput.current = true;
    setPaused(!paused);
  }

  let status = "Ready to play";
  if (paused) status = "Paused";
  else if (complete) status = "Run complete";
  else if (playing) status = "Playing run";
  else if (cursor !== initialCursor) status = "Paused";

  return (
    <section ref={demoRef} className="workflow-demo" aria-labelledby={headingId}>
      <header className="workflow-demo__header">
        <span className="workflow-demo__icon"><Terminal size={19} aria-hidden="true" /></span>
        <div className="workflow-demo__heading">
          <p id={headingId}>Workflow run</p>
          <p>{title}</p>
        </div>
        {!reducedMotion && (
          <button
            type="button"
            className="workflow-demo__control"
            onClick={togglePlayback}
            aria-controls={viewportId}
            aria-label={paused ? "Resume workflow run" : "Pause workflow run"}
          >
            {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
            {paused ? "Resume" : "Pause"}
          </button>
        )}
      </header>

      <div
        ref={viewportRef}
        id={viewportId}
        className="workflow-demo__viewport"
        data-animate={!reducedMotion}
        tabIndex={reducedMotion ? undefined : 0}
        role="region"
        aria-label="Workflow run log"
        onFocus={releaseScroll}
        onPointerDown={releaseScroll}
        onWheel={releaseScroll}
      >
        <ol aria-hidden="true" className="workflow-demo__lines" data-playing={playing}>
          {lines.slice(0, reducedMotion ? lines.length : cursor.line + 1).map(({ label, characters }, index) => {
            const activeLine = !reducedMotion && index === cursor.line;
            return (
              <li key={label} className="workflow-demo__line">
                <span className="workflow-demo__label">{label}</span>
                <span className="workflow-demo__output">
                  {characters.slice(0, activeLine ? cursor.length : characters.length).join("")}
                  {activeLine && <span className="workflow-demo__caret" />}
                </span>
              </li>
            );
          })}
        </ol>
        <ol className="workflow-demo__sr-only">
          {lines.map(({ label, content }) => <li key={label}>{label}: {content}</li>)}
        </ol>
      </div>

      <footer className="workflow-demo__footer">
        {!reducedMotion && (
          <span className="workflow-demo__status" role={announceStatus ? "status" : undefined}>
            {complete && !paused && <CircleCheck size={15} aria-hidden="true" />}
            {status}
          </span>
        )}
        <span>Workflow preview</span>
      </footer>
    </section>
  );
}
