import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { agents } from "../../data/agents";
import { AgentCard } from "../../components/agents/AgentCard";
import { SectionHeading } from "../../components/ui/SectionHeading";

export function FeaturedAgents() {
  return (
    <section className="section-space bg-white">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Meet your AI team" title="Purpose-built agents. Practical impact." description="Explore our growing collection of AI agent solutions, designed around real business needs." />
          <Link to="/agents" className="mb-1 inline-flex shrink-0 items-center gap-2 text-sm font-bold text-brand-600 hover:text-brand-700">View all agents <ArrowUpRight size={17}/></Link>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {agents.map((agent) => <AgentCard key={agent.id} agent={agent}/>)}
        </div>
        <p className="mt-5 text-xs text-slate-400">Product concepts shown for website demonstration. Confirm actual availability and capabilities with PcPeach.</p>
      </div>
    </section>
  );
}
