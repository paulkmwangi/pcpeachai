import { ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export function FinalCTA() {
  return <section className="bg-white px-5 py-20 sm:py-28">
    <div className="site-container relative overflow-hidden rounded-[32px] bg-brand-500 px-7 py-14 text-white sm:px-14 sm:py-16">
      <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border-[45px] border-white/10"/>
      <div className="absolute -bottom-40 right-40 h-72 w-72 rounded-full bg-orange-400/50 blur-3xl"/>
      <div className="relative max-w-2xl">
        <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.18em] text-orange-100"><Sparkles size={15}/> Make your next move</span>
        <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">Ready to put AI to work?</h2>
        <p className="mt-5 max-w-xl text-sm leading-7 text-orange-50 sm:text-base">Tell us what your team wants to accomplish. Let's explore how PcPeach AI can help.</p>
        <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-slate-100">Start a conversation <ArrowUpRight size={17}/></Link>
      </div>
    </div>
  </section>;
}
