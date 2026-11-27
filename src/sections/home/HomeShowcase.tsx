import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ClipboardCheck, Clock, GitBranch, Mail, Plus, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";
import { RevealHeading } from "../../components/ui/RevealHeading";
import { ScrollReveal } from "../../components/ui/ScrollReveal";
import { usePrefersReducedMotion } from "../../components/ui/usePrefersReducedMotion";
import { WorkflowCatalogue } from "./WorkflowCatalogue";
import "./home-showcase.css";

const steps = [
  {
    icon: GitBranch,
    title: "Choose a workflow",
    description: "Pick a recurring task and describe what should happen from the first event to the final handoff.",
  },
  {
    icon: SlidersHorizontal,
    title: "Set the rules",
    description: "Define which sources the agent can use, what it can prepare, and when your team needs to approve an action.",
  },
  {
    icon: ClipboardCheck,
    title: "Test it with your team",
    description: "Try representative cases, check the outputs, and refine the workflow before using it with real requests.",
  },
];

const questions = [
  {
    title: "What can a PcPeach agent help with?",
    answer: "Start with a repeatable task such as preparing a support reply, organizing prospect notes, summarizing source material, or routing an internal request. Browse the workflow catalogue to find a starting point.",
  },
  {
    title: "Can my team review what the agent produces?",
    answer: "Human review can be part of the workflow. When we map it out together, we identify which steps can produce a draft automatically and which actions should wait for a teammate’s approval.",
  },
  {
    title: "Can I keep the tools my team already uses?",
    answer: "Tell us which tools are involved and what information needs to move between them. We’ll review the available connections and permissions when we scope the workflow.",
  },
  {
    title: "How do I get started?",
    answer: "Bring one task you repeat often, along with the inputs and the result you expect. We can use those to discuss what to automate and where your team should stay involved.",
  },
];

function HowItWorks() {
  const reduceMotion = usePrefersReducedMotion();
  const canReveal = !reduceMotion && typeof IntersectionObserver !== "undefined";

  return (
    <section id="how-it-works" className="showcase-steps" aria-labelledby="showcase-steps-title">
      <div className="showcase-container">
        <div className="showcase-steps-intro">
          <p className="showcase-kicker">How it works</p>
          <RevealHeading id="showcase-steps-title">Start with one task you’d gladly hand off.</RevealHeading>
        </div>
        <ol className="showcase-step-list">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <motion.li
              key={title}
              style={reduceMotion ? undefined : { transformPerspective: 850 }}
              initial={canReveal ? { opacity: 0.7, rotateX: 9, y: 18 } : false}
              animate={canReveal ? undefined : { opacity: 1, rotateX: 0, y: 0 }}
              whileInView={canReveal ? { opacity: 1, rotateX: 0, y: 0 } : undefined}
              whileHover={reduceMotion ? undefined : { rotateX: 3, rotateY: -4, transition: { duration: 0.22 } }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reduceMotion ? 0 : 0.48, delay: reduceMotion ? 0 : index * 0.09 }}
            >
              <span className="showcase-step-icon"><Icon size={23} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ApprovalExample() {
  const [approved, setApproved] = useState(false);
  const reduceMotion = usePrefersReducedMotion();
  const StatusIcon = approved ? Check : Clock;

  return (
    <section className="showcase-review" aria-labelledby="showcase-review-title">
      <div className="showcase-container showcase-review-grid">
        <div>
          <p className="showcase-kicker">Human review</p>
          <RevealHeading id="showcase-review-title">The final call stays with your team.</RevealHeading>
          <p className="showcase-review-intro">An agent can draft the follow-up after a call, then pause while your team checks the details.</p>
        </div>

        <ScrollReveal className="showcase-review-preview">
          <div className="showcase-review-card">
            <div className="showcase-review-card-header">
              <span className="showcase-review-card-label"><Mail size={18} aria-hidden="true" /> Email draft</span>
              <span className="showcase-review-status" data-approved={approved} role="status">
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: approved && !reduceMotion ? [1, 1.2, 1] : 1 }}
                  transition={{ duration: reduceMotion ? 0 : 0.35 }}
                >
                  <StatusIcon size={14} />
                </motion.span>
                {approved ? "Approved" : "Needs review"}
              </span>
            </div>
            <div className="showcase-review-card-body">
              <h3>Next steps after today’s call</h3>
              <p>Thanks for walking us through how your team handles new requests. Your priorities were routing each request to the right person and making approvals easier to track.</p>
              <p>Could we review the workflow together next week?</p>
            </div>
            <div className="showcase-review-card-footer">
              <p>Approval updates the draft’s status.</p>
              <button
                className="showcase-button showcase-button-solid"
                type="button"
                onClick={() => setApproved((current) => !current)}
              >
                {approved ? "Reset approval" : "Approve draft"}
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function FAQ() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);
  const reduceMotion = usePrefersReducedMotion();
  const canReveal = !reduceMotion && typeof IntersectionObserver !== "undefined";

  return (
    <section id="faq" className="showcase-faq" aria-labelledby="showcase-faq-title">
      <div className="showcase-container showcase-faq-grid">
        <div>
          <p className="showcase-kicker">FAQ</p>
          <RevealHeading id="showcase-faq-title">Good questions to ask before you automate.</RevealHeading>
          <Link className="showcase-all-workflows" to="/contact">Ask us a question</Link>
        </div>
        <div className="showcase-questions">
          {questions.map(({ title, answer }, index) => {
            const expanded = openQuestion === index;

            return (
              <motion.div
                key={title}
                className="showcase-question"
                initial={canReveal ? { opacity: 0.8 } : false}
                animate={canReveal ? undefined : { opacity: 1 }}
                whileInView={canReveal ? { opacity: 1 } : undefined}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: reduceMotion ? 0 : 0.36, delay: reduceMotion ? 0 : index * 0.055 }}
              >
                <h3>
                  <button
                    id={`showcase-question-${index}`}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`showcase-answer-${index}`}
                    onClick={() => setOpenQuestion(expanded ? null : index)}
                  >
                    {title}
                    <span><Plus size={19} aria-hidden="true" /></span>
                  </button>
                </h3>
                <div
                  id={`showcase-answer-${index}`}
                  role="region"
                  aria-labelledby={`showcase-question-${index}`}
                  aria-hidden={!expanded}
                >
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div
                        className="showcase-answer"
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeInOut" }}
                      >
                        <p>{answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function HomeShowcase() {
  return (
    <div className="showcase">
      <WorkflowCatalogue />
      <HowItWorks />
      <ApprovalExample />
      <FAQ />
      <section className="showcase-cta" aria-labelledby="showcase-cta-title">
        <div className="showcase-container">
          <div className="showcase-cta-panel">
            <RevealHeading id="showcase-cta-title">What would you hand off first?</RevealHeading>
            <p>Bring us a recurring task. We’ll help you map where an AI agent could take a step off your team’s plate.</p>
            <Link className="showcase-button showcase-button-solid" to="/contact">Talk to our team</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
