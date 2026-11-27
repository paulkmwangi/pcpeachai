import { useCallback, useState } from "react";
import { ClipboardCheck, Headset, TrendingUp, Workflow } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { RevealHeading } from "../../components/ui/RevealHeading";
import { ScrollReveal } from "../../components/ui/ScrollReveal";
import { WorkflowCanvas } from "../../components/workflows/WorkflowCanvas";
import "./workflow-design.css";

const workflows = [
  { id: "support", label: "Support", description: "Triage requests", slug: "customer-support", icon: Headset },
  { id: "sales", label: "Sales", description: "Draft follow-ups", slug: "sales-assistant", icon: TrendingUp },
  { id: "operations", label: "Operations", description: "Route approvals", slug: "workflow-agent", icon: ClipboardCheck },
] as const;

type BoardWorkflow = (typeof workflows)[number];

export function WorkflowDesign() {
  const { key, search } = useLocation();
  const [selection, setSelection] = useState<{ locationKey: string; workflow: BoardWorkflow }>();
  const [paused, setPaused] = useState(false);
  const [holdSelection, setHoldSelection] = useState(false);
  const requestedId = new URLSearchParams(search).get("workflow");
  const requested = workflows.find(({ id }) => id === requestedId) ?? workflows[0];
  const selected = selection?.locationKey === key ? selection.workflow : requested;
  const advanceWorkflow = useCallback(() => {
    const next = workflows[(workflows.indexOf(selected) + 1) % workflows.length];
    setSelection((current) => {
      if (current?.locationKey === key && current.workflow !== selected) return current;
      return { locationKey: key, workflow: next };
    });
  }, [key, selected]);

  return (
    <section
      id="workflow-design"
      className="workflow-design"
      aria-labelledby="workflow-design-title"
      onFocusCapture={({ target }) => setHoldSelection(target.matches(":focus-visible, .workflow-design__agent-link"))}
      onBlurCapture={({ currentTarget, relatedTarget }) => {
        if (!currentTarget.contains(relatedTarget)) setHoldSelection(false);
      }}
    >
      <div className="site-container">
        <header className="workflow-design__intro">
          <div>
            <p className="workflow-design__kicker"><Workflow size={17} aria-hidden="true" /> Workflow design</p>
            <RevealHeading id="workflow-design-title">See how the work moves.</RevealHeading>
          </div>
          <p className="workflow-design__description">
            Watch each workflow run, or choose one to inspect its steps and see what your team receives at the end.
          </p>
        </header>

        <ScrollReveal className="workflow-design__studio">
          <div className="workflow-design__library">
            <p className="workflow-design__library-title">Workflows</p>
            <div className="workflow-design__choices" role="group" aria-label="Choose a workflow">
              {workflows.map((workflow) => {
                const Icon = workflow.icon;

                return (
                  <button
                    key={workflow.id}
                    type="button"
                    className="workflow-design__choice"
                    aria-pressed={selected.id === workflow.id}
                    onClick={() => setSelection({ locationKey: key, workflow })}
                  >
                    <span className="workflow-design__choice-icon" data-scenario={workflow.id}>
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <strong>{workflow.label}</strong>
                      <span className="workflow-design__choice-description">{workflow.description}</span>
                    </span>
                  </button>
                );
              })}
            </div>
            <Link className="workflow-design__agent-link" to={`/agents/${selected.slug}`}>
              Explore this agent
            </Link>
          </div>

          <div className="workflow-design__canvas">
            <WorkflowCanvas
              scenario={selected.id}
              autoplay={{ paused, onPauseChange: setPaused, holdSelection, onNext: advanceWorkflow }}
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
