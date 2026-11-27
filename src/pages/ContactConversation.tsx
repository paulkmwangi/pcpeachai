import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, CircleDollarSign, Copy, Layers3, LockKeyhole, MessageSquare, MonitorPlay, Send, Workflow } from "lucide-react";
import { usePrefersReducedMotion } from "../components/ui/usePrefersReducedMotion";
import "./contact-conversation.css";

const topics = {
  automate: {
    icon: Workflow,
    title: "Automate a task",
    description: "Find a place to start.",
    question: "Which task keeps coming back?",
    guidance: "Tell us what starts the task, where it gets stuck, or what a good result would look like.",
    opening: "I’d like to discuss automating a recurring task.",
    prompts: [
      { label: "Triage requests", note: "We want to route incoming requests to the right person." },
      { label: "Draft follow-ups", note: "We want to draft follow-ups for our team to review." },
      { label: "Track approvals", note: "We want to track requests that are waiting for approval." },
    ],
  },
  demo: {
    icon: MonitorPlay,
    title: "See a walkthrough",
    description: "Follow an agent’s work.",
    question: "What would you like to see?",
    guidance: "Pick something you’d like to see in a walkthrough, or tell us how your team works today.",
    opening: "I’d like a walkthrough of how a PcPeach AI agent works.",
    prompts: [
      { label: "Run a workflow", note: "I’d like to follow a workflow from the first request to the final result." },
      { label: "See a review step", note: "I’d like to see how a teammate can review or change an agent’s output." },
      { label: "Connect our tools", note: "I’d like to see how an agent can use the tools we already have." },
    ],
  },
  pricing: {
    icon: CircleDollarSign,
    title: "Discuss pricing",
    description: "Scope the work together.",
    question: "What should we scope?",
    guidance: "A rough idea of the process, tools, or people involved is enough to start.",
    opening: "I’d like to discuss scope and pricing for an AI workflow.",
    prompts: [
      { label: "One process", note: "We’d like to start with one recurring process." },
      { label: "Several workflows", note: "We have several workflows that need to share information." },
      { label: "Phased rollout", note: "We’d like to start small and plan a phased rollout." },
    ],
  },
  other: {
    icon: MessageSquare,
    title: "Something else",
    description: "Bring your own question.",
    question: "What’s on your mind?",
    guidance: "Tell us what you’d like to discuss with the team.",
    opening: "I’d like to talk with the PcPeach team.",
    prompts: [
      { label: "Custom project", note: "I have a custom project I’d like to discuss." },
      { label: "Partnership", note: "I’d like to explore working together as partners." },
      { label: "General question", note: "I have a general question about PcPeach and its AI agents." },
    ],
  },
} as const;

const topicOrder = ["automate", "demo", "pricing", "other"] as const;
const steps = ["Topic", "Details", "Brief"] as const;
const noteLimit = 400;
const configuredEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim();
const contactEmail = configuredEmail && /^[^\s@<>?&]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(configuredEmail)
  ? configuredEmail.split("@").map(encodeURIComponent).join("@")
  : undefined;

export type ContactTopic = (typeof topicOrder)[number];

type ContactConversationProps = {
  initialTopic?: ContactTopic;
  context?: string;
  onTopicChange: (topic: ContactTopic | undefined) => void;
};

function selectCopyField(field: HTMLTextAreaElement | null) {
  if (!field) return;
  field.focus();
  field.select();
  field.setSelectionRange(0, field.value.length);
}

function ConversationBrief({ topic, context, note, onBack, onReset }: {
  topic: ContactTopic;
  context?: string;
  note: string;
  onBack: () => void;
  onReset: () => void;
}) {
  const copyField = useRef<HTMLTextAreaElement>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "manual">("idle");
  const selection = topics[topic];
  const details = note.trim();
  const brief = ["Hi PcPeach team,", selection.opening, context && `Starting point — ${context}`, details]
    .filter(Boolean).join("\n\n");
  const subject = `PcPeach enquiry — ${selection.title}`;
  const emailDraft = `mailto:${contactEmail ?? ""}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;

  useEffect(() => {
    if (copyStatus === "manual") selectCopyField(copyField.current);
  }, [copyStatus]);

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("manual");
      selectCopyField(copyField.current);
    }
  }

  return (
    <>
      <dl className="contact-conversation__brief">
        <div><dt>Conversation</dt><dd>{selection.title}</dd></div>
        {context && <div><dt>Starting point</dt><dd>{context}</dd></div>}
        {details && <div><dt>Your notes</dt><dd>{details}</dd></div>}
      </dl>
      {copyStatus === "manual" && (
        <textarea ref={copyField} className="contact-conversation__copy-field" aria-label="Copyable conversation brief" value={brief} rows={4} readOnly />
      )}
      <div className="contact-conversation__actions">
        <button className="contact-conversation__button contact-conversation__button--text" type="button" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" /> Edit details
        </button>
        <button className="contact-conversation__button contact-conversation__button--secondary" type="button" onClick={copyBrief}>
          {copyStatus === "copied" ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
          {copyStatus === "copied" ? "Copied" : "Copy brief"}
        </button>
        <a className="contact-conversation__button contact-conversation__button--primary" href={emailDraft}>
          <Send size={16} aria-hidden="true" /> Send brief
        </a>
      </div>
      <p className="contact-conversation__status" role="status">
        {copyStatus === "copied" && "Brief copied."}
        {copyStatus === "manual" && "Brief selected. Use your device’s copy command."}
      </p>
      <button className="contact-conversation__button contact-conversation__button--text" type="button" onClick={onReset}>
        Start over
      </button>
    </>
  );
}

export function ContactConversation({ initialTopic, context, onTopicChange }: ContactConversationProps) {
  const headingId = useId();
  const noteId = useId();
  const choiceName = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const noteField = useRef<HTMLTextAreaElement>(null);
  const focusHeading = useRef(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [topic, setTopic] = useState(initialTopic);
  const [note, setNote] = useState("");
  const reducedMotion = usePrefersReducedMotion();
  const selection = topic ? topics[topic] : undefined;
  let title = "What would you like to discuss?";
  let intro = "Choose the conversation that fits what you’re working on.";
  if (stepIndex === 1 && selection) {
    title = selection.question;
    intro = selection.guidance;
  }
  if (stepIndex === 2) {
    title = "Your conversation brief";
    intro = contactEmail
      ? "Send brief opens a draft addressed to our team in your email app."
      : "Send brief opens an email draft. Add the recipient in your email app.";
  }

  useLayoutEffect(() => {
    if (!focusHeading.current) return;
    heading.current?.focus();
    focusHeading.current = false;
  }, [stepIndex]);

  function goToStep(next: number) {
    focusHeading.current = true;
    setStepIndex(next);
  }

  function restart() {
    setTopic(initialTopic);
    onTopicChange(initialTopic);
    setNote("");
    goToStep(0);
  }

  return (
    <section className="contact-conversation" aria-labelledby={headingId}>
      <div className="contact-conversation__progress">
        <ol className="contact-conversation__steps" aria-label="Conversation progress">
          {steps.map((step, index) => (
            <li key={step} data-state={index === stepIndex ? "active" : index < stepIndex ? "done" : "upcoming"} aria-current={index === stepIndex ? "step" : undefined}>
              <span className="contact-conversation__step-number" aria-hidden="true">{index < stepIndex ? <Check size={14} /> : index + 1}</span>
              <span className="contact-conversation__step-label">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <motion.div
        key={stepIndex}
        className="contact-conversation__body"
        initial={reducedMotion ? false : { opacity: 0, y: 7 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.24, ease: "easeOut" }}
      >
        <h2 ref={heading} id={headingId} className="contact-conversation__heading" tabIndex={-1}>{title}</h2>
        <p className="contact-conversation__intro">{intro}</p>
        {stepIndex === 0 && (
          <>
            {context && <p className="contact-conversation__context"><Layers3 size={15} aria-hidden="true" /> {context}</p>}
            <fieldset className="contact-conversation__choices">
              <legend className="contact-conversation__sr-only">Conversation topic</legend>
              {topicOrder.map((key) => {
                const { title, description, icon: Icon } = topics[key];
                return (
                  <label key={key} className="contact-conversation__choice" data-selected={topic === key}>
                    <input className="contact-conversation__sr-only" name={choiceName} type="radio" value={key} checked={topic === key} onChange={() => { setTopic(key); onTopicChange(key); }} />
                    <span className="contact-conversation__choice-icon"><Icon size={19} aria-hidden="true" /></span>
                    <span className="contact-conversation__choice-copy"><strong>{title}</strong><span>{description}</span></span>
                  </label>
                );
              })}
            </fieldset>
            <div className="contact-conversation__actions">
              <button className="contact-conversation__button contact-conversation__button--primary" type="button" onClick={() => goToStep(1)} disabled={!topic}>
                Continue <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </>
        )}
        {stepIndex === 1 && selection && (
          <>
            <div className="contact-conversation__prompts" role="group" aria-label="Suggested details">
              {selection.prompts.map((prompt) => {
                const nextNote = [note.trim(), prompt.note].filter(Boolean).join("\n");
                return (
                  <button key={prompt.label} type="button" className="contact-conversation__prompt" disabled={note.includes(prompt.note) || nextNote.length > noteLimit} onClick={() => { setNote(nextNote); noteField.current?.focus(); }}>
                    {prompt.label}
                  </button>
                );
              })}
            </div>
            <label className="contact-conversation__label" htmlFor={noteId}>Workflow notes <span>(optional)</span></label>
            <textarea ref={noteField} id={noteId} className="contact-conversation__note" value={note} maxLength={noteLimit} rows={4} onChange={(event) => setNote(event.target.value)} />
            <span className="contact-conversation__count" aria-hidden="true">{note.length} / {noteLimit}</span>
            <div className="contact-conversation__actions">
              <button className="contact-conversation__button contact-conversation__button--text" type="button" onClick={() => goToStep(0)}>
                <ArrowLeft size={16} aria-hidden="true" /> Back
              </button>
              <button className="contact-conversation__button contact-conversation__button--primary" type="button" onClick={() => goToStep(2)}>
                Review brief <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </>
        )}
        {stepIndex === 2 && topic && <ConversationBrief topic={topic} context={context} note={note} onBack={() => goToStep(1)} onReset={restart} />}
      </motion.div>

      <p className="contact-conversation__privacy"><LockKeyhole size={14} aria-hidden="true" /> Your brief stays on this page until you share it.</p>
    </section>
  );
}
