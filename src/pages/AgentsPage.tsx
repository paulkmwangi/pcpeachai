import { useRef } from "react";
import { ArrowDown, ArrowUpRight, Bot, LayoutGrid, Search, SearchX, X } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { AgentCard } from "../components/agents/AgentCard";
import { RevealHeading } from "../components/ui/RevealHeading";
import { ScrollReveal } from "../components/ui/ScrollReveal";
import { agents } from "../data/agents";
import { workflowAgents } from "../data/workflowExamples";
import { WorkflowMarquee } from "../sections/home/WorkflowMarquee";
import { CataloguePreview } from "./CataloguePreview";
import "./agents-catalogue.css";

const allCategories = "All";
const categoryIcons = new Map(agents.map(({ category, icon }) => [category, icon]));
const categories = [{ label: allCategories, icon: LayoutGrid }, ...Array.from(categoryIcons, ([label, icon]) => ({ label, icon }))];
const workflowsBySlug = new Map(workflowAgents.map((workflow) => [workflow.slug, workflow]));

function normalizeSearch(value: string) {
  return value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replaceAll("&", " and ").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

const searchableAgents = agents.map((agent) => {
  const workflow = workflowsBySlug.get(agent.slug);
  const fields = [agent.name, agent.category, agent.tagline, agent.description, agent.longDescription, ...agent.features, ...agent.idealFor, workflow?.trigger, workflow?.action, workflow?.result];
  return { agent, searchText: normalizeSearch(fields.join(" ")) };
});

export default function AgentsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchField = useRef<HTMLInputElement>(null);
  const search = searchParams.get("q") ?? "";
  const requestedCategory = searchParams.get("category")?.toLowerCase();
  const category = categories.find(({ label }) => label.toLowerCase() === requestedCategory)?.label ?? allCategories;
  const terms = normalizeSearch(search).split(" ").filter(Boolean);
  const filteredAgents = searchableAgents.filter(({ agent, searchText }) =>
    (category === allCategories || agent.category === category) && terms.every((term) => searchText.includes(term)),
  );

  function updateFilters(nextSearch: string, nextCategory: string) {
    const next = new URLSearchParams(searchParams);
    if (nextSearch) next.set("q", nextSearch);
    else next.delete("q");
    if (nextCategory === allCategories) next.delete("category");
    else next.set("category", nextCategory);
    if (next.toString() !== searchParams.toString()) setSearchParams(next, { replace: true, preventScrollReset: true });
  }

  function clearSearch(nextCategory: string) {
    updateFilters("", nextCategory);
    searchField.current?.focus();
  }

  return (
    <div className="agents-catalogue">
      <header className="agents-catalogue__hero">
        <div className="site-container agents-catalogue__hero-grid">
          <div className="agents-catalogue__intro">
            <ScrollReveal as="p" className="agents-catalogue__kicker"><Bot size={18} aria-hidden="true" /> Agent catalogue</ScrollReveal>
            <RevealHeading as="h1" className="agents-catalogue__title">Give repeat work a place to go.</RevealHeading>
            <ScrollReveal as="p" className="agents-catalogue__description" delay={0.1}>
              Explore agents for customer support, sales, research, and operations. See what starts their work and what your team gets back.
            </ScrollReveal>
            <ScrollReveal className="agents-catalogue__hero-actions" delay={0.16}>
              <Link className="agents-catalogue__button" to={{ search: searchParams.toString(), hash: "#agent-library" }}>
                Browse agents <ArrowDown size={17} aria-hidden="true" />
              </Link>
            </ScrollReveal>
          </div>
          <CataloguePreview />
        </div>
      </header>

      <section id="agent-library" className="site-container catalogue-browser" aria-labelledby="agent-library-title">
        <div className="catalogue-browser__toolbar">
          <RevealHeading id="agent-library-title" className="catalogue-browser__title">Browse agents</RevealHeading>
          <div className="catalogue-browser__search">
            <Search size={19} aria-hidden="true" />
            <input ref={searchField} type="search" aria-label="Search agents" placeholder="Search by task or capability" value={search} onChange={(event) => updateFilters(event.target.value, category)} />
            {search && <button type="button" aria-label="Clear search" onClick={() => clearSearch(category)}><X size={17} aria-hidden="true" /></button>}
          </div>
        </div>
        <div className="catalogue-browser__filter-bar">
          <div className="catalogue-browser__filters" role="group" aria-label="Filter by category">
            {categories.map(({ label, icon: Icon }) => (
              <button type="button" key={label} aria-pressed={category === label} onClick={() => updateFilters(search, label)}>
                <Icon size={16} aria-hidden="true" /> {label}
              </button>
            ))}
          </div>
          <p className="catalogue-browser__count" role="status">{filteredAgents.length} {filteredAgents.length === 1 ? "agent" : "agents"}</p>
        </div>

        {filteredAgents.length > 0 ? (
          <div className="catalogue-browser__grid">
            {filteredAgents.map(({ agent }, index) => <AgentCard key={agent.id} agent={agent} variant="studio" entranceDelay={index * 0.055} />)}
          </div>
        ) : (
          <div className="catalogue-browser__empty">
            <SearchX size={27} aria-hidden="true" />
            <h3>No matching agents</h3>
            <p>Try another task or search across all categories.</p>
            <button type="button" onClick={() => clearSearch(allCategories)}>Clear filters</button>
          </div>
        )}
        <div className="catalogue-browser__marquee"><WorkflowMarquee /></div>

        <ScrollReveal as="aside" className="catalogue-browser__callout">
          <div>
            <RevealHeading className="catalogue-browser__callout-title">Have a workflow in mind?</RevealHeading>
            <p>Tell us what starts the work and what your team needs at the end.</p>
          </div>
          <Link className="agents-catalogue__button" to="/contact">Talk to our team <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
