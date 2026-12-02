import { motion } from "framer-motion";
import { Trophy, ServerCog, ArrowUpRight, Award, GitBranch } from "lucide-react";
import HolographicCard from "@/components/ui/HolographicCard";
import { ACHIEVEMENTS_DATA } from "@/data/portfolioData";

export default function AchievementsSection() {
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
          <p className="font-mono text-xs text-amber-600 dark:text-amber-400 uppercase tracking-[0.2em] mb-1.5">
            06 / Competitive &amp; Engineering Milestones
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900 dark:text-white tracking-tight">
            Achievements &amp;{" "}
            <span className="gradient-text-gold">Recognition</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ACHIEVEMENTS_DATA.map((item, idx) => {
            const isGold = item.accent === "amber";
            const Icon = isGold ? Trophy : ServerCog;
            const badgeStyle = isGold
              ? "bg-amber-500/10 dark:bg-amber-500/15 border-amber-500/30 dark:border-amber-400/35 text-amber-600 dark:text-amber-300"
              : "bg-blue-500/10 dark:bg-cyan-500/15 border-blue-500/30 dark:border-cyan-400/35 text-blue-600 dark:text-cyan-300";

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <HolographicCard
                  variant={isGold ? "gold" : "cyan"}
                  className="p-6 h-full flex flex-col justify-between"
                >
                  <div style={{ transformStyle: "preserve-3d" }}>
                    <div
                      style={{ transform: "translateZ(26px)" }}
                      className="flex items-start justify-between gap-4 mb-4"
                    >
                      <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shadow-sm ${badgeStyle}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="text-right">
                        <span
                          className={`inline-block font-display text-xl sm:text-2xl font-extrabold ${
                            isGold ? "gradient-text-gold" : "gradient-text"
                          }`}
                        >
                          {item.metric}
                        </span>
                        <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {item.subMetric}
                        </p>
                      </div>
                    </div>

                    <h3
                      style={{ transform: "translateZ(18px)" }}
                      className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2"
                    >
                      {item.title}
                    </h3>
                    <p
                      style={{ transform: "translateZ(10px)" }}
                      className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed mb-4"
                    >
                      {item.description}
                    </p>

                    {isGold ? (
                      <div
                        style={{ transform: "translateZ(16px)" }}
                        className="rounded-xl bg-slate-100/85 dark:bg-[#070d1c] border border-slate-200 dark:border-slate-800 p-3 space-y-2"
                      >
                        <div className="flex items-center justify-between font-mono text-[11px]">
                          <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-300 font-semibold">
                            <Award className="w-3.5 h-3.5" />
                            Global Percentile (Top 2.44%)
                          </span>
                          <span className="text-slate-600 dark:text-slate-300">97.56%</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: "97.56%" }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full rounded-full bg-gradient-to-r from-amber-500 via-orange-400 to-yellow-400"
                          />
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-1 font-mono text-[10px]">
                          <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
                            Contest Rating: 2006
                          </span>
                          <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
                            400+ DSA Solved
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div
                        style={{ transform: "translateZ(16px)" }}
                        className="rounded-xl bg-slate-100/85 dark:bg-[#070d1c] border border-slate-200 dark:border-slate-800 p-3 space-y-2"
                      >
                        <div className="flex items-center justify-between font-mono text-[11px]">
                          <span className="inline-flex items-center gap-1.5 text-blue-700 dark:text-cyan-300 font-semibold">
                            <GitBranch className="w-3.5 h-3.5" />
                            Shipped Production Systems
                          </span>
                          <span className="text-slate-600 dark:text-slate-300">12 Projects</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                          {["Python & FastAPI", "AWS S3 / SQS / Lambda", "YugabyteDB / SQL", "Node.js & MongoDB"].map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-200 dark:border-slate-800/80">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold transition-colors ${
                        isGold
                          ? "text-amber-700 dark:text-amber-300 hover:text-amber-600 dark:hover:text-amber-200"
                          : "text-blue-700 dark:text-cyan-300 hover:text-blue-600 dark:hover:text-cyan-200"
                      }`}
                    >
                      <span>{item.linkLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </HolographicCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
