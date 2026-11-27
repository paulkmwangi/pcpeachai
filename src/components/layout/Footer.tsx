import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { usePrefersReducedMotion } from "../ui/usePrefersReducedMotion";
import { BrandLink } from "./BrandLink";

const linkGroups = [
  {
    label: "Platform",
    links: [
      { label: "Workflow board", to: "/#workflow-design" },
      { label: "Use cases", to: "/#workflows" },
      { label: "How it works", to: "/#how-it-works" },
      { label: "Agent catalogue", to: "/agents" },
      { label: "Pricing", to: "/pricing" },
    ],
  },
  {
    label: "Company",
    links: [
      { label: "About PcPeach", to: "/about" },
      { label: "Frequently asked questions", to: "/#faq" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

export function Footer() {
  const reduceMotion = usePrefersReducedMotion();
  const canReveal = !reduceMotion && typeof IntersectionObserver !== "undefined";
  const groupReveal = {
    initial: canReveal ? { opacity: 0.7 } : false as const,
    animate: canReveal ? undefined : { opacity: 1 },
    whileInView: canReveal ? { opacity: 1 } : undefined,
    viewport: { once: true, amount: 0.25 },
  };

  return (
    <footer className="pcp-footer">
      <div className="site-container">
        <div className="pcp-footer-grid">
          <motion.div className="pcp-footer-intro" {...groupReveal} transition={{ duration: 0.4 }}>
            <BrandLink />
            <p>Practical AI agents for the work your team does every day.</p>
          </motion.div>
          {linkGroups.map(({ label, links }, index) => (
            <motion.nav
              key={label}
              aria-label={label}
              className="pcp-footer-group"
              {...groupReveal}
              transition={{ duration: 0.4, delay: (index + 1) * 0.08 }}
            >
              <h2>{label}</h2>
              <ul>
                {links.map(({ label: linkLabel, to }) => (
                  <li key={to}><Link to={to}>{linkLabel}</Link></li>
                ))}
              </ul>
            </motion.nav>
          ))}
        </div>
        <p className="pcp-footer-legal">© {new Date().getFullYear()} PcPeach. All rights reserved.</p>
      </div>
    </footer>
  );
}
