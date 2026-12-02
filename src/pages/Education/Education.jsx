import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, BookOpen, School } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { EDUCATION_DATA } from "@/data/portfolioData";

export default function EducationSection() {
  return (
    <section className="relative py-14 md:py-16 px-4 sm:px-6 overflow-hidden w-full">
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
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm">
            Academic journey from school foundations to B.Tech engineering at IIIT Nagpur.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {EDUCATION_DATA.map((edu, idx) => {
            const Icon = edu.wide ? GraduationCap : School;
            return (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={edu.wide ? "md:col-span-2" : ""}
              >
                <SpotlightCard className="p-5 sm:p-6 h-full">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-blue-500/15 to-emerald-500/15 dark:from-cyan-500/20 dark:to-emerald-500/20 border border-blue-500/25 dark:border-cyan-400/30 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-blue-600 dark:text-cyan-300" />
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-display text-base sm:text-lg lg:text-xl font-bold text-slate-900 dark:text-white">
                          {edu.degree}
                        </h3>
                        <p className="text-emerald-700 dark:text-emerald-300 font-semibold text-xs sm:text-sm">
                          {edu.institution}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 pt-0.5">
                          <span className="inline-flex items-center gap-1.5 font-mono">
                            <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                            {edu.period}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono">
                            <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                            {edu.location}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 dark:border-emerald-400/30 font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
                        {edu.badge}
                      </span>
                    </div>
                  </div>

                  {edu.coursework && (
                    <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800/80">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-2.5">
                        <BookOpen className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                        Relevant Coursework
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-[#070d1c] border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs font-medium hover:border-blue-400 dark:hover:border-cyan-400/35 transition-colors"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {edu.description && (
                    <p className="mt-4 pt-3.5 border-t border-slate-200/80 dark:border-slate-800/70 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {edu.description}
                    </p>
                  )}
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
