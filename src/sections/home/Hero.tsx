import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useIsPresent } from "framer-motion";
import { ClipboardCheck, Sparkles, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import teamPhoto from "../../assets/hero-business-team.webp";
import salesPhoto from "../../assets/hero-business-sales.webp";
import operationsPhoto from "../../assets/hero-business-operations.webp";
import deskPhoto from "../../assets/hero-business-desk.webp";
import { usePrefersReducedMotion } from "../../components/ui/usePrefersReducedMotion";
import { useTextReveal } from "../../components/ui/useTextReveal";
import { WorkflowCanvas } from "../../components/workflows/WorkflowCanvas";
import { HeroPhotoDeck } from "./HeroPhotoDeck";
import { HeroWorkflowBackground } from "./HeroWorkflowBackground";
import "./hero.css";

const rotationDelay = 9000;

const slides = [
  {
    scenario: "support",
    label: "Support",
    eyebrow: "AI agents for business",
    icon: Sparkles,
    title: "Put busywork",
    accent: "on autopilot.",
    description: "Put customer requests into a workflow that checks the details, prepares a reply, and brings it back to your team for review.",
    photo: { src: teamPhoto, alt: "Colleagues reviewing work together on a computer", position: "42% 50%" },
    intake: { title: "Incoming work", detail: "Customer requests" },
  },
  {
    scenario: "sales",
    label: "Sales",
    eyebrow: "AI agents for sales",
    icon: TrendingUp,
    title: "Keep every",
    accent: "lead moving.",
    description: "Turn inbound questions and call notes into clear next steps. Give your sales team the context to review and send a follow-up.",
    photo: { src: salesPhoto, alt: "Two colleagues discussing information on a computer screen", position: "76% 50%" },
    intake: { title: "New enquiry", detail: "Lead details and call notes" },
  },
  {
    scenario: "operations",
    label: "Operations",
    eyebrow: "AI agents for operations",
    icon: ClipboardCheck,
    title: "Move approvals",
    accent: "forward.",
    description: "Gather the details on recurring requests, prepare a handoff, and route decisions to the teammate who needs to make them.",
    photo: { src: operationsPhoto, alt: "Colleagues reviewing paperwork beside open laptops", position: "58% 50%" },
    intake: { title: "New request", detail: "Team approvals" },
  },
] as const;

type Slide = (typeof slides)[number];
const photos = slides.map(({ photo }) => photo);

function HeroCopy({ slide }: { slide: Slide }) {
  const revealScope = useRef<HTMLDivElement>(null);
  const isPresent = useIsPresent();
  const reduceMotion = usePrefersReducedMotion();
  const Icon = slide.icon;
  const workflowPath = slide.scenario === "support" ? "/#workflow-design" : `/?workflow=${slide.scenario}#workflow-design`;
  useTextReveal(revealScope);

  return (
    <motion.div
      ref={revealScope}
      className="peach-hero__copy"
      aria-hidden={!isPresent || undefined}
      inert={!isPresent}
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
      transition={{ duration: reduceMotion ? 0 : 0.32, ease: "easeOut" }}
    >
      <p className="peach-hero__kicker" data-hero-copy>
        <span><Icon aria-hidden="true" size={16} /></span> {slide.eyebrow}
      </p>
      <h1>
        <span className="peach-hero__mask"><span data-hero-line>{slide.title}</span></span>{" "}
        <span className="peach-hero__mask"><span data-hero-line><em>{slide.accent}</em></span></span>
      </h1>
      <p className="peach-hero__description" data-hero-copy>{slide.description}</p>
      <div className="peach-hero__actions" data-hero-copy>
        <Link className="peach-hero__link peach-hero__link--primary" to={workflowPath}>Explore workflows</Link>
        <Link className="peach-hero__link peach-hero__link--secondary" to="/contact">Talk to our team</Link>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const inView = useInView(hero, { amount: 0.2 });
  const reduceMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [focused, setFocused] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => typeof document === "undefined" || !document.hidden);
  const playing = inView && pageVisible && !reduceMotion && !focused;
  const slide = slides[activeIndex];

  useEffect(() => {
    const syncVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  useEffect(() => {
    if (!playing) return;

    const timer = window.setTimeout(() => {
      if (!document.hidden) setActiveIndex((index) => (index + 1) % slides.length);
    }, rotationDelay);

    return () => window.clearTimeout(timer);
  }, [activeIndex, playing]);

  return (
    <section
      ref={hero}
      className={`peach-hero peach-hero--${slide.scenario}`}
      aria-roledescription="carousel"
      aria-label="PcPeach AI workflows"
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <HeroWorkflowBackground playing={playing} />
      <div
        className="site-container peach-hero__grid peach-hero__viewport"
        data-hero-slide={slide.scenario}
        role="group"
        aria-roledescription="slide"
        aria-label={slide.label}
      >
        <div className="peach-hero__copy-slot">
          <AnimatePresence initial={false}>
            <HeroCopy key={slide.scenario} slide={slide} />
          </AnimatePresence>
        </div>

        <div className="peach-hero__visual">
          <HeroPhotoDeck photos={photos} activeIndex={activeIndex} />
          <div className="peach-hero__intake">
            <img src={deskPhoto} alt="" width={224} height={224} />
            <div>
              <p>{slide.intake.title}</p>
              <span>{slide.intake.detail}</span>
            </div>
          </div>
          <div className="peach-hero__workspace">
            <WorkflowCanvas scenario={slide.scenario} compact />
          </div>
        </div>
      </div>
    </section>
  );
}
