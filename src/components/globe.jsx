import { useEffect, useMemo, useRef, useState } from "react";
import { Cloud, Cpu, Database, Layers, Sparkles } from "lucide-react";
import { FaDocker, FaGitAlt, FaJava, FaReact } from "react-icons/fa";
import {
  SiElasticsearch,
  SiFastapi,
  SiGithub,
  SiHuggingface,
  SiJavascript,
  SiLangchain,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiRedis,
} from "react-icons/si";

const TECH_NODES = [
  { label: "Python", role: "ETL & Data Quality", Icon: SiPython, color: "#38bdf8" },
  { label: "SQL", role: "Reconciliation & CTEs", Icon: Database, color: "#34d399" },
  { label: "AWS", role: "S3 • SQS • Lambda", Icon: Cloud, color: "#f59e0b" },
  { label: "YugabyteDB", role: "Distributed SQL", Icon: Layers, color: "#fb923c" },
  { label: "PostgreSQL", role: "Relational Core", Icon: SiPostgresql, color: "#60a5fa" },
  { label: "MySQL", role: "Transactional DB", Icon: SiMysql, color: "#0ea5e9" },
  { label: "MongoDB", role: "Document Store", Icon: SiMongodb, color: "#4ade80" },
  { label: "Redis", role: "Cache & Broker", Icon: SiRedis, color: "#f87171" },
  { label: "Elasticsearch", role: "Search & Indexing", Icon: SiElasticsearch, color: "#facc15" },
  { label: "Qdrant", role: "Vector Database", Icon: Cpu, color: "#fb7185" },
  { label: "FastAPI", role: "Async Python APIs", Icon: SiFastapi, color: "#2dd4bf" },
  { label: "LangChain", role: "Agentic RAG Flows", Icon: SiLangchain, color: "#10b981" },
  { label: "Hugging Face", role: "Transformers & NLP", Icon: SiHuggingface, color: "#fbbf24" },
  { label: "Docker", role: "Containerization", Icon: FaDocker, color: "#38bdf8" },
  { label: "React", role: "Interactive UI", Icon: FaReact, color: "#61dafb" },
  { label: "Java", role: "Backend & DSA", Icon: FaJava, color: "#f87171" },
  { label: "JavaScript", role: "Full-Stack Runtime", Icon: SiJavascript, color: "#facc15" },
  { label: "Git", role: "Version Control", Icon: FaGitAlt, color: "#fb923c" },
  { label: "GitHub", role: "CI/CD & Repos", Icon: SiGithub, color: "#94a3b8" },
  { label: "Postman", role: "API Verification", Icon: SiPostman, color: "#fb923c" },
];

export default function IconCloudDemo() {
  const containerRef = useRef(null);
  const itemRefs = useRef([]);
  const rotRef = useRef({ x: 0.22, y: 0 });
  const velRef = useRef({ x: 0.0018, y: 0.0042 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });
  const pausedRef = useRef(false);
  const [activeIdx, setActiveIdx] = useState(0);

  const basePoints = useMemo(() => {
    const n = TECH_NODES.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return TECH_NODES.map((node, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      return {
        ...node,
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
      };
    });
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isMobile = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
    let inView = true;
    let isScrolling = false;
    let scrollTimer = 0;
    let lastFrameTime = 0;
    let rafId = 0;
    const radiusX = isMobile ? 86 : 112;
    const radiusY = isMobile ? 74 : 84;

    const onScroll = () => {
      if (!isMobile) return;
      isScrolling = true;
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        isScrolling = false;
      }, 160);
    };

    if (isMobile) {
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const updateDOM = () => {
      const cosX = Math.cos(rotRef.current.x);
      const sinX = Math.sin(rotRef.current.x);
      const cosY = Math.cos(rotRef.current.y);
      const sinY = Math.sin(rotRef.current.y);

      for (let i = 0; i < basePoints.length; i++) {
        const nodeEl = itemRefs.current[i];
        if (!nodeEl) continue;
        const p = basePoints[i];
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;
        const depth = (z2 + 1) / 2;
        const scale = (0.64 + depth * 0.48).toFixed(3);
        nodeEl.style.transform = `translate3d(${(x1 * radiusX).toFixed(1)}px, ${(
          y2 * radiusY
        ).toFixed(1)}px, 0) scale(${scale})`;
        nodeEl.style.opacity = (0.24 + depth * 0.76).toFixed(2);
        nodeEl.style.zIndex = String(Math.round((z2 + 1) * 20));
      }
    };

    updateDOM();
    if (reducedMotion.matches) return undefined;

    const loop = (now) => {
      if (inView && !(isMobile && isScrolling)) {
        if (!isMobile || now - lastFrameTime >= 32) {
          lastFrameTime = now;
          if (!dragRef.current.active && !pausedRef.current) {
            const stepMul = isMobile ? 1.5 : 1;
            rotRef.current.x += velRef.current.x * stepMul;
            rotRef.current.y += velRef.current.y * stepMul;
            velRef.current.x += (0.0018 - velRef.current.x) * 0.03;
            velRef.current.y += (0.0042 - velRef.current.y) * 0.03;
          }
          updateDOM();
        }
      }
      rafId = window.requestAnimationFrame(loop);
    };

    const obs =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
          })
        : null;
    if (obs) obs.observe(el);

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (isMobile) {
        window.removeEventListener("scroll", onScroll);
        window.clearTimeout(scrollTimer);
      }
      if (obs) obs.disconnect();
    };
  }, [basePoints]);

  const onPointerDown = (e) => {
    if (e.pointerType === "touch") return;
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    rotRef.current.y += dx * 0.008;
    rotRef.current.x -= dy * 0.008;
    velRef.current.y = dx * 0.0022;
    velRef.current.x = -dy * 0.0022;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  const activeTech = TECH_NODES[activeIdx] || TECH_NODES[0];
  const ActiveIcon = activeTech.Icon;

  return (
    <div className="w-full max-w-[440px] rounded-2xl glass-panel border border-blue-500/20 dark:border-cyan-400/25 overflow-hidden">
      {/* Top HUD */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#081124]/80">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-blue-700 dark:text-cyan-300 font-semibold whitespace-nowrap">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Tech Sphere • {TECH_NODES.length} Tools
        </span>
        <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400 hidden sm:inline whitespace-nowrap">
          Hover / Drag
        </span>
      </div>

      {/* 3D Orbital Stage */}
      <div
        ref={containerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={() => {
          onPointerUp();
          pausedRef.current = false;
        }}
        className="relative flex h-[215px] sm:h-[235px] w-full items-center justify-center overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing select-none bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.08)_0%,transparent_68%)] dark:bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.12)_0%,transparent_68%)]"
      >
        {/* Layered Orbital Rings */}
        <div className="pointer-events-none absolute w-[230px] h-[230px] sm:w-[270px] sm:h-[270px] rounded-full border border-blue-500/15 dark:border-cyan-400/20" />
        <div className="pointer-events-none absolute w-[178px] h-[178px] sm:w-[210px] sm:h-[210px] rounded-full border border-dashed border-emerald-500/25 dark:border-emerald-400/25" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[250px] h-[95px] sm:w-[295px] sm:h-[112px] rounded-full border border-blue-500/15 dark:border-cyan-400/20 -rotate-12"
        />

        {/* Central Core Nucleus */}
        <div className="pointer-events-none relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/40 dark:border-cyan-400/45 bg-white/95 dark:bg-[#071022]/95 shadow-[0_0_28px_rgba(37,99,235,0.22)] dark:shadow-[0_0_32px_rgba(34,211,238,0.28)]">
          <Sparkles className="w-5 h-5 text-blue-600 dark:text-cyan-300" />
        </div>

        {/* Orbiting Tech Capsules */}
        {basePoints.map(({ label, Icon, color }, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={label}
              type="button"
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              onMouseEnter={() => {
                pausedRef.current = true;
                setActiveIdx(idx);
              }}
              onMouseLeave={() => {
                pausedRef.current = false;
              }}
              onClick={() => setActiveIdx(idx)}
              aria-label={label}
              title={label}
              style={{
                borderColor: isSelected ? color : undefined,
                boxShadow: isSelected ? `0 0 18px ${color}40` : undefined,
              }}
              className="absolute flex items-center justify-center p-2 rounded-xl bg-white/95 dark:bg-[#091228]/95 border border-slate-200/90 dark:border-slate-700/80 shadow-sm transition-colors will-change-transform"
            >
              <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" style={{ color }} />
            </button>
          );
        })}
      </div>

      {/* Bottom Live Node Inspector */}
      <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/75 dark:bg-[#081124]/85">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border bg-white dark:bg-[#0b1630]"
            style={{ borderColor: `${activeTech.color}55` }}
          >
            <ActiveIcon className="w-4 h-4" style={{ color: activeTech.color }} />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
              {activeTech.label}
            </div>
            <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400 truncate">
              {activeTech.role}
            </div>
          </div>
        </div>

        <span className="shrink-0 font-mono text-[10px] px-2 py-0.5 rounded-md bg-blue-500/10 dark:bg-cyan-500/15 border border-blue-500/25 dark:border-cyan-400/25 text-blue-700 dark:text-cyan-300 font-semibold">
          {String(activeIdx + 1).padStart(2, "0")} / {TECH_NODES.length}
        </span>
      </div>
    </div>
  );
}
