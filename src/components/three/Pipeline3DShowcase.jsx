import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  Line,
  OrbitControls,
  RoundedBox,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";
import { useThemeMode } from "@/context/ThemeContext";

class ShowcaseErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

const NODE_DEFS = [
  {
    id: "s3",
    pos: [-3.3, -0.05, 0],
    darkColor: "#fbbf24",
    lightColor: "#d97706",
    kind: "s3",
    label: "S3 Ingest",
    role: "Partitioned Parquet & Document Landing Zone",
    metric: "52K events/min • Zero-copy storage",
  },
  {
    id: "sqs",
    pos: [-1.65, -0.05, 0],
    darkColor: "#38bdf8",
    lightColor: "#2563eb",
    kind: "sqs",
    label: "SQS Queue",
    role: "Decoupled Event Buffering & DLQ Isolation",
    metric: "18 ms enqueue • 100% delivery",
  },
  {
    id: "lambda",
    pos: [0, -0.02, 0],
    darkColor: "#22d3ee",
    lightColor: "#0891b2",
    kind: "lambda",
    label: "Lambda / FastAPI",
    role: "Serverless Python ETL, OCR & Vision LLM Compute",
    metric: "Auto-scaling • Async Celery/Redis",
  },
  {
    id: "yugabyte",
    pos: [1.65, -0.05, 0],
    darkColor: "#34d399",
    lightColor: "#059669",
    kind: "yugabyte",
    label: "YugabyteDB",
    role: "3-Node Distributed SQL Cluster & Raft Replication",
    metric: "9 ms p95 • ACID Consistency",
  },
  {
    id: "qdrant",
    pos: [3.3, -0.05, 0],
    darkColor: "#a78bfa",
    lightColor: "#7c3aed",
    kind: "qdrant",
    label: "Qdrant AI",
    role: "Hybrid Vector Retrieval & AST Code Embeddings",
    metric: "Sub-20 ms ANN + Reranking",
  },
];

function useComputeMiniScreenTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 320;
    canvas.height = 240;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#060e20";
    ctx.fillRect(0, 0, 320, 240);
    ctx.fillStyle = "#0e1d3b";
    ctx.fillRect(0, 0, 320, 36);

    ["#fb7185", "#fbbf24", "#34d399"].forEach((c, i) => {
      ctx.beginPath();
      ctx.arc(20 + i * 16, 18, 5, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    });

    ctx.font = "700 15px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText("compute.py", 78, 23);

    const lines = [
      { t: "async def run_etl():", c: "#38bdf8" },
      { t: "  df = read_s3()", c: "#e2e8f0" },
      { t: "  dq_check(df)", c: "#fbbf24" },
      { t: "  upsert(yugabyte)", c: "#34d399" },
      { t: "[200 OK] SYNCED", c: "#34d399" },
    ];
    ctx.font = "600 17px ui-monospace, SFMono-Regular, Menlo, monospace";
    lines.forEach((l, i) => {
      ctx.fillStyle = l.c;
      ctx.fillText(l.t, 18, 74 + i * 32);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => () => texture?.dispose(), [texture]);
  return texture;
}

function ArchitectureNode({
  node,
  idx,
  isDark,
  isMobile,
  isSelected,
  isHovered,
  onHover,
  onSelect,
  computeTex,
}) {
  const groupRef = useRef(null);
  const scaleVecRef = useRef(new THREE.Vector3(1, 1, 1));
  const coreRef = useRef(null);
  const accent = isDark ? node.darkColor : node.lightColor;
  const active = isSelected || isHovered;
  const chassis = isDark ? "#1e293b" : "#cbd5e1";

  useFrame((_, delta) => {
    if (groupRef.current) {
      const s = active ? 1.16 : 1.0;
      scaleVecRef.current.set(s, s, s);
      groupRef.current.scale.lerp(scaleVecRef.current, 0.14);
      const targetY = active ? node.pos[1] + 0.12 : node.pos[1];
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.14);
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * (active ? 1.3 : 0.45);
    }
  });

  return (
    <group
      ref={groupRef}
      position={node.pos}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(idx);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        onHover(null);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(idx);
      }}
    >
      {/* Sleek Circular Station Pad mounted on Bus */}
      <mesh position={[0, -0.44, 0]}>
        <cylinderGeometry args={[0.52, 0.56, 0.06, isMobile ? 18 : 28]} />
        <meshPhysicalMaterial
          color={chassis}
          metalness={0.78}
          roughness={0.22}
          clearcoat={isMobile ? 0 : 0.8}
        />
      </mesh>
      <mesh position={[0, -0.405, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.5, active ? 0.024 : 0.014, 8, 36]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={active ? 1.8 : 0.65}
        />
      </mesh>

      {/* Station Hardware Model */}
      <Float speed={1.2 + idx * 0.1} floatIntensity={active ? 0.12 : 0.05} rotationIntensity={0.04}>
        {node.kind === "s3" && (
          <group position={[0, 0.02, 0]}>
            <RoundedBox args={[0.66, 0.68, 0.54]} radius={0.05} smoothness={isMobile ? 1 : 3}>
              <meshPhysicalMaterial color={chassis} metalness={0.78} roughness={0.22} clearcoat={isMobile ? 0 : 1} />
            </RoundedBox>
            {[-0.17, 0.04, 0.25].map((yOff, bIdx) => (
              <RoundedBox
                key={bIdx}
                args={[0.52, 0.12, 0.04]}
                radius={0.015}
                position={[0, yOff, 0.265]}
              >
                <meshStandardMaterial
                  color="#0f172a"
                  emissive={accent}
                  emissiveIntensity={active ? 0.8 : 0.35}
                />
              </RoundedBox>
            ))}
          </group>
        )}

        {node.kind === "sqs" && (
          <group position={[0, 0.02, 0]}>
            <RoundedBox args={[0.7, 0.64, 0.48]} radius={0.05} smoothness={isMobile ? 1 : 3}>
              <meshPhysicalMaterial color={chassis} metalness={0.76} roughness={0.22} clearcoat={isMobile ? 0 : 1} />
            </RoundedBox>
            {[-0.16, 0.02, 0.2].map((yOff, bIdx) => (
              <RoundedBox
                key={bIdx}
                args={[0.52, 0.11, 0.52]}
                radius={0.025}
                position={[0, yOff, 0]}
              >
                <meshStandardMaterial
                  color={accent}
                  emissive={accent}
                  emissiveIntensity={active ? 1.0 : 0.45}
                  metalness={0.6}
                  roughness={0.25}
                />
              </RoundedBox>
            ))}
          </group>
        )}

        {node.kind === "lambda" && (
          <group position={[0, 0.06, 0]}>
            <RoundedBox args={[0.88, 0.66, 0.08]} radius={0.04} smoothness={isMobile ? 1 : 3}>
              <meshPhysicalMaterial color={chassis} metalness={0.82} roughness={0.2} clearcoat={isMobile ? 0 : 1} />
            </RoundedBox>
            <RoundedBox args={[0.91, 0.69, 0.03]} radius={0.04} position={[0, 0, -0.02]}>
              <meshStandardMaterial
                color={accent}
                emissive={accent}
                emissiveIntensity={active ? 1.1 : 0.5}
              />
            </RoundedBox>
            {computeTex && (
              <mesh position={[0, 0, 0.043]}>
                <planeGeometry args={[0.78, 0.56]} />
                <meshBasicMaterial map={computeTex} />
              </mesh>
            )}
            <RoundedBox args={[0.12, 0.22, 0.07]} radius={0.02} position={[0, -0.38, -0.01]}>
              <meshPhysicalMaterial color={chassis} metalness={0.8} roughness={0.25} />
            </RoundedBox>
          </group>
        )}

        {node.kind === "yugabyte" && (
          <group position={[0, -0.02, 0]}>
            {[0, 1, 2].map((nIdx) => {
              const a = (nIdx / 3) * Math.PI * 2 - Math.PI / 2;
              const px = Math.cos(a) * 0.27;
              const pz = Math.sin(a) * 0.27;
              return (
                <group key={nIdx} position={[px, 0, pz]}>
                  <mesh>
                    <cylinderGeometry args={[0.14, 0.14, 0.54, isMobile ? 14 : 20]} />
                    <meshPhysicalMaterial
                      color={chassis}
                      metalness={0.78}
                      roughness={0.2}
                      clearcoat={isMobile ? 0 : 1}
                    />
                  </mesh>
                  <mesh position={[0, 0.275, 0]} rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[0.12, 0.018, 8, 24]} />
                    <meshStandardMaterial
                      color={accent}
                      emissive={accent}
                      emissiveIntensity={active ? 1.8 : 0.9}
                    />
                  </mesh>
                </group>
              );
            })}
            <Line
              points={[
                [0, 0.14, -0.27],
                [0.234, 0.14, 0.135],
                [-0.234, 0.14, 0.135],
                [0, 0.14, -0.27],
              ]}
              color={accent}
              lineWidth={2}
            />
          </group>
        )}

        {node.kind === "qdrant" && (
          <group position={[0, 0.04, 0]}>
            <RoundedBox args={[0.62, 0.62, 0.62]} radius={0.07} smoothness={isMobile ? 1 : 3}>
              <meshPhysicalMaterial
                color={isDark ? "#0f172a" : "#e2e8f0"}
                metalness={0.25}
                roughness={0.12}
                transparent
                opacity={0.45}
                clearcoat={isMobile ? 0 : 1}
              />
            </RoundedBox>
            <mesh ref={coreRef}>
              <octahedronGeometry args={[0.25, 0]} />
              <meshStandardMaterial
                color={accent}
                emissive={accent}
                emissiveIntensity={active ? 1.8 : 1.0}
              />
            </mesh>
          </group>
        )}
      </Float>
    </group>
  );
}

function PipelineCluster({ isDark, isMobile, selectedIdx, hoveredIdx, onHover, onSelect }) {
  const computeTex = useComputeMiniScreenTexture();
  const packetsRef = useRef([]);

  const { busCurve, busTubeGeo } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-3.3, -0.45, 0.36),
      new THREE.Vector3(-1.65, -0.45, 0.36),
      new THREE.Vector3(0, -0.45, 0.36),
      new THREE.Vector3(1.65, -0.45, 0.36),
      new THREE.Vector3(3.3, -0.45, 0.36),
    ]);
    return {
      busCurve: curve,
      busTubeGeo: new THREE.TubeGeometry(curve, 48, 0.018, 8, false),
    };
  }, []);

  useEffect(() => () => busTubeGeo.dispose(), [busTubeGeo]);

  const packetConfigs = useMemo(
    () => [
      { offset: 0, speed: 0.24, color: "#fbbf24" },
      { offset: 0.25, speed: 0.24, color: "#38bdf8" },
      { offset: 0.5, speed: 0.24, color: "#34d399" },
      { offset: 0.75, speed: 0.24, color: "#a78bfa" },
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    packetConfigs.forEach((cfg, idx) => {
      const mesh = packetsRef.current[idx];
      if (!mesh) return;
      const u = (t * cfg.speed + cfg.offset) % 1;
      mesh.position.copy(busCurve.getPointAt(u));
    });
  });

  const deckColor = isDark ? "#0b1428" : "#dce5f2";
  const accentBlue = isDark ? "#38bdf8" : "#2563eb";

  return (
    <group>
      {/* Sleek Studio Cloud Bus Platform */}
      <RoundedBox args={[8.4, 0.07, 1.56]} radius={0.03} smoothness={isMobile ? 1 : 3} position={[0, -0.56, 0.05]}>
        <meshPhysicalMaterial
          color={deckColor}
          metalness={isDark ? 0.65 : 0.42}
          roughness={0.22}
          clearcoat={isMobile ? 0 : 1}
        />
      </RoundedBox>
      <RoundedBox args={[8.1, 0.016, 0.02]} radius={0.006} position={[0, -0.56, 0.83]}>
        <meshStandardMaterial color={accentBlue} emissive={accentBlue} emissiveIntensity={0.95} />
      </RoundedBox>

      {/* Clean Optical Fiber Data Rail */}
      <mesh geometry={busTubeGeo}>
        <meshStandardMaterial
          color={accentBlue}
          emissive={accentBlue}
          emissiveIntensity={0.7}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* Streaming Data Pulses */}
      {packetConfigs.slice(0, isMobile ? 2 : 4).map((cfg, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            packetsRef.current[idx] = el;
          }}
        >
          <sphereGeometry args={[0.055, 10, 10]} />
          <meshStandardMaterial color={cfg.color} emissive={cfg.color} emissiveIntensity={1.6} />
        </mesh>
      ))}

      {NODE_DEFS.map((node, idx) => (
        <ArchitectureNode
          key={node.id}
          node={node}
          idx={idx}
          isDark={isDark}
          isMobile={isMobile}
          isSelected={selectedIdx === idx}
          isHovered={hoveredIdx === idx}
          onHover={onHover}
          onSelect={onSelect}
          computeTex={computeTex}
        />
      ))}

      {!isMobile && (
        <Sparkles
          count={20}
          scale={[8.4, 1.8, 2.2]}
          size={1.4}
          speed={0.25}
          opacity={isDark ? 0.5 : 0.25}
          color={accentBlue}
        />
      )}
    </group>
  );
}

export default function Pipeline3DShowcase() {
  const { isDark } = useThemeMode();
  const containerRef = useRef(null);
  const [canRenderWebGL, setCanRenderWebGL] = useState(true);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 767px), (pointer: coarse)").matches
      : false
  );
  const [inView, setInView] = useState(true);
  const [isScrolling, setIsScrolling] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(3); // Default highlight YugabyteDB
  const [hoveredIdx, setHoveredIdx] = useState(null);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      if (!gl) setCanRenderWebGL(false);
    } catch {
      setCanRenderWebGL(false);
    }
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isMobile) return undefined;
    let timer = 0;
    const onScroll = () => {
      setIsScrolling(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIsScrolling(false), 160);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [isMobile]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.02 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (!canRenderWebGL) return null;

  const activeNode = NODE_DEFS[hoveredIdx !== null ? hoveredIdx : selectedIdx];

  return (
    <ShowcaseErrorBoundary fallback={null}>
      <div ref={containerRef} className="relative rounded-2xl overflow-hidden glass-panel mb-6">
        <div
          className={`relative h-[185px] sm:h-[215px] w-full ${
            isMobile
              ? "pointer-events-none touch-pan-y"
              : hoveredIdx !== null
              ? "cursor-pointer"
              : "cursor-grab active:cursor-grabbing"
          }`}
        >
          <Canvas
            frameloop={inView && !(isMobile && isScrolling) ? "always" : "never"}
            dpr={isMobile ? 1 : [1, 1.5]}
            camera={{ position: [0, 1.05, 6.45], fov: 36 }}
            gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
          >
            <ambientLight intensity={isDark ? 0.65 : 1.05} />
            <directionalLight position={[4, 7, 5]} intensity={isDark ? 2.1 : 2.3} color="#ffffff" />
            <Suspense fallback={null}>
              {isMobile ? (
                <hemisphereLight
                  args={[isDark ? "#38bdf8" : "#dbeafe", isDark ? "#0f172a" : "#e2e8f0", 1.15]}
                />
              ) : (
                <Environment resolution={64} frames={1}>
                  <Lightformer form="ring" intensity={3.2} color="#ffffff" scale={10} position={[0, 5, 5]} />
                  <Lightformer form="rect" intensity={2.2} color="#38bdf8" scale={[10, 4, 1]} position={[-6, 2, 4]} />
                  <Lightformer form="rect" intensity={2.2} color="#34d399" scale={[10, 4, 1]} position={[6, -2, 4]} />
                </Environment>
              )}
              <PipelineCluster
                isDark={isDark}
                isMobile={isMobile}
                selectedIdx={selectedIdx}
                hoveredIdx={hoveredIdx}
                onHover={setHoveredIdx}
                onSelect={setSelectedIdx}
              />
              {!isMobile && (
                <OrbitControls
                  enableZoom={false}
                  enablePan={false}
                  enableDamping
                  dampingFactor={0.06}
                  minAzimuthAngle={-Math.PI / 6}
                  maxAzimuthAngle={Math.PI / 6}
                  minPolarAngle={Math.PI / 3.4}
                  maxPolarAngle={Math.PI / 1.75}
                />
              )}
            </Suspense>
          </Canvas>

          {/* Top HUD */}
          <div className="pointer-events-none absolute top-2.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-full bg-white/90 dark:bg-[#050816]/85 border border-slate-200 dark:border-cyan-400/25 font-mono text-[10px] text-blue-700 dark:text-cyan-200 shadow-sm font-semibold">
              3D CLOUD &amp; DB CLUSTER • CLICK ANY NODE
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 dark:bg-[#050816]/85 border border-emerald-500/25 font-mono text-[10px] text-emerald-700 dark:text-emerald-300 shadow-sm font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              LIVE PIPELINE BUS
            </span>
          </div>
        </div>

        {/* Interactive Node Selector & Live Inspector Bar */}
        <div className="border-t border-slate-200 dark:border-slate-800/80 bg-slate-50/90 dark:bg-[#050a16]/90 px-3.5 py-2.5 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {NODE_DEFS.map((n, i) => {
              const active = (hoveredIdx !== null ? hoveredIdx : selectedIdx) === i;
              return (
                <button
                  key={n.id}
                  type="button"
                  onMouseEnter={() => setHoveredIdx(i)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => setSelectedIdx(i)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[10px] transition-all border ${
                    active
                      ? "bg-blue-600 dark:bg-cyan-400 text-white dark:text-[#04070f] border-transparent font-bold shadow-sm"
                      : "bg-white dark:bg-[#0a1224] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-400 dark:hover:border-cyan-400/40"
                  }`}
                >
                  0{i + 1}. {n.label}
                </button>
              );
            })}
          </div>

          <div className="font-mono text-[11px] text-slate-700 dark:text-slate-300 flex flex-wrap items-center gap-2">
            <span className="font-bold text-blue-700 dark:text-cyan-300">{activeNode.label}:</span>
            <span>{activeNode.role}</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-[10px]">
              {activeNode.metric}
            </span>
          </div>
        </div>
      </div>
    </ShowcaseErrorBoundary>
  );
}
