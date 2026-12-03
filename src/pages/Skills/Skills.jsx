import { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Cloud,
  BrainCircuit,
  GitCompareArrows,
  CheckCircle2,
  SearchCheck,
  FileCode2,
  Layers,
  Server,
  Workflow,
  Activity,
  Cpu,
  Network,
  Sparkles,
} from "lucide-react";
import { FaJava, FaDocker, FaGitAlt } from "react-icons/fa";
import {
  SiPython,
  SiJavascript,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiElasticsearch,
  SiFastapi,
  SiLangchain,
  SiHuggingface,
  SiGithub,
  SiPostman,
} from "react-icons/si";
import LazySection from "@/components/LazySection";
import SpotlightCard from "@/components/ui/SpotlightCard";

const IconCloudDemo = lazy(() => import("@/components/globe"));

const SKILL_CATEGORIES = [
  {
    icon: Code2,
    title: "Programming",
    badgeClass: "text-blue-600 dark:text-cyan-300 border-blue-500/25 dark:border-cyan-400/25 bg-blue-500/10 dark:bg-cyan-500/10",
    skills: [
      { name: "Python", icon: <SiPython className="w-4 h-4 text-[#3776AB] dark:text-[#38bdf8]" /> },
      { name: "SQL", icon: <Database className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> },
      { name: "Java", icon: <FaJava className="w-4 h-4 text-amber-600 dark:text-amber-400" /> },
      { name: "JavaScript", icon: <SiJavascript className="w-4 h-4 text-amber-500 dark:text-[#facc15]" /> },
    ],
  },
  {
    icon: GitCompareArrows,
    title: "Data Engineering",
    badgeClass: "text-emerald-600 dark:text-emerald-300 border-emerald-500/25 dark:border-emerald-400/25 bg-emerald-500/10",
    skills: [
      { name: "Data Pipeline Validation", icon: <Workflow className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> },
      { name: "Data Quality Checks", icon: <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-cyan-400" /> },
      { name: "Source-to-Target Validation", icon: <GitCompareArrows className="w-4 h-4 text-emerald-600 dark:text-emerald-300" /> },
      { name: "Data Reconciliation", icon: <SearchCheck className="w-4 h-4 text-amber-600 dark:text-amber-400" /> },
      { name: "Python Scripting", icon: <FileCode2 className="w-4 h-4 text-sky-600 dark:text-sky-400" /> },
      { name: "SQL Queries", icon: <Database className="w-4 h-4 text-blue-600 dark:text-cyan-300" /> },
    ],
  },
  {
    icon: Database,
    title: "Databases & Search",
    badgeClass: "text-sky-600 dark:text-sky-300 border-sky-500/25 dark:border-sky-400/25 bg-sky-500/10",
    skills: [
      { name: "YugabyteDB", icon: <Layers className="w-4 h-4 text-orange-500 dark:text-orange-400" /> },
      { name: "PostgreSQL", icon: <SiPostgresql className="w-4 h-4 text-[#336791] dark:text-[#60a5fa]" /> },
      { name: "MySQL", icon: <SiMysql className="w-4 h-4 text-[#00758F] dark:text-[#38bdf8]" /> },
      { name: "MongoDB", icon: <SiMongodb className="w-4 h-4 text-[#47A248] dark:text-[#4ade80]" /> },
      { name: "DynamoDB", icon: <Database className="w-4 h-4 text-amber-600 dark:text-amber-400" /> },
      { name: "Redis", icon: <SiRedis className="w-4 h-4 text-[#DC382D] dark:text-[#f87171]" /> },
      { name: "Elasticsearch", icon: <SiElasticsearch className="w-4 h-4 text-amber-600 dark:text-[#facc15]" /> },
      { name: "Qdrant", icon: <Cpu className="w-4 h-4 text-rose-500 dark:text-rose-400" /> },
    ],
  },
  {
    icon: Cloud,
    title: "AWS & DevOps",
    badgeClass: "text-amber-600 dark:text-amber-300 border-amber-500/25 dark:border-amber-400/25 bg-amber-500/10",
    skills: [
      { name: "AWS S3", icon: <Cloud className="w-4 h-4 text-amber-600 dark:text-amber-400" /> },
      { name: "AWS SQS", icon: <Workflow className="w-4 h-4 text-orange-500 dark:text-orange-400" /> },
      { name: "AWS Lambda", icon: <Activity className="w-4 h-4 text-amber-600 dark:text-amber-300" /> },
      { name: "AWS EC2", icon: <Server className="w-4 h-4 text-sky-600 dark:text-sky-400" /> },
      { name: "API Gateway", icon: <Network className="w-4 h-4 text-blue-600 dark:text-cyan-400" /> },
      { name: "CloudWatch", icon: <SearchCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> },
      { name: "Docker", icon: <FaDocker className="w-4 h-4 text-[#2496ED] dark:text-[#38bdf8]" /> },
      { name: "Git", icon: <FaGitAlt className="w-4 h-4 text-[#F05032] dark:text-[#fb923c]" /> },
      { name: "GitHub", icon: <SiGithub className="w-4 h-4 text-slate-800 dark:text-slate-200" /> },
      { name: "Postman", icon: <SiPostman className="w-4 h-4 text-[#FF6C37] dark:text-[#fb923c]" /> },
    ],
  },
  {
    icon: BrainCircuit,
    title: "Frameworks & AI",
    badgeClass: "text-blue-600 dark:text-cyan-300 border-blue-500/25 dark:border-cyan-400/25 bg-blue-500/10 dark:bg-cyan-500/10",
    wide: true,
    skills: [
      { name: "FastAPI", icon: <SiFastapi className="w-4 h-4 text-[#009688] dark:text-[#2dd4bf]" /> },
      { name: "LangChain", icon: <SiLangchain className="w-4 h-4 text-emerald-600 dark:text-emerald-300" /> },
      { name: "LangGraph", icon: <Network className="w-4 h-4 text-blue-600 dark:text-cyan-300" /> },
      { name: "LlamaIndex", icon: <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-300" /> },
      { name: "Hugging Face Transformers", icon: <SiHuggingface className="w-4 h-4 text-amber-500 dark:text-[#fbbf24]" /> },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section className="relative py-14 md:py-16 px-4 sm:px-6 overflow-hidden w-full">
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header + 3D Tech Cloud */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-3"
          >
            <p className="font-mono text-xs text-blue-600 dark:text-cyan-400 uppercase tracking-[0.2em]">
              02 / Technical Arsenal
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900 dark:text-white tracking-tight">
              Data, Cloud &amp;{" "}
              <span className="gradient-text">AI Stack</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm max-w-2xl leading-relaxed">
              Built around Python, SQL, distributed databases, and serverless AWS infrastructure
              for high-integrity pipelines and production agentic workflows.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {[
                "End-to-End Pipeline Validation",
                "YugabyteDB & PostgreSQL",
                "AWS Serverless (S3 / SQS / Lambda)",
                "Agentic RAG & Vector Search",
              ].map((pill) => (
                <span
                  key={pill}
                  className="px-2.5 py-1 rounded-full text-[11px] font-mono border border-blue-500/20 dark:border-cyan-400/20 bg-blue-500/10 dark:bg-cyan-500/10 text-blue-700 dark:text-cyan-200"
                >
                  {pill}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex justify-center lg:justify-end w-full"
          >
            <LazySection minHeight="280px" rootMargin="120px 0px" className="w-full flex justify-center lg:justify-end">
              <Suspense
                fallback={
                  <div className="h-[200px] w-[200px] grid place-items-center font-mono text-xs text-blue-600 dark:text-cyan-400/70">
                    Loading 3D Skill Sphere...
                  </div>
                }
              >
                <IconCloudDemo />
              </Suspense>
            </LazySection>
          </motion.div>
        </div>

        {/* Bento Skill Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = category.icon;
            const colSpan =
              idx < 2 ? "lg:col-span-3" : category.wide ? "md:col-span-2 lg:col-span-2" : "lg:col-span-2";

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={colSpan}
              >
                <SpotlightCard className="p-4 sm:p-5 h-full">
                  <div className="flex items-center gap-2.5 mb-3.5">
                    <div
                      className={`w-9 h-9 rounded-lg border flex items-center justify-center ${category.badgeClass}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {category.title}
                      </h3>
                      <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                        {category.skills.length} capabilities
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <motion.span
                        key={skill.name}
                        whileHover={{ y: -2, scale: 1.04 }}
                        transition={{ type: "spring", stiffness: 360, damping: 20 }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100/90 dark:bg-[#070d1c]/80 border border-slate-200 dark:border-slate-800 hover:border-blue-400/60 dark:hover:border-cyan-400/45 text-slate-800 dark:text-slate-200 text-xs font-medium transition-colors cursor-default shadow-sm"
                      >
                        {skill.icon}
                        <span>{skill.name}</span>
                      </motion.span>
                    ))}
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
