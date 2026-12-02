import { useEffect, useMemo, useRef, useState } from "react";
import { Cloud, Cpu, Database, Layers } from "lucide-react";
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
  { label: "Python", Icon: SiPython, color: "#38bdf8" },
  { label: "SQL", Icon: Database, color: "#34d399" },
  { label: "AWS", Icon: Cloud, color: "#f59e0b" },
  { label: "YugabyteDB", Icon: Layers, color: "#fb923c" },
  { label: "PostgreSQL", Icon: SiPostgresql, color: "#60a5fa" },
  { label: "MySQL", Icon: SiMysql, color: "#0ea5e9" },
  { label: "MongoDB", Icon: SiMongodb, color: "#4ade80" },
  { label: "Redis", Icon: SiRedis, color: "#f87171" },
  { label: "Elasticsearch", Icon: SiElasticsearch, color: "#facc15" },
  { label: "Qdrant", Icon: Cpu, color: "#fb7185" },
  { label: "FastAPI", Icon: SiFastapi, color: "#2dd4bf" },
  { label: "LangChain", Icon: SiLangchain, color: "#10b981" },
  { label: "Hugging Face", Icon: SiHuggingface, color: "#fbbf24" },
  { label: "Docker", Icon: FaDocker, color: "#38bdf8" },
  { label: "React", Icon: FaReact, color: "#61dafb" },
  { label: "Java", Icon: FaJava, color: "#f87171" },
  { label: "JavaScript", Icon: SiJavascript, color: "#facc15" },
  { label: "Git", Icon: FaGitAlt, color: "#fb923c" },
  { label: "GitHub", Icon: SiGithub, color: "#94a3b8" },
  { label: "Postman", Icon: SiPostman, color: "#fb923c" },
];

export default function IconCloudDemo() {
  const containerRef = useRef(null);
  const rotRef = useRef({ x: 0.25, y: 0 });
  const velRef = useRef({ x: 0.0025, y: 0.0055 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });
  const [tick, setTick] = useState(0);

  // Evenly distribute nodes on a unit sphere via Fibonacci lattice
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
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return undefined;

    let rafId = 0;
    const loop = () => {
      if (!dragRef.current.active) {
        rotRef.current.x += velRef.current.x;
        rotRef.current.y += velRef.current.y;
        // Gently damp back toward idle cruise speed
        velRef.current.x += (0.0022 - velRef.current.x) * 0.03;
        velRef.current.y += (0.005 - velRef.current.y) * 0.03;
      }
      setTick((t) => (t + 1) % 100000);
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const radius = 84;
  const cosX = Math.cos(rotRef.current.x);
  const sinX = Math.sin(rotRef.current.x);
  const cosY = Math.cos(rotRef.current.y);
  const sinY = Math.sin(rotRef.current.y);

  const projected = useMemo(() => {
    return basePoints
      .map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;
        const depth = (z2 + 1) / 2; // 0 (back) .. 1 (front)
        return {
          ...p,
          px: x1 * radius,
          py: y2 * radius,
          z: z2,
          scale: 0.65 + depth * 0.5,
          opacity: 0.28 + depth * 0.72,
        };
      })
      .sort((a, b) => a.z - b.z);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [basePoints, tick]);

  const onPointerDown = (e) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    rotRef.current.y += dx * 0.008;
    rotRef.current.x -= dy * 0.008;
    velRef.current.y = dx * 0.0025;
    velRef.current.x = -dy * 0.0025;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      title="Drag to spin 3D Tech Sphere"
      className="relative flex h-[200px] w-[200px] sm:h-[225px] sm:w-[225px] items-center justify-center overflow-hidden rounded-full bg-blue-500/[0.04] dark:bg-cyan-500/[0.05] border border-blue-500/20 dark:border-cyan-400/20 shadow-[0_0_45px_rgba(37,99,235,0.08)] dark:shadow-[0_0_45px_rgba(34,211,238,0.09)] cursor-grab active:cursor-grabbing select-none touch-none"
    >
      {/* Inner spherical equator halo */}
      <div className="pointer-events-none absolute inset-5 rounded-full border border-dashed border-blue-500/15 dark:border-cyan-400/15" />

      {projected.map(({ label, Icon, color, px, py, scale, opacity, z }) => (
        <div
          key={label}
          style={{
            transform: `translate3d(${px}px, ${py}px, 0) scale(${scale})`,
            opacity,
            zIndex: Math.round((z + 1) * 20),
          }}
          className="absolute flex items-center justify-center p-1.5 rounded-lg bg-white/85 dark:bg-[#070d1c]/85 border border-slate-200/80 dark:border-slate-700/80 shadow-sm backdrop-blur-sm"
          title={label}
        >
          <Icon className="w-4 h-4" style={{ color }} />
        </div>
      ))}
    </div>
  );
}
