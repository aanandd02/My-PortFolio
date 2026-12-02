import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Github, ExternalLink, Sparkles, CheckCircle2, ArrowRight, Terminal, Cpu } from "lucide-react";

export default function ProjectCaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const askAIAboutProject = () => {
    const title = project.title;
    onClose();
    window.dispatchEvent(
      new CustomEvent("open-anand-ai", {
        detail: { prompt: `Explain the architecture and impact of ${title}` },
      })
    );
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[105] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[86dvh] overflow-y-auto rounded-2xl bg-white dark:bg-[#070d1c] border border-slate-200 dark:border-cyan-400/30 shadow-2xl p-5 sm:p-7 space-y-5"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                  {project.category || "Architecture Case Study"}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Problem & Overview */}
            <div className="space-y-2">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Engineering Problem &amp; Goal
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {project.problem || project.description}
              </p>
            </div>

            {/* Pipeline Flow */}
            {project.pipelineSteps && (
              <div className="rounded-xl bg-slate-50 dark:bg-[#050a16] border border-slate-200 dark:border-slate-800 p-4">
                <div className="flex items-center gap-1.5 mb-2.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <Cpu className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                  <span>Execution Pipeline</span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {project.pipelineSteps.map((step, i) => (
                    <span key={step} className="inline-flex items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#0a1326] border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-800 dark:text-slate-200">
                        {step}
                      </span>
                      {i < project.pipelineSteps.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                      )}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Key Decisions / Highlights */}
            {project.highlights && (
              <div className="space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Architecture &amp; Implementation Details
                </h4>
                <ul className="space-y-2">
                  {project.highlights.map((h, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Sample Output / Payload */}
            {project.sampleOutput && (
              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 px-3.5 py-2 bg-slate-100 dark:bg-[#0a1224] border-b border-slate-200 dark:border-slate-800 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                  <Terminal className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                  <span>Sample Output / Schema Preview</span>
                </div>
                <pre className="p-3.5 bg-slate-50 dark:bg-[#050816] font-mono text-[11px] sm:text-xs text-slate-800 dark:text-emerald-300 overflow-x-auto leading-relaxed">
                  {project.sampleOutput}
                </pre>
              </div>
            )}

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-[#0a1224] border border-slate-200 dark:border-slate-800 font-mono text-[11px] text-slate-700 dark:text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Footer Actions */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub Repo</span>
                  </a>
                )}
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-semibold"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={askAIAboutProject}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-cyan-400 dark:to-emerald-400 text-white dark:text-[#04070f] text-xs font-bold hover:brightness-110 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask Anand AI about this</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
