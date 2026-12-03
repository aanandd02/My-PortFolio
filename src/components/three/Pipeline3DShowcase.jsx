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
    pos: [-3.5, 0.15, 0],
    darkColor: "#fbbf24",
    lightColor: "#f59e0b",
    kind: "s3",
    label: "S3 Ingest",
    role: "Partitioned Parquet & Document Landing Zone",
    metric: "52K events/min • Zero-copy storage",
  },
  {
    id: "sqs",
    pos: [-1.75, -0.25, 0.35],
    darkColor: "#38bdf8",
    lightColor: "#3b82f6",
    kind: "sqs",
    label: "SQS Queue",
    role: "Decoupled Event Buffering & DLQ Isolation",
    metric: "18 ms enqueue • 100% delivery",
  },
  {
    id: "lambda",
    pos: [0, 0.25, -0.2],
    darkColor: "#22d3ee",
    lightColor: "#06b6d4",
    kind: "lambda",
    label: "Lambda / FastAPI",
    role: "Serverless Python ETL, OCR & Vision LLM Compute",
    metric: "Auto-scaling • Async Celery/Redis",
  },
  {
    id: "yugabyte",
    pos: [1.75, -0.2, 0.35],
    darkColor: "#34d399",
    lightColor: "#10b981",
    kind: "yugabyte",
    label: "YugabyteDB",
    role: "3-Node Distributed SQL Cluster & Raft Replication",
    metric: "9 ms p95 • ACID Consistency",
  },
  {
    id: "qdrant",
    pos: [3.5, 0.15, 0],
    darkColor: "#a78bfa",
    lightColor: "#8b5cf6",
    kind: "qdrant",
    label: "Qdrant AI",
    role: "Hybrid Vector Retrieval & AST Code Embeddings",
    metric: "Sub-20 ms ANN + Reranking",
  },
];

function IsometricClusterNode({ node, idx, isDark, isSelected, isHovered, onHover, onSelect }) {
  const groupRef = useRef(null);
  const ringRef = useRef(null);
  const color = isDark ? node.darkColor : node.lightColor;
  const active = isSelected || isHovered;

  useFrame((_, delta) => {
    if (groupRef.current) {
      const targetScale = active ? 1.24 : 1.0;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (active ? 1.4 : 0.45);
    }
  });

  return (
    <Float speed={1.7 + idx * 0.15} floatIntensity={0.28} rotationIntensity={0.22}>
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
        {/* Isometric Diorama Geometry per Cloud/DB Service */}
        {node.kind === "s3" && (
          <group>
            <mesh>
              <cylinderGeometry args={[0.38, 0.32, 0.68, 24]} />
              <meshPhysicalMaterial
                color={color}
                emissive={color}
                emissiveIntensity={active ? 0.5 : 0.18}
                roughness={0.18}
                metalness={0.78}
                clearcoat={1}
              />
            </mesh>
            <mesh position={[0, 0.36, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.38, 0.04, 12, 32]} />
              <meshStandardMaterial color="#ffffff" emissive={color} emissiveIntensity={0.6} />
            </mesh>
          </group>
        )}

        {node.kind === "sqs" && (
          <group>
            {[-0.22, 0, 0.22].map((yOff, bIdx) => (
              <RoundedBox
                key={bIdx}
                args={[0.56, 0.16, 0.46]}
                radius={0.04}
                position={[bIdx * 0.06 - 0.06, yOff, 0]}
              >
                <meshPhysicalMaterial
                  color={color}
                  emissive={color}
                  emissiveIntensity={active ? 0.5 : 0.18}
                  roughness={0.15}
                  metalness={0.75}
                  clearcoat={1}
                />
              </RoundedBox>
            ))}
          </group>
        )}

        {node.kind === "lambda" && (
          <mesh>
            <octahedronGeometry args={[0.5, 0]} />
            <meshPhysicalMaterial
              color={color}
              emissive={color}
              emissiveIntensity={active ? 0.55 : 0.2}
              roughness={0.12}
              metalness={0.8}
              clearcoat={1}
            />
          </mesh>
        )}

        {node.kind === "yugabyte" && (
          <group>
            {/* 3-Node Distributed SQL Replication Ring */}
            {[0, 1, 2].map((nIdx) => {
              const a = (nIdx / 3) * Math.PI * 2;
              return (
                <mesh key={nIdx} position={[Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3]}>
                  <cylinderGeometry args={[0.14, 0.14, 0.44, 16]} />
                  <meshPhysicalMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={active ? 0.65 : 0.25}
                    roughness={0.15}
                    metalness={0.8}
                    clearcoat={1}
                  />
                </mesh>
              );
            })}
            <Line
              points={[
                [0.3, 0, 0],
                [-0.15, 0, 0.26],
                [-0.15, 0, -0.26],
                [0.3, 0, 0],
              ]}
              color="#ffffff"
              lineWidth={1.6}
            />
          </group>
        )}

        {node.kind === "qdrant" && (
          <group>
            <mesh>
              <dodecahedronGeometry args={[0.42, 0]} />
              <meshPhysicalMaterial
                color={color}
                emissive={color}
                emissiveIntensity={active ? 0.55 : 0.22}
                roughness={0.12}
                metalness={0.8}
                clearcoat={1}
              />
            </mesh>
            <mesh>
              <icosahedronGeometry args={[0.58, 0]} />
              <meshStandardMaterial color={color} wireframe transparent opacity={0.35} />
            </mesh>
          </group>
        )}

        {/* Base Selection Halo */}
        <mesh ref={ringRef} rotation={[Math.PI / 2.25, idx * 0.35, 0]}>
          <torusGeometry args={[0.68, active ? 0.028 : 0.015, 12, 48]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={active ? 1.8 : isDark ? 0.9 : 0.4}
          />
        </mesh>
      </group>
    </Float>
  );
}

function PipelineCluster({ isDark, isMobile, selectedIdx, hoveredIdx, onHover, onSelect }) {
  const packet1Ref = useRef(null);
  const packet2Ref = useRef(null);
  const packet3Ref = useRef(null);
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(NODE_DEFS.map((n) => new THREE.Vector3(...n.pos))),
    []
  );
  const curvePoints = useMemo(() => curve.getPoints(90), [curve]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (packet1Ref.current) packet1Ref.current.position.copy(curve.getPointAt((t * 0.22) % 1));
    if (packet2Ref.current) packet2Ref.current.position.copy(curve.getPointAt((t * 0.22 + 0.33) % 1));
    if (packet3Ref.current) packet3Ref.current.position.copy(curve.getPointAt((t * 0.22 + 0.66) % 1));
  });

  return (
    <group>
      <Line
        points={curvePoints}
        color={isDark ? "#38bdf8" : "#2563eb"}
        lineWidth={2.2}
        transparent
        opacity={isDark ? 0.72 : 0.62}
      />

      {/* Streaming 3D Data Packet Cubes */}
      <mesh ref={packet1Ref} rotation={[0.5, 0.5, 0]}>
        <boxGeometry args={[0.16, 0.16, 0.16]} />
        <meshStandardMaterial
          color={isDark ? "#34d399" : "#059669"}
          emissive={isDark ? "#34d399" : "#10b981"}
          emissiveIntensity={isDark ? 2.2 : 1.0}
        />
      </mesh>
      <mesh ref={packet2Ref} rotation={[0.3, 0.8, 0]}>
        <boxGeometry args={[0.15, 0.15, 0.15]} />
        <meshStandardMaterial
          color={isDark ? "#fbbf24" : "#f59e0b"}
          emissive={isDark ? "#fbbf24" : "#f59e0b"}
          emissiveIntensity={isDark ? 2.2 : 1.0}
        />
      </mesh>
      <mesh ref={packet3Ref}>
        <octahedronGeometry args={[0.11, 0]} />
        <meshStandardMaterial
          color={isDark ? "#38bdf8" : "#2563eb"}
          emissive={isDark ? "#38bdf8" : "#2563eb"}
          emissiveIntensity={isDark ? 2.2 : 1.0}
        />
      </mesh>

      {NODE_DEFS.map((node, idx) => (
        <IsometricClusterNode
          key={node.id}
          node={node}
          idx={idx}
          isDark={isDark}
          isSelected={selectedIdx === idx}
          isHovered={hoveredIdx === idx}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}

      {!isMobile && (
        <Sparkles
          count={45}
          scale={[8.6, 2.4, 3]}
          size={1.7}
          speed={0.3}
          opacity={isDark ? 0.65 : 0.4}
          color={isDark ? "#38bdf8" : "#2563eb"}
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
          className={`relative h-[180px] sm:h-[210px] w-full ${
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
            camera={{ position: [0, 1.1, 6.7], fov: 38 }}
            gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
          >
            <ambientLight intensity={isDark ? 0.55 : 0.85} />
            <directionalLight position={[3, 6, 5]} intensity={2.5} color="#ffffff" />
            <Suspense fallback={null}>
              {isMobile ? (
                <hemisphereLight
                  args={[isDark ? "#38bdf8" : "#93c5fd", isDark ? "#0f172a" : "#e2e8f0", 1.1]}
                />
              ) : (
                <Environment resolution={128} frames={1}>
                  <Lightformer form="ring" intensity={3.6} color="#ffffff" scale={10} position={[0, 5, 5]} />
                  <Lightformer form="rect" intensity={2.6} color="#38bdf8" scale={[10, 4, 1]} position={[-6, 2, 4]} />
                  <Lightformer form="rect" intensity={2.6} color="#34d399" scale={[10, 4, 1]} position={[6, -2, 4]} />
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
                  minPolarAngle={Math.PI / 3.4}
                  maxPolarAngle={Math.PI / 1.7}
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
              ISOMETRIC STREAMING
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
