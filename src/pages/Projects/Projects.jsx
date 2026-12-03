import { Suspense, lazy, useState } from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import {
  Github,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  Cpu,
  Layers,
  Sparkles,
  Boxes,
  Database,
  FileSearch,
} from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ProjectCaseStudyModal from "@/components/ProjectCaseStudyModal";
import { FLAGSHIP_PROJECTS, ARCHIVE_PROJECTS } from "@/data/portfolioData";

const Pipeline3DShowcase = lazy(() => import("@/components/three/Pipeline3DShowcase"));

export default function Projects() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const canTilt =
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const totalCount = FLAGSHIP_PROJECTS.length + ARCHIVE_PROJECTS.length;

  const showFlagships = activeTab === "all" || activeTab === "flagship";
  const showShipped = activeTab === "all" || activeTab === "shipped";

  return (
    <section className="relative py-14 md:py-16 px-4 sm:px-6 overflow-hidden w-full">
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6 md:mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-mono text-xs text-blue-600 dark:text-cyan-400 uppercase tracking-[0.2em] mb-1.5">
              05 / Engineering Showcase
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900 dark:text-white tracking-tight">
              All Projects <span className="gradient-text">({totalCount})</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-2xl text-sm">
              Flagship AI &amp; Data Engineering systems plus all shipped full-stack, automation, and backend APIs.
            </p>
          </motion.div>

          {/* Filter Tabs */}
          <div className="inline-flex flex-wrap p-1 rounded-xl glass-panel self-start gap-1">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === "all"
                  ? "bg-blue-600/10 dark:bg-cyan-500/20 text-blue-700 dark:text-cyan-200 border border-blue-500/30 dark:border-cyan-400/35"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <Boxes className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
              All ({totalCount})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("flagship")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === "flagship"
                  ? "bg-blue-600/10 dark:bg-cyan-500/20 text-blue-700 dark:text-cyan-200 border border-blue-500/30 dark:border-cyan-400/35"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
              AI &amp; Data ({FLAGSHIP_PROJECTS.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("shipped")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === "shipped"
                  ? "bg-blue-600/10 dark:bg-cyan-500/20 text-blue-700 dark:text-cyan-200 border border-blue-500/30 dark:border-cyan-400/35"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              Full-Stack &amp; APIs ({ARCHIVE_PROJECTS.length})
            </button>
          </div>
        </div>

        {/* Interactive 3D Pipeline Topology Showcase */}
        <Suspense fallback={null}>
          <Pipeline3DShowcase />
        </Suspense>

        {/* Flagship Resume Projects - Compact 3-Column Bento Grid */}
        {showFlagships && (
          <div className="space-y-4 mb-10">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-blue-700 dark:text-cyan-300 font-semibold">
                Flagship AI &amp; Data Engineering Systems
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-blue-500/35 dark:from-cyan-500/35 to-transparent" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {FLAGSHIP_PROJECTS.map((project, idx) => (
                <FlagshipProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  onInspect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        )}

        {/* All Shipped Full-Stack & Backend Builds - Compact 3-Column Grid */}
        {showShipped && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-300 font-semibold">
                Shipped Full-Stack, Automation &amp; Backend Builds
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-emerald-500/35 to-transparent" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {ARCHIVE_PROJECTS.map((project, idx) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
                >
                  <Tilt
                    tiltEnable={canTilt}
                    tiltMaxAngleX={3}
                    tiltMaxAngleY={3}
                    perspective={1200}
                    transitionSpeed={1000}
                    className="h-full"
                  >
                    <SpotlightCard className="h-full flex flex-col overflow-hidden" enableTilt={false}>
                      {/* Compact Image or Technical Header */}
                      {project.image ? (
                        <div className="relative h-36 w-full overflow-hidden bg-slate-200 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800/80">
                          <img
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                          <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white/90 dark:bg-[#050816]/85 border border-slate-200 dark:border-slate-700/80 text-blue-700 dark:text-cyan-300 font-semibold">
                              0{idx + 1}
                            </span>
                            <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white/90 dark:bg-[#050816]/85 border border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-300">
                              {project.date}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="relative h-36 w-full overflow-hidden bg-gradient-to-br from-blue-50 via-cyan-50 to-emerald-50 dark:from-[#07152b] dark:via-[#091b33] dark:to-[#061224] border-b border-slate-200 dark:border-slate-800/80 p-4 flex flex-col justify-between">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white/90 dark:bg-[#050816]/80 border border-blue-300 dark:border-cyan-400/30 text-blue-700 dark:text-cyan-300 font-semibold">
                              0{idx + 1} • API
                            </span>
                            <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white/90 dark:bg-[#050816]/80 border border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-300">
                              {project.date}
                            </span>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-lg bg-blue-500/15 dark:bg-cyan-500/15 border border-blue-500/30 dark:border-cyan-400/30 flex items-center justify-center">
                              <Database className="w-4 h-4 text-blue-700 dark:text-cyan-300" />
                            </div>
                            <span className="font-mono text-xs text-blue-800 dark:text-cyan-200 font-semibold">
                              {project.badge || "Backend Architecture"}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Card Body */}
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-1.5">
                            {project.title}
                          </h3>
                          <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed mb-3 line-clamp-3">
                            {project.description}
                          </p>
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {project.tech.map((t) => (
                              <span
                                key={t}
                                className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#070d1c] border border-slate-200 dark:border-slate-800 font-mono text-[10px] text-slate-700 dark:text-slate-300"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-200 dark:border-slate-800/80 flex items-center gap-4">
                          {project.githubLink && (
                            <a
                              href={project.githubLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-cyan-300 transition-colors"
                            >
                              <Github className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                              <span>Code</span>
                            </a>
                          )}
                          {project.liveLink && (
                            <a
                              href={project.liveLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:text-emerald-600 dark:hover:text-emerald-200 transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              <span>Live</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </SpotlightCard>
                  </Tilt>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

function FlagshipProjectCard({ project, index, onInspect }) {
  const accentText =
    project.accent === "emerald"
      ? "text-emerald-600 dark:text-emerald-300"
      : project.accent === "amber"
      ? "text-amber-600 dark:text-amber-300"
      : "text-blue-600 dark:text-cyan-300";

  const accentBadge =
    project.accent === "emerald"
      ? "bg-emerald-500/10 dark:bg-emerald-500/15 border-emerald-500/30 dark:border-emerald-400/30 text-emerald-700 dark:text-emerald-300"
      : project.accent === "amber"
      ? "bg-amber-500/10 dark:bg-amber-500/15 border-amber-500/30 dark:border-amber-400/30 text-amber-700 dark:text-amber-300"
      : "bg-blue-500/10 dark:bg-cyan-500/15 border-blue-500/30 dark:border-cyan-400/30 text-blue-700 dark:text-cyan-300";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className="h-full"
    >
      <Tilt
        tiltMaxAngleX={3}
        tiltMaxAngleY={3}
        perspective={1200}
        transitionSpeed={1100}
        className="h-full"
      >
        <SpotlightCard className="p-5 h-full flex flex-col justify-between" enableTilt={false}>
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                0{index + 1} / FLAGSHIP
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${accentBadge}`}
              >
                {project.tag}
              </span>
            </div>

            <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
              {project.title}
            </h3>

            {/* Compact Horizontal Pipeline Flow Chips */}
            <div className="rounded-xl bg-slate-100/90 dark:bg-[#050a16]/90 border border-slate-200 dark:border-slate-800/90 p-2.5">
              <div className="flex items-center gap-1.5 mb-1.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                <Cpu className={`w-3 h-3 ${accentText}`} />
                <span>Pipeline Flow</span>
              </div>
              <div className="flex flex-wrap items-center gap-1">
                {project.pipelineSteps.map((step, stepIdx) => (
                  <span key={step} className="inline-flex items-center gap-1">
                    <span className="px-1.5 py-0.5 rounded bg-white dark:bg-[#0a1326] border border-slate-200 dark:border-slate-800 font-mono text-[10px] text-slate-800 dark:text-slate-200">
                      {step}
                    </span>
                    {stepIdx < project.pipelineSteps.length - 1 && (
                      <ArrowRight className={`w-2.5 h-2.5 ${accentText}`} />
                    )}
                  </span>
                ))}
              </div>
            </div>

            <ul className="space-y-2 pt-0.5">
              {project.highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-700 dark:text-slate-300/95 text-xs leading-relaxed">
                  <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${accentText}`} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800/80 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#070d1c] border border-slate-200 dark:border-slate-800 font-mono text-[10px] text-slate-700 dark:text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-cyan-300 hover:text-blue-600 dark:hover:text-cyan-200 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>View on GitHub</span>
                <ArrowRight className="w-3 h-3" />
              </a>

              <button
                type="button"
                onClick={() => onInspect(project)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-cyan-400/50 text-[11px] font-semibold text-slate-700 dark:text-slate-200 transition-colors"
              >
                <FileSearch className="w-3 h-3 text-blue-600 dark:text-cyan-400" />
                <span>Case Study</span>
              </button>
            </div>
          </div>
        </SpotlightCard>
      </Tilt>
    </motion.div>
  );
}
