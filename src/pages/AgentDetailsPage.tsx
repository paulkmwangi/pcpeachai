import { Link, useParams } from "react-router-dom";
import { Check, ListChecks } from "lucide-react";
import { RevealHeading } from "../components/ui/RevealHeading";
import { ScrollReveal } from "../components/ui/ScrollReveal";
import { agents } from "../data/agents";
import { workflowAgents } from "../data/workflowExamples";
import { WorkflowTypingDemo } from "../sections/home/WorkflowTypingDemo";
import NotFoundPage from "./NotFoundPage";
import "./interior.css";

export default function AgentDetailsPage() {
  const { slug } = useParams();
  const agent = agents.find((item) => item.slug === slug);
  if (!agent) return <NotFoundPage />;

  const Icon = agent.icon;
  const workflow = workflowAgents.find((item) => item.slug === slug);

  return (
    <div className="inner-page">
      <header className="inner-detail-head">
        <div className="inner-wrap">
          <Link to="/agents" className="inner-backlink">All agents</Link>
          <div className="inner-detail-grid">
            <div>
              <ScrollReveal as="p" className="inner-label">{agent.category}</ScrollReveal>
              <RevealHeading as="h1" className="inner-title">{agent.name}</RevealHeading>
              <ScrollReveal as="p" className="inner-intro" delay={0.12}>{agent.tagline}</ScrollReveal>
              <Link to={`/contact?workflow=${agent.slug}&interest=demo`} className="inner-button">Request a walkthrough</Link>
            </div>
            <ScrollReveal as="aside" className="inner-agent-preview" aria-label="Agent overview" delay={0.12}>
              <span className="inner-glyph"><Icon size={26} aria-hidden="true" /></span>
              <p className="inner-label">Agent overview</p>
              <p className="inner-agent-preview-text">{agent.description}</p>
            </ScrollReveal>
          </div>
        </div>
      </header>
      <section className="inner-wrap inner-section inner-detail-content" aria-labelledby="agent-capabilities">
        <div>
          <RevealHeading id="agent-capabilities" className="inner-heading">What it can help with</RevealHeading>
          <p className="inner-description">{agent.longDescription}</p>
          <ul className="inner-checklist">
            {agent.features.map((feature) => <li key={feature}><Check size={18} aria-hidden="true" />{feature}</li>)}
          </ul>
          {workflow && (
            <ScrollReveal className="inner-detail-demo">
              <WorkflowTypingDemo key={workflow.slug} title={workflow.tab} trigger={workflow.trigger} action={workflow.action} result={workflow.result} />
            </ScrollReveal>
          )}
        </div>
        <ScrollReveal as="aside" className="inner-panel">
          <span className="inner-glyph"><ListChecks size={22} aria-hidden="true" /></span>
          <h2 className="inner-subheading">Who it's for</h2>
          <ul className="inner-fit-list">{agent.idealFor.map((item) => <li key={item}>{item}</li>)}</ul>
          <Link to="/pricing" className="inner-inline-link">See pricing and scope</Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
