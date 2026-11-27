import { useId, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { BookOpen, GitBranch, Headset, Mail, Pause, Play } from "lucide-react";
import "./workflow-marquee.css";

const capabilities = [
  { icon: Headset, label: "Support replies", color: "peach" },
  { icon: Mail, label: "Sales follow-ups", color: "lilac" },
  { icon: BookOpen, label: "Research briefs", color: "blue" },
  { icon: GitBranch, label: "Operations handoffs", color: "green" },
] as const;

export function WorkflowMarquee() {
  const [paused, setPaused] = useState(false);
  const marquee = useRef<HTMLDivElement>(null);
  const isVisible = useInView(marquee);
  const viewportId = useId();
  const PauseIcon = paused ? Play : Pause;

  return (
    <div ref={marquee} className="workflow-marquee" data-paused={paused} data-visible={isVisible}>
      <div className="workflow-marquee__viewport" id={viewportId}>
        <div className="workflow-marquee__track">
          {[false, true].map((copy) => (
            <ul
              key={String(copy)}
              className="workflow-marquee__items"
              role="list"
              aria-label={copy ? undefined : "Workflow capabilities"}
              aria-hidden={copy || undefined}
            >
              {capabilities.map(({ icon: Icon, label, color }) => (
                <li key={label} className={`workflow-marquee__item workflow-marquee__item--${color}`}>
                  <Icon size={16} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        className="workflow-marquee__toggle workflow-motion-control"
        type="button"
        aria-label="Pause workflow marquee"
        aria-pressed={paused}
        aria-controls={viewportId}
        onClick={() => setPaused((current) => !current)}
      >
        <PauseIcon size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
