import { Suspense, lazy, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Prism from "prismjs";
import "prismjs/components/prism-python";
import {
  FileText,
  Download,
  Github,
  Linkedin,
  Trophy,
  ArrowUpRight,
  Terminal,
  CheckCircle2,
  Database,
  Workflow,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { FlipWords } from "@/components/ui/flip-words";
import { PROFILE } from "@/data/portfolioData";
import {
  downloadResumePdf,
  getPublicResumeUrl,
  openResumeModal,
  resolvePublicResumeUrl,
} from "@/lib/resume";

const HeroPipeline3D = lazy(() => import("@/components/three/HeroPipeline3D"));

const PYTHON_CODE = `class CloudDataPipeline:
    engineer = "Anand Shukla"
    role = "Data Engineer @ KFintech"
    stack = ["Python", "SQL", "AWS", "YugabyteDB", "Qdrant"]

    def run_etl(self, s3_uri: str, target_db: str):
        df = self.extract_parquet(s3_uri)
        clean = self.dedup_and_cast(df, keys=["tx_id"])
        return self.upsert_batch(clean, target_db)  # 9ms p95`;

const MARQUEE_ITEMS = [
  "Python",
  "SQL",
  "YugabyteDB",
  "PostgreSQL",
  "AWS S3",
  "AWS SQS",
  "AWS Lambda",
  "FastAPI",
  "LangGraph",
  "Qdrant",
  "Elasticsearch",
  "Redis & Celery",
  "Docker",
  "ETL & Data Pipelines",
];

export default function Hero() {
  const [resumeUrl, setResumeUrl] = useState(() => getPublicResumeUrl());

  useEffect(() => {
    Prism.highlightAll();
  }, []);

  useEffect(() => {
    let active = true;
    const syncResumeUrl = async () => {
      const nextUrl = await resolvePublicResumeUrl();
      if (active) setResumeUrl(nextUrl);
    };
    syncResumeUrl();
    window.addEventListener("resume-updated", syncResumeUrl);
    return () => {
      active = false;
      window.removeEventListener("resume-updated", syncResumeUrl);
    };
  }, []);

  const scrollToAbout = () => {
    const el = document.getElementById("about");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-between px-4 sm:px-6 lg:px-8 pt-20 pb-5 w-full overflow-hidden">
      {/* Ambient Radial Spotlights (CSS gradient without expensive Gaussian blur rasterization) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full opacity-80 dark:opacity-100"
          style={{
            background:
              "radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, rgba(56, 189, 248, 0) 70%)",
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full opacity-80 dark:opacity-100"
          style={{
            background:
              "radial-gradient(circle, rgba(16, 185, 129, 0.12) 0%, rgba(16, 185, 129, 0) 70%)",
          }}
        />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10 my-auto py-3">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
          {/* Left Column: Executive Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 space-y-4"
          >
            {/* Live Role Pill */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel cursor-default"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 dark:bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 dark:bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] sm:text-xs text-blue-700 dark:text-cyan-200 tracking-wide font-semibold">
                {PROFILE.headline}
              </span>
            </motion.div>

            {/* Hero Heading */}
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                Mirzapur, India • IIIT Nagpur &apos;26
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[50px] font-bold tracking-tight leading-[1.06] text-slate-900 dark:text-white">
                Anand <span className="gradient-text">Shukla</span>
              </h1>
            </div>

            {/* Tight FlipWords Role Switcher */}
            <div>
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl glass-panel">
                <span className="w-1 h-5 rounded-full bg-gradient-to-b from-blue-600 to-emerald-500 dark:from-cyan-400 dark:to-emerald-400" />
                <FlipWords
                  words={PROFILE.roles}
                  duration={2600}
                  className="text-sm sm:text-base font-semibold text-blue-700 dark:text-cyan-300"
                />
              </div>
            </div>

            {/* Summary */}
            <p className="text-slate-600 dark:text-slate-300/90 text-sm sm:text-[15px] leading-relaxed max-w-xl">
              {PROFILE.summary}
            </p>

            {/* CTA & Social Action Row */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={openResumeModal}
                className="group inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-600 to-emerald-600 dark:from-cyan-400 dark:via-teal-400 dark:to-emerald-400 text-white dark:text-[#04070f] font-bold text-xs sm:text-sm tracking-wide shadow-[0_8px_24px_rgba(37,99,235,0.22)] dark:shadow-[0_8px_24px_rgba(34,211,238,0.25)] transition-shadow"
              >
                <FileText className="w-4 h-4" />
                <span>View Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </motion.button>

              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={resumeUrl}
                download="Anand_Shukla_Resume.pdf"
                onClick={(e) => {
                  e.preventDefault();
                  downloadResumePdf(resumeUrl);
                }}
                title="Download Resume PDF"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl glass-panel text-blue-700 dark:text-cyan-200 hover:border-blue-400 dark:hover:border-cyan-400/60 text-xs sm:text-sm font-semibold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl glass-panel text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-cyan-300 text-xs sm:text-sm font-semibold transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                <span>LinkedIn</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl glass-panel text-slate-700 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-300 text-xs sm:text-sm font-semibold transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>GitHub</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl glass-panel border-amber-500/30 text-amber-700 dark:text-amber-200 hover:border-amber-500/60 text-xs sm:text-sm font-semibold transition-colors"
              >
                <Trophy className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>LeetCode 2006</span>
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.dispatchEvent(new CustomEvent("open-anand-ai"))}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-blue-500/10 dark:bg-cyan-500/15 border border-blue-500/30 dark:border-cyan-400/35 text-blue-700 dark:text-cyan-200 hover:bg-blue-500/20 dark:hover:bg-cyan-500/25 text-xs sm:text-sm font-semibold transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask Anand AI</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Three.js Scene + Compact Terminal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-6 space-y-3"
          >
            {/* 3D Canvas Stage */}
            <div className="relative h-[245px] sm:h-[265px] w-full rounded-2xl overflow-hidden glass-panel border-blue-500/20 dark:border-cyan-500/25">
              <Suspense
                fallback={
                  <div className="w-full h-full grid place-items-center font-mono text-xs text-blue-600 dark:text-cyan-300/70">
                    Initializing 3D Pipeline Core...
                  </div>
                }
              >
                <HeroPipeline3D />
              </Suspense>

              <div className="pointer-events-none absolute top-2.5 left-3 flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/90 dark:bg-[#050816]/85 border border-slate-200 dark:border-cyan-400/30 backdrop-blur-md shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-cyan-400 animate-pulse" />
                <span className="font-mono text-[10px] text-blue-700 dark:text-cyan-200 font-semibold">
                  3D DATA REACTOR • DRAG TO ORBIT
                </span>
              </div>

              <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/90 dark:bg-[#050816]/85 border border-emerald-500/30 font-mono text-[10px] text-emerald-700 dark:text-emerald-300 shadow-sm">
                  <CheckCircle2 className="w-3 h-3" />
                  YugabyteDB • Distributed SQL
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/90 dark:bg-[#050816]/85 border border-blue-500/25 dark:border-cyan-400/30 font-mono text-[10px] text-blue-700 dark:text-cyan-200 shadow-sm">
                  <Workflow className="w-3 h-3" />
                  S3 • SQS • Lambda
                </span>
              </div>
            </div>

            {/* Compact Python Terminal */}
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="rounded-xl glass-panel overflow-hidden"
            >
              <div className="flex items-center justify-between px-3.5 py-2 bg-slate-100/90 dark:bg-[#0a1224]/90 border-b border-slate-200 dark:border-slate-800/90">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-400" />
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="ml-2 font-mono text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                    <Terminal className="w-3 h-3 text-blue-600 dark:text-cyan-400" />
                    cloud_etl_pipeline.py
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                  <Database className="w-2.5 h-2.5" />
                  Python 3.12
                </span>
              </div>
              <pre className="language-python">
                <code className="language-python">{PYTHON_CODE}</code>
              </pre>
            </motion.div>
          </motion.div>
        </div>

        {/* Executive Proof Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mt-6"
        >
          {PROFILE.heroStats.map((stat, idx) => {
            const accentClass =
              stat.accent === "amber"
                ? "text-amber-600 dark:text-amber-300 border-amber-500/25"
                : stat.accent === "emerald"
                ? "text-emerald-600 dark:text-emerald-300 border-emerald-500/25"
                : "text-blue-600 dark:text-cyan-300 border-blue-500/20 dark:border-cyan-400/20";

            return (
              <motion.div
                key={idx}
                whileHover={{ y: -4, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className={`rounded-xl glass-panel glass-panel-hover px-4 py-3 border ${accentClass} cursor-default`}
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {stat.label}
                </p>
                <p className={`font-display text-lg sm:text-xl font-bold mt-0.5 ${accentClass.split(" ")[0]} ${accentClass.split(" ")[1]}`}>
                  {stat.value}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-medium">{stat.sub}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Bottom Live Tech Ticker + Scroll Cue (fills bottom cleanly!) */}
      <div className="container mx-auto max-w-7xl relative z-10 space-y-3 pt-2">
        <div className="relative overflow-hidden rounded-xl glass-panel py-2.5 px-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="animate-marquee gap-4 items-center">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-100/90 dark:bg-[#0a1224] border border-slate-200 dark:border-slate-800 font-mono text-[11px] text-slate-700 dark:text-slate-300 whitespace-nowrap"
              >
                <Sparkles className="w-3 h-3 text-blue-600 dark:text-cyan-400" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={scrollToAbout}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
          >
            <span>Explore Profile</span>
            <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
