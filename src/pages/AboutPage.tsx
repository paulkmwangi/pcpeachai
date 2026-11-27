import { Link } from "react-router-dom";
import { GitBranch, ListChecks, ShieldCheck } from "lucide-react";
import { RevealHeading } from "../components/ui/RevealHeading";
import { ScrollReveal } from "../components/ui/ScrollReveal";
import { WorkflowMarquee } from "../sections/home/WorkflowMarquee";
import { InteriorDepthCard } from "./InteriorDepthCard";
import { InteriorPageHeader } from "./InteriorPageHeader";
import { InteriorWorkflowVisual } from "./InteriorWorkflowVisual";

const principles = [
  { icon: ListChecks, title: "Start with one task", description: "Pick a recurring task with a clear input and a result your team can check." },
  { icon: GitBranch, title: "Work with your tools", description: "Map where information comes from, where the result belongs and which handoffs matter to the people doing the work." },
  { icon: ShieldCheck, title: "Keep decisions visible", description: "Decide when an agent should prepare a draft, ask for review or hand the work back to your team." },
];

export default function AboutPage() {
  return (
    <div className="inner-page inner-page--about">
      <InteriorPageHeader
        label="About PcPeach"
        title="Make more time for the work that needs you."
        description="PcPeach designs AI workflows around the routine work that piles up between conversations, decisions and customer requests."
        visual={<InteriorWorkflowVisual scene="about" />}
      />
      <section className="inner-wrap inner-section" aria-labelledby="about-principles">
        <div className="inner-section-intro">
          <RevealHeading className="inner-heading" id="about-principles">How we approach automation</RevealHeading>
          <ScrollReveal as="p" className="inner-description">A useful workflow fits your team’s process and makes it clear who does what.</ScrollReveal>
        </div>
        <div className="inner-principles">
          {principles.map(({ icon: Icon, title, description }, index) => (
            <InteriorDepthCard key={title} className="inner-principle" delay={index * 0.08}>
              <span className="inner-glyph"><Icon size={22} aria-hidden="true" /></span>
              <RevealHeading as="h3" className="inner-subheading">{title}</RevealHeading>
              <p>{description}</p>
            </InteriorDepthCard>
          ))}
        </div>
        <ScrollReveal className="inner-library-marquee">
          <WorkflowMarquee />
        </ScrollReveal>
        <ScrollReveal as="aside" className="inner-callout">
          <div>
            <RevealHeading className="inner-heading">What takes up time every week?</RevealHeading>
            <p>Bring one recurring task so we can see where an agent could help.</p>
          </div>
          <Link to="/contact" className="inner-button inner-button--peach">Discuss a workflow</Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
