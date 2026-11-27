import { Link } from "react-router-dom";
import { Check, Layers, Workflow } from "lucide-react";
import { RevealHeading } from "../components/ui/RevealHeading";
import { ScrollReveal } from "../components/ui/ScrollReveal";
import { WorkflowMarquee } from "../sections/home/WorkflowMarquee";
import { InteriorDepthCard } from "./InteriorDepthCard";
import { InteriorPageHeader } from "./InteriorPageHeader";
import { InteriorWorkflowVisual } from "./InteriorWorkflowVisual";

const scopes = [
  {
    icon: Workflow,
    id: "single",
    className: "inner-scope",
    title: "One workflow",
    description: "For a recurring task with a clear starting point and outcome.",
    features: ["One process with defined inputs and outputs", "The tools needed to complete that process", "One review path for exceptions"],
    action: "Discuss one workflow",
  },
  {
    icon: Layers,
    id: "team",
    className: "inner-scope inner-scope--team",
    title: "Team workflows",
    description: "For connected processes that move between teammates or tools.",
    features: ["Several related tasks across a team", "Tool access and handoffs mapped by role", "Review steps and a phased rollout"],
    action: "Discuss team workflows",
  },
];

export default function PricingPage() {
  return (
    <div className="inner-page">
      <InteriorPageHeader
        label="Pricing"
        title="Price starts with the scope."
        description="What you need depends on the processes involved, the tools they touch and where your team needs to review the work."
        visual={<InteriorWorkflowVisual scene="pricing" />}
      />
      <section className="inner-wrap inner-section" aria-labelledby="pricing-scopes">
        <div className="inner-section-intro">
          <RevealHeading className="inner-heading" id="pricing-scopes">Choose a starting point</RevealHeading>
          <ScrollReveal as="p" className="inner-description">Tell us what work you want to automate so we can scope it together.</ScrollReveal>
        </div>
        <div className="inner-scope-grid">
          {scopes.map(({ icon: Icon, id, className, title, description, features, action }, index) => (
            <InteriorDepthCard className={className} key={id} delay={index * 0.09}>
              <span className="inner-glyph"><Icon size={23} aria-hidden="true" /></span>
              <RevealHeading as="h3" className="inner-subheading">{title}</RevealHeading>
              <p>{description}</p>
              <ul className="inner-checklist">
                {features.map((feature) => <li key={feature}><Check size={18} aria-hidden="true" />{feature}</li>)}
              </ul>
              <Link className="inner-button" to={`/contact?interest=pricing&scope=${id}`}>{action}</Link>
            </InteriorDepthCard>
          ))}
        </div>
        <div className="inner-library-marquee">
          <WorkflowMarquee />
        </div>
      </section>
    </div>
  );
}
