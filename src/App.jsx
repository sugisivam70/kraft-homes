import { useEffect, useState, useRef, useCallback } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Preloader, { shouldSkipPreloader } from "./components/Preloader";
import Header from "./components/Header";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Testimonials from "./sections/Testimonials";
import Brands from "./sections/Brands";
import KitchenExperience from "./sections/KitchenExperience";
import HardwareShowcase from "./sections/HardwareShowcase";
import MaterialExplorer from "./sections/MaterialExplorer";
import Collections from "./sections/Collections";
import Process from "./sections/Process";
import Showroom from "./sections/Showroom";
import Enquiry from "./sections/Enquiry";
import Footer from "./components/Footer";
import BrandDivider from "./components/BrandDivider";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import StickyMobileBar from "./components/StickyMobileBar";
import ScrollProgress from "./components/ScrollProgress";
import { initTracking } from "./config/tracking";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [heroRevealed, setHeroRevealed] = useState(() => shouldSkipPreloader());
  const preloaderDoneRef = useRef(heroRevealed);
  const lenisRef = useRef(null);

  const handleHeroReveal = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    preloaderDoneRef.current = true;
    lenisRef.current?.start();
    ScrollTrigger.refresh();
  }, []);

  useEffect(() => {
    initTracking();

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    const handleLoadRefresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", handleLoadRefresh);
    document.fonts?.ready?.then(() => ScrollTrigger.refresh());

    if (prefersReducedMotion) {
      return () => {
        clearTimeout(refreshTimer);
        window.removeEventListener("load", handleLoadRefresh);
      };
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    if (!preloaderDoneRef.current) {
      lenis.stop();
    }

    let frameId;
    function raf(time) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }

    frameId = requestAnimationFrame(raf);

    return () => {
      clearTimeout(refreshTimer);
      window.removeEventListener("load", handleLoadRefresh);
      cancelAnimationFrame(frameId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <div className="relative">
      <Preloader
        onHeroReveal={handleHeroReveal}
        onComplete={handlePreloaderComplete}
      />

      <ScrollProgress />
      <Header revealReady={heroRevealed} />

      <main>
        {/* 01 — Hero Section */}
        <Hero revealReady={heroRevealed} />

        {/* 02 — About Kraft Homes */}
        <About />

        {/* 03 — Our Work / Completed Projects (+ Instagram Reels & Profile CTA) */}
        <Projects />

        {/* 04 — Customer Testimonials (Real YouTube Shorts) */}
        <Testimonials />
        {/* 10 — Infrastructure, Showroom & Ongoing Site Work */}
        <Showroom />

        {/* 05 — Premium Brands */}
        <Brands />

        {/* 06 — Functional Engineering (Interactive Hotspots + Closed/Open Hardware Mechanisms) */}
        <div id="functional-engineering">
          <KitchenExperience />
          <HardwareShowcase />
        </div>

        {/* 07 — Architectural Surfaces */}
        <MaterialExplorer />

        {/* 08 — Product Collections */}
        <Collections />

        {/* 09 — The Kraft Homes Journey (8-Stage Workflow) */}
        <BrandDivider theme="light" label="The Kraft Homes Journey" />
        <Process />

        {/* 11 — Enquiry Form & Contact */}
        <BrandDivider theme="light" label="Begin Your Project" />
        <Enquiry />
      </main>

      {/* 12 — Footer */}
      <Footer />
      <FloatingWhatsApp />
      <StickyMobileBar />
    </div>
  );
}

export default App;
