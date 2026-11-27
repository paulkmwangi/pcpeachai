import { Bot, Gauge, LockKeyhole, Workflow } from "lucide-react";
import { SectionHeading } from "../../components/ui/SectionHeading";

const benefits = [
  { icon: Bot, title: "Built around real work", text: "AI agents should solve meaningful tasks, not add another layer of complexity." },
  { icon: Workflow, title: "Workflows that connect", text: "Bring repeatable processes together and reduce unnecessary manual handoffs." },
  { icon: Gauge, title: "More room to focus", text: "Give your people more time for customer relationships, decisions and creative work." },
  { icon: LockKeyhole, title: "People stay in control", text: "Define permissions, review points and the level of autonomy that suits your business." },
];

export function Benefits() {
  return <section className="section-space bg-slate-50">
    <div className="site-container">
      <SectionHeading centered eyebrow="Why PcPeach AI" title="Make technology work harder for your people." description="Useful AI is not about adding complexity. It is about making everyday work simpler, clearer and more effective."/>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map(({ icon: Icon, title, text }, i) => <div key={title} className="rounded-3xl border border-slate-200/80 bg-white p-7">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-50 text-brand-600"><Icon size={23}/></span>
          <p className="mt-6 text-xs font-bold text-slate-400">0{i+1}</p>
          <h3 className="mt-2 font-display text-lg font-extrabold text-slate-950">{title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
        </div>)}
      </div>
    </div>
  </section>;
}
