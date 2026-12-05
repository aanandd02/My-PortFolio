import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Cloud,
  Cpu,
  Database,
  Layers,
  Move3d,
  Pause,
  Play,
  RotateCcw,
  Terminal,
} from "lucide-react";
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
import { useThemeMode } from "@/context/ThemeContext";

const TECH_NODES = [
  {
    label: "Python",
    role: "ETL & Data Quality",
    group: "data",
    cmd: "py.etl.validate(schema=True)",
    Icon: SiPython,
    color: "#38bdf8",
  },
  {
    label: "SQL",
    role: "Reconciliation & CTEs",
    group: "data",
    cmd: "SELECT id FROM src EXCEPT SELECT id FROM tgt;",
    Icon: Database,
    color: "#10b981",
  },
  {
    label: "AWS",
    role: "S3 • SQS • Lambda",
    group: "cloud",
    cmd: "aws s3 -> sqs.batch(10) -> lambda",
    Icon: Cloud,
    color: "#f59e0b",
  },
  {
    label: "YugabyteDB",
    role: "Distributed SQL",
    group: "data",
    cmd: "yb.upsert(batch=5000, p95='9ms')",
    Icon: Layers,
    color: "#fb923c",
  },
  {
    label: "PostgreSQL",
    role: "Relational Core",
    group: "data",
    cmd: "pg.cte_reconcile(strict=True)",
    Icon: SiPostgresql,
    color: "#3b82f6",
  },
  {
    label: "MySQL",
    role: "Transactional DB",
    group: "data",
    cmd: "mysql.tx_verify(isolation='RC')",
    Icon: SiMysql,
    color: "#0284c7",
  },
  {
    label: "MongoDB",
    role: "Document Store",
    group: "data",
    cmd: "db.events.aggregate([$match, $group])",
    Icon: SiMongodb,
    color: "#22c55e",
  },
  {
    label: "Redis",
    role: "Cache & Broker",
    group: "cloud",
    cmd: "redis.xadd('stream:etl', payload)",
    Icon: SiRedis,
    color: "#ef4444",
  },
  {
    label: "Elasticsearch",
    role: "Search & Indexing",
    group: "data",
    cmd: "es.search(bm25=True, knn=True)",
    Icon: SiElasticsearch,
    color: "#eab308",
  },
  {
    label: "Qdrant",
    role: "Vector Database",
    group: "ai",
    cmd: "qdrant.upsert(dim=1536, hnsw=True)",
    Icon: Cpu,
    color: "#f43f5e",
  },
  {
    label: "FastAPI",
    role: "Async Python APIs",
    group: "ai",
    cmd: "@app.post('/v1/pipeline/verify')",
    Icon: SiFastapi,
    color: "#14b8a6",
  },
  {
    label: "LangChain",
    role: "Agentic RAG Flows",
    group: "ai",
    cmd: "graph.compile(checkpointer=pg)",
    Icon: SiLangchain,
    color: "#10b981",
  },
  {
    label: "Hugging Face",
    role: "Transformers & NLP",
    group: "ai",
    cmd: "AutoModel.from_pretrained(ckpt)",
    Icon: SiHuggingface,
    color: "#f59e0b",
  },
  {
    label: "Docker",
    role: "Containerization",
    group: "cloud",
    cmd: "docker compose up -d --build",
    Icon: FaDocker,
    color: "#0ea5e9",
  },
  {
    label: "React",
    role: "Interactive UI",
    group: "core",
    cmd: "useMemo(() => project3D(quat))",
    Icon: FaReact,
    color: "#06b6d4",
  },
  {
    label: "Java",
    role: "Backend & DSA",
    group: "core",
    cmd: "CompletableFuture.supplyAsync()",
    Icon: FaJava,
    color: "#f97316",
  },
  {
    label: "JavaScript",
    role: "Full-Stack Runtime",
    group: "core",
    cmd: "await fetch('/api/pipeline/status')",
    Icon: SiJavascript,
    color: "#eab308",
  },
  {
    label: "Git",
    role: "Version Control",
    group: "cloud",
    cmd: "git rebase --autostash origin/main",
    Icon: FaGitAlt,
    color: "#f97316",
  },
  {
    label: "GitHub",
    role: "CI/CD & Repos",
    group: "cloud",
    cmd: "gh workflow run ci-deploy.yml",
    Icon: SiGithub,
    color: "#64748b",
  },
  {
    label: "Postman",
    role: "API Verification",
    group: "core",
    cmd: "newman run api-contract.json",
    Icon: SiPostman,
    color: "#fb923c",
  },
];

const FILTERS = [
  { id: "all", label: "ALL" },
  { id: "data", label: "DATA" },
  { id: "cloud", label: "CLOUD" },
  { id: "ai", label: "AI" },
  { id: "core", label: "CORE" },
];

const DEFAULT_QUAT = { w: 0.985, x: 0.14, y: -0.09, z: 0.02 };

function qNorm(q) {
  const len = Math.hypot(q.w, q.x, q.y, q.z) || 1;
  return { w: q.w / len, x: q.x / len, y: q.y / len, z: q.z / len };
}

function qMul(a, b) {
  return {
    w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z,
    x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
    y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
    z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w,
  };
}

function qFromAxisAngle(ax, ay, az, angle) {
  const half = angle * 0.5;
  const s = Math.sin(half);
  return { w: Math.cos(half), x: ax * s, y: ay * s, z: az * s };
}

function qRotateVec(q, vx, vy, vz) {
  const tx = 2 * (q.y * vz - q.z * vy);
  const ty = 2 * (q.z * vx - q.x * vz);
  const tz = 2 * (q.x * vy - q.y * vx);
  return {
    x: vx + q.w * tx + (q.y * tz - q.z * ty),
    y: vy + q.w * ty + (q.z * tx - q.x * tz),
    z: vz + q.w * tz + (q.x * ty - q.y * tx),
  };
}

function qSlerp(a, b, t) {
  let bx = b.x;
  let by = b.y;
  let bz = b.z;
  let bw = b.w;
  const dot = a.w * bw + a.x * bx + a.y * by + a.z * bz;
  if (dot < 0) {
    bx = -bx;
    by = -by;
    bz = -bz;
    bw = -bw;
  }
  return qNorm({
    w: a.w + (bw - a.w) * t,
    x: a.x + (bx - a.x) * t,
    y: a.y + (by - a.y) * t,
    z: a.z + (bz - a.z) * t,
  });
}

function qToBringFront(px, py, pz) {
  // Shortest-arc quaternion rotating unit vector (px, py, pz) onto +Z (0, 0, 1)
  const dot = pz;
  if (dot < -0.9999) {
    return { w: 0, x: 0, y: 1, z: 0 };
  }
  return qNorm({ w: 1 + dot, x: py, y: -px, z: 0 });
}

function hexToRgba(hex, alpha) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function IconCloudDemo() {
  const { isDark } = useThemeMode();
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const itemRefs = useRef([]);

  const quatRef = useRef(qNorm(DEFAULT_QUAT));
  const targetQuatRef = useRef(null);
  const angVelRef = useRef({ vx: 0.0016, vy: 0.0052 });
  const dragRef = useRef({
    active: false,
    dragging: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
  });
  const suppressClickRef = useRef(false);
  const hoveredRef = useRef(false);
  const pausedRef = useRef(false);
  const activeIdxRef = useRef(0);
  const filterRef = useRef("all");
  const isDarkRef = useRef(isDark);

  const [activeIdx, setActiveIdx] = useState(0);
  const [activeFilter, setActiveFilter] = useState("all");
  const [isPaused, setIsPaused] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    activeIdxRef.current = activeIdx;
  }, [activeIdx]);

  useEffect(() => {
    filterRef.current = activeFilter;
  }, [activeFilter]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsTouchDevice(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  // Fibonacci sphere points + precomputed 3 nearest neighbor indices for constellation beams
  const { basePoints, neighborMap, wireframeRings } = useMemo(() => {
    const n = TECH_NODES.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const pts = TECH_NODES.map((node, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        ...node,
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
      };
    });

    const neighbors = pts.map((p, i) => {
      const dists = pts
        .map((q, j) => {
          if (i === j) return { j, d: Infinity };
          const d = (p.x - q.x) ** 2 + (p.y - q.y) ** 2 + (p.z - q.z) ** 2;
          return { j, d };
        })
        .sort((a, b) => a.d - b.d);
      return dists.slice(0, 3).map((item) => item.j);
    });

    // 3 orthogonal geodesic rings + 2 angled gyro rings in 3D unit-sphere coordinates
    const makeRing = (steps, fn) =>
      Array.from({ length: steps + 1 }, (_, k) => fn((k / steps) * Math.PI * 2));

    const rings = [
      { kind: "lat", pts: makeRing(48, (t) => ({ x: Math.cos(t), y: 0, z: Math.sin(t) })) },
      { kind: "lon", pts: makeRing(48, (t) => ({ x: Math.cos(t), y: Math.sin(t), z: 0 })) },
      { kind: "lon", pts: makeRing(48, (t) => ({ x: 0, y: Math.sin(t), z: Math.cos(t) })) },
      {
        kind: "lat",
        pts: makeRing(40, (t) => ({
          x: Math.cos(t) * 0.866,
          y: 0.5,
          z: Math.sin(t) * 0.866,
        })),
      },
      {
        kind: "lat",
        pts: makeRing(40, (t) => ({
          x: Math.cos(t) * 0.866,
          y: -0.5,
          z: Math.sin(t) * 0.866,
        })),
      },
    ];

    return { basePoints: pts, neighborMap: neighbors, wireframeRings: rings };
  }, []);

  const focusNode = useCallback(
    (idx) => {
      const p = basePoints[idx];
      if (!p) return;
      setActiveIdx(idx);
      activeIdxRef.current = idx;
      // Rotate target point slightly upper-front (0, -0.06, 0.998) so it shines cleanly on the core
      const target = qToBringFront(p.x, p.y, p.z);
      const subtleTilt = qFromAxisAngle(1, 0, 0, 0.08);
      targetQuatRef.current = qNorm(qMul(subtleTilt, target));
      angVelRef.current = { vx: 0.0012, vy: 0.0042 };
    },
    [basePoints]
  );

  const visibleIndices = useMemo(() => {
    if (activeFilter === "all") return TECH_NODES.map((_, i) => i);
    return TECH_NODES.reduce((acc, node, i) => {
      if (node.group === activeFilter) acc.push(i);
      return acc;
    }, []);
  }, [activeFilter]);

  const handleFilterChange = (groupId) => {
    setActiveFilter(groupId);
    const matching =
      groupId === "all"
        ? TECH_NODES.map((_, i) => i)
        : TECH_NODES.reduce((acc, n, i) => (n.group === groupId ? [...acc, i] : acc), []);
    if (matching.length > 0 && !matching.includes(activeIdx)) {
      focusNode(matching[0]);
    } else if (matching.length > 0) {
      focusNode(activeIdx);
    }
  };

  const stepNode = (dir) => {
    const list = visibleIndices.length > 0 ? visibleIndices : TECH_NODES.map((_, i) => i);
    const pos = list.indexOf(activeIdx);
    const nextPos = pos === -1 ? 0 : (pos + dir + list.length) % list.length;
    focusNode(list[nextPos]);
  };

  const togglePause = () => {
    setIsPaused((prev) => {
      const next = !prev;
      pausedRef.current = next;
      return next;
    });
  };

  const resetOrbit = () => {
    setActiveFilter("all");
    setIsPaused(false);
    pausedRef.current = false;
    targetQuatRef.current = qNorm(DEFAULT_QUAT);
    angVelRef.current = { vx: 0.0016, vy: 0.0052 };
    setActiveIdx(0);
  };

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return undefined;

    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = true;
    let rafId = 0;
    let stageW = stage.clientWidth || 340;
    let stageH = stage.clientHeight || 276;

    const syncCanvasSize = () => {
      stageW = stage.clientWidth || 340;
      stageH = stage.clientHeight || 276;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(stageW * dpr);
      canvas.height = Math.round(stageH * dpr);
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    syncCanvasSize();
    const resizeObs =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncCanvasSize) : null;
    if (resizeObs) resizeObs.observe(stage);

    const viewObs =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              inView = entry.isIntersecting;
            },
            { threshold: 0.02 }
          )
        : null;
    if (viewObs) viewObs.observe(stage);

    const renderFrame = (now) => {
      const dark = isDarkRef.current;
      const q = quatRef.current;
      const compact = stageW < 380;
      const radius = Math.min(stageW * (compact ? 0.31 : 0.295), stageH * 0.405, 118);
      const fov = compact ? 330 : 410;
      const cx = stageW * 0.5;
      const cy = stageH * 0.5;
      const curIdx = activeIdxRef.current;
      const curFilter = filterRef.current;
      const activeNode = TECH_NODES[curIdx] || TECH_NODES[0];

      // Project all 20 tech points in 3D space
      const projected = new Array(basePoints.length);
      for (let i = 0; i < basePoints.length; i++) {
        const p = basePoints[i];
        const r = qRotateVec(q, p.x, p.y, p.z);
        const persp = fov / (fov - r.z * radius);
        const sx = r.x * radius * persp;
        const sy = r.y * radius * persp;
        const depth = (r.z + 1) * 0.5; // 0 (back) .. 1 (front)
        const matchesFilter = curFilter === "all" || p.group === curFilter;
        const isSelected = i === curIdx;

        projected[i] = { sx, sy, z: r.z, depth, matchesFilter, isSelected };

        const nodeEl = itemRefs.current[i];
        if (!nodeEl) continue;

        const baseScale = 0.62 + depth * 0.46;
        const finalScale = isSelected ? baseScale * 1.13 : baseScale;
        const baseOpacity = matchesFilter ? 0.26 + depth * 0.74 : 0.12 + depth * 0.2;
        const finalOpacity = isSelected ? Math.max(0.95, baseOpacity) : baseOpacity;

        nodeEl.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) scale(${finalScale.toFixed(3)})`;
        nodeEl.style.opacity = finalOpacity.toFixed(2);
        nodeEl.style.zIndex = String(Math.round((r.z + 1) * 50));
      }

      // Draw crisp 3D canvas telemetry behind capsules
      if (ctx) {
        ctx.clearRect(0, 0, stageW, stageH);

        // Soft aura matching active tech color
        const aura = ctx.createRadialGradient(cx, cy, 8, cx, cy, radius * 1.38);
        aura.addColorStop(0, hexToRgba(activeNode.color, dark ? 0.16 : 0.11));
        aura.addColorStop(0.55, dark ? "rgba(56, 189, 248, 0.05)" : "rgba(37, 99, 235, 0.04)");
        aura.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, stageW, stageH);

        // 3D Geodesic Wireframe Rings rotated with the exact same quaternion
        for (let rIdx = 0; rIdx < wireframeRings.length; rIdx++) {
          const ring = wireframeRings[rIdx];
          ctx.beginPath();
          for (let k = 0; k < ring.pts.length; k++) {
            const pt = ring.pts[k];
            const rot = qRotateVec(q, pt.x, pt.y, pt.z);
            const persp = fov / (fov - rot.z * radius);
            const px = cx + rot.x * radius * persp;
            const py = cy + rot.y * radius * persp;
            if (k === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.strokeStyle =
            ring.kind === "lon"
              ? dark
                ? "rgba(56, 189, 248, 0.13)"
                : "rgba(37, 99, 235, 0.10)"
              : dark
                ? "rgba(52, 211, 153, 0.10)"
                : "rgba(16, 185, 129, 0.09)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Precessing Outer Gyroscope Ring
        const tiltAngle = now * 0.00045;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.26 + Math.sin(tiltAngle) * 0.08);
        ctx.beginPath();
        ctx.ellipse(0, 0, radius * 1.24, radius * 0.44, 0, 0, Math.PI * 2);
        ctx.strokeStyle = dark ? "rgba(34, 211, 238, 0.22)" : "rgba(37, 99, 235, 0.16)";
        ctx.setLineDash([4, 6]);
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.setLineDash([]);

        // Orbiting telemetry beacon on gyro ring
        const beaconT = now * 0.0014;
        const bx = Math.cos(beaconT) * radius * 1.24;
        const by = Math.sin(beaconT) * radius * 0.44;
        ctx.beginPath();
        ctx.arc(bx, by, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = dark ? "#22d3ee" : "#2563eb";
        ctx.fill();
        ctx.restore();

        // Active Node Synapse Beams (Core -> Active Node -> 3 Nearest Neighbors)
        const activeProj = projected[curIdx];
        if (activeProj) {
          const ax = cx + activeProj.sx;
          const ay = cy + activeProj.sy;

          // Beam from central core to active node
          const coreGrad = ctx.createLinearGradient(cx, cy, ax, ay);
          coreGrad.addColorStop(0, hexToRgba(activeNode.color, 0.08));
          coreGrad.addColorStop(1, hexToRgba(activeNode.color, dark ? 0.65 : 0.5));
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(ax, ay);
          ctx.strokeStyle = coreGrad;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Beams to nearest 3 nodes + animated data packets
          const neighbors = neighborMap[curIdx] || [];
          for (let nIdx = 0; nIdx < neighbors.length; nIdx++) {
            const nb = projected[neighbors[nIdx]];
            if (!nb) continue;
            const nx = cx + nb.sx;
            const ny = cy + nb.sy;

            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(nx, ny);
            ctx.strokeStyle = hexToRgba(
              activeNode.color,
              (dark ? 0.34 : 0.28) * (0.4 + nb.depth * 0.6)
            );
            ctx.lineWidth = 1.1;
            ctx.stroke();

            // Traveling packet pulse along edge
            const packetProgress = (now * 0.0012 + nIdx * 0.34) % 1;
            const px = ax + (nx - ax) * packetProgress;
            const py = ay + (ny - ay) * packetProgress;
            ctx.beginPath();
            ctx.arc(px, py, 2.1, 0, Math.PI * 2);
            ctx.fillStyle = activeNode.color;
            ctx.fill();
          }
        }
      }
    };

    renderFrame(performance.now());
    if (reducedMotion.matches) {
      return () => {
        if (resizeObs) resizeObs.disconnect();
        if (viewObs) viewObs.disconnect();
      };
    }

    const loop = (now) => {
      if (inView) {
        if (targetQuatRef.current && !dragRef.current.dragging) {
          // Smooth quaternion ease towards tapped/selected node
          quatRef.current = qSlerp(quatRef.current, targetQuatRef.current, 0.13);
          const dot = Math.abs(
            quatRef.current.w * targetQuatRef.current.w +
              quatRef.current.x * targetQuatRef.current.x +
              quatRef.current.y * targetQuatRef.current.y +
              quatRef.current.z * targetQuatRef.current.z
          );
          if (dot > 0.9994) {
            quatRef.current = targetQuatRef.current;
            targetQuatRef.current = null;
          }
        } else if (!dragRef.current.dragging && !pausedRef.current && !hoveredRef.current) {
          // Smooth physics inertia decaying gently into ambient orbital rotation
          const { vx, vy } = angVelRef.current;
          const qx = qFromAxisAngle(1, 0, 0, vx);
          const qy = qFromAxisAngle(0, 1, 0, vy);
          quatRef.current = qNorm(qMul(qMul(qy, qx), quatRef.current));

          angVelRef.current.vx += (0.0014 - angVelRef.current.vx) * 0.045;
          angVelRef.current.vy += (0.0048 - angVelRef.current.vy) * 0.045;
        }
        renderFrame(now);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (resizeObs) resizeObs.disconnect();
      if (viewObs) viewObs.disconnect();
    };
  }, [basePoints, neighborMap, wireframeRings]);

  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    targetQuatRef.current = null;
    dragRef.current = {
      active: true,
      dragging: false,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      lastTime: performance.now(),
    };
  };

  const onPointerMove = (e) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;

    const totalDist = Math.hypot(e.clientX - d.startX, e.clientY - d.startY);
    if (!d.dragging && totalDist > 6) {
      d.dragging = true;
      suppressClickRef.current = true;
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
    if (!d.dragging) return;

    const dx = e.clientX - d.lastX;
    const dy = e.clientY - d.lastY;
    const now = performance.now();
    const dt = Math.max(8, now - d.lastTime);

    const sens = e.pointerType === "touch" ? 0.0095 : 0.008;
    const qy = qFromAxisAngle(0, 1, 0, dx * sens);
    const qx = qFromAxisAngle(1, 0, 0, -dy * sens);
    quatRef.current = qNorm(qMul(qMul(qy, qx), quatRef.current));

    // Smooth flick inertia velocity
    const scale = 16 / dt;
    angVelRef.current.vy = Math.max(-0.08, Math.min(0.08, dx * sens * scale));
    angVelRef.current.vx = Math.max(-0.08, Math.min(0.08, -dy * sens * scale));

    d.lastX = e.clientX;
    d.lastY = e.clientY;
    d.lastTime = now;
  };

  const endDrag = (e) => {
    const d = dragRef.current;
    if (!d.active) return;
    if (d.dragging && d.pointerId != null) {
      try {
        e.currentTarget.releasePointerCapture?.(d.pointerId);
      } catch {
        // Ignore if capture already released
      }
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 90);
    } else {
      suppressClickRef.current = false;
    }
    d.active = false;
    d.dragging = false;
    d.pointerId = null;
  };

  const activeTech = TECH_NODES[activeIdx] || TECH_NODES[0];
  const ActiveIcon = activeTech.Icon;

  return (
    <div className="w-full max-w-[440px] rounded-2xl glass-panel border border-blue-500/20 dark:border-cyan-400/25 overflow-hidden shadow-xl">
      {/* Top IDE / Telemetry Header */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50/80 dark:bg-[#081124]/85">
        <div className="flex items-center gap-2 min-w-0">
          <span className="relative flex h-2 w-2 shrink-0">
            {!isPaused && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            )}
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${
                isPaused ? "bg-amber-500" : "bg-emerald-500"
              }`}
            />
          </span>
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-blue-700 dark:text-cyan-300 font-semibold truncate">
            Tech Sphere <span className="opacity-50">{"//"}</span> {TECH_NODES.length} Nodes
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-500/10 dark:bg-cyan-500/10 border border-blue-500/20 dark:border-cyan-400/20 font-mono text-[9.5px] text-blue-700 dark:text-cyan-300">
            <Move3d className="w-3 h-3" />
            {isTouchDevice ? "Swipe 360°" : "Drag 360°"}
          </span>

          <button
            type="button"
            onClick={togglePause}
            aria-label={isPaused ? "Resume rotation" : "Pause rotation"}
            title={isPaused ? "Resume rotation" : "Pause rotation"}
            className="p-1.5 rounded-lg border border-slate-200/80 dark:border-slate-700/80 bg-white/80 dark:bg-[#0b1630]/80 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-300 hover:border-blue-400/50 transition-colors"
          >
            {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
          </button>

          <button
            type="button"
            onClick={resetOrbit}
            aria-label="Reset sphere view"
            title="Reset sphere view"
            className="p-1.5 rounded-lg border border-slate-200/80 dark:border-slate-700/80 bg-white/80 dark:bg-[#0b1630]/80 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-300 hover:border-blue-400/50 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Domain Cluster Filter Bar */}
      <div className="flex items-center justify-between gap-1 px-3 py-1.5 border-b border-slate-200/70 dark:border-slate-800/70 bg-white/60 dark:bg-[#060d1f]/75 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex items-center gap-1 w-full justify-between sm:justify-start">
          {FILTERS.map((f) => {
            const active = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => handleFilterChange(f.id)}
                className={`px-2.5 py-1 rounded-md font-mono text-[10px] font-semibold tracking-wider transition-all whitespace-nowrap ${
                  active
                    ? "bg-blue-600 text-white dark:bg-cyan-500/20 dark:text-cyan-200 border border-blue-600 dark:border-cyan-400/50 shadow-sm"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 border border-transparent"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive 3D Orbital Stage */}
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={() => {
          hoveredRef.current = false;
        }}
        style={{ touchAction: "none" }}
        className="relative flex h-[272px] sm:h-[292px] w-full items-center justify-center overflow-hidden touch-none cursor-grab active:cursor-grabbing select-none"
      >
        {/* 60fps Synced Geodesic & Synapse Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full"
        />

        {/* Central Developer Nucleus (zIndex 50 sits cleanly at z=0 equator plane) */}
        <div
          aria-hidden="true"
          style={{
            zIndex: 50,
            boxShadow: `0 0 28px ${hexToRgba(activeTech.color, isDark ? 0.34 : 0.22)}`,
            borderColor: hexToRgba(activeTech.color, 0.45),
          }}
          className="pointer-events-none relative flex h-11 w-11 items-center justify-center rounded-2xl border bg-white/90 dark:bg-[#071022]/90 transition-colors duration-300"
        >
          <span
            className="absolute -inset-1.5 rounded-2xl border border-dashed opacity-45 animate-spin"
            style={{
              borderColor: activeTech.color,
              animationDuration: "14s",
            }}
          />
          <Terminal className="w-4 h-4 text-blue-600 dark:text-cyan-300" />
        </div>

        {/* 20 Orbiting Tech Capsules */}
        {basePoints.map(({ label, Icon, color, group }, idx) => {
          const isSelected = idx === activeIdx;
          const isDimmed = activeFilter !== "all" && group !== activeFilter;
          return (
            <button
              key={label}
              type="button"
              data-node-idx={idx}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                hoveredRef.current = true;
                setActiveIdx(idx);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType !== "mouse") return;
                hoveredRef.current = false;
              }}
              onClick={() => {
                if (suppressClickRef.current) return;
                focusNode(idx);
              }}
              aria-label={`${label} — focus node`}
              title={label}
              style={{
                borderColor: isSelected ? color : undefined,
                boxShadow: isSelected
                  ? `0 0 0 2px ${hexToRgba(color, 0.35)}, 0 0 20px ${hexToRgba(color, 0.45)}`
                  : undefined,
                filter: isDimmed ? "grayscale(0.65)" : undefined,
              }}
              className={`absolute flex items-center justify-center p-2.5 sm:p-2 rounded-xl bg-white/95 dark:bg-[#091228]/95 border shadow-sm transition-[border-color,box-shadow] duration-200 will-change-transform ${
                isSelected ? "" : "border-slate-200/90 dark:border-slate-700/80"
              }`}
            >
              <Icon className="w-[18px] h-[18px]" style={{ color }} />
            </button>
          );
        })}
      </div>

      {/* Bottom Pro-Developer Node Inspector + Thumb Stepper */}
      <div className="border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/85 dark:bg-[#081124]/90 px-3.5 py-2.5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border bg-white dark:bg-[#0b1630] shadow-sm transition-colors"
              style={{
                borderColor: hexToRgba(activeTech.color, 0.45),
                boxShadow: `0 0 14px ${hexToRgba(activeTech.color, 0.2)}`,
              }}
            >
              <ActiveIcon className="w-4 h-4" style={{ color: activeTech.color }} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs sm:text-[13px] font-bold text-slate-900 dark:text-white truncate">
                  {activeTech.label}
                </span>
                <span
                  className="px-1.5 py-0.5 rounded text-[9px] font-mono uppercase font-semibold border leading-none"
                  style={{
                    color: activeTech.color,
                    borderColor: hexToRgba(activeTech.color, 0.35),
                    backgroundColor: hexToRgba(activeTech.color, 0.1),
                  }}
                >
                  {activeTech.group}
                </span>
              </div>
              <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400 truncate">
                {activeTech.role}
              </div>
            </div>
          </div>

          {/* Thumb-Friendly Stepper Controls */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => stepNode(-1)}
              aria-label="Previous tool"
              className="p-1.5 rounded-lg border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-[#0b1630] text-slate-600 dark:text-slate-300 hover:border-blue-400 dark:hover:border-cyan-400 transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono text-[10px] px-2 py-1 rounded-md bg-blue-500/10 dark:bg-cyan-500/15 border border-blue-500/25 dark:border-cyan-400/25 text-blue-700 dark:text-cyan-300 font-semibold tabular-nums">
              {String(activeIdx + 1).padStart(2, "0")} / {TECH_NODES.length}
            </span>
            <button
              type="button"
              onClick={() => stepNode(1)}
              aria-label="Next tool"
              className="p-1.5 rounded-lg border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-[#0b1630] text-slate-600 dark:text-slate-300 hover:border-blue-400 dark:hover:border-cyan-400 transition-colors"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Micro-Terminal Command Bar */}
        <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900/[0.04] dark:bg-[#040918]/90 border border-slate-200/70 dark:border-slate-800/80">
          <div className="flex items-center gap-1.5 min-w-0 font-mono text-[10px] text-slate-700 dark:text-cyan-200/90 truncate">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0">$</span>
            <span className="truncate">{activeTech.cmd}</span>
            <span className="inline-block w-1.5 h-3 bg-blue-600 dark:bg-cyan-400 animate-pulse shrink-0" />
          </div>
          <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400 shrink-0">
            READY
          </span>
        </div>
      </div>
    </div>
  );
}
