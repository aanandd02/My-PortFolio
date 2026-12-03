import { motion } from "framer-motion";
import { Database, ShieldCheck, Sparkles, MapPin, GraduationCap } from "lucide-react";
import HeroImg from "@/assets/images/Anand.jpg";
import SpotlightCard from "@/components/ui/SpotlightCard";
import HolographicCard from "@/components/ui/HolographicCard";
import { PROFILE } from "@/data/portfolioData";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Cloud Data Pipelines & SQL",
    desc: "End-to-end ETL workflows, schema enforcement, distributed SQL optimization, and high-integrity data delivery across AWS & YugabyteDB.",
    accent: "text-blue-600 dark:text-cyan-300 bg-blue-500/10 dark:bg-cyan-500/10 border-blue-500/25 dark:border-cyan-400/25",
  },
  {
    icon: Database,
    title: "Distributed Backends & Databases",
    desc: "Transaction-safe MySQL updates, atomic MongoDB reservations, Elasticsearch indexing, and serverless AWS Lambda + SQS workflows.",
    accent: "text-emerald-600 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/25 dark:border-emerald-400/25",
  },
  {
    icon: Sparkles,
    title: "Production AI & Agentic Systems",
    desc: "Multimodal OCR + Vision LLM pipelines, LangGraph multi-tool agents, Qdrant hybrid retrieval, and Tree-sitter code intelligence.",
    accent: "text-amber-600 dark:text-amber-300 bg-amber-500/10 border-amber-500/25 dark:border-amber-400/25",
  },
];

export default function About() {
  return (
    <section className="py-14 md:py-16 px-4 sm:px-6 relative overflow-hidden w-full">
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <p className="font-mono text-xs text-blue-600 dark:text-cyan-400 uppercase tracking-[0.2em] mb-1.5">
            01 / Profile Overview
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900 dark:text-white tracking-tight">
            Engineering Reliable{" "}
            <span className="gradient-text">Data &amp; AI Systems</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* 3D Holographic Multi-Layer Z-Depth Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 mx-auto w-full max-w-[275px]"
          >
            <HolographicCard className="p-2.5">
              <div
                style={{ transform: "translateZ(12px)", transformStyle: "preserve-3d" }}
                className="relative aspect-[4/5] overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-900"
              >
                <img
                  src={HeroImg}
                  alt="Portrait of Anand Shukla"
                  width={1074}
                  height={1432}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />

                {/* Floating Z-Depth Badge Layer */}
                <div
                  style={{ transform: "translateZ(34px)" }}
                  className="absolute bottom-2.5 left-2.5 right-2.5 flex flex-col gap-0.5 rounded-lg bg-slate-950/55 backdrop-blur-md border border-white/15 px-3 py-2 shadow-lg"
                >
                  <span className="font-display font-bold text-white text-sm">
                    {PROFILE.name}
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono text-cyan-300">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-2.5 h-2.5" /> Hyderabad, IN
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <GraduationCap className="w-2.5 h-2.5" /> IIIT Nagpur
                    </span>
                  </div>
                </div>
              </div>
            </HolographicCard>
          </motion.div>

          {/* Summary & 3 Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 space-y-4"
          >
            <SpotlightCard className="p-5 sm:p-6" enableTilt={false}>
              <p className="text-slate-700 dark:text-slate-200 text-sm sm:text-[15px] leading-relaxed font-medium">
                {PROFILE.summary}
              </p>
            </SpotlightCard>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {PILLARS.map((pillar, idx) => (
                <SpotlightCard key={idx} className="p-4 sm:p-5">
                  <div
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center mb-3 ${pillar.accent}`}
                  >
                    <pillar.icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display font-bold text-slate-900 dark:text-slate-100 text-sm mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                    {pillar.desc}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
