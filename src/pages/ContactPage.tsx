import { useState } from "react";
import { ArrowUpRight, MessageSquareText } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { RevealHeading } from "../components/ui/RevealHeading";
import { ScrollReveal } from "../components/ui/ScrollReveal";
import { agents } from "../data/agents";
import { ContactConversation, type ContactTopic } from "./ContactConversation";
import { ContactWorkflowVisual } from "./ContactWorkflowVisual";
import "./contact-page.css";

const scopeNames = new Map([["single", "One workflow"], ["team", "Team workflows"]]);

function ContactStudio({ initialTopic, context }: { initialTopic?: ContactTopic; context?: string }) {
  const [topic, setTopic] = useState(initialTopic);

  return (
    <section className="contact-page" aria-labelledby="contact-title">
      <div className="site-container contact-page__layout">
        <header className="contact-page__intro">
          <ScrollReveal as="p" className="contact-page__label">
            <MessageSquareText size={17} aria-hidden="true" />
            Talk to our team
          </ScrollReveal>
          <RevealHeading as="h1" id="contact-title" className="contact-page__title">
            Tell us how your team works.
          </RevealHeading>
          <ScrollReveal as="p" className="contact-page__description" delay={0.08}>
            Start with one thing you’d like to change. We’ll help you put together a short brief for the conversation.
          </ScrollReveal>
        </header>
        <div className="contact-page__builder">
          <ContactConversation initialTopic={initialTopic} context={context} onTopicChange={setTopic} />
        </div>
        <aside className="contact-page__aside">
          <ScrollReveal delay={0.16}>
            <ContactWorkflowVisual topic={topic} />
          </ScrollReveal>
          <Link className="contact-page__board-link" to="/#workflow-design">
            See how a workflow runs <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </section>
  );
}

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const interest = searchParams.get("interest");
  const workflow = agents.find((agent) => agent.slug === searchParams.get("workflow"));
  const scope = scopeNames.get(searchParams.get("scope") ?? "");
  const requestedTopic = interest === "pricing" || interest === "demo" ? interest : undefined;
  const initialTopic = requestedTopic ?? (scope ? "pricing" : workflow ? "demo" : undefined);
  const context = [workflow?.name, scope].filter(Boolean).join(" · ");

  return <ContactStudio key={searchParams.toString()} initialTopic={initialTopic} context={context || undefined} />;
}
