import { motion } from "framer-motion";
import { Trophy, ServerCog, ArrowUpRight } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { ACHIEVEMENTS_DATA } from "@/data/portfolioData";
import { playHoverSound } from "@/lib/sounds";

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
                <SpotlightCard className="p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${badgeStyle}`}>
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

                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-200 dark:border-slate-800/80">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={playHoverSound}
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
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
