import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Play,
  RotateCcw,
  Cloud,
  Cpu,
  Database,
  Layers,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";

const STAGES = [
  {
    id: "source",
    tier: "01 • SOURCE DATASETS",
    title: "AWS-Hosted Datasets",
    icon: Cloud,
    scope: "S3 & Cloud Extracts",
    phase: "Source Baseline",
    detail:
      "Reads processed batch files and source tables from AWS-hosted datasets to establish record counts and schema baselines.",
    snippet: "aws_df = read_aws_dataset(partition_date)  # capture source schema & counts",
  },
  {
    id: "checks",
    tier: "02 • VALIDATION SCRIPTS",
    title: "Python & SQL Quality Checks",
    icon: Cpu,
    scope: "Python + SQL Queries",
    phase: "DQ & Transform",
    detail:
      "Executes Python validation scripts and SQL checks to compare field values, duplicates, nulls, and transformation logic.",
    snippet: "SELECT record_id, checksum FROM staging_vw WHERE status IS NOT NULL;",
  },
  {
    id: "reconcile",
    tier: "03 • TARGET VERIFICATION",
    title: "YugabyteDB Reconciliation",
    icon: Database,
    scope: "YugabyteDB Cluster",
    phase: "Mismatch Audit",
    detail:
      "Performs record-level comparisons against YugabyteDB target tables and isolates any data mismatches across pipelines.",
    snippet: "diff = reconcile_records(aws_source, yugabyte_target, key='record_id')",
  },
];

export default function DataPipelineSimulator() {
  const [expanded, setExpanded] = useState(false);
  const [activeStep, setActiveStep] = useState(-1); // -1 idle, 0..2 running, 3 complete
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const runSimulation = () => {
    if (activeStep >= 0 && activeStep < 3) return;
    clearTimers();
    setActiveStep(0);
    timersRef.current.push(
      window.setTimeout(() => setActiveStep(1), 650),
      window.setTimeout(() => setActiveStep(2), 1300),
      window.setTimeout(() => setActiveStep(3), 1950)
    );
  };

  const reset = () => {
    clearTimers();
    setActiveStep(-1);
  };

  const isRunning = activeStep >= 0 && activeStep < 3;

  return (
    <div className="mt-7">
      <SpotlightCard className="p-5" enableTilt={false}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 dark:bg-cyan-500/15 border border-blue-500/25 dark:border-cyan-400/30 flex items-center justify-center text-blue-600 dark:text-cyan-300 shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Data Pipeline Validation Workflow
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
                  AWS → Python / SQL → YugabyteDB
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Source-to-target checks, record-level comparison &amp; mismatch investigation workflow from my KFintech Data Engineering role.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 self-start sm:self-center px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-blue-400 dark:hover:border-cyan-400/50 transition-colors"
          >
            <span>{expanded ? "Hide Workflow" : "Inspect Workflow"}</span>
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28 }}
              className="overflow-hidden"
            >
              <div className="mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#070d1c] border border-slate-200 dark:border-slate-800">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      Source-to-Target Parity
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#070d1c] border border-slate-200 dark:border-slate-800">
                      Record-Level Reconciliation
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={runSimulation}
                      disabled={isRunning}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-600 dark:from-cyan-400 dark:to-emerald-400 text-white dark:text-[#04070f] text-xs font-bold hover:brightness-110 disabled:opacity-60 transition-all"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>
                        {isRunning
                          ? "Running Checks..."
                          : activeStep === 3
                          ? "Replay Workflow"
                          : "Run Validation Trace"}
                      </span>
                    </button>
                    {activeStep !== -1 && (
                      <button
                        type="button"
                        onClick={reset}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* 3-Stage Authentic Validation Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  {STAGES.map((st, idx) => {
                    const Icon = st.icon;
                    const isCurrent = activeStep === idx;
                    const isDone = activeStep > idx;

                    return (
                      <div
                        key={st.id}
                        className={`relative rounded-xl p-4 border transition-all duration-300 ${
                          isCurrent
                            ? "bg-blue-50/90 dark:bg-cyan-500/10 border-blue-500 dark:border-cyan-400 shadow-md"
                            : isDone
                            ? "bg-emerald-50/60 dark:bg-emerald-500/[0.08] border-emerald-500/40"
                            : "bg-slate-50/80 dark:bg-[#050a16] border-slate-200 dark:border-slate-800"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="font-mono text-[10px] font-semibold tracking-wider text-blue-700 dark:text-cyan-300">
                            {st.tier}
                          </span>
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          ) : isCurrent ? (
                            <span className="h-2 w-2 rounded-full bg-blue-600 dark:bg-cyan-400 animate-ping" />
                          ) : (
                            <Icon className="w-4 h-4 text-slate-400" />
                          )}
                        </div>

                        <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-1">
                          {st.title}
                        </h4>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
                          {st.detail}
                        </p>

                        <div className="flex items-center justify-between font-mono text-[10px] pt-2 border-t border-slate-200/80 dark:border-slate-800">
                          <span className="text-slate-700 dark:text-slate-300">{st.scope}</span>
                          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                            {st.phase}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Live Validation Trace */}
                <div className="rounded-xl bg-slate-100 dark:bg-[#050a16] border border-slate-200 dark:border-slate-800 p-3 font-mono text-[11px] flex items-center gap-2 overflow-x-auto">
                  <ArrowRight className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400 shrink-0" />
                  {activeStep === -1 && (
                    <span className="text-slate-600 dark:text-slate-400">
                      Ready: Click &ldquo;Run Validation Trace&rdquo; to step through AWS extraction, Python/SQL checks, and YugabyteDB reconciliation.
                    </span>
                  )}
                  {activeStep >= 0 && activeStep <= 2 && (
                    <span className="text-blue-700 dark:text-cyan-300">
                      [{STAGES[activeStep].tier}] {STAGES[activeStep].snippet}
                    </span>
                  )}
                  {activeStep === 3 && (
                    <span className="text-emerald-700 dark:text-emerald-300">
                      ✓ Validation Trace Complete: AWS source datasets verified against YugabyteDB via source-to-target and record-level checks.
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </SpotlightCard>
    </div>
  );
}
