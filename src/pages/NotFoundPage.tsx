import { Link } from "react-router-dom";
import { RevealHeading } from "../components/ui/RevealHeading";
import { ScrollReveal } from "../components/ui/ScrollReveal";
import "./interior.css";

export default function NotFoundPage() {
  return (
    <div className="inner-page">
      <section className="inner-masthead inner-not-found">
        <div className="inner-wrap inner-masthead-copy">
          <p className="inner-label">404</p>
          <RevealHeading as="h1" className="inner-title">Page not found</RevealHeading>
          <ScrollReveal as="p" className="inner-intro" delay={0.12}>This address may have changed. Start from the homepage or browse the agent library.</ScrollReveal>
          <ScrollReveal className="inner-action-row" delay={0.18}>
            <Link to="/" className="inner-button">Back to home</Link>
            <Link to="/agents" className="inner-button inner-button--outline">Browse agents</Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
