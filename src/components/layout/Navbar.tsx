import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { Bot, ChevronDown, GitBranch, Menu, Network, Workflow, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { usePrefersReducedMotion } from "../ui/usePrefersReducedMotion";
import { BrandLink } from "./BrandLink";

const platformLinks = [
  { to: "/#workflow-design", label: "Workflow board", description: "Run and inspect connected workflow steps.", icon: GitBranch },
  { to: "/#workflows", label: "Use cases", description: "Explore the work agents can take on.", icon: Workflow },
  { to: "/#how-it-works", label: "How it works", description: "See how a workflow comes together.", icon: Network },
  { to: "/agents", label: "Agent catalogue", description: "Find an agent for your team.", icon: Bot },
];

const pageLinks = [
  { to: "/pricing", label: "Pricing" },
  { to: "/about", label: "About" },
];

type MenuName = "platform" | "mobile";

function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.span className="pcp-reading-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />;
}

export function Navbar() {
  const location = useLocation();
  const reduceMotion = usePrefersReducedMotion();
  const [menu, setMenu] = useState<MenuName | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const platformTrigger = useRef<HTMLButtonElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const platformOpen = menu === "platform";
  const mobileOpen = menu === "mobile";

  function closeMenu() {
    setMenu(null);
  }

  useEffect(() => {
    setMenu(null);
  }, [location.key]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 800px)");
    const resetMenu = () => setMenu(null);
    desktop.addEventListener("change", resetMenu);
    return () => desktop.removeEventListener("change", resetMenu);
  }, []);

  useEffect(() => {
    if (!menu) return;

    function handleOutsidePress(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMenu(null);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setMenu(null);
      const trigger = menu === "platform" ? platformTrigger : mobileTrigger;
      trigger.current?.focus();
    }

    document.addEventListener("pointerdown", handleOutsidePress);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePress);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menu]);

  const panelTransition = { duration: reduceMotion ? 0 : 0.18 };

  return (
    <header
      className="pcp-header"
      ref={headerRef}
      onBlur={(event) => {
        if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) {
          closeMenu();
        }
      }}
    >
      <div className="pcp-header-inner site-container">
        <BrandLink onClick={closeMenu} />
        <nav className="pcp-nav-desktop" aria-label="Main navigation">
          <div
            className="pcp-nav-platform"
            onBlur={(event) => {
              if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) {
                closeMenu();
              }
            }}
          >
            <button
              ref={platformTrigger}
              type="button"
              className="pcp-nav-item"
              aria-expanded={platformOpen}
              aria-controls="pcp-platform-menu"
              onClick={() => setMenu(platformOpen ? null : "platform")}
            >
              Platform <ChevronDown size={15} aria-hidden="true" />
            </button>
            <div id="pcp-platform-menu" inert={!platformOpen}>
              <AnimatePresence initial={false}>
                {platformOpen && (
                  <motion.div
                    className="pcp-nav-dropdown"
                    initial={reduceMotion ? false : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={panelTransition}
                  >
                    {platformLinks.map(({ to, label, description, icon: Icon }) => (
                      <Link className="pcp-nav-dropdown-link" key={to} to={to} onClick={closeMenu}>
                        <span className="pcp-nav-dropdown-icon"><Icon size={19} aria-hidden="true" /></span>
                        <span><strong>{label}</strong><small>{description}</small></span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          {pageLinks.map(({ to, label }) => (
            <NavLink key={to} to={to} className="pcp-nav-item" onClick={closeMenu}>{label}</NavLink>
          ))}
        </nav>
        <div className="pcp-nav-desktop-actions">
          <Link to="/contact" className="pcp-nav-cta" onClick={closeMenu}>Talk to our team</Link>
        </div>
        <button
          ref={mobileTrigger}
          className="pcp-nav-toggle"
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="pcp-mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenu(mobileOpen ? null : "mobile")}
        >
          {mobileOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
        </button>
      </div>
      <div id="pcp-mobile-menu" className="pcp-nav-mobile" inert={!mobileOpen}>
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.nav
              className="pcp-nav-mobile-panel"
              aria-label="Main navigation"
              initial={reduceMotion ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={panelTransition}
            >
              <div className="site-container pcp-nav-mobile-inner">
                {platformLinks.map(({ to, label }) => (
                  <Link key={to} to={to} className="pcp-nav-item" onClick={closeMenu}>{label}</Link>
                ))}
                {pageLinks.map(({ to, label }) => (
                  <NavLink key={to} to={to} className="pcp-nav-item" onClick={closeMenu}>{label}</NavLink>
                ))}
                <Link to="/contact" className="pcp-nav-cta" onClick={closeMenu}>Talk to our team</Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
      {!reduceMotion && <ReadingProgress />}
    </header>
  );
}
