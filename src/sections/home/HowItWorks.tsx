import { ArrowRight, Compass, MessageSquareText, Rocket } from "lucide-react";
import { SectionHeading } from "../../components/ui/SectionHeading";

const steps = [
  { icon: Compass, title: "Find the right agent", text: "Explore our agents and identify the tasks or workflows you want to improve." },
  { icon: MessageSquareText, title: "Talk through your needs", text: "We help you understand fit, integrations, setup and the right next step." },
  { icon: Rocket, title: "Put AI to work", text: "Move forward with a clear implementation plan and the right level of human oversight." },
];

export function HowItWorks() {
  return <section className="section-space bg-white">
    <div className="site-container">
      <SectionHeading eyebrow="Simple by design" title="From a business challenge to a smarter workflow." description="A straightforward path to finding and adopting the right AI support."/>
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {steps.map(({ icon: Icon, title, text }, i) => <div key={title} className="relative rounded-3xl bg-slate-50 p-7">
          <div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-brand-600 shadow-sm"><Icon size={22}/></span><span className="font-display text-4xl font-extrabold text-slate-200">0{i+1}</span></div>
          <h3 className="mt-7 font-display text-xl font-extrabold text-slate-950">{title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
          {i < 2 && <ArrowRight className="absolute -right-4 top-1/2 z-10 hidden text-brand-400 lg:block" size={25}/>}
        </div>)}
      </div>
    </div>
  </section>;
}
