import { ArrowUpRight, Check, CornerDownRight } from "lucide-react";
import { Link } from "react-router-dom";
import { workflowAgents } from "../../data/workflowExamples";
import { InteriorDepthCard } from "../../pages/InteriorDepthCard";
import type { Agent } from "../../types/agent";
import { RevealHeading } from "../ui/RevealHeading";
import { ScrollReveal } from "../ui/ScrollReveal";
import "./agent-card.css";

type AgentCardProps = {
  agent: Agent;
  entranceDelay?: number;
  variant?: "studio";
};

export function AgentCard({ agent, entranceDelay, variant }: AgentCardProps) {
  const Icon = agent.icon;
  const studio = variant === "studio";
  const workflow = studio ? workflowAgents.find(({ slug }) => slug === agent.slug) : undefined;
  const className = `catalogue-card catalogue-card--${agent.accent}`;
  const icon = <div className="catalogue-card-icon" aria-hidden="true"><Icon size={23} /></div>;
  const category = <p className="catalogue-card-category">{agent.category}</p>;

  const content = (
    <>
      {studio ? (
        <div className="catalogue-card-identity">
          {icon}
          <div>
            {category}
            {agent.status === "Coming soon" && <span className="catalogue-card-status">{agent.status}</span>}
          </div>
        </div>
      ) : <>{icon}{category}</>}
      {studio ? <RevealHeading as="h3">{agent.name}</RevealHeading> : <h3>{agent.name}</h3>}
      <p className="catalogue-card-description">{agent.tagline}</p>
      <ul className="catalogue-card-features">
        {agent.features.slice(0, 2).map((feature) => (
          <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>
        ))}
      </ul>
      {workflow && (
        <div className="catalogue-card-output">
          <CornerDownRight size={16} aria-hidden="true" />
          <p><span>Workflow output</span><strong>{workflow.result}</strong></p>
        </div>
      )}
      <Link className="catalogue-card-link" to={`/agents/${agent.slug}`} aria-label={`Explore agent: ${agent.name}`}>
        Explore agent
        {studio && <ArrowUpRight size={17} aria-hidden="true" />}
      </Link>
    </>
  );

  if (studio) {
    return <InteriorDepthCard className={`${className} catalogue-card--studio`} delay={entranceDelay}>{content}</InteriorDepthCard>;
  }

  return (
    <ScrollReveal as="article" className={className} delay={entranceDelay}>
      {content}
    </ScrollReveal>
  );
}
