import { useRef } from "react";
import { useInView } from "framer-motion";
import { Bot, Calculator, GitBranch, Layers, ListChecks, MessageSquare, MessagesSquare, Play, Repeat2, Sparkles, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ContactTopic } from "./ContactConversation";
import "./contact-workflow-visual.css";

type WorkflowNode = { icon: LucideIcon; label: string };

const workflows = {
  default: [
    { icon: ListChecks, label: "Your process" },
    { icon: Sparkles, label: "AI agent" },
    { icon: MessagesSquare, label: "Your team" },
  ],
  automate: [
    { icon: Repeat2, label: "Recurring task" },
    { icon: Workflow, label: "Map the steps" },
    { icon: Sparkles, label: "Find a fit" },
  ],
  demo: [
    { icon: Play, label: "Walkthrough" },
    { icon: Bot, label: "See an agent" },
    { icon: MessagesSquare, label: "Ask questions" },
  ],
  pricing: [
    { icon: Layers, label: "Scope the work" },
    { icon: GitBranch, label: "Map the tools" },
    { icon: Calculator, label: "Discuss pricing" },
  ],
  other: [
    { icon: MessageSquare, label: "Your question" },
    { icon: ListChecks, label: "Add context" },
    { icon: MessagesSquare, label: "Next steps" },
  ],
} satisfies Record<ContactTopic | "default", readonly WorkflowNode[]>;

export function ContactWorkflowVisual({ topic }: { topic?: ContactTopic }) {
  const visual = useRef<HTMLOListElement>(null);
  const inView = useInView(visual, { amount: 0.25 });
  const activeTopic = topic ?? "default";

  return (
    <ol ref={visual} className="contact-workflow-visual" data-topic={activeTopic} data-playing={inView} aria-hidden="true">
      {workflows[activeTopic].map(({ icon: Icon, label }) => (
        <li key={label} className="contact-workflow-visual__node">
          <span className="contact-workflow-visual__icon"><Icon size={21} strokeWidth={1.65} /></span>
          <span>{label}</span>
        </li>
      ))}
    </ol>
  );
}
