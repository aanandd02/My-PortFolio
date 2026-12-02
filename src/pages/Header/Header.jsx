import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Home,
  User,
  Cpu,
  Briefcase,
  GraduationCap,
  FolderGit2,
  Mail,
  FileText,
  Menu,
  X,
  Sun,
  Moon,
  Clock,
  Sparkles,
} from "lucide-react";
import { getPublicResumeUrl, resolvePublicResumeUrl } from "@/lib/resume";
import { playHoverSound } from "@/lib/sounds";
import { useThemeMode } from "@/context/ThemeContext";

const NAV_LINKS = [
  { id: "home", icon: Home, text: "Home", href: "#home" },
  { id: "about", icon: User, text: "About", href: "#about" },
  { id: "skills", icon: Cpu, text: "Skills", href: "#skills" },
  { id: "experience", icon: Briefcase, text: "Experience", href: "#experience" },
  { id: "education", icon: GraduationCap, text: "Education", href: "#education" },
  { id: "projects", icon: FolderGit2, text: "Projects", href: "#projects" },
  { id: "contact", icon: Mail, text: "Contact", href: "#contact" },
];

export default function Header() {
  const [activeLink, setActiveLink] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [resumeUrl, setResumeUrl] = useState(() => getPublicResumeUrl());
  const { mode, isDark, cycleMode } = useThemeMode();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    let active = true;
    resolvePublicResumeUrl().then((url) => {
      if (active) setResumeUrl(url);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map(({ id }) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveLink(visible[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.15, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavClick = (e, id, href) => {
    e.preventDefault();
    setActiveLink(id);
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const themeTitle =
    mode === "auto"
      ? `Auto theme (Day 6AM–7PM Light, Night 7PM–6AM Dark). Currently ${isDark ? "Dark" : "Light"}. Click to switch.`
      : `Manual ${mode} mode. Click to switch.`;

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      {/* Top scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 dark:from-cyan-400 dark:via-emerald-400 dark:to-amber-400"
      />

      <div className="flex justify-center px-3 md:px-6 pt-3">
        <nav
          className={`w-full max-w-6xl rounded-2xl lg:rounded-full px-4 py-2 transition-all duration-500 border ${
            scrolled
              ? "bg-white/90 dark:bg-[#070d1c]/90 backdrop-blur-2xl border-slate-200/90 dark:border-cyan-400/20 shadow-[0_12px_36px_rgba(15,23,42,0.1)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
              : "bg-white/75 dark:bg-[#070d1c]/70 backdrop-blur-xl border-slate-200/70 dark:border-slate-800/80 shadow-[0_8px_24px_rgba(15,23,42,0.06)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
          }`}
        >
          {/* Mobile Bar */}
          <div className="lg:hidden flex items-center justify-between w-full">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "home", "#home")}
              className="flex items-center gap-2.5"
            >
              <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 dark:from-cyan-400 dark:to-emerald-400 text-white dark:text-[#04070f] font-display font-bold text-xs grid place-items-center shadow-sm">
                AS
              </span>
              <span className="font-display font-bold text-sm tracking-wide text-slate-900 dark:text-slate-100">
                Anand Shukla
              </span>
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-anand-ai"))}
                aria-label="Open Anand AI"
                className="h-9 px-2.5 rounded-xl border border-blue-200 dark:border-cyan-400/30 bg-blue-50/90 dark:bg-cyan-500/10 text-blue-700 dark:text-cyan-200 flex items-center gap-1 text-[11px] font-semibold"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI</span>
              </button>

              <button
                type="button"
                onClick={cycleMode}
                title={themeTitle}
                aria-label="Toggle color theme"
                className="h-9 px-2.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900/80 text-slate-700 dark:text-cyan-300 flex items-center gap-1.5 text-[11px] font-mono"
              >
                {isDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5 text-amber-500" />}
                <span>{mode === "auto" ? "Auto" : mode === "dark" ? "Dark" : "Light"}</span>
              </button>

              <button
                type="button"
                aria-label="Toggle menu"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900/80 text-slate-700 dark:text-cyan-300 grid place-items-center"
              >
                {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Desktop Bar */}
          <div className="hidden lg:flex items-center justify-between gap-3 w-full">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "home", "#home")}
              className="flex items-center gap-2.5 group shrink-0"
            >
              <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 dark:from-cyan-400 dark:to-emerald-400 text-white dark:text-[#04070f] font-display font-extrabold text-xs grid place-items-center shadow-sm group-hover:scale-105 transition-transform">
                AS
              </span>
              <div className="leading-none">
                <span className="block font-display font-bold text-sm text-slate-900 dark:text-slate-100 tracking-tight">
                  Anand Shukla
                </span>
                <span className="block font-mono text-[10px] text-blue-600 dark:text-cyan-400/85 tracking-wider uppercase mt-0.5">
                  Data Engineer
                </span>
              </div>
            </a>

            <div className="flex items-center gap-0.5">
              {NAV_LINKS.map(({ id, icon: Icon, text, href }) => {
                const isActive = activeLink === id;
                return (
                  <a
                    key={id}
                    href={href}
                    onMouseEnter={playHoverSound}
                    onClick={(e) => handleNavClick(e, id, href)}
                    className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-semibold transition-colors duration-200 ${
                      isActive
                        ? "text-blue-700 dark:text-cyan-200"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-blue-50 dark:bg-cyan-500/15 border border-blue-200 dark:border-cyan-400/35 shadow-sm dark:shadow-[0_0_16px_rgba(34,211,238,0.18)]"
                      />
                    )}
                    <Icon className={`relative z-10 w-3.5 h-3.5 ${isActive ? "text-blue-600 dark:text-cyan-300" : ""}`} />
                    <span className="relative z-10 whitespace-nowrap">{text}</span>
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-anand-ai"))}
                onMouseEnter={playHoverSound}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-blue-200 dark:border-cyan-400/30 bg-blue-50/90 dark:bg-cyan-500/10 text-blue-700 dark:text-cyan-200 hover:bg-blue-100 dark:hover:bg-cyan-500/20 text-xs font-semibold transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask AI</span>
              </button>

              <button
                type="button"
                onClick={cycleMode}
                title={themeTitle}
                onMouseEnter={playHoverSound}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700/80 bg-slate-50/90 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:border-blue-300 dark:hover:border-cyan-400/40 text-xs font-mono transition-colors"
              >
                {isDark ? (
                  <Moon className="w-3.5 h-3.5 text-cyan-300" />
                ) : (
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                )}
                <span>{mode === "auto" ? "Auto" : mode === "dark" ? "Dark" : "Light"}</span>
                {mode === "auto" && <Clock className="w-3 h-3 text-slate-400" />}
              </button>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={playHoverSound}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-cyan-400 dark:to-emerald-400 text-white dark:text-[#04070f] font-bold text-xs tracking-wide hover:brightness-110 transition-all shadow-sm"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume</span>
              </a>
            </div>
          </div>

          {/* Mobile Drawer */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-300 ${
              isMobileMenuOpen ? "max-h-[420px] opacity-100 mt-3" : "max-h-0 opacity-0"
            }`}
          >
            <div className="grid grid-cols-2 gap-2 pb-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              {NAV_LINKS.map(({ id, icon: Icon, text, href }) => (
                <a
                  key={id}
                  href={href}
                  onClick={(e) => handleNavClick(e, id, href)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                    activeLink === id
                      ? "bg-blue-50 dark:bg-cyan-500/15 text-blue-700 dark:text-cyan-200 border border-blue-200 dark:border-cyan-400/35"
                      : "bg-slate-50 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                  <span>{text}</span>
                </a>
              ))}
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-cyan-400 dark:to-emerald-400 text-white dark:text-[#04070f] font-bold text-xs"
              >
                <FileText className="w-4 h-4" />
                <span>View Resume</span>
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
