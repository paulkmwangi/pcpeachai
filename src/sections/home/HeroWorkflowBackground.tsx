import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { Bot, ClipboardCheck, Database, Inbox, Send } from "lucide-react";
import "./hero-workflow-background.css";

const stages = [
  { id: "request", label: "Request", icon: Inbox, x: 300, y: 155 },
  { id: "agent", label: "AI agent", icon: Bot, x: 535, y: 235 },
  { id: "review", label: "Review", icon: ClipboardCheck, x: 867, y: 135 },
  { id: "send-reply", label: "Send reply", icon: Send, x: 934, y: 920 },
  { id: "log-result", label: "Log result", icon: Database, x: 395, y: 856 },
];

const requestLaunch = 0.16;
const agentArrival = 1.5;
const junctionArrival = 1.99;
const reviewArrival = 3.3;
const pulseLength = 9;
const pathLength = 100;
const glowRise = 0.16;

const routes = [
  { to: "agent", path: "M300 155 H380 Q410 155 410 185 V205 Q410 235 440 235 H535", start: requestLaunch, arrival: agentArrival },
  { to: "junction", path: "M535 235 H620", start: agentArrival, arrival: junctionArrival },
  { to: "review", path: "M620 235 H695 Q725 235 725 205 V165 Q725 135 755 135 H867", start: junctionArrival, arrival: reviewArrival },
  { to: "log-result", path: "M620 235 V826 Q620 856 590 856 H395", start: junctionArrival, arrival: 4.35 },
  { to: "send-reply", path: "M867 135 H934 Q964 135 964 165 V890 Q964 920 934 920", start: reviewArrival, arrival: 5.65 },
];

export function HeroWorkflowBackground({ playing }: { playing: boolean }) {
  const background = useRef<HTMLDivElement>(null);
  const animation = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    const root = background.current;
    if (!root) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.85 });

      const glow = (id: string, arrival: number) => {
        const light = root.querySelector(`[data-workflow-glow="${id}"]`);
        if (!light) return;

        timeline.fromTo(light, { opacity: 0 }, { opacity: 1, duration: glowRise, ease: "power2.out", immediateRender: false }, arrival - glowRise);
        timeline.to(light, { opacity: 0, duration: 0.62, ease: "power2.inOut" }, arrival + 0.15);
      };

      glow("request", requestLaunch);

      for (const { to, start, arrival } of routes) {
        const signal = root.querySelector(`[data-workflow-route="${to}"]`);
        if (!signal) continue;

        timeline.fromTo(signal, { opacity: 0.92, strokeDashoffset: pulseLength }, {
          strokeDashoffset: pulseLength - pathLength,
          duration: arrival - start,
          ease: "none",
          immediateRender: false,
        }, start);
        timeline.to(signal, { opacity: 0, strokeDashoffset: -pathLength, duration: 0.14, ease: "none" }, arrival);
        glow(to, arrival);
      }

      animation.current = timeline;
      timeline.paused(root.dataset.playing !== "true");
      return () => { animation.current = null; };
    });

    return () => media.revert();
  }, []);

  useLayoutEffect(() => {
    animation.current?.paused(!playing);
  }, [playing]);

  return (
    <div ref={background} className="hero-workflow" aria-hidden="true" data-playing={playing}>
      <div className="hero-workflow__graph">
        <svg className="hero-workflow__routes" viewBox="0 0 1000 1000" preserveAspectRatio="none" focusable="false">
          {routes.map(({ to, path }) => (
            <g key={to}>
              <path className="hero-workflow__route" d={path} vectorEffect="non-scaling-stroke" />
              <path
                className="hero-workflow__signal"
                data-workflow-route={to}
                d={path}
                pathLength={pathLength}
                strokeDasharray={`${pulseLength} ${pathLength}`}
                vectorEffect="non-scaling-stroke"
              />
            </g>
          ))}
          <circle className="hero-workflow__junction" cx="620" cy="235" r="4" />
          <circle className="hero-workflow__junction-glow" data-workflow-glow="junction" cx="620" cy="235" r="5" />
        </svg>
        {stages.map(({ id, label, icon: Icon, x, y }) => (
          <div className="hero-workflow__node" key={id} data-workflow-node={id} style={{ left: `${x / 10}%`, top: `${y / 10}%` }}>
            <span className="hero-workflow__node-glow" data-workflow-glow={id} />
            <Icon size={16} strokeWidth={1.7} />
            <span className="hero-workflow__node-label">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
