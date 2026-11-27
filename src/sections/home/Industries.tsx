import { BriefcaseBusiness, Building2, GraduationCap, HeartPulse, ShoppingBag, Truck } from "lucide-react";
import { SectionHeading } from "../../components/ui/SectionHeading";

const industries = [
  { icon: BriefcaseBusiness, label: "Professional services" },
  { icon: ShoppingBag, label: "Retail & e-commerce" },
  { icon: Building2, label: "Business operations" },
  { icon: GraduationCap, label: "Education" },
  { icon: HeartPulse, label: "Healthcare administration" },
  { icon: Truck, label: "Logistics" },
];

export function Industries() {
  return <section className="section-space bg-slate-950 text-white">
    <div className="site-container">
      <SectionHeading centered eyebrow="Possibilities across industries" title="AI that adapts to the work you do." description="Explore ways intelligent agents can support different teams and business environments."/>
      <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3">
        {industries.map(({ icon: Icon, label }) => <div key={label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-orange-400/40 hover:bg-white/[0.07]">
          <Icon className="shrink-0 text-orange-400" size={21}/><span className="text-sm font-semibold text-slate-200">{label}</span>
        </div>)}
      </div>
    </div>
  </section>;
}
