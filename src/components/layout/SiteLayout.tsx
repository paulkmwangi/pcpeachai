import { Outlet, ScrollRestoration } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { SmoothScroll } from "./SmoothScroll";
import "./site-layout.css";

export function SiteLayout() {
  return <>
    <ScrollRestoration />
    <SmoothScroll />
    <a className="pcp-skip-link" href="#main-content">Skip to content</a>
    <Navbar />
    <main id="main-content" tabIndex={-1}><Outlet /></main>
    <Footer />
  </>;
}
