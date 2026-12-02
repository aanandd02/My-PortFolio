import { Suspense, lazy, useEffect, useState } from "react";
import Lenis from "lenis";
import "./assets/css/index.css";
import { ThemeProvider } from "./context/ThemeContext";
import Header from "./pages/Header/Header";
import Hero from "./pages/Hero/Hero";
import About from "./pages/About/About";
import PortfolioChatbot from "./components/PortfolioChatbot";
import Meteors from "./components/ui/meteors";
import AmbientCanvas from "./components/three/AmbientCanvas";

const Skills = lazy(() => import("./pages/Skills/Skills"));
const Experience = lazy(() => import("./pages/Experience/Experience"));
const Education = lazy(() => import("./pages/Education/Education"));
const Projects = lazy(() => import("./pages/Projects/Projects"));
const Achievements = lazy(() => import("./pages/Achievements/Achievements"));
const Contact = lazy(() => import("./pages/Contact/Contact"));

export default function App() {
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return undefined;

    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    let rafId = 0;
    function raf(time) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen text-slate-900 dark:text-slate-100 relative transition-colors duration-300">
        {/* Subtle architectural grid & ambient canvas */}
        <div className="fixed inset-0 pointer-events-none z-0 vip-grid-bg opacity-70" />
        <AmbientCanvas />
        <GlobalMeteors />

        <div className="relative z-20">
          <Header />

          {/* Each top-level section owns its own full viewport cleanly */}
          <div id="home" className="min-h-[100dvh] flex flex-col justify-center">
            <Hero />
          </div>

          <div id="about" className="min-h-[100dvh] flex flex-col justify-center scroll-mt-0 cv-auto">
            <About />
          </div>

          <div id="skills" className="min-h-[100dvh] flex flex-col justify-center scroll-mt-0 cv-auto">
            <Suspense fallback={<SectionFallback label="Loading skills stack..." />}>
              <Skills />
            </Suspense>
          </div>

          <div id="experience" className="min-h-[100dvh] flex flex-col justify-center scroll-mt-0 cv-auto">
            <Suspense fallback={<SectionFallback label="Loading career timeline..." />}>
              <Experience />
            </Suspense>
          </div>

          <div id="education" className="min-h-[100dvh] flex flex-col justify-center scroll-mt-0 cv-auto">
            <Suspense fallback={<SectionFallback label="Loading education..." />}>
              <Education />
            </Suspense>
          </div>

          <div id="projects" className="min-h-[100dvh] flex flex-col justify-center scroll-mt-0 cv-auto">
            <Suspense fallback={<SectionFallback label="Loading projects..." />}>
              <Projects />
            </Suspense>
          </div>

          <div id="achievements" className="min-h-[100dvh] flex flex-col justify-center scroll-mt-0 cv-auto">
            <Suspense fallback={<SectionFallback label="Loading achievements..." />}>
              <Achievements />
            </Suspense>
          </div>

          <div id="contact" className="min-h-[100dvh] flex flex-col justify-center scroll-mt-0 cv-auto">
            <Suspense fallback={<SectionFallback label="Loading contact..." />}>
              <Contact />
            </Suspense>
          </div>

          <PortfolioChatbot />
        </div>
      </div>
    </ThemeProvider>
  );
}

function SectionFallback({ label }) {
  return (
    <div className="min-h-[100dvh] grid place-items-center text-blue-600/70 dark:text-cyan-300/60 font-mono text-xs tracking-widest uppercase">
      {label}
    </div>
  );
}

function GlobalMeteors() {
  const [meteorCount, setMeteorCount] = useState(6);

  useEffect(() => {
    const mediaMobile = window.matchMedia("(max-width: 767px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      if (reducedMotion.matches) setMeteorCount(0);
      else if (mediaMobile.matches) setMeteorCount(3);
      else setMeteorCount(6);
    };

    update();
    mediaMobile.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);
    return () => {
      mediaMobile.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  if (!meteorCount) return null;

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-10 opacity-40">
      <Meteors number={meteorCount} />
    </div>
  );
}
