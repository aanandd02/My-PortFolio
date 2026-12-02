import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import DataPipelineSimulator from "@/components/DataPipelineSimulator";
import { EXPERIENCE_DATA } from "@/data/portfolioData";

export default function ExperienceSection() {
  return (
    <section className="relative py-14 md:py-16 px-4 sm:px-6 overflow-hidden w-full">
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <p className="font-mono text-xs text-blue-600 dark:text-cyan-400 uppercase tracking-[0.2em] mb-1.5">
            03 / Career Trajectory
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900 dark:text-white tracking-tight">
            Professional{" "}
            <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-2xl text-sm">
            Validating enterprise data pipelines, engineering serverless event-driven systems,
            and scaling high-concurrency backend architectures.
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative space-y-5">
          {/* Glowing vertical rail on md+ */}
          <div className="hidden md:block absolute left-5 top-4 bottom-4 w-px bg-gradient-to-b from-blue-500/60 via-emerald-500/45 to-amber-500/30 dark:from-cyan-400/70 dark:via-emerald-400/45 dark:to-amber-400/30" />

          {EXPERIENCE_DATA.map((exp, idx) => {
            const dotColor =
              exp.accent === "cyan"
                ? "bg-blue-600 dark:bg-cyan-400 shadow-[0_0_16px_rgba(37,99,235,0.6)] dark:shadow-[0_0_20px_rgba(34,211,238,0.8)]"
                : exp.accent === "emerald"
                ? "bg-emerald-500 dark:bg-emerald-400 shadow-[0_0_16px_rgba(16,185,129,0.6)]"
                : "bg-amber-500 dark:bg-amber-400 shadow-[0_0_16px_rgba(245,158,11,0.6)]";

            const badgeStyle =
              exp.accent === "cyan"
                ? "text-blue-700 dark:text-cyan-300 bg-blue-500/10 dark:bg-cyan-500/15 border-blue-500/30 dark:border-cyan-400/35"
                : exp.accent === "emerald"
                ? "text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 dark:bg-emerald-500/15 border-emerald-500/30 dark:border-emerald-400/35"
                : "text-amber-700 dark:text-amber-300 bg-amber-500/10 dark:bg-amber-500/15 border-amber-500/30 dark:border-amber-400/35";

            return (
              <motion.div
                key={`${exp.company}-${exp.period}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative md:pl-12"
              >
                {/* Timeline node */}
                <div className="hidden md:flex absolute left-[12px] top-6 w-[16px] h-[16px] rounded-full bg-white dark:bg-[#050816] border-2 border-slate-300 dark:border-slate-700 items-center justify-center">
                  <span className={`w-2 h-2 rounded-full ${dotColor}`} />
                </div>

                <SpotlightCard className="p-5">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pb-3.5 border-b border-slate-200 dark:border-slate-800/80">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border ${badgeStyle}`}
                        >
                          <Briefcase className="w-3 h-3" />
                          {exp.badge}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                          {exp.role}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
                        <span className="font-bold text-blue-700 dark:text-cyan-300 flex items-center gap-1">
                          {exp.company}
                          <ArrowRight className="w-3 h-3 text-slate-400 dark:text-slate-500" />
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 text-xs">
                          <MapPin className="w-3 h-3" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 self-start lg:self-center px-3 py-1 rounded-lg bg-slate-100 dark:bg-[#070d1c] border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-700 dark:text-slate-300">
                      <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Impact bullets */}
                  <ul className="mt-3.5 space-y-2">
                    {exp.highlights.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Stack Pills */}
                  <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-800/60 flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 font-mono text-[11px] text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        <DataPipelineSimulator />
      </div>
    </section>
  );
}
