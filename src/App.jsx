import { Suspense, lazy, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import "./assets/css/index.css";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastProvider } from "./context/ToastContext";
import Header from "./pages/Header/Header";
import Hero from "./pages/Hero/Hero";
import About from "./pages/About/About";
import PortfolioChatbot from "./components/PortfolioChatbot";
import ResumeModal from "./components/ResumeModal";
import BootIntro from "./components/BootIntro";
import Meteors from "./components/ui/meteors";
import CursorGlow from "./components/ui/CursorGlow";
import AmbientCanvas from "./components/three/AmbientCanvas";

const preloadSkills = () => import("./pages/Skills/Skills");
const preloadExperience = () => import("./pages/Experience/Experience");
const preloadEducation = () => import("./pages/Education/Education");
const preloadProjects = () => import("./pages/Projects/Projects");
const preloadAchievements = () => import("./pages/Achievements/Achievements");
const preloadContact = () => import("./pages/Contact/Contact");

const Skills = lazy(preloadSkills);
const Experience = lazy(preloadExperience);
const Education = lazy(preloadEducation);
const Projects = lazy(preloadProjects);
const Achievements = lazy(preloadAchievements);
const Contact = lazy(preloadContact);

export default function App() {
  const [isMobileOrTouch, setIsMobileOrTouch] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 767px), (pointer: coarse)").matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const onChange = () => setIsMobileOrTouch(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      preloadSkills();
      preloadExperience();
      preloadEducation();
      preloadProjects();
      preloadAchievements();
      preloadContact();
    }, 950);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || isMobileOrTouch) return undefined;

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
  }, [isMobileOrTouch]);

  return (
    <ThemeProvider>
      <ToastProvider>
        <BootIntro />
        <MotionConfig reducedMotion={isMobileOrTouch ? "always" : "never"}>
          <div className="min-h-screen text-slate-900 dark:text-slate-100 relative transition-colors duration-300">
            {/* Subtle architectural grid, ambient 3D particles & interactive cursor glow */}
            <div className="absolute md:fixed inset-0 pointer-events-none z-0 vip-grid-bg opacity-70" />
          <AmbientCanvas />
          <CursorGlow />
          <GlobalMeteors />

          <div className="relative z-20">
            <Header />

            <div id="home">
              <Hero />
            </div>

            <SectionDivider />

            <div id="about" className="scroll-mt-20">
              <About />
            </div>

            <SectionDivider />

            <div id="skills" className="scroll-mt-20">
              <Suspense fallback={<SectionFallback label="Loading skills stack..." />}>
                <Skills />
              </Suspense>
            </div>

            <SectionDivider />

            <div id="experience" className="scroll-mt-20">
              <Suspense fallback={<SectionFallback label="Loading career timeline..." />}>
                <Experience />
              </Suspense>
            </div>

            <SectionDivider />

            <div id="education" className="scroll-mt-20">
              <Suspense fallback={<SectionFallback label="Loading education..." />}>
                <Education />
              </Suspense>
            </div>

            <SectionDivider />

            <div id="projects" className="scroll-mt-20">
              <Suspense fallback={<SectionFallback label="Loading projects..." />}>
                <Projects />
              </Suspense>
            </div>

            <SectionDivider />

            <div id="achievements" className="scroll-mt-20">
              <Suspense fallback={<SectionFallback label="Loading achievements..." />}>
                <Achievements />
              </Suspense>
            </div>

            <SectionDivider />

            <div id="contact" className="scroll-mt-20">
              <Suspense fallback={<SectionFallback label="Loading contact..." />}>
                <Contact />
              </Suspense>
            </div>
          </div>

          <PortfolioChatbot />
          <ResumeModal />
        </div>
        </MotionConfig>
      </ToastProvider>
    </ThemeProvider>
  );
}

function SectionDivider() {
  return (
    <div className="container mx-auto max-w-6xl px-4 sm:px-6">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-300/70 dark:via-slate-700/60 to-transparent" />
    </div>
  );
}

function SectionFallback({ label }) {
  return (
    <div className="min-h-[45vh] grid place-items-center text-blue-600/70 dark:text-cyan-300/60 font-mono text-xs tracking-widest uppercase">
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
      if (reducedMotion.matches || mediaMobile.matches) setMeteorCount(0);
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
