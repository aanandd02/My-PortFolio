import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, BookOpen } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { EDUCATION_DATA } from "@/data/portfolioData";

export default function EducationSection() {
  return (
    <section className="relative py-20 px-4 sm:px-6 overflow-hidden w-full">
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <p className="font-mono text-xs text-blue-600 dark:text-cyan-400 uppercase tracking-[0.2em] mb-1.5">
            04 / Academic Foundation
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900 dark:text-white tracking-tight">
            <span className="gradient-text">Education</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SpotlightCard className="p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-blue-500/15 to-emerald-500/15 dark:from-cyan-500/20 dark:to-emerald-500/20 border border-blue-500/25 dark:border-cyan-400/30 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-blue-600 dark:text-cyan-300" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-slate-900 dark:text-white">
                    {EDUCATION_DATA.institution}
                  </h3>
                  <p className="text-emerald-700 dark:text-emerald-300 font-semibold text-xs sm:text-sm">
                    {EDUCATION_DATA.degree}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 pt-0.5">
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                      {EDUCATION_DATA.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      {EDUCATION_DATA.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:text-right shrink-0">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 dark:border-emerald-400/30 font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
                  B.Tech Graduate • Class of 2026
                </span>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800/80">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-3">
                <BookOpen className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                Relevant Coursework
              </p>
              <div className="flex flex-wrap gap-2">
                {EDUCATION_DATA.coursework.map((course) => (
                  <span
                    key={course}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#070d1c] border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs font-medium hover:border-blue-400 dark:hover:border-cyan-400/35 transition-colors"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
